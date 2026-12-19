import { Snippet } from '../types/vault';

export const COMPONENT_CATEGORIES: string[] = [
  'Buttons',
  'Cards',
  'Loaders',
  'Inputs and Forms',
  'Checkboxes',
  'Toggle Switches',
  'Navigation Bars',
  'Sidebars',
  'Dropdowns',
  'Tooltips',
  'Modals',
  'Tabs',
  'Accordions',
  'Badges',
  'Alerts',
  'Notifications',
  'Progress Bars',
  'Sliders',
  'Pagination',
  'Tables',
  'Avatars',
  'Breadcrumbs',
  'Dividers',
  'Select Menus',
  'Radio Buttons',
  'Skeleton Loaders',
  'Image Galleries',
  'Search Bars',
  'Date Pickers',
  'Stepper Components',
];

export const OTHER_COMPONENT_SNIPPETS: Snippet[] = [
  // 4. Inputs and Forms
  {
    id: 'cmp-input-floating',
    name: 'Floating Label Input Field',
    description: 'Accessible CSS :placeholder-shown floating label input with focus halo.',
    section: 'component',
    category: 'Inputs and Forms',
    tags: ['input', 'form', 'floating-label'],
    cssProperties: [':placeholder-shown', ':focus', 'transform', 'transition'],
    popularity: 94,
    createdAt: '2026-12-12',
    featured: true,
    html: `<div class="field">
  <input type="email" id="emailField" placeholder=" " required />
  <label for="emailField">Work Email Address</label>
</div>`,
    css: `.field{position:relative;width:270px;}
.field input{width:100%;padding:16px 14px 8px;border:1.5px solid #cbd5e1;border-radius:10px;background:#fff;font-size:14px;color:#151515;outline:none;transition:border-color .2s,box-shadow .2s;}
.field input:focus{border-color:#0284c7;box-shadow:0 0 0 3px #e0f2fe;}
.field label{position:absolute;left:14px;top:14px;font-size:13.5px;color:#64748b;pointer-events:none;transition:all .18s ease;}
.field input:focus + label,
.field input:not(:placeholder-shown) + label{top:5px;font-size:10.5px;font-weight:600;color:#0284c7;}`,
  },

  // 5. Checkboxes
  {
    id: 'cmp-checkbox-animated',
    name: 'Animated SVG Checkmark Box',
    description: 'Custom accessible checkbox with smooth stroke checkmark draw transition.',
    section: 'component',
    category: 'Checkboxes',
    tags: ['checkbox', 'form', 'svg'],
    cssProperties: ['appearance: none', ':checked', 'stroke-dashoffset'],
    popularity: 89,
    createdAt: '2026-12-10',
    html: `<label class="chk-row">
  <input type="checkbox" checked />
  <span class="chk-box"><svg viewBox="0 0 16 16" fill="none"><path d="M3.5 8.5L6.5 11.5L12.5 4.5" stroke="#fff" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"/></svg></span>
  <span>Include source maps</span>
</label>`,
    css: `.chk-row{display:inline-flex;align-items:center;gap:10px;font-size:14px;font-weight:500;color:#151515;cursor:pointer;user-select:none;}
.chk-row input{position:absolute;opacity:0;pointer-events:none;}
.chk-box{width:20px;height:20px;border-radius:6px;border:1.5px solid #cbd5e1;background:#fff;display:grid;place-items:center;transition:all .18s ease;}
.chk-box svg{width:14px;height:14px;stroke-dasharray:20;stroke-dashoffset:20;transition:stroke-dashoffset .22s ease;}
.chk-row input:checked + .chk-box{background:#0284c7;border-color:#0284c7;}
.chk-row input:checked + .chk-box svg{stroke-dashoffset:0;}`,
  },

  // 6. Toggle Switches
  {
    id: 'cmp-toggle-ios-spring',
    name: 'Spring Tactile Toggle Switch',
    description: 'Accessible role="switch" pill toggle with smooth thumb stretch.',
    section: 'component',
    category: 'Toggle Switches',
    tags: ['toggle', 'switch', 'checkbox'],
    cssProperties: ['transform', 'border-radius', ':checked'],
    popularity: 92,
    createdAt: '2026-12-11',
    featured: true,
    html: `<label class="sw">
  <input type="checkbox" checked />
  <span class="sw-track"><span class="sw-thumb"></span></span>
  <span class="sw-txt">Auto-save workspace</span>
</label>`,
    css: `.sw{display:inline-flex;align-items:center;gap:10px;cursor:pointer;font-size:14px;font-weight:500;}
.sw input{position:absolute;opacity:0;}
.sw-track{width:46px;height:26px;border-radius:999px;background:#cbd5e1;padding:3px;transition:background .22s ease;}
.sw-thumb{display:block;width:20px;height:20px;border-radius:50%;background:#fff;box-shadow:0 2px 5px rgba(0,0,0,.18);transition:transform .24s cubic-bezier(.34,1.56,.64,1);}
.sw input:checked + .sw-track{background:#0d9488;}
.sw input:checked + .sw-track .sw-thumb{transform:translateX(20px);}`,
  },

  // 7. Navigation Bars
  {
    id: 'cmp-navbar-floating-pill',
    name: 'Compact Floating Pill Navbar',
    description: 'Clean horizontal navigation bar with active pill highlight and CTA.',
    section: 'component',
    category: 'Navigation Bars',
    tags: ['navbar', 'navigation', 'header'],
    cssProperties: ['display: flex', 'align-items', 'border-radius'],
    popularity: 90,
    createdAt: '2026-12-09',
    html: `<nav class="mini-nav">
  <strong class="brand">Vault</strong>
  <div class="links"><a href="#0" class="act">Snippets</a><a href="#0">Editor</a><a href="#0">Docs</a></div>
  <button class="nav-cta">Start</button>
</nav>`,
    css: `.mini-nav{display:flex;align-items:center;justify-content:space-between;gap:16px;padding:8px 10px 8px 16px;border-radius:999px;border:1px solid #e2e8f0;background:#fff;width:100%;max-width:320px;}
.brand{font-size:13px;font-weight:700;color:#151515;}
.links{display:flex;gap:6px;font-size:12px;}
.links a{padding:5px 9px;border-radius:999px;text-decoration:none;color:#64748b;font-weight:500;}
.links a.act{background:#e0f2fe;color:#0369a1;font-weight:600;}
.nav-cta{padding:6px 12px;border-radius:999px;border:none;background:#151515;color:#fff;font-size:12px;font-weight:600;cursor:pointer;}`,
  },

  // 8. Sidebars
  {
    id: 'cmp-sidebar-compact',
    name: 'Minimal Workspace Sidebar',
    description: 'Vertical navigation rail with section label, active state, and counter pill.',
    section: 'component',
    category: 'Sidebars',
    tags: ['sidebar', 'navigation', 'menu'],
    cssProperties: ['display: flex', 'flex-direction', 'gap'],
    popularity: 85,
    createdAt: '2026-12-06',
    html: `<aside class="side-rail">
  <div class="side-lbl">WORKSPACE</div>
  <a href="#0" class="on"><span>Overview</span><span class="cnt">12</span></a>
  <a href="#0"><span>Components</span></a>
  <a href="#0"><span>Tokens</span></a>
</aside>`,
    css: `.side-rail{width:220px;padding:12px;border-radius:14px;border:1px solid #e2e8f0;background:#f8fafc;display:flex;flex-direction:column;gap:4px;}
.side-lbl{font-size:10px;font-weight:700;letter-spacing:.1em;color:#64748b;padding:4px 8px;}
.side-rail a{display:flex;justify-content:space-between;align-items:center;padding:8px 10px;border-radius:8px;text-decoration:none;font-size:13px;font-weight:500;color:#475569;}
.side-rail a.on{background:#fff;color:#0f172a;font-weight:600;border:1px solid #e2e8f0;}
.cnt{font-size:11px;padding:1px 7px;border-radius:999px;background:#b3ebf2;color:#151515;}`,
  },

  // 9. Dropdowns
  {
    id: 'cmp-dropdown-menu',
    name: 'Interactive Action Dropdown',
    description: 'Click-triggered popover menu with keyboard-friendly focus styling.',
    section: 'component',
    category: 'Dropdowns',
    tags: ['dropdown', 'popover', 'menu'],
    cssProperties: ['position: absolute', 'box-shadow', 'opacity'],
    popularity: 88,
    createdAt: '2026-12-08',
    html: `<div class="dd" id="ddWrap">
  <button class="dd-trig" id="ddBtn">Export Options ▾</button>
  <div class="dd-menu" id="ddMenu">
    <button>Copy HTML</button>
    <button>Copy CSS</button>
    <button>Download ZIP</button>
  </div>
</div>`,
    css: `.dd{position:relative;display:inline-block;}
.dd-trig{padding:9px 16px;border-radius:9px;border:1px solid #cbd5e1;background:#fff;font-size:13px;font-weight:600;cursor:pointer;}
.dd-menu{position:absolute;top:calc(100% + 6px);left:0;width:165px;padding:6px;border-radius:12px;border:1px solid #e2e8f0;background:#fff;box-shadow:0 12px 24px -10px rgba(0,0,0,.15);display:none;flex-direction:column;gap:2px;}
.dd-menu.open{display:flex;}
.dd-menu button{text-align:left;padding:7px 10px;border:none;border-radius:7px;background:transparent;font-size:12.5px;cursor:pointer;}
.dd-menu button:hover{background:#e0f2fe;color:#0369a1;}`,
    js: `const b=document.getElementById('ddBtn'),m=document.getElementById('ddMenu');
b?.addEventListener('click',()=>m?.classList.toggle('open'));`,
  },

  // 10. Tooltips
  {
    id: 'cmp-tooltip-css-pure',
    name: 'Pure CSS Arrow Tooltip',
    description: 'Accessible data-tooltip hover & focus bubble with crisp bottom pointer.',
    section: 'component',
    category: 'Tooltips',
    tags: ['tooltip', 'pure-css', 'attr'],
    cssProperties: ['attr()', '::before', '::after', 'transform'],
    popularity: 90,
    createdAt: '2026-12-09',
    html: `<button class="tip-btn" data-tip="Copied to clipboard!">Hover for Tooltip</button>`,
    css: `.tip-btn{position:relative;padding:10px 18px;border-radius:9px;border:1px solid #cbd5e1;background:#fff;font-size:13px;font-weight:600;cursor:pointer;}
.tip-btn::before{content:attr(data-tip);position:absolute;bottom:calc(100% + 10px);left:50%;transform:translateX(-50%) translateY(4px);padding:6px 10px;border-radius:7px;background:#151515;color:#fff;font-size:11.5px;white-space:nowrap;opacity:0;pointer-events:none;transition:all .18s ease;}
.tip-btn::after{content:"";position:absolute;bottom:calc(100% + 4px);left:50%;transform:translateX(-50%);border:5px solid transparent;border-top-color:#151515;opacity:0;transition:opacity .18s ease;}
.tip-btn:hover::before,.tip-btn:focus-visible::before{opacity:1;transform:translateX(-50%) translateY(0);}
.tip-btn:hover::after,.tip-btn:focus-visible::after{opacity:1;}`,
  },

  // 11. Modals
  {
    id: 'cmp-modal-dialog',
    name: 'Clean Confirmation Dialog',
    description: 'Interactive modal trigger using native backdrop overlay and escape/close controls.',
    section: 'component',
    category: 'Modals',
    tags: ['modal', 'dialog', 'overlay'],
    cssProperties: ['position: fixed', 'backdrop-filter', 'border-radius'],
    popularity: 91,
    createdAt: '2026-12-10',
    html: `<button class="m-open" id="mOpen">Open Modal</button>
<div class="m-back" id="mBack">
  <div class="m-box">
    <h4>Publish Snippet?</h4>
    <p>This snapshot will be packaged as clean HTML &amp; CSS.</p>
    <div class="m-acts"><button id="mClose">Cancel</button><button class="pri" id="mOk">Confirm</button></div>
  </div>
</div>`,
    css: `.m-open{padding:10px 18px;border:none;border-radius:9px;background:#151515;color:#fff;font-size:13px;font-weight:600;cursor:pointer;}
.m-back{position:fixed;inset:0;background:rgba(15,23,42,.45);display:none;place-items:center;padding:12px;}
.m-back.show{display:grid;}
.m-box{width:100%;max-width:260px;padding:16px;border-radius:14px;background:#fff;border:1px solid #e2e8f0;}
.m-box h4{margin:0 0 6px;font-size:15px;}
.m-box p{margin:0 0 14px;font-size:12px;color:#64748b;}
.m-acts{display:flex;justify-content:flex-end;gap:8px;}
.m-acts button{padding:6px 12px;border-radius:7px;border:1px solid #cbd5e1;background:#fff;font-size:12px;font-weight:600;cursor:pointer;}
.m-acts .pri{background:#0284c7;color:#fff;border-color:#0284c7;}`,
    js: `const back=document.getElementById('mBack');
document.getElementById('mOpen')?.addEventListener('click',()=>back?.classList.add('show'));
document.getElementById('mClose')?.addEventListener('click',()=>back?.classList.remove('show'));
document.getElementById('mOk')?.addEventListener('click',()=>back?.classList.remove('show'));`,
  },

  // 12. Tabs
  {
    id: 'cmp-tabs-sliding',
    name: 'Segmented Interactive Tabs',
    description: 'Accessible tabbed panel switcher with crisp active state.',
    section: 'component',
    category: 'Tabs',
    tags: ['tabs', 'segmented', 'interactive'],
    cssProperties: ['display: grid', 'border-radius', 'transition'],
    popularity: 92,
    createdAt: '2026-12-11',
    featured: true,
    html: `<div class="tabs-card">
  <div class="tab-bar" role="tablist">
    <button class="t-btn active" data-tab="0">Design</button>
    <button class="t-btn" data-tab="1">CSS</button>
    <button class="t-btn" data-tab="2">Tokens</button>
  </div>
  <div class="tab-panel" id="tPanel">Design tokens maintain crisp hierarchy.</div>
</div>`,
    css: `.tabs-card{width:270px;padding:12px;border-radius:14px;border:1px solid #e2e8f0;background:#fff;}
.tab-bar{display:grid;grid-template-columns:repeat(3,1fr);gap:4px;padding:4px;border-radius:10px;background:#f1f5f9;}
.t-btn{padding:6px 8px;border:none;border-radius:7px;background:transparent;font-size:12px;font-weight:600;color:#64748b;cursor:pointer;}
.t-btn.active{background:#fff;color:#0f172a;box-shadow:0 1px 3px rgba(0,0,0,.08);}
.tab-panel{padding:12px 4px 4px;font-size:12.5px;color:#334155;}`,
    js: `const copy=['Design tokens maintain crisp hierarchy.','Pure CSS transitions keep 60fps smooth.','Aqua #B3EBF2 + Mint #B6F2D1 palette.'];
document.querySelectorAll('.t-btn').forEach(btn=>{btn.addEventListener('click',()=>{document.querySelectorAll('.t-btn').forEach(b=>b.classList.remove('active'));btn.classList.add('active');const p=document.getElementById('tPanel');if(p)p.textContent=copy[Number(btn.dataset.tab)];});});`,
  },

  // 13. Accordions
  {
    id: 'cmp-accordion-details',
    name: 'Native Details FAQ Accordion',
    description: 'Zero-JS semantic <details>/<summary> accordion with rotating chevron.',
    section: 'component',
    category: 'Accordions',
    tags: ['accordion', 'details', 'faq'],
    cssProperties: ['details[open]', 'list-style', 'transform'],
    popularity: 90,
    createdAt: '2026-12-08',
    html: `<div class="acc">
  <details open>
    <summary>How do I copy snippets?<span>+</span></summary>
    <p>Open any card and click Copy HTML, CSS, or Copy All.</p>
  </details>
  <details>
    <summary>Are dependencies required?<span>+</span></summary>
    <p>No. Every component uses standard HTML, CSS, and vanilla JS.</p>
  </details>
</div>`,
    css: `.acc{width:280px;display:grid;gap:8px;}
.acc details{border:1px solid #e2e8f0;border-radius:10px;background:#fff;padding:10px 14px;}
.acc summary{display:flex;justify-content:space-between;align-items:center;font-size:13px;font-weight:600;cursor:pointer;list-style:none;}
.acc summary span{transition:transform .2s;font-size:16px;}
.acc details[open] summary span{transform:rotate(45deg);}
.acc p{margin:8px 0 0;font-size:12px;line-height:1.5;color:#64748b;}`,
  },

  // 14. Badges
  {
    id: 'cmp-badges-status-set',
    name: 'Semantic Status Badge Group',
    description: 'Pastel semantic status pills with matching indicator dots.',
    section: 'component',
    category: 'Badges',
    tags: ['badge', 'pill', 'status'],
    cssProperties: ['display: inline-flex', 'border-radius', 'gap'],
    popularity: 86,
    createdAt: '2026-12-05',
    html: `<div class="bdg-row">
  <span class="bdg ok"><i></i>Live</span>
  <span class="bdg info">v2.4 Beta</span>
  <span class="bdg warn">Deprecated</span>
</div>`,
    css: `.bdg-row{display:flex;flex-wrap:wrap;gap:8px;}
.bdg{display:inline-flex;align-items:center;gap:6px;padding:4px 11px;border-radius:999px;font-size:12px;font-weight:600;}
.bdg i{width:7px;height:7px;border-radius:50%;background:#10b981;}
.ok{background:#d1fae5;color:#065f46;}
.info{background:#e0f2fe;color:#0369a1;}
.warn{background:#fef3c7;color:#92400e;}`,
  },

  // 15. Alerts
  {
    id: 'cmp-alert-banner',
    name: 'Coastal Info Alert Banner',
    description: 'Dismissible inline alert banner with crisp left accent and icon.',
    section: 'component',
    category: 'Alerts',
    tags: ['alert', 'banner', 'feedback'],
    cssProperties: ['border-left', 'display: flex', 'border-radius'],
    popularity: 85,
    createdAt: '2026-12-04',
    html: `<div class="alert" id="alBox">
  <span class="al-ico">i</span>
  <div class="al-txt"><strong>Update Ready</strong><span>CSS Grid Level 3 snippet added.</span></div>
  <button id="alClose">×</button>
</div>`,
    css: `.alert{width:280px;display:flex;align-items:flex-start;gap:10px;padding:12px 14px;border-radius:12px;background:#f0f9ff;border:1px solid #bae6fd;border-left:4px solid #0284c7;}
.al-ico{width:20px;height:20px;border-radius:50%;background:#0284c7;color:#fff;font-size:12px;font-weight:700;display:grid;place-items:center;flex-shrink:0;}
.al-txt{flex:1;display:flex;flex-direction:column;gap:2px;font-size:12px;color:#0c4a6e;}
.alert button{border:none;background:transparent;font-size:16px;color:#0369a1;cursor:pointer;line-height:1;}`,
    js: `document.getElementById('alClose')?.addEventListener('click',()=>{const el=document.getElementById('alBox');if(el)el.style.opacity='0.35';});`,
  },

  // 16. Notifications
  {
    id: 'cmp-notification-toast',
    name: 'Interactive Toast Notification',
    description: 'Floating toast notification card with action trigger and progress timer.',
    section: 'component',
    category: 'Notifications',
    tags: ['toast', 'notification', 'popover'],
    cssProperties: ['box-shadow', 'animation', 'border-radius'],
    popularity: 88,
    createdAt: '2026-12-07',
    html: `<div class="toast">
  <span class="t-dot">✓</span>
  <div class="t-msg"><strong>Project Exported</strong><span>css-vault-kit.zip downloaded</span></div>
  <button class="t-undo">Undo</button>
</div>`,
    css: `.toast{width:280px;display:flex;align-items:center;gap:10px;padding:12px 14px;border-radius:12px;background:#151515;color:#fff;box-shadow:0 16px 32px -12px rgba(0,0,0,.35);}
.t-dot{width:22px;height:22px;border-radius:50%;background:#b6f2d1;color:#151515;display:grid;place-items:center;font-size:12px;font-weight:800;flex-shrink:0;}
.t-msg{flex:1;display:flex;flex-direction:column;font-size:12px;}
.t-msg span{color:#94a3b8;font-size:11px;}
.t-undo{padding:4px 9px;border-radius:6px;border:1px solid #334155;background:transparent;color:#b3ebf2;font-size:11px;font-weight:600;cursor:pointer;}`,
  },

  // 17. Progress Bars
  {
    id: 'cmp-progress-striped',
    name: 'Animated Coastal Progress Bar',
    description: 'Smooth percentage progress meter with animated diagonal stripe overlay.',
    section: 'component',
    category: 'Progress Bars',
    tags: ['progress', 'meter', 'bar'],
    cssProperties: ['linear-gradient', 'background-size', 'animation'],
    popularity: 86,
    createdAt: '2026-12-05',
    html: `<div class="prog-wrap">
  <div class="prog-lbl"><span>Uploading Assets</span><strong>76%</strong></div>
  <div class="prog-track"><div class="prog-fill"></div></div>
</div>`,
    css: `.prog-wrap{width:260px;}
.prog-lbl{display:flex;justify-content:space-between;font-size:12px;margin-bottom:6px;color:#151515;}
.prog-track{height:10px;border-radius:999px;background:#e2e8f0;overflow:hidden;}
.prog-fill{width:76%;height:100%;border-radius:999px;background-color:#0284c7;background-image:linear-gradient(45deg,rgba(255,255,255,.25) 25%,transparent 25%,transparent 50%,rgba(255,255,255,.25) 50%,rgba(255,255,255,.25) 75%,transparent 75%);background-size:20px 20px;animation:moveStripe 1s linear infinite;}
@keyframes moveStripe{to{background-position:20px 0;}}`,
  },

  // 18. Sliders
  {
    id: 'cmp-slider-custom-range',
    name: 'Custom Styled Range Slider',
    description: 'Cross-browser range input with live numeric readout and custom thumb.',
    section: 'component',
    category: 'Sliders',
    tags: ['slider', 'range', 'input'],
    cssProperties: ['appearance: none', '::-webkit-slider-thumb', 'accent-color'],
    popularity: 87,
    createdAt: '2026-12-06',
    html: `<div class="sl-box">
  <div class="sl-top"><span>Blur Radius</span><strong id="slVal">16px</strong></div>
  <input type="range" min="0" max="40" value="16" id="slInp" />
</div>`,
    css: `.sl-box{width:250px;}
.sl-top{display:flex;justify-content:space-between;font-size:12.5px;margin-bottom:8px;font-weight:600;}
.sl-top strong{color:#0284c7;font-family:monospace;}
#slInp{width:100%;appearance:none;height:6px;border-radius:999px;background:#e2e8f0;outline:none;cursor:pointer;}
#slInp::-webkit-slider-thumb{appearance:none;width:18px;height:18px;border-radius:50%;background:#0284c7;border:2.5px solid #fff;box-shadow:0 2px 6px rgba(0,0,0,.25);}`,
    js: `const s=document.getElementById('slInp'),v=document.getElementById('slVal');
s?.addEventListener('input',()=>{if(v)v.textContent=s.value+'px';});`,
  },

  // 19. Pagination
  {
    id: 'cmp-pagination-pill',
    name: 'Interactive Pill Pagination',
    description: 'Numbered page bar with previous/next buttons and active state switching.',
    section: 'component',
    category: 'Pagination',
    tags: ['pagination', 'navigation', 'pages'],
    cssProperties: ['display: flex', 'gap', 'border-radius'],
    popularity: 84,
    createdAt: '2026-12-03',
    html: `<nav class="pg" id="pgNav">
  <button data-p="prev">‹</button>
  <button class="act" data-p="1">1</button>
  <button data-p="2">2</button>
  <button data-p="3">3</button>
  <button data-p="next">›</button>
</nav>`,
    css: `.pg{display:inline-flex;gap:6px;padding:6px;border-radius:12px;border:1px solid #e2e8f0;background:#fff;}
.pg button{width:32px;height:32px;border:none;border-radius:8px;background:transparent;font-size:13px;font-weight:600;color:#475569;cursor:pointer;}
.pg button:hover{background:#f1f5f9;}
.pg button.act{background:#b3ebf2;color:#151515;}`,
    js: `document.querySelectorAll('#pgNav button[data-p]').forEach(btn=>{if(['1','2','3'].includes(btn.dataset.p||'')){btn.addEventListener('click',()=>{document.querySelectorAll('#pgNav button').forEach(b=>b.classList.remove('act'));btn.classList.add('act');});}});`,
  },

  // 20. Tables
  {
    id: 'cmp-table-clean-data',
    name: 'Crisp Zebra Specification Table',
    description: 'Compact responsive data table with subtle hover row highlight and status pills.',
    section: 'component',
    category: 'Tables',
    tags: ['table', 'data', 'grid'],
    cssProperties: ['border-collapse', 'text-align', 'tr:hover'],
    popularity: 86,
    createdAt: '2026-12-07',
    html: `<table class="dt">
  <thead><tr><th>Token</th><th>Hex</th><th>Role</th></tr></thead>
  <tbody>
    <tr><td>Soft Aqua</td><td><code>#B3EBF2</code></td><td>Accent</td></tr>
    <tr><td>Mint Green</td><td><code>#B6F2D1</code></td><td>Tag</td></tr>
    <tr><td>Ocean Blue</td><td><code>#85D1DB</code></td><td>Active</td></tr>
  </tbody>
</table>`,
    css: `.dt{width:280px;border-collapse:collapse;border:1px solid #e2e8f0;border-radius:10px;overflow:hidden;font-size:12px;background:#fff;}
.dt th{background:#f8fafc;text-align:left;padding:8px 10px;color:#64748b;font-weight:600;border-bottom:1px solid #e2e8f0;}
.dt td{padding:8px 10px;border-bottom:1px solid #f1f5f9;color:#151515;}
.dt tr:hover td{background:#f0f9ff;}
.dt code{background:#c9fdf2;padding:2px 5px;border-radius:4px;font-size:11px;}`,
  },

  // 21. Avatars
  {
    id: 'cmp-avatar-stacked-group',
    name: 'Overlapping Avatar Stack',
    description: 'Team avatar pile with crisp white ring separators and overflow counter.',
    section: 'component',
    category: 'Avatars',
    tags: ['avatar', 'stack', 'team'],
    cssProperties: ['margin-left', 'border', 'border-radius'],
    popularity: 87,
    createdAt: '2026-12-06',
    html: `<div class="av-stack">
  <span class="av a1">AL</span>
  <span class="av a2">MK</span>
  <span class="av a3">SR</span>
  <span class="av a4">+8</span>
</div>`,
    css: `.av-stack{display:flex;align-items:center;}
.av{width:38px;height:38px;border-radius:50%;border:2.5px solid #fff;display:grid;place-items:center;font-size:12px;font-weight:700;margin-left:-10px;transition:transform .2s;}
.av:first-child{margin-left:0;}
.av:hover{transform:translateY(-3px);z-index:2;}
.a1{background:#b3ebf2;color:#151515;}
.a2{background:#b6f2d1;color:#151515;}
.a3{background:#85d1db;color:#151515;}
.a4{background:#151515;color:#fff;}`,
  },

  // 22. Breadcrumbs
  {
    id: 'cmp-breadcrumb-chevron',
    name: 'Editorial Chevron Breadcrumb',
    description: 'Accessible aria-label breadcrumb trail with current page pill.',
    section: 'component',
    category: 'Breadcrumbs',
    tags: ['breadcrumb', 'navigation', 'trail'],
    cssProperties: ['display: flex', 'align-items', 'gap'],
    popularity: 82,
    createdAt: '2026-12-02',
    html: `<nav aria-label="Breadcrumb" class="bc">
  <a href="#0">Vault</a><span>/</span>
  <a href="#0">Components</a><span>/</span>
  <strong aria-current="page">Buttons</strong>
</nav>`,
    css: `.bc{display:inline-flex;align-items:center;gap:8px;font-size:13px;padding:7px 14px;border-radius:999px;background:#f8fafc;border:1px solid #e2e8f0;}
.bc a{color:#64748b;text-decoration:none;}
.bc a:hover{color:#0284c7;}
.bc span{color:#cbd5e1;}
.bc strong{color:#151515;background:#c9fdf2;padding:2px 9px;border-radius:999px;font-size:12px;}`,
  },

  // 23. Dividers
  {
    id: 'cmp-divider-text-hairline',
    name: 'Centered Label Hairline Divider',
    description: 'Flexbox rule divider that cleanly flanks centered uppercase text.',
    section: 'component',
    category: 'Dividers',
    tags: ['divider', 'hr', 'flexbox'],
    cssProperties: ['::before', '::after', 'flex: 1'],
    popularity: 80,
    createdAt: '2026-12-01',
    html: `<div class="div-rule"><span>OR CONTINUE WITH</span></div>`,
    css: `.div-rule{width:260px;display:flex;align-items:center;gap:12px;color:#64748b;font-size:11px;font-weight:700;letter-spacing:.08em;}
.div-rule::before,.div-rule::after{content:"";flex:1;height:1px;background:#e2e8f0;}`,
  },

  // 24. Select Menus
  {
    id: 'cmp-select-custom',
    name: 'Styled Native Select Menu',
    description: 'Clean custom-arrow select dropdown preserving full keyboard & mobile UX.',
    section: 'component',
    category: 'Select Menus',
    tags: ['select', 'dropdown', 'form'],
    cssProperties: ['appearance: none', 'background-image', 'border-radius'],
    popularity: 85,
    createdAt: '2026-12-05',
    html: `<div class="sel-wrap">
  <select aria-label="Framework">
    <option>Vanilla CSS</option>
    <option>Tailwind CSS v4</option>
    <option>CSS Modules</option>
  </select>
</div>`,
    css: `.sel-wrap{position:relative;width:220px;}
.sel-wrap select{width:100%;appearance:none;padding:10px 36px 10px 14px;border-radius:10px;border:1.5px solid #cbd5e1;background:#fff;font-size:13.5px;font-weight:500;color:#151515;cursor:pointer;}
.sel-wrap select:focus{outline:none;border-color:#0284c7;box-shadow:0 0 0 3px #e0f2fe;}
.sel-wrap::after{content:"▾";position:absolute;right:12px;top:50%;transform:translateY(-50%);pointer-events:none;color:#64748b;}`,
  },

  // 25. Radio Buttons
  {
    id: 'cmp-radio-card-group',
    name: 'Selectable Radio Plan Cards',
    description: 'Interactive radio button group styled as crisp selectable option tiles.',
    section: 'component',
    category: 'Radio Buttons',
    tags: ['radio', 'form', 'selector'],
    cssProperties: [':has(:checked)', 'accent-color', 'border-color'],
    popularity: 89,
    createdAt: '2026-12-08',
    html: `<div class="rad-group">
  <label class="rad-card"><input type="radio" name="tier" checked /><span>Monthly • $12</span></label>
  <label class="rad-card"><input type="radio" name="tier" /><span>Annual • $99</span></label>
</div>`,
    css: `.rad-group{display:grid;gap:8px;width:220px;}
.rad-card{display:flex;align-items:center;gap:10px;padding:10px 14px;border-radius:10px;border:1.5px solid #e2e8f0;background:#fff;font-size:13px;font-weight:600;cursor:pointer;transition:all .15s;}
.rad-card:has(input:checked){border-color:#0284c7;background:#f0f9ff;}
.rad-card input{accent-color:#0284c7;width:16px;height:16px;}`,
  },

  // 26. Skeleton Loaders
  {
    id: 'cmp-skeleton-shimmer',
    name: 'Content Card Skeleton Shimmer',
    description: 'Smooth gradient sweep placeholder matching real card typography proportions.',
    section: 'component',
    category: 'Skeleton Loaders',
    tags: ['skeleton', 'shimmer', 'loading'],
    cssProperties: ['linear-gradient', 'background-size', 'animation'],
    popularity: 88,
    createdAt: '2026-12-09',
    html: `<div class="sk-card">
  <div class="sk sk-av"></div>
  <div class="sk-lines"><div class="sk sk-t"></div><div class="sk sk-s"></div></div>
</div>`,
    css: `.sk-card{width:260px;padding:14px;border-radius:14px;border:1px solid #e2e8f0;background:#fff;display:flex;align-items:center;gap:12px;}
.sk{background:linear-gradient(90deg,#f1f5f9 25%,#e2e8f0 50%,#f1f5f9 75%);background-size:200% 100%;animation:sh 1.4s infinite linear;border-radius:6px;}
.sk-av{width:42px;height:42px;border-radius:50%;flex-shrink:0;}
.sk-lines{flex:1;display:grid;gap:8px;}
.sk-t{height:12px;width:75%;}
.sk-s{height:10px;width:50%;}
@keyframes sh{to{background-position:-200% 0;}}`,
  },

  // 27. Image Galleries
  {
    id: 'cmp-gallery-bento',
    name: 'Responsive Bento Tile Gallery',
    description: 'Asymmetric CSS Grid gallery with smooth hover zoom on individual tiles.',
    section: 'component',
    category: 'Image Galleries',
    tags: ['gallery', 'grid', 'bento'],
    cssProperties: ['display: grid', 'grid-column', 'aspect-ratio'],
    popularity: 89,
    createdAt: '2026-12-10',
    html: `<div class="gal">
  <div class="g-tile g-tall">01</div>
  <div class="g-tile g-a">02</div>
  <div class="g-tile g-b">03</div>
</div>`,
    css: `.gal{display:grid;grid-template-columns:1.2fr 1fr;grid-template-rows:68px 68px;gap:8px;width:270px;}
.g-tile{border-radius:10px;display:grid;place-items:center;font-weight:700;font-size:13px;color:#151515;transition:transform .2s;cursor:pointer;}
.g-tile:hover{transform:scale(1.03);}
.g-tall{grid-row:span 2;background:linear-gradient(135deg,#b3ebf2,#85d1db);}
.g-a{background:#b6f2d1;}
.g-b{background:#c9fdf2;}`,
  },

  // 28. Search Bars
  {
    id: 'cmp-search-command-bar',
    name: 'Command Palette Search Bar',
    description: 'Clean search input with inline icon, clear reset, and shortcut kbd pill.',
    section: 'component',
    category: 'Search Bars',
    tags: ['search', 'input', 'command'],
    cssProperties: ['display: flex', ':focus-within', 'border-radius'],
    popularity: 91,
    createdAt: '2026-12-11',
    html: `<div class="srch">
  <span>⌕</span>
  <input type="search" placeholder="Search CSS properties..." />
  <kbd>⌘K</kbd>
</div>`,
    css: `.srch{width:275px;display:flex;align-items:center;gap:8px;padding:8px 10px 8px 12px;border-radius:12px;border:1.5px solid #e2e8f0;background:#fff;transition:border-color .18s,box-shadow .18s;}
.srch:focus-within{border-color:#0284c7;box-shadow:0 0 0 3px #e0f2fe;}
.srch input{flex:1;border:none;outline:none;font-size:13px;color:#151515;}
.srch kbd{padding:2px 6px;border-radius:5px;background:#f1f5f9;border:1px solid #cbd5e1;font-size:11px;font-family:monospace;color:#475569;}`,
  },

  // 29. Date Pickers
  {
    id: 'cmp-datepicker-mini',
    name: 'Interactive Mini Calendar Picker',
    description: 'Clickable 7-column CSS Grid date selector with active day pill.',
    section: 'component',
    category: 'Date Pickers',
    tags: ['calendar', 'datepicker', 'grid'],
    cssProperties: ['display: grid', 'grid-template-columns', 'border-radius'],
    popularity: 87,
    createdAt: '2026-12-08',
    html: `<div class="dp">
  <div class="dp-h"><strong>December 2026</strong><span>Selected: <b id="dpSel">19</b></span></div>
  <div class="dp-grid" id="dpGrid">
    <span>M</span><span>T</span><span>W</span><span>T</span><span>F</span><span>S</span><span>S</span>
    <button>14</button><button>15</button><button>16</button><button>17</button><button>18</button><button class="act">19</button><button>20</button>
  </div>
</div>`,
    css: `.dp{width:255px;padding:12px;border-radius:14px;border:1px solid #e2e8f0;background:#fff;}
.dp-h{display:flex;justify-content:space-between;align-items:center;font-size:12px;margin-bottom:8px;}
.dp-h span{color:#0284c7;}
.dp-grid{display:grid;grid-template-columns:repeat(7,1fr);gap:4px;text-align:center;}
.dp-grid span{font-size:10px;font-weight:700;color:#94a3b8;}
.dp-grid button{padding:6px 0;border:none;border-radius:7px;background:transparent;font-size:12px;font-weight:600;cursor:pointer;}
.dp-grid button:hover{background:#f1f5f9;}
.dp-grid button.act{background:#0284c7;color:#fff;}`,
    js: `document.querySelectorAll('#dpGrid button').forEach(b=>{b.addEventListener('click',()=>{document.querySelectorAll('#dpGrid button').forEach(x=>x.classList.remove('act'));b.classList.add('act');const s=document.getElementById('dpSel');if(s)s.textContent=b.textContent||'';});});`,
  },

  // 30. Stepper Components
  {
    id: 'cmp-stepper-horizontal',
    name: 'Interactive Multi-Step Progress',
    description: 'Clickable 3-step onboarding stepper showing completed, current, and upcoming states.',
    section: 'component',
    category: 'Stepper Components',
    tags: ['stepper', 'wizard', 'progress'],
    cssProperties: ['display: flex', 'align-items', 'flex: 1'],
    popularity: 89,
    createdAt: '2026-12-10',
    html: `<div class="stp">
  <div class="st done"><span>✓</span><small>Setup</small></div>
  <div class="ln done"></div>
  <div class="st curr"><span>2</span><small>Style</small></div>
  <div class="ln"></div>
  <div class="st"><span>3</span><small>Export</small></div>
</div>`,
    css: `.stp{width:270px;display:flex;align-items:center;gap:6px;}
.st{display:flex;flex-direction:column;align-items:center;gap:4px;}
.st span{width:28px;height:28px;border-radius:50%;border:1.5px solid #cbd5e1;display:grid;place-items:center;font-size:12px;font-weight:700;color:#64748b;background:#fff;}
.st small{font-size:11px;color:#64748b;font-weight:600;}
.st.done span{background:#b6f2d1;border-color:#10b981;color:#065f46;}
.st.curr span{background:#0284c7;border-color:#0284c7;color:#fff;}
.st.curr small{color:#151515;}
.ln{flex:1;height:2px;background:#e2e8f0;margin-bottom:16px;}
.ln.done{background:#10b981;}`,
  },
];
