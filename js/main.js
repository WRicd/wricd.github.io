import { getFeaturedProjects, getSecondaryProjects } from './core/dataService.js';
import { createStarfield } from './core/starfield.js';
import { createHomeUi, renderHomeProjects } from './core/ui.js';

const isEnPage = window.location.pathname.replace(/\\/g, '/').includes('/en/');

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

async function boot() {
  const [featured, secondary] = await Promise.all([
    getFeaturedProjects(),
    getSecondaryProjects()
  ]);

  renderHomeProjects({ featured, secondary });

  let starfield = null;
  const ui = createHomeUi({
    onCloseSidebar: () => starfield?.resetCamera()
  });

  // The starfield is decorative: if WebGL fails even though three.js loaded
  // (software rendering, blocked GPU), keep the already-rendered page intact.
  try {
    starfield = createStarfield({
      container: document.getElementById('starfield'),
      projects: featured.filter((project) => !project.placeholder),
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

  setupStarfieldToggle(starfield);
}

boot().catch((error) => {
  console.error(error);
  const featured = document.getElementById('featured-projects');
  if (featured) {
    featured.innerHTML = `<p class="empty-state">${
      isEnPage ? 'Project data is temporarily unavailable.' : '项目数据暂时无法加载。'
    }</p>`;
  }
});
