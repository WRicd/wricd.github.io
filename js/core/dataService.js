let projectsCache = null;

const dataUrl = new URL('../projects.json', import.meta.url);

export async function getProjects() {
  if (projectsCache) return projectsCache;

  const response = await fetch(dataUrl);
  if (!response.ok) {
    throw new Error(`Unable to load project data: ${response.status}`);
  }

  projectsCache = await response.json();
  return projectsCache;
}

export async function getProjectById(id) {
  const projects = await getProjects();
  return projects.find((project) => project.id === id && !project.placeholder) || null;
}

export function toRootPath(path) {
  if (!path) return '';
  if (/^(?:https?:\/\/|\/)/i.test(path)) return path;
  const segments = window.location.pathname.replace(/\\/g, '/').split('/').filter(Boolean);
  const last = segments[segments.length - 1];
  const dirDepth = last && last.includes('.') ? segments.length - 1 : segments.length;
  const prefix = dirDepth > 0 ? '../'.repeat(dirDepth) : '';
  return `${prefix}${path}`;
}
