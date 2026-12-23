const state = {
  library: 'HOME', // 'HOME' | 'happening' | 'material' | 'ngo' | 'youth' | 'ALL'
  query: '',
  status: 'ALL',
  media: 'ALL',
  happeningFilter: 'ALL', // 'ALL' | 'active' | 'ended'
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
    ...(item.secondaryTags || []),
    ...(item.tags || [])
  ];
  if (item.children && item.children.length) {
    item.children.forEach(c => parts.push(getSearchableText(c)));
  }
  return parts.join(' ').toLowerCase();
}

function itemMatches(item) {
  if (state.status === 'star') {
    if (!item.isStar) return false;
  } else if (state.status === 'new') {
    if (!item.isNew) return false;
  } else if (state.status !== 'ALL' && (item.status || 'listed') !== state.status) {
    return false;
  }
  if (state.media !== 'ALL' && item.mediaType !== state.media) {
    return false;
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
  let activeCount = 0;
  let archivedCount = 0;
  let starCount = 0;
  let newCount = 0;
  let subCount = 0;

  const inspect = list => {
    (list || []).forEach(it => {
      total += 1;
      if (it.status === 'active') activeCount += 1;
      if (it.status === 'archived') archivedCount += 1;
      if (it.isStar) starCount += 1;
      if (it.isNew) newCount += 1;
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

  return { sections: sections.length, subCount, total, activeCount, archivedCount, starCount, newCount };
}

function renderItemBadges(item) {
  const badges = [];
  if (item.mediaType) {
    badges.push(`<span class="inline-block text-[10px] px-1.5 py-0.5 rounded bg-teal-50 text-teal-700 border border-teal-200 ml-1.5 align-middle font-medium">${escapeHtml(item.mediaType)}</span>`);
  }
  if (item.lang) {
    badges.push(`<span class="inline-block text-[10px] px-1.5 py-0.5 rounded bg-indigo-50 text-indigo-700 border border-indigo-200 ml-1.5 align-middle">${escapeHtml(item.lang)}</span>`);
  }
  if (item.isStar) {
    badges.push(`<span class="inline-block text-[10px] px-1.5 py-0.5 rounded bg-amber-50 text-amber-700 border border-amber-200 ml-1.5 align-middle font-medium">⭐ 重点</span>`);
  }
  if (item.isNew) {
    badges.push(`<span class="inline-block text-[10px] px-1.5 py-0.5 rounded bg-sky-50 text-sky-700 border border-sky-200 ml-1.5 align-middle">新·待核实</span>`);
  }
  if (item.status === 'active') {
    badges.push(`<span class="inline-block text-[10px] px-1.5 py-0.5 rounded bg-emerald-50 text-emerald-700 border border-emerald-200 ml-1.5 align-middle">已核实</span>`);
  } else if (item.status === 'archived') {
    badges.push(`<span class="inline-block text-[10px] px-1.5 py-0.5 rounded bg-rose-50 text-rose-700 border border-rose-200 ml-1.5 align-middle">已停办/失效</span>`);
  }
  (item.secondaryTags || []).forEach(st => {
    badges.push(`<span class="inline-block text-[10px] px-1.5 py-0.5 rounded bg-slate-100 text-slate-600 border border-slate-200 ml-1.5 align-middle">${escapeHtml(st)}</span>`);
  });
  return badges.join('');
}

function renderPlatformBadge(platform) {
  if (!platform) return '';
  return `<span class="inline-block text-[10px] px-1.5 py-0.5 rounded bg-[#49a5de]/10 text-[#1d6fa5] border border-[#49a5de]/25 ml-1.5 align-middle">${escapeHtml(platform)}</span>`;
}

function isExpiredLink(url, text) {
  const u = String(url || '').toLowerCase();
  const t = String(text || '');
  return u.includes('renren.com') || t.includes('人人');
}

function renderLinkHtml(label, url, archiveUrl) {
  const targetUrl = url || archiveUrl;
  if (!targetUrl) return `<span>${escapeHtml(label)}</span>`;
  const isSimpleEdu = targetUrl.includes('simple-education.org');
  const finalHref = isSimpleEdu && archiveUrl ? archiveUrl : targetUrl;
  if (isExpiredLink(targetUrl, label)) {
    return `<a href="${escapeHtml(finalHref)}" target="_blank" rel="noopener noreferrer" class="text-[var(--muted-foreground)] line-through decoration-rose-400/70 hover:text-rose-600" title="人人网已失效">${escapeHtml(label)}</a><span class="inline-block text-[10px] px-1 py-0 rounded bg-rose-50 text-rose-600 border border-rose-200 ml-1 align-middle">失效</span>`;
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

function renderIntroBlocks(intros) {
  if (!intros || !intros.length) return '';
  return `
    <div class="mb-3 p-2.5 rounded bg-[#eef7fc]/70 border border-[#49a5de]/25 text-xs leading-relaxed space-y-1">
      ${intros.map(p => `<div>${p.segments ? renderSegments(p.segments) : escapeHtml(p.text)}</div>`).join('')}
    </div>
  `;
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
            : '🧑‍🎓 青年组织目录';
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
          : '🧑‍🎓 三、青年发展与学生组织目录';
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
        : 'bg-[#f2f8ff]';
    const starBadge = sec.isStar
      ? `<span class="ml-2 text-[11px] font-medium px-1.5 py-0.5 rounded bg-amber-50 text-amber-700 border border-amber-200">⭐ 重点议题</span>`
      : '';
    const emptyHint = (!sec.items.length && !sec.subsections.length && sec.emptyNote)
      ? `<div class="text-xs text-[var(--muted-foreground)] italic py-1">${escapeHtml(sec.emptyNote)}</div>`
      : '';

    html += `
      <section id="${sec.id}" class="panel scroll-mt-28">
        <div class="panel-heading ${headingBg}">
          <span class="text-base font-bold">${sec.num ? sec.num + '. ' : ''}${escapeHtml(sec.title)}${starBadge}</span>
          <span class="rank-badge">${sec.count} 项</span>
        </div>
        <div class="panel-body space-y-5">
          ${renderIntroBlocks(sec.intro)}
          ${emptyHint}
          ${renderGroupedItems(sec.items)}
          ${sec.subsections.map(sub => `
            <div id="${sub.id}" class="scroll-mt-28 pt-2 border-t border-[var(--border)] first:border-t-0 first:pt-0">
              <h2 class="text-sm font-bold text-[var(--foreground)] mb-2 flex items-center justify-between gap-2 pb-1.5 border-b border-[var(--border)]">
                <span>${sub.num} ${escapeHtml(sub.title)}</span>
                <span class="text-[11px] font-normal text-[var(--muted-foreground)]">${sub.count} 项</span>
              </h2>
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
  html = html.replace(
    'http://simple-education.org/',
    '<a href="https://web.archive.org/web/20240616054251/http://simple-education.org/" target="_blank" rel="noopener noreferrer" class="wiki-link">http://simple-education.org/</a>'
  );
  html = html.replace(
    'http://edungo.org/ngo',
    '<a href="https://web.archive.org/web/20240616053520/http://edungo.org/ngo" target="_blank" rel="noopener noreferrer" class="wiki-link">http://edungo.org/ngo</a>'
  );
  return html;
}

function renderHomeView() {
  const container = document.getElementById('homeView');
  if (!container || typeof HOME_DATA === 'undefined') return;

  const matStats = countAllRawStats(MATERIAL_SECTIONS);
  const ngoStats = countAllRawStats(NGO_SECTIONS);
  const youthStats = countAllRawStats(YOUTH_SECTIONS);
  const totalCount = matStats.total + ngoStats.total + youthStats.total;
  const quickTags = ['绘本', '华德福', '支教', '阅读', '创客', 'UNESCO'];

  const statsMap = {
    material: `${matStats.sections} 板块 · ${matStats.total} 条收录`,
    ngo: `${ngoStats.sections} 板块 · ${ngoStats.total} 条收录`,
    youth: `${youthStats.sections} 大板块 · ${youthStats.total} 条收录`
  };

  container.innerHTML = `
    <section class="panel">
      <div class="panel-heading bg-[#f2f8ff]">
        <span>🌊 ${escapeHtml(HOME_DATA.title)}</span>
        <span class="rank-badge">共收录 ${totalCount} 条</span>
      </div>
      <div class="panel-body space-y-3 text-xs md:text-[13px] leading-relaxed text-[var(--foreground)]">
        ${HOME_DATA.paragraphs.map(p => `<p>${formatInlineArchiveLinks(p)}</p>`).join('')}
        <div class="pt-2 border-t border-dashed border-[var(--border)] flex flex-wrap items-center justify-between gap-2.5">
          <button onclick="setLibrary('ALL')" class="px-3 py-1.5 rounded bg-[#49a5de] text-white text-xs font-semibold hover:bg-[#3a94cc] cursor-pointer">
            🌐 浏览全部 ${totalCount} 条资源
          </button>
          <div class="flex flex-wrap items-center gap-1.5 text-[11px] text-[var(--muted-foreground)]">
            <span>热门直达检索：</span>
            ${quickTags.map(t => `<button onclick="quickSearch('${t}')" class="px-2 py-0.5 rounded border border-[var(--border)] bg-[var(--background)] hover:border-[#49a5de] hover:text-[#49a5de] cursor-pointer">${t}</button>`).join('')}
          </div>
        </div>
      </div>
    </section>

    <div class="grid grid-cols-1 md:grid-cols-3 gap-4 items-stretch">
      ${HOME_DATA.cards.map(card => `
        <section class="panel flex flex-col justify-between transition hover:shadow-md">
          <div>
            <div class="panel-heading" style="background-color: ${card.accentBg}; border-bottom-color: ${card.borderColor};">
              <span class="font-bold text-sm">${card.icon} ${escapeHtml(card.title)}</span>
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
            <button onclick="setLibrary('${card.library}')" class="text-xs font-semibold text-[#1d6fa5] hover:text-[#49a5de] hover:underline cursor-pointer">
              ${escapeHtml(card.cta)}
            </button>
          </div>
        </section>
      `).join('')}
    </div>
  `;
}

function renderAll() {
  const filteredMat = filterLibrarySections(MATERIAL_SECTIONS, 1);
  const filteredNgo = filterLibrarySections(
    NGO_SECTIONS,
    state.library === 'ALL' ? MATERIAL_SECTIONS.length + 1 : 1
  );
  const filteredYouth = filterLibrarySections(
    YOUTH_SECTIONS,
    state.library === 'ALL' ? MATERIAL_SECTIONS.length + NGO_SECTIONS.length + 1 : 1
  );

  const matHits = filteredMat.reduce((acc, s) => acc + s.count, 0);
  const ngoHits = filteredNgo.reduce((acc, s) => acc + s.count, 0);
  const youthHits = filteredYouth.reduce((acc, s) => acc + s.count, 0);
  const allHits = matHits + ngoHits + youthHits;

  document.getElementById('tabCountAll').textContent = `(${allHits})`;
  document.getElementById('tabCountMat').textContent = `(${matHits})`;
  document.getElementById('tabCountNgo').textContent = `(${ngoHits})`;
  document.getElementById('tabCountYouth').textContent = `(${youthHits})`;

  const hapList = typeof HAPPENING_ITEMS !== 'undefined' ? HAPPENING_ITEMS : [];
  const activeHapCount = hapList.filter(it => !isHappeningExpired(it)).length;
  const hapTabEl = document.getElementById('tabCountHappening');
  if (hapTabEl) hapTabEl.textContent = hapList.length ? `(${activeHapCount})` : '';

  const isHome = state.library === 'HOME';
  const isHappening = state.library === 'happening';
  const homeEl = document.getElementById('homeView');
  const hapEl = document.getElementById('happeningView');
  const dirEl = document.getElementById('directoryView');
  const mobTocBtn = document.getElementById('mobileTocBtn');
  if (homeEl) homeEl.classList.toggle('hidden', !isHome);
  if (hapEl) hapEl.classList.toggle('hidden', !isHappening);
  if (dirEl) dirEl.classList.toggle('hidden', isHome || isHappening);
  if (mobTocBtn) mobTocBtn.classList.toggle('hidden', isHome || isHappening);

  if (isHome) {
    const mobDrawer = document.getElementById('mobileTocDrawer');
    if (mobDrawer) mobDrawer.classList.add('hidden');
    renderHomeView();
    return;
  }

  if (isHappening) {
    const mobDrawer = document.getElementById('mobileTocDrawer');
    if (mobDrawer) mobDrawer.classList.add('hidden');
    renderHappeningView();
    return;
  }

  renderIntroEssay();

  let activeFiltered = [];
  if (state.library === 'material') activeFiltered = filteredMat;
  else if (state.library === 'ngo') activeFiltered = filteredNgo;
  else if (state.library === 'youth') activeFiltered = filteredYouth;
  else activeFiltered = [...filteredMat, ...filteredNgo, ...filteredYouth];

  const activeSections =
    state.library === 'material'
      ? MATERIAL_SECTIONS
      : state.library === 'ngo'
        ? NGO_SECTIONS
        : state.library === 'youth'
          ? YOUTH_SECTIONS
          : [...MATERIAL_SECTIONS, ...NGO_SECTIONS, ...YOUTH_SECTIONS];
  const rawStats = countAllRawStats(activeSections);

  const subText = rawStats.subCount ? ` · ${rawStats.subCount} 个细分领域` : '';
  document.getElementById('totalStatsBadge').textContent =
    `${rawStats.sections} 大板块${subText} · 共 ${rawStats.total} 条收录`;

  const starBtn = document.querySelector('[data-status="star"]');
  const newBtn = document.querySelector('[data-status="new"]');
  const activeBtn = document.querySelector('[data-status="active"]');
  const archivedBtn = document.querySelector('[data-status="archived"]');
  if (starBtn) starBtn.classList.toggle('hidden', rawStats.starCount === 0);
  if (newBtn) newBtn.classList.toggle('hidden', rawStats.newCount === 0);
  if (activeBtn) activeBtn.classList.toggle('hidden', rawStats.activeCount === 0);
  if (archivedBtn) archivedBtn.classList.toggle('hidden', rawStats.archivedCount === 0);

  const mediaWrap = document.getElementById('mediaFilterWrapper');
  if (mediaWrap) {
    mediaWrap.classList.toggle('hidden', state.library === 'ngo' || state.library === 'youth');
  }

  const idxBtn = document.getElementById('openIndexBtn');
  if (idxBtn && typeof NGO_INDEX !== 'undefined') {
    const showIdx = (state.library === 'ALL' || state.library === 'ngo') && NGO_INDEX.length > 0;
    idxBtn.classList.toggle('hidden', !showIdx);
    idxBtn.textContent = `📋 机构总索引 (${NGO_INDEX.length})`;
  }

  const matchedCount = activeFiltered.reduce((acc, s) => acc + s.count, 0);
  document.getElementById('filterSummary').textContent =
    (state.query || state.status !== 'ALL' || state.media !== 'ALL')
      ? `当前筛选匹配 ${matchedCount} 条`
      : `显示全部 ${rawStats.total} 条`;

  renderToc(activeFiltered);
  renderContent(activeFiltered);
}

function isHappeningExpired(item) {
  if (item.status === 'ended') return true;
  if (!item.deadline || item.deadline === 'ongoing') return false;
  const now = new Date();
  const today = [
    now.getFullYear(),
    String(now.getMonth() + 1).padStart(2, '0'),
    String(now.getDate()).padStart(2, '0')
  ].join('-');
  return item.deadline < today;
}

function setHappeningFilter(filter) {
  state.happeningFilter = filter;
  renderHappeningView();
}

function renderHappeningView() {
  const container = document.getElementById('happeningView');
  if (!container) return;
  const raw = typeof HAPPENING_ITEMS !== 'undefined' ? HAPPENING_ITEMS : [];

  const sorted = raw.slice().sort((a, b) => {
    const expA = isHappeningExpired(a) ? 1 : 0;
    const expB = isHappeningExpired(b) ? 1 : 0;
    if (expA !== expB) return expA - expB;
    return (b.updatedAt || '').localeCompare(a.updatedAt || '');
  });

  const activeTotal = sorted.filter(it => !isHappeningExpired(it)).length;
  const endedTotal = sorted.length - activeTotal;

  const filtered = sorted.filter(it => {
    const expired = isHappeningExpired(it);
    if (state.happeningFilter === 'active' && expired) return false;
    if (state.happeningFilter === 'ended' && !expired) return false;
    if (state.query) {
      const hay = [
        it.title,
        it.recruitWindow,
        it.relatedOrg,
        it.updatedAt,
        ...(it.tags || []),
        ...(it.details || []).map(d => d.text)
      ].join(' ').toLowerCase();
      return hay.includes(state.query);
    }
    return true;
  });

  const btnCls = (key) => state.happeningFilter === key
    ? 'chip-active px-2.5 py-1 rounded border border-[var(--border)] cursor-pointer'
    : 'px-2.5 py-1 rounded border border-[var(--border)] bg-[var(--card)] hover:border-[#49a5de] cursor-pointer';

  const cardsHtml = filtered.length
    ? filtered.map(item => {
        const expired = isHappeningExpired(item);
        const statusPill = expired
          ? `<span class="inline-block text-[11px] font-semibold px-2 py-0.5 rounded bg-slate-100 text-slate-500 border border-slate-200 shrink-0">已截止</span>`
          : `<span class="inline-block text-[11px] font-semibold px-2 py-0.5 rounded bg-emerald-50 text-emerald-700 border border-emerald-200 shrink-0">🔥 进行中</span>`;
        const headerBg = expired ? 'bg-slate-50' : 'bg-[#fffbeb]';
        const bodyCls = expired ? 'opacity-65' : '';
        const titleHtml = item.url
          ? `<a href="${escapeHtml(item.url)}" target="_blank" rel="noopener noreferrer" class="text-sm md:text-base font-bold ${expired ? 'text-slate-600' : 'text-[#1d6fa5] hover:text-[#49a5de]'} hover:underline">${escapeHtml(item.title)}</a>`
          : `<span class="text-sm md:text-base font-bold">${escapeHtml(item.title)}</span>`;

        const tagsHtml = (item.tags || []).map(t =>
          `<span class="inline-block text-[10px] px-1.5 py-0.5 rounded bg-teal-50 text-teal-700 border border-teal-200">${escapeHtml(t)}</span>`
        ).join('');

        const detailsHtml = (item.details || []).length
          ? `<ul class="list-disc pl-5 space-y-1 text-xs leading-relaxed text-[var(--foreground)]">
               ${item.details.map(d => `<li>${d.segments ? renderSegments(d.segments) : escapeHtml(d.text)}</li>`).join('')}
             </ul>`
          : '';

        const orgBtn = item.relatedOrg
          ? `<button onclick="jumpToOrg('${escapeHtml(item.relatedOrg).replace(/'/g, "\\'")}')" class="text-xs text-[#1d6fa5] hover:text-[#49a5de] hover:underline font-medium cursor-pointer">🏛️ 在目录中查看关联机构：${escapeHtml(item.relatedOrg)} →</button>`
          : '<span></span>';

        const sourceBtn = item.url
          ? `<a href="${escapeHtml(item.url)}" target="_blank" rel="noopener noreferrer" class="px-3 py-1 rounded bg-[#49a5de] text-white text-xs font-semibold hover:bg-[#3a94cc] no-underline shrink-0">${escapeHtml(item.linkLabel || '查看原文详情')} ↗</a>`
          : '';

        return `
          <section class="panel overflow-hidden">
            <div class="panel-heading ${headerBg} flex-wrap gap-2">
              <div class="flex items-center flex-wrap gap-2 min-w-0">
                ${statusPill}
                ${titleHtml}
              </div>
              <span class="text-[11px] font-normal text-[var(--muted-foreground)] shrink-0">更新时间：${escapeHtml(item.updatedAt || '未知')}</span>
            </div>
            <div class="panel-body space-y-3 ${bodyCls}">
              <div class="flex flex-wrap items-center gap-2 text-xs">
                ${item.recruitWindow ? `<span class="px-2 py-0.5 rounded bg-[#eef7fc] text-[#1d6fa5] border border-[#49a5de]/30 font-medium">📅 招募 / 活动时间：${escapeHtml(item.recruitWindow)}</span>` : ''}
                ${tagsHtml}
              </div>
              ${detailsHtml}
              <div class="pt-2 border-t border-dashed border-[var(--border)] flex flex-wrap items-center justify-between gap-2">
                ${orgBtn}
                ${sourceBtn}
              </div>
            </div>
          </section>
        `;
      }).join('')
    : `
      <section class="panel">
        <div class="panel-body py-10 text-center text-xs text-[var(--muted-foreground)] space-y-2">
          <div>当前筛选条件下暂无匹配的动态项目。</div>
          ${state.happeningFilter !== 'ALL' || state.query ? `<button onclick="state.happeningFilter='ALL';clearSearch();" class="px-3 py-1.5 rounded bg-[#49a5de] text-white font-medium cursor-pointer">显示全部动态</button>` : ''}
        </div>
      </section>
    `;

  container.innerHTML = `
    <section class="panel">
      <div class="panel-heading bg-[#fffbeb]">
        <span>🔥 导语｜正在发生（行动与招募切入口）</span>
        <span class="rank-badge">进行中 ${activeTotal} 项</span>
      </div>
      <div class="panel-body space-y-2.5 text-xs md:text-[13px] leading-relaxed text-[var(--foreground)]">
        <p>这里集中记录教育资源库中<strong>当前有明确时间窗口、可立刻参与</strong>的志愿者招募、导师计划、工作坊与营会动态，默认按<strong>更新时间从新到旧</strong>排序。</p>
        <p class="text-xs text-[var(--muted-foreground)]">已过截止时间的项目会自动标灰为「已截止」并沉底归档；点击卡片左下角可直接跳转到机构目录查看完整背景。</p>
        <div class="pt-2 border-t border-dashed border-[var(--border)] flex flex-wrap items-center justify-between gap-2 text-xs">
          <div class="flex flex-wrap items-center gap-1.5">
            <button onclick="setHappeningFilter('ALL')" class="${btnCls('ALL')}">全部 (${sorted.length})</button>
            <button onclick="setHappeningFilter('active')" class="${btnCls('active')}">🔥 进行中 (${activeTotal})</button>
            <button onclick="setHappeningFilter('ended')" class="${btnCls('ended')}">已截止 (${endedTotal})</button>
          </div>
          <span class="text-[11px] text-[var(--muted-foreground)]">按更新时间倒序</span>
        </div>
      </div>
    </section>
    <div class="space-y-4">${cardsHtml}</div>
  `;
}

function syncTabButtons() {
  document.querySelectorAll('.lib-tab').forEach(btn => {
    const isActive = btn.dataset.lib === state.library;
    btn.classList.toggle('active', isActive);
    btn.classList.toggle('text-[var(--muted-foreground)]', !isActive);
  });
}

function setLibrary(lib) {
  state.library = lib;
  if ((lib === 'material' || lib === 'youth') && ['archived', 'star', 'new'].includes(state.status)) {
    state.status = 'ALL';
    document.querySelectorAll('.status-btn').forEach(b => {
      b.classList.toggle('chip-active', b.dataset.status === 'ALL');
    });
  }
  if ((lib === 'ngo' || lib === 'youth') && state.media !== 'ALL') {
    state.media = 'ALL';
    document.querySelectorAll('.media-btn').forEach(b => {
      b.classList.toggle('chip-active', b.dataset.media === 'ALL');
    });
  }
  syncTabButtons();
  renderAll();
  window.scrollTo({ top: 0, behavior: 'smooth' });
}

function quickSearch(term) {
  state.library = 'ALL';
  syncTabButtons();
  onSearchInput(term);
  window.scrollTo({ top: 0, behavior: 'smooth' });
}

function setMediaFilter(media) {
  state.media = media;
  document.querySelectorAll('.media-btn').forEach(b => {
    b.classList.toggle('chip-active', b.dataset.media === media);
  });
  renderAll();
}

function onSearchInput(val) {
  state.query = val.trim().toLowerCase();
  if (state.query && state.library === 'HOME') {
    state.library = 'ALL';
    syncTabButtons();
  }
  const sInput = document.getElementById('searchInput');
  const mInput = document.getElementById('mobileSearchInput');
  if (sInput.value !== val) sInput.value = val;
  if (mInput.value !== val) mInput.value = val;

  document.getElementById('clearSearchBtn').classList.toggle('hidden', !val);
  document.getElementById('mobileClearSearchBtn').classList.toggle('hidden', !val);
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
  clearSearch();
}

function toggleMobileToc() {
  document.getElementById('mobileTocDrawer').classList.toggle('hidden');
}

function openIndexModal() {
  document.getElementById('indexModal').classList.remove('hidden');
  const inp = document.getElementById('indexSearchInput');
  inp.value = '';
  renderIndexTable('');
  setTimeout(() => inp.focus(), 30);
}

function closeIndexModal() {
  document.getElementById('indexModal').classList.add('hidden');
}

function jumpToOrg(name) {
  closeIndexModal();
  const cleanName = name.split(/[（(/｜]/)[0].trim();
  if (state.library !== 'ngo' && state.library !== 'ALL') {
    setLibrary('ngo');
  }
  onSearchInput(cleanName);
}

function renderIndexTable(q) {
  if (typeof NGO_INDEX === 'undefined') return;
  const term = (q || '').trim().toLowerCase();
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
          <th class="py-1.5 pl-3 font-semibold w-32">来源 / 备注</th>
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
    (secIntro.paragraphs || []).forEach((p, idx) => {
      parts.push(`<p>${formatInlineArchiveLinks(p)}</p>`);
      if (idx === 0 && secIntro.list && secIntro.list.length) {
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

initMeta();
renderAll();
