import { useEffect, useRef, useState } from 'react';
import { RotateCcw } from 'lucide-react';
import * as THREE from 'three';
import { RoomEnvironment } from 'three/examples/jsm/environments/RoomEnvironment.js';
import type { PortfolioProject } from '../data/projects';
import { renderDesktopProjectCanvas, renderMobileProjectCanvas } from '../three/screenTextures';
import { DesktopFramePreview, PhoneFramePreview } from './ProjectMockupPreview';

interface HeroScene3DProps {
  projects: PortfolioProject[];
  activeIndex: number;
  onSelectIndex: (index: number) => void;
}

function detectSoftwareWebGL(): boolean {
  try {
    const canvas = document.createElement('canvas');
    const gl = canvas.getContext('webgl2') || canvas.getContext('webgl');
    if (!gl) return true;
    const ext = gl.getExtension('WEBGL_debug_renderer_info');
    const param = ext ? ext.UNMASKED_RENDERER_WEBGL : gl.RENDERER;
    const gpu = String(gl.getParameter(param) ?? '');
    gl.getExtension('WEBGL_lose_context')?.loseContext();
    return /SwiftShader|llvmpipe|softpipe|Software|Basic Render/i.test(gpu);
  } catch {
    return true;
  }
}

function canCreateWebGL(): boolean {
  try {
    const canvas = document.createElement('canvas');
    const gl = canvas.getContext('webgl2') || canvas.getContext('webgl');
    if (!gl) return false;
    gl.getExtension('WEBGL_lose_context')?.loseContext();
    return true;
  } catch {
    return false;
  }
}

function createContactShadowTexture(): THREE.CanvasTexture {
  const size = 256;
  const canvas = document.createElement('canvas');
  canvas.width = size;
  canvas.height = size;
  const ctx = canvas.getContext('2d');
  if (ctx) {
    const grad = ctx.createRadialGradient(size / 2, size / 2, 16, size / 2, size / 2, size / 2);
    grad.addColorStop(0, 'rgba(0, 0, 0, 0.78)');
    grad.addColorStop(0.5, 'rgba(0, 0, 0, 0.32)');
    grad.addColorStop(1, 'rgba(0, 0, 0, 0)');
    ctx.fillStyle = grad;
    ctx.fillRect(0, 0, size, size);
  }
  const tex = new THREE.CanvasTexture(canvas);
  tex.colorSpace = THREE.SRGBColorSpace;
  return tex;
}

function createScreenReflectionTexture(): THREE.CanvasTexture {
  const canvas = document.createElement('canvas');
  canvas.width = 512;
  canvas.height = 320;
  const ctx = canvas.getContext('2d');
  if (ctx) {
    const grad = ctx.createLinearGradient(0, 0, 420, 300);
    grad.addColorStop(0, 'rgba(255, 255, 255, 0.13)');
    grad.addColorStop(0.28, 'rgba(255, 255, 255, 0.04)');
    grad.addColorStop(0.45, 'rgba(255, 255, 255, 0)');
    grad.addColorStop(1, 'rgba(139, 92, 246, 0.05)');
    ctx.fillStyle = grad;
    ctx.fillRect(0, 0, 512, 320);
  }
  const tex = new THREE.CanvasTexture(canvas);
  tex.colorSpace = THREE.SRGBColorSpace;
  return tex;
}

function createRoundedRectShape(width: number, height: number, radius: number): THREE.Shape {
  const s = new THREE.Shape();
  const x = -width / 2;
  const y = -height / 2;
  s.moveTo(x + radius, y);
  s.lineTo(x + width - radius, y);
  s.quadraticCurveTo(x + width, y, x + width, y + radius);
  s.lineTo(x + width, y + height - radius);
  s.quadraticCurveTo(x + width, y + height, x + width - radius, y + height);
  s.lineTo(x + radius, y + height);
  s.quadraticCurveTo(x, y + height, x, y + height - radius);
  s.lineTo(x, y + radius);
  s.quadraticCurveTo(x, y, x + radius, y);
  return s;
}

const _dummy = new THREE.Object3D();

export function HeroScene3D({ projects, activeIndex, onSelectIndex }: HeroScene3DProps) {
  const mountRef = useRef<HTMLDivElement | null>(null);
  const activeIndexRef = useRef(activeIndex);
  const screenMatRef = useRef<THREE.MeshBasicMaterial | null>(null);
  const phoneMatRef = useRef<THREE.MeshBasicMaterial | null>(null);
  const desktopTexturesRef = useRef<THREE.CanvasTexture[]>([]);
  const mobileTexturesRef = useRef<THREE.CanvasTexture[]>([]);
  const rimStripMatRef = useRef<THREE.MeshStandardMaterial | null>(null);
  const resetHandlerRef = useRef<() => void>(() => {});
  const projectsRef = useRef(projects);
  const [webglFallback, setWebglFallback] = useState(false);

  useEffect(() => {
    projectsRef.current = projects;
  }, [projects]);

  useEffect(() => {
    activeIndexRef.current = activeIndex;
    const dTex = desktopTexturesRef.current[activeIndex];
    const mTex = mobileTexturesRef.current[activeIndex];
    if (dTex && screenMatRef.current) {
      screenMatRef.current.map = dTex;
      screenMatRef.current.needsUpdate = true;
    }
    if (mTex && phoneMatRef.current) {
      phoneMatRef.current.map = mTex;
      phoneMatRef.current.needsUpdate = true;
    }
    if (rimStripMatRef.current) {
      const hex = projectsRef.current[activeIndex]?.mockup.accent || '#5B8CFF';
      rimStripMatRef.current.emissive.set(hex);
    }
  }, [activeIndex]);

  useEffect(() => {
    const container = mountRef.current;
    if (!container) return;

    if (!canCreateWebGL()) {
      setWebglFallback(true);
      return;
    }

    const isSoftwareGl = detectSoftwareWebGL();
    const isMobileViewport = window.innerWidth < 768;
    const width = container.clientWidth || 640;
    const height = container.clientHeight || 480;

    let renderer: THREE.WebGLRenderer;
    try {
      renderer = new THREE.WebGLRenderer({
        antialias: !isSoftwareGl,
        alpha: true,
        powerPreference: isMobileViewport ? 'default' : 'high-performance',
      });
    } catch {
      setWebglFallback(true);
      return;
    }

    renderer.outputColorSpace = THREE.SRGBColorSpace;
    renderer.toneMapping = THREE.ACESFilmicToneMapping;
    renderer.toneMappingExposure = 1.14;
    renderer.setPixelRatio(
      isSoftwareGl ? 1 : Math.min(window.devicePixelRatio, isMobileViewport ? 1.5 : 2),
    );
    renderer.setSize(width, height);
    renderer.shadowMap.enabled = !isSoftwareGl && !isMobileViewport;
    renderer.shadowMap.type = THREE.PCFSoftShadowMap;
    renderer.domElement.style.display = 'block';
    renderer.domElement.style.width = '100%';
    renderer.domElement.style.height = '100%';
    renderer.domElement.setAttribute(
      'aria-label',
      'Interaktyvus 3D nešiojamasis kompiuteris ir telefonas su svetainių peržiūromis',
    );
    container.innerHTML = '';
    container.appendChild(renderer.domElement);

    const onContextLost = (e: Event) => {
      e.preventDefault();
      setWebglFallback(true);
    };
    renderer.domElement.addEventListener('webglcontextlost', onContextLost, false);

    const scene = new THREE.Scene();
    scene.fog = new THREE.FogExp2('#080A10', 0.044);

    const camera = new THREE.PerspectiveCamera(32, width / height, 0.1, 60);
    camera.position.set(0.25, 2.35, 8.2);
    camera.lookAt(0.15, 0.85, 0);

    const pmremGenerator = new THREE.PMREMGenerator(renderer);
    const envTarget = pmremGenerator.fromScene(new RoomEnvironment(), 0.04);
    scene.environment = envTarget.texture;
    pmremGenerator.dispose();

    const hemiLight = new THREE.HemisphereLight('#C5D5FF', '#121520', 0.82);
    scene.add(hemiLight);

    const keyLight = new THREE.DirectionalLight('#FFF7EC', 2.25);
    keyLight.position.set(4.5, 6.8, 5.5);
    keyLight.castShadow = !isSoftwareGl && !isMobileViewport;
    keyLight.shadow.mapSize.width = 1024;
    keyLight.shadow.mapSize.height = 1024;
    keyLight.shadow.camera.near = 1;
    keyLight.shadow.camera.far = 20;
    keyLight.shadow.camera.left = -4.5;
    keyLight.shadow.camera.right = 4.5;
    keyLight.shadow.camera.top = 4.5;
    keyLight.shadow.camera.bottom = -4.5;
    keyLight.shadow.bias = -0.0005;
    keyLight.shadow.normalBias = 0.02;
    scene.add(keyLight);

    const rimBlue = new THREE.DirectionalLight('#5B8CFF', 2.15);
    rimBlue.position.set(-5.2, 3.2, -3.5);
    scene.add(rimBlue);

    const rimViolet = new THREE.DirectionalLight('#8B5CF6', 1.6);
    rimViolet.position.set(4.6, 2.6, -4.0);
    scene.add(rimViolet);

    const texW = isMobileViewport ? 768 : 1024;
    const texH = isMobileViewport ? 480 : 640;
    const mTexW = isMobileViewport ? 270 : 360;
    const mTexH = isMobileViewport ? 555 : 740;

    const maxAniso = renderer.capabilities.getMaxAnisotropy();
    const dCanvases: HTMLCanvasElement[] = [];
    const mCanvases: HTMLCanvasElement[] = [];
    const dTextures = projectsRef.current.map((proj) => {
      const c = renderDesktopProjectCanvas(proj, texW, texH);
      dCanvases.push(c);
      const tex = new THREE.CanvasTexture(c);
      tex.colorSpace = THREE.SRGBColorSpace;
      tex.anisotropy = maxAniso;
      tex.needsUpdate = true;
      return tex;
    });
    const mTextures = projectsRef.current.map((proj) => {
      const c = renderMobileProjectCanvas(proj, mTexW, mTexH);
      mCanvases.push(c);
      const tex = new THREE.CanvasTexture(c);
      tex.colorSpace = THREE.SRGBColorSpace;
      tex.anisotropy = maxAniso;
      tex.needsUpdate = true;
      return tex;
    });

    // Load real project photography and refresh CanvasTextures once loaded
    let disposed = false;
    projectsRef.current.forEach((proj, idx) => {
      const img = new Image();
      img.crossOrigin = 'anonymous';
      img.onload = () => {
        if (disposed) return;
        renderDesktopProjectCanvas(proj, texW, texH, img, dCanvases[idx]);
        renderMobileProjectCanvas(proj, mTexW, mTexH, img, mCanvases[idx]);
        dTextures[idx].needsUpdate = true;
        mTextures[idx].needsUpdate = true;
      };
      img.src = proj.photoUrl;
    });

    const screenSheenTex = createScreenReflectionTexture();
    const shadowTex = createContactShadowTexture();
    desktopTexturesRef.current = dTextures;
    mobileTexturesRef.current = mTextures;

    const aluminumBodyMat = new THREE.MeshPhysicalMaterial({
      color: '#2B3242',
      metalness: 0.92,
      roughness: 0.25,
      anisotropy: 0.65,
      clearcoat: 0.3,
      clearcoatRoughness: 0.25,
    });
    const keycapMat = new THREE.MeshStandardMaterial({
      color: '#11141E',
      metalness: 0.15,
      roughness: 0.62,
    });
    const keyboardWellMat = new THREE.MeshStandardMaterial({
      color: '#0B0D14',
      metalness: 0.3,
      roughness: 0.72,
    });
    const trackpadMat = new THREE.MeshStandardMaterial({
      color: '#212736',
      metalness: 0.45,
      roughness: 0.18,
    });
    const hingeMat = new THREE.MeshStandardMaterial({
      color: '#171B26',
      metalness: 0.85,
      roughness: 0.32,
    });
    const bezelGlassMat = new THREE.MeshStandardMaterial({
      color: '#06080C',
      metalness: 0.2,
      roughness: 0.08,
    });
    const titaniumFrameMat = new THREE.MeshStandardMaterial({
      color: '#3F475C',
      metalness: 0.9,
      roughness: 0.2,
    });
    const rimStripMat = new THREE.MeshStandardMaterial({
      color: '#5B8CFF',
      emissive: new THREE.Color(projectsRef.current[activeIndexRef.current]?.mockup.accent || '#5B8CFF'),
      emissiveIntensity: 1.4,
      roughness: 0.3,
      metalness: 0.1,
    });
    rimStripMatRef.current = rimStripMat;

    const heroRig = new THREE.Group();
    heroRig.position.set(0, -0.35, 0);
    scene.add(heroRig);

    const plinthGeo = new THREE.CylinderGeometry(3.85, 4.18, 0.12, 64);
    const plinthMat = new THREE.MeshStandardMaterial({
      color: '#0E111B',
      metalness: 0.32,
      roughness: 0.68,
    });
    const plinth = new THREE.Mesh(plinthGeo, plinthMat);
    plinth.position.y = -0.06;
    plinth.receiveShadow = true;
    heroRig.add(plinth);

    const plinthRingGeo = new THREE.TorusGeometry(3.82, 0.011, 12, 80);
    const plinthRing = new THREE.Mesh(plinthRingGeo, rimStripMat);
    plinthRing.rotation.x = Math.PI / 2;
    plinthRing.position.y = 0.004;
    heroRig.add(plinthRing);

    const shadowPlaneGeo = new THREE.PlaneGeometry(5.8, 3.6);
    const shadowPlaneMat = new THREE.MeshBasicMaterial({
      map: shadowTex,
      transparent: true,
      depthWrite: false,
      opacity: 0.65,
    });
    const shadowPlane = new THREE.Mesh(shadowPlaneGeo, shadowPlaneMat);
    shadowPlane.rotation.x = -Math.PI / 2;
    shadowPlane.position.set(0.05, 0.016, 0.25);
    heroRig.add(shadowPlane);

    const laptopGroup = new THREE.Group();
    laptopGroup.position.set(-0.28, 0.02, 0.1);
    heroRig.add(laptopGroup);

    const baseShape = createRoundedRectShape(4.1, 2.68, 0.18);
    const baseGeo = new THREE.ExtrudeGeometry(baseShape, {
      depth: 0.1,
      bevelEnabled: true,
      bevelThickness: 0.022,
      bevelSize: 0.025,
      bevelSegments: 4,
    });
    baseGeo.rotateX(Math.PI / 2);
    const baseDeck = new THREE.Mesh(baseGeo, aluminumBodyMat);
    baseDeck.position.set(0, 0.125, 0.35);
    baseDeck.castShadow = true;
    baseDeck.receiveShadow = true;
    laptopGroup.add(baseDeck);

    const footGeo = new THREE.CylinderGeometry(0.11, 0.11, 0.025, 16);
    [
      [-1.72, -0.68],
      [1.72, -0.68],
      [-1.72, 1.38],
      [1.72, 1.38],
    ].forEach(([fx, fz]) => {
      const foot = new THREE.Mesh(footGeo, keyboardWellMat);
      foot.position.set(fx, 0.012, fz);
      laptopGroup.add(foot);
    });

    const wellShape = createRoundedRectShape(3.52, 1.24, 0.07);
    const wellGeo = new THREE.ShapeGeometry(wellShape, 8);
    wellGeo.rotateX(-Math.PI / 2);
    const wellMesh = new THREE.Mesh(wellGeo, keyboardWellMat);
    wellMesh.position.set(0, 0.149, -0.02);
    laptopGroup.add(wellMesh);

    const cols = 14;
    const rows = 5;
    const keyGeo = new THREE.BoxGeometry(0.205, 0.028, 0.185);
    const keysInstanced = new THREE.InstancedMesh(keyGeo, keycapMat, cols * rows);
    let keyIdx = 0;
    for (let r = 0; r < rows; r++) {
      for (let c = 0; c < cols; c++) {
        _dummy.position.set(-1.56 + c * 0.24, 0.16, -0.46 + r * 0.22);
        _dummy.scale.set(r === 4 && c >= 4 && c <= 9 ? 1.16 : 1, 1, 1);
        _dummy.updateMatrix();
        keysInstanced.setMatrixAt(keyIdx++, _dummy.matrix);
      }
    }
    keysInstanced.instanceMatrix.needsUpdate = true;
    keysInstanced.computeBoundingSphere();
    laptopGroup.add(keysInstanced);

    const padShape = createRoundedRectShape(1.42, 0.82, 0.07);
    const padGeo = new THREE.ShapeGeometry(padShape, 8);
    padGeo.rotateX(-Math.PI / 2);
    const padMesh = new THREE.Mesh(padGeo, trackpadMat);
    padMesh.position.set(0, 0.149, 1.12);
    laptopGroup.add(padMesh);

    const notchGeo = new THREE.BoxGeometry(0.68, 0.025, 0.06);
    const notchMesh = new THREE.Mesh(notchGeo, hingeMat);
    notchMesh.position.set(0, 0.115, 1.71);
    laptopGroup.add(notchMesh);

    const hingeGeo = new THREE.CylinderGeometry(0.065, 0.065, 3.05, 24);
    hingeGeo.rotateZ(Math.PI / 2);
    const hingeMesh = new THREE.Mesh(hingeGeo, hingeMat);
    hingeMesh.position.set(0, 0.16, -0.94);
    laptopGroup.add(hingeMesh);

    const lidPivot = new THREE.Group();
    lidPivot.position.set(0, 0.17, -0.94);
    lidPivot.rotation.x = -0.26;
    laptopGroup.add(lidPivot);

    const lidW = 4.1;
    const lidH = 2.66;
    const lidShape = createRoundedRectShape(lidW, lidH, 0.15);
    const lidGeo = new THREE.ExtrudeGeometry(lidShape, {
      depth: 0.065,
      bevelEnabled: true,
      bevelThickness: 0.018,
      bevelSize: 0.02,
      bevelSegments: 4,
    });
    const lidShell = new THREE.Mesh(lidGeo, aluminumBodyMat);
    lidShell.position.set(0, lidH / 2, -0.075);
    lidShell.castShadow = true;
    lidPivot.add(lidShell);

    const bezelShape = createRoundedRectShape(lidW - 0.12, lidH - 0.12, 0.11);
    const bezelGeo = new THREE.ShapeGeometry(bezelShape, 12);
    const bezelMesh = new THREE.Mesh(bezelGeo, bezelGlassMat);
    bezelMesh.position.set(0, lidH / 2, 0.011);
    lidPivot.add(bezelMesh);

    const screenGeo = new THREE.PlaneGeometry(3.84, 2.4);
    const screenMat = new THREE.MeshBasicMaterial({
      map: dTextures[activeIndexRef.current],
    });
    screenMatRef.current = screenMat;
    const screenMesh = new THREE.Mesh(screenGeo, screenMat);
    screenMesh.position.set(0, lidH / 2 + 0.015, 0.015);
    lidPivot.add(screenMesh);

    const sheenGeo = new THREE.PlaneGeometry(3.84, 2.4);
    const sheenMat = new THREE.MeshBasicMaterial({
      map: screenSheenTex,
      transparent: true,
      depthWrite: false,
      opacity: 0.85,
    });
    const sheenMesh = new THREE.Mesh(sheenGeo, sheenMat);
    sheenMesh.position.set(0, lidH / 2 + 0.015, 0.018);
    lidPivot.add(sheenMesh);

    const camGeo = new THREE.CircleGeometry(0.02, 16);
    const camMat = new THREE.MeshStandardMaterial({ color: '#1E293B', metalness: 0.9, roughness: 0.1 });
    const camMesh = new THREE.Mesh(camGeo, camMat);
    camMesh.position.set(0, lidH - 0.095, 0.017);
    lidPivot.add(camMesh);

    const backBarGeo = new THREE.BoxGeometry(1.1, 0.04, 0.015);
    const backBar = new THREE.Mesh(backBarGeo, rimStripMat);
    backBar.position.set(0, lidH / 2 + 0.05, -0.095);
    lidPivot.add(backBar);

    const phoneGroup = new THREE.Group();
    phoneGroup.position.set(2.58, 1.02, 0.98);
    phoneGroup.rotation.set(-0.08, -0.34, 0.02);
    heroRig.add(phoneGroup);

    const pBodyShape = createRoundedRectShape(0.84, 1.72, 0.11);
    const pBodyGeo = new THREE.ExtrudeGeometry(pBodyShape, {
      depth: 0.065,
      bevelEnabled: true,
      bevelThickness: 0.018,
      bevelSize: 0.016,
      bevelSegments: 4,
    });
    const pBody = new THREE.Mesh(pBodyGeo, titaniumFrameMat);
    pBody.position.z = -0.065;
    pBody.castShadow = true;
    phoneGroup.add(pBody);

    const pBezelShape = createRoundedRectShape(0.8, 1.68, 0.095);
    const pBezelGeo = new THREE.ShapeGeometry(pBezelShape, 12);
    const pBezel = new THREE.Mesh(pBezelGeo, bezelGlassMat);
    pBezel.position.z = 0.019;
    phoneGroup.add(pBezel);

    const pScreenGeo = new THREE.PlaneGeometry(0.74, 1.54);
    const pScreenMat = new THREE.MeshBasicMaterial({
      map: mTextures[activeIndexRef.current],
    });
    phoneMatRef.current = pScreenMat;
    const pScreen = new THREE.Mesh(pScreenGeo, pScreenMat);
    pScreen.position.z = 0.022;
    phoneGroup.add(pScreen);

    if (!isSoftwareGl) {
      renderer.compile(scene, camera);
    }

    const baseYaw = -0.2;
    const basePitch = 0.02;
    let dragYawOffset = 0;
    let dragPitchOffset = 0;
    let targetYaw = baseYaw;
    let targetPitch = basePitch;
    let currentYaw = baseYaw;
    let currentPitch = basePitch;
    let isDragging = false;
    let lastPtrX = 0;
    let lastPtrY = 0;
    let isPointerInside = false;

    resetHandlerRef.current = () => {
      dragYawOffset = 0;
      dragPitchOffset = 0;
      targetYaw = baseYaw;
      targetPitch = basePitch;
    };

    const handlePointerDown = (ev: PointerEvent) => {
      isDragging = true;
      lastPtrX = ev.clientX;
      lastPtrY = ev.clientY;
      container.setPointerCapture?.(ev.pointerId);
    };

    const handlePointerMove = (ev: PointerEvent) => {
      const rect = container.getBoundingClientRect();
      if (isDragging) {
        const dx = ev.clientX - lastPtrX;
        const dy = ev.clientY - lastPtrY;
        lastPtrX = ev.clientX;
        lastPtrY = ev.clientY;
        dragYawOffset = THREE.MathUtils.clamp(dragYawOffset + dx * 0.006, -0.58, 0.58);
        dragPitchOffset = THREE.MathUtils.clamp(dragPitchOffset + dy * 0.003, -0.22, 0.22);
        targetYaw = baseYaw + dragYawOffset;
        targetPitch = basePitch + dragPitchOffset;
      } else {
        const nx = ((ev.clientX - rect.left) / rect.width) * 2 - 1;
        const ny = ((ev.clientY - rect.top) / rect.height) * 2 - 1;
        isPointerInside = true;
        targetYaw = THREE.MathUtils.clamp(baseYaw + dragYawOffset + nx * 0.24, -0.68, 0.68);
        targetPitch = THREE.MathUtils.clamp(basePitch + dragPitchOffset + ny * 0.09, -0.24, 0.24);
      }
    };

    const handlePointerUp = () => {
      isDragging = false;
    };

    const handlePointerLeave = () => {
      isPointerInside = false;
      isDragging = false;
      targetYaw = baseYaw + dragYawOffset;
      targetPitch = basePitch + dragPitchOffset;
    };

    container.addEventListener('pointerdown', handlePointerDown);
    container.addEventListener('pointermove', handlePointerMove);
    container.addEventListener('pointerup', handlePointerUp);
    container.addEventListener('pointercancel', handlePointerUp);
    container.addEventListener('pointerleave', handlePointerLeave);

    const handleResize = () => {
      if (!container) return;
      const w = container.clientWidth || 640;
      const h = container.clientHeight || 480;
      camera.aspect = w / h;
      camera.position.z = w < 440 ? 10.2 : w < 640 ? 9.1 : 8.2;
      camera.updateProjectionMatrix();
      renderer.setSize(w, h);
    };
    window.addEventListener('resize', handleResize);
    handleResize();

    let frameId = 0;
    let lastTime = performance.now();
    let elapsed = 0;
    const prefersReduced =
      typeof window.matchMedia === 'function' &&
      window.matchMedia('(prefers-reduced-motion: reduce)').matches;

    function afterDraw(cb: () => void) {
      const gl = renderer.getContext() as WebGL2RenderingContext;
      if (!gl || typeof gl.fenceSync !== 'function') {
        frameId = window.setTimeout(cb, 80);
        return;
      }
      const sync = gl.fenceSync(gl.SYNC_GPU_COMMANDS_COMPLETE, 0);
      gl.flush();
      const poll = () => {
        if (disposed) {
          if (sync) gl.deleteSync(sync);
          return;
        }
        const state = sync && gl.getSyncParameter(sync, gl.SYNC_STATUS);
        if (state === gl.UNSIGNALED) {
          frameId = window.setTimeout(poll, 5);
        } else {
          if (sync) gl.deleteSync(sync);
          frameId = window.setTimeout(cb, 80);
        }
      };
      frameId = window.setTimeout(poll, 5);
    }

    function tick() {
      if (disposed) return;
      const now = performance.now();
      const dt = Math.min((now - lastTime) / 1000, 0.08);
      lastTime = now;
      elapsed += dt;

      if (!prefersReduced) {
        const autoYaw =
          isPointerInside || isDragging
            ? targetYaw
            : baseYaw + dragYawOffset + Math.sin(elapsed * 0.4) * 0.08;
        const autoPitch =
          isPointerInside || isDragging
            ? targetPitch
            : basePitch + dragPitchOffset + Math.cos(elapsed * 0.32) * 0.02;

        currentYaw = THREE.MathUtils.damp(currentYaw, autoYaw, 4.5, dt);
        currentPitch = THREE.MathUtils.damp(currentPitch, autoPitch, 4.5, dt);

        heroRig.rotation.y = currentYaw;
        heroRig.rotation.x = currentPitch;
        heroRig.position.y = -0.35 + Math.sin(elapsed * 0.75) * 0.04;
        phoneGroup.position.y = 1.02 + Math.sin(elapsed * 1.15) * 0.06;
      } else {
        heroRig.rotation.y = baseYaw;
        heroRig.rotation.x = basePitch;
      }

      renderer.render(scene, camera);

      if (isSoftwareGl) {
        afterDraw(tick);
      } else {
        frameId = requestAnimationFrame(tick);
      }
    }

    tick();

    return () => {
      disposed = true;
      cancelAnimationFrame(frameId);
      window.clearTimeout(frameId);
      window.removeEventListener('resize', handleResize);
      container.removeEventListener('pointerdown', handlePointerDown);
      container.removeEventListener('pointermove', handlePointerMove);
      container.removeEventListener('pointerup', handlePointerUp);
      container.removeEventListener('pointercancel', handlePointerUp);
      container.removeEventListener('pointerleave', handlePointerLeave);
      renderer.domElement.removeEventListener('webglcontextlost', onContextLost);

      dTextures.forEach((t) => t.dispose());
      mTextures.forEach((t) => t.dispose());
      screenSheenTex.dispose();
      shadowTex.dispose();
      envTarget.dispose();

      scene.traverse((obj) => {
        if (obj instanceof THREE.Mesh || obj instanceof THREE.InstancedMesh) {
          obj.geometry.dispose();
          if (Array.isArray(obj.material)) {
            obj.material.forEach((m) => m.dispose());
          } else {
            obj.material.dispose();
          }
        }
      });

      renderer.dispose();
    };
  }, []);

  const currentProject = projects[activeIndex] ?? projects[0];

  if (webglFallback) {
    return (
      <div className="w-full h-full flex flex-col items-center justify-center p-4 sm:p-6">
        <div className="relative w-full max-w-[540px] pb-6">
          <DesktopFramePreview project={currentProject} className="w-full" />
          <div className="absolute -bottom-1 right-2 sm:right-4 w-[108px] sm:w-[126px]">
            <PhoneFramePreview project={currentProject} />
          </div>
        </div>
        <div className="mt-4 flex flex-wrap justify-center gap-1.5">
          {projects.map((p, idx) => (
            <button
              key={p.id}
              type="button"
              onClick={() => onSelectIndex(idx)}
              className={`px-2.5 py-1 text-xs rounded-md transition-colors whitespace-nowrap cursor-pointer ${
                idx === activeIndex
                  ? 'bg-[#5B8CFF]/20 text-[#F5F7FF] border border-[#5B8CFF]/55'
                  : 'text-[#AAB3C5] hover:text-white border border-white/10'
              }`}
            >
              {p.shortTitle}
            </button>
          ))}
        </div>
      </div>
    );
  }

  return (
    <div className="relative w-full h-full min-h-[340px] sm:min-h-[430px] lg:min-h-[520px] flex flex-col">
      <div
        ref={mountRef}
        className="w-full flex-1 cursor-grab active:cursor-grabbing touch-none"
      />
      <div className="flex flex-wrap items-center justify-center gap-1.5 pt-2 pb-1 px-2">
        {projects.map((proj, idx) => {
          const isActive = idx === activeIndex;
          return (
            <button
              key={proj.id}
              type="button"
              onClick={() => onSelectIndex(idx)}
              className={`px-2.5 py-1.5 text-[11px] font-medium rounded-md transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                isActive
                  ? 'bg-[#171C2A] text-[#F5F7FF] border border-[#5B8CFF]/60'
                  : 'bg-[#111521] text-[#AAB3C5] hover:text-white border border-white/8'
              }`}
            >
              {proj.shortTitle}
            </button>
          );
        })}
        <button
          type="button"
          onClick={() => resetHandlerRef.current()}
          title="Atkurti pradinę modelio padėtį"
          aria-label="Atkurti pradinę 3D modelio padėtį"
          className="inline-flex items-center gap-1 px-2.5 py-1.5 text-[11px] font-medium rounded-md bg-[#111521] text-[#AAB3C5] hover:text-[#F5F7FF] border border-white/8 transition-colors whitespace-nowrap shrink-0 cursor-pointer"
        >
          <RotateCcw className="w-3 h-3" aria-hidden="true" />
          Atkurti
        </button>
      </div>
    </div>
  );
}
