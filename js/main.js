const projectDataUrl = 'js/projects.json';

const sidebar = document.getElementById('project-sidebar');
const closeButton = document.getElementById('sidebar-close');
const hoverCard = document.getElementById('hover-card');
const featuredProjects = document.getElementById('featured-projects');
const secondaryProjects = document.getElementById('secondary-projects');

const sidebarFields = {
  category: document.getElementById('sidebar-category'),
  title: document.getElementById('sidebar-title'),
  thumb: document.getElementById('sidebar-thumb'),
  desc: document.getElementById('sidebar-desc'),
  tags: document.getElementById('sidebar-tags'),
  role: document.getElementById('sidebar-role'),
  status: document.getElementById('sidebar-status'),
  view: document.getElementById('btn-view'),
  repo: document.getElementById('btn-repo')
};

let scene;
let camera;
let renderer;
let raycaster;
let pointer;
let galaxy;
let backgroundStars;
let coreRing;
let clock;
let projectStars = [];

const rootPath = (path) => path || '';

function loadProjects() {
  return fetch(projectDataUrl).then((response) => {
    if (!response.ok) {
      throw new Error(`Unable to load ${projectDataUrl}`);
    }
    return response.json();
  });
}

function initScene() {
  const container = document.getElementById('starfield');
  scene = new THREE.Scene();
  camera = new THREE.PerspectiveCamera(60, window.innerWidth / window.innerHeight, 0.1, 1000);
  renderer = new THREE.WebGLRenderer({ antialias: true, alpha: true });
  raycaster = new THREE.Raycaster();
  pointer = new THREE.Vector2();
  galaxy = new THREE.Group();
  clock = new THREE.Clock();

  camera.position.set(0, 0, 14);
  renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));
  renderer.setSize(window.innerWidth, window.innerHeight);
  container.appendChild(renderer.domElement);
  scene.add(galaxy);

  const backgroundGeometry = new THREE.BufferGeometry();
  const positions = [];
  const colors = [];
  const colorA = new THREE.Color('#72e6d1');
  const colorB = new THREE.Color('#fff4c9');
  const colorC = new THREE.Color('#ff7aa8');

  for (let i = 0; i < 1100; i += 1) {
    const radius = 9 + (i % 53) * 0.34;
    const angle = i * 2.399;
    const arm = Math.sin(i * 0.17) * 1.8;
    positions.push(
      Math.cos(angle) * radius + arm,
      Math.sin(i * 0.41) * 3.2,
      Math.sin(angle) * radius - 18
    );

    const mixed = colorA.clone().lerp(i % 3 === 0 ? colorB : colorC, (i % 11) / 15);
    colors.push(mixed.r, mixed.g, mixed.b);
  }

  backgroundGeometry.setAttribute('position', new THREE.Float32BufferAttribute(positions, 3));
  backgroundGeometry.setAttribute('color', new THREE.Float32BufferAttribute(colors, 3));

  backgroundStars = new THREE.Points(
    backgroundGeometry,
    new THREE.PointsMaterial({
      size: 0.045,
      vertexColors: true,
      transparent: true,
      opacity: 0.84
    })
  );
  galaxy.add(backgroundStars);

  coreRing = new THREE.Mesh(
    new THREE.TorusGeometry(3.4, 0.012, 8, 120),
    new THREE.MeshBasicMaterial({ color: '#72e6d1', transparent: true, opacity: 0.24 })
  );
  coreRing.rotation.x = Math.PI * 0.58;
  galaxy.add(coreRing);

  window.addEventListener('resize', responsiveResize);
  renderer.domElement.addEventListener('pointermove', onStarHover);
  renderer.domElement.addEventListener('pointerleave', () => {
    hoverCard.hidden = true;
    renderer.domElement.style.cursor = 'default';
  });
  renderer.domElement.addEventListener('click', onStarClick);
}

function createStarForProject(project, index) {
  const starColor = new THREE.Color(project.color || '#72e6d1');
  const starGeometry = new THREE.SphereGeometry(0.18 + index * 0.015, 32, 32);
  const starMaterial = new THREE.MeshBasicMaterial({ color: starColor });
  const star = new THREE.Mesh(starGeometry, starMaterial);
  const angle = project.orbit ?? index * 1.2;
  const distance = project.distance ?? 7.2;

  star.position.set(
    Math.cos(angle) * distance,
    project.height ?? 0,
    Math.sin(angle) * distance - 2
  );
  star.userData.id = project.id;
  star.userData.project = project;

  const glow = new THREE.Mesh(
    new THREE.SphereGeometry(0.42 + index * 0.018, 32, 32),
    new THREE.MeshBasicMaterial({
      color: starColor,
      transparent: true,
      opacity: 0.18
    })
  );
  star.add(glow);

  projectStars.push(star);
  galaxy.add(star);
}

function responsiveResize() {
  camera.aspect = window.innerWidth / window.innerHeight;
  camera.updateProjectionMatrix();
  renderer.setSize(window.innerWidth, window.innerHeight);
}

function updatePointer(event) {
  const rect = renderer.domElement.getBoundingClientRect();
  pointer.x = ((event.clientX - rect.left) / rect.width) * 2 - 1;
  pointer.y = -((event.clientY - rect.top) / rect.height) * 2 + 1;
}

function getIntersectedStar() {
  raycaster.setFromCamera(pointer, camera);
  return raycaster
    .intersectObjects(projectStars, true)
    .find((hit) => hit.object.userData.project || hit.object.parent?.userData.project);
}

function onStarHover(event) {
  updatePointer(event);
  const hit = getIntersectedStar();
  const project = hit?.object.userData.project || hit?.object.parent?.userData.project;

  renderer.domElement.style.cursor = project ? 'pointer' : 'default';
  if (project) {
    hoverCard.hidden = false;
    hoverCard.textContent = project.name;
    hoverCard.style.left = `${event.clientX}px`;
    hoverCard.style.top = `${event.clientY}px`;
  } else {
    hoverCard.hidden = true;
  }
}

function onStarClick(event) {
  updatePointer(event);
  const hit = getIntersectedStar();
  const project = hit?.object.userData.project || hit?.object.parent?.userData.project;
  if (project) {
    showSidebar(project);
  }
}

function showSidebar(project) {
  sidebarFields.category.textContent = project.category;
  sidebarFields.title.textContent = project.name;
  sidebarFields.thumb.src = rootPath(project.img);
  sidebarFields.thumb.alt = `${project.name} 项目缩略图`;
  sidebarFields.desc.textContent = project.short_desc;
  sidebarFields.role.textContent = project.role || '项目设计与实现';
  sidebarFields.status.textContent = project.featured ? 'Featured Project' : 'Portfolio Item';
  sidebarFields.view.href = project.page || 'projects/index.html';
  if (project.repo) {
    sidebarFields.repo.href = project.repo;
    sidebarFields.repo.removeAttribute('aria-disabled');
    sidebarFields.repo.textContent = 'GitHub';
  } else {
    sidebarFields.repo.removeAttribute('href');
    sidebarFields.repo.setAttribute('aria-disabled', 'true');
    sidebarFields.repo.textContent = 'GitHub 待补充';
  }

  sidebarFields.tags.innerHTML = '';
  project.tags.forEach((tagText) => {
    const tag = document.createElement('span');
    tag.textContent = tagText;
    sidebarFields.tags.appendChild(tag);
  });

  sidebar?.classList.add('visible');
}

function closeSidebar() {
  sidebar?.classList.remove('visible');
}

function renderProjectCards(projects) {
  const featured = projects.filter((project) => project.featured);
  const secondary = projects.filter((project) => !project.featured);

  featuredProjects.innerHTML = '';
  featured.forEach((project) => {
    const card = document.createElement('article');
    card.className = 'project-card featured-card';

    const image = document.createElement('img');
    image.src = project.img;
    image.alt = `${project.name} 项目封面`;

    const category = document.createElement('p');
    category.className = 'eyebrow';
    category.textContent = project.category;

    const title = document.createElement('h3');
    title.className = 'card-title';
    title.textContent = project.name;

    const desc = document.createElement('p');
    desc.className = 'card-desc';
    desc.textContent = project.short_desc;

    const tags = document.createElement('div');
    tags.className = 'tag-row';
    project.tags.forEach((item) => {
      const tag = document.createElement('span');
      tag.textContent = item;
      tags.appendChild(tag);
    });

    const link = document.createElement('a');
    link.className = 'button ghost compact card-link';
    link.href = project.page;
    link.textContent = '查看详情';

    card.append(image, category, title, desc, tags, link);
    featuredProjects.appendChild(card);
  });

  secondaryProjects.innerHTML = '';
  secondary.forEach((project) => {
    const item = document.createElement('article');
    item.className = 'secondary-item';

    const image = document.createElement('img');
    image.src = project.img;
    image.alt = `${project.name} 作品缩略图`;

    const body = document.createElement('div');
    const category = document.createElement('p');
    category.className = 'eyebrow';
    category.textContent = project.category;
    const title = document.createElement('h3');
    title.textContent = project.name;
    const desc = document.createElement('p');
    desc.textContent = project.short_desc;
    body.append(category, title, desc);

    item.append(image, body);
    secondaryProjects.appendChild(item);
  });
}

function animate() {
  const elapsed = clock.getElapsedTime();
  galaxy.rotation.y = elapsed * 0.035;
  backgroundStars.rotation.z = elapsed * 0.018;
  coreRing.rotation.z = elapsed * 0.08;

  projectStars.forEach((star, index) => {
    const scale = 1 + Math.sin(elapsed * 2.1 + index) * 0.08;
    star.scale.setScalar(scale);
  });

  renderer.render(scene, camera);
  requestAnimationFrame(animate);
}

closeButton?.addEventListener('click', closeSidebar);
window.addEventListener('keydown', (event) => {
  if (event.key === 'Escape') closeSidebar();
});

loadProjects()
  .then((projects) => {
    renderProjectCards(projects);

    if (!window.THREE) {
      document.body.classList.add('three-unavailable');
      return;
    }

    initScene();
    projects.filter((project) => project.featured).forEach(createStarForProject);
    animate();
  })
  .catch(() => {
    featuredProjects.innerHTML = '<p class="empty-state">项目数据暂时无法加载。</p>';
  });
