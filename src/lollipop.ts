/**
 * Sucette Phytopower en 3D (three.js, chargé seulement si la page en a besoin).
 * Le hero et la fiche tournent tout seuls. Sur la fiche, on peut aussi glisser.
 * Sans WebGL, ou si le chargement échoue, l’image de repli reste affichée.
 */

type ThreeNS = typeof import('three');
type Mesh = import('three').Mesh;

export function webglAvailable(): boolean {
  try {
    const canvas = document.createElement('canvas');
    return Boolean(canvas.getContext('webgl2') ?? canvas.getContext('webgl'));
  } catch {
    return false;
  }
}

export async function mountLollipops(root: ParentNode): Promise<{ dispose: () => void }> {
  const hosts = [...root.querySelectorAll<HTMLElement>('[data-lollipop]')].filter(
    (host) => host.isConnected,
  );
  if (hosts.length === 0 || !webglAvailable()) return { dispose() {} };

  const THREE = await import('three');
  const mounted = hosts.filter((host) => host.isConnected).map((host) => mountOne(THREE, host));

  return {
    dispose() {
      for (const view of mounted) view.dispose();
    },
  };
}

function mountOne(THREE: ThreeNS, host: HTMLElement): { dispose: () => void } {
  const interactive = host.dataset.interactive === 'true';
  const motion = window.matchMedia('(prefers-reduced-motion: reduce)');
  let reduced = motion.matches;
  let disposed = false;
  let dragging = false;
  let lastX = 0;
  let raf = 0;

  const renderer = new THREE.WebGLRenderer({
    antialias: true,
    alpha: true,
    powerPreference: 'high-performance',
  });
  renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, 2));
  renderer.setClearColor(0x000000, 0);
  renderer.outputColorSpace = THREE.SRGBColorSpace;
  renderer.toneMapping = THREE.ACESFilmicToneMapping;
  renderer.toneMappingExposure = 1.08;
  renderer.shadowMap.enabled = true;
  renderer.domElement.setAttribute('aria-hidden', 'true');
  host.append(renderer.domElement);

  const scene = new THREE.Scene();
  scene.background = new THREE.Color('#e8f2ff');
  const env = studioEnvironment(THREE, renderer);
  scene.environment = env;

  const camera = new THREE.PerspectiveCamera(30, 1, 0.1, 30);
  camera.position.set(0.15, 0.05, 6.6);
  camera.lookAt(0, -0.15, 0);

  scene.add(new THREE.HemisphereLight('#f8fbff', '#93c5fd', 0.55));

  const key = new THREE.DirectionalLight('#ffffff', 2.6);
  key.position.set(3.2, 5.2, 3.4);
  key.castShadow = true;
  key.shadow.mapSize.set(1024, 1024);
  key.shadow.camera.near = 0.5;
  key.shadow.camera.far = 16;
  key.shadow.camera.left = -3;
  key.shadow.camera.right = 3;
  key.shadow.camera.top = 3;
  key.shadow.camera.bottom = -3;
  scene.add(key);

  const rim = new THREE.DirectionalLight('#dbeafe', 1.15);
  rim.position.set(-3.4, 1.6, -2.2);
  scene.add(rim);
  const fill = new THREE.DirectionalLight('#ffffff', 0.85);
  fill.position.set(-0.4, 0.2, 5);
  scene.add(fill);

  const lollipop = buildLollipop(THREE);
  scene.add(lollipop);

  const floor = new THREE.Mesh(
    new THREE.CircleGeometry(1.7, 48),
    new THREE.ShadowMaterial({ opacity: 0.14 }),
  );
  floor.rotation.x = -Math.PI / 2;
  floor.position.y = -1.72;
  floor.receiveShadow = true;
  scene.add(floor);

  const textures = collectTextures(lollipop);

  function render(): void {
    if (disposed) return;
    renderer.render(scene, camera);
  }

  function resize(): void {
    const width = host.clientWidth;
    const height = host.clientHeight;
    if (width < 2 || height < 2) return;
    camera.aspect = width / height;
    camera.updateProjectionMatrix();
    renderer.setSize(width, height, false);
    render();
  }

  function loop(): void {
    raf = 0;
    if (disposed || reduced) return;
    if (!dragging) lollipop.rotation.y += 0.006;
    render();
    raf = requestAnimationFrame(loop);
  }

  function startLoop(): void {
    if (!reduced && raf === 0) raf = requestAnimationFrame(loop);
  }

  function onMotion(): void {
    reduced = motion.matches;
    if (reduced) {
      if (raf) cancelAnimationFrame(raf);
      raf = 0;
      render();
    } else {
      startLoop();
    }
  }

  function onPointerDown(event: PointerEvent): void {
    if (!interactive) return;
    dragging = true;
    lastX = event.clientX;
    host.classList.add('is-dragging');
    host.setPointerCapture(event.pointerId);
  }

  function onPointerMove(event: PointerEvent): void {
    if (!dragging) return;
    lollipop.rotation.y += (event.clientX - lastX) * 0.01;
    lastX = event.clientX;
    if (reduced) render();
  }

  function onPointerUp(): void {
    dragging = false;
    host.classList.remove('is-dragging');
  }

  function onKey(event: KeyboardEvent): void {
    if (!interactive) return;
    if (event.key !== 'ArrowLeft' && event.key !== 'ArrowRight') return;
    event.preventDefault();
    lollipop.rotation.y += event.key === 'ArrowLeft' ? -0.18 : 0.18;
    render();
  }

  const observer = new ResizeObserver(() => resize());
  observer.observe(host);
  motion.addEventListener('change', onMotion);
  host.addEventListener('pointerdown', onPointerDown);
  host.addEventListener('pointermove', onPointerMove);
  host.addEventListener('pointerup', onPointerUp);
  host.addEventListener('pointercancel', onPointerUp);
  host.addEventListener('keydown', onKey);

  resize();
  host.classList.add('is-ready');
  startLoop();

  return {
    dispose() {
      if (disposed) return;
      disposed = true;
      if (raf) cancelAnimationFrame(raf);
      observer.disconnect();
      motion.removeEventListener('change', onMotion);
      host.removeEventListener('pointerdown', onPointerDown);
      host.removeEventListener('pointermove', onPointerMove);
      host.removeEventListener('pointerup', onPointerUp);
      host.removeEventListener('pointercancel', onPointerUp);
      host.removeEventListener('keydown', onKey);
      host.classList.remove('is-ready', 'is-dragging');
      for (const texture of textures) texture.dispose();
      env.dispose();
      lollipop.traverse((node) => {
        const mesh = node as Mesh;
        if (!mesh.isMesh) return;
        mesh.geometry.dispose();
        const material = mesh.material;
        if (Array.isArray(material)) {
          for (const item of material) item.dispose();
        } else {
          material.dispose();
        }
      });
      floor.geometry.dispose();
      floor.material.dispose();
      renderer.dispose();
      renderer.forceContextLoss();
      renderer.domElement.remove();
    },
  };
}

function buildLollipop(THREE: ThreeNS): import('three').Group {
  const group = new THREE.Group();

  const swirl = new THREE.CanvasTexture(swirlCanvas());
  swirl.colorSpace = THREE.SRGBColorSpace;
  const paper = new THREE.CanvasTexture(paperCanvas());
  paper.colorSpace = THREE.SRGBColorSpace;
  paper.wrapS = THREE.RepeatWrapping;
  paper.wrapT = THREE.RepeatWrapping;
  paper.repeat.set(1, 3);

  const shell = new THREE.Mesh(
    new THREE.SphereGeometry(0.86, 96, 96),
    new THREE.MeshPhysicalMaterial({
      map: swirl,
      color: '#3b82f6',
      metalness: 0,
      roughness: 0.07,
      transmission: 0.55,
      thickness: 1.35,
      ior: 1.46,
      clearcoat: 1,
      clearcoatRoughness: 0.04,
      attenuationColor: '#1e3a8a',
      attenuationDistance: 0.85,
      envMapIntensity: 1.15,
      transparent: true,
    }),
  );
  shell.scale.z = 0.86;
  shell.castShadow = true;

  const core = new THREE.Mesh(
    new THREE.SphereGeometry(0.7, 64, 64),
    new THREE.MeshPhysicalMaterial({
      map: swirl,
      color: '#1d4ed8',
      roughness: 0.22,
      metalness: 0,
      clearcoat: 0.2,
      clearcoatRoughness: 0.3,
      emissive: '#1e40af',
      emissiveIntensity: 0.18,
    }),
  );
  core.scale.z = 0.8;
  core.rotation.z = 0.4;

  const stickMaterial = new THREE.MeshPhysicalMaterial({
    map: paper,
    color: '#fffaf4',
    roughness: 0.72,
    metalness: 0,
    clearcoat: 0.12,
    clearcoatRoughness: 0.55,
  });
  const stick = new THREE.Mesh(new THREE.CylinderGeometry(0.075, 0.082, 1.7, 32), stickMaterial);
  stick.position.y = -1.28;
  stick.scale.set(1.25, 1, 0.72);
  stick.castShadow = true;

  const collar = new THREE.Mesh(new THREE.SphereGeometry(0.16, 24, 16), stickMaterial);
  collar.scale.set(1.1, 0.55, 0.7);
  collar.position.y = -0.58;
  collar.castShadow = true;

  group.add(stick, collar, core, shell);
  group.position.y = 0.42;
  group.rotation.y = 0.35;
  return group;
}

function studioEnvironment(THREE: ThreeNS, renderer: import('three').WebGLRenderer) {
  const room = new THREE.Scene();
  const addCard = (color: string, x: number, y: number, z: number, w: number, h: number) => {
    const card = new THREE.Mesh(
      new THREE.PlaneGeometry(w, h),
      new THREE.MeshBasicMaterial({ color, side: THREE.DoubleSide }),
    );
    card.position.set(x, y, z);
    card.lookAt(0, 0, 0);
    room.add(card);
  };
  addCard('#f8fbff', 2.2, 3.2, 2.2, 1.4, 1.1);
  addCard('#ffffff', -2.4, 1.6, 2.6, 0.7, 1.6);
  addCard('#bfdbfe', 0, -1.2, 3, 3.2, 1.2);
  addCard('#1e3a8a', 0, 0.2, -3.5, 4, 3);
  const pmrem = new THREE.PMREMGenerator(renderer);
  const target = pmrem.fromScene(room, 0.04);
  pmrem.dispose();
  room.traverse((node) => {
    const mesh = node as import('three').Mesh;
    if (!mesh.isMesh) return;
    mesh.geometry.dispose();
    (mesh.material as import('three').Material).dispose();
  });
  return target.texture;
}

function collectTextures(root: import('three').Object3D): import('three').Texture[] {
  const found: import('three').Texture[] = [];
  root.traverse((node) => {
    const mesh = node as import('three').Mesh;
    if (!mesh.isMesh) return;
    const material = mesh.material;
    const list = Array.isArray(material) ? material : [material];
    for (const item of list) {
      const mapped = item as import('three').MeshPhysicalMaterial;
      if (mapped.map) found.push(mapped.map);
    }
  });
  return found;
}

function swirlCanvas(): HTMLCanvasElement {
  const size = 1024;
  const canvas = document.createElement('canvas');
  canvas.width = size;
  canvas.height = size;
  const ctx = canvas.getContext('2d');
  if (!ctx) return canvas;
  const gradient = ctx.createRadialGradient(
    size * 0.42,
    size * 0.38,
    30,
    size / 2,
    size / 2,
    size * 0.55,
  );
  gradient.addColorStop(0, '#dbeafe');
  gradient.addColorStop(0.35, '#3b82f6');
  gradient.addColorStop(1, '#1e3a8a');
  ctx.fillStyle = gradient;
  ctx.fillRect(0, 0, size, size);
  ctx.lineCap = 'round';
  const drawSpiral = (turns: number, width: number, color: string, offset: number) => {
    ctx.strokeStyle = color;
    ctx.lineWidth = width;
    ctx.beginPath();
    for (let step = 0; step <= 700; step += 1) {
      const angle = offset + (step / 700) * Math.PI * 2 * turns;
      const radius = 18 + (step / 700) * size * 0.42;
      const x = size / 2 + Math.cos(angle) * radius;
      const y = size / 2 + Math.sin(angle) * radius * 0.82;
      if (step === 0) ctx.moveTo(x, y);
      else ctx.lineTo(x, y);
    }
    ctx.stroke();
  };
  drawSpiral(2.6, 46, 'rgba(255,255,255,0.92)', 0.2);
  drawSpiral(2.1, 22, 'rgba(191,219,254,0.95)', 1.7);
  drawSpiral(3.4, 14, 'rgba(30,64,175,0.55)', 3.1);
  return canvas;
}

function paperCanvas(): HTMLCanvasElement {
  const canvas = document.createElement('canvas');
  canvas.width = 256;
  canvas.height = 256;
  const ctx = canvas.getContext('2d');
  if (!ctx) return canvas;
  ctx.fillStyle = '#f6f3ec';
  ctx.fillRect(0, 0, 256, 256);
  for (let i = 0; i < 900; i += 1) {
    const shade = 150 + Math.floor(Math.random() * 70);
    ctx.fillStyle = `rgba(${shade},${shade - 8},${shade - 18},0.18)`;
    ctx.fillRect(Math.random() * 256, Math.random() * 256, 1, 3 + Math.random() * 14);
  }
  ctx.strokeStyle = 'rgba(190,176,156,0.35)';
  ctx.lineWidth = 2;
  ctx.beginPath();
  ctx.moveTo(128, 0);
  ctx.lineTo(128, 256);
  ctx.stroke();
  return canvas;
}
