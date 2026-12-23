/* =====================================================================
   three-scene.js — hero "mesh-grid pulse" (three.js from local vendor, ES module)

   A slow-rotating low-poly wireframe sphere — like a precision 3D scan —
   with a soft pulsing glow in mint-teal on a near-black field. Calm,
   clinical, precise. A new playbook recipe alongside silk-flow, ink-dust,
   particle wave and light-dust.

   The sphere's rotation, pulse and glow are a pure function of the rAF
   timestamp (no accumulated state), so stepped/virtual-clock capture
   renders it deterministically. Cursor parallax (camera easing) is the
   one exception, as in every other recipe — it responds to live pointer
   position, not time, and is harmless to promo capture since the cursor
   sits at rest when nothing is driving it.

   Guardrails:
   - skips entirely on prefers-reduced-motion (CSS gradient stays)
   - fewer facets on small screens
   - pauses rendering when the hero is off-screen or the tab is hidden
   - DPR clamped to 2; local-vendor import wrapped in try/catch so a
     failure leaves the gradient fallback — nothing breaks
   ===================================================================== */

const canvas = document.getElementById("heroCanvas");
const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

if (canvas && !reduced) {
  init().catch(() => { /* local module or WebGL unavailable — gradient fallback stays */ });
}

async function init() {
  const THREE = await import("./vendor/three.module.js");

  const hero = canvas.parentElement;
  const renderer = new THREE.WebGLRenderer({ canvas, alpha: true, antialias: true, powerPreference: "low-power" });
  renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));

  const scene = new THREE.Scene();
  scene.fog = new THREE.Fog(0x0a0d0c, 9, 24);

  const camera = new THREE.PerspectiveCamera(50, 1, 0.1, 60);
  camera.position.set(0, 0, 11.5);
  camera.lookAt(0, 0, 0);

  // --- Mesh grid: low-poly icosphere drawn as wireframe edges, plus a ---
  // --- faint filled "glow" shell just inside it for depth -------------
  const small = window.innerWidth < 768;
  const DETAIL = small ? 1 : 2; // facet density — lower on small screens
  const RADIUS = 5.6;

  const group = new THREE.Group();
  scene.add(group);

  const coreGeo = new THREE.IcosahedronGeometry(RADIUS, DETAIL);
  const edgesGeo = new THREE.EdgesGeometry(coreGeo, 1);
  const lineMat = new THREE.LineBasicMaterial({
    color: 0x5fe1c9,
    transparent: true,
    opacity: 0.5,
    blending: THREE.AdditiveBlending,
    depthWrite: false,
  });
  const wireframe = new THREE.LineSegments(edgesGeo, lineMat);
  group.add(wireframe);

  const glowMat = new THREE.MeshBasicMaterial({
    color: 0x5fe1c9,
    transparent: true,
    opacity: 0.05,
    blending: THREE.AdditiveBlending,
    depthWrite: false,
    side: THREE.BackSide,
  });
  const glow = new THREE.Mesh(new THREE.IcosahedronGeometry(RADIUS * 0.985, DETAIL), glowMat);
  group.add(glow);

  // A second, larger faint shell reads as an ambient halo around the mesh
  const haloMat = new THREE.MeshBasicMaterial({
    color: 0x5fe1c9,
    transparent: true,
    opacity: 0.035,
    blending: THREE.AdditiveBlending,
    depthWrite: false,
    side: THREE.BackSide,
  });
  const halo = new THREE.Mesh(new THREE.IcosahedronGeometry(RADIUS * 1.22, 1), haloMat);
  group.add(halo);

  // --- Cursor parallax (lerped so it feels weighty, not twitchy) ---
  let targetX = 0, targetY = 0;
  window.addEventListener("pointermove", (e) => {
    targetX = (e.clientX / window.innerWidth - 0.5) * 1.6;
    targetY = (e.clientY / window.innerHeight - 0.5) * 0.9;
  }, { passive: true });

  // --- Resize to the hero box ---
  function resize() {
    const w = hero.clientWidth, h = hero.clientHeight;
    renderer.setSize(w, h, false);
    camera.aspect = w / h;
    camera.updateProjectionMatrix();
  }
  window.addEventListener("resize", resize, { passive: true });
  resize();

  // --- Pause when hero is off-screen or tab hidden ---
  let heroVisible = true;
  new IntersectionObserver(([e]) => { heroVisible = e.isIntersecting; }).observe(hero);

  // pulse(t) — pure function of time, no accumulated state
  const pulse = (t) => Math.sin(t * 0.6) * 0.5 + 0.5; // 0..1 breathing cycle

  function frame(t) {
    requestAnimationFrame(frame);
    if (!heroVisible || document.hidden || (window.PSMotion && window.PSMotion.paused())) return;
    const time = t * 0.001;
    const p = pulse(time);

    // Rotation is set directly from time — not accumulated per frame
    group.rotation.y = time * 0.12;
    group.rotation.x = Math.sin(time * 0.05) * 0.18;
    group.rotation.z = Math.sin(time * 0.08) * 0.05;

    // Gentle breathing scale + glow intensity, both pure functions of time
    const scale = 1 + p * 0.035;
    group.scale.setScalar(scale);
    lineMat.opacity = 0.38 + p * 0.3;
    glowMat.opacity = 0.035 + p * 0.09;
    haloMat.opacity = 0.02 + p * 0.045;

    camera.position.x += (targetX - camera.position.x) * 0.04;
    camera.position.y += (-targetY - camera.position.y) * 0.04;
    camera.lookAt(0, 0, 0);
    renderer.render(scene, camera);
  }
  requestAnimationFrame(frame);
}
