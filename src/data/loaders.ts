import { Snippet } from '../types/vault';

interface LoaderSpec {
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
}

const CURATED_LOADERS: LoaderSpec[] = [
  {
    id: 'ldr-001',
    name: 'Dual-Ring Coastal Spinner',
    desc: 'Counter-rotating concentric rings with crisp aqua and emerald arcs.',
    tags: ['loader', 'spinner', 'ring'],
    props: ['border-radius', 'animation', '@keyframes'],
    popularity: 95,
    featured: true,
    html: `<div class="dual-ring"></div>`,
    css: `.dual-ring{width:46px;height:46px;border-radius:50%;border:3.5px solid #e2e8f0;border-top-color:#0ea5e9;border-bottom-color:#10b981;animation:spinDual 1s linear infinite;}
@keyframes spinDual{to{transform:rotate(360deg);}}`,
  },
  {
    id: 'ldr-002',
    name: 'Three-Dot Elastic Bounce',
    desc: 'Staggered wave bounce using cubic-bezier vertical translation.',
    tags: ['loader', 'dots', 'bounce'],
    props: ['animation-delay', 'transform', 'display: flex'],
    popularity: 93,
    featured: true,
    html: `<div class="dots-bounce"><span></span><span></span><span></span></div>`,
    css: `.dots-bounce{display:flex;gap:8px;align-items:center;}
.dots-bounce span{width:11px;height:11px;border-radius:50%;background:#0284c7;animation:bDot 1.1s ease-in-out infinite;}
.dots-bounce span:nth-child(2){animation-delay:.15s;background:#14b8a6;}
.dots-bounce span:nth-child(3){animation-delay:.3s;background:#0f172a;}
@keyframes bDot{0%,80%,100%{transform:translateY(0);opacity:.5;}40%{transform:translateY(-11px);opacity:1;}}`,
  },
  {
    id: 'ldr-003',
    name: 'Audio Wave Equalizer',
    desc: 'Five vertical equalizer bars pulsing rhythmically in sequence.',
    tags: ['loader', 'bars', 'equalizer'],
    props: ['scaleY', 'animation-delay', 'transform-origin'],
    popularity: 91,
    html: `<div class="eq-bars"><span></span><span></span><span></span><span></span><span></span></div>`,
    css: `.eq-bars{display:flex;align-items:center;gap:5px;height:36px;}
.eq-bars span{width:5px;height:100%;border-radius:999px;background:#0ea5e9;animation:eq 1s ease-in-out infinite;}
.eq-bars span:nth-child(2){animation-delay:.1s;}
.eq-bars span:nth-child(3){animation-delay:.2s;}
.eq-bars span:nth-child(4){animation-delay:.3s;}
.eq-bars span:nth-child(5){animation-delay:.4s;}
@keyframes eq{0%,100%{transform:scaleY(.3);}50%{transform:scaleY(1);}}`,
  },
  {
    id: 'ldr-004',
    name: 'Conic Gradient Halo',
    desc: 'Smooth sweeping conic gradient spinner masked into a crisp ring.',
    tags: ['loader', 'conic-gradient', 'mask'],
    props: ['conic-gradient', 'mask', 'animation'],
    popularity: 94,
    html: `<div class="conic-spin"></div>`,
    css: `.conic-spin{width:46px;height:46px;border-radius:50%;background:conic-gradient(from 0deg,transparent 15%,#0284c7 85%,#10b981);-webkit-mask:radial-gradient(farthest-side,transparent calc(100% - 5px),#000 0);mask:radial-gradient(farthest-side,transparent calc(100% - 5px),#000 0);animation:cSpin .85s linear infinite;}
@keyframes cSpin{to{transform:rotate(360deg);}}`,
  },
];

// Generate 50 more distinct pure-CSS loaders across diverse kinetic patterns
const LOADER_COLORS = [
  { name: 'Aqua', c1: '#0ea5e9', c2: '#b3ebf2' },
  { name: 'Mint', c1: '#10b981', c2: '#b6f2d1' },
  { name: 'Obsidian', c1: '#151515', c2: '#cbd5e1' },
  { name: 'Indigo', c1: '#6366f1', c2: '#e0e7ff' },
  { name: 'Coral', c1: '#f43f5e', c2: '#ffe4e6' },
];

const LOADER_PATTERNS = [
  {
    name: 'Crisp Arc Spinner',
    desc: 'Single-arc minimalist border spinner.',
    html: `<div class="ldr"></div>`,
    css: (c1: string, c2: string) => `.ldr{width:38px;height:38px;border-radius:50%;border:3.5px solid ${c2};border-top-color:${c1};animation:s .8s linear infinite;}@keyframes s{to{transform:rotate(360deg);}}`,
  },
  {
    name: 'Ripple Radar Pulse',
    desc: 'Dual expanding radar rings fading outward.',
    html: `<div class="ldr"><span></span><span></span></div>`,
    css: (c1: string) => `.ldr{position:relative;width:44px;height:44px;}.ldr span{position:absolute;inset:0;border-radius:50%;border:3px solid ${c1};animation:rp 1.4s cubic-bezier(0,.2,.8,1) infinite;}.ldr span:nth-child(2){animation-delay:-.7s;}@keyframes rp{0%{transform:scale(.15);opacity:1;}100%{transform:scale(1);opacity:0;}}`,
  },
  {
    name: 'Rotating Square Flip',
    desc: '3D perspective flipping geometric tile.',
    html: `<div class="ldr"></div>`,
    css: (c1: string) => `.ldr{width:32px;height:32px;border-radius:6px;background:${c1};animation:fl 1.2s infinite ease-in-out;}@keyframes fl{0%{transform:perspective(120px) rotateX(0) rotateY(0);}50%{transform:perspective(120px) rotateX(-180deg) rotateY(0);}100%{transform:perspective(120px) rotateX(-180deg) rotateY(-180deg);}}`,
  },
  {
    name: 'Indeterminate Track Bar',
    desc: 'Sliding capsule indicator inside track.',
    html: `<div class="ldr"><i></i></div>`,
    css: (c1: string, c2: string) => `.ldr{width:140px;height:6px;border-radius:999px;background:${c2};overflow:hidden;position:relative;}.ldr i{position:absolute;top:0;bottom:0;width:45%;border-radius:999px;background:${c1};animation:sl 1.1s ease-in-out infinite;}@keyframes sl{0%{left:-45%;}100%{left:100%;}}`,
  },
  {
    name: 'Orbiting Twin Dots',
    desc: 'Two satellites orbiting a central axis.',
    html: `<div class="ldr"><i></i><b></b></div>`,
    css: (c1: string, c2: string) => `.ldr{position:relative;width:40px;height:40px;animation:ob 1.2s linear infinite;}.ldr i,.ldr b{position:absolute;width:12px;height:12px;border-radius:50%;left:14px;}.ldr i{top:0;background:${c1};}.ldr b{bottom:0;background:${c2};border:2px solid ${c1};}@keyframes ob{to{transform:rotate(360deg);}}`,
  },
  {
    name: 'Quad Grid Fade',
    desc: '2x2 staggered opacity matrix pulse.',
    html: `<div class="ldr"><i></i><i></i><i></i><i></i></div>`,
    css: (c1: string) => `.ldr{display:grid;grid-template-columns:repeat(2,14px);gap:5px;}.ldr i{width:14px;height:14px;border-radius:4px;background:${c1};animation:qd 1.2s infinite ease-in-out;}.ldr i:nth-child(2){animation-delay:.2s;}.ldr i:nth-child(3){animation-delay:.4s;}.ldr i:nth-child(4){animation-delay:.6s;}@keyframes qd{0%,100%{opacity:.25;transform:scale(.8);}50%{opacity:1;transform:scale(1);}}`,
  },
  {
    name: 'Newton Pendulum Dots',
    desc: 'Four inline dots with alternating scale wave.',
    html: `<div class="ldr"><i></i><i></i><i></i><i></i></div>`,
    css: (c1: string) => `.ldr{display:flex;gap:6px;}.ldr i{width:10px;height:10px;border-radius:50%;background:${c1};animation:nw 1s infinite ease-in-out;}.ldr i:nth-child(2){animation-delay:.15s;}.ldr i:nth-child(3){animation-delay:.3s;}.ldr i:nth-child(4){animation-delay:.45s;}@keyframes nw{0%,100%{transform:scale(.5);opacity:.4;}50%{transform:scale(1.1);opacity:1;}}`,
  },
  {
    name: 'Morphing Diamond Ring',
    desc: 'Square outline rotating and morphing corner radius.',
    html: `<div class="ldr"></div>`,
    css: (c1: string) => `.ldr{width:34px;height:34px;border:3.5px solid ${c1};animation:dm 1.4s ease-in-out infinite;}@keyframes dm{0%,100%{border-radius:4px;transform:rotate(0);}50%{border-radius:50%;transform:rotate(180deg);}}`,
  },
  {
    name: 'Split Crescent Spin',
    desc: 'Opposing thin crescent arcs spinning cleanly.',
    html: `<div class="ldr"></div>`,
    css: (c1: string) => `.ldr{width:42px;height:42px;border-radius:50%;border:3px solid transparent;border-left-color:${c1};border-right-color:${c1};animation:sp .9s cubic-bezier(.5,.1,.5,.9) infinite;}@keyframes sp{to{transform:rotate(360deg);}}`,
  },
  {
    name: 'Hourglass Flip Tile',
    desc: 'Dual triangles rotating cleanly in place.',
    html: `<div class="ldr"></div>`,
    css: (c1: string, c2: string) => `.ldr{width:0;height:0;border:16px solid ${c1};border-color:${c1} ${c2} ${c1} ${c2};border-radius:50%;animation:hg 1.2s infinite;}@keyframes hg{0%{transform:rotate(0);}50%{transform:rotate(180deg);}100%{transform:rotate(360deg);}}`,
  },
];

const generatedLoaders: Snippet[] = [];
let lIdx = 5;

for (const pat of LOADER_PATTERNS) {
  for (const col of LOADER_COLORS) {
    const num = String(lIdx).padStart(3, '0');
    generatedLoaders.push({
      id: `ldr-${num}`,
      name: `${col.name} ${pat.name}`,
      description: `${pat.desc} Styled in ${col.name.toLowerCase()} palette.`,
      section: 'component',
      category: 'Loaders',
      tags: ['loader', col.name.toLowerCase(), 'css-animation'],
      cssProperties: ['@keyframes', 'animation', 'transform'],
      popularity: 74 + (lIdx % 20),
      createdAt: '2026-12-06',
      html: pat.html,
      css: pat.css(col.c1, col.c2),
    });
    lIdx += 1;
  }
}

export const LOADER_SNIPPETS: Snippet[] = [
  ...CURATED_LOADERS.map((l) => ({
    id: l.id,
    name: l.name,
    description: l.desc,
    section: 'component' as const,
    category: 'Loaders',
    tags: l.tags,
    cssProperties: l.props,
    popularity: l.popularity,
    createdAt: '2026-12-12',
    featured: l.featured,
    previewBg: l.bg,
    html: l.html,
    css: l.css,
  })),
  ...generatedLoaders,
];
