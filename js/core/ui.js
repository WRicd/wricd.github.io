import { toRootPath } from './dataService.js';
import { renderCaseStudy } from '../case-renderer.js';

const isEnPage = () => window.location.pathname.replace(/\\/g, '/').includes('/en/');

const STRINGS = {
  zh: {
    viewDetail: '查看详情',
    viewRepo: '查看仓库',
    viewDemo: '在线演示',
    viewSource: '查看来源',
    galleryTitle: '实验图表',
    viewImage: (caption) => `查看原图：${caption}`,
    showcase: '展示条目',
    vacantSlot: '待补充',
    roleDefault: '项目设计与实现',
    resultsDefault: '作品成果整理中',
    repoPending: '源码链接待补充',
    notFound: '项目不存在',
    notFoundDesc: '该项目链接无效或项目已移除，请返回项目列表。',
    loadError: '项目数据暂时无法加载',
    loadErrorDesc: '请刷新页面重试，或返回项目列表。',
    backToList: '返回项目列表',
    videoAvailable: '演示视频可在上方播放。',
    videoMissing: '该项目暂无视频素材。',
    cover: (name) => `${name} 项目封面`,
    thumb: (name) => `${name} 作品缩略图`,
    groups: { research: '研究与算法', play: '游戏与交互叙事', build: '工程与可视化' }
  },
  en: {
    viewDetail: 'View Details',
    viewRepo: 'View Repo',
    viewDemo: 'Live Demo',
    viewSource: 'View source',
    galleryTitle: 'Experiment Figures',
    viewImage: (caption) => `View full-size image: ${caption}`,
    showcase: 'Showcase Item',
    vacantSlot: 'To be added',
    roleDefault: 'Design & implementation',
    resultsDefault: 'Results coming soon',
    repoPending: 'Source link coming soon',
    notFound: 'Project not found',
    notFoundDesc: 'This project link is invalid or the project has been removed. Please return to the project list.',
    loadError: 'Project data is temporarily unavailable',
    loadErrorDesc: 'Please reload to try again, or return to the project list.',
    backToList: 'Back to All Projects',
    videoAvailable: 'Play the demo video above.',
    videoMissing: 'No demo video for this project yet.',
    cover: (name) => `${name} project cover`,
    thumb: (name) => `${name} thumbnail`,
    groups: { research: 'Research & Algorithms', play: 'Games & Interactive Narrative', build: 'Engineering & Visualization' }
  }
};

const t = () => (isEnPage() ? STRINGS.en : STRINGS.zh);

const updateRepoLink = (link, repo) => {
  link.textContent = repo ? t().viewRepo : t().repoPending;
  if (repo) {
    link.href = repo;
    link.removeAttribute('aria-disabled');
    link.removeAttribute('tabindex');
  } else {
    link.removeAttribute('href');
    link.setAttribute('aria-disabled', 'true');
    link.setAttribute('tabindex', '-1');
  }
};

const updateDemoLink = (link, demo, label) => {
  link.hidden = !demo;
  link.textContent = label || t().viewDemo;
  if (demo) link.href = toRootPath(demo);
  else link.removeAttribute('href');
};

const setMeta = (name, content) => {
  let meta = document.head.querySelector(`meta[name="${name}"]`);
  if (!meta) {
    meta = document.createElement('meta');
    meta.name = name;
    document.head.appendChild(meta);
  }
  meta.content = content;
};

const updateProjectMetadata = (project, data) => {
  setMeta('description', data.short_desc);
  document.head.querySelector('meta[name="robots"]')?.remove();
  document.head.querySelectorAll('link[rel="canonical"], link[hreflang]').forEach((link) => link.remove());
  const zhPage = project.page.replace(/^en\//, '');
  const paths = [['canonical', '', data.page], ['alternate', 'zh-CN', zhPage],
    ['alternate', 'en', `en/${zhPage}`], ['alternate', 'x-default', zhPage]];
  paths.forEach(([rel, lang, path]) => {
    const link = document.createElement('link');
    link.rel = rel;
    if (lang) link.hreflang = lang;
    link.href = new URL(toRootPath(path), window.location.href).href;
    document.head.appendChild(link);
  });
};

// On /en/ pages, surface the project's English fields when available.
// Detail links are also rerouted to the English template.
const localize = (project) => {
  if (!isEnPage() || !project.en) return project;
  const merged = { ...project, ...project.en };
  if (merged.page && !merged.page.startsWith('en/')) {
    merged.page = `en/${merged.page}`;
  }
  return merged;
};

const createTagRow = (tags = []) => {
  const row = document.createElement('div');
  row.className = 'tag-row';
  tags.forEach((item) => {
    const tag = document.createElement('span');
    tag.textContent = item;
    row.appendChild(tag);
  });
  return row;
};

const createMediaCaption = (media) => {
  const caption = document.createElement('figcaption');
  caption.textContent = media.caption;
  if (media.source) {
    const source = document.createElement('a');
    source.className = 'link-inline';
    source.href = media.source;
    source.target = '_blank';
    source.rel = 'noopener noreferrer';
    source.textContent = t().viewSource;
    caption.append(' ', source);
  }
  return caption;
};

const renderProjectGallery = (data) => {
  const gallery = document.getElementById('project-gallery');
  const grid = document.getElementById('gallery-grid');
  const coverCaption = document.getElementById('cover-caption');
  const media = (data.gallery || []).map(localize);
  const cover = media.find((item) => item.src === data.img);
  coverCaption.replaceChildren();
  coverCaption.hidden = !cover;
  if (cover) coverCaption.append(...createMediaCaption(cover).childNodes);
  const rest = media.filter((item) => item.src !== data.img);
  grid.replaceChildren();
  gallery.hidden = rest.length === 0;
  document.getElementById('gallery-title').textContent = data.gallery_title || t().galleryTitle;
  document.getElementById('gallery-note').textContent = data.gallery_note || '';
  rest.forEach((item) => {
    const figure = document.createElement('figure');
    const link = document.createElement('a');
    link.href = toRootPath(item.src);
    link.target = '_blank';
    link.rel = 'noopener noreferrer';
    link.setAttribute('aria-label', t().viewImage(item.caption));
    const image = document.createElement('img');
    image.src = toRootPath(item.src);
    image.alt = item.alt || item.caption;
    image.loading = 'lazy';
    image.decoding = 'async';
    if (item.width && item.height) {
      image.width = item.width;
      image.height = item.height;
    }
    link.appendChild(image);
    figure.append(link, createMediaCaption(item));
    grid.appendChild(figure);
  });
};

const createProjectCard = (project, headingTag = 'h3', { eager = false } = {}) => {
  const copy = t();
  const data = localize(project);
  const card = document.createElement('article');
  card.className = 'project-card featured-card';
  if (data.lead) card.classList.add('lead-project');

  if (data.placeholder) {
    card.classList.add('project-slot');
    const label = document.createElement('p');
    label.textContent = copy.vacantSlot;
    card.appendChild(label);
    return card;
  }

  const image = document.createElement('img');
  image.src = toRootPath(data.img);
  image.alt = copy.cover(data.name);
  // The first lead image is the homepage's largest above-the-fold candidate.
  image.loading = eager ? 'eager' : 'lazy';
  if (eager) image.fetchPriority = 'high';
  image.decoding = 'async';
  if (/\.svg$/i.test(data.img)) image.classList.add('is-diagram');
  const media = document.createElement('div');
  media.className = 'card-media';
  media.appendChild(image);
  if (data.secondary_img) {
    const inset = document.createElement('img');
    inset.className = 'card-inset';
    inset.src = toRootPath(data.secondary_img);
    inset.alt = isEnPage() ? 'UNDELIVERED prototype: two-role evidence review' : '未达之书原型：双角色证据核对';
    inset.loading = 'lazy';
    media.appendChild(inset);
  }

  const category = document.createElement('p');
  category.className = 'eyebrow';
  category.textContent = data.category;

  const title = document.createElement(headingTag);
  title.className = 'card-title';
  title.textContent = data.name;

  const desc = document.createElement('p');
  desc.className = 'card-desc';
  desc.textContent = data.short_desc;

  const link = document.createElement('a');
  link.className = 'button ghost compact card-link';
  if (data.detail === false) {
    link.href = data.repo || toRootPath('projects/index.html');
    link.textContent = data.repo ? copy.viewRepo : copy.showcase;
    if (data.repo) {
      link.target = '_blank';
      link.rel = 'noreferrer';
    }
  } else {
    link.href = toRootPath(data.page + (data.entry_hash ? `#${data.entry_hash}` : ''));
    link.textContent = data.cta || copy.viewDetail;
  }

  const body = document.createElement('div');
  body.className = 'card-body';
  body.append(category, title, desc, createTagRow(data.tags), link);
  card.append(media, body);
  if (data.demo) {
    const demo = document.createElement('a');
    demo.className = 'button ghost compact';
    demo.target = '_blank';
    demo.rel = 'noopener noreferrer';
    updateDemoLink(demo, data.demo, data.demo_label);
    body.appendChild(demo);
  }
  return card;
};

// Homepage: each <div data-group="..."> receives that group's projects in
// projects.json order. Only the first lead card loads eagerly.
export function renderHomeGroups(projects = []) {
  let eagerUsed = false;
  document.querySelectorAll('[data-group]').forEach((container) => {
    container.replaceChildren();
    projects
      .filter((project) => project.group === container.dataset.group && !project.placeholder)
      .forEach((project) => {
        const eager = Boolean(project.lead) && !eagerUsed;
        if (eager) eagerUsed = true;
        container.appendChild(createProjectCard(project, 'h3', { eager }));
      });
  });
}

export function renderProjectList(projects) {
  const list = document.getElementById('project-list');
  if (!list) return;
  list.innerHTML = '';
  // List pages have only an h1 above the cards, so card titles are h2 there.
  projects.forEach((project) => list.appendChild(createProjectCard(project, 'h2')));
}

export function renderProjectDetail(project) {
  if (!project || project.placeholder || project.detail === false) {
    renderProjectUnavailable();
    return;
  }
  const copy = t();
  const data = localize(project);

  const els = {
    title: document.getElementById('proj-title'),
    category: document.getElementById('proj-category'),
    short: document.getElementById('proj-short'),
    desc: document.getElementById('proj-desc'),
    role: document.getElementById('proj-role'),
    results: document.getElementById('proj-results'),
    thumb: document.getElementById('proj-thumb'),
    video: document.getElementById('proj-video'),
    tags: document.getElementById('proj-tags'),
    view: document.getElementById('btn-view'),
    repo: document.getElementById('btn-repo'),
    demo: document.getElementById('btn-demo'),
    mediaNote: document.getElementById('media-note')
  };

  document.title = `${data.name} | Richard Wang`;
  updateProjectMetadata(project, data);
  document.getElementById('project-detail').classList.remove('is-empty');
  document.querySelectorAll('.detail-copy-meta, .detail-media, #proj-desc, #proj-tags, #btn-repo')
    .forEach((el) => { el.hidden = false; });
  els.title.textContent = data.name;
  els.category.textContent = data.category;
  els.short.textContent = data.short_desc;
  els.desc.textContent = data.full_desc;
  els.role.textContent = data.role || copy.roleDefault;
  els.results.textContent = data.results || copy.resultsDefault;
  els.thumb.src = toRootPath(data.img);
  els.thumb.alt = copy.cover(data.name);
  document.getElementById('proj-image-link').href = toRootPath(data.img);
  document.getElementById('proj-image-link').setAttribute('aria-label', copy.viewImage(data.name));
  renderProjectGallery(data);
  els.view.href = 'index.html';
  els.view.textContent = copy.backToList;

  updateRepoLink(els.repo, data.repo);
  updateDemoLink(els.demo, data.demo, data.demo_label);
  els.repo.hidden = !data.repo;
  renderCaseStudy(data.id);

  els.tags.innerHTML = '';
  data.tags.forEach((item) => {
    const tag = document.createElement('span');
    tag.textContent = item;
    els.tags.appendChild(tag);
  });

  const coverFigure = document.querySelector('.detail-cover');
  if (data.video) {
    els.video.src = toRootPath(data.video);
    els.video.poster = toRootPath(data.img);
    els.video.hidden = false;
    els.mediaNote.textContent = copy.videoAvailable;
    if (coverFigure) coverFigure.hidden = !data.case_study;
  } else {
    els.video.hidden = true;
    els.video.removeAttribute('src');
    els.video.removeAttribute('poster');
    els.mediaNote.textContent = copy.videoMissing;
    if (coverFigure) coverFigure.hidden = false;
  }
  els.mediaNote.hidden = !data.video;
}

export function renderProjectUnavailable(reason = 'notFound') {
  const copy = t();
  const title = reason === 'loadError' ? copy.loadError : copy.notFound;
  const description = reason === 'loadError' ? copy.loadErrorDesc : copy.notFoundDesc;
  document.title = `${title} | Richard Wang`;
  setMeta('description', description);
  setMeta('robots', 'noindex, follow');
  document.head.querySelectorAll('link[rel="canonical"], link[hreflang]').forEach((link) => link.remove());
  document.getElementById('project-detail').classList.add('is-empty');
  document.getElementById('proj-title').textContent = title;
  document.getElementById('proj-short').textContent = description;
  document.getElementById('proj-category').textContent = reason === 'loadError' ? 'Unavailable' : '404';
  document.querySelectorAll('.detail-copy-meta, .detail-media, #project-gallery, #case-study, #proj-desc, #proj-tags, #btn-repo, #btn-demo')
    .forEach((el) => { el.hidden = true; });
}

export function createHomeUi({ onCloseSidebar } = {}) {
  const sidebar = document.getElementById('project-sidebar');
  const hoverCard = document.getElementById('hover-card');
  const closeButton = document.getElementById('sidebar-close');
  const fields = {
    category: document.getElementById('sidebar-category'),
    title: document.getElementById('sidebar-title'),
    thumb: document.getElementById('sidebar-thumb'),
    desc: document.getElementById('sidebar-desc'),
    tags: document.getElementById('sidebar-tags'),
    role: document.getElementById('sidebar-role'),
    status: document.getElementById('sidebar-status'),
    view: document.getElementById('btn-view'),
    repo: document.getElementById('btn-repo'),
    demo: document.getElementById('btn-demo')
  };

  let lastFocus = null;

  const hideSidebar = () => {
    if (!sidebar?.classList.contains('visible')) return;
    sidebar.classList.remove('visible');
    sidebar.setAttribute('aria-hidden', 'true');
    sidebar.setAttribute('inert', '');
    lastFocus?.focus?.();
    lastFocus = null;
    onCloseSidebar?.();
  };

  const showSidebar = (project) => {
    const copy = t();
    const data = localize(project);
    if (!sidebar) return;

    lastFocus = document.activeElement instanceof HTMLElement ? document.activeElement : null;

    // Expose the region first: aria-live only announces mutations that happen
    // while the region is un-hidden, so content is written on the next frame.
    sidebar.classList.add('visible');
    sidebar.setAttribute('aria-hidden', 'false');
    sidebar.removeAttribute('inert');
    closeButton?.focus();

    requestAnimationFrame(() => {
      fields.category.textContent = data.category;
      fields.title.textContent = data.name;
      fields.thumb.src = toRootPath(data.img);
      fields.thumb.alt = copy.thumb(data.name);
      fields.desc.textContent = data.short_desc;
      fields.role.textContent = data.role || copy.roleDefault;
      fields.status.textContent = copy.groups[data.group] || '';
      fields.view.href = toRootPath(data.page || 'projects/index.html');

      updateRepoLink(fields.repo, data.repo);
      // An unfinished "source link coming soon" button reads as a gap; hide it.
      fields.repo.hidden = !data.repo;
      updateDemoLink(fields.demo, data.demo, data.demo_label);

      fields.tags.innerHTML = '';
      fields.tags.appendChild(createTagRow(data.tags));
    });
  };

  const showTooltip = (project, event) => {
    if (!hoverCard) return;
    hoverCard.hidden = false;
    hoverCard.textContent = localize(project).name;
    hoverCard.style.left = `${event.clientX}px`;
    hoverCard.style.top = `${event.clientY}px`;
  };

  const hideTooltip = () => {
    if (hoverCard) hoverCard.hidden = true;
  };

  closeButton?.addEventListener('click', hideSidebar);
  window.addEventListener('keydown', (event) => {
    if (event.key === 'Escape') hideSidebar();
  });

  return { showSidebar, hideSidebar, showTooltip, hideTooltip };
}
