import { getProjectById } from './core/dataService.js';
import { renderProjectDetail, renderProjectUnavailable } from './core/ui.js';

const projectId = new URLSearchParams(window.location.search).get('id');

if (!projectId) {
  renderProjectUnavailable();
} else {
  getProjectById(projectId)
    .then(renderProjectDetail)
    .catch((error) => {
      console.error(error);
      renderProjectUnavailable('loadError');
    });
}
