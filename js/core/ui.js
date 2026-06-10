import { toRootPath } from './dataService.js';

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

const createProjectCard = (project, rootPrefix = '') => {
  const card = document.createElement('article');
  card.className = 'project-card featured-card';

  const image = document.createElement('img');
  image.src = `${rootPrefix}${project.img}`;
  image.alt = `${project.name} 项目封面`;

  const category = document.createElement('p');
  category.className = 'eyebrow';
  category.textContent = project.category;

  const title = document.createElement('h3');
  title.className = 'card-title';
  title.textContent = project.name;

  const desc = document.createElement('p');
  desc.className = 'card-desc';
  desc.textContent = project.short_desc;

  const link = document.createElement('a');
  link.className = 'button ghost compact card-link';
  if (project.detail === false) {
    link.href = project.repo || `${rootPrefix}index.html#secondary`;
    link.textContent = project.repo ? '查看仓库' : '展示条目';
    if (project.repo) {
      link.target = '_blank';
      link.rel = 'noreferrer';
    }
  } else {
    link.href = `${rootPrefix}${project.page}`;
    link.textContent = '查看详情';
  }

  card.append(image, category, title, desc, createTagRow(project.tags), link);
  return card;
};

export function renderHomeProjects({ featured = [], secondary = [] }) {
  const featuredContainer = document.getElementById('featured-projects');
  const secondaryContainer = document.getElementById('secondary-projects');

  if (featuredContainer) {
    featuredContainer.innerHTML = '';
    featured.forEach((project) => featuredContainer.appendChild(createProjectCard(project)));
  }

  if (secondaryContainer) {
    secondaryContainer.innerHTML = '';
    secondary.forEach((project) => {
      const item = document.createElement('article');
      item.className = 'secondary-item';

      const image = document.createElement('img');
      image.src = project.img;
      image.alt = `${project.name} 作品缩略图`;

      const body = document.createElement('div');
      const category = document.createElement('p');
      category.className = 'eyebrow';
      category.textContent = project.category;
      const title = document.createElement('h3');
      title.textContent = project.name;
      const desc = document.createElement('p');
      desc.textContent = project.short_desc;
      body.append(category, title, desc);

      item.append(image, body);
      secondaryContainer.appendChild(item);
    });
  }
}

export function renderProjectList(projects) {
  const list = document.getElementById('project-list');
  if (!list) return;
  list.innerHTML = '';
  projects.forEach((project) => list.appendChild(createProjectCard(project, '../')));
}

export function renderProjectDetail(project) {
  if (!project) return;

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
    mediaNote: document.getElementById('media-note')
  };

  document.title = `${project.name} | Richard Wang`;
  els.title.textContent = project.name;
  els.category.textContent = project.category;
  els.short.textContent = project.short_desc;
  els.desc.textContent = project.full_desc;
  els.role.textContent = project.role || '项目设计与实现';
  els.results.textContent = project.results || '作品成果整理中';
  els.thumb.src = toRootPath(project.img);
  els.thumb.alt = `${project.name} 项目封面`;
  els.view.href = 'index.html';
  els.view.textContent = '返回项目列表';

  if (project.repo) {
    els.repo.href = project.repo;
    els.repo.removeAttribute('aria-disabled');
    els.repo.textContent = 'GitHub';
  } else {
    els.repo.removeAttribute('href');
    els.repo.setAttribute('aria-disabled', 'true');
    els.repo.textContent = 'GitHub 待补充';
  }

  els.tags.innerHTML = '';
  project.tags.forEach((item) => {
    const tag = document.createElement('span');
    tag.textContent = item;
    els.tags.appendChild(tag);
  });

  if (project.video) {
    els.video.src = toRootPath(project.video);
    els.video.hidden = false;
    els.mediaNote.textContent = '演示视频可在上方播放。';
  } else {
    els.video.hidden = true;
    els.mediaNote.textContent = '该项目暂无视频素材。';
  }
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
    repo: document.getElementById('btn-repo')
  };

  const hideSidebar = () => {
    sidebar?.classList.remove('visible');
    sidebar?.setAttribute('aria-hidden', 'true');
    onCloseSidebar?.();
  };

  const showSidebar = (project) => {
    fields.category.textContent = project.category;
    fields.title.textContent = project.name;
    fields.thumb.src = project.img;
    fields.thumb.alt = `${project.name} 项目缩略图`;
    fields.desc.textContent = project.short_desc;
    fields.role.textContent = project.role || '项目设计与实现';
    fields.status.textContent = project.featured ? 'Featured Project' : 'Portfolio Item';
    fields.view.href = project.page || 'projects/index.html';

    if (project.repo) {
      fields.repo.href = project.repo;
      fields.repo.removeAttribute('aria-disabled');
      fields.repo.textContent = 'GitHub';
    } else {
      fields.repo.removeAttribute('href');
      fields.repo.setAttribute('aria-disabled', 'true');
      fields.repo.textContent = 'GitHub 待补充';
    }

    fields.tags.innerHTML = '';
    fields.tags.appendChild(createTagRow(project.tags));
    sidebar?.classList.add('visible');
    sidebar?.setAttribute('aria-hidden', 'false');
  };

  const showTooltip = (project, event) => {
    if (!hoverCard) return;
    hoverCard.hidden = false;
    hoverCard.textContent = project.name;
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
