const state = {
  library: 'ALL', // 'ALL' | 'material' | 'ngo'
  query: '',
  status: 'ALL',
  prefaceOpen: true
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
    item.platform || '',
    ...(item.tags || [])
  ];
  if (item.children && item.children.length) {
    item.children.forEach(c => parts.push(getSearchableText(c)));
  }
  return parts.join(' ').toLowerCase();
}

function itemMatches(item) {
  if (state.status !== 'ALL' && (item.status || 'listed') !== state.status) {
    return false;
  }
  if (state.query) {
    return getSearchableText(item).includes(state.query);
  }
  return true;
}

function filterLibrarySections(rawSections, prefixStart = 1) {
  const out = [];
  rawSections.forEach((sec, sIdx) => {
    const sNum = `${prefixStart + sIdx}`;
    const directItems = (sec.items || []).filter(itemMatches);
    const filteredSubs = [];

    (sec.subsections || []).forEach((sub, subIdx) => {
      const subNum = `${sNum}.${subIdx + 1}`;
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
    if (secTotal > 0) {
      out.push({ ...sec, num: sNum, items: directItems, subsections: filteredSubs, count: secTotal });
    }
  });
  return out;
}

function countAllRawStats(sections) {
  let total = 0;
  let activeCount = 0;
  let archivedCount = 0;
  let subCount = 0;

  const inspect = list => {
    (list || []).forEach(it => {
      total += 1;
      if (it.status === 'active') activeCount += 1;
      if (it.status === 'archived') archivedCount += 1;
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

  return { sections: sections.length, subCount, total, activeCount, archivedCount };
}

function renderStatusBadge(status) {
  if (status === 'active') {
    return `<span class="inline-block text-[10px] px-1.5 py-0.5 rounded bg-emerald-50 text-emerald-700 border border-emerald-200 ml-1.5 align-middle">已核实</span>`;
  }
  if (status === 'archived') {
    return `<span class="inline-block text-[10px] px-1.5 py-0.5 rounded bg-rose-50 text-rose-700 border border-rose-200 ml-1.5 align-middle">已停办/失效</span>`;
  }
  return '';
}

function renderPlatformBadge(platform) {
  if (!platform) return '';
  return `<span class="inline-block text-[10px] px-1.5 py-0.5 rounded bg-[#49a5de]/10 text-[#1d6fa5] border border-[#49a5de]/25 ml-1.5 align-middle">${escapeHtml(platform)}</span>`;
}

function renderSegments(segments) {
  return segments.map(seg => {
    if (seg.type === 'link') {
      const targetUrl = seg.url || seg.archiveUrl;
      if (!targetUrl) return `<span>${escapeHtml(seg.text)}</span>`;
      const isSimpleEdu = targetUrl.includes('simple-education.org');
      const finalHref = isSimpleEdu && seg.archiveUrl ? seg.archiveUrl : targetUrl;
      return `<a href="${escapeHtml(finalHref)}" target="_blank" rel="noopener noreferrer" class="wiki-link">${escapeHtml(seg.text)}</a>`;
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
      ? `<a href="${escapeHtml(item.url)}" target="_blank" rel="noopener noreferrer" class="wiki-link">${escapeHtml(item.name)}</a>`
      : `<span class="font-semibold">${escapeHtml(item.name)}</span>`;
    const summaryPart = item.summary ? `（${escapeHtml(item.summary)}）` : '';
    const extraPart = (item.extraLinks || []).length
      ? ' | ' + item.extraLinks.map(l => `<a href="${escapeHtml(l.url)}" target="_blank" rel="noopener noreferrer" class="wiki-link">${escapeHtml(l.label)}</a>`).join(' | ')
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
        ${contentHtml}${renderPlatformBadge(item.platform)}${renderStatusBadge(item.status)}${archiveBadge}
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

    filtered.forEach(sec => {
      if (state.library === 'ALL' && sec.library !== lastLib) {
        lastLib = sec.library;
        const groupLabel = sec.library === 'material' ? '📚 教育素材与课程库' : '🏛️ 教育 NGO 机构目录';
        html += `<div class="text-[11px] font-bold text-[#49a5de] pt-2 pb-1 mt-1 border-t first:border-t-0 first:pt-0 border-[var(--border)]">${groupLabel}</div>`;
      }

      html += `
        <div class="mb-1">
          <a href="#${sec.id}" ${isMobile ? 'onclick="toggleMobileToc()"' : ''} class="flex items-center justify-between py-1 px-1.5 rounded hover:bg-[var(--background)] font-semibold text-[var(--foreground)] hover:text-[#49a5de] no-underline">
            <span class="truncate">${sec.num}. ${escapeHtml(sec.title)}</span>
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

  filtered.forEach(sec => {
    if (state.library === 'ALL' && sec.library !== lastLib) {
      lastLib = sec.library;
      const bannerTitle = sec.library === 'material'
        ? '📚 一、教育素材与课程库（来自《一起来添加教育素材》）'
        : '🏛️ 二、教育 NGO 与公益项目目录（源自《Education NGOs - 新阅读实验室》）';
      html += `
        <div class="px-3.5 py-2 rounded bg-[#49a5de]/10 border border-[#49a5de]/30 text-xs font-bold text-[#1d6fa5]">
          ${bannerTitle}
        </div>
      `;
    }

    const headingBg = sec.library === 'material' ? 'bg-[#f2fff9]' : 'bg-[#f2f8ff]';
    html += `
      <section id="${sec.id}" class="panel scroll-mt-28">
        <div class="panel-heading ${headingBg}">
          <span class="text-base font-bold">${sec.num}. ${escapeHtml(sec.title)}</span>
          <span class="rank-badge">${sec.count} 项</span>
        </div>
        <div class="panel-body space-y-5">
          ${renderIntroBlocks(sec.intro)}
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

function renderPreface() {
  if (typeof RESOURCE_META === 'undefined') return;
  const lines = RESOURCE_META.prefaceByLib[state.library] || RESOURCE_META.prefaceByLib.ALL;
  document.getElementById('prefaceLines').innerHTML = lines
    .map(line => `<p>${escapeHtml(line)}</p>`)
    .join('');
}

function renderAll() {
  const filteredMat = filterLibrarySections(MATERIAL_SECTIONS, 1);
  const filteredNgo = filterLibrarySections(
    NGO_SECTIONS,
    state.library === 'ALL' ? MATERIAL_SECTIONS.length + 1 : 1
  );

  const matHits = filteredMat.reduce((acc, s) => acc + s.count, 0);
  const ngoHits = filteredNgo.reduce((acc, s) => acc + s.count, 0);
  const allHits = matHits + ngoHits;

  document.getElementById('tabCountAll').textContent = `(${allHits})`;
  document.getElementById('tabCountMat').textContent = `(${matHits})`;
  document.getElementById('tabCountNgo').textContent = `(${ngoHits})`;

  let activeFiltered = [];
  if (state.library === 'material') activeFiltered = filteredMat;
  else if (state.library === 'ngo') activeFiltered = filteredNgo;
  else activeFiltered = [...filteredMat, ...filteredNgo];

  const activeSections =
    state.library === 'material'
      ? MATERIAL_SECTIONS
      : state.library === 'ngo'
      ? NGO_SECTIONS
      : [...MATERIAL_SECTIONS, ...NGO_SECTIONS];
  const rawStats = countAllRawStats(activeSections);

  const subText = rawStats.subCount ? ` · ${rawStats.subCount} 个细分领域` : '';
  document.getElementById('totalStatsBadge').textContent =
    `${rawStats.sections} 大板块${subText} · 共 ${rawStats.total} 条收录`;

  const activeBtn = document.querySelector('[data-status="active"]');
  const archivedBtn = document.querySelector('[data-status="archived"]');
  if (activeBtn) activeBtn.classList.toggle('hidden', rawStats.activeCount === 0);
  if (archivedBtn) archivedBtn.classList.toggle('hidden', rawStats.archivedCount === 0);

  const matchedCount = activeFiltered.reduce((acc, s) => acc + s.count, 0);
  document.getElementById('filterSummary').textContent =
    (state.query || state.status !== 'ALL')
      ? `当前筛选匹配 ${matchedCount} 条`
      : `显示全部 ${rawStats.total} 条`;

  renderPreface();
  renderToc(activeFiltered);
  renderContent(activeFiltered);
}

function setLibrary(lib) {
  state.library = lib;
  if (lib === 'material' && state.status === 'archived') {
    state.status = 'ALL';
    document.querySelectorAll('.status-btn').forEach(b => {
      b.classList.toggle('chip-active', b.dataset.status === 'ALL');
    });
  }
  document.querySelectorAll('.lib-tab').forEach(btn => {
    const isActive = btn.dataset.lib === lib;
    btn.classList.toggle('active', isActive);
    btn.classList.toggle('text-[var(--muted-foreground)]', !isActive);
  });
  renderAll();
}

function onSearchInput(val) {
  state.query = val.trim().toLowerCase();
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
  document.querySelectorAll('.lib-tab').forEach(btn => {
    const isActive = btn.dataset.lib === 'ALL';
    btn.classList.toggle('active', isActive);
    btn.classList.toggle('text-[var(--muted-foreground)]', !isActive);
  });
  document.querySelectorAll('.status-btn').forEach(b => {
    b.classList.toggle('chip-active', b.dataset.status === 'ALL');
  });
  clearSearch();
}

function togglePreface() {
  state.prefaceOpen = !state.prefaceOpen;
  document.getElementById('prefaceBody').classList.toggle('hidden', !state.prefaceOpen);
  document.getElementById('prefaceToggleBtn').textContent = state.prefaceOpen ? '收起' : '展开';
}

function toggleMobileToc() {
  document.getElementById('mobileTocDrawer').classList.toggle('hidden');
}

function initMeta() {
  if (typeof RESOURCE_META !== 'undefined') {
    document.getElementById('backHomeLink').href = RESOURCE_META.homeUrl;
    document.getElementById('backHomeLink').textContent = `← ${RESOURCE_META.homeLabel}`;
  }
}

initMeta();
renderAll();
