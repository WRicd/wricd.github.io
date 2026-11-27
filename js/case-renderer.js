import { caseStudies } from './case-studies.js';
import { toRootPath } from './core/dataService.js';
import { renderWidget } from './case-widgets.js';

const en = () => location.pathname.includes('/en/');
const local = (value) => value?.[en() ? 'en' : 'zh'] ?? value;
const el = (tag, className, text) => {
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
  document.getElementById('project-detail').classList.toggle('has-case', Boolean(data));
  if (!data) return;
  const caption = document.getElementById('cover-caption');
  caption.textContent = local(data.cover);
  caption.hidden = false;
  root.appendChild(el('p', 'case-question', local(data.question)));
  const nav = el('nav', 'case-nav');
  nav.setAttribute('aria-label', en() ? 'Case contents' : '案例目录');
  data.sections.forEach((part) => {
    const a = el('a', '', local(part.title));
    a.href = `#${part.id}`;
    nav.appendChild(a);
  });
  root.appendChild(nav);
  data.sections.forEach((part) => {
    const section = el('section', 'case-section');
    section.id = part.id;
    const text = el('div', 'case-prose');
    text.appendChild(el('h2', '', local(part.title)));
    part.body.forEach((paragraph) => text.appendChild(el('p', '', local(paragraph))));
    section.appendChild(text);
    if (part.steps) {
      const steps = el('ol', 'case-steps');
      local(part.steps).forEach((step) => steps.appendChild(el('li', '', step)));
      section.appendChild(steps);
    }
    if (part.metrics) {
      const metrics = el('dl', 'case-metrics');
      local(part.metrics).forEach(([value, label]) => {
        const item = el('div');
        item.append(el('dt', '', label), el('dd', '', value));
        metrics.appendChild(item);
      });
      section.appendChild(metrics);
    }
    if (part.widget) section.appendChild(renderWidget(part.widget, en()));
    if (part.images) {
      const grid = el('div', `case-images${part.images.length > 1 ? ' paired' : ''}`);
      part.images.forEach((media) => {
        const figure = el('figure');
        const link = el('a');
        link.href = toRootPath(media.src);
        link.target = '_blank';
        link.rel = 'noopener noreferrer';
        link.setAttribute('aria-label', (en() ? 'Open full image: ' : '查看原图：') + local(media.caption));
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
  sources.appendChild(el('h2', '', en() ? 'Sources & scope' : '材料与范围'));
  local(data.sources).forEach((line) => sources.appendChild(el('p', '', line)));
  const link = el('a', 'link-inline', en() ? 'Read source notes and limitations' : '查看来源说明与结果边界');
  link.href = toRootPath(`assets/evidence/${id}.md`);
  link.target = '_blank';
  link.rel = 'noopener noreferrer';
  sources.appendChild(link);
  root.appendChild(sources);
  const back = el('a', 'button primary', en() ? 'Explore all projects' : '继续浏览其他项目');
  back.href = 'index.html';
  root.appendChild(back);
  // Hash targets are created after data loads. Preserve direct case-entry links.
  const target = document.getElementById(location.hash.slice(1));
  if (target && root.contains(target)) requestAnimationFrame(() => target.scrollIntoView({ block: 'start' }));
  watchCurrentSection(nav, data.sections.map((part) => document.getElementById(part.id)));
}

// Scroll-spy: highlight the contents link of the section crossing mid-screen.
function watchCurrentSection(nav, sections) {
  if (!('IntersectionObserver' in window) || sections.length === 0) return;
  const links = new Map([...nav.querySelectorAll('a')].map((a) => [a.hash.slice(1), a]));
  nav.classList.add('spy');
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
  }, { rootMargin: '-40% 0px -55% 0px' });
  sections.forEach((section) => section && observer.observe(section));
}
