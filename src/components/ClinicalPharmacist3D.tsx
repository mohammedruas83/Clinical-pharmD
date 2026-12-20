import React, { useEffect, useRef, useState } from 'react';
import * as THREE from 'three';
import { OrbitControls } from 'three/addons/controls/OrbitControls.js';
import { RoomEnvironment } from 'three/addons/environments/RoomEnvironment.js';
import { Pause, Play, RotateCcw, Stethoscope } from 'lucide-react';

function detectSoftwareGl(): boolean {
  try {
    const canvas = document.createElement('canvas');
    const gl = canvas.getContext('webgl2') || canvas.getContext('webgl');
    if (!gl) return true;
    const ext = gl.getExtension('WEBGL_debug_renderer_info');
    const param = ext ? ext.UNMASKED_RENDERER_WEBGL : gl.RENDERER;
    const gpu = String(gl.getParameter(param) || '');
    gl.getExtension('WEBGL_lose_context')?.loseContext();
    return /SwiftShader|llvmpipe|softpipe|Software|Basic Render/i.test(gpu);
  } catch {
    return true;
  }
}

function createCrossShape(armHalf: number, lengthHalf: number): THREE.Shape {
  const s = new THREE.Shape();
  s.moveTo(-armHalf, -lengthHalf);
  s.lineTo(armHalf, -lengthHalf);
  s.lineTo(armHalf, -armHalf);
  s.lineTo(lengthHalf, -armHalf);
  s.lineTo(lengthHalf, armHalf);
  s.lineTo(armHalf, armHalf);
  s.lineTo(armHalf, lengthHalf);
  s.lineTo(-armHalf, lengthHalf);
  s.lineTo(-armHalf, armHalf);
  s.lineTo(-lengthHalf, armHalf);
  s.lineTo(-lengthHalf, -armHalf);
  s.lineTo(-armHalf, -armHalf);
  s.closePath();
  return s;
}

function createRxBadgeTexture(): THREE.CanvasTexture {
  const size = 512;
  const canvas = document.createElement('canvas');
  canvas.width = size;
  canvas.height = size;
  const ctx = canvas.getContext('2d')!;

  // Deep satin navy medallion face
  const grad = ctx.createRadialGradient(size / 2, size * 0.42, 30, size / 2, size / 2, size * 0.5);
  grad.addColorStop(0, '#133159');
  grad.addColorStop(1, '#071426');
  ctx.fillStyle = grad;
  ctx.fillRect(0, 0, size, size);

  // Subtle concentric gold calibration ring
  ctx.strokeStyle = '#d4af6a';
  ctx.lineWidth = 10;
  ctx.beginPath();
  ctx.arc(size / 2, size / 2, 224, 0, Math.PI * 2);
  ctx.stroke();

  ctx.strokeStyle = 'rgba(45, 212, 191, 0.5)';
  ctx.lineWidth = 3;
  ctx.beginPath();
  ctx.arc(size / 2, size / 2, 200, 0, Math.PI * 2);
  ctx.stroke();

  // Crisp classic Rx pharmacy monogram
  ctx.fillStyle = '#f8fafc';
  ctx.textAlign = 'center';
  ctx.textBaseline = 'middle';
  ctx.font = 'bold 215px Georgia, "Times New Roman", serif';
  ctx.fillText('Rx', size / 2 - 4, size / 2 - 6);

  // Subtle teal cross stroke flourish underneath Rx
  ctx.fillStyle = '#2dd4bf';
  ctx.fillRect(size / 2 - 72, size / 2 + 104, 144, 6);

  // Engraved Pharm.D footer caption
  ctx.fillStyle = '#d4af6a';
  ctx.font = '600 26px system-ui, -apple-system, sans-serif';
  ctx.fillText('PHARM.D', size / 2, size / 2 + 146);

  const tex = new THREE.CanvasTexture(canvas);
  tex.colorSpace = THREE.SRGBColorSpace;
  tex.anisotropy = 4;
  return tex;
}

function createDialPedestalTexture(): THREE.CanvasTexture {
  const size = 512;
  const canvas = document.createElement('canvas');
  canvas.width = size;
  canvas.height = size;
  const ctx = canvas.getContext('2d')!;

  const cx = size / 2;
  const cy = size / 2;

  const grad = ctx.createRadialGradient(cx, cy, 40, cx, cy, 256);
  grad.addColorStop(0, '#0f2747');
  grad.addColorStop(0.72, '#08182e');
  grad.addColorStop(1, '#040d1a');
  ctx.fillStyle = grad;
  ctx.fillRect(0, 0, size, size);

  // Precision concentric rings
  ctx.strokeStyle = 'rgba(45, 212, 191, 0.28)';
  ctx.lineWidth = 2;
  for (const r of [90, 145, 200, 238]) {
    ctx.beginPath();
    ctx.arc(cx, cy, r, 0, Math.PI * 2);
    ctx.stroke();
  }

  // Compass degree tick marks
  for (let i = 0; i < 72; i++) {
    const a = (i / 72) * Math.PI * 2;
    const major = i % 6 === 0;
    const r0 = major ? 212 : 224;
    const r1 = 236;
    ctx.strokeStyle = major ? 'rgba(212, 175, 106, 0.7)' : 'rgba(148, 163, 184, 0.32)';
    ctx.lineWidth = major ? 3 : 1.5;
    ctx.beginPath();
    ctx.moveTo(cx + Math.cos(a) * r0, cy + Math.sin(a) * r0);
    ctx.lineTo(cx + Math.cos(a) * r1, cy + Math.sin(a) * r1);
    ctx.stroke();
  }

  const tex = new THREE.CanvasTexture(canvas);
  tex.colorSpace = THREE.SRGBColorSpace;
  tex.anisotropy = 4;
  return tex;
}

export const ClinicalPharmacist3D: React.FC = () => {
  const containerRef = useRef<HTMLDivElement | null>(null);
  const resetFnRef = useRef<(() => void) | null>(null);
  const [autoRotate, setAutoRotate] = useState(true);
  const autoRotateRef = useRef(true);
  const [webglFailed, setWebglFailed] = useState(false);

  useEffect(() => {
    autoRotateRef.current = autoRotate;
  }, [autoRotate]);

  useEffect(() => {
    const container = containerRef.current;
    if (!container) return;

    const isSoftwareGl = detectSoftwareGl();

    let renderer: THREE.WebGLRenderer;
    try {
      renderer = new THREE.WebGLRenderer({
        antialias: !isSoftwareGl,
        alpha: true,
        powerPreference: 'high-performance',
      });
    } catch {
      setWebglFailed(true);
      return;
    }

    renderer.outputColorSpace = THREE.SRGBColorSpace;
    renderer.toneMapping = THREE.ACESFilmicToneMapping;
    renderer.toneMappingExposure = 1.15;
    renderer.setPixelRatio(isSoftwareGl ? 1 : Math.min(window.devicePixelRatio, 2));
    renderer.shadowMap.enabled = !isSoftwareGl;
    renderer.shadowMap.type = THREE.PCFSoftShadowMap;
    renderer.setSize(container.clientWidth || 420, container.clientHeight || 360);
    container.appendChild(renderer.domElement);

    const scene = new THREE.Scene();

    // Studio PBR environment reflection
    const pmrem = new THREE.PMREMGenerator(renderer);
    const envTex = pmrem.fromScene(new RoomEnvironment(), 0.04).texture;
    scene.environment = envTex;
    pmrem.dispose();

    const camera = new THREE.PerspectiveCamera(
      36,
      (container.clientWidth || 420) / Math.max(container.clientHeight || 360, 1),
      0.1,
      50
    );
    const initialCamPos = new THREE.Vector3(0.9, 1.35, 6.2);
    camera.position.copy(initialCamPos);

    const controls = new OrbitControls(camera, renderer.domElement);
    controls.target.set(0, 0.25, 0);
    controls.enableZoom = false;
    controls.enablePan = false;
    controls.enableDamping = !isSoftwareGl;
    controls.dampingFactor = 0.06;
    controls.minPolarAngle = Math.PI * 0.28;
    controls.maxPolarAngle = Math.PI * 0.62;
    controls.update();

    // Studio 3-point lighting rig
    const hemi = new THREE.HemisphereLight(0xc7f9f4, 0x0b1a30, 0.9);
    scene.add(hemi);

    const keyLight = new THREE.DirectionalLight(0xfff5e4, 2.2);
    keyLight.position.set(4.5, 6, 5.5);
    if (!isSoftwareGl) {
      keyLight.castShadow = true;
      keyLight.shadow.mapSize.set(1024, 1024);
      keyLight.shadow.bias = -0.0005;
    }
    scene.add(keyLight);

    const rimLight = new THREE.DirectionalLight(0x2dd4bf, 1.5);
    rimLight.position.set(-5, 3, -3.5);
    scene.add(rimLight);

    const fillPoint = new THREE.PointLight(0x5eead4, 1.3, 12, 2);
    fillPoint.position.set(0, -0.6, 3.2);
    scene.add(fillPoint);

    // Track disposable resources
    const geometries: THREE.BufferGeometry[] = [];
    const materials: THREE.Material[] = [];
    const textures: THREE.Texture[] = [];

    const regGeo = <T extends THREE.BufferGeometry>(g: T): T => {
      geometries.push(g);
      return g;
    };
    const regMat = <T extends THREE.Material>(m: T): T => {
      materials.push(m);
      return m;
    };

    // PBR Materials with clear roughness/metalness contrast
    const tealCrossMat = regMat(
      new THREE.MeshStandardMaterial({
        color: 0x0f9a8e,
        metalness: 0.42,
        roughness: 0.2,
      })
    );
    const navySatinMat = regMat(
      new THREE.MeshStandardMaterial({
        color: 0x0b1f3b,
        metalness: 0.35,
        roughness: 0.48,
      })
    );
    const goldMat = regMat(
      new THREE.MeshStandardMaterial({
        color: 0xd4af6a,
        metalness: 0.9,
        roughness: 0.22,
      })
    );
    const chromeMat = regMat(
      new THREE.MeshStandardMaterial({
        color: 0xdbeafe,
        metalness: 0.88,
        roughness: 0.16,
      })
    );
    const ceramicWhiteMat = regMat(
      new THREE.MeshStandardMaterial({
        color: 0xf1f5f9,
        metalness: 0.08,
        roughness: 0.28,
      })
    );
    const glowTealMat = regMat(
      new THREE.MeshStandardMaterial({
        color: 0x5eead4,
        emissive: 0x14b8a6,
        emissiveIntensity: 0.65,
        metalness: 0.2,
        roughness: 0.18,
      })
    );

    const rxTex = createRxBadgeTexture();
    textures.push(rxTex);
    const rxFaceMat = regMat(
      new THREE.MeshStandardMaterial({
        map: rxTex,
        metalness: 0.25,
        roughness: 0.35,
      })
    );

    const dialTex = createDialPedestalTexture();
    textures.push(dialTex);
    const dialTopMat = regMat(
      new THREE.MeshStandardMaterial({
        map: dialTex,
        metalness: 0.4,
        roughness: 0.38,
      })
    );

    // Master stage group
    const rootGroup = new THREE.Group();
    scene.add(rootGroup);

    // 1. Pedestal Dashboard Base (bottom-center flush)
    const pedestalGroup = new THREE.Group();
    pedestalGroup.position.set(0, -1.25, 0);
    rootGroup.add(pedestalGroup);

    const baseDisc = new THREE.Mesh(
      regGeo(new THREE.CylinderGeometry(2.05, 2.22, 0.18, 64)),
      [navySatinMat, dialTopMat, navySatinMat]
    );
    baseDisc.receiveShadow = true;
    pedestalGroup.add(baseDisc);

    const baseGoldRim = new THREE.Mesh(
      regGeo(new THREE.TorusGeometry(2.05, 0.025, 16, 96)),
      goldMat
    );
    baseGoldRim.rotation.x = Math.PI / 2;
    baseGoldRim.position.y = 0.095;
    pedestalGroup.add(baseGoldRim);

    // 2. Sculpted Pharmacy Mortar & Pestle Emblem beside base front-left
    const mortarGroup = new THREE.Group();
    mortarGroup.position.set(-1.12, -1.16, 0.72);
    const mortarPts = [
      new THREE.Vector2(0.0, 0.0),
      new THREE.Vector2(0.28, 0.0),
      new THREE.Vector2(0.32, 0.06),
      new THREE.Vector2(0.27, 0.12),
      new THREE.Vector2(0.42, 0.38),
      new THREE.Vector2(0.45, 0.48),
      new THREE.Vector2(0.39, 0.49),
      new THREE.Vector2(0.36, 0.4),
      new THREE.Vector2(0.2, 0.16),
      new THREE.Vector2(0.0, 0.14),
    ];
    const mortarBowl = new THREE.Mesh(regGeo(new THREE.LatheGeometry(mortarPts, 36)), ceramicWhiteMat);
    mortarBowl.castShadow = true;
    mortarGroup.add(mortarBowl);

    const mortarBand = new THREE.Mesh(
      regGeo(new THREE.TorusGeometry(0.42, 0.022, 12, 48)),
      goldMat
    );
    mortarBand.rotation.x = Math.PI / 2;
    mortarBand.position.y = 0.44;
    mortarGroup.add(mortarBand);

    const pestle = new THREE.Mesh(
      regGeo(new THREE.CapsuleGeometry(0.062, 0.48, 10, 18)),
      tealCrossMat
    );
    pestle.position.set(0.11, 0.44, 0.04);
    pestle.rotation.z = -0.58;
    pestle.castShadow = true;
    mortarGroup.add(pestle);
    rootGroup.add(mortarGroup);

    // 3. Hero Floating Clinical Pharmacist Medical Cross + Rx Crest
    const emblemGroup = new THREE.Group();
    emblemGroup.position.set(0, 0.45, 0);
    rootGroup.add(emblemGroup);

    // Outer satin navy cross backing collar for multi-layer depth
    const backCrossGeo = regGeo(
      new THREE.ExtrudeGeometry(createCrossShape(0.44, 1.18), {
        depth: 0.24,
        bevelEnabled: true,
        bevelThickness: 0.05,
        bevelSize: 0.045,
        bevelSegments: 4,
      })
    );
    backCrossGeo.center();
    const backCross = new THREE.Mesh(backCrossGeo, navySatinMat);
    backCross.position.z = -0.04;
    backCross.castShadow = true;
    emblemGroup.add(backCross);

    // Primary beveled teal medical cross
    const frontCrossGeo = regGeo(
      new THREE.ExtrudeGeometry(createCrossShape(0.35, 1.07), {
        depth: 0.26,
        bevelEnabled: true,
        bevelThickness: 0.045,
        bevelSize: 0.04,
        bevelSegments: 4,
      })
    );
    frontCrossGeo.center();
    const frontCross = new THREE.Mesh(frontCrossGeo, tealCrossMat);
    frontCross.castShadow = true;
    emblemGroup.add(frontCross);

    // Gold inner halo ring framing the Rx badge
    const haloRing = new THREE.Mesh(
      regGeo(new THREE.TorusGeometry(0.62, 0.036, 18, 64)),
      goldMat
    );
    haloRing.position.z = 0.21;
    emblemGroup.add(haloRing);

    // Sculpted center Rx medallion (front & back faces!)
    const medallion = new THREE.Mesh(
      regGeo(new THREE.CylinderGeometry(0.58, 0.58, 0.14, 48)),
      [goldMat, rxFaceMat, rxFaceMat]
    );
    medallion.rotation.x = Math.PI / 2;
    medallion.position.z = 0.22;
    medallion.castShadow = true;
    emblemGroup.add(medallion);

    // Matching back medallion so rotating 360° shows Rx on both sides!
    const backHalo = haloRing.clone();
    backHalo.position.z = -0.22;
    emblemGroup.add(backHalo);

    const backMedallion = new THREE.Mesh(
      regGeo(new THREE.CylinderGeometry(0.58, 0.58, 0.12, 48)),
      [goldMat, rxFaceMat, rxFaceMat]
    );
    backMedallion.rotation.x = -Math.PI / 2;
    backMedallion.position.z = -0.22;
    emblemGroup.add(backMedallion);

    // 4. Floating Dual-Tone Pharmaceutical Capsule (front-right accent)
    const capsuleGroup = new THREE.Group();
    capsuleGroup.position.set(1.24, -0.58, 0.72);
    capsuleGroup.rotation.set(0.35, -0.45, -0.78);

    const capHalfTop = new THREE.Mesh(
      regGeo(new THREE.CapsuleGeometry(0.19, 0.22, 12, 24)),
      tealCrossMat
    );
    capHalfTop.position.y = 0.14;
    capHalfTop.castShadow = true;
    capsuleGroup.add(capHalfTop);

    const capHalfBottom = new THREE.Mesh(
      regGeo(new THREE.CapsuleGeometry(0.185, 0.22, 12, 24)),
      ceramicWhiteMat
    );
    capHalfBottom.position.y = -0.14;
    capHalfBottom.castShadow = true;
    capsuleGroup.add(capHalfBottom);

    const capCollar = new THREE.Mesh(
      regGeo(new THREE.CylinderGeometry(0.196, 0.196, 0.055, 32)),
      chromeMat
    );
    capsuleGroup.add(capCollar);
    rootGroup.add(capsuleGroup);

    // 5. Tilted Orbiting Pharmacology Electron Rings & Molecular Nodes
    const orbitGroupA = new THREE.Group();
    orbitGroupA.position.set(0, 0.45, 0);
    orbitGroupA.rotation.set(Math.PI * 0.34, 0.28, 0);
    const ringA = new THREE.Mesh(
      regGeo(new THREE.TorusGeometry(1.78, 0.018, 12, 96)),
      goldMat
    );
    orbitGroupA.add(ringA);
    for (let i = 0; i < 3; i++) {
      const a = (i / 3) * Math.PI * 2;
      const node = new THREE.Mesh(regGeo(new THREE.SphereGeometry(0.075, 20, 20)), glowTealMat);
      node.position.set(Math.cos(a) * 1.78, Math.sin(a) * 1.78, 0);
      orbitGroupA.add(node);
    }
    rootGroup.add(orbitGroupA);

    const orbitGroupB = new THREE.Group();
    orbitGroupB.position.set(0, 0.45, 0);
    orbitGroupB.rotation.set(-Math.PI * 0.28, -0.45, 0.2);
    const ringB = new THREE.Mesh(
      regGeo(new THREE.TorusGeometry(1.56, 0.014, 12, 96)),
      glowTealMat
    );
    orbitGroupB.add(ringB);
    for (let i = 0; i < 3; i++) {
      const a = (i / 3) * Math.PI * 2 + 0.5;
      const node = new THREE.Mesh(regGeo(new THREE.SphereGeometry(0.06, 18, 18)), chromeMat);
      node.position.set(Math.cos(a) * 1.56, Math.sin(a) * 1.56, 0);
      orbitGroupB.add(node);
    }
    rootGroup.add(orbitGroupB);

    // Resize observer
    const handleResize = () => {
      if (!container) return;
      const w = container.clientWidth || 420;
      const h = Math.max(container.clientHeight || 360, 1);
      camera.aspect = w / h;
      camera.updateProjectionMatrix();
      renderer.setSize(w, h);
    };
    const resizeObs = new ResizeObserver(handleResize);
    resizeObs.observe(container);

    // Reset view callback
    resetFnRef.current = () => {
      camera.position.copy(initialCamPos);
      controls.target.set(0, 0.25, 0);
      controls.update();
    };

    // Animation loop paced properly for both GPU and software WebGL
    let frameId = 0;
    let disposed = false;
    const clock = new THREE.Clock();
    const prefersReduced = window.matchMedia?.('(prefers-reduced-motion: reduce)').matches;

    function afterDraw(cb: () => void) {
      const gl = renderer.getContext() as WebGL2RenderingContext;
      if (gl && typeof gl.fenceSync === 'function') {
        const sync = gl.fenceSync(gl.SYNC_GPU_COMMANDS_COMPLETE, 0);
        gl.flush();
        const poll = () => {
          if (disposed) return;
          const state = sync && gl.getSyncParameter(sync, gl.SYNC_STATUS);
          if (state === gl.UNSIGNALED) {
            frameId = window.setTimeout(poll, 5);
          } else {
            if (sync) gl.deleteSync(sync);
            frameId = window.setTimeout(cb, 80);
          }
        };
        frameId = window.setTimeout(poll, 5);
      } else {
        frameId = window.setTimeout(cb, 120);
      }
    }

    let elapsed = 0;
    function tick() {
      if (disposed) return;
      const dt = Math.min(clock.getDelta(), 0.05);
      elapsed += dt;

      if (autoRotateRef.current && !prefersReduced) {
        emblemGroup.rotation.y += dt * 0.45;
        emblemGroup.position.y = 0.45 + Math.sin(elapsed * 1.4) * 0.09;
        capsuleGroup.position.y = -0.58 + Math.cos(elapsed * 1.8) * 0.07;
        capsuleGroup.rotation.y += dt * 0.55;
        orbitGroupA.rotation.z += dt * 0.38;
        orbitGroupB.rotation.z -= dt * 0.32;
      }

      controls.update();
      renderer.render(scene, camera);

      if (isSoftwareGl) {
        afterDraw(tick);
      } else {
        frameId = window.requestAnimationFrame(tick);
      }
    }

    tick();

    return () => {
      disposed = true;
      if (frameId) {
        window.cancelAnimationFrame(frameId);
        window.clearTimeout(frameId);
      }
      resizeObs.disconnect();
      controls.dispose();
      geometries.forEach((g) => g.dispose());
      materials.forEach((m) => m.dispose());
      textures.forEach((t) => t.dispose());
      envTex.dispose();
      renderer.dispose();
      if (renderer.domElement.parentNode === container) {
        container.removeChild(renderer.domElement);
      }
    };
  }, []);

  if (webglFailed) {
    return (
      <div className="relative h-72 sm:h-96 lg:h-full min-h-[340px] rounded-2xl overflow-hidden border border-teal-500/30 bg-gradient-to-br from-navy-950 via-navy-900 to-teal-900 flex flex-col items-center justify-center p-8 text-center text-white">
        <div className="w-20 h-20 rounded-2xl bg-teal-600/30 border border-teal-400/50 flex items-center justify-center mb-4">
          <Stethoscope className="w-10 h-10 text-teal-300" />
        </div>
        <p className="font-display text-2xl font-bold tracking-tight">Rx · Clinical PharmD</p>
        <p className="text-xs text-teal-200/90 mt-1">
          Interactive 3D Clinical Pharmacist Sign
        </p>
      </div>
    );
  }

  return (
    <div className="relative h-80 sm:h-96 lg:h-full min-h-[360px] rounded-2xl overflow-hidden border border-slate-700/80 bg-[radial-gradient(circle_at_50%_38%,#133159_0%,#09172e_56%,#040c1a_100%)] shadow-xl">
      {/* Subtle 3D studio rim vignette */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 bg-[radial-gradient(ellipse_at_bottom,rgba(20,184,166,0.18),transparent_60%)]"
      />

      {/* Interactive Three.js Canvas Mount */}
      <div
        ref={containerRef}
        className="absolute inset-0 cursor-grab active:cursor-grabbing"
        aria-label="Interactive 3D Clinical Pharmacist Rx and Medical Cross Emblem"
      />

      {/* Quiet Top-Left Caption */}
      <div className="pointer-events-none absolute top-4 left-4 right-4 flex items-center justify-between text-[11px] text-teal-200/90">
        <span className="font-semibold tracking-wide">Clinical Pharmacist 3D Emblem</span>
        <span className="text-slate-300/80 hidden sm:inline">Drag to rotate</span>
      </div>

      {/* Minimal Bottom Controls Overlay */}
      <div className="absolute bottom-3.5 left-3.5 right-3.5 flex items-center justify-between gap-2">
        <span className="text-[11px] text-slate-300/90 font-medium">
          Rx · Medical Cross · Mortar &amp; Capsule
        </span>
        <div className="flex items-center gap-1.5">
          <button
            type="button"
            onClick={() => setAutoRotate((v) => !v)}
            className="inline-flex items-center gap-1 px-2.5 py-1.5 rounded-lg bg-navy-950/75 border border-slate-600/70 text-[11px] font-semibold text-white hover:bg-navy-900 transition-colors backdrop-blur-xs"
          >
            {autoRotate ? <Pause className="w-3 h-3" /> : <Play className="w-3 h-3" />}
            {autoRotate ? 'Pause' : 'Spin'}
          </button>
          <button
            type="button"
            onClick={() => resetFnRef.current?.()}
            className="inline-flex items-center gap-1 px-2.5 py-1.5 rounded-lg bg-navy-950/75 border border-slate-600/70 text-[11px] font-semibold text-white hover:bg-navy-900 transition-colors backdrop-blur-xs"
            title="Reset 3D camera angle"
          >
            <RotateCcw className="w-3 h-3" />
            Reset
          </button>
        </div>
      </div>
    </div>
  );
};
