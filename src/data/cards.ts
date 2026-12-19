import { Snippet } from '../types/vault';

interface CardTemplate {
  id: string;
  name: string;
  desc: string;
  tags: string[];
  props: string[];
  bg?: string;
  popularity: number;
  featured?: boolean;
  html: string;
  css: string;
  js?: string;
}

const CURATED_CARDS: CardTemplate[] = [
  {
    id: 'card-001',
    name: 'Editorial Article Card',
    desc: 'Minimalist white article card with category pill, date, and clean hairline border.',
    tags: ['card', 'article', 'editorial'],
    props: ['border-radius', 'box-shadow', 'transition'],
    popularity: 94,
    featured: true,
    html: `<article class="ed-card">
  <span class="ed-pill">Typography</span>
  <h3>Fluid Type Scales with clamp()</h3>
  <p>Build responsive headings without extra media queries using CSS math functions.</p>
  <div class="ed-meta"><span>5 min read</span><span>→</span></div>
</article>`,
    css: `.ed-card{width:270px;padding:20px;border-radius:14px;background:#fff;border:1px solid #e2e8f0;transition:border-color .2s,transform .2s;cursor:pointer;}
.ed-card:hover{border-color:#0ea5e9;transform:translateY(-3px);}
.ed-pill{display:inline-block;padding:3px 10px;border-radius:999px;background:#e0f2fe;color:#0369a1;font-size:11px;font-weight:600;}
.ed-card h3{margin:12px 0 6px;font-size:16px;color:#0f172a;}
.ed-card p{margin:0 0 14px;font-size:12.5px;line-height:1.5;color:#64748b;}
.ed-meta{display:flex;justify-content:space-between;font-size:12px;font-weight:600;color:#0f172a;padding-top:10px;border-top:1px solid #f1f5f9;}`,
  },
  {
    id: 'card-002',
    name: 'Metric KPI Stat Card',
    desc: 'Dashboard metric card showing live delta badge and clean sparkline bar.',
    tags: ['card', 'kpi', 'analytics'],
    props: ['display: flex', 'border-radius', 'gap'],
    popularity: 92,
    featured: true,
    html: `<div class="kpi-card">
  <div class="kpi-top"><span>Active Developers</span><span class="kpi-up">+18.4%</span></div>
  <div class="kpi-val">24,890</div>
  <div class="kpi-bars"><span style="height:40%"></span><span style="height:65%"></span><span style="height:52%"></span><span style="height:85%"></span><span style="height:100%"></span></div>
</div>`,
    css: `.kpi-card{width:250px;padding:18px;border-radius:14px;background:#fff;border:1px solid #e2e8f0;}
.kpi-top{display:flex;justify-content:space-between;align-items:center;font-size:12px;color:#64748b;font-weight:500;}
.kpi-up{padding:2px 8px;border-radius:999px;background:#d1fae5;color:#065f46;font-weight:700;font-size:11px;}
.kpi-val{margin:10px 0 14px;font-size:28px;font-weight:700;color:#0f172a;letter-spacing:-0.02em;}
.kpi-bars{display:flex;align-items:flex-end;gap:6px;height:32px;}
.kpi-bars span{flex:1;border-radius:4px;background:#38bdf8;}`,
  },
  {
    id: 'card-003',
    name: 'Pricing Tier Mini Card',
    desc: 'Focused SaaS plan card with feature checklist and full-width action button.',
    tags: ['card', 'pricing', 'saas'],
    props: ['display: flex', 'flex-direction', 'border'],
    popularity: 91,
    html: `<div class="price-card">
  <div class="pc-head"><span>PRO PLAN</span><strong>$19<small>/mo</small></strong></div>
  <ul><li>✓ Unlimited snippets</li><li>✓ ZIP project export</li><li>✓ Custom CSS themes</li></ul>
  <button>Choose Pro</button>
</div>`,
    css: `.price-card{width:240px;padding:18px;border-radius:14px;background:#fff;border:1.5px solid #0ea5e9;box-shadow:0 12px 24px -14px rgba(14,165,233,.35);}
.pc-head{display:flex;justify-content:space-between;align-items:baseline;margin-bottom:10px;}
.pc-head span{font-size:11px;font-weight:700;color:#0284c7;letter-spacing:.08em;}
.pc-head strong{font-size:24px;color:#0f172a;}
.pc-head small{font-size:12px;color:#64748b;font-weight:500;}
.price-card ul{list-style:none;padding:0;margin:0 0 14px;font-size:12.5px;color:#334155;display:grid;gap:6px;}
.price-card button{width:100%;padding:9px;border:none;border-radius:8px;background:#0f172a;color:#fff;font-weight:600;font-size:13px;cursor:pointer;}`,
  },
  {
    id: 'card-004',
    name: 'Developer Profile Badge Card',
    desc: 'Compact user card with avatar ring, role subtitle, and follow toggle.',
    tags: ['card', 'profile', 'avatar'],
    props: ['display: flex', 'align-items', 'border-radius'],
    popularity: 89,
    html: `<div class="prof-card">
  <div class="prof-av">AK</div>
  <div class="prof-info"><strong>Anya Kapoor</strong><span>CSS Architect</span></div>
  <button class="prof-btn" id="fBtn">Follow</button>
</div>`,
    css: `.prof-card{width:270px;padding:14px 16px;border-radius:14px;background:#fff;border:1px solid #e2e8f0;display:flex;align-items:center;gap:12px;}
.prof-av{width:42px;height:42px;border-radius:50%;background:linear-gradient(135deg,#38bdf8,#34d399);color:#0f172a;font-weight:700;font-size:14px;display:grid;place-items:center;flex-shrink:0;}
.prof-info{flex:1;display:flex;flex-direction:column;}
.prof-info strong{font-size:14px;color:#0f172a;}
.prof-info span{font-size:12px;color:#64748b;}
.prof-btn{padding:6px 12px;border-radius:999px;border:1px solid #cbd5e1;background:#fff;font-size:12px;font-weight:600;cursor:pointer;}
.prof-btn.on{background:#0f172a;color:#fff;border-color:#0f172a;}`,
    js: `const b=document.getElementById('fBtn');b?.addEventListener('click',()=>{const on=b.classList.toggle('on');b.textContent=on?'Following':'Follow';});`,
  },
];

// 50 additional distinct Card styles across 5 structural patterns
const CARD_PALETTES = [
  { name: 'Coastal Aqua', accent: '#0ea5e9', surface: '#ffffff', border: '#e2e8f0', text: '#0f172a', muted: '#64748b', pillBg: '#e0f2fe', pillText: '#0369a1' },
  { name: 'Mint Studio', accent: '#10b981', surface: '#ffffff', border: '#d1fae5', text: '#064e3b', muted: '#475569', pillBg: '#d1fae5', pillText: '#065f46' },
  { name: 'Obsidian Dark', accent: '#38bdf8', surface: '#0f172a', border: '#1e293b', text: '#f8fafc', muted: '#94a3b8', pillBg: '#1e293b', pillText: '#7dd3fc', stage: '#090d16' },
  { name: 'Seafoam Paper', accent: '#0d9488', surface: '#f7faf9', border: '#b6f2d1', text: '#151515', muted: '#666666', pillBg: '#c9fdf2', pillText: '#0f766e' },
  { name: 'Indigo Crisp', accent: '#6366f1', surface: '#ffffff', border: '#e0e7ff', text: '#1e1b4b', muted: '#64748b', pillBg: '#e0e7ff', pillText: '#4338ca' },
  { name: 'Coral Warmth', accent: '#f43f5e', surface: '#ffffff', border: '#ffe4e6', text: '#151515', muted: '#64748b', pillBg: '#ffe4e6', pillText: '#be123c' },
  { name: 'Amber Editorial', accent: '#d97706', surface: '#fffbeb', border: '#fde68a', text: '#1c1917', muted: '#57534e', pillBg: '#fef3c7', pillText: '#92400e' },
  { name: 'Violet Glass', accent: '#a855f7', surface: 'rgba(255,255,255,0.1)', border: 'rgba(255,255,255,0.22)', text: '#ffffff', muted: '#cbd5e1', pillBg: 'rgba(168,85,247,0.25)', pillText: '#e9d5ff', stage: '#1e1b4b' },
  { name: 'Brutalist Ink', accent: '#151515', surface: '#b3ebf2', border: '#151515', text: '#151515', muted: '#334155', pillBg: '#ffffff', pillText: '#151515' },
  { name: 'Slate Minimal', accent: '#334155', surface: '#f8fafc', border: '#cbd5e1', text: '#0f172a', muted: '#64748b', pillBg: '#e2e8f0', pillText: '#1e293b' },
];

const CARD_ARCHETYPES = [
  {
    type: 'Feature Highlight',
    makeHtml: (label: string) => `<div class="c-box"><div class="c-ico">✦</div><h3>${label}</h3><p>Modular layout card with crisp edge contrast and smooth hover elevation.</p></div>`,
    makeCss: (p: (typeof CARD_PALETTES)[number]) => `.c-box{width:250px;padding:18px;border-radius:14px;background:${p.surface};border:1.5px solid ${p.border};color:${p.text};transition:transform .2s,border-color .2s;backdrop-filter:blur(10px);}${p.name === 'Brutalist Ink' ? '.c-box{box-shadow:4px 4px 0 #151515;border-radius:6px;}' : ''}.c-box:hover{transform:translateY(-3px);border-color:${p.accent};}.c-ico{width:34px;height:34px;border-radius:9px;background:${p.pillBg};color:${p.pillText};display:grid;place-items:center;font-weight:700;margin-bottom:10px;}.c-box h3{margin:0 0 6px;font-size:15px;}.c-box p{margin:0;font-size:12px;line-height:1.5;color:${p.muted};}`,
  },
  {
    type: 'Product Snapshot',
    makeHtml: (label: string) => `<div class="c-prod"><div class="c-thumb">UI KIT</div><div class="c-body"><span class="c-tag">${label}</span><div class="c-row"><strong>$29</strong><button>Add</button></div></div></div>`,
    makeCss: (p: (typeof CARD_PALETTES)[number]) => `.c-prod{width:240px;border-radius:14px;overflow:hidden;background:${p.surface};border:1.5px solid ${p.border};color:${p.text};}.c-thumb{height:76px;background:linear-gradient(135deg,${p.accent},${p.pillBg});display:grid;place-items:center;font-weight:800;font-size:13px;letter-spacing:.1em;color:${p.text};}.c-body{padding:12px 14px;}.c-tag{font-size:12px;font-weight:600;display:block;margin-bottom:8px;}.c-row{display:flex;justify-content:space-between;align-items:center;}.c-row button{padding:5px 12px;border-radius:8px;border:none;background:${p.accent};color:#fff;font-size:11.5px;font-weight:600;cursor:pointer;}`,
  },
  {
    type: 'Event Timeline',
    makeHtml: (label: string) => `<div class="c-ev"><span class="c-date">DEC 24 • 10:00</span><h4>${label}</h4><p>Design systems sync &amp; CSS review session.</p></div>`,
    makeCss: (p: (typeof CARD_PALETTES)[number]) => `.c-ev{width:255px;padding:16px 18px;border-radius:12px;background:${p.surface};border:1px solid ${p.border};border-left:4px solid ${p.accent};color:${p.text};}.c-date{font-size:10.5px;font-weight:700;color:${p.pillText};background:${p.pillBg};padding:2px 8px;border-radius:999px;}.c-ev h4{margin:10px 0 4px;font-size:15px;}.c-ev p{margin:0;font-size:12px;color:${p.muted};}`,
  },
  {
    type: 'Quote Testimonial',
    makeHtml: (label: string) => `<blockquote class="c-q"><p>“Cleanest CSS architecture we adopted all year.”</p><footer>— ${label}</footer></blockquote>`,
    makeCss: (p: (typeof CARD_PALETTES)[number]) => `.c-q{margin:0;width:255px;padding:18px;border-radius:14px;background:${p.surface};border:1px solid ${p.border};color:${p.text};}.c-q p{margin:0 0 10px;font-size:13px;line-height:1.55;font-style:italic;}.c-q footer{font-size:11.5px;font-weight:700;color:${p.accent};}`,
  },
  {
    type: 'Status Summary',
    makeHtml: (label: string) => `<div class="c-st"><div class="c-st-top"><span class="c-dot"></span><span>${label}</span></div><div class="c-bar"><i></i></div><small>99.98% uptime • 14ms</small></div>`,
    makeCss: (p: (typeof CARD_PALETTES)[number]) => `.c-st{width:245px;padding:16px;border-radius:12px;background:${p.surface};border:1px solid ${p.border};color:${p.text};}.c-st-top{display:flex;align-items:center;gap:8px;font-size:13px;font-weight:600;}.c-dot{width:8px;height:8px;border-radius:50%;background:${p.accent};}.c-bar{height:6px;border-radius:999px;background:${p.pillBg};margin:12px 0 8px;overflow:hidden;}.c-bar i{display:block;width:82%;height:100%;background:${p.accent};border-radius:999px;}.c-st small{font-size:11px;color:${p.muted};}`,
  },
];

const generatedCards: Snippet[] = [];
let cardIdx = 5;

for (const arch of CARD_ARCHETYPES) {
  for (const pal of CARD_PALETTES) {
    const num = String(cardIdx).padStart(3, '0');
    const title = `${pal.name} ${arch.type}`;
    generatedCards.push({
      id: `card-${num}`,
      name: title,
      description: `${arch.type} card styled with the ${pal.name.toLowerCase()} token palette.`,
      section: 'component',
      category: 'Cards',
      tags: ['card', arch.type.toLowerCase().split(' ')[0], pal.name.toLowerCase().split(' ')[0]],
      cssProperties: ['border-radius', 'border', 'background', 'transition'],
      popularity: 74 + (cardIdx % 20),
      createdAt: '2026-12-07',
      previewBg: pal.stage,
      html: arch.makeHtml(title),
      css: arch.makeCss(pal),
    });
    cardIdx += 1;
  }
}

export const CARD_SNIPPETS: Snippet[] = [
  ...CURATED_CARDS.map((c) => ({
    id: c.id,
    name: c.name,
    description: c.desc,
    section: 'component' as const,
    category: 'Cards',
    tags: c.tags,
    cssProperties: c.props,
    popularity: c.popularity,
    createdAt: '2026-12-12',
    featured: c.featured,
    previewBg: c.bg,
    html: c.html,
    css: c.css,
    js: c.js,
  })),
  ...generatedCards,
];
