window.initIphone3D = function (stage) {
  if (!stage) {
    throw new Error('O elemento #phone-stage não foi encontrado.');
  }
  if (typeof THREE === 'undefined') {
    throw new Error('Three.js não foi carregado. Verifique a conexão e o script CDN.');
  }

  const renderer = new THREE.WebGLRenderer({ antialias: true, alpha: true });
  renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, 2));
  renderer.outputEncoding = THREE.sRGBEncoding;
  stage.appendChild(renderer.domElement);

  const scene = new THREE.Scene();
  const camera = new THREE.PerspectiveCamera(35, 1, 0.1, 200);

  scene.add(new THREE.HemisphereLight(0xffffff, 0xb8b8c4, 0.85));
  const key = new THREE.DirectionalLight(0xffffff, 0.9);
  key.position.set(8, 12, 16);
  scene.add(key);
  const rim = new THREE.DirectionalLight(0xdfe6ff, 0.6);
  rim.position.set(-12, 4, -10);
  scene.add(rim);
  const back = new THREE.DirectionalLight(0xffffff, 0.7);
  back.position.set(6, -4, -14);
  scene.add(back);

  const white = new THREE.MeshStandardMaterial({ color: 0xf1f1ee, metalness: 0.35, roughness: 0.38 });
  const glass = new THREE.MeshStandardMaterial({ color: 0xe9e9ea, metalness: 0.1, roughness: 0.2 });
  const ring = new THREE.MeshStandardMaterial({ color: 0xcfd0d4, metalness: 0.85, roughness: 0.25 });
  const lens = new THREE.MeshStandardMaterial({ color: 0x07080c, metalness: 0.9, roughness: 0.08 });
  const flash = new THREE.MeshStandardMaterial({ color: 0xfff4d6, metalness: 0.2, roughness: 0.4 });

  function roundedRect(w, h, r) {
    const shape = new THREE.Shape();
    const x = -w / 2;
    const y = -h / 2;
    shape.moveTo(x + r, y);
    shape.lineTo(x + w - r, y);
    shape.absarc(x + w - r, y + r, r, -Math.PI / 2, 0);
    shape.lineTo(x + w, y + h - r);
    shape.absarc(x + w - r, y + h - r, r, 0, Math.PI / 2);
    shape.lineTo(x + r, y + h);
    shape.absarc(x + r, y + h - r, r, Math.PI / 2, Math.PI);
    shape.lineTo(x, y + r);
    shape.absarc(x + r, y + r, r, Math.PI, Math.PI * 1.5);
    return shape;
  }

  const phone = new THREE.Group();
  scene.add(phone);

  const BEV = 0.14;
  const DEPTH = 0.5;
  const T = DEPTH + BEV * 2;
  const bodyGeo = new THREE.ExtrudeGeometry(roundedRect(6.88, 14.48, 0.95), {
    depth: DEPTH,
    bevelEnabled: true,
    bevelThickness: BEV,
    bevelSize: BEV,
    bevelSegments: 8,
    curveSegments: 32
  });
  bodyGeo.translate(0, 0, -DEPTH / 2);
  phone.add(new THREE.Mesh(bodyGeo, white));

  function button(x, y, h) {
    const mesh = new THREE.Mesh(new THREE.BoxGeometry(0.12, h, 0.3), white);
    mesh.position.set(x, y, 0);
    phone.add(mesh);
  }
  button(-3.6, 4.3, 0.7);
  button(-3.6, 2.9, 1.2);
  button(-3.6, 1.2, 1.2);
  button(3.6, 3.2, 1.9);

  const bump = new THREE.Group();
  bump.rotation.y = Math.PI;
  bump.position.z = -T / 2;
  phone.add(bump);

  const plate = new THREE.Mesh(new THREE.ExtrudeGeometry(roundedRect(3.1, 3.1, 0.8), {
    depth: 0.06,
    bevelEnabled: true,
    bevelThickness: 0.05,
    bevelSize: 0.05,
    bevelSegments: 4,
    curveSegments: 24
  }), glass);
  plate.position.set(-1.68, 5.48, 0);
  bump.add(plate);

  function addLens(x, y) {
    const group = new THREE.Group();
    const outerRing = new THREE.Mesh(new THREE.CylinderGeometry(0.52, 0.52, 0.16, 48), ring);
    const lensGlass = new THREE.Mesh(new THREE.CylinderGeometry(0.38, 0.38, 0.2, 48), lens);
    const reflection = new THREE.Mesh(
      new THREE.CylinderGeometry(0.12, 0.12, 0.22, 32),
      new THREE.MeshStandardMaterial({ color: 0x1b2340, metalness: 1, roughness: 0.05 })
    );
    [outerRing, lensGlass, reflection].forEach(mesh => {
      mesh.rotation.x = Math.PI / 2;
      group.add(mesh);
    });
    outerRing.position.z = 0.1;
    lensGlass.position.z = 0.12;
    reflection.position.z = 0.13;
    group.position.set(-1.68 + x, 5.48 + y, 0.1);
    bump.add(group);
  }
  addLens(-0.68, 0.62);
  addLens(-0.68, -0.62);
  addLens(0.68, 0);
  const cameraFlash = new THREE.Mesh(new THREE.CylinderGeometry(0.17, 0.17, 0.08, 32), flash);
  cameraFlash.rotation.x = Math.PI / 2;
  cameraFlash.position.set(-1.68 + 0.68, 5.48 + 1.05, 0.12);
  bump.add(cameraFlash);

  const SW = 6.76;
  const SH = 14.36;
  const CW = 1014;
  const CH = Math.round(CW * SH / SW);
  const canvas = document.createElement('canvas');
  canvas.width = CW;
  canvas.height = CH;
  const ctx = canvas.getContext('2d');

  function roundedCanvasRect(x, y, w, h, r) {
    ctx.beginPath();
    ctx.moveTo(x + r, y);
    ctx.arcTo(x + w, y, x + w, y + h, r);
    ctx.arcTo(x + w, y + h, x, y + h, r);
    ctx.arcTo(x, y + h, x, y, r);
    ctx.arcTo(x, y, x + w, y, r);
    ctx.closePath();
  }

  const FONT = '-apple-system, "SF Pro Display", "Helvetica Neue", Arial, sans-serif';

  function drawScreen() {
    const now = new Date();
    const time = now.toLocaleTimeString('pt-BR', { hour: '2-digit', minute: '2-digit' });
    const date = now.toLocaleDateString('pt-BR', { weekday: 'long', day: 'numeric', month: 'long' });
    const border = 21;
    const x0 = border;
    const x1 = CW - border;
    const y1 = CH - border;
    const centerX = CW / 2;

    ctx.clearRect(0, 0, CW, CH);
    ctx.fillStyle = '#000';
    roundedCanvasRect(0, 0, CW, CH, 135);
    ctx.fill();

    ctx.save();
    roundedCanvasRect(x0, border, x1 - x0, y1 - border, 114);
    ctx.clip();

    const background = ctx.createLinearGradient(0, 0, CW * 0.4, CH);
    background.addColorStop(0, '#2b2a7a');
    background.addColorStop(0.5, '#6a4be0');
    background.addColorStop(1, '#ff8ab8');
    ctx.fillStyle = background;
    ctx.fillRect(0, 0, CW, CH);

    let glow = ctx.createRadialGradient(CW * 0.85, CH * 0.28, 0, CW * 0.85, CH * 0.28, 600);
    glow.addColorStop(0, 'rgba(120,220,255,.55)');
    glow.addColorStop(1, 'rgba(120,220,255,0)');
    ctx.fillStyle = glow;
    ctx.fillRect(0, 0, CW, CH);
    glow = ctx.createRadialGradient(CW * 0.1, CH * 0.78, 0, CW * 0.1, CH * 0.78, 700);
    glow.addColorStop(0, 'rgba(255,190,120,.6)');
    glow.addColorStop(1, 'rgba(255,190,120,0)');
    ctx.fillStyle = glow;
    ctx.fillRect(0, 0, CW, CH);

    ctx.fillStyle = '#fff';
    for (let i = 0; i < 4; i++) {
      const height = 10 + i * 6;
      roundedCanvasRect(770 + i * 14, 84 - height, 9, height, 3);
      ctx.fill();
    }
    ctx.globalAlpha = 0.55;
    ctx.strokeStyle = '#fff';
    ctx.lineWidth = 3;
    roundedCanvasRect(860, 56, 62, 30, 9);
    ctx.stroke();
    ctx.globalAlpha = 1;
    roundedCanvasRect(865, 61, 44, 20, 5);
    ctx.fill();
    ctx.globalAlpha = 0.55;
    roundedCanvasRect(926, 64, 5, 14, 2);
    ctx.fill();
    ctx.globalAlpha = 1;

    ctx.fillStyle = '#000';
    roundedCanvasRect(centerX - 150, 44, 300, 88, 44);
    ctx.fill();

    ctx.strokeStyle = 'rgba(255,255,255,.9)';
    ctx.lineWidth = 7;
    ctx.lineCap = 'round';
    ctx.beginPath();
    ctx.arc(centerX, 212, 15, Math.PI, 0);
    ctx.lineTo(centerX + 15, 224);
    ctx.moveTo(centerX - 15, 212);
    ctx.lineTo(centerX - 15, 224);
    ctx.stroke();
    ctx.fillStyle = 'rgba(255,255,255,.92)';
    roundedCanvasRect(centerX - 26, 222, 52, 40, 9);
    ctx.fill();

    ctx.textAlign = 'center';
    ctx.textBaseline = 'alphabetic';
    ctx.fillStyle = 'rgba(255,255,255,.88)';
    ctx.font = '600 44px ' + FONT;
    ctx.fillText(date, centerX, 340);
    ctx.fillStyle = 'rgba(255,255,255,.96)';
    ctx.font = '700 270px ' + FONT;
    ctx.fillText(time, centerX, 585);

    const buttonY = y1 - 205;
    [[x0 + 125, 'flashlight'], [x1 - 125, 'camera']].forEach(([x, type]) => {
      ctx.fillStyle = 'rgba(20,20,40,.38)';
      ctx.beginPath();
      ctx.arc(x, buttonY, 62, 0, Math.PI * 2);
      ctx.fill();
      ctx.fillStyle = '#fff';
      if (type === 'flashlight') {
        roundedCanvasRect(x - 14, buttonY - 32, 28, 16, 4);
        ctx.fill();
        ctx.beginPath();
        ctx.moveTo(x - 14, buttonY - 14);
        ctx.lineTo(x + 14, buttonY - 14);
        ctx.lineTo(x + 10, buttonY + 6);
        ctx.lineTo(x - 10, buttonY + 6);
        ctx.closePath();
        ctx.fill();
        roundedCanvasRect(x - 10, buttonY + 8, 20, 24, 5);
        ctx.fill();
      } else {
        roundedCanvasRect(x - 32, buttonY - 22, 64, 46, 10);
        ctx.fill();
        ctx.fillStyle = 'rgba(30,30,60,.9)';
        ctx.beginPath();
        ctx.arc(x, buttonY + 1, 14, 0, Math.PI * 2);
        ctx.fill();
      }
    });

    ctx.fillStyle = 'rgba(255,255,255,.92)';
    roundedCanvasRect(centerX - 170, y1 - 34, 340, 12, 6);
    ctx.fill();
    ctx.restore();

    texture.needsUpdate = true;
  }

  const texture = new THREE.CanvasTexture(canvas);
  texture.encoding = THREE.sRGBEncoding;
  texture.anisotropy = renderer.capabilities.getMaxAnisotropy();
  texture.minFilter = THREE.LinearFilter;
  texture.generateMipmaps = false;

  const screen = new THREE.Mesh(
    new THREE.PlaneGeometry(SW, SH),
    new THREE.MeshBasicMaterial({ map: texture, transparent: true, toneMapped: false })
  );
  screen.position.z = T / 2 + 0.004;
  phone.add(screen);

  let lastMinute = '';
  function tickClock() {
    const currentTime = new Date().toLocaleTimeString('pt-BR', { hour: '2-digit', minute: '2-digit' });
    if (currentTime !== lastMinute) {
      lastMinute = currentTime;
      drawScreen();
    }
  }
  tickClock();
  const clockInterval = window.setInterval(tickClock, 1000);
  if (document.fonts && document.fonts.ready) {
    document.fonts.ready.then(() => {
      lastMinute = '';
      tickClock();
    });
  }

  const defaultRotation = { y: 0.45, x: -0.12 };
  let targetY = defaultRotation.y;
  let targetX = defaultRotation.x;
  let rotationY = targetY;
  let rotationX = targetX;
  let hoverX = 0;
  let hoverY = 0;
  let zoom = 1;
  let targetZoom = 1;
  let dragging = false;
  let lastX = 0;
  let lastY = 0;

  stage.classList.add('phone-stage');
  stage.addEventListener('pointerdown', event => {
    dragging = true;
    lastX = event.clientX;
    lastY = event.clientY;
    stage.classList.add('dragging');
    stage.setPointerCapture(event.pointerId);
  });
  stage.addEventListener('pointermove', event => {
    const bounds = stage.getBoundingClientRect();
    hoverX = ((event.clientX - bounds.left) / bounds.width - 0.5) * 2;
    hoverY = ((event.clientY - bounds.top) / bounds.height - 0.5) * 2;
    if (!dragging) return;
    targetY += (event.clientX - lastX) * 0.01;
    targetX = Math.max(-1.2, Math.min(1.2, targetX + (event.clientY - lastY) * 0.008));
    lastX = event.clientX;
    lastY = event.clientY;
  });
  const stopDragging = () => {
    dragging = false;
    stage.classList.remove('dragging');
  };
  stage.addEventListener('pointerup', stopDragging);
  stage.addEventListener('pointercancel', stopDragging);
  stage.addEventListener('pointerleave', () => {
    hoverX = 0;
    hoverY = 0;
  });
  stage.addEventListener('dblclick', () => {
    targetY = Math.round((targetY - defaultRotation.y) / (Math.PI * 2)) * Math.PI * 2 + defaultRotation.y;
    targetX = defaultRotation.x;
    targetZoom = 1;
  });


  function resize() {
    const width = stage.clientWidth || 1;
    const height = stage.clientHeight || 1;
    renderer.setSize(width, height);
    camera.aspect = width / height;
    camera.updateProjectionMatrix();
  }
  window.addEventListener('resize', resize);
  resize();

  const reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  const startTime = performance.now();
  function loop(now) {
    const elapsed = (now - startTime) / 1000;
    zoom += (targetZoom - zoom) * 0.1;
    rotationY += (targetY - rotationY) * 0.09;
    rotationX += (targetX - rotationX) * 0.09;

    const hoverStrength = dragging ? 0 : 1;
    phone.rotation.y = rotationY + hoverX * 0.22 * hoverStrength;
    phone.rotation.x = rotationX + hoverY * 0.12 * hoverStrength;
    phone.position.y = reduceMotion ? 0 : Math.sin(elapsed * 1.2) * 0.12;

    const tangent = Math.tan(THREE.MathUtils.degToRad(camera.fov / 2));
    const distance = Math.max(8.6 / tangent, 5 / (tangent * camera.aspect)) * zoom;
    camera.position.set(0, 0, distance);
    camera.lookAt(0, 0, 0);

    renderer.render(scene, camera);
    requestAnimationFrame(loop);
  }
  requestAnimationFrame(loop);
};
