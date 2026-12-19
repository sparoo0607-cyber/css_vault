import { Snippet } from '../types/vault';

export const EFFECT_CATEGORIES: string[] = [
  'Hover Animations',
  'Text Animations',
  '3D Transforms',
  'Glassmorphism',
  'Neumorphism',
  'Gradient Effects',
  'Background Animations',
  'Cursor Effects',
  'Scroll Animations',
  'Image Effects',
  'Transitions & Keyframes',
  'Magnetic Effects',
  'Spotlight Effects',
  'Glitch Effects',
  'SVG Animations',
  'Particle Effects',
  'Marquee Animations',
  'Morphing Shapes',
  'Animated Borders',
  'Parallax Effects',
  'Mask Effects',
  'Blend Modes',
  'Custom Scrollbars',
  'Reveal Animations',
  'Image Distortion Effects',
];

export const EFFECTS_SNIPPETS: Snippet[] = [
  // 1. Hover Animations
  {
    id: 'fx-hover-underline-sweep',
    name: 'Dual-Layer Underline Sweep',
    description: 'Editorial link hover with staggered background highlight and crisp underline glide.',
    section: 'effect',
    category: 'Hover Animations',
    tags: ['hover', 'link', 'underline', 'editorial'],
    cssProperties: ['transform', 'transform-origin', 'transition', '::after'],
    popularity: 96,
    createdAt: '2026-12-10',
    featured: true,
    controls: [
      { id: 'accent', label: 'Sweep Color', type: 'color', cssVar: '--fx-accent', defaultValue: '#0ea5e9' },
      { id: 'speed', label: 'Duration (ms)', type: 'range', cssVar: '--fx-dur', defaultValue: '280ms', min: 120, max: 700, step: 20, unit: 'ms' },
    ],
    html: `<nav class="sweep-nav">
  <a href="#0" class="sweep-link">Architecture</a>
  <a href="#0" class="sweep-link">Typography</a>
  <a href="#0" class="sweep-link">Motion Craft</a>
</nav>`,
    css: `:root {
  --fx-accent: #0ea5e9;
  --fx-dur: 280ms;
}
.sweep-nav {
  display: flex;
  gap: 28px;
  flex-wrap: wrap;
}
.sweep-link {
  position: relative;
  font-size: 18px;
  font-weight: 600;
  color: #151515;
  text-decoration: none;
  padding: 6px 2px;
}
.sweep-link::after {
  content: "";
  position: absolute;
  left: 0;
  bottom: 0;
  width: 100%;
  height: 2.5px;
  background: var(--fx-accent);
  transform: scaleX(0);
  transform-origin: right center;
  transition: transform var(--fx-dur) cubic-bezier(0.22, 1, 0.36, 1);
}
.sweep-link:hover::after {
  transform: scaleX(1);
  transform-origin: left center;
}`,
  },
  {
    id: 'fx-hover-directional-card',
    name: 'Elevating Spec Card Hover',
    description: 'Clean lift with layered shadow expansion and corner indicator reveal on hover.',
    section: 'effect',
    category: 'Hover Animations',
    tags: ['hover', 'elevation', 'card', 'shadow'],
    cssProperties: ['transform', 'box-shadow', 'opacity', 'transition'],
    popularity: 91,
    createdAt: '2026-12-08',
    html: `<div class="lift-card">
  <span class="lift-badge">CSS3</span>
  <h3>Precision Elevation</h3>
  <p>Hover to trigger GPU-accelerated vertical lift and border illumination.</p>
  <span class="lift-arrow">Inspect Spec →</span>
</div>`,
    css: `.lift-card {
  width: 280px;
  padding: 22px;
  border-radius: 16px;
  background: #ffffff;
  border: 1px solid #e2e8f0;
  transition: transform 0.3s cubic-bezier(0.22, 1, 0.36, 1), box-shadow 0.3s ease, border-color 0.3s ease;
  cursor: pointer;
}
.lift-card:hover {
  transform: translateY(-8px);
  border-color: #38bdf8;
  box-shadow: 0 22px 40px -18px rgba(14, 116, 144, 0.28);
}
.lift-badge {
  display: inline-block;
  font-size: 11px;
  font-weight: 700;
  padding: 3px 9px;
  border-radius: 999px;
  background: #e0f2fe;
  color: #0369a1;
}
.lift-card h3 {
  margin: 12px 0 6px;
  font-size: 18px;
  color: #0f172a;
}
.lift-card p {
  margin: 0 0 14px;
  font-size: 13px;
  line-height: 1.5;
  color: #475569;
}
.lift-arrow {
  display: inline-block;
  font-size: 12px;
  font-weight: 600;
  color: #0284c7;
  transition: transform 0.25s ease;
}
.lift-card:hover .lift-arrow {
  transform: translateX(5px);
}`,
  },

  // 2. Text Animations
  {
    id: 'fx-text-gradient-shimmer',
    name: 'Kinetic Gradient Text Shimmer',
    description: 'Smooth infinite background-clip text flow using multi-stop harmonic colour bands.',
    section: 'effect',
    category: 'Text Animations',
    tags: ['text', 'gradient', 'shimmer', 'typography'],
    cssProperties: ['background-clip', '-webkit-text-fill-color', 'background-size', 'animation'],
    popularity: 95,
    createdAt: '2026-12-12',
    featured: true,
    previewBg: '#0f172a',
    html: `<h2 class="shimmer-title">Fluid Typography</h2>`,
    css: `.shimmer-title {
  margin: 0;
  font-family: "Space Grotesk", sans-serif;
  font-size: 38px;
  font-weight: 700;
  letter-spacing: -0.03em;
  background: linear-gradient(110deg, #e2e8f0 10%, #38bdf8 35%, #a7f3d0 55%, #e2e8f0 80%);
  background-size: 240% auto;
  -webkit-background-clip: text;
  background-clip: text;
  -webkit-text-fill-color: transparent;
  animation: textShimmer 3.6s linear infinite;
}
@keyframes textShimmer {
  0% { background-position: 200% center; }
  100% { background-position: -40% center; }
}`,
  },
  {
    id: 'fx-text-split-wave',
    name: 'Staggered Letter Wave',
    description: 'Per-character CSS custom property delay creates an organic elastic wave.',
    section: 'effect',
    category: 'Text Animations',
    tags: ['text', 'wave', 'keyframes', 'stagger'],
    cssProperties: ['animation-delay', 'transform', '@keyframes'],
    popularity: 84,
    createdAt: '2026-12-03',
    html: `<div class="wave-word" aria-label="CASCADE">
  <span style="--i:0">C</span><span style="--i:1">A</span><span style="--i:2">S</span><span style="--i:3">C</span><span style="--i:4">A</span><span style="--i:5">D</span><span style="--i:6">E</span>
</div>`,
    css: `.wave-word {
  display: inline-flex;
  gap: 3px;
  font-family: "Space Grotesk", sans-serif;
  font-size: 34px;
  font-weight: 700;
  color: #151515;
}
.wave-word span {
  display: inline-block;
  animation: charWave 2.1s ease-in-out infinite;
  animation-delay: calc(var(--i) * 90ms);
}
@keyframes charWave {
  0%, 60%, 100% { transform: translateY(0); color: #151515; }
  30% { transform: translateY(-10px); color: #0284c7; }
}`,
  },

  // 3. 3D Transforms
  {
    id: 'fx-3d-card-flip',
    name: 'Perspective 3D Flip Card',
    description: 'True 180-degree Y-axis flip with backface visibility hidden and depth preservation.',
    section: 'effect',
    category: '3D Transforms',
    tags: ['3d', 'perspective', 'flip', 'transform-style'],
    cssProperties: ['perspective', 'transform-style', 'backface-visibility', 'rotateY'],
    popularity: 93,
    createdAt: '2026-12-11',
    featured: true,
    html: `<div class="flip-scene">
  <div class="flip-card">
    <div class="flip-face flip-front">
      <span class="tag">HOVER TO FLIP</span>
      <h3>Front Surface</h3>
      <p>CSS 3D Perspective</p>
    </div>
    <div class="flip-face flip-back">
      <span class="tag">BACKFACE</span>
      <h3>Revealed Spec</h3>
      <p>preserve-3d + backface-visibility</p>
    </div>
  </div>
</div>`,
    css: `.flip-scene {
  width: 240px;
  height: 160px;
  perspective: 900px;
}
.flip-card {
  width: 100%;
  height: 100%;
  position: relative;
  transform-style: preserve-3d;
  transition: transform 0.7s cubic-bezier(0.22, 1, 0.36, 1);
  cursor: pointer;
}
.flip-scene:hover .flip-card {
  transform: rotateY(180deg);
}
.flip-face {
  position: absolute;
  inset: 0;
  backface-visibility: hidden;
  border-radius: 16px;
  padding: 20px;
  display: flex;
  flex-direction: column;
  justify-content: center;
  border: 1px solid #cbd5e1;
}
.flip-front {
  background: #ffffff;
  color: #0f172a;
}
.flip-back {
  background: #0f172a;
  color: #f8fafc;
  transform: rotateY(180deg);
  border-color: #38bdf8;
}
.tag {
  font-size: 10px;
  font-weight: 700;
  letter-spacing: 0.1em;
  color: #0284c7;
  margin-bottom: 6px;
}
.flip-back .tag { color: #7dd3fc; }
.flip-face h3 { margin: 0 0 4px; font-size: 18px; }
.flip-face p { margin: 0; font-size: 12px; opacity: 0.75; }`,
  },

  // 4. Glassmorphism
  {
    id: 'fx-glass-frosted-panel',
    name: 'Frosted Acrylic Glass Panel',
    description: 'Backdrop blur layered over vibrant chromatic spheres with crisp hairline highlight.',
    section: 'effect',
    category: 'Glassmorphism',
    tags: ['glassmorphism', 'backdrop-filter', 'blur', 'frosted'],
    cssProperties: ['backdrop-filter', 'background', 'border', 'box-shadow'],
    popularity: 94,
    createdAt: '2026-12-13',
    featured: true,
    previewBg: '#0f172a',
    controls: [
      { id: 'blur', label: 'Blur Radius', type: 'range', cssVar: '--glass-blur', defaultValue: '16px', min: 4, max: 32, step: 2, unit: 'px' },
    ],
    html: `<div class="glass-stage">
  <div class="orb orb-1"></div>
  <div class="orb orb-2"></div>
  <div class="glass-panel">
    <span class="glass-chip">FROSTED LAYER</span>
    <h3>Translucent Card</h3>
    <p>Layered luminance with 1px specular border and soft saturation boost.</p>
  </div>
</div>`,
    css: `:root { --glass-blur: 16px; }
.glass-stage {
  position: relative;
  width: 300px;
  height: 190px;
  display: grid;
  place-items: center;
}
.orb {
  position: absolute;
  border-radius: 50%;
  filter: blur(2px);
}
.orb-1 {
  width: 110px; height: 110px;
  background: linear-gradient(135deg, #38bdf8, #818cf8);
  top: 6px; left: 14px;
}
.orb-2 {
  width: 96px; height: 96px;
  background: linear-gradient(135deg, #34d399, #22d3ee);
  bottom: 8px; right: 16px;
}
.glass-panel {
  position: relative;
  width: 260px;
  padding: 20px;
  border-radius: 18px;
  background: rgba(255, 255, 255, 0.14);
  backdrop-filter: blur(var(--glass-blur)) saturate(160%);
  -webkit-backdrop-filter: blur(var(--glass-blur)) saturate(160%);
  border: 1px solid rgba(255, 255, 255, 0.28);
  color: #ffffff;
  box-shadow: 0 18px 36px rgba(0, 0, 0, 0.25);
}
.glass-chip {
  font-size: 10px;
  font-weight: 700;
  letter-spacing: 0.1em;
  color: #a5f3fc;
}
.glass-panel h3 { margin: 8px 0 6px; font-size: 17px; }
.glass-panel p { margin: 0; font-size: 12.5px; line-height: 1.5; color: rgba(255,255,255,0.82); }`,
  },

  // 5. Neumorphism
  {
    id: 'fx-neumorphic-dial',
    name: 'Soft Extruded Tactile Surface',
    description: 'Dual opposing light and dark shadows producing raised and pressed physical states.',
    section: 'effect',
    category: 'Neumorphism',
    tags: ['neumorphism', 'soft-ui', 'shadow', 'tactile'],
    cssProperties: ['box-shadow', 'border-radius', 'background'],
    popularity: 83,
    createdAt: '2026-12-01',
    previewBg: '#e6ecf2',
    html: `<div class="neu-wrap">
  <button class="neu-btn" id="neuToggle">Power: Off</button>
</div>`,
    css: `.neu-wrap {
  padding: 28px;
  border-radius: 24px;
  background: #e6ecf2;
  box-shadow: 10px 10px 22px #c5cdd6, -10px -10px 22px #ffffff;
}
.neu-btn {
  padding: 14px 28px;
  border: none;
  border-radius: 14px;
  background: #e6ecf2;
  color: #334155;
  font-weight: 700;
  font-size: 14px;
  cursor: pointer;
  box-shadow: 6px 6px 14px #c5cdd6, -6px -6px 14px #ffffff;
  transition: box-shadow 0.2s ease, color 0.2s ease;
}
.neu-btn.is-active {
  color: #0284c7;
  box-shadow: inset 5px 5px 10px #c5cdd6, inset -5px -5px 10px #ffffff;
}`,
    js: `const btn = document.getElementById('neuToggle');
btn?.addEventListener('click', () => {
  const active = btn.classList.toggle('is-active');
  btn.textContent = active ? 'Power: On' : 'Power: Off';
});`,
  },

  // 6. Gradient Effects
  {
    id: 'fx-gradient-mesh-aurora',
    name: 'Layered Mesh Conic Glow',
    description: 'Smooth multi-layered radial and conic gradient composition with subtle rotation.',
    section: 'effect',
    category: 'Gradient Effects',
    tags: ['gradient', 'conic', 'mesh', 'aurora'],
    cssProperties: ['conic-gradient', 'radial-gradient', 'filter', 'animation'],
    popularity: 89,
    createdAt: '2026-12-09',
    html: `<div class="mesh-box">
  <div class="mesh-glow"></div>
  <div class="mesh-content">
    <span>MESH GRADIENT</span>
    <h3>Chromatic Depth</h3>
  </div>
</div>`,
    css: `.mesh-box {
  position: relative;
  width: 270px;
  height: 165px;
  border-radius: 18px;
  overflow: hidden;
  display: grid;
  place-items: center;
  background: #0f172a;
}
.mesh-glow {
  position: absolute;
  inset: -40%;
  background: conic-gradient(from 0deg, #38bdf8, #818cf8, #34d399, #22d3ee, #38bdf8);
  filter: blur(28px);
  opacity: 0.78;
  animation: spinMesh 9s linear infinite;
}
.mesh-content {
  position: relative;
  text-align: center;
  color: #ffffff;
}
.mesh-content span { font-size: 10px; letter-spacing: 0.14em; font-weight: 700; opacity: 0.85; }
.mesh-content h3 { margin: 6px 0 0; font-size: 20px; }
@keyframes spinMesh {
  to { transform: rotate(360deg); }
}`,
  },

  // 7. Background Animations
  {
    id: 'fx-bg-drifting-grid',
    name: 'Infinite Drifting Blueprint Grid',
    description: 'Pure CSS linear-gradient grid pattern with seamless diagonal background-position motion.',
    section: 'effect',
    category: 'Background Animations',
    tags: ['background', 'grid', 'pattern', 'animation'],
    cssProperties: ['background-image', 'background-size', 'background-position', 'animation'],
    popularity: 86,
    createdAt: '2026-12-05',
    html: `<div class="grid-canvas">
  <div class="grid-badge">Seamless CSS Grid Motion</div>
</div>`,
    css: `.grid-canvas {
  width: 290px;
  height: 165px;
  border-radius: 16px;
  border: 1px solid #cbd5e1;
  display: grid;
  place-items: center;
  background-color: #f8fafc;
  background-image:
    linear-gradient(to right, rgba(14, 165, 233, 0.16) 1px, transparent 1px),
    linear-gradient(to bottom, rgba(14, 165, 233, 0.16) 1px, transparent 1px);
  background-size: 24px 24px;
  animation: driftGrid 3.5s linear infinite;
}
.grid-badge {
  padding: 8px 14px;
  border-radius: 10px;
  background: #ffffff;
  border: 1px solid #e2e8f0;
  font-size: 12px;
  font-weight: 600;
  color: #0f172a;
}
@keyframes driftGrid {
  from { background-position: 0 0; }
  to { background-position: 24px 24px; }
}`,
  },

  // 8. Cursor Effects
  {
    id: 'fx-cursor-ring-follower',
    name: 'Custom Trailing Cursor Ring',
    description: 'Smooth interpolated pointer follower ring inside an interactive surface.',
    section: 'effect',
    category: 'Cursor Effects',
    tags: ['cursor', 'pointer', 'javascript', 'interactive'],
    cssProperties: ['transform', 'mix-blend-mode', 'pointer-events'],
    popularity: 88,
    createdAt: '2026-12-07',
    html: `<div class="cursor-zone" id="cursorZone">
  <div class="cursor-ring" id="cursorRing"></div>
  <span>Move pointer here</span>
</div>`,
    css: `.cursor-zone {
  position: relative;
  width: 280px;
  height: 160px;
  border-radius: 16px;
  background: #0f172a;
  color: #e2e8f0;
  display: grid;
  place-items: center;
  font-size: 13px;
  font-weight: 600;
  overflow: hidden;
  cursor: none;
}
.cursor-ring {
  position: absolute;
  top: 0; left: 0;
  width: 34px;
  height: 34px;
  border-radius: 50%;
  border: 2px solid #38bdf8;
  background: rgba(56, 189, 248, 0.18);
  pointer-events: none;
  transform: translate(-50%, -50%);
  transition: width 0.2s ease, height 0.2s ease;
}`,
    js: `const zone = document.getElementById('cursorZone');
const ring = document.getElementById('cursorRing');
if (zone && ring) {
  let tx = 140, ty = 80, cx = 140, cy = 80;
  zone.addEventListener('mousemove', (e) => {
    const rect = zone.getBoundingClientRect();
    tx = e.clientX - rect.left;
    ty = e.clientY - rect.top;
  });
  function tick() {
    cx += (tx - cx) * 0.2;
    cy += (ty - cy) * 0.2;
    ring.style.transform = \`translate(\${cx - 17}px, \${cy - 17}px)\`;
    requestAnimationFrame(tick);
  }
  tick();
}`,
  },

  // 9. Scroll Animations
  {
    id: 'fx-scroll-progress-timeline',
    name: 'Scroll-Driven Progress & Reveal',
    description: 'Real-time scroll progress bar and staggered card reveal inside a scrollable container.',
    section: 'effect',
    category: 'Scroll Animations',
    tags: ['scroll', 'progress', 'reveal', 'overflow'],
    cssProperties: ['transform', 'scaleX', 'overflow-y'],
    popularity: 85,
    createdAt: '2026-12-06',
    html: `<div class="scroll-box">
  <div class="scroll-bar" id="scrollBar"></div>
  <div class="scroll-body" id="scrollBody">
    <div class="scroll-item">01 — Scroll inside this panel</div>
    <div class="scroll-item">02 — Header tracks progress</div>
    <div class="scroll-item">03 — Smooth CSS layout</div>
    <div class="scroll-item">04 — End of scroll region</div>
  </div>
</div>`,
    css: `.scroll-box {
  width: 280px;
  height: 170px;
  border-radius: 14px;
  border: 1px solid #cbd5e1;
  background: #ffffff;
  overflow: hidden;
  display: flex;
  flex-direction: column;
}
.scroll-bar {
  height: 4px;
  background: linear-gradient(90deg, #0ea5e9, #10b981);
  transform-origin: left center;
  transform: scaleX(0.15);
}
.scroll-body {
  flex: 1;
  overflow-y: auto;
  padding: 12px;
  display: flex;
  flex-direction: column;
  gap: 10px;
}
.scroll-item {
  padding: 18px 14px;
  border-radius: 10px;
  background: #f1f5f9;
  font-size: 12.5px;
  font-weight: 600;
  color: #1e293b;
}`,
    js: `const body = document.getElementById('scrollBody');
const bar = document.getElementById('scrollBar');
body?.addEventListener('scroll', () => {
  const max = body.scrollHeight - body.clientHeight;
  const pct = max > 0 ? body.scrollTop / max : 0;
  if (bar) bar.style.transform = \`scaleX(\${Math.max(0.08, pct)})\`;
});`,
  },

  // 10. Image Effects
  {
    id: 'fx-image-zoom-caption',
    name: 'Ken Burns Hover Zoom & Caption',
    description: 'Smooth image scale inside overflow container paired with gradient scrim caption reveal.',
    section: 'effect',
    category: 'Image Effects',
    tags: ['image', 'zoom', 'hover', 'overlay'],
    cssProperties: ['object-fit', 'transform', 'overflow', 'linear-gradient'],
    popularity: 87,
    createdAt: '2026-12-04',
    html: `<figure class="img-frame">
  <div class="img-art"></div>
  <figcaption class="img-cap">
    <strong>Coastal Horizon</strong>
    <span>Hover scale(1.08)</span>
  </figcaption>
</figure>`,
    css: `.img-frame {
  position: relative;
  width: 260px;
  height: 165px;
  margin: 0;
  border-radius: 14px;
  overflow: hidden;
  cursor: pointer;
}
.img-art {
  width: 100%;
  height: 100%;
  background:
    radial-gradient(circle at 75% 25%, #fde68a 0%, transparent 32%),
    linear-gradient(180deg, #0ea5e9 0%, #38bdf8 48%, #0f766e 100%);
  transition: transform 0.6s cubic-bezier(0.22, 1, 0.36, 1);
}
.img-frame:hover .img-art {
  transform: scale(1.1);
}
.img-cap {
  position: absolute;
  inset: auto 0 0 0;
  padding: 28px 14px 12px;
  background: linear-gradient(transparent, rgba(15, 23, 42, 0.78));
  color: #ffffff;
  display: flex;
  flex-direction: column;
  gap: 2px;
}
.img-cap strong { font-size: 14px; }
.img-cap span { font-size: 11px; opacity: 0.85; }`,
  },

  // 11. Transitions & Keyframes
  {
    id: 'fx-keyframes-elastic-badge',
    name: 'Spring Keyframe Pulse Ping',
    description: 'Layered radar ping animation using cubic-bezier keyframes and opacity decay.',
    section: 'effect',
    category: 'Transitions & Keyframes',
    tags: ['keyframes', 'pulse', 'status', 'bezier'],
    cssProperties: ['@keyframes', 'animation', 'transform', 'opacity'],
    popularity: 82,
    createdAt: '2026-12-02',
    html: `<div class="status-pill">
  <span class="ping-dot"><i></i></span>
  <span>Systems Operational</span>
</div>`,
    css: `.status-pill {
  display: inline-flex;
  align-items: center;
  gap: 10px;
  padding: 10px 18px;
  border-radius: 999px;
  border: 1px solid #cbd5e1;
  background: #ffffff;
  font-size: 13px;
  font-weight: 600;
  color: #0f172a;
}
.ping-dot {
  position: relative;
  width: 10px;
  height: 10px;
  border-radius: 50%;
  background: #10b981;
}
.ping-dot i {
  position: absolute;
  inset: 0;
  border-radius: 50%;
  background: #10b981;
  animation: radarPing 1.8s cubic-bezier(0, 0, 0.2, 1) infinite;
}
@keyframes radarPing {
  75%, 100% { transform: scale(2.6); opacity: 0; }
}`,
  },

  // 12. Magnetic Effects
  {
    id: 'fx-magnetic-button',
    name: 'Magnetic Pointer Attraction Button',
    description: 'Button subtly pulls toward cursor position and snaps back elastically on mouse leave.',
    section: 'effect',
    category: 'Magnetic Effects',
    tags: ['magnetic', 'button', 'interactive', 'transform'],
    cssProperties: ['transform', 'transition', 'cubic-bezier'],
    popularity: 92,
    createdAt: '2026-12-10',
    featured: true,
    html: `<button class="mag-btn" id="magBtn">Hover &amp; Pull</button>`,
    css: `.mag-btn {
  padding: 14px 28px;
  border-radius: 999px;
  border: 1px solid #0f172a;
  background: #0f172a;
  color: #ffffff;
  font-size: 14px;
  font-weight: 600;
  cursor: pointer;
  transition: transform 0.35s cubic-bezier(0.22, 1, 0.36, 1), background 0.2s ease;
}
.mag-btn:hover {
  background: #0284c7;
  border-color: #0284c7;
}`,
    js: `const mag = document.getElementById('magBtn');
if (mag) {
  mag.addEventListener('mousemove', (e) => {
    const r = mag.getBoundingClientRect();
    const dx = (e.clientX - (r.left + r.width / 2)) * 0.35;
    const dy = (e.clientY - (r.top + r.height / 2)) * 0.35;
    mag.style.transform = \`translate(\${dx}px, \${dy}px)\`;
  });
  mag.addEventListener('mouseleave', () => {
    mag.style.transform = 'translate(0px, 0px)';
  });
}`,
  },

  // 13. Spotlight Effects
  {
    id: 'fx-spotlight-radial-card',
    name: 'Cursor Radial Spotlight Card',
    description: 'Tracks mouse coordinates into CSS custom properties to illuminate card surface.',
    section: 'effect',
    category: 'Spotlight Effects',
    tags: ['spotlight', 'radial-gradient', 'css-variables', 'hover'],
    cssProperties: ['--x', '--y', 'radial-gradient', 'opacity'],
    popularity: 94,
    createdAt: '2026-12-13',
    featured: true,
    previewBg: '#090d16',
    html: `<div class="spot-card" id="spotCard">
  <span class="spot-tag">SPOTLIGHT</span>
  <h3>Dynamic Luminance</h3>
  <p>Move cursor across this panel to trace the radial light cone.</p>
</div>`,
    css: `.spot-card {
  position: relative;
  width: 280px;
  padding: 22px;
  border-radius: 16px;
  background: #111827;
  border: 1px solid rgba(255,255,255,0.12);
  color: #f8fafc;
  overflow: hidden;
  --x: 50%;
  --y: 50%;
}
.spot-card::before {
  content: "";
  position: absolute;
  inset: 0;
  background: radial-gradient(220px circle at var(--x) var(--y), rgba(56, 189, 248, 0.28), transparent 70%);
  opacity: 0;
  transition: opacity 0.25s ease;
  pointer-events: none;
}
.spot-card:hover::before { opacity: 1; }
.spot-tag { font-size: 10px; font-weight: 700; letter-spacing: 0.12em; color: #38bdf8; }
.spot-card h3 { margin: 8px 0 6px; font-size: 17px; position: relative; }
.spot-card p { margin: 0; font-size: 12.5px; color: #94a3b8; line-height: 1.5; position: relative; }`,
    js: `const sc = document.getElementById('spotCard');
sc?.addEventListener('mousemove', (e) => {
  const r = sc.getBoundingClientRect();
  sc.style.setProperty('--x', \`\${e.clientX - r.left}px\`);
  sc.style.setProperty('--y', \`\${e.clientY - r.top}px\`);
});`,
  },

  // 14. Glitch Effects
  {
    id: 'fx-glitch-rgb-slice',
    name: 'Chromatic RGB Slice Glitch',
    description: 'Dual pseudo-element clip-path slicing with cyan/magenta offset keyframes.',
    section: 'effect',
    category: 'Glitch Effects',
    tags: ['glitch', 'clip-path', 'pseudo-elements', 'rgb'],
    cssProperties: ['clip-path', '::before', '::after', 'animation'],
    popularity: 86,
    createdAt: '2026-12-08',
    previewBg: '#090d16',
    html: `<div class="glitch" data-text="CSS VAULT">CSS VAULT</div>`,
    css: `.glitch {
  position: relative;
  font-family: "Space Grotesk", sans-serif;
  font-size: 34px;
  font-weight: 700;
  color: #ffffff;
  letter-spacing: 0.04em;
}
.glitch::before,
.glitch::after {
  content: attr(data-text);
  position: absolute;
  inset: 0;
}
.glitch::before {
  color: #22d3ee;
  animation: glitchA 2.2s infinite linear alternate-reverse;
}
.glitch::after {
  color: #f43f5e;
  animation: glitchB 1.8s infinite linear alternate-reverse;
}
@keyframes glitchA {
  0% { clip-path: inset(10% 0 70% 0); transform: translate(-2px, 0); }
  50% { clip-path: inset(45% 0 25% 0); transform: translate(2px, -1px); }
  100% { clip-path: inset(75% 0 5% 0); transform: translate(-1px, 1px); }
}
@keyframes glitchB {
  0% { clip-path: inset(65% 0 10% 0); transform: translate(2px, 0); }
  50% { clip-path: inset(20% 0 55% 0); transform: translate(-2px, 1px); }
  100% { clip-path: inset(5% 0 80% 0); transform: translate(1px, -1px); }
}`,
  },

  // 15. SVG Animations
  {
    id: 'fx-svg-stroke-draw',
    name: 'SVG Stroke Dasharray Draw',
    description: 'Vector path self-drawing animation powered by stroke-dasharray and stroke-dashoffset.',
    section: 'effect',
    category: 'SVG Animations',
    tags: ['svg', 'stroke-dasharray', 'stroke-dashoffset', 'vector'],
    cssProperties: ['stroke-dasharray', 'stroke-dashoffset', 'animation'],
    popularity: 85,
    createdAt: '2026-12-06',
    html: `<svg class="draw-svg" viewBox="0 0 200 70" width="220" height="77" fill="none">
  <path class="draw-path" d="M12 48 C 42 10, 74 62, 104 28 S 160 12, 188 42" stroke="#0284c7" stroke-width="4" stroke-linecap="round"/>
  <circle class="draw-dot" cx="188" cy="42" r="5" fill="#10b981"/>
</svg>`,
    css: `.draw-path {
  stroke-dasharray: 280;
  stroke-dashoffset: 280;
  animation: drawLine 2.4s ease-in-out infinite alternate;
}
.draw-dot {
  animation: pulseDot 2.4s ease-in-out infinite alternate;
}
@keyframes drawLine {
  0% { stroke-dashoffset: 280; }
  80%, 100% { stroke-dashoffset: 0; }
}
@keyframes pulseDot {
  0%, 70% { opacity: 0; transform: scale(0.4); transform-origin: 188px 42px; }
  100% { opacity: 1; transform: scale(1); transform-origin: 188px 42px; }
}`,
  },

  // 16. Particle Effects
  {
    id: 'fx-particles-canvas-constellation',
    name: 'Ambient Particle Constellation',
    description: 'Lightweight HTML5 Canvas floating particle system with soft proximity lines.',
    section: 'effect',
    category: 'Particle Effects',
    tags: ['particles', 'canvas', 'network', 'ambient'],
    cssProperties: ['border-radius', 'overflow', 'background'],
    popularity: 90,
    createdAt: '2026-12-11',
    previewBg: '#0f172a',
    html: `<div class="particle-box">
  <canvas id="particleCanvas" width="280" height="160"></canvas>
  <span class="particle-label">Live Particle Mesh</span>
</div>`,
    css: `.particle-box {
  position: relative;
  width: 280px;
  height: 160px;
  border-radius: 16px;
  overflow: hidden;
  background: #0f172a;
  border: 1px solid rgba(255,255,255,0.12);
}
#particleCanvas { display: block; width: 100%; height: 100%; }
.particle-label {
  position: absolute;
  bottom: 10px;
  left: 12px;
  font-size: 11px;
  font-weight: 600;
  color: #bae6fd;
  pointer-events: none;
}`,
    js: `const canvas = document.getElementById('particleCanvas');
const ctx = canvas?.getContext('2d');
if (ctx && canvas) {
  const pts = Array.from({ length: 22 }, () => ({
    x: Math.random() * canvas.width,
    y: Math.random() * canvas.height,
    vx: (Math.random() - 0.5) * 0.8,
    vy: (Math.random() - 0.5) * 0.8,
  }));
  function draw() {
    ctx.clearRect(0, 0, canvas.width, canvas.height);
    for (let i = 0; i < pts.length; i++) {
      const p = pts[i];
      p.x += p.vx; p.y += p.vy;
      if (p.x < 0 || p.x > canvas.width) p.vx *= -1;
      if (p.y < 0 || p.y > canvas.height) p.vy *= -1;
      ctx.fillStyle = '#38bdf8';
      ctx.beginPath();
      ctx.arc(p.x, p.y, 2, 0, Math.PI * 2);
      ctx.fill();
      for (let j = i + 1; j < pts.length; j++) {
        const q = pts[j];
        const d = Math.hypot(p.x - q.x, p.y - q.y);
        if (d < 65) {
          ctx.strokeStyle = \`rgba(167, 243, 208, \${1 - d / 65})\`;
          ctx.lineWidth = 0.8;
          ctx.beginPath();
          ctx.moveTo(p.x, p.y);
          ctx.lineTo(q.x, q.y);
          ctx.stroke();
        }
      }
    }
    requestAnimationFrame(draw);
  }
  draw();
}`,
  },

  // 17. Marquee Animations
  {
    id: 'fx-marquee-infinite-strip',
    name: 'Seamless Dual-Track Marquee',
    description: 'Edge-masked horizontal infinite marquee that pauses smoothly on hover.',
    section: 'effect',
    category: 'Marquee Animations',
    tags: ['marquee', 'scroll', 'infinite', 'mask-image'],
    cssProperties: ['animation', 'mask-image', 'translateX', 'animation-play-state'],
    popularity: 89,
    createdAt: '2026-12-10',
    html: `<div class="marquee-wrap">
  <div class="marquee-track">
    <span>FLEXBOX</span><span>CSS GRID</span><span>KEYFRAMES</span><span>CLIP-PATH</span><span>VARIABLES</span>
    <span>FLEXBOX</span><span>CSS GRID</span><span>KEYFRAMES</span><span>CLIP-PATH</span><span>VARIABLES</span>
  </div>
</div>`,
    css: `.marquee-wrap {
  width: 290px;
  overflow: hidden;
  padding: 12px 0;
  mask-image: linear-gradient(90deg, transparent, #000 14%, #000 86%, transparent);
  -webkit-mask-image: linear-gradient(90deg, transparent, #000 14%, #000 86%, transparent);
}
.marquee-track {
  display: flex;
  gap: 12px;
  width: max-content;
  animation: marqueeLoop 12s linear infinite;
}
.marquee-wrap:hover .marquee-track {
  animation-play-state: paused;
}
.marquee-track span {
  padding: 6px 14px;
  border-radius: 999px;
  background: #f1f5f9;
  border: 1px solid #cbd5e1;
  font-size: 11px;
  font-weight: 700;
  color: #0f172a;
}
@keyframes marqueeLoop {
  from { transform: translateX(0); }
  to { transform: translateX(-50%); }
}`,
  },

  // 18. Morphing Shapes
  {
    id: 'fx-morph-organic-blob',
    name: 'Organic Border-Radius Morph',
    description: '8-value elliptical border-radius keyframes creating fluid organic shape morphing.',
    section: 'effect',
    category: 'Morphing Shapes',
    tags: ['morph', 'blob', 'border-radius', 'keyframes'],
    cssProperties: ['border-radius', '@keyframes', 'animation'],
    popularity: 84,
    createdAt: '2026-12-03',
    html: `<div class="morph-blob"></div>`,
    css: `.morph-blob {
  width: 130px;
  height: 130px;
  background: linear-gradient(135deg, #38bdf8 0%, #34d399 100%);
  border-radius: 60% 40% 30% 70% / 60% 30% 70% 40%;
  animation: blobMorph 6s ease-in-out infinite;
  box-shadow: 0 18px 34px -12px rgba(14, 165, 233, 0.45);
}
@keyframes blobMorph {
  0%, 100% { border-radius: 60% 40% 30% 70% / 60% 30% 70% 40%; transform: rotate(0deg); }
  50% { border-radius: 30% 60% 70% 40% / 50% 60% 30% 60%; transform: rotate(18deg) scale(1.04); }
}`,
  },

  // 19. Animated Borders
  {
    id: 'fx-border-conic-beam',
    name: 'Rotating Conic Border Beam',
    description: 'Illuminated light beam orbiting the card perimeter via @property angle rotation.',
    section: 'effect',
    category: 'Animated Borders',
    tags: ['border', 'conic-gradient', '@property', 'beam'],
    cssProperties: ['@property', 'conic-gradient', 'animation', 'inset'],
    popularity: 95,
    createdAt: '2026-12-14',
    featured: true,
    previewBg: '#0b1120',
    html: `<div class="beam-card">
  <div class="beam-inner">
    <span>ANIMATED BORDER</span>
    <h3>Conic Light Beam</h3>
  </div>
</div>`,
    css: `@property --angle {
  syntax: "<angle>";
  initial-value: 0deg;
  inherits: false;
}
.beam-card {
  position: relative;
  width: 260px;
  padding: 2px;
  border-radius: 16px;
  background: conic-gradient(from var(--angle), transparent 65%, #38bdf8 85%, #a7f3d0 100%);
  animation: rotateBeam 3.2s linear infinite;
}
.beam-inner {
  background: #0f172a;
  border-radius: 14px;
  padding: 22px;
  color: #f8fafc;
}
.beam-inner span { font-size: 10px; font-weight: 700; letter-spacing: 0.12em; color: #7dd3fc; }
.beam-inner h3 { margin: 8px 0 0; font-size: 18px; }
@keyframes rotateBeam {
  to { --angle: 360deg; }
}`,
  },

  // 20. Parallax Effects
  {
    id: 'fx-parallax-depth-layers',
    name: 'Multi-Plane Pointer Parallax',
    description: 'Three depth layers translate at proportional velocities for tactile depth perception.',
    section: 'effect',
    category: 'Parallax Effects',
    tags: ['parallax', 'depth', 'layers', 'interactive'],
    cssProperties: ['transform', 'translate3d', 'transition'],
    popularity: 88,
    createdAt: '2026-12-09',
    html: `<div class="px-stage" id="pxStage">
  <div class="px-layer px-back" data-depth="10"></div>
  <div class="px-layer px-mid" data-depth="24">LAYERED DEPTH</div>
  <div class="px-layer px-front" data-depth="40">Move Cursor</div>
</div>`,
    css: `.px-stage {
  position: relative;
  width: 280px;
  height: 160px;
  border-radius: 16px;
  background: #0f172a;
  overflow: hidden;
  display: grid;
  place-items: center;
}
.px-layer {
  position: absolute;
  transition: transform 0.15s ease-out;
}
.px-back {
  width: 170px; height: 170px;
  border-radius: 50%;
  background: radial-gradient(circle, rgba(56,189,248,0.45), transparent 70%);
}
.px-mid {
  font-family: "Space Grotesk", sans-serif;
  font-size: 20px;
  font-weight: 700;
  color: rgba(255,255,255,0.22);
  letter-spacing: 0.08em;
}
.px-front {
  padding: 10px 18px;
  border-radius: 12px;
  background: #ffffff;
  color: #0f172a;
  font-size: 13px;
  font-weight: 700;
  box-shadow: 0 12px 24px rgba(0,0,0,0.3);
}`,
    js: `const stage = document.getElementById('pxStage');
const layers = stage?.querySelectorAll('.px-layer');
stage?.addEventListener('mousemove', (e) => {
  const r = stage.getBoundingClientRect();
  const x = (e.clientX - r.left) / r.width - 0.5;
  const y = (e.clientY - r.top) / r.height - 0.5;
  layers?.forEach((el) => {
    const d = Number(el.getAttribute('data-depth') || 20);
    el.style.transform = \`translate3d(\${x * d}px, \${y * d}px, 0)\`;
  });
});`,
  },

  // 21. Mask Effects
  {
    id: 'fx-mask-radial-spotlight',
    name: 'CSS Mask Gradient Fade',
    description: 'Uses CSS mask-image to feather striped graphic geometry smoothly into transparency.',
    section: 'effect',
    category: 'Mask Effects',
    tags: ['mask-image', 'gradient', 'alpha', 'pattern'],
    cssProperties: ['mask-image', 'repeating-linear-gradient', '-webkit-mask-image'],
    popularity: 80,
    createdAt: '2026-12-01',
    html: `<div class="mask-card">
  <div class="mask-stripes"></div>
  <span class="mask-text">Radial Mask Feather</span>
</div>`,
    css: `.mask-card {
  position: relative;
  width: 270px;
  height: 150px;
  border-radius: 16px;
  border: 1px solid #cbd5e1;
  background: #ffffff;
  display: grid;
  place-items: center;
  overflow: hidden;
}
.mask-stripes {
  position: absolute;
  inset: 0;
  background: repeating-linear-gradient(
    -45deg,
    #38bdf8,
    #38bdf8 8px,
    transparent 8px,
    transparent 16px
  );
  mask-image: radial-gradient(circle at center, #000 10%, transparent 78%);
  -webkit-mask-image: radial-gradient(circle at center, #000 10%, transparent 78%);
}
.mask-text {
  position: relative;
  padding: 6px 14px;
  border-radius: 999px;
  background: #ffffff;
  border: 1px solid #e2e8f0;
  font-size: 12px;
  font-weight: 700;
  color: #0f172a;
}`,
  },

  // 22. Blend Modes
  {
    id: 'fx-blend-difference-type',
    name: 'Mix-Blend-Mode Difference Inversion',
    description: 'Moving geometric backdrop inverts overlaid typography automatically using mix-blend-mode.',
    section: 'effect',
    category: 'Blend Modes',
    tags: ['mix-blend-mode', 'difference', 'typography', 'contrast'],
    cssProperties: ['mix-blend-mode', 'animation', 'transform'],
    popularity: 83,
    createdAt: '2026-12-04',
    html: `<div class="blend-stage">
  <div class="blend-block"></div>
  <h3 class="blend-type">INVERT</h3>
</div>`,
    css: `.blend-stage {
  position: relative;
  width: 270px;
  height: 150px;
  border-radius: 16px;
  background: #ffffff;
  border: 1px solid #e2e8f0;
  overflow: hidden;
  display: grid;
  place-items: center;
}
.blend-block {
  position: absolute;
  width: 140px;
  height: 140px;
  border-radius: 50%;
  background: #0f172a;
  animation: sweepDisc 3.8s ease-in-out infinite alternate;
}
.blend-type {
  position: relative;
  margin: 0;
  font-family: "Space Grotesk", sans-serif;
  font-size: 38px;
  font-weight: 700;
  color: #ffffff;
  mix-blend-mode: difference;
  letter-spacing: 0.08em;
}
@keyframes sweepDisc {
  from { transform: translateX(-65px); }
  to { transform: translateX(65px); }
}`,
  },

  // 23. Custom Scrollbars
  {
    id: 'fx-scrollbar-styled-rail',
    name: 'Sleek Coastal Custom Scrollbar',
    description: 'Styled WebKit and standard scrollbar-color rail inside a crisp specification list.',
    section: 'effect',
    category: 'Custom Scrollbars',
    tags: ['scrollbar', 'overflow', 'webkit-scrollbar', 'ui'],
    cssProperties: ['scrollbar-width', 'scrollbar-color', '::-webkit-scrollbar'],
    popularity: 81,
    createdAt: '2026-12-02',
    html: `<div class="custom-scroll-box">
  <p><strong>01. Track Rail</strong> — Styled with subtle pastel tint.</p>
  <p><strong>02. Pill Thumb</strong> — Rounds smoothly with hover feedback.</p>
  <p><strong>03. Standard Fallback</strong> — Uses scrollbar-color &amp; scrollbar-width.</p>
  <p><strong>04. Clean Spacing</strong> — Scroll right edge to test.</p>
  <p><strong>05. Cross-Browser</strong> — Works in Chromium, Firefox, Safari.</p>
</div>`,
    css: `.custom-scroll-box {
  width: 280px;
  height: 150px;
  padding: 14px;
  border-radius: 14px;
  border: 1px solid #cbd5e1;
  background: #ffffff;
  overflow-y: auto;
  scrollbar-width: thin;
  scrollbar-color: #38bdf8 #f1f5f9;
}
.custom-scroll-box::-webkit-scrollbar { width: 8px; }
.custom-scroll-box::-webkit-scrollbar-track {
  background: #f1f5f9;
  border-radius: 999px;
}
.custom-scroll-box::-webkit-scrollbar-thumb {
  background: #7dd3fc;
  border-radius: 999px;
  border: 2px solid #f1f5f9;
}
.custom-scroll-box::-webkit-scrollbar-thumb:hover { background: #0284c7; }
.custom-scroll-box p {
  margin: 0 0 10px;
  font-size: 12.5px;
  line-height: 1.5;
  color: #334155;
}`,
  },

  // 24. Reveal Animations
  {
    id: 'fx-reveal-curtain-clip',
    name: 'Clip-Path Curtain Reveal',
    description: 'Smooth geometric curtain wipe using animated polygon clip-path keyframes.',
    section: 'effect',
    category: 'Reveal Animations',
    tags: ['reveal', 'clip-path', 'curtain', 'animation'],
    cssProperties: ['clip-path', 'animation', '@keyframes'],
    popularity: 86,
    createdAt: '2026-12-07',
    html: `<div class="curtain-box">
  <div class="curtain-card">Revealed Layout</div>
</div>`,
    css: `.curtain-box {
  width: 260px;
  height: 140px;
  border-radius: 14px;
  background: #f1f5f9;
  display: grid;
  place-items: center;
  padding: 12px;
}
.curtain-card {
  width: 100%;
  height: 100%;
  border-radius: 10px;
  background: linear-gradient(135deg, #0284c7, #0d9488);
  color: #ffffff;
  font-family: "Space Grotesk", sans-serif;
  font-size: 18px;
  font-weight: 700;
  display: grid;
  place-items: center;
  animation: curtainWipe 2.8s cubic-bezier(0.77, 0, 0.175, 1) infinite alternate;
}
@keyframes curtainWipe {
  0% { clip-path: inset(0 100% 0 0 round 10px); }
  50%, 100% { clip-path: inset(0 0 0 0 round 10px); }
}`,
  },

  // 25. Image Distortion Effects
  {
    id: 'fx-distortion-svg-ripple',
    name: 'SVG Turbulence Wave Distortion',
    description: 'Applies an animated SVG feTurbulence displacement filter on hover for liquid distortion.',
    section: 'effect',
    category: 'Image Distortion Effects',
    tags: ['distortion', 'svg-filter', 'feTurbulence', 'liquid'],
    cssProperties: ['filter', 'url(#rippleFilter)', 'transition'],
    popularity: 88,
    createdAt: '2026-12-12',
    html: `<svg width="0" height="0" style="position:absolute">
  <filter id="rippleFilter">
    <feTurbulence id="turb" type="fractalNoise" baseFrequency="0.02 0.04" numOctaves="2" result="noise"/>
    <feDisplacementMap in="SourceGraphic" in2="noise" scale="14" xChannelSelector="R" yChannelSelector="G"/>
  </filter>
</svg>
<div class="distort-card">
  <div class="distort-art">HOVER LIQUID</div>
</div>`,
    css: `.distort-card {
  width: 260px;
  height: 150px;
  border-radius: 16px;
  overflow: hidden;
  cursor: pointer;
}
.distort-art {
  width: 100%;
  height: 100%;
  display: grid;
  place-items: center;
  font-family: "Space Grotesk", sans-serif;
  font-weight: 700;
  font-size: 18px;
  color: #ffffff;
  background: linear-gradient(135deg, #0ea5e9, #6366f1, #14b8a6);
  transition: filter 0.35s ease, transform 0.35s ease;
}
.distort-card:hover .distort-art {
  filter: url(#rippleFilter);
  transform: scale(1.04);
}`,
  },
];
