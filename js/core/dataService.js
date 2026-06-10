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
  return projects.filter((project) => project.featured);
}

export async function getSecondaryProjects() {
  const projects = await getProjects();
  return projects.filter((project) => !project.featured);
}

export async function getProjectById(id) {
  const projects = await getProjects();
  return projects.find((project) => project.id === id) || null;
}

export function toRootPath(path) {
  if (!path) return '';
  const depth = window.location.pathname.split('/').filter(Boolean).length - 1;
  const prefix = depth > 0 ? '../'.repeat(depth) : '';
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
