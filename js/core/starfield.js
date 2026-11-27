const overviewCamera = { x: 0, y: 0, z: 14 };
// Portrait phones: pull the camera back and drop the galaxy below the hero
// title so stars never sit on top of the headline.
const narrowCamera = { x: 0, y: 0, z: 19 };
const narrowGalaxyOffset = -4.6;
// Wide screens: shift the orbit right so stars stay clear of the left-aligned hero text.
const wideGalaxyOffsetX = 6.5;
const NARROW_QUERY = '(max-width: 820px)';

const lerp = (current, target, amount) => current + (target - current) * amount;

function createGlowTexture() {
  const canvas = document.createElement('canvas');
  canvas.width = 128;
  canvas.height = 128;
  const context = canvas.getContext('2d');
  const gradient = context.createRadialGradient(64, 64, 0, 64, 64, 64);
  gradient.addColorStop(0, 'rgba(255,253,249,1)');
  gradient.addColorStop(0.2, 'rgba(255,253,249,0.95)');
  gradient.addColorStop(0.48, 'rgba(255,253,249,0.32)');
  gradient.addColorStop(1, 'rgba(255,253,249,0)');
  context.fillStyle = gradient;
  context.fillRect(0, 0, 128, 128);
  const texture = new THREE.CanvasTexture(canvas);
  texture.needsUpdate = true;
  return texture;
}

function createLabelTexture(text) {
  const canvas = document.createElement('canvas');
  canvas.width = 512;
  canvas.height = 128;
  const context = canvas.getContext('2d');
  context.clearRect(0, 0, canvas.width, canvas.height);
  context.fillStyle = 'rgba(16, 16, 16, 0.72)';
  context.strokeStyle = 'rgba(64, 63, 63, 0.9)';
  context.lineWidth = 2;
  roundRect(context, 16, 30, 480, 68, 24);
  context.fill();
  context.stroke();
  context.fillStyle = 'rgba(255, 253, 249, 0.95)';
  context.font = '400 40px Inter, "Segoe UI", "PingFang SC", "Microsoft YaHei", sans-serif';
  context.textBaseline = 'middle';
  context.fillText(text, 42, 65, 430);
  const texture = new THREE.CanvasTexture(canvas);
  texture.needsUpdate = true;
  return texture;
}

function roundRect(context, x, y, width, height, radius) {
  context.beginPath();
  context.moveTo(x + radius, y);
  context.arcTo(x + width, y, x + width, y + height, radius);
  context.arcTo(x + width, y + height, x, y + height, radius);
  context.arcTo(x, y + height, x, y, radius);
  context.arcTo(x, y, x + width, y, radius);
  context.closePath();
}

export function createStarfield({
  container,
  projects,
  lang = 'zh',
  onProjectClick,
  onProjectHover,
  onProjectLeave
}) {
  if (!window.THREE || !container) {
    document.body.classList.add('three-unavailable');
    return null;
  }

  const narrowQuery = window.matchMedia?.(NARROW_QUERY) ?? null;
  let isNarrow = narrowQuery?.matches ?? false;
  const baseCamera = () => (isNarrow ? narrowCamera : overviewCamera);

  const scene = new THREE.Scene();
  const camera = new THREE.PerspectiveCamera(60, window.innerWidth / window.innerHeight, 0.1, 1000);
  const renderer = new THREE.WebGLRenderer({ antialias: true, alpha: true });
  const raycaster = new THREE.Raycaster();
  const pointer = new THREE.Vector2();
  const galaxy = new THREE.Group();
  const clock = new THREE.Clock();
  const projectStars = [];
  const labels = [];
  const glowTexture = createGlowTexture();
  const start = baseCamera();
  const cameraTarget = new THREE.Vector3(start.x, start.y, start.z);
  const parallaxTarget = new THREE.Vector2(0, 0);
  const parallaxCurrent = new THREE.Vector2(0, 0);

  const motionQuery = window.matchMedia?.('(prefers-reduced-motion: reduce)') ?? null;
  let reduceMotion = motionQuery?.matches ?? false;
  motionQuery?.addEventListener?.('change', (event) => {
    reduceMotion = event.matches;
    if (reduceMotion) {
      parallaxTarget.set(0, 0);
      parallaxCurrent.set(0, 0);
    }
    wake();
  });

  camera.position.set(start.x, start.y, start.z);
  renderer.setSize(window.innerWidth, window.innerHeight);
  container.appendChild(renderer.domElement);
  scene.add(galaxy);

  const backgroundStars = createGalaxy(glowTexture);
  const coreRing = new THREE.Mesh(
    new THREE.TorusGeometry(3.4, 0.012, 8, 120),
    new THREE.MeshBasicMaterial({ color: '#fffdf9', transparent: true, opacity: 0.16 })
  );
  coreRing.rotation.x = Math.PI * 0.58;
  galaxy.add(backgroundStars, coreRing);

  projects.forEach((project, index) => {
    const name = (lang === 'en' && project.en?.name) || project.name;
    const star = createProjectStar(project, name, index, glowTexture, galaxy);
    projectStars.push(star);
    labels.push(star.userData.label);
  });

  const applyLayout = () => {
    // Phones get a lighter render target; desktop keeps up to 2x for crisp stars.
    renderer.setPixelRatio(isNarrow ? 1 : Math.min(window.devicePixelRatio, 2));
    galaxy.position.set(isNarrow ? 0 : wideGalaxyOffsetX, isNarrow ? narrowGalaxyOffset : 0, 0);
    labels.forEach((label) => { label.visible = !isNarrow; });
  };
  applyLayout();

  const updatePointer = (event) => {
    const rect = renderer.domElement.getBoundingClientRect();
    pointer.x = ((event.clientX - rect.left) / rect.width) * 2 - 1;
    pointer.y = -((event.clientY - rect.top) / rect.height) * 2 + 1;
    if (!reduceMotion) {
      parallaxTarget.set(pointer.x * 0.42, pointer.y * 0.26);
    }
  };

  const getHitProject = () => {
    raycaster.setFromCamera(pointer, camera);
    const hit = raycaster
      .intersectObjects(projectStars, true)
      .find((item) => item.object.userData.project || item.object.parent?.userData.project);
    return hit?.object.userData.project || hit?.object.parent?.userData.project || null;
  };

  const handlePointerMove = (event) => {
    updatePointer(event);
    wake();
    const project = getHitProject();
    renderer.domElement.style.cursor = project ? 'pointer' : 'default';
    if (project) onProjectHover?.(project, event);
    else onProjectLeave?.();
  };

  const handlePointerLeave = () => {
    renderer.domElement.style.cursor = 'default';
    onProjectLeave?.();
  };

  const handleClick = (event) => {
    updatePointer(event);
    const project = getHitProject();
    if (!project) return;
    focusProject(project);
    onProjectClick?.(project);
  };

  const handleResize = () => {
    const nextNarrow = narrowQuery?.matches ?? false;
    if (nextNarrow !== isNarrow) {
      isNarrow = nextNarrow;
      applyLayout();
      resetCamera();
    }
    camera.aspect = window.innerWidth / window.innerHeight;
    camera.updateProjectionMatrix();
    renderer.setSize(window.innerWidth, window.innerHeight);
    wake();
  };

  renderer.domElement.addEventListener('pointermove', handlePointerMove);
  renderer.domElement.addEventListener('pointerleave', handlePointerLeave);
  renderer.domElement.addEventListener('click', handleClick);
  window.addEventListener('resize', handleResize);

  function focusProject(project) {
    const star = projectStars.find((item) => item.userData.project.id === project.id);
    if (!star) return;
    cameraTarget.set(star.position.x * 0.42 + galaxy.position.x * 0.5, star.position.y * 0.38 + galaxy.position.y, isNarrow ? 13 : 9.6);
    wake();
  }

  function resetCamera() {
    const base = baseCamera();
    cameraTarget.set(base.x, base.y, base.z);
    wake();
  }

  let paused = false;
  let active = true; // false while the hero is scrolled out of view
  let animElapsed = 0;
  let lastTick = 0;
  let frameId = null;

  const isMoving = () => !paused && !reduceMotion;
  const cameraSettled = () =>
    Math.abs(camera.position.x - (cameraTarget.x + parallaxCurrent.x)) < 0.002 &&
    Math.abs(camera.position.y - (cameraTarget.y + parallaxCurrent.y)) < 0.002 &&
    Math.abs(camera.position.z - cameraTarget.z) < 0.002 &&
    parallaxCurrent.distanceTo(parallaxTarget) < 0.002;

  function animate() {
    frameId = null;
    // Clock-driven motion accumulates only while playing (and outside
    // reduced-motion); interaction-driven camera easing stays responsive.
    const now = clock.getElapsedTime();
    if (isMoving()) {
      animElapsed += now - lastTick;
    }
    lastTick = now;

    parallaxCurrent.lerp(parallaxTarget, 0.05);
    camera.position.x = lerp(camera.position.x, cameraTarget.x + parallaxCurrent.x, 0.045);
    camera.position.y = lerp(camera.position.y, cameraTarget.y + parallaxCurrent.y, 0.045);
    camera.position.z = lerp(camera.position.z, cameraTarget.z, 0.045);
    camera.lookAt(galaxy.position.x * 0.25, galaxy.position.y * 0.35, -2);

    galaxy.rotation.y = animElapsed * 0.032;
    backgroundStars.rotation.z = animElapsed * 0.017;
    coreRing.rotation.z = animElapsed * 0.08;

    if (isMoving()) {
      projectStars.forEach((star, index) => {
        const scale = 1 + Math.sin(animElapsed * 2.1 + index) * 0.09;
        star.scale.setScalar(scale);
      });
    }

    renderer.render(scene, camera);

    // Stop the loop when nothing can change: paused (or reduced motion) with
    // the camera at rest, or the hero scrolled away. wake() restarts it.
    if (active && (isMoving() || !cameraSettled())) {
      frameId = requestAnimationFrame(animate);
    }
  }

  function wake() {
    if (frameId !== null || !active) return;
    lastTick = clock.getElapsedTime();
    frameId = requestAnimationFrame(animate);
  }

  animate();

  return {
    focusProject,
    resetCamera,
    setPaused(value) {
      paused = Boolean(value);
      wake();
    },
    isPaused: () => paused,
    setActive(value) {
      active = Boolean(value);
      if (active) wake();
      else if (frameId !== null) {
        cancelAnimationFrame(frameId);
        frameId = null;
      }
    }
  };
}

function createGalaxy(glowTexture) {
  const geometry = new THREE.BufferGeometry();
  const positions = [];
  const colors = [];
  // Bone-white field with sparse prism-RGB dispersion accents — the starfield
  // is the design system's only chromatic element.
  const boneWhite = new THREE.Color('#fffdf9');
  const prism = [
    new THREE.Color('#ff2a2a'),
    new THREE.Color('#2a7fff'),
    new THREE.Color('#2aff2a')
  ];

  for (let i = 0; i < 1300; i += 1) {
    const radius = 9 + (i % 59) * 0.34;
    const angle = i * 2.399;
    const arm = Math.sin(i * 0.17) * 1.8;
    positions.push(
      Math.cos(angle) * radius + arm,
      Math.sin(i * 0.41) * 3.2,
      Math.sin(angle) * radius - 18
    );

    // Roughly 1 in 7 stars carries a softened prism tint; the rest stay neutral.
    const mixed = i % 7 === 0
      ? prism[(i / 7) % 3 | 0].clone().lerp(boneWhite, 0.45)
      : boneWhite.clone().multiplyScalar(0.72 + (i % 11) / 39);
    colors.push(mixed.r, mixed.g, mixed.b);
  }

  geometry.setAttribute('position', new THREE.Float32BufferAttribute(positions, 3));
  geometry.setAttribute('color', new THREE.Float32BufferAttribute(colors, 3));

  return new THREE.Points(
    geometry,
    new THREE.PointsMaterial({
      size: 0.13,
      map: glowTexture,
      vertexColors: true,
      transparent: true,
      opacity: 0.86,
      blending: THREE.AdditiveBlending,
      depthWrite: false
    })
  );
}

function createProjectStar(project, name, index, glowTexture, galaxy) {
  const starColor = new THREE.Color(project.color || '#fffdf9');
  const star = new THREE.Mesh(
    new THREE.SphereGeometry(0.18 + index * 0.015, 32, 32),
    new THREE.MeshBasicMaterial({ color: starColor })
  );
  const angle = project.orbit ?? index * 1.2;
  const distance = project.distance ?? 7.2;

  star.position.set(
    Math.cos(angle) * distance,
    project.height ?? 0,
    Math.sin(angle) * distance - 2
  );
  star.userData.project = project;

  // Invisible, generous hit target: the visible sphere is only ~0.2 units wide
  // and keeps moving, which made it hard to click. Raycasting ignores
  // material.visible, so this mesh still receives pointer hits.
  const hitArea = new THREE.Mesh(
    new THREE.SphereGeometry(0.75, 12, 12),
    new THREE.MeshBasicMaterial({ visible: false })
  );
  star.add(hitArea);

  const glow = new THREE.Sprite(
    new THREE.SpriteMaterial({
      map: glowTexture,
      color: starColor,
      transparent: true,
      opacity: 0.5,
      blending: THREE.AdditiveBlending,
      depthWrite: false
    })
  );
  glow.scale.set(1.35, 1.35, 1);
  star.add(glow);

  const label = new THREE.Sprite(
    new THREE.SpriteMaterial({
      map: createLabelTexture(name),
      transparent: true,
      opacity: 0.82,
      depthWrite: false
    })
  );
  label.position.set(0.95, 0.52, 0);
  label.scale.set(2.35, 0.58, 1);
  star.add(label);
  star.userData.label = label;

  galaxy.add(star);
  return star;
}
