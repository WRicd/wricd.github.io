import { getProjects } from './core/dataService.js';
import { createStarfield } from './core/starfield.js';
import { createHomeUi, renderHomeGroups } from './core/ui.js';

const isEnPage = document.documentElement.lang === 'en';

function setupStarfieldToggle(starfield) {
  const toggle = document.getElementById('starfield-toggle');
  if (!toggle) return;
  if (!starfield) {
    toggle.hidden = true;
    return;
  }

  const labels = isEnPage
    ? { pause: 'Pause animation', play: 'Play animation' }
    : { pause: '暂停动画', play: '播放动画' };

  const apply = (paused) => {
    toggle.textContent = paused ? labels.play : labels.pause;
    toggle.setAttribute('aria-pressed', String(paused));
  };

  apply(starfield.isPaused());
  toggle.addEventListener('click', () => {
    const next = !starfield.isPaused();
    starfield.setPaused(next);
    apply(next);
  });
}

// The fixed pause button and the WebGL loop only matter while the hero is on
// screen: below it the button would cover cards, and rendering wastes GPU.
function watchHero(starfield) {
  const hero = document.querySelector('.hero-panel');
  const toggle = document.getElementById('starfield-toggle');
  if (!hero || !('IntersectionObserver' in window)) return;
  new IntersectionObserver(([entry]) => {
    const visible = entry.isIntersecting;
    toggle?.classList.toggle('is-offscreen', !visible);
    starfield?.setActive(visible);
  }, { threshold: 0.15 }).observe(hero);
}

// Keyboard / touch alternative to clicking the 3D stars.
function renderStarLinks(stars, onSelect) {
  const container = document.getElementById('star-links');
  if (!container || stars.length === 0) return;
  const label = document.createElement('span');
  label.className = 'star-links-label';
  label.textContent = isEnPage ? 'Preview a star' : '预览项目星';
  container.replaceChildren(label);
  stars.forEach((project) => {
    const button = document.createElement('button');
    button.type = 'button';
    button.className = 'star-link';
    button.textContent = (isEnPage && project.en?.name) || project.name;
    button.addEventListener('click', () => onSelect(project));
    container.appendChild(button);
  });
  container.hidden = false;
}

async function boot() {
  const projects = await getProjects();
  const stars = projects.filter((project) => project.star && !project.placeholder);

  renderHomeGroups(projects);

  let starfield = null;
  const ui = createHomeUi({
    onCloseSidebar: () => starfield?.resetCamera()
  });

  // The starfield is decorative: if WebGL fails even though three.js loaded
  // (software rendering, blocked GPU), keep the already-rendered page intact.
  try {
    starfield = createStarfield({
      container: document.getElementById('starfield'),
      projects: stars,
      lang: isEnPage ? 'en' : 'zh',
      onProjectClick: (project) => {
        ui.showSidebar(project);
      },
      onProjectHover: (project, event) => ui.showTooltip(project, event),
      onProjectLeave: () => ui.hideTooltip()
    });
  } catch (error) {
    console.error(error);
    document.body.classList.add('three-unavailable');
  }

  renderStarLinks(stars, (project) => {
    starfield?.focusProject(project);
    ui.showSidebar(project);
  });
  setupStarfieldToggle(starfield);
  watchHero(starfield);
}

boot().catch((error) => {
  console.error(error);
  const container = document.querySelector('[data-group]');
  if (container) {
    container.innerHTML = `<p class="empty-state">${
      isEnPage ? 'Project data is temporarily unavailable.' : '项目数据暂时无法加载。'
    }</p>`;
  }
});
