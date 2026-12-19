import React, { useMemo, useState } from 'react';
import { Link } from 'react-router-dom';
import { Search, Shuffle, Play } from 'lucide-react';
import {
  ALL_SNIPPETS,
  COMPONENT_SNIPPETS,
  DESIGN_SNIPPETS,
  EFFECTS_SNIPPETS,
  FUNDAMENTAL_TOPICS,
} from '../data';
import { useVault } from '../context/VaultContext';
import { SnippetCard } from '../components/snippets/SnippetCard';
import { buildSrcDoc } from '../utils/codeBuilder';
import { SnippetSection } from '../types/vault';

const BUILDER_HOTSPOTS = [
  { label: '01 • Hover Physics', category: 'Hover Animations', path: '/effects?category=Hover+Animations' },
  { label: '02 • Glassmorphism', category: 'Glassmorphism', path: '/effects?category=Glassmorphism' },
  { label: '03 • Buttons (136)', category: 'Buttons', path: '/components?category=Buttons' },
  { label: '04 • Cards (54)', category: 'Cards', path: '/components?category=Cards' },
  { label: '05 • Loaders (54)', category: 'Loaders', path: '/components?category=Loaders' },
  { label: '06 • Hero Sections', category: 'Hero Sections', path: '/designs?category=Hero+Sections' },
  { label: '07 • Animated Borders', category: 'Animated Borders', path: '/effects?category=Animated+Borders' },
];

const StudioLineArtIllustration: React.FC<{
  activeIndex: number | null;
  onHover: (idx: number | null) => void;
  onSelect: (idx: number) => void;
}> = ({ activeIndex, onHover, onSelect }) => {
  const figureClass = (idx: number) =>
    `cursor-pointer transition-transform duration-200 ${
      activeIndex === idx ? '-translate-y-2' : 'hover:-translate-y-1.5'
    }`;

  return (
    <div className="w-full max-w-[520px]">
      <div className="h-5 mb-1 flex justify-end items-center">
        {activeIndex !== null && (
          <span className="font-mono text-[10px] uppercase tracking-[0.14em] text-[#F04E3E]">
            {BUILDER_HOTSPOTS[activeIndex]?.label} — Click to open
          </span>
        )}
      </div>
      <svg
        viewBox="0 0 540 280"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        className="w-full h-auto select-none"
        aria-label="Interactive studio builders illustration"
      >
        <ellipse cx="275" cy="262" rx="245" ry="7" fill="#151515" />

        {/* 01 */}
        <g
          className={figureClass(0)}
          onMouseEnter={() => onHover(0)}
          onMouseLeave={() => onHover(null)}
          onClick={() => onSelect(0)}
          stroke={activeIndex === 0 ? '#F04E3E' : '#151515'}
          strokeWidth="1.6"
          strokeLinecap="round"
          strokeLinejoin="round"
        >
          <circle cx="72" cy="90" r="14" fill="#FFFFFF" />
          <path d="M58 88c2-11 26-11 28 0" fill="#FFFFFF" />
          <path d="M67 89h3M76 89h3M70 96c2 2 5 2 6 0" />
          <path d="M52 112c0-7 9-10 20-10s20 3 20 10l4 56H48l4-56Z" fill="#FFFFFF" />
          <path d="M53 168l-6 84h14l8-58 8 58h14l-6-84" fill="#151515" />
          <rect x="42" y="160" width="32" height="36" fill={activeIndex === 0 ? '#F04E3E' : '#151515'} />
          <path d="M50 160v-14c0-5 16-5 16 0v14" />
          <text x="48" y="182" fill="#F5F4F0" stroke="none" fontSize="10" fontFamily="monospace">
            &lsquo;css
          </text>
          <ellipse cx="52" cy="256" rx="10" ry="4" fill="#FFFFFF" />
          <ellipse cx="86" cy="256" rx="10" ry="4" fill="#FFFFFF" />
        </g>

        {/* 02 */}
        <g
          className={figureClass(1)}
          onMouseEnter={() => onHover(1)}
          onMouseLeave={() => onHover(null)}
          onClick={() => onSelect(1)}
          stroke={activeIndex === 1 ? '#F04E3E' : '#151515'}
          strokeWidth="1.6"
          strokeLinecap="round"
          strokeLinejoin="round"
        >
          <circle cx="148" cy="76" r="14" fill="#FFFFFF" />
          <path d="M135 72c3-10 23-10 26 0" fill="#151515" />
          <rect x="139" y="73" width="7" height="5" fill="none" />
          <rect x="149" y="73" width="7" height="5" fill="none" />
          <path d="M126 98c0-7 10-10 22-10s22 3 22 10l3 66h-50l3-66Z" fill="#151515" />
          <path d="M142 88v36M154 88v36" stroke="#FFFFFF" />
          <path d="M129 164l-4 88h15l8-56 9 56h15l-5-88" fill="#2A2A28" />
          <ellipse cx="131" cy="256" rx="10" ry="4" fill="#FFFFFF" />
          <ellipse cx="164" cy="256" rx="10" ry="4" fill="#FFFFFF" />
        </g>

        {/* 03 */}
        <g
          className={figureClass(2)}
          onMouseEnter={() => onHover(2)}
          onMouseLeave={() => onHover(null)}
          onClick={() => onSelect(2)}
          stroke={activeIndex === 2 ? '#F04E3E' : '#151515'}
          strokeWidth="1.6"
          strokeLinecap="round"
          strokeLinejoin="round"
        >
          <circle cx="222" cy="84" r="13.5" fill="#FFFFFF" />
          <path d="M208 88c0-18 28-18 28 0l2 20h-32l2-20Z" fill="#FFFFFF" />
          <path d="M217 83h3M225 83h3" />
          <path d="M204 106c0-6 8-9 18-9s18 3 18 9l2 48h-40l2-48Z" fill="#FFFFFF" />
          <path d="M204 154l-4 98h16l6-64 6 64h16l-4-98Z" fill="#151515" />
          <path d="M211 156v94M222 156v32M233 156v94" stroke="#F5F4F0" strokeWidth="1" />
          <ellipse cx="207" cy="256" rx="10" ry="4" fill="#FFFFFF" />
          <ellipse cx="236" cy="256" rx="10" ry="4" fill="#FFFFFF" />
        </g>

        {/* 04 */}
        <g
          className={figureClass(3)}
          onMouseEnter={() => onHover(3)}
          onMouseLeave={() => onHover(null)}
          onClick={() => onSelect(3)}
          stroke={activeIndex === 3 ? '#F04E3E' : '#151515'}
          strokeWidth="1.6"
          strokeLinecap="round"
          strokeLinejoin="round"
        >
          <circle cx="298" cy="78" r="14" fill="#FFFFFF" />
          <path d="M284 73c3-9 25-9 28 0" fill="#FFFFFF" />
          <path d="M292 78h4M301 78h4" />
          <path d="M276 98c0-7 10-10 22-10s22 3 22 10l2 56h-48l2-56Z" fill="#FFFFFF" />
          <path d="M278 108h40M277 118h42M276 128h44M276 138h44M275 148h46" strokeWidth="1.2" />
          <path d="M278 154l-2 98h16l6-62 6 62h16l-2-98Z" fill="#F5F4F0" />
          <ellipse cx="283" cy="256" rx="10" ry="4" fill="#FFFFFF" />
          <ellipse cx="312" cy="256" rx="10" ry="4" fill="#FFFFFF" />
        </g>

        {/* 05 */}
        <g
          className={figureClass(4)}
          onMouseEnter={() => onHover(4)}
          onMouseLeave={() => onHover(null)}
          onClick={() => onSelect(4)}
          stroke={activeIndex === 4 ? '#F04E3E' : '#151515'}
          strokeWidth="1.6"
          strokeLinecap="round"
          strokeLinejoin="round"
        >
          <circle cx="372" cy="58" r="14" fill="#FFFFFF" />
          <path d="M366 57h3M375 57h3M369 64h6" />
          <path d="M350 80c0-7 10-10 22-10s22 3 22 10l3 68h-50l3-68Z" fill="#151515" />
          <path d="M352 148l-3 104h16l7-66 7 66h16l-3-104Z" fill="#FFFFFF" />
          <ellipse cx="356" cy="256" rx="10" ry="4" fill="#FFFFFF" />
          <ellipse cx="388" cy="256" rx="10" ry="4" fill="#FFFFFF" />
        </g>

        {/* 06 */}
        <g
          className={figureClass(5)}
          onMouseEnter={() => onHover(5)}
          onMouseLeave={() => onHover(null)}
          onClick={() => onSelect(5)}
          stroke={activeIndex === 5 ? '#F04E3E' : '#151515'}
          strokeWidth="1.6"
          strokeLinecap="round"
          strokeLinejoin="round"
        >
          <circle cx="440" cy="80" r="13.5" fill="#FFFFFF" />
          <path d="M427 76c2-8 24-8 26 0" fill="#151515" />
          <path d="M420 100c0-6 9-9 20-9s20 3 20 9l2 56h-44l2-56Z" fill="#FFFFFF" />
          <path d="M421 156l-2 96h15l6-62 6 62h15l-2-96Z" fill="#151515" />
          <ellipse cx="426" cy="256" rx="9.5" ry="4" fill="#FFFFFF" />
          <ellipse cx="454" cy="256" rx="9.5" ry="4" fill="#FFFFFF" />
        </g>

        {/* 07 */}
        <g
          className={figureClass(6)}
          onMouseEnter={() => onHover(6)}
          onMouseLeave={() => onHover(null)}
          onClick={() => onSelect(6)}
          stroke={activeIndex === 6 ? '#F04E3E' : '#151515'}
          strokeWidth="1.6"
          strokeLinecap="round"
          strokeLinejoin="round"
        >
          <circle cx="502" cy="70" r="13.5" fill="#FFFFFF" />
          <path d="M489 65c3-9 23-9 26 0" fill="#FFFFFF" />
          <path d="M480 92c0-7 10-10 22-10s22 3 22 10l4 64h-52l4-64Z" fill="#FFFFFF" />
          <path d="M494 84v72M510 84v72" />
          <path d="M484 156l-2 96h14l6-62 6 62h14l-2-96Z" fill="#F5F4F0" />
          <ellipse cx="489" cy="256" rx="9.5" ry="4" fill="#FFFFFF" />
          <ellipse cx="515" cy="256" rx="9.5" ry="4" fill="#FFFFFF" />
        </g>
      </svg>
    </div>
  );
};

export const HomePage: React.FC = () => {
  const { setActiveSnippet, setSearchOpen } = useVault();
  const [heroQuery, setHeroQuery] = useState('');
  const [hoveredBuilder, setHoveredBuilder] = useState<number | null>(null);
  const [hoveredThumb, setHoveredThumb] = useState<number | null>(null);
  const [showcaseTab, setShowcaseTab] = useState<'all' | SnippetSection>('all');
  const [shuffleSeed, setShuffleSeed] = useState(0);

  const featuredRail = useMemo(
    () => [
      EFFECTS_SNIPPETS.find((s) => s.featured) ?? EFFECTS_SNIPPETS[0],
      [...COMPONENT_SNIPPETS].sort((a, b) => b.popularity - a.popularity)[0],
      DESIGN_SNIPPETS.find((s) => s.featured) ?? DESIGN_SNIPPETS[0],
    ],
    []
  );

  // Live interactive showcase items on homepage
  const showcaseSnippets = useMemo(() => {
    const pool =
      showcaseTab === 'all'
        ? ALL_SNIPPETS.filter((s) => s.featured || s.popularity >= 90)
        : ALL_SNIPPETS.filter((s) => s.section === showcaseTab);

    if (shuffleSeed === 0) {
      return [...pool].sort((a, b) => b.popularity - a.popularity).slice(0, 6);
    }

    // Deterministic rotation shuffle on click
    const len = pool.length;
    if (len === 0) return [];
    const offset = (shuffleSeed * 5) % len;
    const rotated = [...pool.slice(offset), ...pool.slice(0, offset)];
    return rotated.slice(0, 6);
  }, [showcaseTab, shuffleSeed]);

  const handleBuilderClick = (idx: number) => {
    const hotspot = BUILDER_HOTSPOTS[idx];
    if (!hotspot) return;
    const match = ALL_SNIPPETS.find((s) => s.category === hotspot.category);
    if (match) setActiveSnippet(match);
  };

  const handleHeroSearch = (e: React.FormEvent) => {
    e.preventDefault();
    setSearchOpen(true);
  };

  return (
    <div className="bg-[#F5F4F0] text-[#151515]">
      {/* HERO POSTER */}
      <section className="border-b border-[#E0DDD5]">
        <div className="max-w-7xl mx-auto px-5 sm:px-8 lg:px-10 pt-10 pb-14 sm:pt-14 sm:pb-20">
          <div className="font-mono font-bold text-[clamp(3rem,9vw,6.8rem)] leading-[0.92] tracking-tight text-[#F04E3E] select-none">
            &lsquo;css vault
          </div>

          <div className="mt-14 sm:mt-20 grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-6 items-end">
            {/* Left Rail: Interactive 01 / 02 / 03 Thumbnails */}
            <div className="lg:col-span-2 order-2 lg:order-1">
              <div className="font-mono text-[10px] uppercase tracking-[0.16em] text-[#8A8882] mb-4">
                {hoveredThumb !== null ? featuredRail[hoveredThumb]?.category : 'Featured'}
              </div>
              <div className="grid grid-cols-3 lg:grid-cols-1 gap-3.5">
                {featuredRail.map((item, idx) => {
                  const thumbDoc = buildSrcDoc({
                    html: item.html,
                    css: item.css,
                    js: item.js,
                    previewBg: item.previewBg ?? '#FFFFFF',
                    compact: item.section !== 'design',
                    fullBleed: item.section === 'design',
                  });
                  return (
                    <button
                      key={item.id}
                      type="button"
                      onMouseEnter={() => setHoveredThumb(idx)}
                      onMouseLeave={() => setHoveredThumb(null)}
                      onClick={() => setActiveSnippet(item)}
                      title={`Inspect ${item.name}`}
                      className="group flex items-start gap-2.5 text-left cursor-pointer"
                    >
                      <div className="w-16 h-14 border border-[#D8D4CA] bg-white overflow-hidden relative shrink-0 group-hover:border-[#F04E3E] group-hover:scale-105 transition-all">
                        <iframe
                          title={item.name}
                          srcDoc={thumbDoc}
                          sandbox="allow-scripts"
                          loading="lazy"
                          className="border-0 pointer-events-none block"
                          style={{
                            width: '300%',
                            height: '300%',
                            transform: 'scale(0.333)',
                            transformOrigin: 'top left',
                          }}
                        />
                      </div>
                      <span className="font-mono text-[10px] text-[#6E6D68] group-hover:text-[#F04E3E] pt-0.5">
                        {String(idx + 1).padStart(2, '0')}
                      </span>
                    </button>
                  );
                })}
              </div>
            </div>

            {/* Center Editorial Statement */}
            <div className="lg:col-span-5 order-1 lg:order-2 lg:pb-1">
              <h1 className="font-display text-2xl sm:text-3xl font-medium text-[#151515] leading-[1.25] tracking-tight max-w-md">
                Your creative space for CSS effects, components, and layouts.
              </h1>

              <form onSubmit={handleHeroSearch} className="mt-7 max-w-sm">
                <div className="flex items-center gap-2 border-b border-[#151515]/30 focus-within:border-[#F04E3E] pb-2 transition-colors">
                  <Search className="w-4 h-4 text-[#6E6D68] shrink-0" />
                  <input
                    type="text"
                    value={heroQuery}
                    onFocus={() => setSearchOpen(true)}
                    onChange={(e) => setHeroQuery(e.target.value)}
                    placeholder="Search snippets or CSS properties..."
                    className="flex-1 bg-transparent text-sm text-[#151515] placeholder:text-[#8A8882] focus:outline-none"
                  />
                </div>
              </form>

              <div className="mt-6 flex flex-wrap items-center gap-6 text-sm font-medium">
                <Link
                  to="/components"
                  className="underline underline-offset-[5px] decoration-1 decoration-[#151515]/50 hover:text-[#F04E3E] hover:decoration-[#F04E3E]"
                >
                  Explore Components
                </Link>
                <Link
                  to="/editor"
                  className="underline underline-offset-[5px] decoration-1 decoration-[#151515]/50 hover:text-[#F04E3E] hover:decoration-[#F04E3E]"
                >
                  Open Editor
                </Link>
              </div>

              <div className="mt-10 font-mono text-[10px] uppercase tracking-[0.16em] text-[#8A8882] flex items-center gap-5">
                <span>2026</span>
                <button
                  type="button"
                  onClick={() => setSearchOpen(true)}
                  className="hover:text-[#F04E3E] cursor-pointer"
                >
                  CTRL + K
                </button>
              </div>
            </div>

            {/* Right Interactive Line-Art Illustration */}
            <div className="lg:col-span-5 order-3 flex justify-end items-end">
              <StudioLineArtIllustration
                activeIndex={hoveredBuilder}
                onHover={setHoveredBuilder}
                onSelect={handleBuilderClick}
              />
            </div>
          </div>
        </div>
      </section>

      {/* 01–04 INDEX */}
      <section className="max-w-7xl mx-auto px-5 sm:px-8 lg:px-10 py-14">
        <div className="grid grid-cols-2 lg:grid-cols-4 border-t border-l border-[#E0DDD5] bg-white">
          {[
            { num: '01', title: 'Code Editor', meta: 'Live', to: '/editor' },
            { num: '02', title: 'Effects', meta: `${EFFECTS_SNIPPETS.length}`, to: '/effects' },
            { num: '03', title: 'Components', meta: `${COMPONENT_SNIPPETS.length}`, to: '/components' },
            { num: '04', title: 'Designs', meta: `${DESIGN_SNIPPETS.length}`, to: '/designs' },
          ].map((cat) => (
            <Link
              key={cat.num}
              to={cat.to}
              className="group p-6 border-r border-b border-[#E0DDD5] hover:bg-[#F5F4F0]/70 transition-colors flex flex-col justify-between gap-6"
            >
              <div className="flex items-center justify-between font-mono text-[10px] uppercase tracking-[0.14em] text-[#8A8882]">
                <span className="text-[#F04E3E] font-bold">{cat.num}</span>
                <span>{cat.meta}</span>
              </div>
              <div className="font-display text-lg font-medium text-[#151515] group-hover:text-[#F04E3E] transition-colors">
                {cat.title} →
              </div>
            </Link>
          ))}
        </div>
      </section>

      {/* INTERACTIVE LIVE SHOWCASE */}
      <section className="max-w-7xl mx-auto px-5 sm:px-8 lg:px-10 py-6 space-y-16">
        <div>
          <div className="flex flex-wrap items-end justify-between gap-4 pb-4 border-b border-[#E0DDD5]">
            <div className="flex flex-wrap items-center gap-6">
              {(
                [
                  { id: 'all', label: 'Featured' },
                  { id: 'effect', label: 'Effects' },
                  { id: 'component', label: 'Components' },
                  { id: 'design', label: 'Designs' },
                ] as const
              ).map((tab) => (
                <button
                  key={tab.id}
                  type="button"
                  onClick={() => {
                    setShowcaseTab(tab.id);
                    setShuffleSeed(0);
                  }}
                  className={`font-display text-lg sm:text-xl font-medium transition-colors cursor-pointer ${
                    showcaseTab === tab.id
                      ? 'text-[#151515] underline underline-offset-8 decoration-[#F04E3E] decoration-2'
                      : 'text-[#8A8882] hover:text-[#151515]'
                  }`}
                >
                  {tab.label}
                </button>
              ))}
            </div>

            <div className="flex items-center gap-4">
              <button
                type="button"
                onClick={() => setShuffleSeed((s) => s + 1)}
                className="inline-flex items-center gap-1.5 font-mono text-xs text-[#151515] hover:text-[#F04E3E] cursor-pointer"
              >
                <Shuffle className="w-3.5 h-3.5" />
                Shuffle
              </button>
              <Link
                to={
                  showcaseTab === 'effect'
                    ? '/effects'
                    : showcaseTab === 'component'
                    ? '/components'
                    : showcaseTab === 'design'
                    ? '/designs'
                    : '/components'
                }
                className="font-mono text-xs underline underline-offset-4 decoration-[#151515]/50 hover:text-[#F04E3E]"
              >
                Browse All →
              </Link>
            </div>
          </div>

          <div className="mt-6 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
            {showcaseSnippets.map((snippet) => (
              <SnippetCard key={snippet.id} snippet={snippet} onSelect={setActiveSnippet} />
            ))}
          </div>
        </div>

        {/* CSS FUNDAMENTALS QUICK JUMP */}
        <div>
          <div className="flex items-end justify-between gap-4 pb-4 border-b border-[#E0DDD5]">
            <h2 className="font-display text-xl font-medium text-[#151515]">Fundamentals</h2>
            <Link
              to="/fundamentals"
              className="font-mono text-xs underline underline-offset-4 decoration-[#151515]/50 hover:text-[#F04E3E]"
            >
              All {FUNDAMENTAL_TOPICS.length} →
            </Link>
          </div>

          <div className="mt-6 grid grid-cols-2 sm:grid-cols-4 border-t border-l border-[#E0DDD5] bg-white">
            {FUNDAMENTAL_TOPICS.slice(0, 8).map((topic, i) => (
              <Link
                key={topic.id}
                to={`/fundamentals?topic=${topic.id}`}
                className="p-5 border-r border-b border-[#E0DDD5] hover:bg-[#F5F4F0]/70 transition-colors group flex items-center justify-between"
              >
                <div>
                  <span className="font-mono text-[10px] text-[#8A8882]">
                    {String(i + 1).padStart(2, '0')}
                  </span>
                  <div className="font-display font-medium text-sm text-[#151515] mt-1 group-hover:text-[#F04E3E]">
                    {topic.title}
                  </div>
                </div>
                <Play className="w-3 h-3 text-[#8A8882] opacity-0 group-hover:opacity-100 group-hover:text-[#F04E3E] transition-opacity" />
              </Link>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
};
