import { toRootPath } from './dataService.js';
import { renderCaseStudy } from '../case-renderer.js';

const isZhPage = () =>
  document.documentElement.lang.toLowerCase().startsWith('zh') ||
  window.location.pathname.replace(/\\/g, '/').includes('/zh/');

const STRINGS = {
  en: {
    code: '[Code]',
    report: '[Report]',
    demo: '[Live Demo]',
    trailerReport: '[Trailer & Report]',
    problem: 'Problem:',
    approach: 'Approach:',
    results: 'Results:',
    scaleResults: 'Scale & Results:',
    limitation: 'Limitation:',
    deployment: 'Scope & Deployment:',
    stack: 'Stack:',
    backToProjects: '← All Projects',
    galleryTitle: 'Figures & Captures',
    openFullImage: (name) => `Open full-resolution figure: ${name}`,
    notFound: 'Project Not Found',
    notFoundDesc: 'The requested project identifier is invalid or no longer exists.',
    loadError: 'Unable to Load Project Data',
    loadErrorDesc: 'Please reload the page or return to the project index.'
  },
  zh: {
    code: '[代码]',
    report: '[技术报告]',
    demo: '[在线演示]',
    trailerReport: '[宣传片与报告]',
    problem: '问题：',
    approach: '方法：',
    results: '结果：',
    scaleResults: '规模与结果：',
    limitation: '局限：',
    deployment: '分工与部署：',
    stack: '技术栈：',
    backToProjects: '← 返回全部项目',
    galleryTitle: '图表与实机画面',
    openFullImage: (name) => `查看原尺寸图片：${name}`,
    notFound: '未找到对应项目',
    notFoundDesc: '请求的项目标识无效或已移除，请返回项目列表。',
    loadError: '项目数据暂时无法加载',
    loadErrorDesc: '请刷新页面重试，或返回项目列表。'
  }
};

const t = () => (isZhPage() ? STRINGS.zh : STRINGS.en);

const localize = (project) => {
  const zh = isZhPage();
  const base = !zh && project.en ? { ...project, ...project.en } : { ...project };
  if (zh && base.page && !base.page.startsWith('zh/')) {
    base.page = `zh/${base.page}`;
  }
  return base;
};

// Escape regex metacharacters for explicit per-project result highlight tokens (max 2 per card).
const escapeRegExp = (s) => s.replace(/[.*+?^${}()|[\]\\]/g, '\\$&');

function appendTextWithHighlights(container, text = '', highlights = []) {
  const valid = (highlights || []).filter(Boolean).slice(0, 2);
  if (!valid.length || !text) {
    container.appendChild(document.createTextNode(text));
    return;
  }
  const pattern = new RegExp(`(${valid.map(escapeRegExp).join('|')})`, 'g');
  const seen = new Set();
  let lastIndex = 0;
  for (const match of text.matchAll(pattern)) {
    const token = match[0];
    const idx = match.index ?? 0;
    if (seen.has(token) || seen.size >= 2) continue;
    seen.add(token);
    if (idx > lastIndex) {
      container.appendChild(document.createTextNode(text.slice(lastIndex, idx)));
    }
    const chip = document.createElement('span');
    chip.className = 'metric-chip';
    chip.textContent = token;
    container.appendChild(chip);
    lastIndex = idx + token.length;
  }
  if (lastIndex < text.length) {
    container.appendChild(document.createTextNode(text.slice(lastIndex)));
  }
}

function buildLabeledParagraph(label, text, { highlightMetrics = false, muted = false } = {}) {
  const p = document.createElement('p');
  if (muted) p.className = 'note-limit';
  const strong = document.createElement('span');
  strong.className = 'note-label';
  strong.textContent = label;
  p.appendChild(strong);
  if (highlightMetrics) {
    appendTextWithMetrics(p, text);
  } else {
    p.appendChild(document.createTextNode(text));
  }
  return p;
}

function buildActionLinks(data, copy, { isGame = false } = {}) {
  const actions = document.createElement('div');
  actions.className = 'entry-actions';

  if (data.repo) {
    const code = document.createElement('a');
    code.href = data.repo;
    code.target = '_blank';
    code.rel = 'noopener noreferrer';
    code.textContent = copy.code;
    actions.appendChild(code);
  }

  if (data.demo) {
    const demo = document.createElement('a');
    demo.href = toRootPath(data.demo);
    demo.target = '_blank';
    demo.rel = 'noopener noreferrer';
    demo.textContent = copy.demo;
    actions.appendChild(demo);
  }

  if (data.detail !== false && data.page) {
    const report = document.createElement('a');
    report.href = toRootPath(data.page + (data.entry_hash ? `#${data.entry_hash}` : ''));
    report.textContent = isGame ? copy.trailerReport : copy.report;
    actions.appendChild(report);
  }

  return actions;
}

function buildEntryHeader(data, copy, headingTag = 'h3') {
  const header = document.createElement('div');
  header.className = 'entry-header';

  const headingGroup = document.createElement('div');
  headingGroup.className = 'entry-heading-group';

  const title = document.createElement(headingTag);
  const shortTitle = data.title_short || data.name;
  if (data.detail !== false && data.page) {
    const link = document.createElement('a');
    link.className = 'entry-title-link';
    link.href = toRootPath(data.page + (data.entry_hash ? `#${data.entry_hash}` : ''));
    link.textContent = shortTitle;
    title.appendChild(link);
  } else {
    title.textContent = shortTitle;
  }
  headingGroup.appendChild(title);

  if (data.subtitle) {
    const sub = document.createElement('p');
    sub.className = 'entry-subtitle';
    sub.textContent = data.subtitle;
    headingGroup.appendChild(sub);
  }

  header.append(headingGroup, buildActionLinks(data, copy, { isGame: Boolean(data.video) }));
  return header;
}

function createProjectEntry(project, headingTag = 'h3', tier = 'research') {
  const copy = t();
  const data = localize(project);
  const article = document.createElement('article');
  article.className = `${tier}-entry`;

  const header = buildEntryHeader(data, copy, headingTag);

  const figSrc = tier === 'research' ? (data.card_figure || data.img) : (data.card_figure || data.img);
  const cols = document.createElement('div');
  cols.className = figSrc ? `${tier}-columns` : `${tier}-columns no-figure`;

  const body = document.createElement('div');
  body.className = 'structured-notes';

  const summaryText = data.card_summary || data.short_desc || '';
  if (summaryText) {
    const p = document.createElement('p');
    p.className = 'entry-summary';
    appendTextWithHighlights(p, summaryText, data.highlights || []);
    body.appendChild(p);
  }

  if (data.tags?.length) {
    const stack = document.createElement('div');
    stack.className = 'stack-meta';
    stack.textContent = data.tags.join(' · ');
    body.appendChild(stack);
  }
  cols.appendChild(body);

  if (figSrc) {
    const figure = document.createElement('figure');
    figure.className = tier === 'research' ? 'entry-figure' : 'entry-figure is-cover';
    const link = document.createElement('a');
    link.href = toRootPath(data.page || figSrc);
    link.setAttribute('aria-label', copy.openFullImage(data.name));
    const img = document.createElement('img');
    img.src = toRootPath(figSrc);
    img.alt = data.card_caption || data.name;
    img.loading = 'lazy';
    img.decoding = 'async';
    link.appendChild(img);
    figure.appendChild(link);
    if (tier === 'research' && data.card_caption) {
      const cap = document.createElement('figcaption');
      cap.textContent = data.card_caption;
      figure.appendChild(cap);
    }
    cols.appendChild(figure);
  }

  article.append(header, cols);
  return article;
}

export function renderGroupedProjects(projects = [], headingTag = 'h3') {
  document.querySelectorAll('[data-group]').forEach((container) => {
    container.replaceChildren();
    const group = container.dataset.group;
    projects
      .filter((p) => p.group === group && !p.placeholder)
      .forEach((project) => {
        const tier = group === 'research' ? 'research' : group === 'interaction' ? 'interaction' : 'systems';
        container.appendChild(createProjectEntry(project, headingTag, tier));
      });
  });
}

const setMeta = (name, content) => {
  let meta = document.head.querySelector(`meta[name="${name}"]`);
  if (!meta) {
    meta = document.createElement('meta');
    meta.name = name;
    document.head.appendChild(meta);
  }
  meta.content = content;
};

function updateProjectMetadata(project, data) {
  setMeta('description', data.short_desc);
  document.head.querySelector('meta[name="robots"]')?.remove();
  document.head.querySelectorAll('link[rel="canonical"], link[hreflang]').forEach((link) => link.remove());
  const enPage = project.page.replace(/^zh\//, '');
  const zhPage = `zh/${enPage}`;
  const paths = [
    ['canonical', '', isZhPage() ? zhPage : enPage],
    ['alternate', 'en', enPage],
    ['alternate', 'zh-CN', zhPage],
    ['alternate', 'x-default', enPage]
  ];
  paths.forEach(([rel, lang, path]) => {
    const link = document.createElement('link');
    link.rel = rel;
    if (lang) link.hreflang = lang;
    link.href = new URL(toRootPath(path), window.location.href).href;
    document.head.appendChild(link);
  });
}

export function renderProjectDetail(project) {
  if (!project || project.placeholder || project.detail === false) {
    renderProjectUnavailable();
    return;
  }

  const copy = t();
  const data = localize(project);
  const ownerName = isZhPage() ? '王彦宸' : 'Yanchen Wang';
  document.title = `${data.title_short || data.name} | ${ownerName}`;
  updateProjectMetadata(project, data);

  document.getElementById('proj-title').textContent = data.name;
  document.getElementById('proj-lead').textContent = data.short_desc;

  // Populate only existing verified links; omit unavailable entries outright.
  const linksBar = document.getElementById('report-links');
  linksBar.replaceChildren();
  const back = document.createElement('a');
  back.href = 'index.html';
  back.textContent = copy.backToProjects;
  linksBar.appendChild(back);

  if (data.repo) {
    const repoLink = document.createElement('a');
    repoLink.href = data.repo;
    repoLink.target = '_blank';
    repoLink.rel = 'noopener noreferrer';
    repoLink.textContent = copy.code;
    linksBar.appendChild(repoLink);
  }
  if (data.demo) {
    const demoLink = document.createElement('a');
    demoLink.href = toRootPath(data.demo);
    demoLink.target = '_blank';
    demoLink.rel = 'noopener noreferrer';
    demoLink.textContent = copy.demo;
    linksBar.appendChild(demoLink);
  }

  // Structured 4-part summary block
  const summaryBox = document.getElementById('report-summary');
  summaryBox.replaceChildren();
  const rows = [
    [copy.problem.replace(/[:：]$/, ''), data.problem, false],
    [copy.approach.replace(/[:：]$/, ''), data.approach || data.full_desc, false],
    [copy.results.replace(/[:：]$/, ''), data.results, true],
    ...(data.deployment ? [[copy.deployment.replace(/[:：]$/, ''), data.deployment, false]] : []),
    [copy.limitation.replace(/[:：]$/, ''), data.limitation, false],
    [copy.stack.replace(/[:：]$/, ''), (data.tags || []).join(' · '), false]
  ].filter(([, val]) => Boolean(val));

  rows.forEach(([key, val, hl]) => {
    const row = document.createElement('div');
    row.className = 'summary-line';
    const k = document.createElement('span');
    k.className = 'summary-key';
    k.textContent = key;
    const v = document.createElement('span');
    v.className = 'summary-val';
    if (hl) appendTextWithHighlights(v, val, data.highlights || []);
    else v.textContent = val;
    row.append(k, v);
    summaryBox.appendChild(row);
  });
  summaryBox.hidden = rows.length === 0;

  // Media block (dynamically creates <img> / <video> so static HTML has zero empty src attributes)
  const mediaBox = document.getElementById('detail-media');
  mediaBox.replaceChildren();
  mediaBox.hidden = false;

  if (data.video) {
    const video = document.createElement('video');
    video.className = 'detail-video';
    video.controls = true;
    video.preload = 'metadata';
    video.playsInline = true;
    video.src = toRootPath(data.video);
    if (data.img) video.poster = toRootPath(data.img);
    mediaBox.appendChild(video);
  } else if (data.img) {
    const fig = document.createElement('figure');
    fig.className = 'detail-cover';
    const a = document.createElement('a');
    a.href = toRootPath(data.img);
    a.target = '_blank';
    a.rel = 'noopener noreferrer';
    a.setAttribute('aria-label', copy.openFullImage(data.name));
    const img = document.createElement('img');
    img.className = 'detail-thumb';
    img.src = toRootPath(data.img);
    img.alt = data.name;
    img.decoding = 'async';
    a.appendChild(img);
    const cap = document.createElement('figcaption');
    cap.id = 'cover-caption';
    cap.hidden = true;
    fig.append(a, cap);
    mediaBox.appendChild(fig);
  } else {
    mediaBox.hidden = true;
  }

  // Optional gallery (e.g. Aftermath stills)
  const gallerySec = document.getElementById('project-gallery');
  const galleryGrid = document.getElementById('gallery-grid');
  galleryGrid.replaceChildren();
  const galleryItems = (data.gallery || []).map((item) => (!isZhPage() && item.en ? { ...item, ...item.en } : item));
  if (galleryItems.length > 0) {
    gallerySec.hidden = false;
    document.getElementById('gallery-title').textContent = data.gallery_title || copy.galleryTitle;
    document.getElementById('gallery-note').textContent = data.gallery_note || '';
    galleryItems.forEach((item) => {
      const figure = document.createElement('figure');
      const link = document.createElement('a');
      link.href = toRootPath(item.src);
      link.target = '_blank';
      link.rel = 'noopener noreferrer';
      const img = document.createElement('img');
      img.src = toRootPath(item.src);
      img.alt = item.caption;
      img.loading = 'lazy';
      img.decoding = 'async';
      if (item.width && item.height) {
        img.width = item.width;
        img.height = item.height;
      }
      const cap = document.createElement('figcaption');
      cap.textContent = item.caption;
      link.appendChild(img);
      figure.append(link, cap);
      galleryGrid.appendChild(figure);
    });
  } else {
    gallerySec.hidden = true;
  }

  renderCaseStudy(data.id);
}

export function renderProjectUnavailable(reason = 'notFound') {
  const copy = t();
  const title = reason === 'loadError' ? copy.loadError : copy.notFound;
  const desc = reason === 'loadError' ? copy.loadErrorDesc : copy.notFoundDesc;
  document.title = `${title} | ${isZhPage() ? '王彦宸' : 'Yanchen Wang'}`;
  setMeta('description', desc);
  setMeta('robots', 'noindex, follow');
  document.head.querySelectorAll('link[rel="canonical"], link[hreflang]').forEach((link) => link.remove());
  document.getElementById('proj-title').textContent = title;
  document.getElementById('proj-lead').textContent = desc;
  const linksBar = document.getElementById('report-links');
  linksBar.replaceChildren();
  const back = document.createElement('a');
  back.href = 'index.html';
  back.textContent = copy.backToProjects;
  linksBar.appendChild(back);
  ['report-summary', 'detail-media', 'project-gallery', 'case-study'].forEach((id) => {
    const el = document.getElementById(id);
    if (el) el.hidden = true;
  });
}
