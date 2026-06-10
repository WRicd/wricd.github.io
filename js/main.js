import { getFeaturedProjects, getSecondaryProjects } from './core/dataService.js';
import { createStarfield } from './core/starfield.js';
import { createHomeUi, renderHomeProjects } from './core/ui.js';

async function boot() {
  const [featured, secondary] = await Promise.all([
    getFeaturedProjects(),
    getSecondaryProjects()
  ]);

  renderHomeProjects({ featured, secondary });

  const ui = createHomeUi({
    onCloseSidebar: () => starfield?.resetCamera()
  });

  const starfield = createStarfield({
    container: document.getElementById('starfield'),
    projects: featured,
    onProjectClick: (project) => {
      ui.showSidebar(project);
    },
    onProjectHover: (project, event) => ui.showTooltip(project, event),
    onProjectLeave: () => ui.hideTooltip()
  });
}

boot().catch((error) => {
  console.error(error);
  const featured = document.getElementById('featured-projects');
  if (featured) {
    featured.innerHTML = '<p class="empty-state">项目数据暂时无法加载。</p>';
  }
});
