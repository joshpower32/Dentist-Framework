/* =====================================================================
   three-scene.js — hero "soft rising bubbles" (three.js from local vendor, ES module)

   Soft, blurred mint-teal circles drifting slowly upward and swaying,
   like bubbles rising through still water — clean, calm, fresh. Replaces
   an earlier wireframe "mesh-grid" recipe that read as too technical for
   a dental office; this one keeps the same near-black field but trades
   sharp geometric lines for soft round glow, a clinical-but-warm feel.

   Every bubble's position and sway are a pure function of the rAF
   timestamp plus that bubble's own fixed per-particle constants
   (picked once at init, never accumulated frame to frame), so
   stepped/virtual-clock capture renders it deterministically. Cursor
   parallax (camera easing) is the one exception, as in every other
   recipe — it responds to live pointer position, not time, and is
   harmless to promo capture since the cursor sits at rest when nothing
   is driving it.

   Guardrails:
   - skips entirely on prefers-reduced-motion (CSS gradient stays)
   - fewer bubbles on small screens
   - pauses rendering when the hero is off-screen or the tab is hidden
   - DPR clamped to 2; local-vendor import wrapped in try/catch so a
     failure leaves the gradient fallback — nothing breaks
   ===================================================================== */

const canvas = document.getElementById("heroCanvas");
const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

if (canvas && !reduced) {
  init().catch(() => { /* local module or WebGL unavailable — gradient fallback stays */ });
}

// A soft radial-gradient dot, drawn once to a canvas and used as every
// bubble's sprite — no external image asset, nothing to self-host.
function bubbleTexture(THREE) {
  const size = 128;
  const c = document.createElement("canvas");
  c.width = c.height = size;
  const ctx = c.getContext("2d");
  const g = ctx.createRadialGradient(size / 2, size / 2, 0, size / 2, size / 2, size / 2);
  g.addColorStop(0, "rgba(255,255,255,1)");
  g.addColorStop(0.35, "rgba(255,255,255,0.55)");
  g.addColorStop(1, "rgba(255,255,255,0)");
  ctx.fillStyle = g;
  ctx.fillRect(0, 0, size, size);
  const tex = new THREE.CanvasTexture(c);
  tex.needsUpdate = true;
  return tex;
}

async function init() {
  const THREE = await import("./vendor/three.module.js");

  const hero = canvas.parentElement;
  const renderer = new THREE.WebGLRenderer({ canvas, alpha: true, antialias: true, powerPreference: "low-power" });
  renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));

  const scene = new THREE.Scene();
  scene.fog = new THREE.Fog(0x0a0d0c, 10, 26);

  const camera = new THREE.PerspectiveCamera(50, 1, 0.1, 60);
  camera.position.set(0, 0, 11.5);
  camera.lookAt(0, 0, 0);

  // --- Bubbles: a point cloud, each with fixed-at-init constants that ---
  // --- its position is recomputed from on every frame --------------------
  const small = window.innerWidth < 768;
  const COUNT = small ? 34 : 64;
  const RANGE_H = 13; // vertical travel range before a bubble wraps back to the bottom
  const SPREAD_X = 9.5, SPREAD_Z = 5;

  const seed = []; // per-bubble fixed constants
  for (let i = 0; i < COUNT; i++) {
    seed.push({
      baseX: (Math.random() - 0.5) * SPREAD_X,
      baseZ: (Math.random() - 0.5) * SPREAD_Z - 1, // depth varies per bubble — sizeAttenuation
      phaseY: Math.random(),                        // does the rest of the size variation for free
      speed: 0.016 + Math.random() * 0.016,          // cycles per second (varies per bubble)
      swayAmp: 0.35 + Math.random() * 0.55,
      swayFreq: 0.15 + Math.random() * 0.25,
      phaseSway: Math.random() * Math.PI * 2,
    });
  }

  const positions = new Float32Array(COUNT * 3);
  const geo = new THREE.BufferGeometry();
  geo.setAttribute("position", new THREE.BufferAttribute(positions, 3));

  const sprite = bubbleTexture(THREE);
  const material = new THREE.PointsMaterial({
    map: sprite,
    color: 0x5fe1c9,
    size: 0.85,
    transparent: true,
    opacity: 0.5,
    depthWrite: false,
    blending: THREE.AdditiveBlending,
    sizeAttenuation: true,
  });
  const points = new THREE.Points(geo, material);
  scene.add(points);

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

  function frame(t) {
    requestAnimationFrame(frame);
    if (!heroVisible || document.hidden || (window.PSMotion && window.PSMotion.paused())) return;
    const time = t * 0.001;

    for (let i = 0; i < COUNT; i++) {
      const s = seed[i];
      // Rise cycle: wraps smoothly from bottom to top, a pure function of time
      const cycle = (s.phaseY + time * s.speed) % 1;
      positions[i * 3] = s.baseX + Math.sin(time * s.swayFreq + s.phaseSway) * s.swayAmp;
      positions[i * 3 + 1] = -RANGE_H / 2 + cycle * RANGE_H;
      positions[i * 3 + 2] = s.baseZ;
    }
    geo.attributes.position.needsUpdate = true;

    // A slow, shared breathing opacity — pure function of time
    material.opacity = 0.42 + Math.sin(time * 0.14) * 0.08;

    camera.position.x += (targetX - camera.position.x) * 0.04;
    camera.position.y += (-targetY - camera.position.y) * 0.04;
    camera.lookAt(0, 0, 0);
    renderer.render(scene, camera);
  }
  requestAnimationFrame(frame);
}
