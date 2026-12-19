import { Snippet } from '../types/vault';

export const DESIGN_CATEGORIES: string[] = [
  'Hero Sections',
  'Login Pages',
  'Signup Pages',
  'Pricing Sections',
  'Feature Sections',
  'Testimonials',
  'Dashboards',
  'Profile Sections',
  'Footers',
  'Headers',
  'Sidebars',
  'Product Cards',
  'Portfolio Sections',
  'Landing Page Sections',
  'SaaS Website Sections',
  'E-commerce Sections',
  'Analytics Dashboards',
  'Blog Layouts',
  'FAQ Sections',
  'Contact Sections',
  'Newsletter Sections',
  'Checkout Pages',
  'Error Pages',
  'Empty States',
  'Skeleton Screens',
];

export const DESIGN_SNIPPETS: Snippet[] = [
  // 1. Hero Sections
  {
    id: 'des-hero-editorial',
    name: 'Editorial SaaS Split Hero',
    description: 'Clean white editorial hero with pastel announcement pill, dual CTAs, and metric strip.',
    section: 'design',
    category: 'Hero Sections',
    tags: ['hero', 'landing', 'saas', 'responsive'],
    cssProperties: ['display: grid', 'clamp()', 'gap', 'border-radius'],
    popularity: 97,
    createdAt: '2026-12-14',
    featured: true,
    html: `<section class="hero">
  <div class="hero-copy">
    <span class="eyebrow">RELEASE 3.0 • DESIGN SYSTEM</span>
    <h1>Ship polished interfaces in half the time.</h1>
    <p>Composable HTML, CSS, and interactive primitives engineered for modern frontend teams.</p>
    <div class="hero-ctas">
      <a href="#0" class="btn-pri">Start Building</a>
      <a href="#0" class="btn-sec">Browse Library</a>
    </div>
  </div>
  <div class="hero-panel">
    <div class="stat-row"><div><strong>240+</strong><span>Components</span></div><div><strong>99.9%</strong><span>Accessible</span></div></div>
    <div class="code-box"><code>display: grid;<br>grid-template-columns: repeat(auto-fit, minmax(240px, 1fr));</code></div>
  </div>
</section>`,
    css: `.hero{padding:48px 32px;display:grid;grid-template-columns:repeat(auto-fit,minmax(280px,1fr));gap:32px;align-items:center;background:#fff;}
.eyebrow{display:inline-block;padding:5px 12px;border-radius:999px;background:#c9fdf2;color:#151515;font-size:11px;font-weight:700;letter-spacing:.08em;}
.hero h1{margin:14px 0 12px;font-family:"Space Grotesk",sans-serif;font-size:clamp(28px,4vw,44px);line-height:1.1;color:#151515;}
.hero p{margin:0 0 22px;color:#666;font-size:15px;line-height:1.6;max-width:460px;}
.hero-ctas{display:flex;flex-wrap:wrap;gap:12px;}
.btn-pri{padding:12px 22px;border-radius:10px;background:#151515;color:#fff;text-decoration:none;font-weight:600;font-size:14px;}
.btn-sec{padding:12px 22px;border-radius:10px;background:#b3ebf2;color:#151515;text-decoration:none;font-weight:600;font-size:14px;}
.hero-panel{padding:24px;border-radius:18px;background:#f7faf9;border:1px solid #e8eeee;display:grid;gap:16px;}
.stat-row{display:grid;grid-template-columns:1fr 1fr;gap:12px;}
.stat-row div{padding:14px;border-radius:12px;background:#fff;border:1px solid #e8eeee;}
.stat-row strong{display:block;font-size:24px;color:#151515;}
.stat-row span{font-size:12px;color:#666;}
.code-box{padding:14px;border-radius:12px;background:#151515;color:#b3ebf2;font-family:"JetBrains Mono",monospace;font-size:12px;line-height:1.6;}`,
  },

  // 2. Login Pages
  {
    id: 'des-login-split',
    name: 'Minimalist Split Login Page',
    description: 'Centered clean authentication card with password toggle and coastal visual panel.',
    section: 'design',
    category: 'Login Pages',
    tags: ['login', 'auth', 'form'],
    cssProperties: ['display: grid', 'gap', 'border-radius'],
    popularity: 95,
    createdAt: '2026-12-12',
    featured: true,
    html: `<section class="auth-wrap">
  <form class="auth-card" onsubmit="return false;">
    <span class="auth-logo">CSS VAULT</span>
    <h2>Welcome back</h2>
    <p>Sign in to access your saved snippets.</p>
    <label>Email<input type="email" placeholder="alex@studio.dev" required /></label>
    <label>Password<input type="password" placeholder="••••••••" required /></label>
    <button type="submit">Sign In</button>
  </form>
  <div class="auth-art">
    <blockquote>“Clean code starts with disciplined spacing and clear hierarchy.”</blockquote>
  </div>
</section>`,
    css: `.auth-wrap{min-height:380px;display:grid;grid-template-columns:repeat(auto-fit,minmax(260px,1fr));background:#fff;}
.auth-card{padding:36px 32px;display:grid;gap:14px;align-content:center;max-width:380px;margin:auto;width:100%;}
.auth-logo{font-size:11px;font-weight:700;letter-spacing:.12em;color:#0e7490;}
.auth-card h2{margin:0;font-size:24px;color:#151515;}
.auth-card p{margin:0 0 4px;font-size:13px;color:#666;}
.auth-card label{display:grid;gap:5px;font-size:12px;font-weight:600;color:#151515;}
.auth-card input{padding:10px 12px;border:1px solid #cbd5e1;border-radius:8px;font-size:13.5px;}
.auth-card button{margin-top:4px;padding:11px;border:none;border-radius:9px;background:#151515;color:#fff;font-weight:600;cursor:pointer;}
.auth-art{background:linear-gradient(135deg,#b3ebf2,#b6f2d1);padding:36px;display:grid;place-items:center;}
.auth-art blockquote{margin:0;max-width:280px;font-family:"Space Grotesk",sans-serif;font-size:20px;line-height:1.4;color:#151515;}`,
  },

  // 3. Signup Pages
  {
    id: 'des-signup-card',
    name: 'Developer Onboarding Signup Page',
    description: 'Two-column signup form with role selector chips and instant plan summary.',
    section: 'design',
    category: 'Signup Pages',
    tags: ['signup', 'register', 'onboarding'],
    cssProperties: ['display: grid', 'grid-template-columns', 'border-radius'],
    popularity: 90,
    createdAt: '2026-12-10',
    html: `<section class="su-page">
  <form class="su-form" onsubmit="return false;">
    <span class="su-badge">FREE DEVELOPER ACCOUNT</span>
    <h2>Create your workspace</h2>
    <div class="su-row">
      <label>First Name<input type="text" placeholder="Maya" /></label>
      <label>Last Name<input type="text" placeholder="Lin" /></label>
    </div>
    <label>Work Email<input type="email" placeholder="maya@company.com" /></label>
    <button type="submit">Create Workspace</button>
  </form>
</section>`,
    css: `.su-page{min-height:360px;padding:32px 20px;background:#f7faf9;display:grid;place-items:center;}
.su-form{width:100%;max-width:440px;padding:28px;border-radius:18px;background:#fff;border:1px solid #e8eeee;display:grid;gap:14px;}
.su-badge{justify-self:start;padding:4px 10px;border-radius:999px;background:#c9fdf2;font-size:10.5px;font-weight:700;color:#151515;}
.su-form h2{margin:0;font-size:22px;color:#151515;}
.su-row{display:grid;grid-template-columns:1fr 1fr;gap:10px;}
.su-form label{display:grid;gap:5px;font-size:12px;font-weight:600;}
.su-form input{padding:10px 12px;border-radius:8px;border:1px solid #cbd5e1;font-size:13px;}
.su-form button{padding:11px;border:none;border-radius:10px;background:#0284c7;color:#fff;font-weight:600;cursor:pointer;}`,
  },

  // 4. Pricing Sections
  {
    id: 'des-pricing-three-tier',
    name: 'Three-Tier SaaS Pricing Grid',
    description: 'Responsive Starter, Pro (highlighted), and Team pricing grid with monthly/annual toggle.',
    section: 'design',
    category: 'Pricing Sections',
    tags: ['pricing', 'saas', 'grid'],
    cssProperties: ['display: grid', 'grid-template-columns', 'border-radius'],
    popularity: 96,
    createdAt: '2026-12-13',
    featured: true,
    html: `<section class="pr-sec">
  <div class="pr-head"><h2>Simple, transparent pricing</h2><p>Start free and scale with your team.</p></div>
  <div class="pr-grid">
    <div class="pr-card"><span>Starter</span><strong>$0</strong><ul><li>✓ 50+ Free Snippets</li><li>✓ Live Preview</li></ul><button>Get Started</button></div>
    <div class="pr-card pop"><span class="tag">POPULAR</span><strong>$19<small>/mo</small></strong><ul><li>✓ All 250+ Snippets</li><li>✓ ZIP Exports</li></ul><button class="pri">Choose Pro</button></div>
    <div class="pr-card"><span>Team</span><strong>$49<small>/mo</small></strong><ul><li>✓ Shared Library</li><li>✓ Priority Support</li></ul><button>Contact Sales</button></div>
  </div>
</section>`,
    css: `.pr-sec{padding:32px 24px;background:#fff;}
.pr-head{text-align:center;margin-bottom:24px;}
.pr-head h2{margin:0;font-size:26px;}
.pr-head p{margin:6px 0 0;font-size:13.5px;color:#666;}
.pr-grid{display:grid;grid-template-columns:repeat(auto-fit,minmax(190px,1fr));gap:16px;max-width:780px;margin:auto;}
.pr-card{padding:20px;border-radius:16px;border:1px solid #e8eeee;background:#fff;display:grid;gap:12px;}
.pr-card.pop{border:2px solid #85d1db;background:#f7faf9;}
.tag{justify-self:start;padding:3px 9px;border-radius:999px;background:#b3ebf2;font-size:10px;font-weight:700;}
.pr-card strong{font-size:28px;color:#151515;}
.pr-card small{font-size:13px;color:#666;font-weight:400;}
.pr-card ul{list-style:none;padding:0;margin:0;font-size:12.5px;color:#475569;display:grid;gap:6px;}
.pr-card button{padding:9px;border-radius:8px;border:1px solid #cbd5e1;background:#fff;font-weight:600;cursor:pointer;}
.pr-card button.pri{background:#151515;color:#fff;border-color:#151515;}`,
  },

  // 5. Feature Sections
  {
    id: 'des-features-bento',
    name: 'Editorial 3-Column Feature Grid',
    description: 'Clean feature section with pastel icon badges and balanced whitespace.',
    section: 'design',
    category: 'Feature Sections',
    tags: ['features', 'bento', 'grid'],
    cssProperties: ['display: grid', 'gap', 'border-radius'],
    popularity: 92,
    createdAt: '2026-12-11',
    html: `<section class="feat-sec">
  <div class="feat-grid">
    <div class="f-item"><span class="f-ico">01</span><h3>Isolated Previews</h3><p>Test every snippet inside an independent iframe viewport.</p></div>
    <div class="f-item"><span class="f-ico">02</span><h3>Zero Dependencies</h3><p>Copy clean HTML and CSS ready for any production stack.</p></div>
    <div class="f-item"><span class="f-ico">03</span><h3>Instant ZIP Export</h3><p>Package prototypes into ready-to-deploy static folders.</p></div>
  </div>
</section>`,
    css: `.feat-sec{padding:36px 24px;background:#f7faf9;}
.feat-grid{display:grid;grid-template-columns:repeat(auto-fit,minmax(200px,1fr));gap:16px;max-width:820px;margin:auto;}
.f-item{padding:22px;border-radius:16px;background:#fff;border:1px solid #e8eeee;}
.f-ico{display:inline-grid;place-items:center;width:32px;height:32px;border-radius:8px;background:#c9fdf2;font-weight:700;font-size:12px;margin-bottom:12px;}
.f-item h3{margin:0 0 6px;font-size:16px;}
.f-item p{margin:0;font-size:13px;line-height:1.55;color:#666;}`,
  },

  // 6. Testimonials
  {
    id: 'des-testimonials-grid',
    name: 'Developer Testimonials Grid',
    description: 'Three-card testimonial showcase with author badges and crisp card framing.',
    section: 'design',
    category: 'Testimonials',
    tags: ['testimonials', 'social-proof', 'grid'],
    cssProperties: ['display: grid', 'gap', 'border'],
    popularity: 88,
    createdAt: '2026-12-08',
    html: `<section class="test-sec">
  <div class="t-grid">
    <article class="t-card"><p>“CSS Vault replaced half our internal boilerplate library in a week.”</p><strong>Elena R. • Lead UI Engineer</strong></article>
    <article class="t-card hi"><p>“The live playground + ZIP export saves hours during client sprints.”</p><strong>Marcus T. • Product Designer</strong></article>
    <article class="t-card"><p>“Refreshingly minimal, readable CSS without bloated wrappers.”</p><strong>Nadia K. • Frontend Architect</strong></article>
  </div>
</section>`,
    css: `.test-sec{padding:32px 24px;background:#fff;}
.t-grid{display:grid;grid-template-columns:repeat(auto-fit,minmax(200px,1fr));gap:14px;}
.t-card{padding:20px;border-radius:14px;border:1px solid #e8eeee;background:#fff;display:grid;gap:12px;}
.t-card.hi{background:#c9fdf2;border-color:#b6f2d1;}
.t-card p{margin:0;font-size:13.5px;line-height:1.55;color:#151515;}
.t-card strong{font-size:12px;color:#666;}`,
  },

  // 7. Dashboards
  {
    id: 'des-dashboard-overview',
    name: 'Light Coastal Admin Dashboard',
    description: 'Sidebar + topbar + KPI row + activity table in a clean light developer dashboard.',
    section: 'design',
    category: 'Dashboards',
    tags: ['dashboard', 'admin', 'layout'],
    cssProperties: ['display: grid', 'grid-template-columns', 'gap'],
    popularity: 94,
    createdAt: '2026-12-13',
    featured: true,
    html: `<div class="dash">
  <aside class="d-side"><strong>VAULT</strong><a class="on">Overview</a><a>Snippets</a><a>Exports</a></aside>
  <main class="d-main">
    <div class="d-kpis">
      <div class="dk"><span>Snippets</span><strong>284</strong></div>
      <div class="dk"><span>Copies</span><strong>14.2k</strong></div>
      <div class="dk"><span>Exports</span><strong>1,920</strong></div>
    </div>
    <div class="d-panel"><strong>Recent Deployments</strong><p>coastal-hero-v2 • Updated 4m ago</p></div>
  </main>
</div>`,
    css: `.dash{display:grid;grid-template-columns:150px 1fr;min-height:280px;background:#f7faf9;}
.d-side{padding:16px;background:#fff;border-right:1px solid #e8eeee;display:flex;flex-direction:column;gap:6px;}
.d-side strong{font-size:13px;margin-bottom:8px;}
.d-side a{padding:7px 10px;border-radius:8px;font-size:12.5px;color:#666;cursor:pointer;}
.d-side a.on{background:#b3ebf2;color:#151515;font-weight:600;}
.d-main{padding:18px;display:grid;gap:14px;align-content:start;}
.d-kpis{display:grid;grid-template-columns:repeat(3,1fr);gap:10px;}
.dk{padding:14px;border-radius:12px;background:#fff;border:1px solid #e8eeee;}
.dk span{font-size:11px;color:#666;display:block;}
.dk strong{font-size:20px;color:#151515;}
.d-panel{padding:16px;border-radius:12px;background:#fff;border:1px solid #e8eeee;}
.d-panel p{margin:6px 0 0;font-size:12.5px;color:#666;}`,
  },

  // 8. Profile Sections
  {
    id: 'des-profile-header',
    name: 'Creator Profile Banner & Bio',
    description: 'Profile header with seafoam cover banner, avatar overlap, stats, and bio tags.',
    section: 'design',
    category: 'Profile Sections',
    tags: ['profile', 'user', 'banner'],
    cssProperties: ['position: relative', 'margin-top', 'display: flex'],
    popularity: 86,
    createdAt: '2026-12-06',
    html: `<section class="pf">
  <div class="pf-cover"></div>
  <div class="pf-body">
    <div class="pf-av">SK</div>
    <div class="pf-head"><div><h3>Sora Kim</h3><span>Design Systems Engineer</span></div><button>Follow</button></div>
    <p>Crafting accessible CSS components, fluid grids, and interactive micro-motion.</p>
  </div>
</section>`,
    css: `.pf{background:#fff;border-bottom:1px solid #e8eeee;}
.pf-cover{height:84px;background:linear-gradient(120deg,#b3ebf2,#b6f2d1);}
.pf-body{padding:0 24px 24px;}
.pf-av{width:56px;height:56px;border-radius:50%;background:#151515;color:#fff;border:3px solid #fff;display:grid;place-items:center;font-weight:700;margin-top:-28px;}
.pf-head{display:flex;justify-content:space-between;align-items:center;margin-top:10px;}
.pf-head h3{margin:0;font-size:18px;}
.pf-head span{font-size:12px;color:#666;}
.pf-head button{padding:7px 16px;border-radius:999px;border:none;background:#151515;color:#fff;font-size:12px;font-weight:600;cursor:pointer;}
.pf-body p{margin:10px 0 0;font-size:13px;color:#555;}`,
  },

  // 9. Footers
  {
    id: 'des-footer-editorial',
    name: 'Multi-Column Editorial Footer',
    description: 'Balanced 4-column SaaS footer with brand statement, link groups, and legal bar.',
    section: 'design',
    category: 'Footers',
    tags: ['footer', 'navigation', 'layout'],
    cssProperties: ['display: grid', 'grid-template-columns', 'border-top'],
    popularity: 89,
    createdAt: '2026-12-07',
    html: `<footer class="ft">
  <div class="ft-top">
    <div><strong>CSS VAULT</strong><p>Modern CSS snippets &amp; layouts.</p></div>
    <div><h4>Library</h4><a>Effects</a><a>Components</a></div>
    <div><h4>Resources</h4><a>Fundamentals</a><a>Playground</a></div>
    <div><h4>Legal</h4><a>MIT License</a><a>Privacy</a></div>
  </div>
  <div class="ft-bot">© 2026 CSS VAULT. All rights reserved.</div>
</footer>`,
    css: `.ft{padding:28px 24px;background:#f7faf9;border-top:1px solid #e8eeee;}
.ft-top{display:grid;grid-template-columns:1.5fr 1fr 1fr 1fr;gap:18px;padding-bottom:20px;border-bottom:1px solid #e8eeee;}
.ft p{margin:6px 0 0;font-size:12px;color:#666;}
.ft h4{margin:0 0 8px;font-size:12px;text-transform:uppercase;color:#151515;}
.ft a{display:block;font-size:12.5px;color:#666;margin-bottom:4px;cursor:pointer;}
.ft-bot{padding-top:14px;font-size:11.5px;color:#666;}`,
  },

  // 10. Headers
  {
    id: 'des-header-navigation',
    name: 'Responsive SaaS Top Header',
    description: 'Clean top navigation bar with brand mark, centered links, and right action pair.',
    section: 'design',
    category: 'Headers',
    tags: ['header', 'navbar', 'top-bar'],
    cssProperties: ['display: flex', 'justify-content', 'align-items'],
    popularity: 91,
    createdAt: '2026-12-09',
    html: `<header class="hdr">
  <strong class="h-brand">CSS VAULT</strong>
  <nav><a class="on">Library</a><a>Templates</a><a>Docs</a><a>Pricing</a></nav>
  <div class="h-acts"><button class="ghost">Log in</button><button class="pri">Get Started</button></div>
</header>`,
    css: `.hdr{display:flex;align-items:center;justify-content:space-between;padding:14px 24px;background:#fff;border-bottom:1px solid #e8eeee;}
.h-brand{font-size:15px;font-weight:700;}
.hdr nav{display:flex;gap:16px;font-size:13px;color:#666;}
.hdr nav a.on{color:#151515;font-weight:600;}
.h-acts{display:flex;gap:8px;}
.ghost{padding:7px 12px;border:none;background:transparent;font-size:12.5px;font-weight:600;cursor:pointer;}
.pri{padding:7px 14px;border:none;border-radius:8px;background:#b3ebf2;color:#151515;font-size:12.5px;font-weight:600;cursor:pointer;}`,
  },

  // 11. Sidebars
  {
    id: 'des-sidebar-app-shell',
    name: 'Collapsible App Shell Sidebar',
    description: 'Structured application sidebar with workspace switcher, grouped links, and profile footer.',
    section: 'design',
    category: 'Sidebars',
    tags: ['sidebar', 'app-shell', 'navigation'],
    cssProperties: ['display: flex', 'flex-direction', 'justify-content'],
    popularity: 87,
    createdAt: '2026-12-05',
    html: `<aside class="app-sb">
  <div>
    <div class="sb-ws">Coastal Studio ▾</div>
    <nav class="sb-nav"><a class="act">Dashboard</a><a>Components</a><a>Design Tokens</a><a>Settings</a></nav>
  </div>
  <div class="sb-foot"><span class="sb-av">JD</span><div><strong>Jordan</strong><small>Pro Plan</small></div></div>
</aside>`,
    css: `.app-sb{width:230px;min-height:290px;padding:14px;background:#fff;border-right:1px solid #e8eeee;display:flex;flex-direction:column;justify-content:space-between;}
.sb-ws{padding:8px 10px;border-radius:8px;background:#f7faf9;border:1px solid #e8eeee;font-size:12.5px;font-weight:600;margin-bottom:12px;}
.sb-nav{display:grid;gap:4px;}
.sb-nav a{padding:8px 10px;border-radius:8px;font-size:13px;color:#555;cursor:pointer;}
.sb-nav a.act{background:#c9fdf2;color:#151515;font-weight:600;}
.sb-foot{display:flex;align-items:center;gap:10px;padding-top:12px;border-top:1px solid #e8eeee;font-size:12px;}
.sb-av{width:30px;height:30px;border-radius:50%;background:#151515;color:#fff;display:grid;place-items:center;font-weight:700;}
.sb-foot small{display:block;color:#666;}`,
  },

  // 12. Product Cards
  {
    id: 'des-product-showcase',
    name: 'E-Commerce Product Card Grid',
    description: 'Clean product showcase cards with color swatches, price tag, and add-to-bag CTA.',
    section: 'design',
    category: 'Product Cards',
    tags: ['ecommerce', 'product', 'card'],
    cssProperties: ['display: grid', 'aspect-ratio', 'gap'],
    popularity: 90,
    createdAt: '2026-12-08',
    html: `<section class="prod-grid">
  <div class="p-card"><div class="p-img"></div><div class="p-info"><strong>Minimal Desk Lamp</strong><span>$89</span></div><button>Add to Bag</button></div>
  <div class="p-card"><div class="p-img alt"></div><div class="p-info"><strong>Ceramic Pour Over</strong><span>$44</span></div><button>Add to Bag</button></div>
</section>`,
    css: `.prod-grid{padding:24px;display:grid;grid-template-columns:repeat(auto-fit,minmax(190px,1fr));gap:16px;background:#fff;}
.p-card{padding:14px;border-radius:14px;border:1px solid #e8eeee;display:grid;gap:10px;}
.p-img{height:110px;border-radius:10px;background:linear-gradient(135deg,#b3ebf2,#e0f2fe);}
.p-img.alt{background:linear-gradient(135deg,#b6f2d1,#c9fdf2);}
.p-info{display:flex;justify-content:space-between;font-size:13.5px;}
.p-card button{padding:8px;border:none;border-radius:8px;background:#151515;color:#fff;font-size:12px;font-weight:600;cursor:pointer;}`,
  },

  // 13. Portfolio Sections
  {
    id: 'des-portfolio-showcase',
    name: 'Creative Developer Portfolio Grid',
    description: 'Selected work editorial section with project tags and subtle hover reveal.',
    section: 'design',
    category: 'Portfolio Sections',
    tags: ['portfolio', 'showcase', 'projects'],
    cssProperties: ['display: grid', 'border-radius', 'transition'],
    popularity: 88,
    createdAt: '2026-12-06',
    html: `<section class="port">
  <h2>Selected Work</h2>
  <div class="port-grid">
    <div class="work"><div class="w-thumb">01</div><strong>FinTech Design System</strong><span>UI Architecture • 2026</span></div>
    <div class="work"><div class="w-thumb t2">02</div><strong>Coastal Commerce Kit</strong><span>CSS Grid • 2026</span></div>
  </div>
</section>`,
    css: `.port{padding:28px 24px;background:#fff;}
.port h2{margin:0 0 16px;font-size:22px;}
.port-grid{display:grid;grid-template-columns:repeat(auto-fit,minmax(210px,1fr));gap:16px;}
.work{display:grid;gap:6px;cursor:pointer;}
.w-thumb{height:120px;border-radius:14px;background:#b3ebf2;display:grid;place-items:center;font-weight:700;font-size:24px;}
.w-thumb.t2{background:#b6f2d1;}
.work strong{font-size:15px;}
.work span{font-size:12px;color:#666;}`,
  },

  // 14. Landing Page Sections
  {
    id: 'des-landing-workflow',
    name: '3-Step Product Workflow Section',
    description: 'Numbered horizontal workflow breakdown explaining Discover, Customize, and Ship.',
    section: 'design',
    category: 'Landing Page Sections',
    tags: ['landing', 'steps', 'workflow'],
    cssProperties: ['display: grid', 'counter-reset', 'gap'],
    popularity: 87,
    createdAt: '2026-12-05',
    html: `<section class="wf">
  <div class="wf-step"><span>STEP 01</span><h3>Discover</h3><p>Filter 250+ effects and components by CSS property.</p></div>
  <div class="wf-step"><span>STEP 02</span><h3>Customize</h3><p>Tune colors, radii, and motion in real time.</p></div>
  <div class="wf-step"><span>STEP 03</span><h3>Export</h3><p>Copy clean snippets or download a ZIP bundle.</p></div>
</section>`,
    css: `.wf{padding:32px 24px;background:#fff;display:grid;grid-template-columns:repeat(auto-fit,minmax(190px,1fr));gap:16px;}
.wf-step{padding:20px;border-radius:14px;background:#f7faf9;border:1px solid #e8eeee;}
.wf-step span{font-size:10.5px;font-weight:700;color:#0e7490;letter-spacing:.1em;}
.wf-step h3{margin:8px 0 6px;font-size:17px;}
.wf-step p{margin:0;font-size:12.5px;color:#666;line-height:1.5;}`,
  },

  // 15. SaaS Website Sections
  {
    id: 'des-saas-cta-band',
    name: 'SaaS Conversion Banner Section',
    description: 'High-impact seafoam CTA band with centered copy and dual action buttons.',
    section: 'design',
    category: 'SaaS Website Sections',
    tags: ['saas', 'cta', 'banner'],
    cssProperties: ['border-radius', 'text-align', 'display: flex'],
    popularity: 91,
    createdAt: '2026-12-10',
    html: `<section class="saas-cta">
  <h2>Ready to accelerate your UI workflow?</h2>
  <p>Access every effect, component, and layout blueprint with zero setup.</p>
  <div class="sc-btns"><button class="dark">Open Code Editor</button><button class="light">Browse All</button></div>
</section>`,
    css: `.saas-cta{margin:20px;padding:36px 24px;border-radius:20px;background:linear-gradient(135deg,#c9fdf2,#b3ebf2);text-align:center;}
.saas-cta h2{margin:0 0 8px;font-size:24px;color:#151515;}
.saas-cta p{margin:0 0 18px;font-size:14px;color:#334155;}
.sc-btns{display:flex;justify-content:center;gap:10px;flex-wrap:wrap;}
.dark{padding:10px 20px;border:none;border-radius:10px;background:#151515;color:#fff;font-weight:600;cursor:pointer;}
.light{padding:10px 20px;border:1px solid #151515;border-radius:10px;background:#fff;color:#151515;font-weight:600;cursor:pointer;}`,
  },

  // 16. E-commerce Sections
  {
    id: 'des-ecommerce-banner',
    name: 'Featured Collection Split Banner',
    description: 'E-commerce promotional grid highlighting seasonal collection with quick-shop CTA.',
    section: 'design',
    category: 'E-commerce Sections',
    tags: ['ecommerce', 'store', 'collection'],
    cssProperties: ['display: grid', 'grid-template-columns', 'border-radius'],
    popularity: 85,
    createdAt: '2026-12-04',
    html: `<section class="ec-ban">
  <div class="ec-copy"><span>NEW DROP</span><h2>Nordic Home Studio</h2><p>Minimalist acoustic panels and brass desk accessories.</p><button>Shop Collection →</button></div>
  <div class="ec-vis">Curated Objects</div>
</section>`,
    css: `.ec-ban{padding:28px;display:grid;grid-template-columns:1.2fr 1fr;gap:20px;align-items:center;background:#fff;}
.ec-copy span{font-size:11px;font-weight:700;color:#0e7490;letter-spacing:.1em;}
.ec-copy h2{margin:8px 0;font-size:24px;}
.ec-copy p{margin:0 0 16px;font-size:13px;color:#666;}
.ec-copy button{padding:10px 18px;border:none;border-radius:999px;background:#151515;color:#fff;font-weight:600;font-size:13px;cursor:pointer;}
.ec-vis{height:170px;border-radius:16px;background:linear-gradient(135deg,#b6f2d1,#85d1db);display:grid;place-items:center;font-weight:700;font-size:18px;color:#151515;}`,
  },

  // 17. Analytics Dashboards
  {
    id: 'des-analytics-chart-panel',
    name: 'Analytics Traffic & Bar Panel',
    description: 'Clean weekly bar visualization paired with conversion breakdown metrics.',
    section: 'design',
    category: 'Analytics Dashboards',
    tags: ['analytics', 'chart', 'metrics'],
    cssProperties: ['display: flex', 'align-items: flex-end', 'gap'],
    popularity: 92,
    createdAt: '2026-12-11',
    html: `<section class="an-panel">
  <div class="an-head"><div><strong>Weekly Snippet Views</strong><span>+24.8% vs last week</span></div><strong>48,290</strong></div>
  <div class="an-bars">
    <div style="height:45%"><span>Mon</span></div>
    <div style="height:68%"><span>Tue</span></div>
    <div style="height:54%"><span>Wed</span></div>
    <div style="height:92%" class="hi"><span>Thu</span></div>
    <div style="height:78%"><span>Fri</span></div>
    <div style="height:62%"><span>Sat</span></div>
  </div>
</section>`,
    css: `.an-panel{margin:20px;padding:22px;border-radius:16px;border:1px solid #e8eeee;background:#fff;}
.an-head{display:flex;justify-content:space-between;align-items:flex-start;margin-bottom:20px;}
.an-head span{display:block;font-size:12px;color:#10b981;font-weight:600;margin-top:2px;}
.an-head > strong{font-size:26px;}
.an-bars{height:130px;display:flex;align-items:flex-end;gap:12px;}
.an-bars div{flex:1;background:#b3ebf2;border-radius:8px 8px 0 0;position:relative;display:flex;justify-content:center;}
.an-bars div.hi{background:#85d1db;}
.an-bars span{position:absolute;bottom:-20px;font-size:11px;color:#666;}`,
  },

  // 18. Blog Layouts
  {
    id: 'des-blog-magazine',
    name: 'Editorial Magazine Blog Grid',
    description: 'Featured lead article paired with two stacked secondary stories.',
    section: 'design',
    category: 'Blog Layouts',
    tags: ['blog', 'editorial', 'magazine'],
    cssProperties: ['display: grid', 'grid-template-columns', 'gap'],
    popularity: 86,
    createdAt: '2026-12-06',
    html: `<section class="blg">
  <article class="blg-lead"><span class="b-tag">FEATURED</span><h2>Mastering CSS Subgrid in Production</h2><p>Align nested card elements cleanly across responsive tracks.</p></article>
  <div class="blg-side">
    <article><span>GUIDES</span><h4>Container Queries vs Media Queries</h4></article>
    <article><span>MOTION</span><h4>GPU-Friendly Keyframe Choreography</h4></article>
  </div>
</section>`,
    css: `.blg{padding:24px;display:grid;grid-template-columns:1.3fr 1fr;gap:16px;background:#fff;}
.blg-lead{padding:22px;border-radius:16px;background:#f7faf9;border:1px solid #e8eeee;}
.b-tag{padding:3px 9px;border-radius:999px;background:#b6f2d1;font-size:10px;font-weight:700;}
.blg-lead h2{margin:12px 0 8px;font-size:20px;}
.blg-lead p{margin:0;font-size:13px;color:#666;}
.blg-side{display:grid;gap:12px;}
.blg-side article{padding:16px;border-radius:14px;border:1px solid #e8eeee;}
.blg-side span{font-size:10px;font-weight:700;color:#0e7490;}
.blg-side h4{margin:6px 0 0;font-size:14.5px;}`,
  },

  // 19. FAQ Sections
  {
    id: 'des-faq-split',
    name: 'Split Header & Accordion FAQ',
    description: 'Left editorial intro paired with expandable native details questions.',
    section: 'design',
    category: 'FAQ Sections',
    tags: ['faq', 'accordion', 'details'],
    cssProperties: ['display: grid', 'details[open]', 'gap'],
    popularity: 88,
    createdAt: '2026-12-08',
    html: `<section class="faq">
  <div><h2>Frequently Asked Questions</h2><p>Everything about licensing, copying, and exporting snippets.</p></div>
  <div class="faq-list">
    <details open><summary>Can I use snippets in commercial apps?</summary><p>Yes, all snippets are ready for personal and commercial projects.</p></details>
    <details><summary>Do components work without Tailwind?</summary><p>Yes, every snippet provides standalone standard CSS.</p></details>
  </div>
</section>`,
    css: `.faq{padding:28px 24px;display:grid;grid-template-columns:1fr 1.3fr;gap:24px;background:#fff;}
.faq h2{margin:0 0 8px;font-size:22px;}
.faq > div p{margin:0;font-size:13px;color:#666;}
.faq-list{display:grid;gap:10px;}
.faq-list details{padding:12px 14px;border-radius:12px;border:1px solid #e8eeee;background:#f7faf9;}
.faq-list summary{font-weight:600;font-size:13.5px;cursor:pointer;}
.faq-list details p{margin:8px 0 0;font-size:12.5px;color:#555;}`,
  },

  // 20. Contact Sections
  {
    id: 'des-contact-card',
    name: 'Clean Two-Column Contact Section',
    description: 'Direct contact details paired with streamlined message form.',
    section: 'design',
    category: 'Contact Sections',
    tags: ['contact', 'form', 'support'],
    cssProperties: ['display: grid', 'gap', 'border-radius'],
    popularity: 84,
    createdAt: '2026-12-03',
    html: `<section class="cnt-sec">
  <div class="cnt-info"><h2>Get in Touch</h2><p>Questions about custom design systems or team access?</p><strong>hello@cssvault.dev</strong></div>
  <form class="cnt-form" onsubmit="return false;">
    <input type="text" placeholder="Your Name" />
    <input type="email" placeholder="Email Address" />
    <textarea rows="2" placeholder="Tell us about your project..."></textarea>
    <button type="submit">Send Message</button>
  </form>
</section>`,
    css: `.cnt-sec{padding:28px 24px;display:grid;grid-template-columns:1fr 1.2fr;gap:24px;background:#fff;}
.cnt-info h2{margin:0 0 8px;font-size:22px;}
.cnt-info p{margin:0 0 12px;font-size:13px;color:#666;}
.cnt-info strong{font-size:13px;color:#0e7490;}
.cnt-form{display:grid;gap:10px;}
.cnt-form input,.cnt-form textarea{padding:9px 12px;border:1px solid #cbd5e1;border-radius:8px;font-size:13px;font-family:inherit;}
.cnt-form button{padding:10px;border:none;border-radius:8px;background:#151515;color:#fff;font-weight:600;cursor:pointer;}`,
  },

  // 21. Newsletter Sections
  {
    id: 'des-newsletter-pastel',
    name: 'Coastal Newsletter Signup Strip',
    description: 'Compact horizontal newsletter capture block with seafoam surface.',
    section: 'design',
    category: 'Newsletter Sections',
    tags: ['newsletter', 'email', 'subscribe'],
    cssProperties: ['display: flex', 'flex-wrap', 'border-radius'],
    popularity: 87,
    createdAt: '2026-12-07',
    html: `<section class="nl">
  <div><h3>Weekly CSS Digest</h3><p>Fresh layouts, modern selectors, and animation craft every Friday.</p></div>
  <form class="nl-form" onsubmit="return false;"><input type="email" placeholder="you@domain.com" /><button>Subscribe</button></form>
</section>`,
    css: `.nl{margin:20px;padding:24px;border-radius:16px;background:#f7faf9;border:1px solid #e8eeee;display:flex;flex-wrap:wrap;justify-content:space-between;align-items:center;gap:16px;}
.nl h3{margin:0 0 4px;font-size:18px;}
.nl p{margin:0;font-size:12.5px;color:#666;}
.nl-form{display:flex;gap:8px;}
.nl-form input{padding:9px 12px;border-radius:9px;border:1px solid #cbd5e1;font-size:13px;}
.nl-form button{padding:9px 16px;border-radius:9px;border:none;background:#b3ebf2;color:#151515;font-weight:600;cursor:pointer;}`,
  },

  // 22. Checkout Pages
  {
    id: 'des-checkout-summary',
    name: 'Streamlined Two-Pane Checkout',
    description: 'Payment form paired with itemized coastal order summary card.',
    section: 'design',
    category: 'Checkout Pages',
    tags: ['checkout', 'payment', 'ecommerce'],
    cssProperties: ['display: grid', 'grid-template-columns', 'border-radius'],
    popularity: 89,
    createdAt: '2026-12-09',
    html: `<section class="chk">
  <form class="chk-form" onsubmit="return false;"><h3>Payment Details</h3><input placeholder="Cardholder Name" /><input placeholder="4242 •••• •••• 4242" /><button>Pay $49.00</button></form>
  <aside class="chk-sum"><h4>Order Summary</h4><div><span>CSS Vault Pro Kit</span><strong>$49.00</strong></div><div class="tot"><span>Total</span><strong>$49.00</strong></div></aside>
</section>`,
    css: `.chk{padding:24px;display:grid;grid-template-columns:1.2fr 1fr;gap:20px;background:#fff;}
.chk-form{display:grid;gap:10px;}
.chk-form h3{margin:0 0 4px;font-size:17px;}
.chk-form input{padding:9px 12px;border:1px solid #cbd5e1;border-radius:8px;font-size:13px;}
.chk-form button{padding:10px;border:none;border-radius:8px;background:#151515;color:#fff;font-weight:600;cursor:pointer;}
.chk-sum{padding:18px;border-radius:14px;background:#f7faf9;border:1px solid #e8eeee;display:grid;gap:10px;align-content:start;}
.chk-sum h4{margin:0;font-size:14px;}
.chk-sum div{display:flex;justify-content:space-between;font-size:13px;}
.chk-sum .tot{padding-top:10px;border-top:1px solid #e8eeee;font-size:15px;}`,
  },

  // 23. Error Pages
  {
    id: 'des-error-404',
    name: 'Editorial 404 Not Found Page',
    description: 'Clean typographic 404 state with pastel numeral badge and return action.',
    section: 'design',
    category: 'Error Pages',
    tags: ['404', 'error', 'page'],
    cssProperties: ['display: grid', 'place-items', 'text-align'],
    popularity: 88,
    createdAt: '2026-12-08',
    html: `<section class="err">
  <span class="err-code">404</span>
  <h2>Page drifted out to sea</h2>
  <p>The layout or URL you requested could not be located.</p>
  <button>Return Home</button>
</section>`,
    css: `.err{min-height:280px;padding:32px;display:grid;place-content:center;justify-items:center;text-align:center;background:#fff;gap:10px;}
.err-code{padding:6px 18px;border-radius:999px;background:#b3ebf2;font-family:"Space Grotesk",sans-serif;font-weight:700;font-size:28px;color:#151515;}
.err h2{margin:6px 0 0;font-size:22px;}
.err p{margin:0 0 8px;font-size:13.5px;color:#666;}
.err button{padding:10px 20px;border:none;border-radius:10px;background:#151515;color:#fff;font-weight:600;cursor:pointer;}`,
  },

  // 24. Empty States
  {
    id: 'des-empty-state',
    name: 'Minimalist Empty State Card',
    description: 'Friendly zero-data illustration placeholder with clear primary creation action.',
    section: 'design',
    category: 'Empty States',
    tags: ['empty-state', 'onboarding', 'ui'],
    cssProperties: ['border: 1.5px dashed', 'place-items', 'border-radius'],
    popularity: 85,
    createdAt: '2026-12-05',
    html: `<section class="emp">
  <div class="emp-ico">✦</div>
  <h3>No saved snippets yet</h3>
  <p>Bookmark effects and components to build your personal quick-copy kit.</p>
  <button>Explore Library</button>
</section>`,
    css: `.emp{margin:24px;padding:36px 24px;border-radius:18px;border:1.5px dashed #cbd5e1;background:#f7faf9;display:grid;justify-items:center;text-align:center;gap:8px;}
.emp-ico{width:42px;height:42px;border-radius:12px;background:#c9fdf2;display:grid;place-items:center;font-size:18px;}
.emp h3{margin:4px 0 0;font-size:17px;}
.emp p{margin:0 0 8px;font-size:13px;color:#666;max-width:300px;}
.emp button{padding:9px 18px;border:none;border-radius:9px;background:#151515;color:#fff;font-size:13px;font-weight:600;cursor:pointer;}`,
  },

  // 25. Skeleton Screens
  {
    id: 'des-skeleton-dashboard-screen',
    name: 'Full Dashboard Skeleton Screen',
    description: 'Complete multi-block page skeleton mirroring header, KPI row, and table shimmer.',
    section: 'design',
    category: 'Skeleton Screens',
    tags: ['skeleton', 'loading', 'screen'],
    cssProperties: ['linear-gradient', 'background-size', 'animation'],
    popularity: 87,
    createdAt: '2026-12-07',
    html: `<section class="sk-scr">
  <div class="sk-bar"></div>
  <div class="sk-kpis"><div class="sk-b"></div><div class="sk-b"></div><div class="sk-b"></div></div>
  <div class="sk-tbl"></div>
</section>`,
    css: `.sk-scr{padding:24px;background:#fff;display:grid;gap:14px;}
.sk-bar,.sk-b,.sk-tbl{border-radius:10px;background:linear-gradient(90deg,#f1f5f9 25%,#e2e8f0 50%,#f1f5f9 75%);background-size:200% 100%;animation:skM 1.4s infinite linear;}
.sk-bar{height:28px;width:45%;}
.sk-kpis{display:grid;grid-template-columns:repeat(3,1fr);gap:12px;}
.sk-b{height:72px;}
.sk-tbl{height:110px;}
@keyframes skM{to{background-position:-200% 0;}}`,
  },
];
