import * as THREE from 'three';
import { OrbitControls } from 'three/addons/controls/OrbitControls.js';
import { createSubjectMaterial, resolveColors } from './shading.js';

const TARGET = new THREE.Vector3(0, 1.05, 0);
const DEFAULT_CAMERA_POS = new THREE.Vector3(3.6, 2.75, 4.35);
const LIGHT_GIZMO_DISTANCE = 5.5;

function createShapeSpec(type) {
  switch (type) {
    case 'cube':
      return {
        geometry: new THREE.BoxGeometry(1.85, 1.85, 1.85),
        y: 0.925,
        rotY: 0,
      };
    case 'cylinder':
      return {
        geometry: new THREE.CylinderGeometry(0.95, 0.95, 2.1, 48),
        y: 1.05,
        rotY: 0,
      };
    case 'cone':
      return {
        geometry: new THREE.ConeGeometry(1.1, 2.2, 48),
        y: 1.1,
        rotY: 0,
      };
    case 'pyramid': {
      // 4 radial segments rotated 45 deg produces a square-base pyramid aligned with X/Z axes.
      // Convert to non-indexed and recompute normals so each planar face gets crisp flat normals.
      const geometry = new THREE.ConeGeometry(1.35, 2.05, 4).toNonIndexed();
      geometry.computeVertexNormals();
      return {
        geometry,
        y: 1.025,
        rotY: Math.PI / 4,
      };
    }
    case 'sphere':
    default:
      return {
        geometry: new THREE.SphereGeometry(1.15, 48, 36),
        y: 1.15,
        rotY: 0,
      };
  }
}

export function createSceneController(container, stateStore) {
  const scene = new THREE.Scene();

  const initialBg = new THREE.Color(stateStore.value.bgColor);
  scene.background = initialBg;
  scene.fog = new THREE.Fog(initialBg, 9, 22);

  const camera = new THREE.PerspectiveCamera(
    42,
    container.clientWidth / container.clientHeight,
    0.1,
    100
  );
  camera.position.copy(DEFAULT_CAMERA_POS);

  const renderer = new THREE.WebGLRenderer({
    antialias: true,
    powerPreference: 'high-performance',
  });
  renderer.setPixelRatio(Math.min(window.devicePixelRatio, 1.5));
  renderer.setSize(container.clientWidth, container.clientHeight);
  renderer.shadowMap.enabled = true;
  renderer.shadowMap.type = THREE.PCFSoftShadowMap;
  renderer.outputColorSpace = THREE.SRGBColorSpace;
  renderer.toneMapping = THREE.NeutralToneMapping;
  renderer.toneMappingExposure = 1.0;
  container.appendChild(renderer.domElement);

  const controls = new OrbitControls(camera, renderer.domElement);
  controls.target.copy(TARGET);
  controls.enableDamping = true;
  controls.dampingFactor = 0.08;
  controls.minDistance = 2.4;
  controls.maxDistance = 16;
  controls.maxPolarAngle = Math.PI * 0.88;
  controls.update();

  // Lights (scale directional intensity by PI to match physical diffuse normalization in Three.js r155+)
  const mainLight = new THREE.DirectionalLight(0xffffff, stateStore.value.lightIntensity * Math.PI);
  mainLight.castShadow = true;
  mainLight.shadow.mapSize.width = 1024;
  mainLight.shadow.mapSize.height = 1024;
  mainLight.shadow.camera.near = 0.5;
  mainLight.shadow.camera.far = 24;
  const d = 4.2;
  mainLight.shadow.camera.left = -d;
  mainLight.shadow.camera.right = d;
  mainLight.shadow.camera.top = d;
  mainLight.shadow.camera.bottom = -d;
  mainLight.shadow.bias = -0.0004;
  mainLight.shadow.normalBias = 0.02;
  mainLight.target.position.copy(TARGET);
  scene.add(mainLight);
  scene.add(mainLight.target);

  const ambientLight = new THREE.AmbientLight(0xffffff, stateStore.value.ambientIntensity);
  scene.add(ambientLight);

  // Light Gizmo (bulb + guide ray to target)
  const gizmoGroup = new THREE.Group();
  const bulbMat = new THREE.MeshBasicMaterial({ color: 0xfff5d6 });
  const bulbMesh = new THREE.Mesh(new THREE.SphereGeometry(0.14, 24, 16), bulbMat);
  gizmoGroup.add(bulbMesh);

  const ringMat = new THREE.MeshBasicMaterial({
    color: 0xffffff,
    transparent: true,
    opacity: 0.4,
    side: THREE.DoubleSide,
  });
  const ringMesh = new THREE.Mesh(new THREE.RingGeometry(0.19, 0.23, 32), ringMat);
  gizmoGroup.add(ringMesh);

  const rayGeometry = new THREE.BufferGeometry().setFromPoints([
    new THREE.Vector3(),
    TARGET.clone(),
  ]);
  const rayMaterial = new THREE.LineDashedMaterial({
    color: 0xffffff,
    transparent: true,
    opacity: 0.35,
    dashSize: 0.16,
    gapSize: 0.12,
  });
  const rayLine = new THREE.Line(rayGeometry, rayMaterial);
  scene.add(gizmoGroup);
  scene.add(rayLine);

  // Low-res offscreen render target + fullscreen blit for crisp, non-antialiased Pixel Art mode
  const pixelTarget = new THREE.WebGLRenderTarget(1, 1, {
    minFilter: THREE.NearestFilter,
    magFilter: THREE.NearestFilter,
    type: THREE.HalfFloatType,
    generateMipmaps: false,
  });
  const blitScene = new THREE.Scene();
  const blitCamera = new THREE.OrthographicCamera(-1, 1, 1, -1, 0, 1);
  const blitMat = new THREE.MeshBasicMaterial({
    map: pixelTarget.texture,
    depthTest: false,
    depthWrite: false,
  });
  blitScene.add(new THREE.Mesh(new THREE.PlaneGeometry(2, 2), blitMat));

  function updatePixelTargetSize() {
    const w = Math.max(1, container.clientWidth);
    const h = Math.max(1, container.clientHeight);
    const px = Math.max(2, stateStore.value.pixelSize);
    const rw = Math.max(1, Math.floor(w / px));
    const rh = Math.max(1, Math.floor(h / px));
    if (pixelTarget.width !== rw || pixelTarget.height !== rh) {
      pixelTarget.setSize(rw, rh);
    }
  }

  // Ground Plane
  const groundMat = new THREE.MeshStandardMaterial({
    color: new THREE.Color(stateStore.value.bgColor).offsetHSL(0, 0, 0.08),
    roughness: 0.95,
    metalness: 0.0,
  });
  const groundMesh = new THREE.Mesh(new THREE.CircleGeometry(15, 64), groundMat);
  groundMesh.rotation.x = -Math.PI / 2;
  groundMesh.position.y = 0;
  groundMesh.receiveShadow = true;
  scene.add(groundMesh);

  // Subject Mesh
  let currentShapeType = null;
  let subjectMesh = null;

  function buildSubject(state) {
    if (subjectMesh) {
      scene.remove(subjectMesh);
      subjectMesh.geometry.dispose();
      subjectMesh.material.dispose();
    }

    const spec = createShapeSpec(state.shape);
    const material = createSubjectMaterial(state);
    subjectMesh = new THREE.Mesh(spec.geometry, material);
    subjectMesh.position.set(0, spec.y, 0);
    subjectMesh.rotation.y = spec.rotY;
    subjectMesh.castShadow = true;
    // Convex single primitives do not self-shadow; disabling prevents terminator artifacts & saves GPU work
    subjectMesh.receiveShadow = false;
    scene.add(subjectMesh);
    currentShapeType = state.shape;
  }

  function updateSubjectMaterial(state) {
    if (!subjectMesh) return;
    const oldMat = subjectMesh.material;
    subjectMesh.material = createSubjectMaterial(state);
    oldMat.dispose();
  }

  function updateLightPosition(state) {
    const az = THREE.MathUtils.degToRad(state.lightAzimuth);
    const el = THREE.MathUtils.degToRad(state.lightElevation);
    const dist = LIGHT_GIZMO_DISTANCE;

    const cosEl = Math.cos(el);
    const x = TARGET.x + dist * cosEl * Math.sin(az);
    const y = TARGET.y + dist * Math.sin(el);
    const z = TARGET.z + dist * cosEl * Math.cos(az);

    mainLight.position.set(x, y, z);
    gizmoGroup.position.set(x, y, z);

    const posAttr = rayGeometry.getAttribute('position');
    posAttr.setXYZ(0, x, y, z);
    posAttr.setXYZ(1, TARGET.x, TARGET.y, TARGET.z);
    posAttr.needsUpdate = true;
    rayLine.computeLineDistances();
  }

  function syncScene(state, patch = null) {
    // Shape change
    if (!subjectMesh || !patch || 'shape' in patch) {
      if (state.shape !== currentShapeType) {
        buildSubject(state);
      }
    }

    // Material / shading / color change
    if (
      !patch ||
      'smoothShading' in patch ||
      'colorSteps' in patch ||
      'colorMode' in patch ||
      'objectColor' in patch
    ) {
      updateSubjectMaterial(state);
    }

    // Light colors & intensities
    const colors = resolveColors(state);
    mainLight.color.set(colors.light);
    mainLight.intensity = state.lightIntensity * Math.PI;
    ambientLight.color.set(colors.ambient);
    ambientLight.intensity = state.ambientIntensity;
    bulbMat.color.set(colors.light);

    // Light position
    updateLightPosition(state);

    // Background & ground harmony
    const bg = new THREE.Color(state.bgColor);
    scene.background.copy(bg);
    scene.fog.color.copy(bg);
    const groundColor = bg.clone();
    const hsl = {};
    groundColor.getHSL(hsl);
    // Keep ground subtly contrasted from background so cast shadow is clearly visible
    groundColor.setHSL(hsl.h, hsl.s, hsl.l < 0.5 ? Math.min(1, hsl.l + 0.09) : Math.max(0, hsl.l - 0.08));
    groundMat.color.copy(groundColor);

    // Visibility toggles & pixel art target size
    groundMesh.visible = state.showGround;
    gizmoGroup.visible = state.showLightGizmo;
    rayLine.visible = state.showLightGizmo;
    if (state.pixelArt) {
      updatePixelTargetSize();
    }
    needsRender = true;
  }

  let needsRender = true;
  controls.addEventListener('change', () => {
    needsRender = true;
  });

  // Initial sync
  syncScene(stateStore.value);
  stateStore.subscribe((state, patch) => syncScene(state, patch));

  // Pointer drag to move light directly on canvas
  let isDraggingLight = false;
  let lastPointerX = 0;
  let lastPointerY = 0;
  const dom = renderer.domElement;

  function onPointerDown(e) {
    const shouldMoveLight =
      stateStore.value.interactionMode === 'light' || e.shiftKey;
    if (!shouldMoveLight || e.button !== 0) return;

    isDraggingLight = true;
    lastPointerX = e.clientX;
    lastPointerY = e.clientY;
    controls.enabled = false;
    dom.setPointerCapture(e.pointerId);
  }

  function onPointerMove(e) {
    if (!isDraggingLight) return;

    const dx = e.clientX - lastPointerX;
    const dy = e.clientY - lastPointerY;
    lastPointerX = e.clientX;
    lastPointerY = e.clientY;

    const sensitivity = 0.45;
    let nextAzimuth = (stateStore.value.lightAzimuth + dx * sensitivity) % 360;
    if (nextAzimuth < 0) nextAzimuth += 360;

    const nextElevation = Math.max(
      -35,
      Math.min(88, stateStore.value.lightElevation - dy * sensitivity)
    );

    stateStore.update({
      lightAzimuth: Math.round(nextAzimuth),
      lightElevation: Math.round(nextElevation),
    });
  }

  function onPointerUp(e) {
    if (!isDraggingLight) return;
    isDraggingLight = false;
    controls.enabled = true;
    if (dom.hasPointerCapture(e.pointerId)) {
      dom.releasePointerCapture(e.pointerId);
    }
  }

  dom.addEventListener('pointerdown', onPointerDown);
  dom.addEventListener('pointermove', onPointerMove);
  dom.addEventListener('pointerup', onPointerUp);
  dom.addEventListener('pointercancel', onPointerUp);

  // Resize & portrait framing handling
  function updateCameraFraming() {
    const w = container.clientWidth;
    const h = container.clientHeight;
    const aspect = w / Math.max(1, h);
    camera.aspect = aspect;
    // Widen FOV slightly on narrow portrait screens so the object never clips horizontally
    camera.fov = aspect < 0.85 ? Math.min(58, 42 / Math.max(0.72, aspect)) : 42;
    camera.updateProjectionMatrix();
    renderer.setSize(w, h);
    if (stateStore.value.pixelArt) {
      updatePixelTargetSize();
    }
    needsRender = true;
  }
  updateCameraFraming();
  window.addEventListener('resize', updateCameraFraming);

  // On-demand render loop (zero GPU load when idle, full 60fps during interaction)
  function animate() {
    requestAnimationFrame(animate);
    controls.update();
    if (needsRender) {
      needsRender = false;
      ringMesh.lookAt(camera.position);
      if (stateStore.value.pixelArt) {
        renderer.setRenderTarget(pixelTarget);
        renderer.render(scene, camera);
        renderer.setRenderTarget(null);
        renderer.render(blitScene, blitCamera);
      } else {
        renderer.render(scene, camera);
      }
    }
  }
  animate();

  return {
    resetCamera() {
      camera.position.copy(DEFAULT_CAMERA_POS);
      controls.target.copy(TARGET);
      controls.update();
      needsRender = true;
    },
  };
}
