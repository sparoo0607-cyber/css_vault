import { StarterTemplate } from '../types/vault';

export const STARTER_TEMPLATES: StarterTemplate[] = [
  {
    id: 'coastal-card',
    name: 'Coastal Editorial Card',
    description: 'Clean white card with seafoam badge and interactive JS counter.',
    tag: 'Starter',
    html: `<section class="coastal-card">
  <span class="pill">CSS VAULT</span>
  <h2>Coastal Editorial Card</h2>
  <p>Edit HTML, CSS, or JavaScript on the left to inspect changes live in this isolated viewport.</p>
  <button class="cta-btn" id="pingBtn">Explore Interaction</button>
</section>`,
    css: `.coastal-card {
  max-width: 400px;
  padding: 28px;
  background: #ffffff;
  border: 1px solid #e8eeee;
  border-radius: 14px;
  box-shadow: 0 8px 24px -12px rgba(21, 21, 21, 0.08);
  transition: transform 0.25s ease, border-color 0.25s ease;
}

.coastal-card:hover {
  transform: translateY(-3px);
  border-color: #85d1db;
}

.pill {
  display: inline-block;
  padding: 4px 10px;
  font-size: 11px;
  font-weight: 600;
  letter-spacing: 0.06em;
  background: #c9fdf2;
  color: #151515;
  border-radius: 999px;
  margin-bottom: 14px;
}

.coastal-card h2 {
  margin: 0 0 8px;
  font-family: "Space Grotesk", sans-serif;
  font-size: 22px;
  color: #151515;
}

.coastal-card p {
  margin: 0 0 20px;
  font-size: 14px;
  line-height: 1.6;
  color: #666666;
}

.cta-btn {
  padding: 10px 18px;
  border: 1px solid #85d1db;
  background: #b3ebf2;
  color: #151515;
  font-weight: 600;
  font-size: 13px;
  border-radius: 8px;
  cursor: pointer;
}

.cta-btn:hover {
  background: #85d1db;
}`,
    js: `const btn = document.getElementById('pingBtn');
if (btn) {
  let clicks = 0;
  btn.addEventListener('click', () => {
    clicks += 1;
    btn.textContent = \`Clicked \${clicks} time\${clicks === 1 ? '' : 's'}\`;
  });
}`,
  },
  {
    id: 'bento-grid',
    name: 'Responsive Bento Grid',
    description: 'Modern 3-column CSS Grid layout with featured span tile.',
    tag: 'Layout',
    html: `<div class="bento">
  <article class="tile wide">
    <span>FEATURED GRID</span>
    <h3>CSS Grid Bento Architecture</h3>
    <p>Asymmetric responsive tiles built with grid-template-columns and auto-fit.</p>
  </article>
  <article class="tile mint"><h4>Tokens</h4><p>4px base spacing</p></article>
  <article class="tile aqua"><h4>Speed</h4><p>Zero runtime overhead</p></article>
  <article class="tile"><h4>Export</h4><p>One-click ZIP archive</p></article>
</div>`,
    css: `.bento {
  width: 100%;
  max-width: 640px;
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(170px, 1fr));
  gap: 12px;
}

.tile {
  padding: 20px;
  border-radius: 16px;
  background: #ffffff;
  border: 1px solid #e8eeee;
}

.tile.wide {
  grid-column: 1 / -1;
  background: #f7faf9;
}

.tile.mint { background: #c9fdf2; border-color: #b6f2d1; }
.tile.aqua { background: #b3ebf2; border-color: #85d1db; }
.tile span { font-size: 11px; font-weight: 700; letter-spacing: 0.08em; color: #0e7490; }
.tile h3, .tile h4 { margin: 6px 0; font-family: "Space Grotesk", sans-serif; }
.tile p { margin: 0; font-size: 13px; color: #555555; }`,
    js: '',
  },
  {
    id: 'glass-stage',
    name: 'Glassmorphism Stage',
    description: 'Backdrop blur card floating above chromatic radial orbs.',
    tag: 'Effect',
    html: `<div class="stage">
  <div class="blob a"></div>
  <div class="blob b"></div>
  <div class="glass">
    <span>GLASSMORPHISM</span>
    <h3>Frosted Acrylic</h3>
    <p>Backdrop-filter blur combined with 1px specular border highlights.</p>
  </div>
</div>`,
    css: `body {
  background: #0f172a !important;
}
.stage {
  position: relative;
  width: 340px;
  height: 220px;
  display: grid;
  place-items: center;
}
.blob {
  position: absolute;
  border-radius: 50%;
}
.blob.a { width: 120px; height: 120px; background: #38bdf8; top: 10px; left: 10px; }
.blob.b { width: 110px; height: 110px; background: #34d399; bottom: 10px; right: 15px; }
.glass {
  position: relative;
  padding: 24px;
  width: 280px;
  border-radius: 18px;
  background: rgba(255, 255, 255, 0.14);
  backdrop-filter: blur(16px);
  border: 1px solid rgba(255, 255, 255, 0.28);
  color: #ffffff;
}
.glass span { font-size: 10px; font-weight: 700; letter-spacing: 0.12em; color: #a5f3fc; }
.glass h3 { margin: 8px 0 6px; }
.glass p { margin: 0; font-size: 13px; color: rgba(255, 255, 255, 0.82); }`,
    js: '',
  },
  {
    id: 'interactive-tabs',
    name: 'Interactive Tab Switcher',
    description: 'Accessible multi-panel tabs powered by vanilla JavaScript.',
    tag: 'Interactive',
    html: `<div class="tab-shell">
  <div class="tab-list">
    <button class="t-btn active" data-index="0">Overview</button>
    <button class="t-btn" data-index="1">Tokens</button>
    <button class="t-btn" data-index="2">Export</button>
  </div>
  <div class="tab-content" id="panel">
    Clean modular structure ready for rapid prototyping.
  </div>
</div>`,
    css: `.tab-shell {
  width: 340px;
  padding: 16px;
  border-radius: 16px;
  border: 1px solid #e8eeee;
  background: #ffffff;
}
.tab-list {
  display: grid;
  grid-template-columns: repeat(3, 1fr);
  gap: 6px;
  padding: 5px;
  border-radius: 12px;
  background: #f7faf9;
}
.t-btn {
  padding: 8px;
  border: none;
  border-radius: 8px;
  background: transparent;
  font-weight: 600;
  font-size: 13px;
  color: #666666;
  cursor: pointer;
}
.t-btn.active {
  background: #b3ebf2;
  color: #151515;
}
.tab-content {
  padding: 16px 6px 6px;
  font-size: 13.5px;
  line-height: 1.5;
  color: #334155;
}`,
    js: `const texts = [
  'Clean modular structure ready for rapid prototyping.',
  'Soft Aqua #B3EBF2, Ocean #85D1DB, Mint #B6F2D1, Seafoam #C9FDF2.',
  'Click Export ZIP anytime to download index.html, styles.css, and script.js.'
];
document.querySelectorAll('.t-btn').forEach((btn) => {
  btn.addEventListener('click', () => {
    document.querySelectorAll('.t-btn').forEach((b) => b.classList.remove('active'));
    btn.classList.add('active');
    const panel = document.getElementById('panel');
    if (panel) panel.textContent = texts[Number(btn.dataset.index)] || '';
  });
});`,
  },
];
