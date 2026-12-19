import { Snippet } from '../types/vault';

interface ButtonSpec {
  id: string;
  name: string;
  desc: string;
  label: string;
  tags: string[];
  props: string[];
  bg?: string;
  popularity: number;
  featured?: boolean;
  html?: string;
  css: string;
}

const BUTTON_SPECS: ButtonSpec[] = [
  {
    id: 'btn-001',
    name: 'Crisp Ink Primary',
    desc: 'High-contrast minimal button with subtle elevation lift on hover.',
    label: 'Get Started',
    tags: ['solid', 'primary', 'minimal'],
    props: ['background', 'transform', 'box-shadow'],
    popularity: 95,
    featured: true,
    css: `.btn { padding: 12px 24px; border: none; border-radius: 10px; background: #151515; color: #fff; font-weight: 600; font-size: 14px; cursor: pointer; transition: transform .18s ease, box-shadow .18s ease; }
.btn:hover { transform: translateY(-2px); box-shadow: 0 10px 20px -10px rgba(0,0,0,.45); }
.btn:active { transform: translateY(0); }`,
  },
  {
    id: 'btn-002',
    name: 'Aqua Pill Highlight',
    desc: 'Rounded pill CTA with soft aqua surface and ocean border.',
    label: 'Explore Vault',
    tags: ['pill', 'aqua', 'rounded'],
    props: ['border-radius', 'background', 'border'],
    popularity: 92,
    css: `.btn { padding: 11px 26px; border-radius: 999px; border: 1.5px solid #0284c7; background: #e0f2fe; color: #0c4a6e; font-weight: 600; font-size: 14px; cursor: pointer; transition: all .2s ease; }
.btn:hover { background: #0284c7; color: #fff; }`,
  },
  {
    id: 'btn-003',
    name: 'Sliding Fill Sweep',
    desc: 'Left-to-right background wipe using ::before pseudo-element.',
    label: 'Slide Action',
    tags: ['sweep', 'hover', 'pseudo'],
    props: ['::before', 'transform', 'overflow'],
    popularity: 94,
    featured: true,
    css: `.btn { position: relative; overflow: hidden; padding: 12px 26px; border: 1.5px solid #0f172a; border-radius: 8px; background: transparent; color: #0f172a; font-weight: 600; font-size: 14px; cursor: pointer; transition: color .25s ease; z-index: 1; }
.btn::before { content: ""; position: absolute; inset: 0; background: #0f172a; transform: translateX(-101%); transition: transform .28s cubic-bezier(.22,1,.36,1); z-index: -1; }
.btn:hover { color: #fff; }
.btn:hover::before { transform: translateX(0); }`,
  },
  {
    id: 'btn-004',
    name: '3D Tactile Push Button',
    desc: 'Physical bottom-lip shadow that compresses cleanly when clicked.',
    label: 'Press Me',
    tags: ['3d', 'tactile', 'push'],
    props: ['box-shadow', 'transform', 'active'],
    popularity: 93,
    css: `.btn { padding: 12px 24px; border: 2px solid #0f172a; border-radius: 10px; background: #38bdf8; color: #0f172a; font-weight: 700; font-size: 14px; cursor: pointer; box-shadow: 0 5px 0 #0f172a; transition: transform .1s ease, box-shadow .1s ease; }
.btn:hover { background: #7dd3fc; }
.btn:active { transform: translateY(4px); box-shadow: 0 1px 0 #0f172a; }`,
  },
  {
    id: 'btn-005',
    name: 'Offset Brutalist Shadow',
    desc: 'Neo-brutalist sharp border with diagonal offset shadow snap.',
    label: 'Deploy Build',
    tags: ['brutalist', 'offset', 'sharp'],
    props: ['box-shadow', 'border', 'transform'],
    popularity: 90,
    css: `.btn { padding: 12px 24px; border: 2px solid #151515; border-radius: 4px; background: #bef264; color: #151515; font-weight: 700; font-size: 14px; cursor: pointer; box-shadow: 4px 4px 0 #151515; transition: transform .15s ease, box-shadow .15s ease; }
.btn:hover { transform: translate(-2px, -2px); box-shadow: 6px 6px 0 #151515; }
.btn:active { transform: translate(3px, 3px); box-shadow: 1px 1px 0 #151515; }`,
  },
  {
    id: 'btn-006',
    name: 'Dual Gradient Glow',
    desc: 'Vibrant gradient CTA with soft matched ambient drop glow.',
    label: 'Upgrade Pro',
    tags: ['gradient', 'glow', 'cta'],
    props: ['linear-gradient', 'box-shadow', 'filter'],
    popularity: 91,
    css: `.btn { padding: 12px 28px; border: none; border-radius: 12px; background: linear-gradient(135deg, #2563eb, #06b6d4); color: #fff; font-weight: 600; font-size: 14px; cursor: pointer; box-shadow: 0 10px 24px -8px rgba(6,182,212,.65); transition: transform .2s ease, filter .2s ease; }
.btn:hover { transform: translateY(-2px); filter: brightness(1.08); }`,
  },
  {
    id: 'btn-007',
    name: 'Glassmorphic Frost CTA',
    desc: 'Translucent glass button with specular top rim over dark surface.',
    label: 'Launch Studio',
    tags: ['glass', 'frosted', 'backdrop-filter'],
    props: ['backdrop-filter', 'border', 'background'],
    bg: '#0f172a',
    popularity: 89,
    css: `.btn { padding: 12px 26px; border-radius: 12px; border: 1px solid rgba(255,255,255,.32); background: rgba(255,255,255,.14); backdrop-filter: blur(12px); color: #fff; font-weight: 600; font-size: 14px; cursor: pointer; transition: background .2s ease, transform .2s ease; }
.btn:hover { background: rgba(255,255,255,.24); transform: translateY(-1px); }`,
  },
  {
    id: 'btn-008',
    name: 'Animated Shimmer Glint',
    desc: 'Diagonal specular light glint glides across button on hover.',
    label: 'Claim Offer',
    tags: ['shimmer', 'glint', 'shine'],
    props: ['::after', 'skewX', 'transition'],
    popularity: 92,
    css: `.btn { position: relative; overflow: hidden; padding: 12px 28px; border: none; border-radius: 10px; background: #0f766e; color: #fff; font-weight: 600; font-size: 14px; cursor: pointer; }
.btn::after { content: ""; position: absolute; top: 0; left: -75%; width: 45%; height: 100%; background: linear-gradient(90deg, transparent, rgba(255,255,255,.4), transparent); transform: skewX(-24deg); transition: left .55s ease; }
.btn:hover::after { left: 130%; }`,
  },
  {
    id: 'btn-009',
    name: 'Corner Bracket Reveal',
    desc: 'Architectural outline button whose corner ticks expand on hover.',
    label: 'Inspect Frame',
    tags: ['outline', 'brackets', 'editorial'],
    props: ['::before', '::after', 'border'],
    popularity: 85,
    css: `.btn { position: relative; padding: 12px 26px; border: 1px solid #cbd5e1; background: #fff; color: #0f172a; font-weight: 600; font-size: 14px; cursor: pointer; transition: border-color .2s; }
.btn::before, .btn::after { content: ""; position: absolute; width: 8px; height: 8px; border: 2px solid #0284c7; transition: all .25s ease; }
.btn::before { top: -2px; left: -2px; border-right: 0; border-bottom: 0; }
.btn::after { bottom: -2px; right: -2px; border-left: 0; border-top: 0; }
.btn:hover::before, .btn:hover::after { width: 100%; height: 100%; }`,
  },
  {
    id: 'btn-010',
    name: 'Gradient Border Cutout',
    desc: 'White interior pill wrapped in a crisp gradient ring.',
    label: 'Connect API',
    tags: ['gradient-border', 'pill', 'modern'],
    props: ['background-clip', 'border', 'linear-gradient'],
    popularity: 88,
    css: `.btn { padding: 11px 26px; border-radius: 999px; border: 2px solid transparent; background: linear-gradient(#fff, #fff) padding-box, linear-gradient(120deg, #0ea5e9, #10b981) border-box; color: #0f172a; font-weight: 600; font-size: 14px; cursor: pointer; transition: transform .2s ease; }
.btn:hover { transform: scale(1.03); }`,
  },
  {
    id: 'btn-011',
    name: 'Split Arrow Reveal',
    desc: 'Arrow icon slides smoothly into view while text shifts left.',
    label: 'Continue',
    tags: ['icon', 'arrow', 'micro-interaction'],
    props: ['transform', 'opacity', 'gap'],
    html: `<button class="btn"><span>Continue</span><span class="ico">→</span></button>`,
    css: `.btn { display: inline-flex; align-items: center; gap: 0; padding: 12px 24px; border: none; border-radius: 10px; background: #1e293b; color: #fff; font-weight: 600; font-size: 14px; cursor: pointer; transition: gap .22s ease, padding .22s ease; }
.ico { width: 0; opacity: 0; overflow: hidden; transition: all .22s ease; }
.btn:hover { gap: 8px; padding-right: 20px; }
.btn:hover .ico { width: 16px; opacity: 1; }`,
    popularity: 93,
  },
  {
    id: 'btn-012',
    name: 'Neon Edge Pulse',
    desc: 'Cybernetic dark button with cyan outer glow pulse on hover.',
    label: 'Initialize',
    tags: ['neon', 'glow', 'dark'],
    props: ['box-shadow', 'border-color', 'color'],
    bg: '#090d16',
    popularity: 86,
    css: `.btn { padding: 12px 26px; border-radius: 8px; border: 1.5px solid #22d3ee; background: transparent; color: #22d3ee; font-weight: 600; font-size: 14px; letter-spacing: .04em; cursor: pointer; transition: all .22s ease; }
.btn:hover { background: #22d3ee; color: #090d16; box-shadow: 0 0 24px rgba(34,211,238,.65); }`,
  },
  {
    id: 'btn-013',
    name: 'Double-Deck Text Roll',
    desc: 'Stacked duplicate text label flips upward seamlessly on hover.',
    label: 'Book Demo',
    tags: ['text-roll', 'overflow', 'kinetic'],
    props: ['transform', 'overflow', 'transition'],
    html: `<button class="btn"><span class="track"><span>Book Demo</span><span>Let's Go →</span></span></button>`,
    css: `.btn { height: 44px; padding: 0 24px; border: 1.5px solid #151515; border-radius: 999px; background: #fff; color: #151515; font-weight: 600; font-size: 14px; overflow: hidden; cursor: pointer; }
.track { display: flex; flex-direction: column; transition: transform .28s cubic-bezier(.22,1,.36,1); }
.track span { height: 42px; display: grid; place-items: center; }
.btn:hover .track { transform: translateY(-42px); }`,
    popularity: 91,
  },
  {
    id: 'btn-014',
    name: 'Soft Neumorphic Pill',
    desc: 'Extruded pastel surface shadow that inverts into pressed inset on active.',
    label: 'Soft Touch',
    tags: ['neumorphic', 'soft', 'inset'],
    props: ['box-shadow', 'background', 'active'],
    bg: '#e6ecf2',
    popularity: 82,
    css: `.btn { padding: 12px 26px; border: none; border-radius: 999px; background: #e6ecf2; color: #334155; font-weight: 600; font-size: 14px; cursor: pointer; box-shadow: 6px 6px 12px #c4ccd4, -6px -6px 12px #ffffff; transition: box-shadow .18s ease; }
.btn:active { box-shadow: inset 4px 4px 8px #c4ccd4, inset -4px -4px 8px #ffffff; }`,
  },
  {
    id: 'btn-015',
    name: 'Pulse Ring Beacon',
    desc: 'Button with expanding outer halo pulse ring on hover.',
    label: 'Live Stream',
    tags: ['pulse', 'ring', 'keyframes'],
    props: ['animation', '::after', 'opacity'],
    popularity: 87,
    css: `.btn { position: relative; padding: 12px 24px; border: none; border-radius: 10px; background: #e11d48; color: #fff; font-weight: 600; font-size: 14px; cursor: pointer; }
.btn::after { content: ""; position: absolute; inset: 0; border-radius: inherit; border: 2px solid #e11d48; opacity: 0; }
.btn:hover::after { animation: btnPulse 1.1s ease-out infinite; }
@keyframes btnPulse { 0% { transform: scale(1); opacity: .7; } 100% { transform: scale(1.22, 1.45); opacity: 0; } }`,
  },
];

// Programmatically expand with 90+ genuinely distinct styled CSS button variations across 10 curated families
interface FamilyPreset {
  familyName: string;
  tags: string[];
  props: string[];
  variants: {
    suffix: string;
    label: string;
    desc: string;
    bgStage?: string;
    css: string;
    html?: string;
  }[];
}

const BUTTON_FAMILIES: FamilyPreset[] = [
  {
    familyName: 'Solid Palette',
    tags: ['solid', 'color', 'flat'],
    props: ['background', 'color', 'transition'],
    variants: [
      { suffix: 'Emerald Action', label: 'Save Changes', desc: 'Clean emerald action button with subtle dark hover shift.', css: `.btn{padding:11px 22px;border:none;border-radius:8px;background:#10b981;color:#fff;font-weight:600;font-size:14px;cursor:pointer;transition:background .18s;}.btn:hover{background:#059669;}` },
      { suffix: 'Cobalt Studio', label: 'Publish Site', desc: 'Crisp cobalt blue button tuned for primary form submissions.', css: `.btn{padding:11px 22px;border:none;border-radius:8px;background:#2563eb;color:#fff;font-weight:600;font-size:14px;cursor:pointer;transition:background .18s;}.btn:hover{background:#1d4ed8;}` },
      { suffix: 'Coral Accent', label: 'Delete Item', desc: 'Warm coral destructive button with crisp focus feedback.', css: `.btn{padding:11px 22px;border:none;border-radius:8px;background:#f43f5e;color:#fff;font-weight:600;font-size:14px;cursor:pointer;transition:background .18s;}.btn:hover{background:#e11d48;}` },
      { suffix: 'Amber Warning', label: 'Review Alert', desc: 'High-visibility amber solid button with dark ink text.', css: `.btn{padding:11px 22px;border:none;border-radius:8px;background:#fbbf24;color:#151515;font-weight:700;font-size:14px;cursor:pointer;transition:background .18s;}.btn:hover{background:#f59e0b;}` },
      { suffix: 'Indigo Minimal', label: 'Create Token', desc: 'Deep indigo button with soft micro-scale active state.', css: `.btn{padding:11px 22px;border:none;border-radius:10px;background:#4f46e5;color:#fff;font-weight:600;font-size:14px;cursor:pointer;transition:all .15s;}.btn:hover{background:#4338ca;}.btn:active{transform:scale(.97);}` },
      { suffix: 'Teal Horizon', label: 'Sync Workspace', desc: 'Balanced teal primary CTA with smooth border radius.', css: `.btn{padding:11px 22px;border:none;border-radius:10px;background:#0d9488;color:#fff;font-weight:600;font-size:14px;cursor:pointer;transition:background .18s;}.btn:hover{background:#0f766e;}` },
      { suffix: 'Slate Crisp', label: 'Archive Thread', desc: 'Muted slate utility button for secondary workflow actions.', css: `.btn{padding:11px 22px;border:none;border-radius:8px;background:#475569;color:#fff;font-weight:600;font-size:14px;cursor:pointer;transition:background .18s;}.btn:hover{background:#334155;}` },
      { suffix: 'Violet Vivid', label: 'Generate Key', desc: 'Rich violet button with bright hover contrast.', css: `.btn{padding:11px 22px;border:none;border-radius:10px;background:#7c3aed;color:#fff;font-weight:600;font-size:14px;cursor:pointer;transition:background .18s;}.btn:hover{background:#6d28d9;}` },
      { suffix: 'Sky Pastel', label: 'Quick Preview', desc: 'Soft sky pastel button with dark editorial typography.', css: `.btn{padding:11px 22px;border:1px solid #7dd3fc;border-radius:10px;background:#bae6fd;color:#0c4a6e;font-weight:600;font-size:14px;cursor:pointer;transition:background .18s;}.btn:hover{background:#7dd3fc;}` },
      { suffix: 'Mint Fresh', label: 'Copy Token', desc: 'Refreshing mint pastel button with deep forest text.', css: `.btn{padding:11px 22px;border:1px solid #6ee7b7;border-radius:10px;background:#a7f3d0;color:#064e3b;font-weight:600;font-size:14px;cursor:pointer;transition:background .18s;}.btn:hover{background:#6ee7b7;}` },
    ],
  },
  {
    familyName: 'Outline & Ghost',
    tags: ['outline', 'ghost', 'border'],
    props: ['border', 'background', 'color'],
    variants: [
      { suffix: 'Hairline Ink', label: 'Read Docs', desc: '1px editorial hairline border button with soft tint hover.', css: `.btn{padding:10px 22px;border:1px solid #cbd5e1;border-radius:8px;background:#fff;color:#151515;font-weight:600;font-size:14px;cursor:pointer;transition:all .18s;}.btn:hover{border-color:#151515;background:#f8fafc;}` },
      { suffix: 'Thick Stroke Fill', label: 'Sign In', desc: '2px bold stroke button that fills completely on hover.', css: `.btn{padding:10px 22px;border:2px solid #0284c7;border-radius:10px;background:transparent;color:#0284c7;font-weight:700;font-size:14px;cursor:pointer;transition:all .2s;}.btn:hover{background:#0284c7;color:#fff;}` },
      { suffix: 'Dashed Draft', label: 'Add Block', desc: 'Dashed wireframe outline ideal for add-item controls.', css: `.btn{padding:10px 22px;border:1.5px dashed #64748b;border-radius:10px;background:#f8fafc;color:#334155;font-weight:600;font-size:14px;cursor:pointer;transition:all .2s;}.btn:hover{border-color:#0284c7;color:#0284c7;background:#f0f9ff;}` },
      { suffix: 'Double Frame', label: 'View Archive', desc: 'Classic double-line outline frame with refined spacing.', css: `.btn{padding:10px 22px;border:4px double #151515;border-radius:4px;background:#fff;color:#151515;font-weight:600;font-size:14px;cursor:pointer;transition:all .2s;}.btn:hover{background:#151515;color:#fff;}` },
      { suffix: 'Ghost Hover Tint', label: 'Cancel', desc: 'Borderless ghost button that reveals a pill surface on hover.', css: `.btn{padding:10px 20px;border:none;border-radius:8px;background:transparent;color:#475569;font-weight:600;font-size:14px;cursor:pointer;transition:all .18s;}.btn:hover{background:#e2e8f0;color:#0f172a;}` },
      { suffix: 'Underline Editorial', label: 'Learn More', desc: 'Text button with growing bottom hairline rule.', css: `.btn{padding:8px 4px;border:none;border-bottom:2px solid #cbd5e1;background:transparent;color:#151515;font-weight:600;font-size:14px;cursor:pointer;transition:border-color .2s,color .2s;}.btn:hover{border-bottom-color:#0284c7;color:#0284c7;}` },
      { suffix: 'Inset Ring Outline', label: 'Select Plan', desc: 'Dual-ring outline effect achieved via box-shadow inset.', css: `.btn{padding:11px 24px;border:1.5px solid #0f172a;border-radius:10px;background:#fff;color:#0f172a;font-weight:600;font-size:14px;cursor:pointer;transition:box-shadow .2s;}.btn:hover{box-shadow:inset 0 0 0 2px #0f172a;}` },
      { suffix: 'Dotted Mono', label: 'Inspect CSS', desc: 'Monospace dotted-border button for developer tools.', css: `.btn{padding:10px 20px;border:1.5px dotted #0d9488;border-radius:6px;background:#f0fdfa;color:#0f766e;font-family:"JetBrains Mono",monospace;font-size:13px;font-weight:600;cursor:pointer;transition:all .2s;}.btn:hover{border-style:solid;background:#ccfbf1;}` },
      { suffix: 'White on Dark Ghost', label: 'Explore API', desc: 'Crisp white outline button designed for dark hero banners.', bgStage: '#0f172a', css: `.btn{padding:11px 24px;border:1.5px solid rgba(255,255,255,.55);border-radius:999px;background:transparent;color:#fff;font-weight:600;font-size:14px;cursor:pointer;transition:all .2s;}.btn:hover{background:#fff;color:#0f172a;border-color:#fff;}` },
      { suffix: 'Split Border Accent', label: 'Filter Results', desc: 'Subtle grey border with bold ocean-blue left accent bar.', css: `.btn{padding:10px 20px;border:1px solid #e2e8f0;border-left:4px solid #0284c7;border-radius:6px;background:#fff;color:#151515;font-weight:600;font-size:14px;cursor:pointer;transition:background .18s;}.btn:hover{background:#f0f9ff;}` },
    ],
  },
  {
    familyName: 'Gradient & Aurora',
    tags: ['gradient', 'colorful', 'modern'],
    props: ['linear-gradient', 'background-size', 'background-position'],
    variants: [
      { suffix: 'Sunset Coral', label: 'Get Started', desc: 'Warm coral-to-amber gradient with hover shift.', css: `.btn{padding:12px 26px;border:none;border-radius:999px;background:linear-gradient(120deg,#f43f5e,#fb923c);color:#fff;font-weight:600;font-size:14px;cursor:pointer;transition:transform .2s,filter .2s;}.btn:hover{transform:translateY(-2px);filter:saturate(1.15);}` },
      { suffix: 'Oceanic Breeze', label: 'Dive In', desc: 'Coastal aqua-to-teal linear gradient with clean text.', css: `.btn{padding:12px 26px;border:none;border-radius:12px;background:linear-gradient(135deg,#38bdf8,#14b8a6);color:#fff;font-weight:600;font-size:14px;cursor:pointer;transition:transform .2s;}.btn:hover{transform:translateY(-2px);}` },
      { suffix: 'Violet Prism', label: 'Unlock Pro', desc: 'Animated background-position gradient glide on hover.', css: `.btn{padding:12px 26px;border:none;border-radius:10px;background:linear-gradient(90deg,#6366f1,#ec4899,#6366f1);background-size:200% auto;color:#fff;font-weight:600;font-size:14px;cursor:pointer;transition:background-position .4s ease;}.btn:hover{background-position:right center;}` },
      { suffix: 'Mint Lagoon', label: 'Download Kit', desc: 'Soft pastel gradient combining seafoam and mint tones.', css: `.btn{padding:12px 26px;border:1px solid #85d1db;border-radius:12px;background:linear-gradient(135deg,#b3ebf2,#b6f2d1);color:#151515;font-weight:700;font-size:14px;cursor:pointer;transition:box-shadow .2s;}.btn:hover{box-shadow:0 8px 20px -6px rgba(133,209,219,.8);}` },
      { suffix: 'Midnight Velvet', label: 'Enter Vault', desc: 'Sleek charcoal gradient button with subtle inner sheen.', css: `.btn{padding:12px 26px;border:1px solid #334155;border-radius:10px;background:linear-gradient(180deg,#334155,#0f172a);color:#fff;font-weight:600;font-size:14px;cursor:pointer;transition:filter .2s;}.btn:hover{filter:brightness(1.15);}` },
      { suffix: 'Citrus Pop', label: 'Try Free', desc: 'Bright lime-to-emerald gradient for energetic CTAs.', css: `.btn{padding:12px 26px;border:none;border-radius:999px;background:linear-gradient(135deg,#84cc16,#10b981);color:#fff;font-weight:700;font-size:14px;cursor:pointer;transition:transform .18s;}.btn:hover{transform:scale(1.04);}` },
      { suffix: 'Iridescent Pastel', label: 'Create Magic', desc: 'Dreamy multi-pastel gradient surface with subtle border.', css: `.btn{padding:12px 26px;border:1px solid rgba(0,0,0,.08);border-radius:12px;background:linear-gradient(120deg,#bae6fd,#ddd6fe,#fbcfe8);color:#1e293b;font-weight:700;font-size:14px;cursor:pointer;transition:transform .2s;}.btn:hover{transform:translateY(-2px);}` },
      { suffix: 'Solar Flare', label: 'Boost Speed', desc: 'High-contrast orange-gold gradient with shadow lift.', css: `.btn{padding:12px 26px;border:none;border-radius:10px;background:linear-gradient(135deg,#f59e0b,#ef4444);color:#fff;font-weight:600;font-size:14px;cursor:pointer;box-shadow:0 8px 20px -8px rgba(239,68,68,.5);transition:transform .2s;}.btn:hover{transform:translateY(-2px);}` },
      { suffix: 'Nordic Frost', label: 'View Spec', desc: 'Subtle ice-blue vertical gradient for clean interfaces.', css: `.btn{padding:11px 24px;border:1px solid #cbd5e1;border-radius:10px;background:linear-gradient(180deg,#ffffff,#e2e8f0);color:#0f172a;font-weight:600;font-size:14px;cursor:pointer;}.btn:hover{background:linear-gradient(180deg,#f8fafc,#cbd5e1);}` },
      { suffix: 'Cyber Magenta', label: 'Start Session', desc: 'Rich purple-to-cyan gradient suited for dark layouts.', bgStage: '#090d16', css: `.btn{padding:12px 26px;border:none;border-radius:999px;background:linear-gradient(90deg,#a855f7,#06b6d4);color:#fff;font-weight:600;font-size:14px;cursor:pointer;transition:box-shadow .2s;}.btn:hover{box-shadow:0 0 22px rgba(168,85,247,.55);}` },
    ],
  },
  {
    familyName: 'Directional Sweeps',
    tags: ['sweep', 'fill', 'hover'],
    props: ['::before', 'transform', 'clip-path'],
    variants: [
      { suffix: 'Bottom-Up Curtain', label: 'Upload File', desc: 'Fill rises smoothly from bottom edge on hover.', css: `.btn{position:relative;overflow:hidden;padding:11px 24px;border:1.5px solid #0284c7;border-radius:8px;background:#fff;color:#0284c7;font-weight:600;font-size:14px;cursor:pointer;z-index:1;transition:color .25s;}.btn::before{content:"";position:absolute;inset:0;background:#0284c7;transform:translateY(101%);transition:transform .25s ease;z-index:-1;}.btn:hover{color:#fff;}.btn:hover::before{transform:translateY(0);}` },
      { suffix: 'Top-Down Drop', label: 'Fetch Data', desc: 'Fill drops from top edge with snappy ease.', css: `.btn{position:relative;overflow:hidden;padding:11px 24px;border:1.5px solid #0f766e;border-radius:8px;background:#fff;color:#0f766e;font-weight:600;font-size:14px;cursor:pointer;z-index:1;transition:color .25s;}.btn::before{content:"";position:absolute;inset:0;background:#0f766e;transform:translateY(-101%);transition:transform .25s ease;z-index:-1;}.btn:hover{color:#fff;}.btn:hover::before{transform:translateY(0);}` },
      { suffix: 'Center Outward Expand', label: 'Expand View', desc: 'Circular fill blooms outward from the button center.', css: `.btn{position:relative;overflow:hidden;padding:11px 26px;border:1.5px solid #151515;border-radius:999px;background:#fff;color:#151515;font-weight:600;font-size:14px;cursor:pointer;z-index:1;transition:color .3s;}.btn::before{content:"";position:absolute;top:50%;left:50%;width:12px;height:12px;border-radius:50%;background:#151515;transform:translate(-50%,-50%) scale(0);transition:transform .4s ease;z-index:-1;}.btn:hover{color:#fff;}.btn:hover::before{transform:translate(-50%,-50%) scale(22);}` },
      { suffix: 'Diagonal Slash Fill', label: 'Run Check', desc: 'Angled 45-degree skew fill sweeps across button.', css: `.btn{position:relative;overflow:hidden;padding:11px 26px;border:1.5px solid #4f46e5;border-radius:8px;background:#fff;color:#4f46e5;font-weight:600;font-size:14px;cursor:pointer;z-index:1;transition:color .25s;}.btn::before{content:"";position:absolute;inset:0 -20%;background:#4f46e5;transform:skewX(-25deg) scaleX(0);transform-origin:left;transition:transform .3s ease;z-index:-1;}.btn:hover{color:#fff;}.btn:hover::before{transform:skewX(-25deg) scaleX(1.2);}` },
      { suffix: 'Dual Split Doors', label: 'Open Vault', desc: 'Left and right halves close inward from edges.', css: `.btn{position:relative;overflow:hidden;padding:11px 26px;border:1.5px solid #151515;border-radius:8px;background:#fff;color:#151515;font-weight:600;font-size:14px;cursor:pointer;z-index:1;transition:color .25s;}.btn::before,.btn::after{content:"";position:absolute;top:0;width:51%;height:100%;background:#151515;transition:transform .28s ease;z-index:-1;}.btn::before{left:0;transform:translateX(-101%);}.btn::after{right:0;transform:translateX(101%);}.btn:hover{color:#fff;}.btn:hover::before,.btn:hover::after{transform:translateX(0);}` },
      { suffix: 'Horizontal Pinch', label: 'Lock State', desc: 'Fill expands horizontally from center axis.', css: `.btn{position:relative;overflow:hidden;padding:11px 26px;border:1.5px solid #0e7490;border-radius:8px;background:#fff;color:#0e7490;font-weight:600;font-size:14px;cursor:pointer;z-index:1;transition:color .25s;}.btn::before{content:"";position:absolute;inset:0;background:#0e7490;transform:scaleX(0);transition:transform .28s ease;z-index:-1;}.btn:hover{color:#fff;}.btn:hover::before{transform:scaleX(1);}` },
      { suffix: 'Vertical Shutter', label: 'Toggle Grid', desc: 'Fill expands vertically from middle line.', css: `.btn{position:relative;overflow:hidden;padding:11px 26px;border:1.5px solid #be123c;border-radius:8px;background:#fff;color:#be123c;font-weight:600;font-size:14px;cursor:pointer;z-index:1;transition:color .25s;}.btn::before{content:"";position:absolute;inset:0;background:#be123c;transform:scaleY(0);transition:transform .25s ease;z-index:-1;}.btn:hover{color:#fff;}.btn:hover::before{transform:scaleY(1);}` },
      { suffix: 'Spotlight Follow Hover', label: 'Focus Mode', desc: 'Soft radial highlight widens inside dark surface.', bgStage: '#0f172a', css: `.btn{position:relative;overflow:hidden;padding:12px 26px;border:1px solid #334155;border-radius:10px;background:#1e293b;color:#f8fafc;font-weight:600;font-size:14px;cursor:pointer;z-index:1;}.btn::before{content:"";position:absolute;inset:0;background:radial-gradient(circle at center,rgba(56,189,248,.45),transparent 70%);opacity:0;transition:opacity .25s;z-index:-1;}.btn:hover::before{opacity:1;}` },
      { suffix: 'Underline Bar Expand', label: 'Explore Guide', desc: 'Bottom underline bar expands to full width smoothly.', css: `.btn{position:relative;padding:11px 20px;border:none;background:#f8fafc;color:#151515;font-weight:600;font-size:14px;border-radius:8px;cursor:pointer;}.btn::after{content:"";position:absolute;left:12%;right:12%;bottom:5px;height:2.5px;background:#0284c7;transform:scaleX(0);transition:transform .25s ease;}.btn:hover::after{transform:scaleX(1);}` },
    ],
  },
  {
    familyName: '3D & Tactile',
    tags: ['3d', 'tactile', 'shadow'],
    props: ['box-shadow', 'transform', 'perspective'],
    variants: [
      { suffix: 'Mint Chunky Key', label: 'Confirm', desc: 'Mechanical keycap feel with crisp mint top and teal lip.', css: `.btn{padding:12px 24px;border:none;border-radius:12px;background:#b6f2d1;color:#151515;font-weight:700;font-size:14px;cursor:pointer;box-shadow:0 5px 0 #14b8a6;transition:all .1s;}.btn:active{transform:translateY(4px);box-shadow:0 1px 0 #14b8a6;}` },
      { suffix: 'Coral Arcade', label: 'Start Game', desc: 'Retro arcade push button with deep crimson base.', css: `.btn{padding:12px 26px;border:none;border-radius:999px;background:#fb7185;color:#fff;font-weight:700;font-size:14px;cursor:pointer;box-shadow:0 6px 0 #be123c;transition:all .1s;}.btn:active{transform:translateY(5px);box-shadow:0 1px 0 #be123c;}` },
      { suffix: 'Bevel Classic', label: 'Apply Filter', desc: 'Crisp top highlight and bottom shadow bevel.', css: `.btn{padding:11px 22px;border:1px solid #94a3b8;border-radius:6px;background:linear-gradient(180deg,#f8fafc,#cbd5e1);color:#0f172a;font-weight:600;font-size:14px;cursor:pointer;box-shadow:inset 0 1px 0 #fff,0 2px 4px rgba(0,0,0,.1);}.btn:active{background:#cbd5e1;box-shadow:inset 0 2px 4px rgba(0,0,0,.15);}` },
      { suffix: 'Isometric Cube', label: 'Build', desc: 'Skewed 3D isometric edge shadow that flattens on press.', css: `.btn{padding:12px 24px;border:2px solid #0f172a;background:#fde047;color:#0f172a;font-weight:700;font-size:14px;cursor:pointer;box-shadow:-4px 4px 0 #0f172a;transition:all .12s;}.btn:hover{transform:translate(2px,-2px);box-shadow:-6px 6px 0 #0f172a;}.btn:active{transform:translate(-3px,3px);box-shadow:-1px 1px 0 #0f172a;}` },
      { suffix: 'Deep Float Pill', label: 'Subscribe', desc: 'Elevated white pill with generous soft ambient shadow.', css: `.btn{padding:12px 28px;border:1px solid #e2e8f0;border-radius:999px;background:#fff;color:#0f172a;font-weight:600;font-size:14px;cursor:pointer;box-shadow:0 12px 24px -10px rgba(15,23,42,.25);transition:all .2s;}.btn:hover{transform:translateY(-3px);box-shadow:0 18px 28px -10px rgba(15,23,42,.32);}` },
      { suffix: 'Perspective Tilt', label: '3D Hover', desc: 'Subtle X-axis perspective lean on hover.', css: `.btn{padding:12px 24px;border:none;border-radius:10px;background:#0284c7;color:#fff;font-weight:600;font-size:14px;cursor:pointer;transition:transform .25s ease;}.btn:hover{transform:perspective(300px) rotateX(12deg) translateY(-2px);}` },
      { suffix: 'Sunken Well Press', label: 'Record', desc: 'Soft inner shadow depression when pressed.', css: `.btn{padding:12px 24px;border:1px solid #cbd5e1;border-radius:10px;background:#f1f5f9;color:#0f172a;font-weight:600;font-size:14px;cursor:pointer;transition:box-shadow .15s;}.btn:hover{background:#e2e8f0;}.btn:active{box-shadow:inset 0 3px 6px rgba(0,0,0,.18);}` },
      { suffix: 'Layered Paper Stack', label: 'Duplicate', desc: 'Stacked dual paper card shadows beneath primary label.', css: `.btn{padding:11px 24px;border:1.5px solid #151515;border-radius:8px;background:#fff;color:#151515;font-weight:600;font-size:14px;cursor:pointer;box-shadow:3px 3px 0 #b3ebf2, 6px 6px 0 #151515;transition:all .15s;}.btn:hover{transform:translate(-2px,-2px);box-shadow:5px 5px 0 #b3ebf2, 8px 8px 0 #151515;}` },
      { suffix: 'Rubber Band Bounce', label: 'Bounce', desc: 'Springy cubic-bezier overshoot on hover.', css: `.btn{padding:12px 26px;border:none;border-radius:999px;background:#0f172a;color:#fff;font-weight:600;font-size:14px;cursor:pointer;transition:transform .35s cubic-bezier(.34,1.56,.64,1);}.btn:hover{transform:scale(1.08);}` },
    ],
  },
  {
    familyName: 'Icon & Split Actions',
    tags: ['icon', 'split', 'action'],
    props: ['display: inline-flex', 'gap', 'transform'],
    variants: [
      { suffix: 'Plus Spin Add', label: 'New Project', desc: 'Plus glyph rotates 90 degrees cleanly on hover.', html: `<button class="btn"><span class="ico">+</span><span>New Project</span></button>`, css: `.btn{display:inline-flex;align-items:center;gap:8px;padding:11px 20px;border:none;border-radius:10px;background:#151515;color:#fff;font-weight:600;font-size:14px;cursor:pointer;}.ico{display:inline-block;font-size:18px;line-height:1;transition:transform .25s ease;}.btn:hover .ico{transform:rotate(90deg);}` },
      { suffix: 'Download Drop Icon', label: 'Download ZIP', desc: 'Arrow dips down smoothly on hover to signal download.', html: `<button class="btn"><span>Download ZIP</span><span class="ico">↓</span></button>`, css: `.btn{display:inline-flex;align-items:center;gap:8px;padding:11px 20px;border:1px solid #85d1db;border-radius:10px;background:#b3ebf2;color:#151515;font-weight:600;font-size:14px;cursor:pointer;}.ico{transition:transform .2s;}.btn:hover .ico{transform:translateY(3px);}` },
      { suffix: 'Split Divider Badge', label: 'Fork Repo', desc: 'Two-zone button with vertical divider and counter.', html: `<button class="btn"><span class="lbl">Fork Repo</span><span class="cnt">128</span></button>`, css: `.btn{display:inline-flex;align-items:center;border:1px solid #cbd5e1;border-radius:8px;background:#fff;overflow:hidden;font-size:13px;font-weight:600;cursor:pointer;}.lbl{padding:9px 14px;color:#151515;}.cnt{padding:9px 12px;background:#f1f5f9;border-left:1px solid #cbd5e1;color:#0284c7;}.btn:hover .lbl{background:#f8fafc;}` },
      { suffix: 'Live Dot Status', label: 'Live Preview', desc: 'Green live indicator dot sits beside bold button text.', html: `<button class="btn"><span class="dot"></span><span>Live Preview</span></button>`, css: `.btn{display:inline-flex;align-items:center;gap:9px;padding:10px 18px;border:1px solid #e2e8f0;border-radius:999px;background:#fff;color:#151515;font-weight:600;font-size:13px;cursor:pointer;}.dot{width:8px;height:8px;border-radius:50%;background:#10b981;box-shadow:0 0 0 3px #d1fae5;}.btn:hover{border-color:#10b981;}` },
      { suffix: 'Keyboard Shortcut Pill', label: 'Command Menu', desc: 'Button paired with embedded kbd shortcut badge.', html: `<button class="btn"><span>Command Menu</span><kbd>⌘K</kbd></button>`, css: `.btn{display:inline-flex;align-items:center;gap:10px;padding:9px 14px;border:1px solid #cbd5e1;border-radius:10px;background:#f8fafc;color:#151515;font-weight:600;font-size:13px;cursor:pointer;}kbd{padding:2px 6px;border-radius:5px;background:#fff;border:1px solid #cbd5e1;font-size:11px;font-family:monospace;}.btn:hover{border-color:#0284c7;background:#fff;}` },
      { suffix: 'Chevron Circle Badge', label: 'Next Step', desc: 'Circular contrast icon pill anchored on the right.', html: `<button class="btn"><span>Next Step</span><span class="circ">›</span></button>`, css: `.btn{display:inline-flex;align-items:center;gap:12px;padding:7px 8px 7px 18px;border:none;border-radius:999px;background:#0f172a;color:#fff;font-weight:600;font-size:14px;cursor:pointer;}.circ{width:28px;height:28px;border-radius:50%;background:#38bdf8;color:#0f172a;display:grid;place-items:center;font-weight:700;transition:transform .2s;}.btn:hover .circ{transform:translateX(3px);}` },
      { suffix: 'Share Sparkle', label: 'Share Link', desc: 'Subtle sparkle glyph scales up on hover.', html: `<button class="btn"><span class="sp">✦</span><span>Share Link</span></button>`, css: `.btn{display:inline-flex;align-items:center;gap:8px;padding:11px 20px;border:1px solid #c9fdf2;border-radius:10px;background:#c9fdf2;color:#151515;font-weight:600;font-size:14px;cursor:pointer;}.sp{transition:transform .25s;}.btn:hover .sp{transform:rotate(45deg) scale(1.25);}` },
      { suffix: 'External Link Tilt', label: 'Open Docs', desc: 'Diagonal arrow glides up-right on hover.', html: `<button class="btn"><span>Open Docs</span><span class="arr">↗</span></button>`, css: `.btn{display:inline-flex;align-items:center;gap:6px;padding:10px 18px;border:1px solid #cbd5e1;border-radius:8px;background:#fff;color:#151515;font-weight:600;font-size:14px;cursor:pointer;}.arr{transition:transform .2s;}.btn:hover .arr{transform:translate(2px,-2px);}` },
      { suffix: 'Checkmark Toggle', label: 'Mark Done', desc: 'Mint badge check icon shifts cleanly on hover.', html: `<button class="btn"><span class="chk">✓</span><span>Mark Done</span></button>`, css: `.btn{display:inline-flex;align-items:center;gap:8px;padding:10px 18px;border:1px solid #6ee7b7;border-radius:10px;background:#ecfdf5;color:#065f46;font-weight:600;font-size:14px;cursor:pointer;}.chk{width:20px;height:20px;border-radius:50%;background:#10b981;color:#fff;display:grid;place-items:center;font-size:12px;}.btn:hover{background:#d1fae5;}` },
    ],
  },
  {
    familyName: 'Animated & Kinetic',
    tags: ['animated', 'keyframes', 'motion'],
    props: ['@keyframes', 'animation', 'conic-gradient'],
    variants: [
      { suffix: 'Conic Spinner Ring', label: 'Generating', desc: 'Button with continuous rotating conic border glow.', bgStage: '#0f172a', css: `@property --a{syntax:"<angle>";initial-value:0deg;inherits:false;}.btn{padding:12px 26px;border-radius:12px;border:2px solid transparent;background:linear-gradient(#0f172a,#0f172a) padding-box,conic-gradient(from var(--a),#38bdf8,#a7f3d0,transparent 40%,#38bdf8) border-box;color:#fff;font-weight:600;font-size:14px;cursor:pointer;animation:spinB 2.5s linear infinite;}@keyframes spinB{to{--a:360deg;}}` },
      { suffix: 'Wiggle Attention', label: 'Claim Bonus', desc: 'Playful periodic tilt nudge on hover.', css: `.btn{padding:12px 24px;border:none;border-radius:10px;background:#f59e0b;color:#151515;font-weight:700;font-size:14px;cursor:pointer;}.btn:hover{animation:wiggle .4s ease;}@keyframes wiggle{0%,100%{transform:rotate(0);}25%{transform:rotate(-4deg);}75%{transform:rotate(4deg);}}` },
      { suffix: 'Breathe Glow', label: 'AI Assist', desc: 'Gentle breathing outer shadow rhythm.', css: `.btn{padding:12px 26px;border:none;border-radius:999px;background:#0284c7;color:#fff;font-weight:600;font-size:14px;cursor:pointer;animation:breathe 2.4s ease-in-out infinite;}@keyframes breathe{0%,100%{box-shadow:0 0 0 0 rgba(2,132,199,.45);}50%{box-shadow:0 0 0 8px rgba(2,132,199,0);}}` },
      { suffix: 'Gradient Flow Wave', label: 'Explore Live', desc: 'Continuous horizontal gradient stream inside pill.', css: `.btn{padding:12px 28px;border:none;border-radius:999px;background:linear-gradient(90deg,#0ea5e9,#10b981,#6366f1,#0ea5e9);background-size:300% 100%;color:#fff;font-weight:600;font-size:14px;cursor:pointer;animation:flow 4s linear infinite;}@keyframes flow{to{background-position:300% 0;}}` },
      { suffix: 'Letter Spacing Expand', label: 'EDITORIAL', desc: 'Uppercase tracking widens smoothly on hover.', css: `.btn{padding:12px 28px;border:1.5px solid #151515;background:#fff;color:#151515;font-weight:700;font-size:12px;letter-spacing:.12em;cursor:pointer;transition:letter-spacing .25s ease,background .25s;}.btn:hover{letter-spacing:.22em;background:#151515;color:#fff;}` },
      { suffix: 'Morphing Pill Corners', label: 'Morph Shape', desc: 'Sharp rectangle morphs into soft pill on hover.', css: `.btn{padding:12px 26px;border:none;border-radius:4px;background:#151515;color:#fff;font-weight:600;font-size:14px;cursor:pointer;transition:border-radius .3s ease,background .25s;}.btn:hover{border-radius:999px;background:#0284c7;}` },
      { suffix: 'Skewed Sprint', label: 'Quick Run', desc: 'Energetic horizontal skew snap on hover.', css: `.btn{padding:12px 26px;border:none;border-radius:8px;background:#0d9488;color:#fff;font-weight:600;font-size:14px;cursor:pointer;transition:transform .2s;}.btn:hover{transform:skewX(-10deg);}` },
      { suffix: 'Ripple Scale Tap', label: 'Tap Feedback', desc: 'Satisfying shrink-and-pop active press transition.', css: `.btn{padding:12px 26px;border:none;border-radius:12px;background:#6366f1;color:#fff;font-weight:600;font-size:14px;cursor:pointer;transition:transform .16s cubic-bezier(.34,1.56,.64,1);}.btn:hover{transform:scale(1.04);}.btn:active{transform:scale(.92);}` },
      { suffix: 'Dual Border Trace', label: 'Trace Edge', desc: 'Bottom and top rules draw in opposite directions.', css: `.btn{position:relative;padding:12px 24px;border:none;background:transparent;color:#151515;font-weight:600;font-size:14px;cursor:pointer;}.btn::before,.btn::after{content:"";position:absolute;height:2px;width:0;background:#0284c7;transition:width .25s ease;}.btn::before{top:0;left:0;}.btn::after{bottom:0;right:0;}.btn:hover::before,.btn:hover::after{width:100%;}` },
    ],
  },
  {
    familyName: 'Coastal & Editorial',
    tags: ['coastal', 'pastel', 'editorial'],
    props: ['background', 'border', 'font-family'],
    variants: [
      { suffix: 'Soft Aqua CTA', label: 'Browse Effects', desc: 'Official Soft Aqua #B3EBF2 surface with crisp ink text.', css: `.btn{padding:11px 24px;border:1px solid #85d1db;border-radius:10px;background:#b3ebf2;color:#151515;font-weight:600;font-size:14px;cursor:pointer;transition:background .18s;}.btn:hover{background:#85d1db;}` },
      { suffix: 'Ocean Blue Solid', label: 'Open Editor', desc: 'Ocean Blue #85D1DB primary action button.', css: `.btn{padding:11px 24px;border:1px solid #85d1db;border-radius:10px;background:#85d1db;color:#151515;font-weight:600;font-size:14px;cursor:pointer;transition:all .18s;}.btn:hover{background:#6cc2ce;}` },
      { suffix: 'Mint Green Tag CTA', label: 'Copy Snippet', desc: 'Mint Green #B6F2D1 surface for affirmative actions.', css: `.btn{padding:11px 24px;border:1px solid #8be3b5;border-radius:10px;background:#b6f2d1;color:#151515;font-weight:600;font-size:14px;cursor:pointer;transition:background .18s;}.btn:hover{background:#c9fdf2;}` },
      { suffix: 'Seafoam Whisper', label: 'View All', desc: 'Seafoam #C9FDF2 subtle button for editorial sections.', css: `.btn{padding:11px 24px;border:1px solid #b6f2d1;border-radius:999px;background:#c9fdf2;color:#151515;font-weight:600;font-size:14px;cursor:pointer;transition:all .18s;}.btn:hover{background:#b3ebf2;border-color:#85d1db;}` },
      { suffix: 'Editorial Hairline', label: 'Read Essay', desc: 'Minimal white button with 1px #E8EEEE border and aqua hover.', css: `.btn{padding:11px 24px;border:1px solid #e8eeee;border-radius:10px;background:#ffffff;color:#151515;font-weight:600;font-size:14px;cursor:pointer;transition:all .18s;}.btn:hover{border-color:#85d1db;background:#f7faf9;}` },
      { suffix: 'Space Grotesk Bold', label: 'Design System', desc: 'Display font uppercase pill with crisp contrast.', css: `.btn{padding:11px 26px;border:none;border-radius:999px;background:#151515;color:#c9fdf2;font-family:"Space Grotesk",sans-serif;font-weight:700;font-size:13px;letter-spacing:.05em;cursor:pointer;transition:transform .18s;}.btn:hover{transform:translateY(-2px);}` },
      { suffix: 'Monospace Spec Tag', label: 'v2.4.0 Spec', desc: 'Developer-focused monospace badge button.', css: `.btn{padding:9px 18px;border:1px solid #e8eeee;border-radius:8px;background:#f7faf9;color:#151515;font-family:"JetBrains Mono",monospace;font-size:12.5px;font-weight:500;cursor:pointer;transition:border-color .18s;}.btn:hover{border-color:#85d1db;background:#c9fdf2;}` },
      { suffix: 'Two-Tone Coastal', label: 'Export Zip', desc: 'Aqua fill paired with deep ink bottom accent.', css: `.btn{padding:11px 24px;border:1px solid #151515;border-bottom-width:3px;border-radius:10px;background:#b3ebf2;color:#151515;font-weight:700;font-size:14px;cursor:pointer;transition:transform .15s;}.btn:active{transform:translateY(2px);}` },
    ],
  },
  {
    familyName: 'Glass, Neon & Dark',
    tags: ['dark', 'neon', 'glass'],
    props: ['box-shadow', 'backdrop-filter', 'text-shadow'],
    variants: [
      { suffix: 'Cyan Laser', label: 'Activate', desc: 'Glowing cyan border & text glow on obsidian backdrop.', bgStage: '#090d16', css: `.btn{padding:11px 26px;border:1.5px solid #38bdf8;border-radius:8px;background:rgba(56,189,248,.1);color:#bae6fd;font-weight:600;font-size:14px;cursor:pointer;box-shadow:0 0 14px rgba(56,189,248,.3);transition:all .2s;}.btn:hover{background:#38bdf8;color:#090d16;box-shadow:0 0 26px rgba(56,189,248,.7);}` },
      { suffix: 'Emerald Terminal', label: 'Run Script', desc: 'Matrix-inspired phosphor green terminal button.', bgStage: '#050b09', css: `.btn{padding:10px 22px;border:1px solid #34d399;border-radius:6px;background:rgba(16,185,129,.12);color:#6ee7b7;font-family:"JetBrains Mono",monospace;font-size:13px;font-weight:600;cursor:pointer;transition:all .2s;}.btn:hover{background:#10b981;color:#050b09;box-shadow:0 0 20px rgba(16,185,129,.5);}` },
      { suffix: 'Obsidian Gloss', label: 'Continue', desc: 'Dark glossy pill with subtle top highlight.', bgStage: '#0f172a', css: `.btn{padding:12px 28px;border:1px solid rgba(255,255,255,.16);border-radius:999px;background:linear-gradient(180deg,rgba(255,255,255,.14),rgba(255,255,255,.04));color:#fff;font-weight:600;font-size:14px;cursor:pointer;transition:border-color .2s;}.btn:hover{border-color:rgba(255,255,255,.45);}` },
      { suffix: 'Rose Neon Tube', label: 'Go Live', desc: 'Vibrant magenta-rose neon outline button.', bgStage: '#090d16', css: `.btn{padding:11px 26px;border:1.5px solid #fb7185;border-radius:999px;background:transparent;color:#fda4af;font-weight:600;font-size:14px;cursor:pointer;transition:all .2s;}.btn:hover{background:#f43f5e;color:#fff;box-shadow:0 0 22px rgba(244,63,94,.65);}` },
      { suffix: 'Frosted Aqua Glass', label: 'Preview', desc: 'Aqua-tinted frosted blur pill for hero overlays.', bgStage: '#1e293b', css: `.btn{padding:11px 26px;border:1px solid rgba(179,235,242,.45);border-radius:999px;background:rgba(179,235,242,.18);backdrop-filter:blur(10px);color:#e0f2fe;font-weight:600;font-size:14px;cursor:pointer;transition:background .2s;}.btn:hover{background:rgba(179,235,242,.32);}` },
      { suffix: 'Carbon Fiber Slate', label: 'Build Now', desc: 'Textured dark slate surface with crisp white label.', bgStage: '#111827', css: `.btn{padding:12px 24px;border:1px solid #374151;border-radius:8px;background:repeating-linear-gradient(45deg,#1f2937,#1f2937 4px,#111827 4px,#111827 8px);color:#f9fafb;font-weight:600;font-size:14px;cursor:pointer;}.btn:hover{border-color:#60a5fa;}` },
      { suffix: 'Amber Horizon Dark', label: 'Deploy Prod', desc: 'Warm gold-amber glow CTA on dark canvas.', bgStage: '#090d16', css: `.btn{padding:11px 24px;border:1px solid #fbbf24;border-radius:10px;background:rgba(251,191,36,.12);color:#fde68a;font-weight:600;font-size:14px;cursor:pointer;transition:all .2s;}.btn:hover{background:#fbbf24;color:#090d16;box-shadow:0 0 20px rgba(251,191,36,.45);}` },
      { suffix: 'Indigo Halo', label: 'Open Console', desc: 'Deep indigo glow halo button for developer dashboards.', bgStage: '#090d16', css: `.btn{padding:11px 26px;border:1px solid #818cf8;border-radius:10px;background:#312e81;color:#e0e7ff;font-weight:600;font-size:14px;cursor:pointer;transition:all .2s;}.btn:hover{background:#4f46e5;box-shadow:0 0 24px rgba(129,140,248,.5);}` },
    ],
  },
  {
    familyName: 'Brutalist & Retro',
    tags: ['brutalist', 'retro', 'pixel'],
    props: ['box-shadow', 'border', 'font-family'],
    variants: [
      { suffix: 'Cyan Block Stamp', label: 'SHIP IT', desc: 'Bold uppercase brutalist stamp with aqua face.', css: `.btn{padding:11px 24px;border:2px solid #000;background:#b3ebf2;color:#000;font-weight:800;font-size:13px;letter-spacing:.06em;cursor:pointer;box-shadow:4px 4px 0 #000;transition:all .12s;}.btn:hover{background:#85d1db;transform:translate(-1px,-1px);box-shadow:6px 6px 0 #000;}` },
      { suffix: 'Retro Win95 Bevel', label: 'OK', desc: 'Nostalgic classic desktop dialog button with crisp 3D bevel.', bgStage: '#d4d0c8', css: `.btn{padding:8px 28px;border:2px solid;border-color:#fff #404040 #404040 #fff;background:#d4d0c8;color:#000;font-size:13px;font-weight:600;cursor:pointer;}.btn:active{border-color:#404040 #fff #fff #404040;}` },
      { suffix: 'Pink Bubble Pop', label: 'LIKE IT', desc: 'Playful bubblegum brutalist pill with solid drop shadow.', css: `.btn{padding:11px 24px;border:2px solid #151515;border-radius:999px;background:#fbcfe8;color:#151515;font-weight:800;font-size:13px;cursor:pointer;box-shadow:0 4px 0 #151515;transition:all .12s;}.btn:active{transform:translateY(3px);box-shadow:0 1px 0 #151515;}` },
      { suffix: 'Checker Edge Tag', label: 'MINT', desc: 'Hard-edged retro mint rectangle with double offset shadow.', css: `.btn{padding:11px 24px;border:2px solid #151515;background:#b6f2d1;color:#151515;font-weight:800;font-size:13px;cursor:pointer;box-shadow:4px 4px 0 #151515;transition:all .14s;}.btn:hover{background:#fff;}` },
      { suffix: 'Amber Terminal Key', label: 'EXEC >', desc: 'Retro amber CRT command button.', bgStage: '#1c1917', css: `.btn{padding:10px 22px;border:2px solid #f59e0b;background:#292524;color:#fbbf24;font-family:"JetBrains Mono",monospace;font-weight:700;font-size:13px;cursor:pointer;box-shadow:3px 3px 0 #f59e0b;}.btn:active{transform:translate(2px,2px);box-shadow:1px 1px 0 #f59e0b;}` },
      { suffix: 'Newspaper Ink Cut', label: 'SUBSCRIBE', desc: 'High-contrast monochrome editorial newsprint button.', css: `.btn{padding:11px 24px;border:2px solid #151515;background:#fff;color:#151515;font-family:Georgia,serif;font-weight:700;font-size:13px;letter-spacing:.08em;cursor:pointer;box-shadow:4px 4px 0 #151515;}.btn:hover{background:#151515;color:#fff;}` },
      { suffix: 'Cobalt Chunk Stamp', label: 'CREATE', desc: 'Deep cobalt face with crisp black offset shadow.', css: `.btn{padding:11px 24px;border:2px solid #000;border-radius:6px;background:#3b82f6;color:#fff;font-weight:800;font-size:13px;cursor:pointer;box-shadow:4px 4px 0 #000;transition:all .12s;}.btn:hover{transform:translate(-2px,-2px);box-shadow:6px 6px 0 #000;}` },
      { suffix: 'Cream Sticker Pill', label: 'SAVE', desc: 'Warm cream pill with subtle sticker outline.', css: `.btn{padding:11px 26px;border:2px solid #151515;border-radius:999px;background:#fef3c7;color:#151515;font-weight:800;font-size:13px;cursor:pointer;box-shadow:3px 3px 0 #151515;}.btn:hover{background:#fde68a;}` },
    ],
  },
  {
    familyName: 'Shapes & Geometry',
    tags: ['shape', 'clip-path', 'pill'],
    props: ['clip-path', 'border-radius', 'aspect-ratio'],
    variants: [
      { suffix: 'Chamfered Cut Corner', label: 'Cut Edge', desc: 'Cyber-minimal chamfered corners using CSS clip-path polygon.', css: `.btn{padding:12px 28px;border:none;background:#0f172a;color:#c9fdf2;font-weight:600;font-size:14px;cursor:pointer;clip-path:polygon(12px 0,100% 0,100% calc(100% - 12px),calc(100% - 12px) 100%,0 100%,0 12px);transition:background .2s;}.btn:hover{background:#0284c7;color:#fff;}` },
      { suffix: 'Leaf Asymmetric Radius', label: 'Organic Leaf', desc: 'Asymmetric opposite corner radii creating a leaf silhouette.', css: `.btn{padding:12px 26px;border:none;border-radius:20px 4px 20px 4px;background:#0d9488;color:#fff;font-weight:600;font-size:14px;cursor:pointer;transition:border-radius .25s ease;}.btn:hover{border-radius:4px 20px 4px 20px;}` },
      { suffix: 'Circular Icon Fab', label: '+', desc: 'Floating circular action button with elevation hover.', css: `.btn{width:48px;height:48px;border:none;border-radius:50%;background:#151515;color:#fff;font-size:22px;font-weight:500;cursor:pointer;box-shadow:0 8px 18px -6px rgba(0,0,0,.4);transition:transform .2s,background .2s;}.btn:hover{transform:scale(1.08) rotate(90deg);background:#0284c7;}` },
      { suffix: 'Squircle Soft Tile', label: 'App Tile', desc: 'Super-elliptical squircle button inspired by OS app icons.', css: `.btn{padding:13px 24px;border:1px solid #cbd5e1;border-radius:18px;background:#f8fafc;color:#151515;font-weight:600;font-size:14px;cursor:pointer;transition:all .2s;}.btn:hover{background:#b3ebf2;border-color:#85d1db;}` },
      { suffix: 'Tag Ribbon Left', label: 'Tag Action', desc: 'Asymmetric pill flat on left edge and rounded on right.', css: `.btn{padding:11px 24px;border:1.5px solid #0284c7;border-radius:4px 999px 999px 4px;background:#e0f2fe;color:#0369a1;font-weight:600;font-size:14px;cursor:pointer;}.btn:hover{background:#0284c7;color:#fff;}` },
      { suffix: 'Parallelogram Slant', label: 'Speed Run', desc: 'Forward slanted clip-path polygon conveying motion.', css: `.btn{padding:12px 32px;border:none;background:#4f46e5;color:#fff;font-weight:700;font-size:13px;cursor:pointer;clip-path:polygon(10% 0,100% 0,90% 100%,0% 100%);transition:transform .2s;}.btn:hover{transform:translateX(4px);}` },
      { suffix: 'Compact Square Micro', label: '⌘', desc: 'Compact 40x40 square utility icon button.', css: `.btn{width:40px;height:40px;border:1px solid #e2e8f0;border-radius:10px;background:#fff;color:#151515;font-size:16px;font-weight:600;cursor:pointer;transition:all .18s;}.btn:hover{background:#c9fdf2;border-color:#85d1db;}` },
      { suffix: 'Wide Block Full', label: 'Submit Form', desc: 'Full-width block button ideal for checkout and login cards.', css: `.btn{width:240px;padding:12px 20px;border:none;border-radius:10px;background:#151515;color:#fff;font-weight:600;font-size:14px;cursor:pointer;transition:background .18s;}.btn:hover{background:#334155;}` },
    ],
  },
  {
    familyName: 'Utility & State',
    tags: ['state', 'ui', 'interactive'],
    props: ['transition', 'opacity', 'cursor'],
    variants: [
      { suffix: 'Copy Feedback State', label: 'Copy Code', desc: 'Interactive button that confirms copy click via JS.', html: `<button class="btn" id="cBtn">Copy Code</button>`, css: `.btn{padding:10px 20px;border:1px solid #cbd5e1;border-radius:8px;background:#fff;color:#151515;font-weight:600;font-size:13px;cursor:pointer;transition:all .18s;}.btn.done{background:#b6f2d1;border-color:#10b981;color:#065f46;}`, },
      { suffix: 'Pill Counter Toggle', label: 'Upvote 24', desc: 'Compact pill button with interactive active highlight.', css: `.btn{padding:9px 18px;border:1px solid #e2e8f0;border-radius:999px;background:#fff;color:#475569;font-weight:600;font-size:13px;cursor:pointer;transition:all .18s;}.btn:hover{border-color:#0284c7;color:#0284c7;background:#f0f9ff;}` },
      { suffix: 'Destructive Ghost Confirm', label: 'Remove', desc: 'Subtle grey button turning crimson only on hover intent.', css: `.btn{padding:10px 18px;border:1px solid #e2e8f0;border-radius:8px;background:#fff;color:#64748b;font-weight:600;font-size:13px;cursor:pointer;transition:all .18s;}.btn:hover{border-color:#fda4af;background:#fff1f2;color:#e11d48;}` },
      { suffix: 'Success Verified', label: '✓ Verified', desc: 'Affirmative mint green confirmation button.', css: `.btn{padding:10px 20px;border:1px solid #6ee7b7;border-radius:999px;background:#d1fae5;color:#065f46;font-weight:700;font-size:13px;cursor:pointer;}` },
      { suffix: 'Disabled Ghost Pattern', label: 'Unavailable', desc: 'Clean accessible disabled button state styling.', css: `.btn{padding:10px 20px;border:1px solid #e2e8f0;border-radius:8px;background:#f8fafc;color:#94a3b8;font-weight:600;font-size:13px;cursor:not-allowed;opacity:.75;}` },
      { suffix: 'Segmented Pair Left', label: 'Preview', desc: 'Half of a segmented control bar with clean inner seam.', html: `<div style="display:inline-flex"><button class="btn a">Preview</button><button class="btn b">Code</button></div>`, css: `.btn{padding:9px 18px;border:1px solid #cbd5e1;background:#fff;color:#151515;font-weight:600;font-size:13px;cursor:pointer;}.a{border-radius:8px 0 0 8px;background:#b3ebf2;border-color:#85d1db;}.b{border-radius:0 8px 8px 0;border-left:none;}.b:hover{background:#f8fafc;}` },
      { suffix: 'Compact Filter Chip', label: 'CSS Grid ×', desc: 'Removable filter chip styled as an interactive pill button.', css: `.btn{padding:6px 14px;border:1px solid #85d1db;border-radius:999px;background:#c9fdf2;color:#151515;font-weight:600;font-size:12px;cursor:pointer;transition:background .15s;}.btn:hover{background:#b3ebf2;}` },
      { suffix: 'Floating Toolbar Action', label: 'Export SVG', desc: 'Crisp toolbar button with micro elevation on hover.', css: `.btn{padding:8px 16px;border:1px solid #e8eeee;border-radius:8px;background:#fff;color:#151515;font-weight:600;font-size:12.5px;cursor:pointer;box-shadow:0 2px 6px rgba(0,0,0,.04);transition:all .15s;}.btn:hover{border-color:#85d1db;box-shadow:0 6px 14px rgba(0,0,0,.08);}` },
      { suffix: 'Compact Mini CTA', label: 'Try', desc: 'Ultra-compact inline CTA for dense data tables.', css: `.btn{padding:5px 12px;border:none;border-radius:6px;background:#151515;color:#fff;font-weight:600;font-size:11.5px;cursor:pointer;}.btn:hover{background:#0284c7;}` },
      { suffix: 'Loading State Button', label: 'Processing…', desc: 'Inline spinner paired with button action text.', html: `<button class="btn"><span class="sp"></span><span>Processing…</span></button>`, css: `.btn{display:inline-flex;align-items:center;gap:8px;padding:10px 20px;border:none;border-radius:10px;background:#1e293b;color:#fff;font-weight:600;font-size:13px;cursor:wait;}.sp{width:14px;height:14px;border:2px solid rgba(255,255,255,.3);border-top-color:#38bdf8;border-radius:50%;animation:r .7s linear infinite;}@keyframes r{to{transform:rotate(360deg);}}` },
    ],
  },
  {
    familyName: 'Soft Hover Elevations',
    tags: ['hover', 'elevation', 'clean'],
    props: ['transform', 'box-shadow', 'transition'],
    variants: [
      { suffix: 'Aqua Lift Pill', label: 'Explore More', desc: 'Soft aqua button with smooth lift and ocean shadow.', css: `.btn{padding:11px 26px;border:none;border-radius:999px;background:#b3ebf2;color:#151515;font-weight:600;font-size:14px;cursor:pointer;transition:all .2s;}.btn:hover{transform:translateY(-3px);box-shadow:0 12px 20px -10px rgba(14,116,144,.45);}` },
      { suffix: 'Mint Lift Tile', label: 'Save Palette', desc: 'Mint tile button with subtle crisp border glow.', css: `.btn{padding:11px 24px;border:1px solid #8be3b5;border-radius:10px;background:#b6f2d1;color:#151515;font-weight:600;font-size:14px;cursor:pointer;transition:all .2s;}.btn:hover{transform:translateY(-2px);box-shadow:0 10px 18px -10px rgba(16,185,129,.45);}` },
      { suffix: 'White Studio Lift', label: 'Inspect Code', desc: 'Clean white button rising gently off subtle gray backdrop.', bgStage: '#f7faf9', css: `.btn{padding:11px 24px;border:1px solid #e8eeee;border-radius:10px;background:#fff;color:#151515;font-weight:600;font-size:14px;cursor:pointer;transition:all .2s;}.btn:hover{transform:translateY(-2px);border-color:#85d1db;box-shadow:0 10px 20px -12px rgba(0,0,0,.15);}` },
      { suffix: 'Sky Pill Halo', label: 'Join Beta', desc: 'Clean sky-blue pill expanding an aqua focus halo on hover.', css: `.btn{padding:11px 26px;border:none;border-radius:999px;background:#0ea5e9;color:#fff;font-weight:600;font-size:14px;cursor:pointer;transition:box-shadow .2s;}.btn:hover{box-shadow:0 0 0 5px #bae6fd;}` },
      { suffix: 'Teal Pill Halo', label: 'Apply Now', desc: 'Teal pill expanding a seafoam focus ring on hover.', css: `.btn{padding:11px 26px;border:none;border-radius:999px;background:#0d9488;color:#fff;font-weight:600;font-size:14px;cursor:pointer;transition:box-shadow .2s;}.btn:hover{box-shadow:0 0 0 5px #c9fdf2;}` },
      { suffix: 'Charcoal Ring Halo', label: 'Create Account', desc: 'Minimal black pill with crisp gray outer halo on hover.', css: `.btn{padding:11px 26px;border:none;border-radius:999px;background:#151515;color:#fff;font-weight:600;font-size:14px;cursor:pointer;transition:box-shadow .2s;}.btn:hover{box-shadow:0 0 0 4px #e2e8f0;}` },
      { suffix: 'Soft Rose Pill', label: 'Sponsor', desc: 'Pastel rose button with soft crimson halo on hover.', css: `.btn{padding:11px 24px;border:1px solid #fecdd3;border-radius:999px;background:#fff1f2;color:#be123c;font-weight:600;font-size:14px;cursor:pointer;transition:all .2s;}.btn:hover{background:#ffe4e6;box-shadow:0 0 0 4px #ffe4e6;}` },
      { suffix: 'Lavender Pill', label: 'Preview Theme', desc: 'Gentle violet tint button for creative UI panels.', css: `.btn{padding:11px 24px;border:1px solid #ddd6fe;border-radius:999px;background:#f5f3ff;color:#5b21b6;font-weight:600;font-size:14px;cursor:pointer;transition:all .2s;}.btn:hover{background:#ede9fe;transform:translateY(-1px);}` },
      { suffix: 'Sand Editorial', label: 'Read Story', desc: 'Warm neutral stone button with sharp dark typography.', css: `.btn{padding:11px 24px;border:1px solid #d6d3d1;border-radius:8px;background:#f5f5f4;color:#1c1917;font-weight:600;font-size:14px;cursor:pointer;transition:all .18s;}.btn:hover{background:#e7e5e4;}` },
      { suffix: 'Ice Glass Pill', label: 'Browse Kit', desc: 'Frosted white pill with thin border and soft depth.', bgStage: '#e0f2fe', css: `.btn{padding:11px 26px;border:1px solid rgba(255,255,255,.8);border-radius:999px;background:rgba(255,255,255,.65);backdrop-filter:blur(8px);color:#0f172a;font-weight:600;font-size:14px;cursor:pointer;transition:all .2s;}.btn:hover{background:#fff;transform:translateY(-2px);}` },
      { suffix: 'Emerald Ring Out', label: 'Verify Email', desc: 'Crisp white outline with instant emerald ring halo.', css: `.btn{padding:11px 24px;border:1.5px solid #10b981;border-radius:10px;background:#fff;color:#047857;font-weight:600;font-size:14px;cursor:pointer;transition:all .2s;}.btn:hover{box-shadow:0 0 0 4px #d1fae5;}` },
      { suffix: 'Royal Blue Shadow', label: 'Continue', desc: 'Deep royal blue CTA with crisp spread shadow on hover.', css: `.btn{padding:11px 26px;border:none;border-radius:10px;background:#1d4ed8;color:#fff;font-weight:600;font-size:14px;cursor:pointer;transition:all .2s;}.btn:hover{transform:translateY(-2px);box-shadow:0 12px 22px -10px rgba(29,78,216,.6);}` },
      { suffix: 'Seafoam Minimal Bar', label: 'Reset Filters', desc: 'Wide understated bar button using seafoam tint.', css: `.btn{padding:10px 26px;border:1px solid #b6f2d1;border-radius:8px;background:#c9fdf2;color:#151515;font-weight:600;font-size:13.5px;cursor:pointer;transition:all .18s;}.btn:hover{background:#b6f2d1;}` },
    ],
  },
];

const generatedButtons: Snippet[] = [];
let idx = 16;

for (const fam of BUTTON_FAMILIES) {
  for (const v of fam.variants) {
    const num = String(idx).padStart(3, '0');
    generatedButtons.push({
      id: `btn-${num}`,
      name: `${v.suffix}`,
      description: v.desc,
      section: 'component',
      category: 'Buttons',
      tags: ['button', ...fam.tags],
      cssProperties: fam.props,
      popularity: 72 + (idx % 20),
      createdAt: '2026-12-05',
      previewBg: v.bgStage,
      html: v.html ?? `<button class="btn">${v.label}</button>`,
      css: v.css,
    });
    idx += 1;
  }
}

const curatedButtons: Snippet[] = BUTTON_SPECS.map((b) => ({
  id: b.id,
  name: b.name,
  description: b.desc,
  section: 'component',
  category: 'Buttons',
  tags: ['button', ...b.tags],
  cssProperties: b.props,
  popularity: b.popularity,
  createdAt: '2026-12-12',
  featured: b.featured,
  previewBg: b.bg,
  html: b.html ?? `<button class="btn">${b.label}</button>`,
  css: b.css,
}));

export const BUTTON_SNIPPETS: Snippet[] = [...curatedButtons, ...generatedButtons];
