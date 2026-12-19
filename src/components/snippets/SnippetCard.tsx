import React, { useEffect, useRef, useState } from 'react';
import { Heart, Copy, Check } from 'lucide-react';
import { Snippet } from '../../types/vault';
import { useVault } from '../../context/VaultContext';
import { buildCombinedCode, buildSrcDoc, copyToClipboard } from '../../utils/codeBuilder';

interface SnippetCardProps {
  snippet: Snippet;
  onSelect: (snippet: Snippet) => void;
}

export const SnippetCard: React.FC<SnippetCardProps> = ({ snippet, onSelect }) => {
  const { isFavourite, toggleFavourite, notify } = useVault();
  const [copied, setCopied] = useState(false);
  const [isVisible, setIsVisible] = useState(false);
  const cardRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const el = cardRef.current;
    if (!el) return;
    const observer = new IntersectionObserver(
      (entries) => {
        if (entries[0]?.isIntersecting) {
          setIsVisible(true);
          observer.disconnect();
        }
      },
      { rootMargin: '240px' }
    );
    observer.observe(el);
    return () => observer.disconnect();
  }, []);

  const fav = isFavourite(snippet.id);
  const isDesign = snippet.section === 'design';
  const scale = snippet.previewScale ?? (isDesign ? 0.42 : 1);

  const srcDoc = isVisible
    ? buildSrcDoc({
        html: snippet.html,
        css: snippet.css,
        js: snippet.js,
        previewBg: snippet.previewBg ?? '#FFFFFF',
        compact: !isDesign,
        fullBleed: isDesign,
      })
    : '';

  const handleQuickCopy = async (e: React.MouseEvent) => {
    e.stopPropagation();
    const ok = await copyToClipboard(buildCombinedCode(snippet.html, snippet.css, snippet.js));
    if (ok) {
      setCopied(true);
      notify(`Copied "${snippet.name}"`);
      window.setTimeout(() => setCopied(false), 1500);
    }
  };

  return (
    <article
      ref={cardRef}
      onClick={() => onSelect(snippet)}
      className="group relative flex flex-col border border-[#E0DDD5] bg-white overflow-hidden transition-colors duration-150 hover:border-[#151515] cursor-pointer"
    >
      {/* Live Visual Preview */}
      <div
        className={`relative w-full overflow-hidden border-b border-[#E0DDD5] ${
          isDesign ? 'h-56' : 'h-48'
        }`}
        style={{ backgroundColor: snippet.previewBg ?? '#FFFFFF' }}
      >
        {isVisible ? (
          <iframe
            title={`${snippet.name} preview`}
            srcDoc={srcDoc}
            sandbox="allow-scripts"
            loading="lazy"
            className="border-0 block"
            style={
              scale !== 1
                ? {
                    width: `${100 / scale}%`,
                    height: `${100 / scale}%`,
                    transform: `scale(${scale})`,
                    transformOrigin: 'top left',
                  }
                : { width: '100%', height: '100%' }
            }
          />
        ) : (
          <div className="w-full h-full bg-[#F5F4F0]" />
        )}

        {/* Quiet Quick Actions */}
        <div
          className={`absolute top-2.5 right-2.5 flex items-center gap-1 transition-opacity duration-150 ${
            fav || copied ? 'opacity-100' : 'opacity-0 group-hover:opacity-100'
          }`}
        >
          <button
            type="button"
            onClick={handleQuickCopy}
            title="Copy code"
            className="p-1.5 bg-white/95 border border-[#E0DDD5] text-[#6E6D68] hover:text-[#151515] hover:border-[#151515] cursor-pointer"
          >
            {copied ? <Check className="w-3.5 h-3.5 text-[#F04E3E]" /> : <Copy className="w-3.5 h-3.5" />}
          </button>
          <button
            type="button"
            onClick={(e) => {
              e.stopPropagation();
              toggleFavourite(snippet.id);
            }}
            title={fav ? 'Remove favourite' : 'Save favourite'}
            aria-label={fav ? 'Remove favourite' : 'Save favourite'}
            className={`p-1.5 border cursor-pointer ${
              fav
                ? 'bg-[#F04E3E] border-[#F04E3E] text-white'
                : 'bg-white/95 border-[#E0DDD5] text-[#6E6D68] hover:text-[#151515] hover:border-[#151515]'
            }`}
          >
            <Heart className={`w-3.5 h-3.5 ${fav ? 'fill-white' : ''}`} />
          </button>
        </div>
      </div>

      {/* Minimal Footer */}
      <div className="px-4 py-3 flex items-center justify-between gap-3">
        <h3 className="font-display font-medium text-sm text-[#151515] group-hover:text-[#F04E3E] transition-colors truncate">
          {snippet.name}
        </h3>
        <span className="font-mono text-[10px] uppercase tracking-[0.12em] text-[#8A8882] shrink-0">
          {snippet.category}
        </span>
      </div>
    </article>
  );
};
