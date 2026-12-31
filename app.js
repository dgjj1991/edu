const LIB_TO_PATH = {
  HOME: '/',
  material: '/courses',
  ngo: '/ngo',
  youth: '/youth',
  schools: '/schools',
  schools_cases: '/schools/education-cases',
  topic_migrant: '/migrant-children',
  spaces: '/spaces',
  ALL: '/all',
  ABOUT: '/about'
};

const PATH_TO_LIB = {
  '/': 'HOME',
  '/courses': 'material',
  '/material': 'material',
  '/materials': 'material',
  '/ngo': 'ngo',
  '/youth': 'youth',
  '/schools': 'schools',
  '/schools/education-cases': 'schools_cases',
  '/migrant-children': 'topic_migrant',
  '/spaces': 'spaces',
  '/all': 'ALL',
  '/about': 'ABOUT'
};

const LIB_TITLES = {
  HOME: '一伙人｜教育素材 · NGO · 青年 · 寻找教育的更多可能 · 公共空间',
  material: '教育素材与课程库｜一伙人',
  ngo: '教育 NGO 机构目录｜一伙人',
  youth: '青年发展与学生组织目录｜一伙人',
  schools: '寻找教育的更多可能｜一伙人',
  schools_cases: '教育案例集锦（Education Cases）｜寻找教育的更多可能｜一伙人',
  topic_migrant: '流动儿童教育计划（Migrant Children Education Plan）｜一伙人',
  spaces: '城市公共文化空间名录｜一伙人',
  ALL: '全部资源合集｜一伙人',
  ABOUT: '关于本站｜一伙人'
};

const state = {
  library: 'HOME', // 'HOME' | 'material' | 'ngo' | 'youth' | 'schools' | 'spaces' | 'ALL'
  query: '',
  status: 'ALL',
  media: 'ALL',
  schoolBoarding: 'ALL',
  schoolHasWebsite: false,
  schoolHasWechat: false,
  schoolFullOnly: false,
  spaceTag: 'ALL',
  spaceFreeEntryOnly: false,
  indexMode: 'ngo',
  introOpen: true
};

function escapeHtml(str) {
  return String(str || '')
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;');
}

function getSearchableText(item) {
  const parts = [
    item.name || '',
    item.summary || '',
    item.rawText || '',
    item.groupTag || '',
    item.mediaType || '',
    item.platform || '',
    item.lang || '',
    item.wechat || '',
    ...(item.secondaryTags || []),
    ...(item.tags || [])
  ];
  if (item.children && item.children.length) {
    item.children.forEach(c => parts.push(getSearchableText(c)));
  }
  return parts.join(' ').toLowerCase();
}

function itemMatches(item) {
  if (state.status === 'pending') {
    if (!item.isPending) return false;
  } else if (state.status === 'listed') {
    if ((item.status || 'listed') !== 'listed' || item.isPending) return false;
  } else if (state.status !== 'ALL' && (item.status || 'listed') !== state.status) {
    return false;
  }
  if (state.media !== 'ALL' && item.mediaType !== state.media) {
    return false;
  }
  if (item.library === 'schools') {
    if (state.schoolBoarding !== 'ALL' && (item.boarding || '') !== state.schoolBoarding) {
      return false;
    }
    if (state.schoolHasWebsite && !item.hasOfficialSite) {
      return false;
    }
    if (state.schoolHasWechat && !item.wechat) {
      return false;
    }
    if (state.schoolFullOnly && !item.hasRichProfile) {
      return false;
    }
  }
  if (item.library === 'spaces') {
    if (state.spaceTag !== 'ALL' && !(item.tags || []).includes(state.spaceTag)) {
      return false;
    }
    if (state.spaceFreeEntryOnly && !item.freeEntry) {
      return false;
    }
  }
  if (state.query) {
    return getSearchableText(item).includes(state.query);
  }
  return true;
}

function filterLibrarySections(rawSections, prefixStart = 1) {
  const out = [];
  const isUnfiltered = !state.query && state.status === 'ALL' && state.media === 'ALL';
  rawSections.forEach((sec, sIdx) => {
    const sNum = sec.customNum !== undefined ? sec.customNum : `${prefixStart + sIdx}`;
    const directItems = (sec.items || []).filter(itemMatches);
    const filteredSubs = [];

    (sec.subsections || []).forEach((sub, subIdx) => {
      const subNum = sNum ? `${sNum}.${subIdx + 1}` : `${subIdx + 1}`;
      const subItems = (sub.items || []).filter(itemMatches);
      const filteredGroups = [];

      (sub.groups || []).forEach((grp, gIdx) => {
        const gNum = `${subNum}.${gIdx + 1}`;
        const gItems = (grp.items || []).filter(itemMatches);
        if (gItems.length > 0 || (!state.query && state.status === 'ALL')) {
          filteredGroups.push({ ...grp, num: gNum, items: gItems });
        }
      });

      const subTotal = subItems.length + filteredGroups.reduce((acc, g) => acc + g.items.length, 0);
      if (subTotal > 0) {
        filteredSubs.push({ ...sub, num: subNum, items: subItems, groups: filteredGroups, count: subTotal });
      }
    });

    const secTotal = directItems.length + filteredSubs.reduce((acc, sub) => acc + sub.count, 0);
    if (secTotal > 0 || (isUnfiltered && sec.emptyNote)) {
      out.push({ ...sec, num: sNum, items: directItems, subsections: filteredSubs, count: secTotal });
    }
  });
  return out;
}

function countAllRawStats(sections) {
  let total = 0;
  let archivedCount = 0;
  let pendingCount = 0;
  let subCount = 0;

  const inspect = list => {
    (list || []).forEach(it => {
      total += 1;
      if (it.status === 'archived') archivedCount += 1;
      if (it.isPending) pendingCount += 1;
    });
  };

  sections.forEach(sec => {
    inspect(sec.items);
    (sec.subsections || []).forEach(sub => {
      subCount += 1;
      inspect(sub.items);
      (sub.groups || []).forEach(g => inspect(g.items));
    });
  });

  return { sections: sections.length, subCount, total, archivedCount, pendingCount };
}

function renderItemBadges(item) {
  const badges = [];
  if (item.mediaType) {
    badges.push(`<span class="inline-block text-[10px] px-1.5 py-0.5 rounded bg-teal-50 text-teal-700 border border-teal-200 ml-1.5 align-middle font-medium">${escapeHtml(item.mediaType)}</span>`);
  }
  if (item.lang) {
    badges.push(`<span class="inline-block text-[10px] px-1.5 py-0.5 rounded bg-indigo-50 text-indigo-700 border border-indigo-200 ml-1.5 align-middle">${escapeHtml(item.lang)}</span>`);
  }
  if (item.isPending) {
    badges.push(`<span class="inline-block text-[10px] px-1.5 py-0.5 rounded bg-slate-100 text-slate-600 border border-slate-200 ml-1.5 align-middle">待核实</span>`);
  }
  if (item.status === 'archived') {
    badges.push(`<span class="inline-block text-[10px] px-1.5 py-0.5 rounded bg-rose-50 text-rose-700 border border-rose-200 ml-1.5 align-middle">已停办/失效</span>`);
  }
  (item.secondaryTags || []).forEach(st => {
    badges.push(`<span class="inline-block text-[10px] px-1.5 py-0.5 rounded bg-slate-100 text-slate-600 border border-slate-200 ml-1.5 align-middle">${escapeHtml(st)}</span>`);
  });
  if (item.wechat) {
    badges.push(`<span class="inline-block text-[10px] px-1.5 py-0.5 rounded bg-emerald-50 text-emerald-700 border border-emerald-200 ml-1.5 align-middle">💬 公众号：${escapeHtml(item.wechat)}</span>`);
  }
  return badges.join('');
}

function renderPlatformBadge(platform) {
  if (!platform) return '';
  return `<span class="inline-block text-[10px] px-1.5 py-0.5 rounded bg-[#49a5de]/10 text-[#1d6fa5] border border-[#49a5de]/25 ml-1.5 align-middle">${escapeHtml(platform)}</span>`;
}

function isExpiredLink(url, text) {
  const u = String(url || '').toLowerCase();
  const t = String(text || '');
  return (
    u.includes('renren.com') ||
    u.includes('blog.sina.com.cn') ||
    u.includes('hi.baidu.com') ||
    u.includes('blog.sohu.com') ||
    u.includes('blog.163.com') ||
    u.includes('blogbus.com') ||
    u.includes('t.qq.com') ||
    u.includes('t.sina.com.cn') ||
    u.includes('blog.iiris.cn') ||
    u.includes('blog.innogood.com') ||
    t.includes('人人')
  );
}

function renderLinkHtml(label, url, archiveUrl) {
  const targetUrl = url || archiveUrl;
  if (!targetUrl) return `<span>${escapeHtml(label)}</span>`;
  const isSimpleEdu = targetUrl.includes('simple-education.org');
  const finalHref = isSimpleEdu && archiveUrl ? archiveUrl : targetUrl;
  if (isExpiredLink(targetUrl, label)) {
    const tip = (targetUrl.toLowerCase().includes('renren.com') || label.includes('人人'))
      ? '人人网已停运失效（保留历史线索）'
      : '早期博客/微博平台已失效（保留历史线索）';
    return `<a href="${escapeHtml(finalHref)}" target="_blank" rel="noopener noreferrer" class="text-[var(--muted-foreground)] line-through decoration-rose-400/70 hover:text-rose-600" title="${tip}">${escapeHtml(label)}</a><span class="inline-block text-[10px] px-1 py-0 rounded bg-rose-50 text-rose-600 border border-rose-200 ml-1 align-middle">失效</span>`;
  }
  return `<a href="${escapeHtml(finalHref)}" target="_blank" rel="noopener noreferrer" class="wiki-link">${escapeHtml(label)}</a>`;
}

function renderSegments(segments) {
  return segments.map(seg => {
    if (seg.type === 'link') {
      return renderLinkHtml(seg.text, seg.url, seg.archiveUrl);
    }
    if (seg.type === 'bold') {
      return `<strong class="font-semibold text-[var(--foreground)]">${escapeHtml(seg.text)}</strong>`;
    }
    let txt = escapeHtml(seg.text);
    txt = txt.replace(/(已解散|已挂起|已挂|挂掉了|网址失效)/g, '<span class="text-rose-600 font-medium">$1</span>');
    return `<span>${txt}</span>`;
  }).join('');
}

function renderItem(item) {
  let contentHtml = '';
  if (item.segments && item.segments.length) {
    contentHtml = renderSegments(item.segments);
  } else {
    const linkPart = item.url
      ? renderLinkHtml(item.name, item.url, item.archiveUrl)
      : `<span class="font-semibold">${escapeHtml(item.name)}</span>`;
    const summaryPart = item.summary ? `（${escapeHtml(item.summary)}）` : '';
    const extraPart = (item.extraLinks || []).length
      ? ' | ' + item.extraLinks.map(l => renderLinkHtml(l.label, l.url, l.archiveUrl)).join(' | ')
      : '';
    contentHtml = `${linkPart}${extraPart}${summaryPart}`;
  }

  const showArchiveHint =
    item.archiveUrl &&
    (item.status === 'archived' || (item.url && item.url.includes('simple-education.org')));

  const archiveBadge = showArchiveHint
    ? `<a href="${escapeHtml(item.archiveUrl)}" target="_blank" rel="noopener noreferrer" class="ml-1.5 text-[11px] text-[var(--muted-foreground)] hover:text-[#49a5de] underline" title="查看 Wayback Machine 历史存档">[快照]</a>`
    : '';

  const childrenHtml = (item.children && item.children.length)
    ? `<ul class="mt-1.5 ml-4 pl-3 border-l-2 border-[var(--border)] space-y-1 text-xs text-[var(--foreground)]">
         ${item.children.map(ch => `<li>${ch.segments ? renderSegments(ch.segments) : escapeHtml(ch.rawText || ch.name)}</li>`).join('')}
       </ul>`
    : '';

  return `
    <li class="dir-item">
      <div class="leading-relaxed">
        ${contentHtml}${renderPlatformBadge(item.platform)}${renderItemBadges(item)}${archiveBadge}
      </div>
      ${childrenHtml}
    </li>
  `;
}

function renderGroupedItems(items) {
  if (!items || !items.length) return '';
  const blocks = [];
  let currentGroup = null;
  let bucket = [];

  const flush = () => {
    if (!bucket.length) return;
    if (currentGroup) {
      blocks.push(`
        <div class="mt-3 pt-2.5 border-t border-dashed border-[var(--border)]">
          <div class="text-xs font-semibold text-[#49a5de] mb-1.5">${escapeHtml(currentGroup)}</div>
          <ul class="dir-list">${bucket.map(renderItem).join('')}</ul>
        </div>
      `);
    } else {
      blocks.push(`<ul class="dir-list">${bucket.map(renderItem).join('')}</ul>`);
    }
    bucket = [];
  };

  items.forEach(item => {
    const g = item.groupTag || null;
    if (g !== currentGroup) {
      flush();
      currentGroup = g;
    }
    bucket.push(item);
  });
  flush();

  return blocks.join('');
}

function renderSpaceCard(it) {
  const rows = [
    ['空间简介', it.intro],
    ['文化活动与服务', it.activities],
    ['运营主体', it.operator],
    ['资料来源', it.sources],
    ['核实日期', it.verifiedDate]
  ].filter(([, val]) => Boolean(val));

  const tagBadges = (it.tags || []).map(t =>
    `<span class="text-[10px] px-1.5 py-0.5 rounded bg-cyan-50 text-cyan-800 border border-cyan-200">${escapeHtml(t)}</span>`
  ).join('');

  const opStatusBadge = it.opStatus
    ? `<span class="text-[10px] px-1.5 py-0.5 rounded bg-emerald-50 text-emerald-700 border border-emerald-200">${escapeHtml(it.opStatus)}</span>`
    : '';

  const locationText = [it.city, it.address].filter(Boolean).join(' · ');
  const metaChips = [
    locationText ? `<span class="px-1.5 py-0.5 rounded bg-slate-100 text-slate-700">📍 ${escapeHtml(locationText)}</span>` : '',
    it.openMethod ? `<span class="px-1.5 py-0.5 rounded bg-sky-50 text-[#1d6fa5] border border-sky-200">开放：${escapeHtml(it.openMethod)}</span>` : '',
    it.fee ? `<span class="px-1.5 py-0.5 rounded bg-amber-50 text-amber-800 border border-amber-200">费用：${escapeHtml(it.fee)}</span>` : '',
    it.frequency ? `<span class="px-1.5 py-0.5 rounded bg-stone-100 text-stone-700">频率：${escapeHtml(it.frequency)}</span>` : '',
    it.audience ? `<span class="px-1.5 py-0.5 rounded bg-stone-100 text-stone-700">对象：${escapeHtml(it.audience)}</span>` : ''
  ].filter(Boolean).join('');

  return `
    <article class="rounded border border-[var(--border)] bg-[var(--card)] p-3 space-y-2 hover:border-cyan-500/60 transition">
      <div class="flex flex-wrap items-center justify-between gap-2 pb-1.5 border-b border-dashed border-[var(--border)]">
        <div class="flex flex-wrap items-center gap-1.5">
          <span class="font-bold text-sm text-[var(--foreground)]">${escapeHtml(it.name)}</span>
          ${opStatusBadge}
        </div>
        ${tagBadges ? `<div class="flex flex-wrap items-center gap-1">${tagBadges}</div>` : ''}
      </div>
      ${metaChips ? `<div class="flex flex-wrap items-center gap-1.5 text-[11px]">${metaChips}</div>` : ''}
      ${rows.length ? `
        <dl class="space-y-1 text-xs leading-relaxed pt-0.5">
          ${rows.map(([label, val]) => `
            <div class="flex flex-col sm:flex-row sm:gap-2">
              <dt class="text-[var(--muted-foreground)] shrink-0 sm:w-28 font-medium">${label}：</dt>
              <dd class="text-[var(--foreground)] break-words">${label === '资料来源' ? formatSchoolNotes(val) : escapeHtml(val)}</dd>
            </div>
          `).join('')}
        </dl>
      ` : ''}
    </article>
  `;
}

function renderSpaceItems(items) {
  if (!items || !items.length) return '';
  return `<div class="grid grid-cols-1 gap-3">${items.map(renderSpaceCard).join('')}</div>`;
}

function renderIntroBlocks(intros) {
  if (!intros || !intros.length) return '';
  return `
    <div class="mb-3 p-2.5 rounded bg-[#eef7fc]/70 border border-[#49a5de]/25 text-xs leading-relaxed space-y-1">
      ${intros.map(p => `<div>${p.segments ? renderSegments(p.segments) : escapeHtml(p.text)}</div>`).join('')}
    </div>
  `;
}

function formatSchoolNotes(notes) {
  if (!notes) return '';
  return notes.split(/<br\s*\/?>/i).map(line => {
    const mdLinks = [];
    let safe = escapeHtml(line.trim());
    safe = safe.replace(/\[([^\]]+)\]\((https?:\/\/[^\s)]+)\)/g, (_, label, url) => {
      const token = `__MDLINK_${mdLinks.length}__`;
      mdLinks.push(`<a href="${url}" target="_blank" rel="noopener noreferrer" class="wiki-link">${label} ↗</a>`);
      return token;
    });
    safe = safe.replace(/(https?:\/\/[A-Za-z0-9\-._~:/?#[\]@!$&'*+,;=%]+)/g, url =>
      `<a href="${url}" target="_blank" rel="noopener noreferrer" class="wiki-link">${url} ↗</a>`
    );
    mdLinks.forEach((aHtml, idx) => {
      safe = safe.replace(`__MDLINK_${idx}__`, aHtml);
    });
    return `<div>${safe}</div>`;
  }).join('');
}

function renderSchoolCard(it) {
  const rows = [
    ['入学条件', it.admission],
    ['适合的孩子', it.suitableFor],
    ['教育创新特色', it.features],
    ['培养方向／出路', it.outcomes],
    ['地址', it.address],
    ['其他说明', it.notes],
    ['备注', it.remark],
    ['信息来源', it.source]
  ].filter(([, val]) => Boolean(val));

  const titleHtml = it.url
    ? `<a href="${escapeHtml(it.url)}" target="_blank" rel="noopener noreferrer" class="wiki-link font-bold text-sm ${it.status === 'archived' ? 'line-through opacity-70' : ''}">${escapeHtml(it.name)} ↗</a>`
    : `<span class="font-bold text-sm text-[var(--foreground)] ${it.status === 'archived' ? 'line-through opacity-70' : ''}">${escapeHtml(it.name)}</span>`;

  const statusBadges = [
    it.isPending ? `<span class="text-[10px] px-1.5 py-0.5 rounded bg-slate-100 text-slate-600 border border-slate-200">待核实</span>` : '',
    it.status === 'archived' ? `<span class="text-[10px] px-1.5 py-0.5 rounded bg-rose-50 text-rose-700 border border-rose-200">已停办/失效</span>` : ''
  ].filter(Boolean).join('');

  const linkBadges = (it.links || []).map(l =>
    `<a href="${escapeHtml(l.url)}" target="_blank" rel="noopener noreferrer" class="inline-flex items-center text-[11px] px-2 py-0.5 rounded bg-[#eef7fc] text-[#1d6fa5] border border-[#49a5de]/40 hover:bg-[#49a5de]/15 no-underline">${escapeHtml(l.label)} ↗</a>`
  ).join('');

  const wechatBadge = it.wechat
    ? `<span class="inline-flex items-center text-[11px] px-2 py-0.5 rounded bg-emerald-50 text-emerald-700 border border-emerald-200">💬 公众号：${escapeHtml(it.wechat)}</span>`
    : '';

  const noWebBadge = (!linkBadges && !wechatBadge && it.websiteNote)
    ? `<span class="inline-flex items-center text-[10px] px-1.5 py-0.5 rounded bg-slate-50 text-slate-400 border border-slate-200">暂无官网与公众号</span>`
    : '';

  const metaChips = [
    it.region ? `<span class="px-1.5 py-0.5 rounded bg-slate-100 text-slate-700">📍 ${escapeHtml(it.region)}</span>` : '',
    it.grades ? `<span class="px-1.5 py-0.5 rounded bg-teal-50 text-teal-800 border border-teal-200">${escapeHtml(it.grades)}</span>` : '',
    it.founded ? `<span class="px-1.5 py-0.5 rounded bg-stone-100 text-stone-700">创办：${escapeHtml(it.founded)}</span>` : '',
    it.founder ? `<span class="px-1.5 py-0.5 rounded bg-stone-100 text-stone-700">创始人：${escapeHtml(it.founder)}</span>` : '',
    it.boardingText ? `<span class="px-1.5 py-0.5 rounded bg-sky-50 text-[#1d6fa5] border border-sky-200">寄宿：${escapeHtml(it.boardingText)}</span>` : '',
    it.fee ? `<span class="px-1.5 py-0.5 rounded bg-orange-50 text-orange-800 border border-orange-200">收费：${escapeHtml(it.fee)}</span>` : ''
  ].filter(Boolean).join('');

  return `
    <article class="rounded border border-[var(--border)] bg-[var(--card)] p-3 space-y-2 hover:border-[#49a5de]/60 transition">
      <div class="flex flex-wrap items-center justify-between gap-2 pb-1.5 border-b border-dashed border-[var(--border)]">
        <div class="flex flex-wrap items-center gap-1.5">
          ${titleHtml}
          ${statusBadges}
        </div>
        <div class="flex flex-wrap items-center gap-1.5">
          ${linkBadges}
          ${wechatBadge}
          ${noWebBadge}
        </div>
      </div>
      ${metaChips ? `<div class="flex flex-wrap items-center gap-1.5 text-[11px]">${metaChips}</div>` : ''}
      ${rows.length ? `
        <dl class="space-y-1 text-xs leading-relaxed pt-0.5">
          ${rows.map(([label, val]) => `
            <div class="flex flex-col sm:flex-row sm:gap-2">
              <dt class="text-[var(--muted-foreground)] shrink-0 sm:w-28 font-medium">${label}：</dt>
              <dd class="text-[var(--foreground)] break-words">${label === '其他说明' ? formatSchoolNotes(val) : escapeHtml(val).replace(/&lt;br\s*\/?&gt;/gi, '<br>')}</dd>
            </div>
          `).join('')}
        </dl>
      ` : ''}
    </article>
  `;
}

function renderSchoolBucket(items) {
  const detailed = items.filter(it => !it.isMinimal);
  const minimal = items.filter(it => it.isMinimal);
  const parts = [];

  if (detailed.length) {
    parts.push(`<div class="grid grid-cols-1 gap-3">${detailed.map(renderSchoolCard).join('')}</div>`);
  }

  if (minimal.length) {
    parts.push(`
      <div class="rounded border border-dashed border-[var(--border)] bg-[var(--background)] p-3 space-y-2">
        <div class="text-[11px] font-semibold text-[var(--muted-foreground)]">
          待核实简录名单（仅登记校名与地区 · 共 ${minimal.length} 所）
        </div>
        <div class="flex flex-wrap gap-1.5">
          ${minimal.map(it => `
            <span class="inline-flex items-center gap-1 px-2 py-0.5 rounded bg-[var(--card)] border border-[var(--border)] text-xs text-[var(--foreground)]">
              <span class="${it.status === 'archived' ? 'line-through opacity-70' : ''}">${escapeHtml(it.name)}</span>
              ${it.region && it.region !== '地区待核实' && it.region !== '地区待补充' ? `<span class="text-[10px] text-[var(--muted-foreground)]">(${escapeHtml(it.region)})</span>` : ''}
            </span>
          `).join('')}
        </div>
      </div>
    `);
  }

  return parts.join('');
}

function renderSchoolItems(items) {
  if (!items || !items.length) return '';
  const blocks = [];
  let currentGroup = '__INIT__';
  let bucket = [];

  const flush = () => {
    if (!bucket.length) return;
    if (currentGroup && currentGroup !== '__INIT__') {
      blocks.push(`
        <div class="pt-3 first:pt-0">
          <div class="text-xs font-bold text-[#1d6fa5] mb-2 pb-1 border-b border-dashed border-[var(--border)] flex items-center justify-between">
            <span>${escapeHtml(currentGroup)}</span>
            <span class="text-[11px] font-normal text-[var(--muted-foreground)]">${bucket.length} 项</span>
          </div>
          <div class="space-y-3">${renderSchoolBucket(bucket)}</div>
        </div>
      `);
    } else {
      blocks.push(`<div class="space-y-3">${renderSchoolBucket(bucket)}</div>`);
    }
    bucket = [];
  };

  items.forEach(item => {
    const g = item.groupTag || null;
    if (g !== currentGroup) {
      flush();
      currentGroup = g;
    }
    bucket.push(item);
  });
  flush();

  return blocks.join('');
}

function renderSpaceCard(it) {
  const rows = [
    ['空间简介', it.intro],
    ['文化活动与服务', it.activities],
    ['运营主体', it.operator],
    ['资料来源', it.sources],
    ['核实日期', it.verifiedDate]
  ].filter(([, val]) => Boolean(val));

  const tagBadges = (it.tags || []).map(t =>
    `<span class="text-[10px] px-1.5 py-0.5 rounded bg-cyan-50 text-cyan-800 border border-cyan-200">${escapeHtml(t)}</span>`
  ).join('');

  const opStatusBadge = it.opStatus
    ? `<span class="text-[10px] px-1.5 py-0.5 rounded bg-emerald-50 text-emerald-700 border border-emerald-200">${escapeHtml(it.opStatus)}</span>`
    : '';

  const locationText = [it.city, it.address].filter(Boolean).join(' · ');
  const metaChips = [
    locationText ? `<span class="px-1.5 py-0.5 rounded bg-slate-100 text-slate-700">📍 ${escapeHtml(locationText)}</span>` : '',
    it.openMethod ? `<span class="px-1.5 py-0.5 rounded bg-sky-50 text-[#1d6fa5] border border-sky-200">开放：${escapeHtml(it.openMethod)}</span>` : '',
    it.fee ? `<span class="px-1.5 py-0.5 rounded bg-amber-50 text-amber-800 border border-amber-200">费用：${escapeHtml(it.fee)}</span>` : '',
    it.frequency ? `<span class="px-1.5 py-0.5 rounded bg-stone-100 text-stone-700">频率：${escapeHtml(it.frequency)}</span>` : '',
    it.audience ? `<span class="px-1.5 py-0.5 rounded bg-stone-100 text-stone-700">对象：${escapeHtml(it.audience)}</span>` : ''
  ].filter(Boolean).join('');

  return `
    <article class="rounded border border-[var(--border)] bg-[var(--card)] p-3 space-y-2 hover:border-cyan-500/60 transition">
      <div class="flex flex-wrap items-center justify-between gap-2 pb-1.5 border-b border-dashed border-[var(--border)]">
        <div class="flex flex-wrap items-center gap-1.5">
          <span class="font-bold text-sm text-[var(--foreground)]">${escapeHtml(it.name)}</span>
          ${opStatusBadge}
        </div>
        ${tagBadges ? `<div class="flex flex-wrap items-center gap-1">${tagBadges}</div>` : ''}
      </div>
      ${metaChips ? `<div class="flex flex-wrap items-center gap-1.5 text-[11px]">${metaChips}</div>` : ''}
      ${rows.length ? `
        <dl class="space-y-1 text-xs leading-relaxed pt-0.5">
          ${rows.map(([label, val]) => `
            <div class="flex flex-col sm:flex-row sm:gap-2">
              <dt class="text-[var(--muted-foreground)] shrink-0 sm:w-28 font-medium">${label}：</dt>
              <dd class="text-[var(--foreground)] break-words">${label === '资料来源' ? formatSchoolNotes(val) : escapeHtml(val)}</dd>
            </div>
          `).join('')}
        </dl>
      ` : ''}
    </article>
  `;
}

function renderSpaceItems(items) {
  if (!items || !items.length) return '';
  return `<div class="grid grid-cols-1 gap-3">${items.map(renderSpaceCard).join('')}</div>`;
}

function renderToc(filtered) {
  const buildLinks = (isMobile) => {
    if (!filtered.length) {
      return `<div class="text-[var(--muted-foreground)] py-2">无匹配分类</div>`;
    }

    let html = '';
    let lastLib = null;
    let lastPartGroup = null;
    let shownStudentBanner = false;

    filtered.forEach(sec => {
      if (state.library === 'ALL' && sec.library !== lastLib) {
        lastLib = sec.library;
        lastPartGroup = null;
        shownStudentBanner = false;
        const groupLabel = sec.library === 'material'
          ? '📚 教育素材与课程库'
          : sec.library === 'ngo'
            ? '🏛️ 教育 NGO 机构目录'
            : sec.library === 'youth'
              ? '🧑‍🎓 青年组织目录'
              : sec.library === 'schools'
                ? '🏫 寻找教育的更多可能'
                : '🏙️ 城市公共文化空间';
        html += `<div class="text-[11px] font-bold text-[#49a5de] pt-2 pb-1 mt-1 border-t first:border-t-0 first:pt-0 border-[var(--border)]">${groupLabel}</div>`;
      }
      if (sec.library === 'material' && !shownStudentBanner && sec.partGroup && sec.partGroup.startsWith('第一组')) {
        shownStudentBanner = true;
        html += `<div class="text-[11px] font-bold text-teal-700 pt-2 pb-1 mt-1 border-t border-[var(--border)]">🧒 面向学生 · 孩子自己需要什么？</div>`;
      }
      if (sec.partGroup && sec.partGroup !== lastPartGroup) {
        lastPartGroup = sec.partGroup;
        if (sec.partGroup === '面向家长') {
          html += `<div class="text-[11px] font-bold text-amber-800 pt-2 pb-1 mt-1 border-t border-[var(--border)]">🏡 面向家长 · 教育在家庭</div>`;
        } else if (sec.partGroup === '面向教师') {
          html += `<div class="text-[11px] font-bold text-[#1d6fa5] pt-2 pb-1 mt-1 border-t border-[var(--border)]">🏫 面向教师 · 学习在学校</div>`;
        } else if (sec.partGroup === '面向社会') {
          html += `<div class="text-[11px] font-bold text-emerald-700 pt-2 pb-1 mt-1 border-t border-[var(--border)]">🤝 面向社会 · 商业支持教育</div>`;
        } else if (sec.partGroup === '教育视野与方法工具') {
          html += `<div class="text-[11px] font-bold text-violet-700 pt-2 pb-1 mt-1 border-t border-[var(--border)]">🔭 教育视野与方法工具</div>`;
        }
      }

      html += `
        <div class="mb-1">
          <a href="#${sec.id}" ${isMobile ? 'onclick="toggleMobileToc()"' : ''} class="flex items-center justify-between py-1 px-1.5 rounded hover:bg-[var(--background)] font-semibold text-[var(--foreground)] hover:text-[#49a5de] no-underline">
            <span class="truncate">${sec.num ? sec.num + '. ' : ''}${escapeHtml(sec.title)}</span>
            <span class="text-[10px] text-[var(--muted-foreground)] ml-1 shrink-0">${sec.count}</span>
          </a>
          ${sec.subsections.length ? `
            <div class="pl-3 mt-0.5 space-y-0.5 border-l border-[var(--border)] ml-2">
              ${sec.subsections.map(sub => `
                <a href="#${sub.id}" ${isMobile ? 'onclick="toggleMobileToc()"' : ''} class="flex items-center justify-between py-0.5 px-1.5 rounded hover:bg-[var(--background)] text-[11px] text-[var(--muted-foreground)] hover:text-[#49a5de] no-underline">
                  <span class="truncate">${sub.num} ${escapeHtml(sub.title)}</span>
                  <span class="text-[10px] opacity-75 ml-1 shrink-0">${sub.count}</span>
                </a>
                ${sub.groups.length ? `
                  <div class="pl-2.5 space-y-0.5">
                    ${sub.groups.map(g => `
                      <a href="#${g.id}" ${isMobile ? 'onclick="toggleMobileToc()"' : ''} class="flex items-center justify-between py-0.5 px-1 rounded hover:bg-[var(--background)] text-[11px] text-[var(--muted-foreground)] hover:text-[#49a5de] no-underline">
                        <span class="truncate">${g.num} ${escapeHtml(g.title)}</span>
                        <span class="text-[10px] opacity-75 ml-1 shrink-0">${g.items.length}</span>
                      </a>
                    `).join('')}
                  </div>
                ` : ''}
              `).join('')}
            </div>
          ` : ''}
        </div>
      `;
    });

    if (state.library === 'schools') {
      html += `
        <div class="mt-3 pt-2.5 border-t border-dashed border-[var(--border)] space-y-1">
          <div class="px-1.5 text-[10px] font-bold text-amber-800 uppercase tracking-wide">📜 专题页面</div>
          <a href="/schools/education-cases" ${isMobile ? 'onclick="event.preventDefault();toggleMobileToc();setLibrary(\'schools_cases\')"' : 'onclick="event.preventDefault();setLibrary(\'schools_cases\')"'} class="block py-1 px-1.5 rounded hover:bg-[var(--background)] text-[11px] font-medium text-[#1d6fa5] hover:text-[#49a5de] no-underline">
            📜 教育案例集锦 · Education Cases →
          </a>
        </div>
      `;
    }

    return html;
  };

  document.getElementById('desktopTocList').innerHTML = buildLinks(false);
  document.getElementById('mobileTocList').innerHTML = buildLinks(true);
}

function renderContent(filtered) {
  const container = document.getElementById('directoryContent');
  if (!filtered.length) {
    container.innerHTML = `
      <div class="panel">
        <div class="panel-body py-10 text-center text-xs text-[var(--muted-foreground)] space-y-2">
          <div>当前分类下没有找到匹配的条目。</div>
          <button onclick="resetFilters()" class="px-3 py-1.5 rounded bg-[#49a5de] text-white font-medium">查看全部目录</button>
        </div>
      </div>
    `;
    return;
  }

  let html = '';
  let lastLib = null;
  let lastPartGroup = null;
  let shownStudentHeader = false;

  filtered.forEach(sec => {
    if (state.library === 'ALL' && sec.library !== lastLib) {
      lastLib = sec.library;
      lastPartGroup = null;
      shownStudentHeader = false;
      const bannerTitle = sec.library === 'material'
        ? '📚 一、教育素材与课程库（面向学生 · 家长 · 教师 · 社会 & 教育视野与方法工具）'
        : sec.library === 'ngo'
          ? '🏛️ 二、教育 NGO 与公益项目目录'
          : sec.library === 'youth'
            ? '🧑‍🎓 三、青年发展与学生组织目录'
            : sec.library === 'schools'
              ? '🏫 四、寻找教育的更多可能'
              : '🏙️ 五、城市公共文化空间名录';
      html += `
        <div class="px-3.5 py-2 rounded bg-[#49a5de]/10 border border-[#49a5de]/30 text-xs font-bold text-[#1d6fa5]">
          ${bannerTitle}
        </div>
      `;
    }

    if (sec.library === 'material' && !shownStudentHeader && sec.partGroup && sec.partGroup.startsWith('第一组')) {
      shownStudentHeader = true;
      html += `
        <div class="mt-1 px-3 py-2 rounded bg-[#f2fff9] border border-teal-200 text-xs">
          <div class="font-bold text-teal-800">🧒 面向学生｜孩子自己需要什么？</div>
          <div class="text-[11px] text-teal-700 mt-0.5">按 ABC《2022 中国教育公益议题扫描报告》14 项儿童教育需求议题整理，分三组排列。</div>
        </div>
      `;
    }

    if (sec.partGroup && sec.partGroup !== lastPartGroup) {
      lastPartGroup = sec.partGroup;
      const groupBannerStyles = {
        '面向家长': { wrap: 'bg-[#fffbeb] border-amber-200', title: 'text-amber-800', icon: '🏡 ' },
        '面向教师': { wrap: 'bg-[#eef7fc] border-[#49a5de]/30', title: 'text-[#1d6fa5]', icon: '🏫 ' },
        '面向社会': { wrap: 'bg-emerald-50 border-emerald-200', title: 'text-emerald-800', icon: '🤝 ' },
        '教育视野与方法工具': { wrap: 'bg-[#f5f3ff] border-violet-200', title: 'text-violet-800', icon: '🔭 ' }
      };
      const st = groupBannerStyles[sec.partGroup];
      if (st) {
        html += `
          <div class="mt-2 px-3 py-2 rounded border ${st.wrap} text-xs">
            <div class="font-bold ${st.title}">${st.icon}${escapeHtml(sec.partGroup)}</div>
            ${sec.partGroupDesc ? `<div class="text-[11px] text-[var(--foreground)]/80 mt-0.5">${escapeHtml(sec.partGroupDesc)}</div>` : ''}
          </div>
        `;
      } else {
        html += `<div class="text-xs font-bold text-[var(--muted-foreground)] px-1 pt-1">${escapeHtml(sec.partGroup)}</div>`;
      }
    }

    const headingBg = sec.library === 'material'
      ? (sec.partGroup === '面向家长'
        ? 'bg-[#fffbeb]'
        : sec.partGroup === '面向教师'
          ? 'bg-[#eef7fc]'
          : sec.partGroup === '面向社会'
            ? 'bg-emerald-50'
            : sec.partGroup === '教育视野与方法工具'
              ? 'bg-[#f5f3ff]'
              : !sec.partGroup
                ? 'bg-[#f2f8ff]'
                : 'bg-[#f2fff9]')
      : sec.library === 'youth'
        ? 'bg-[#faf5ff]'
        : sec.library === 'schools'
          ? 'bg-[#fff7ed]'
          : sec.library === 'spaces'
            ? 'bg-[#ecfeff]'
            : 'bg-[#f2f8ff]';
    const emptyHint = (!sec.items.length && !sec.subsections.length && sec.emptyNote)
      ? `<div class="text-xs text-[var(--muted-foreground)] italic py-1">${escapeHtml(sec.emptyNote)}</div>`
      : '';

    html += `
      <section id="${sec.id}" class="panel scroll-mt-28">
        <div class="panel-heading ${headingBg}">
          <h2 class="text-base font-bold m-0">${sec.num ? sec.num + '. ' : ''}${escapeHtml(sec.title)}</h2>
          <span class="rank-badge">${sec.count} 项</span>
        </div>
        <div class="panel-body space-y-5">
          ${renderIntroBlocks(sec.intro)}
          ${emptyHint}
          ${sec.library === 'schools' ? renderSchoolItems(sec.items) : sec.library === 'spaces' ? renderSpaceItems(sec.items) : renderGroupedItems(sec.items)}
          ${sec.subsections.map(sub => `
            <div id="${sub.id}" class="scroll-mt-28 pt-2 border-t border-[var(--border)] first:border-t-0 first:pt-0">
              <h3 class="text-sm font-bold text-[var(--foreground)] mb-2 flex items-center justify-between gap-2 pb-1.5 border-b border-[var(--border)]">
                <span>${sub.num} ${escapeHtml(sub.title)}</span>
                <span class="text-[11px] font-normal text-[var(--muted-foreground)]">${sub.count} 项</span>
              </h3>
              ${renderIntroBlocks(sub.intro)}
              ${renderGroupedItems(sub.items)}
              ${sub.groups.map(g => `
                <div id="${g.id}" class="scroll-mt-28 mt-3 pl-3 border-l-2 border-[#49a5de]/40">
                  <h3 class="text-xs font-bold text-[#49a5de] mb-1.5">${g.num} ${escapeHtml(g.title)}（${g.items.length}）</h3>
                  ${renderIntroBlocks(g.intro)}
                  ${renderGroupedItems(g.items)}
                </div>
              `).join('')}
            </div>
          `).join('')}
        </div>
      </section>
    `;
  });

  container.innerHTML = html;
}

function formatInlineArchiveLinks(text) {
  let html = escapeHtml(text);
  html = html.replace(/\*\*([^*]+)\*\*/g, '<strong class="font-semibold text-[var(--foreground)]">$1</strong>');
  html = html.replace(
    /(?:https?:\/\/)?simple-education\.org\/?/g,
    match => `<a href="https://web.archive.org/web/20240616054251/http://simple-education.org/" target="_blank" rel="noopener noreferrer" class="wiki-link">${match}</a>`
  );
  html = html.replace(
    /(?:https?:\/\/)?edungo\.org\/ngo/g,
    match => `<a href="https://web.archive.org/web/20240616053520/http://edungo.org/ngo" target="_blank" rel="noopener noreferrer" class="wiki-link">${match}</a>`
  );
  return html;
}

function renderHomeView() {
  const container = document.getElementById('homeView');
  if (!container || typeof HOME_DATA === 'undefined') return;

  const matStats = countAllRawStats(MATERIAL_SECTIONS);
  const ngoStats = countAllRawStats(NGO_SECTIONS);
  const youthStats = countAllRawStats(YOUTH_SECTIONS);
  const schoolRaw = typeof SCHOOL_SECTIONS !== 'undefined' ? SCHOOL_SECTIONS : [];
  const schoolStats = countAllRawStats(schoolRaw);
  const schoolUniqueCount = typeof SCHOOL_INDEX !== 'undefined' && SCHOOL_INDEX.length
    ? SCHOOL_INDEX.length
    : schoolStats.total;
  const spaceRaw = typeof SPACE_SECTIONS !== 'undefined' ? SPACE_SECTIONS : [];
  const spaceStats = countAllRawStats(spaceRaw);
  const totalCount = matStats.total + ngoStats.total + youthStats.total + schoolUniqueCount + spaceStats.total;
  const quickTags = ['绘本', '华德福', '支教', '书店', '数字游民', '学习社区'];

  const statsMap = {
    material: `${matStats.sections} 板块 · ${matStats.total} 条收录`,
    ngo: `${ngoStats.sections} 板块 · ${ngoStats.total} 条收录`,
    youth: `${youthStats.sections} 大板块 · ${youthStats.total} 条收录`,
    schools: `${schoolStats.sections} 类图谱 · ${schoolUniqueCount} 所`,
    spaces: `${spaceStats.sections} 城 · ${spaceStats.total} 处`
  };

  container.innerHTML = `
    <section class="panel">
      <div class="panel-heading bg-[#f2f8ff]">
        <h1 class="text-sm font-bold m-0">🌊 ${escapeHtml(HOME_DATA.title)}</h1>
        <span class="rank-badge">共收录 ${totalCount} 条</span>
      </div>
      <div class="panel-body space-y-3 text-xs md:text-[13px] leading-relaxed text-[var(--foreground)]">
        ${HOME_DATA.paragraphs.map(p => `<p>${formatInlineArchiveLinks(p)}</p>`).join('')}
        <div class="pt-2 border-t border-dashed border-[var(--border)] flex flex-wrap items-center justify-between gap-2.5">
          <a href="/all" onclick="event.preventDefault();setLibrary('ALL')" class="px-3 py-1.5 rounded bg-[#49a5de] text-white text-xs font-semibold hover:bg-[#3a94cc] no-underline cursor-pointer">
            🌐 浏览全部 ${totalCount} 条资源
          </a>
          <div class="flex flex-wrap items-center gap-1.5 text-[11px] text-[var(--muted-foreground)]">
            <span>热门直达检索：</span>
            ${quickTags.map(t => `<button onclick="quickSearch('${t}')" class="px-2 py-0.5 rounded border border-[var(--border)] bg-[var(--background)] hover:border-[#49a5de] hover:text-[#49a5de] cursor-pointer">${t}</button>`).join('')}
          </div>
        </div>
      </div>
    </section>

    <div class="grid grid-cols-1 md:grid-cols-2 gap-4 items-stretch">
      ${HOME_DATA.cards.map(card => `
        <section class="panel flex flex-col justify-between transition hover:shadow-md">
          <div>
            <div class="panel-heading" style="background-color: ${card.accentBg}; border-bottom-color: ${card.borderColor};">
              <h2 class="font-bold text-sm m-0">${card.icon} ${escapeHtml(card.title)}</h2>
              <span class="text-[11px] font-medium px-2 py-0.5 rounded bg-white/90 border border-[var(--border)] text-[var(--foreground)] shrink-0">${statsMap[card.library] || ''}</span>
            </div>
            <div class="panel-body space-y-2.5 text-xs leading-relaxed">
              <div class="text-[11px] font-semibold text-[#1d6fa5]">${escapeHtml(card.badge)}</div>
              <p class="text-[var(--foreground)]">${escapeHtml(card.summary)}</p>
              <div class="flex flex-wrap gap-1.5 pt-1">
                ${(card.tags || []).map(tag => `<span class="text-[10px] px-2 py-0.5 rounded bg-[var(--background)] border border-[var(--border)] text-[var(--muted-foreground)]">${escapeHtml(tag)}</span>`).join('')}
              </div>
            </div>
          </div>
          <div class="px-4 py-2.5 border-t border-[var(--border)] bg-[var(--background)] flex items-center justify-end">
            <a href="${LIB_TO_PATH[card.library] || '/'}" onclick="event.preventDefault();setLibrary('${card.library}')" class="text-xs font-semibold text-[#1d6fa5] hover:text-[#49a5de] hover:underline no-underline cursor-pointer">
              ${escapeHtml(card.cta)}
            </a>
          </div>
        </section>
      `).join('')}
    </div>
  `;
}

function renderAboutView() {
  const container = document.getElementById('aboutView');
  if (!container || typeof ABOUT_DATA === 'undefined') return;

  const renderBlock = b => {
    if (b.type === 'hr') {
      return `<hr class="border-t border-dashed border-[var(--border)] my-4" />`;
    }
    if (b.type === 'blockquote') {
      const inner = (b.blocks || []).map(ib => {
        if (ib.type === 'list') {
          return `<ul class="list-disc pl-5 space-y-1.5">${(ib.items || []).map(segs => `<li>${renderSegments(segs)}</li>`).join('')}</ul>`;
        }
        return `<p>${renderSegments(ib.segments)}</p>`;
      }).join('');
      return `<blockquote class="border-l-4 border-[#49a5de]/50 bg-[#f2f8ff]/60 px-4 py-3 rounded-r space-y-2.5 text-xs md:text-[13px] leading-relaxed text-[var(--foreground)]/90">${inner}</blockquote>`;
    }
    return `<p>${renderSegments(b.segments)}</p>`;
  };

  container.innerHTML = `
    <article class="panel">
      <div class="panel-heading bg-[#f2f8ff]">
        <h1 class="text-sm font-bold m-0">📖 ${escapeHtml(ABOUT_DATA.title || '关于本站')}</h1>
        <a href="/" onclick="event.preventDefault();setLibrary('HOME')" class="text-xs font-normal text-[#49a5de] hover:underline no-underline cursor-pointer">← 返回首页</a>
      </div>
      <div class="panel-body space-y-3.5 text-xs md:text-sm leading-relaxed text-[var(--foreground)]">
        ${(ABOUT_DATA.blocks || []).map(renderBlock).join('')}
        <div class="pt-3 border-t border-dashed border-[var(--border)] flex flex-wrap items-center justify-between gap-2 text-xs">
          <a href="/all" onclick="event.preventDefault();setLibrary('ALL')" class="px-3 py-1.5 rounded bg-[#49a5de] text-white font-semibold hover:bg-[#3a94cc] no-underline cursor-pointer">
            🌐 浏览全部目录资源
          </a>
          <a href="mailto:junjie@junjie.live" class="text-[#1d6fa5] hover:text-[#49a5de] hover:underline font-medium">
            ✉️ junjie@junjie.live
          </a>
        </div>
      </div>
    </article>
  `;
}

function renderAll() {
  const schoolRaw = typeof SCHOOL_SECTIONS !== 'undefined' ? SCHOOL_SECTIONS : [];
  const spaceRaw = typeof SPACE_SECTIONS !== 'undefined' ? SPACE_SECTIONS : [];
  const filteredMat = filterLibrarySections(MATERIAL_SECTIONS, 1);
  const filteredNgo = filterLibrarySections(
    NGO_SECTIONS,
    state.library === 'ALL' ? MATERIAL_SECTIONS.length + 1 : 1
  );
  const filteredYouth = filterLibrarySections(
    YOUTH_SECTIONS,
    state.library === 'ALL' ? MATERIAL_SECTIONS.length + NGO_SECTIONS.length + 1 : 1
  );
  const filteredSchools = filterLibrarySections(
    schoolRaw,
    state.library === 'ALL' ? MATERIAL_SECTIONS.length + NGO_SECTIONS.length + YOUTH_SECTIONS.length + 1 : 1
  );
  const filteredSpaces = filterLibrarySections(
    spaceRaw,
    state.library === 'ALL' ? MATERIAL_SECTIONS.length + NGO_SECTIONS.length + YOUTH_SECTIONS.length + schoolRaw.length + 1 : 1
  );

  const matHits = filteredMat.reduce((acc, s) => acc + s.count, 0);
  const ngoHits = filteredNgo.reduce((acc, s) => acc + s.count, 0);
  const youthHits = filteredYouth.reduce((acc, s) => acc + s.count, 0);
  const schoolHits = filteredSchools.reduce((acc, s) => acc + s.count, 0);
  const spaceHits = filteredSpaces.reduce((acc, s) => acc + s.count, 0);
  const allHits = matHits + ngoHits + youthHits + schoolHits + spaceHits;

  document.getElementById('tabCountAll').textContent = `(${allHits})`;
  document.getElementById('tabCountMat').textContent = `(${matHits})`;
  document.getElementById('tabCountNgo').textContent = `(${ngoHits})`;
  document.getElementById('tabCountYouth').textContent = `(${youthHits})`;
  const tabSchoolsEl = document.getElementById('tabCountSchools');
  if (tabSchoolsEl) tabSchoolsEl.textContent = `(${schoolHits})`;
  const tabSpacesEl = document.getElementById('tabCountSpaces');
  if (tabSpacesEl) tabSpacesEl.textContent = `(${spaceHits})`;

  const isHome = state.library === 'HOME';
  const isAbout = state.library === 'ABOUT';
  const isArchive = state.library === 'schools_cases' || state.library === 'topic_migrant';
  const isEditorial = isHome || isAbout || isArchive;
  const isSchoolsFamily = state.library === 'schools' || state.library === 'schools_cases';
  const subNavEl = document.getElementById('schoolsSubNav');
  const editorialEl = document.getElementById('editorialLayout');
  const homeEl = document.getElementById('homeView');
  const aboutEl = document.getElementById('aboutView');
  const archiveEl = document.getElementById('archiveView');
  const dirEl = document.getElementById('directoryView');
  const mobTocBtn = document.getElementById('mobileTocBtn');
  if (subNavEl) subNavEl.classList.toggle('hidden', !isSchoolsFamily);
  if (editorialEl) editorialEl.classList.toggle('hidden', !isEditorial);
  if (homeEl) homeEl.classList.toggle('hidden', !isHome);
  if (aboutEl) aboutEl.classList.toggle('hidden', !isAbout);
  if (archiveEl) archiveEl.classList.toggle('hidden', !isArchive);
  if (dirEl) dirEl.classList.toggle('hidden', isEditorial);
  if (mobTocBtn) mobTocBtn.classList.toggle('hidden', isEditorial);

  if (isHome) {
    const mobDrawer = document.getElementById('mobileTocDrawer');
    if (mobDrawer) mobDrawer.classList.add('hidden');
    renderHomeView();
    return;
  }

  if (isAbout) {
    const mobDrawer = document.getElementById('mobileTocDrawer');
    if (mobDrawer) mobDrawer.classList.add('hidden');
    renderAboutView();
    return;
  }

  if (isArchive) {
    const mobDrawer = document.getElementById('mobileTocDrawer');
    if (mobDrawer) mobDrawer.classList.add('hidden');
    renderArchiveView();
    return;
  }

  renderIntroEssay();

  let activeFiltered = [];
  if (state.library === 'material') activeFiltered = filteredMat;
  else if (state.library === 'ngo') activeFiltered = filteredNgo;
  else if (state.library === 'youth') activeFiltered = filteredYouth;
  else if (state.library === 'schools') activeFiltered = filteredSchools;
  else if (state.library === 'spaces') activeFiltered = filteredSpaces;
  else activeFiltered = [...filteredMat, ...filteredNgo, ...filteredYouth, ...filteredSchools, ...filteredSpaces];

  const activeSections =
    state.library === 'material'
      ? MATERIAL_SECTIONS
      : state.library === 'ngo'
        ? NGO_SECTIONS
        : state.library === 'youth'
          ? YOUTH_SECTIONS
          : state.library === 'schools'
            ? schoolRaw
            : state.library === 'spaces'
              ? spaceRaw
              : [...MATERIAL_SECTIONS, ...NGO_SECTIONS, ...YOUTH_SECTIONS, ...schoolRaw, ...spaceRaw];
  const rawStats = countAllRawStats(activeSections);

  const subText = rawStats.subCount ? ` · ${rawStats.subCount} 个细分领域` : '';
  const schoolUniqueTotal = typeof SCHOOL_INDEX !== 'undefined' && SCHOOL_INDEX.length
    ? SCHOOL_INDEX.length
    : rawStats.total;
  document.getElementById('totalStatsBadge').textContent =
    state.library === 'schools'
      ? `${rawStats.sections} 类图谱 · ${schoolUniqueTotal} 所（跨类共 ${rawStats.total} 条次）`
      : state.library === 'spaces'
        ? `${rawStats.sections} 座城市 · 共 ${rawStats.total} 处空间`
        : `${rawStats.sections} 大板块${subText} · 共 ${rawStats.total} 条收录`;

  const pendingBtn = document.querySelector('[data-status="pending"]');
  const archivedBtn = document.querySelector('[data-status="archived"]');
  if (pendingBtn) pendingBtn.classList.toggle('hidden', rawStats.pendingCount === 0);
  if (archivedBtn) archivedBtn.classList.toggle('hidden', rawStats.archivedCount === 0);

  const mediaWrap = document.getElementById('mediaFilterWrapper');
  if (mediaWrap) {
    mediaWrap.classList.toggle('hidden', ['ngo', 'youth', 'schools', 'spaces'].includes(state.library));
  }

  const schoolWrap = document.getElementById('schoolFilterWrapper');
  if (schoolWrap) {
    schoolWrap.classList.toggle('hidden', state.library !== 'schools');
  }

  const spaceWrap = document.getElementById('spaceFilterWrapper');
  if (spaceWrap) {
    spaceWrap.classList.toggle('hidden', state.library !== 'spaces');
  }

  const idxBtn = document.getElementById('openIndexBtn');
  if (idxBtn && typeof NGO_INDEX !== 'undefined') {
    const showIdx = (state.library === 'ALL' || state.library === 'ngo') && NGO_INDEX.length > 0;
    idxBtn.classList.toggle('hidden', !showIdx);
    idxBtn.textContent = `📋 机构总索引 (${NGO_INDEX.length})`;
  }

  const schoolIdxBtn = document.getElementById('openSchoolIndexBtn');
  if (schoolIdxBtn && typeof SCHOOL_INDEX !== 'undefined') {
    const showSchoolIdx = (state.library === 'ALL' || state.library === 'schools') && SCHOOL_INDEX.length > 0;
    schoolIdxBtn.classList.toggle('hidden', !showSchoolIdx);
    schoolIdxBtn.textContent = `📋 学校总索引 (${SCHOOL_INDEX.length})`;
  }

  const hasSchoolFilter = state.schoolBoarding !== 'ALL' || state.schoolHasWebsite || state.schoolHasWechat || state.schoolFullOnly;
  const hasSpaceFilter = state.spaceTag !== 'ALL' || state.spaceFreeEntryOnly;
  const matchedCount = activeFiltered.reduce((acc, s) => acc + s.count, 0);
  document.getElementById('filterSummary').textContent =
    (state.query || state.status !== 'ALL' || state.media !== 'ALL' || hasSchoolFilter || hasSpaceFilter)
      ? `当前筛选匹配 ${matchedCount} 条`
      : `显示全部 ${rawStats.total} 条`;

  renderToc(activeFiltered);
  renderContent(activeFiltered);
}

function toggleWikiToc() {
  const body = document.getElementById('wikiTocList');
  const link = document.getElementById('wikiTocToggle');
  if (!body || !link) return;
  const hidden = body.classList.toggle('hidden');
  link.textContent = hidden ? '显示' : '隐藏';
}

function renderArchiveView() {
  const container = document.getElementById('archiveView');
  if (!container || typeof ARCHIVE_DATA === 'undefined') return;
  const html = ARCHIVE_DATA[state.library];
  if (html) {
    container.innerHTML = html;
  }
}

function syncTabButtons() {
  const activePrimary = state.library === 'schools_cases'
    ? 'schools'
    : state.library;
  document.querySelectorAll('.lib-tab').forEach(btn => {
    const isActive = btn.dataset.lib === activePrimary;
    btn.classList.toggle('active', isActive);
    btn.classList.toggle('text-[var(--muted-foreground)]', !isActive);
  });
  document.querySelectorAll('.subnav-tab').forEach(btn => {
    const isSubActive = btn.dataset.subnav === state.library;
    btn.classList.toggle('chip-active', isSubActive);
    btn.classList.toggle('bg-[var(--background)]', !isSubActive);
    btn.classList.toggle('text-[var(--foreground)]', !isSubActive);
  });
  document.querySelectorAll('.topic-nav-link').forEach(btn => {
    const isTopicActive = btn.dataset.topicnav === state.library;
    btn.classList.toggle('bg-[#eef7fc]', isTopicActive);
    btn.classList.toggle('text-[#49a5de]', isTopicActive);
    btn.classList.toggle('font-bold', isTopicActive);
  });
}

function syncSchoolFilterButtons() {
  document.querySelectorAll('.school-boarding-btn').forEach(b => {
    b.classList.toggle('chip-active', b.dataset.schoolBoarding === state.schoolBoarding);
  });
  const webBtn = document.getElementById('schoolWebsiteOnlyBtn');
  if (webBtn) webBtn.classList.toggle('chip-active', state.schoolHasWebsite);
  const wxBtn = document.getElementById('schoolWechatOnlyBtn');
  if (wxBtn) wxBtn.classList.toggle('chip-active', state.schoolHasWechat);
  const fullBtn = document.getElementById('schoolFullOnlyBtn');
  if (fullBtn) fullBtn.classList.toggle('chip-active', state.schoolFullOnly);
}

function setSchoolBoardingFilter(boarding) {
  state.schoolBoarding = boarding;
  syncSchoolFilterButtons();
  renderAll();
}

function toggleSchoolWebsiteOnly() {
  state.schoolHasWebsite = !state.schoolHasWebsite;
  syncSchoolFilterButtons();
  renderAll();
}

function toggleSchoolWechatOnly() {
  state.schoolHasWechat = !state.schoolHasWechat;
  syncSchoolFilterButtons();
  renderAll();
}

function toggleSchoolFullOnly() {
  state.schoolFullOnly = !state.schoolFullOnly;
  syncSchoolFilterButtons();
  renderAll();
}

function syncSpaceFilterButtons() {
  document.querySelectorAll('.space-tag-btn').forEach(b => {
    b.classList.toggle('chip-active', b.dataset.spaceTag === state.spaceTag);
  });
  const freeBtn = document.getElementById('spaceFreeEntryBtn');
  if (freeBtn) freeBtn.classList.toggle('chip-active', state.spaceFreeEntryOnly);
}

function setSpaceTagFilter(tag) {
  state.spaceTag = tag;
  syncSpaceFilterButtons();
  renderAll();
}

function toggleSpaceFreeEntryOnly() {
  state.spaceFreeEntryOnly = !state.spaceFreeEntryOnly;
  syncSpaceFilterButtons();
  renderAll();
}

function syncBrowserUrl(replace = false) {
  document.title = LIB_TITLES[state.library] || LIB_TITLES.HOME;
  if (window.location.protocol === 'file:' || !window.history || !window.history.pushState) return;
  const basePath = LIB_TO_PATH[state.library] || '/';
  const rawQuery = (document.getElementById('searchInput')?.value || state.query || '').trim();
  const nextUrl = rawQuery ? `${basePath}?q=${encodeURIComponent(rawQuery)}` : basePath;
  const currentUrl = window.location.pathname + window.location.search;
  if (currentUrl === nextUrl) return;
  if (replace) {
    window.history.replaceState({ library: state.library, query: rawQuery }, '', nextUrl);
  } else {
    window.history.pushState({ library: state.library, query: rawQuery }, '', nextUrl);
  }
}

function setLibrary(lib, options = {}) {
  const { pushUrl = true, scrollTop = true } = options;
  state.library = lib;
  if ((lib === 'material' || lib === 'youth' || lib === 'spaces') && ['archived', 'pending'].includes(state.status)) {
    state.status = 'ALL';
    document.querySelectorAll('.status-btn').forEach(b => {
      b.classList.toggle('chip-active', b.dataset.status === 'ALL');
    });
  }
  if (['ngo', 'youth', 'schools', 'spaces'].includes(lib) && state.media !== 'ALL') {
    state.media = 'ALL';
    document.querySelectorAll('.media-btn').forEach(b => {
      b.classList.toggle('chip-active', b.dataset.media === 'ALL');
    });
  }
  if (lib !== 'schools') {
    state.schoolBoarding = 'ALL';
    state.schoolHasWebsite = false;
    state.schoolHasWechat = false;
    state.schoolFullOnly = false;
    syncSchoolFilterButtons();
  }
  if (lib !== 'spaces') {
    state.spaceTag = 'ALL';
    state.spaceFreeEntryOnly = false;
    syncSpaceFilterButtons();
  }
  syncTabButtons();
  if (pushUrl) syncBrowserUrl(false);
  else document.title = LIB_TITLES[state.library] || LIB_TITLES.HOME;
  renderAll();
  if (scrollTop) window.scrollTo({ top: 0, behavior: 'smooth' });
}

function quickSearch(term) {
  state.library = 'ALL';
  syncTabButtons();
  onSearchInput(term, { replaceUrl: false });
  window.scrollTo({ top: 0, behavior: 'smooth' });
}

function setMediaFilter(media) {
  state.media = media;
  document.querySelectorAll('.media-btn').forEach(b => {
    b.classList.toggle('chip-active', b.dataset.media === media);
  });
  renderAll();
}

function onSearchInput(val, options = {}) {
  const { syncUrl = true, replaceUrl = true } = options;
  state.query = val.trim().toLowerCase();
  if (state.query && ['HOME', 'ABOUT', 'schools_cases', 'topic_migrant'].includes(state.library)) {
    state.library = 'ALL';
    syncTabButtons();
  }
  const sInput = document.getElementById('searchInput');
  const mInput = document.getElementById('mobileSearchInput');
  if (sInput.value !== val) sInput.value = val;
  if (mInput.value !== val) mInput.value = val;

  document.getElementById('clearSearchBtn').classList.toggle('hidden', !val);
  document.getElementById('mobileClearSearchBtn').classList.toggle('hidden', !val);
  if (syncUrl) syncBrowserUrl(replaceUrl);
  renderAll();
}

function clearSearch() {
  onSearchInput('');
}

function setStatusFilter(status) {
  state.status = status;
  document.querySelectorAll('.status-btn').forEach(b => {
    b.classList.toggle('chip-active', b.dataset.status === status);
  });
  renderAll();
}

function resetFilters() {
  state.library = 'ALL';
  state.status = 'ALL';
  state.media = 'ALL';
  state.schoolBoarding = 'ALL';
  state.schoolHasWebsite = false;
  state.schoolHasWechat = false;
  state.schoolFullOnly = false;
  syncSchoolFilterButtons();
  state.spaceTag = 'ALL';
  state.spaceFreeEntryOnly = false;
  syncSpaceFilterButtons();
  document.querySelectorAll('.lib-tab').forEach(btn => {
    const isActive = btn.dataset.lib === 'ALL';
    btn.classList.toggle('active', isActive);
    btn.classList.toggle('text-[var(--muted-foreground)]', !isActive);
  });
  document.querySelectorAll('.status-btn').forEach(b => {
    b.classList.toggle('chip-active', b.dataset.status === 'ALL');
  });
  document.querySelectorAll('.media-btn').forEach(b => {
    b.classList.toggle('chip-active', b.dataset.media === 'ALL');
  });
  onSearchInput('', { syncUrl: true, replaceUrl: false });
}

function toggleMobileToc() {
  document.getElementById('mobileTocDrawer').classList.toggle('hidden');
}

function openIndexModal(mode = 'ngo') {
  state.indexMode = mode === 'schools' ? 'schools' : 'ngo';
  const titleEl = document.getElementById('indexModalTitle');
  const inp = document.getElementById('indexSearchInput');
  if (titleEl) {
    titleEl.textContent = state.indexMode === 'schools'
      ? '📋 寻找教育的更多可能总索引（183 所 · 支持反查多类归属）'
      : '📋 教育 NGO 机构总索引（支持反查多类归属）';
  }
  if (inp) {
    inp.placeholder = state.indexMode === 'schools'
      ? '输入校名、省市、类别号（如：云谷、深圳、4、新）...'
      : '输入机构名或类别号（如：满天星、14、新）...';
    inp.value = '';
  }
  document.getElementById('indexModal').classList.remove('hidden');
  renderIndexTable('');
  setTimeout(() => inp && inp.focus(), 30);
}

function closeIndexModal() {
  document.getElementById('indexModal').classList.add('hidden');
}

function jumpToOrg(name) {
  closeIndexModal();
  const cleanName = name.split(/[（(/｜]/)[0].trim();
  const targetLib = state.indexMode === 'schools' ? 'schools' : 'ngo';
  if (state.library !== targetLib && state.library !== 'ALL') {
    setLibrary(targetLib);
  }
  onSearchInput(cleanName);
}

function renderIndexTable(q) {
  const term = (q || '').trim().toLowerCase();

  if (state.indexMode === 'schools') {
    if (typeof SCHOOL_INDEX === 'undefined') return;
    const rows = term
      ? SCHOOL_INDEX.filter(r =>
        `${r.name} ${r.region} ${r.categories} ${r.nature} ${r.source}`.toLowerCase().includes(term)
      )
      : SCHOOL_INDEX;

    if (!rows.length) {
      document.getElementById('indexTableBody').innerHTML =
        `<div class="text-center text-[var(--muted-foreground)] py-8">未找到匹配的学校索引</div>`;
      return;
    }

    document.getElementById('indexTableBody').innerHTML = `
      <table class="w-full border-collapse text-left">
        <thead>
          <tr class="border-b border-[var(--border)] text-[var(--muted-foreground)]">
            <th class="py-1.5 pr-2 font-semibold w-10">#</th>
            <th class="py-1.5 pr-3 font-semibold">学校名称（点击检索）</th>
            <th class="py-1.5 px-2 font-semibold">地区</th>
            <th class="py-1.5 px-2 font-semibold w-20">9 类归属</th>
            <th class="py-1.5 pl-2 font-semibold">类型 / 状态</th>
          </tr>
        </thead>
        <tbody>
          ${rows.map(r => `
            <tr class="border-b border-dashed border-[#eef1f5] hover:bg-[var(--background)]">
              <td class="py-1.5 pr-2 text-[var(--muted-foreground)]">${escapeHtml(r.num)}</td>
              <td class="py-1.5 pr-3">
                <button onclick="jumpToOrg('${escapeHtml(r.name).replace(/'/g, "\\'")}')" class="text-left text-[#1d6fa5] hover:text-[#49a5de] hover:underline font-medium cursor-pointer">${escapeHtml(r.name)}</button>
              </td>
              <td class="py-1.5 px-2 text-[var(--muted-foreground)]">${escapeHtml(r.region)}</td>
              <td class="py-1.5 px-2 text-[var(--foreground)] font-medium">${escapeHtml(r.categories)}</td>
              <td class="py-1.5 pl-2 text-[var(--muted-foreground)]">${escapeHtml(r.nature)} · ${escapeHtml(r.source)}</td>
            </tr>
          `).join('')}
        </tbody>
      </table>
    `;
    return;
  }

  if (typeof NGO_INDEX === 'undefined') return;
  const rows = term
    ? NGO_INDEX.filter(r =>
      `${r.name} ${r.categories} ${r.source}`.toLowerCase().includes(term)
    )
    : NGO_INDEX;

  if (!rows.length) {
    document.getElementById('indexTableBody').innerHTML =
      `<div class="text-center text-[var(--muted-foreground)] py-8">未找到匹配的机构索引</div>`;
    return;
  }

  document.getElementById('indexTableBody').innerHTML = `
    <table class="w-full border-collapse text-left">
      <thead>
        <tr class="border-b border-[var(--border)] text-[var(--muted-foreground)]">
          <th class="py-1.5 pr-3 font-semibold">机构（点击检索）</th>
          <th class="py-1.5 px-3 font-semibold w-28">15 类归属</th>
          <th class="py-1.5 pl-3 font-semibold w-32">收录状态</th>
        </tr>
      </thead>
      <tbody>
        ${rows.map(r => `
          <tr class="border-b border-dashed border-[#eef1f5] hover:bg-[var(--background)]">
            <td class="py-1.5 pr-3">
              <button onclick="jumpToOrg('${escapeHtml(r.name).replace(/'/g, "\\'")}')" class="text-left text-[#1d6fa5] hover:text-[#49a5de] hover:underline font-medium cursor-pointer">${escapeHtml(r.name)}</button>
            </td>
            <td class="py-1.5 px-3 text-[var(--foreground)]">${escapeHtml(r.categories)}</td>
            <td class="py-1.5 pl-3 text-[var(--muted-foreground)]">${escapeHtml(r.source)}</td>
          </tr>
        `).join('')}
      </tbody>
    </table>
  `;
}

function toggleIntro() {
  state.introOpen = !state.introOpen;
  document.getElementById('introBody').classList.toggle('hidden', !state.introOpen);
  document.getElementById('introToggleBtn').textContent = state.introOpen ? '收起' : '展开';
}

function renderIntroEssay() {
  const box = document.getElementById('introBody');
  const headingTitle = document.getElementById('introHeadingTitle');
  const headingBar = document.getElementById('introHeadingBar');
  if (!box) return;

  if (typeof SECTION_INTROS !== 'undefined' && SECTION_INTROS[state.library]) {
    const secIntro = SECTION_INTROS[state.library];
    if (headingTitle) headingTitle.textContent = secIntro.heading;
    if (headingBar) {
      headingBar.className = `panel-heading ${secIntro.headingBg || 'bg-[#f2f8ff]'}`;
    }

    const parts = [];
    const listIdx = secIntro.listAfterIndex !== undefined ? secIntro.listAfterIndex : 0;
    (secIntro.paragraphs || []).forEach((p, idx) => {
      parts.push(`<p>${formatInlineArchiveLinks(p)}</p>`);
      if (idx === listIdx && secIntro.list && secIntro.list.length) {
        parts.push(`
          <ol class="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-x-4 gap-y-1 pl-5 list-decimal text-xs bg-[var(--background)] border border-[var(--border)] rounded p-2.5">
            ${secIntro.list.map(c => `<li>${escapeHtml(c)}</li>`).join('')}
          </ol>
        `);
      }
    });
    box.innerHTML = parts.join('');
    return;
  }

  if (typeof INTRO_DATA === 'undefined') return;
  const listHtml = `
    <ol class="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-x-4 gap-y-1 pl-5 list-decimal text-xs bg-[var(--background)] border border-[var(--border)] rounded p-2.5">
      ${INTRO_DATA.sevenCategories.map(c => `<li>${escapeHtml(c)}</li>`).join('')}
    </ol>
  `;

  box.innerHTML = [
    ...INTRO_DATA.paragraphs.map(p => `<p>${formatInlineArchiveLinks(p)}</p>`),
    listHtml,
    ...INTRO_DATA.afterParagraphs.map(p => `<p>${formatInlineArchiveLinks(p)}</p>`)
  ].join('');
}

function initMeta() {
  if (typeof RESOURCE_META !== 'undefined') {
    document.getElementById('backHomeLink').href = RESOURCE_META.homeUrl;
    document.getElementById('backHomeLink').textContent = `← ${RESOURCE_META.homeLabel}`;
  }
}

function resolveLibraryFromLocation() {
  const params = new URLSearchParams(window.location.search);
  const libParam = params.get('lib');
  if (libParam && ['HOME', 'material', 'ngo', 'youth', 'schools', 'schools_cases', 'topic_migrant', 'spaces', 'ALL', 'ABOUT'].includes(libParam)) {
    return { lib: libParam, q: params.get('q') || '' };
  }
  const normPath = window.location.pathname.replace(/\/index\.html$/, '').replace(/\/+$/, '') || '/';
  const pathLib = PATH_TO_LIB[normPath] || 'HOME';
  return { lib: pathLib, q: params.get('q') || '' };
}

function initFromQueryParams() {
  const { lib, q } = resolveLibraryFromLocation();
  state.library = lib;
  syncTabButtons();
  if (q) {
    onSearchInput(q, { syncUrl: true, replaceUrl: true });
    return true;
  }
  syncBrowserUrl(true);
  return false;
}

window.addEventListener('popstate', () => {
  const { lib, q } = resolveLibraryFromLocation();
  setLibrary(lib, { pushUrl: false, scrollTop: false });
  onSearchInput(q, { syncUrl: false });
});

initMeta();
if (!initFromQueryParams()) {
  renderAll();
}
