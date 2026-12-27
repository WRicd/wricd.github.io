import { caseStudies } from './case-studies.js';
import { toRootPath } from './core/dataService.js';
import { renderWidget } from './case-widgets.js';

const isZh = () =>
  document.documentElement.lang.toLowerCase().startsWith('zh') ||
  window.location.pathname.replace(/\\/g, '/').includes('/zh/');

const local = (value) => value?.[isZh() ? 'zh' : 'en'] ?? value;

const el = (tag, className = '', text = '') => {
  const node = document.createElement(tag);
  if (className) node.className = className;
  if (text) node.textContent = text;
  return node;
};

export function renderCaseStudy(id) {
  const data = caseStudies[id];
  const root = document.getElementById('case-study');
  if (!root) return;
  root.replaceChildren();
  root.hidden = !data;
  if (!data) return;

  const en = !isZh();
  const caption = document.getElementById('cover-caption');
  if (caption && data.cover) {
    caption.textContent = local(data.cover);
    caption.hidden = false;
  }

  const nav = el('nav', 'case-nav');
  nav.setAttribute('aria-label', en ? 'Report sections' : '报告章节目录');
  data.sections.forEach((part) => {
    const a = el('a', '', local(part.title));
    a.href = `#${part.id}`;
    nav.appendChild(a);
  });
  root.appendChild(nav);

  data.sections.forEach((part) => {
    const section = el('section', 'case-section');
    section.id = part.id;
    const prose = el('div', 'case-prose');
    prose.appendChild(el('h2', '', local(part.title)));
    part.body.forEach((paragraph) => prose.appendChild(el('p', '', local(paragraph))));
    section.appendChild(prose);

    if (part.metrics) {
      const metrics = el('dl', 'case-metrics');
      local(part.metrics).forEach(([value, label]) => {
        const item = el('div');
        item.append(el('dt', '', label), el('dd', '', value));
        metrics.appendChild(item);
      });
      section.appendChild(metrics);
    }

    if (part.widget) {
      section.appendChild(renderWidget(part.widget, en));
    }

    if (part.images && part.images.length > 0) {
      const countClass = part.images.length === 3 ? ' triad' : part.images.length > 1 ? ' paired' : '';
      const grid = el('div', `case-images${countClass}`);
      part.images.forEach((media) => {
        const figure = el('figure');
        const link = el('a');
        link.href = toRootPath(media.src);
        link.target = '_blank';
        link.rel = 'noopener noreferrer';
        link.setAttribute('aria-label', (en ? 'Open full-resolution figure: ' : '查看原尺寸图表：') + local(media.caption));
        const img = el('img');
        img.src = toRootPath(media.src);
        img.alt = local(media.caption);
        img.loading = 'lazy';
        img.decoding = 'async';
        link.appendChild(img);
        figure.append(link, el('figcaption', '', local(media.caption)));
        grid.appendChild(figure);
      });
      section.appendChild(grid);
    }

    root.appendChild(section);
  });

  const sources = el('section', 'case-sources');
  sources.appendChild(el('h2', '', en ? 'Artifacts & Provenance' : '本地依据与范围说明'));
  local(data.sources).forEach((line) => sources.appendChild(el('p', '', line)));
  const link = el('a', '', en ? 'View SHA-256 source provenance notes (.md)' : '查看 SHA-256 来源校验说明 (.md)');
  link.href = toRootPath(`assets/evidence/${id}.md`);
  link.target = '_blank';
  link.rel = 'noopener noreferrer';
  sources.appendChild(link);
  root.appendChild(sources);

  if (location.hash.length > 1) {
    const target = document.getElementById(location.hash.slice(1));
    if (target && root.contains(target)) {
      requestAnimationFrame(() => target.scrollIntoView({ block: 'start' }));
    }
  }
  watchCurrentSection(nav, data.sections.map((part) => document.getElementById(part.id)));
}

function watchCurrentSection(nav, sections) {
  if (!('IntersectionObserver' in window) || sections.length === 0) return;
  const links = new Map([...nav.querySelectorAll('a')].map((a) => [a.hash.slice(1), a]));
  const observer = new IntersectionObserver((entries) => {
    entries.forEach((entry) => {
      if (!entry.isIntersecting) return;
      links.forEach((a, id) => {
        const current = id === entry.target.id;
        a.classList.toggle('is-current', current);
        if (current) a.setAttribute('aria-current', 'location');
        else a.removeAttribute('aria-current');
      });
    });
  }, { rootMargin: '-35% 0px -55% 0px' });
  sections.forEach((sec) => sec && observer.observe(sec));
}
