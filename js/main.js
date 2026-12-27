import { getProjects } from './core/dataService.js';
import { renderGroupedProjects } from './core/ui.js';

const isZh = document.documentElement.lang.toLowerCase().startsWith('zh');

getProjects()
  .then((projects) => renderGroupedProjects(projects, 'h3'))
  .catch((error) => {
    console.error(error);
    const container = document.querySelector('[data-group]');
    if (container) {
      container.innerHTML = `<p class="empty-state">${
        isZh ? '项目数据暂时无法加载，请刷新页面重试。' : 'Project data could not be loaded. Please reload the page.'
      }</p>`;
    }
  });
