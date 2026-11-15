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

export async function getFeaturedProjects() {
  const projects = await getProjects();
  return projects.filter((project) => project.featured && !project.home_hidden);
}

export async function getSecondaryProjects() {
  const projects = await getProjects();
  return projects.filter((project) => !project.featured && !project.placeholder && !project.home_hidden);
}

export async function getProjectById(id) {
  const projects = await getProjects();
  return projects.find((project) => project.id === id && !project.placeholder) || null;
}

export function toRootPath(path) {
  if (!path) return '';
  if (/^(?:https?:\/\/|\/)/i.test(path)) return path;
  const segments = window.location.pathname.replace(/\\/g, '/').split('/').filter(Boolean);
  // A trailing file segment (index.html) doesn't add depth; directory URLs
  // like /en/ keep every segment.
  const last = segments[segments.length - 1];
  const dirDepth = last && last.includes('.') ? segments.length - 1 : segments.length;
  const prefix = dirDepth > 0 ? '../'.repeat(dirDepth) : '';
  return `${prefix}${path}`;
}

if (typeof window !== 'undefined') {
  window.dataService = {
    getProjects,
    getFeaturedProjects,
    getSecondaryProjects,
    getProjectById
  };
}
