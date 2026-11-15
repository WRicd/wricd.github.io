const overviewCamera = { x: 0, y: 0, z: 14 };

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
  context.font = '400 30px Inter, Segoe UI, sans-serif';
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
  onProjectClick,
  onProjectHover,
  onProjectLeave
}) {
  if (!window.THREE || !container) {
    document.body.classList.add('three-unavailable');
    return null;
  }

  const scene = new THREE.Scene();
  const camera = new THREE.PerspectiveCamera(60, window.innerWidth / window.innerHeight, 0.1, 1000);
  const renderer = new THREE.WebGLRenderer({ antialias: true, alpha: true });
  const raycaster = new THREE.Raycaster();
  const pointer = new THREE.Vector2();
  const galaxy = new THREE.Group();
  const clock = new THREE.Clock();
  const projectStars = [];
  const glowTexture = createGlowTexture();
  const cameraTarget = new THREE.Vector3(overviewCamera.x, overviewCamera.y, overviewCamera.z);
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
  });

  camera.position.set(overviewCamera.x, overviewCamera.y, overviewCamera.z);
  renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));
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
    projectStars.push(createProjectStar(project, index, glowTexture, galaxy));
  });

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
    camera.aspect = window.innerWidth / window.innerHeight;
    camera.updateProjectionMatrix();
    renderer.setSize(window.innerWidth, window.innerHeight);
  };

  renderer.domElement.addEventListener('pointermove', handlePointerMove);
  renderer.domElement.addEventListener('pointerleave', handlePointerLeave);
  renderer.domElement.addEventListener('click', handleClick);
  window.addEventListener('resize', handleResize);

  function focusProject(project) {
    const star = projectStars.find((item) => item.userData.project.id === project.id);
    if (!star) return;
    cameraTarget.set(star.position.x * 0.42, star.position.y * 0.38, 9.6);
  }

  function resetCamera() {
    cameraTarget.set(overviewCamera.x, overviewCamera.y, overviewCamera.z);
  }

  let paused = false;
  let animElapsed = 0;
  let lastTick = 0;

  function animate() {
    // Clock-driven motion accumulates only while playing (and outside
    // reduced-motion); interaction-driven camera easing stays responsive.
    const now = clock.getElapsedTime();
    if (!paused && !reduceMotion) {
      animElapsed += now - lastTick;
    }
    lastTick = now;

    parallaxCurrent.lerp(parallaxTarget, 0.05);
    camera.position.x = lerp(camera.position.x, cameraTarget.x + parallaxCurrent.x, 0.045);
    camera.position.y = lerp(camera.position.y, cameraTarget.y + parallaxCurrent.y, 0.045);
    camera.position.z = lerp(camera.position.z, cameraTarget.z, 0.045);
    camera.lookAt(0, 0, -2);

    galaxy.rotation.y = animElapsed * 0.032;
    backgroundStars.rotation.z = animElapsed * 0.017;
    coreRing.rotation.z = animElapsed * 0.08;

    if (!paused && !reduceMotion) {
      projectStars.forEach((star, index) => {
        const scale = 1 + Math.sin(animElapsed * 2.1 + index) * 0.09;
        star.scale.setScalar(scale);
      });
    }

    renderer.render(scene, camera);
    requestAnimationFrame(animate);
  }

  animate();

  return {
    focusProject,
    resetCamera,
    setPaused(value) {
      paused = Boolean(value);
    },
    isPaused: () => paused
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

function createProjectStar(project, index, glowTexture, galaxy) {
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
      map: createLabelTexture(project.id.replaceAll('-', ' ').toUpperCase()),
      transparent: true,
      opacity: 0.82,
      depthWrite: false
    })
  );
  label.position.set(0.95, 0.52, 0);
  label.scale.set(2.35, 0.58, 1);
  star.add(label);

  galaxy.add(star);
  return star;
}
