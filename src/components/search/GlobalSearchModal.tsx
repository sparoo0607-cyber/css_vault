import React, { useEffect, useMemo, useRef, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { Search, X, ArrowRight, BookOpen } from 'lucide-react';
import { useVault } from '../../context/VaultContext';
import { ALL_SNIPPETS, FUNDAMENTAL_TOPICS } from '../../data';
import { SnippetSection } from '../../types/vault';

const SEARCH_SUGGESTIONS = [
  'glassmorphism',
  'backdrop-filter',
  'clip-path',
  'button',
  'pricing',
  'grid',
  'loader',
  'spotlight',
];

type TypeFilter = 'all' | SnippetSection | 'fundamental';

export const GlobalSearchModal: React.FC = () => {
  const navigate = useNavigate();
  const { isSearchOpen, setSearchOpen, setActiveSnippet } = useVault();
  const [query, setQuery] = useState('');
  const [typeFilter, setTypeFilter] = useState<TypeFilter>('all');
  const [sortBy, setSortBy] = useState<'popular' | 'newest'>('popular');
  const inputRef = useRef<HTMLInputElement>(null);

  useEffect(() => {
    if (isSearchOpen) {
      window.setTimeout(() => inputRef.current?.focus(), 40);
    }
  }, [isSearchOpen]);

  const snippetResults = useMemo(() => {
    if (typeFilter === 'fundamental') return [];
    const q = query.trim().toLowerCase();
    const list = ALL_SNIPPETS.filter((s) => {
      if (typeFilter !== 'all' && s.section !== typeFilter) return false;
      if (!q) return Boolean(s.featured) || s.popularity >= 90;
      return (
        s.name.toLowerCase().includes(q) ||
        s.description.toLowerCase().includes(q) ||
        s.category.toLowerCase().includes(q) ||
        s.tags.some((t) => t.toLowerCase().includes(q)) ||
        s.cssProperties.some((p) => p.toLowerCase().includes(q))
      );
    });

    return [...list]
      .sort((a, b) =>
        sortBy === 'popular'
          ? b.popularity - a.popularity
          : b.createdAt.localeCompare(a.createdAt)
      )
      .slice(0, 18);
  }, [query, typeFilter, sortBy]);

  const fundamentalResults = useMemo(() => {
    if (typeFilter !== 'all' && typeFilter !== 'fundamental') return [];
    const q = query.trim().toLowerCase();
    if (!q) return [];
    return FUNDAMENTAL_TOPICS.filter(
      (f) =>
        f.title.toLowerCase().includes(q) ||
        f.summary.toLowerCase().includes(q) ||
        f.group.toLowerCase().includes(q) ||
        f.keyRules.some((r) => r.property.toLowerCase().includes(q))
    ).slice(0, 6);
  }, [query, typeFilter]);

  if (!isSearchOpen) return null;

  const totalCount = snippetResults.length + fundamentalResults.length;

  return (
    <div
      className="fixed inset-0 z-50 flex items-start justify-center pt-12 sm:pt-20 px-3 bg-[#151515]/45 backdrop-blur-sm"
      onClick={() => setSearchOpen(false)}
    >
      <div
        className="w-full max-w-2xl border border-[#E0DDD5] bg-[#F5F4F0] shadow-2xl overflow-hidden flex flex-col max-h-[80vh]"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Search Input Header */}
        <div className="flex items-center gap-3 px-4 py-3.5 border-b border-[#E0DDD5] bg-white">
          <Search className="w-4 h-4 text-[#F04E3E] shrink-0" />
          <input
            ref={inputRef}
            type="search"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="Search by snippet name, CSS property (e.g. backdrop-filter), category, or tag..."
            className="flex-1 bg-transparent text-sm text-[#151515] placeholder:text-[#8A8882] focus:outline-none"
          />
          <button
            type="button"
            onClick={() => setSearchOpen(false)}
            className="p-1.5 border border-[#E0DDD5] bg-white text-[#6E6D68] hover:text-[#151515] cursor-pointer"
            aria-label="Close search"
          >
            <X className="w-4 h-4" />
          </button>
        </div>

        {/* Filter & Sort Bar */}
        <div className="flex flex-wrap items-center justify-between gap-2 px-4 py-2.5 border-b border-[#E0DDD5] bg-[#F5F4F0]">
          <div className="flex flex-wrap items-center gap-3">
            {(
              [
                { id: 'all', label: 'All' },
                { id: 'effect', label: 'Effects' },
                { id: 'component', label: 'Components' },
                { id: 'design', label: 'Designs' },
                { id: 'fundamental', label: 'Fundamentals' },
              ] as const
            ).map((f) => (
              <button
                key={f.id}
                type="button"
                onClick={() => setTypeFilter(f.id)}
                className={`font-mono text-xs cursor-pointer transition-colors ${
                  typeFilter === f.id
                    ? 'text-[#F04E3E] font-bold underline underline-offset-4'
                    : 'text-[#6E6D68] hover:text-[#151515]'
                }`}
              >
                {f.label}
              </button>
            ))}
          </div>

          <select
            value={sortBy}
            onChange={(e) => setSortBy(e.target.value as 'popular' | 'newest')}
            aria-label="Sort search results"
            className="px-2.5 py-1 border border-[#E0DDD5] bg-white font-mono text-xs text-[#151515] cursor-pointer"
          >
            <option value="popular">Popular</option>
            <option value="newest">Newest</option>
          </select>
        </div>

        {/* Quick Suggestions */}
        {!query.trim() && (
          <div className="px-4 py-2.5 border-b border-[#E0DDD5] bg-white flex flex-wrap items-center gap-2">
            <span className="font-mono text-[10px] uppercase tracking-wider text-[#8A8882] mr-1">
              Try:
            </span>
            {SEARCH_SUGGESTIONS.map((term) => (
              <button
                key={term}
                type="button"
                onClick={() => setQuery(term)}
                className="font-mono text-[11px] text-[#151515] underline underline-offset-4 decoration-[#E0DDD5] hover:text-[#F04E3E] hover:decoration-[#F04E3E] cursor-pointer"
              >
                {term}
              </button>
            ))}
          </div>
        )}

        {/* Results */}
        <div className="flex-1 overflow-y-auto p-3 space-y-2">
          {totalCount === 0 ? (
            <div className="py-12 text-center bg-white border border-[#E0DDD5]">
              <div className="font-display font-semibold text-sm text-[#151515]">
                No results for “{query}”
              </div>
              <p className="text-xs text-[#6E6D68] mt-1">
                Try searching a CSS property like <code>grid</code>, <code>clip-path</code>, or{' '}
                <code>backdrop-filter</code>.
              </p>
            </div>
          ) : (
            <>
              {fundamentalResults.map((topic) => (
                <button
                  key={topic.id}
                  type="button"
                  onClick={() => {
                    setSearchOpen(false);
                    navigate(`/fundamentals?topic=${topic.id}`);
                  }}
                  className="w-full flex items-center justify-between gap-3 p-3 border border-[#E0DDD5] bg-white hover:border-[#151515] text-left cursor-pointer transition-colors"
                >
                  <div className="flex items-center gap-3 min-w-0">
                    <span className="w-8 h-8 bg-[#F5F4F0] border border-[#E0DDD5] flex items-center justify-center shrink-0">
                      <BookOpen className="w-4 h-4 text-[#F04E3E]" />
                    </span>
                    <div className="min-w-0">
                      <div className="text-sm font-semibold text-[#151515] truncate">
                        {topic.title}
                      </div>
                      <div className="text-xs text-[#6E6D68] truncate">{topic.summary}</div>
                    </div>
                  </div>
                  <span className="font-mono text-[10px] uppercase tracking-wider text-[#F04E3E] shrink-0">
                    Fundamental
                  </span>
                </button>
              ))}

              {snippetResults.map((snippet) => (
                <button
                  key={snippet.id}
                  type="button"
                  onClick={() => {
                    setSearchOpen(false);
                    setActiveSnippet(snippet);
                  }}
                  className="w-full flex items-center justify-between gap-3 p-3 border border-[#E0DDD5] bg-white hover:border-[#151515] text-left cursor-pointer transition-colors group"
                >
                  <div className="min-w-0">
                    <div className="flex items-center gap-2">
                      <span className="font-display font-semibold text-sm text-[#151515] truncate group-hover:text-[#F04E3E]">
                        {snippet.name}
                      </span>
                      <span className="font-mono text-[10px] uppercase tracking-wider text-[#6E6D68] shrink-0">
                        / {snippet.category}
                      </span>
                    </div>
                    <p className="text-xs text-[#6E6D68] truncate mt-0.5">{snippet.description}</p>
                  </div>
                  <ArrowRight className="w-4 h-4 text-[#6E6D68] group-hover:text-[#F04E3E] shrink-0" />
                </button>
              ))}
            </>
          )}
        </div>
      </div>
    </div>
  );
};
