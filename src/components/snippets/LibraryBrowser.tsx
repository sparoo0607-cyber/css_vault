import React, { useMemo, useState, useEffect, useRef } from 'react';
import { Search, Layers, SlidersHorizontal, X, Check, ChevronDown } from 'lucide-react';
import { Snippet } from '../../types/vault';
import { SnippetCard } from './SnippetCard';
import { useVault } from '../../context/VaultContext';

interface LibraryBrowserProps {
  eyebrow: string;
  title: string;
  description?: string;
  snippets: Snippet[];
  categories: string[];
  accentBg?: string;
  initialCategory?: string;
}

type SortOption = 'popular' | 'newest' | 'az';
type CodeModeFilter = 'all' | 'pure-css' | 'with-js';

const PAGE_SIZE = 12;

export const LibraryBrowser: React.FC<LibraryBrowserProps> = ({
  eyebrow,
  title,
  snippets,
  categories,
  initialCategory = 'All',
}) => {
  const { setActiveSnippet } = useVault();
  const [selectedCategory, setSelectedCategory] = useState<string>(initialCategory);
  const [codeMode, setCodeMode] = useState<CodeModeFilter>('all');
  const [query, setQuery] = useState('');
  const [catQuery, setCatQuery] = useState('');
  const [sortBy, setSortBy] = useState<SortOption>('popular');
  const [visibleCount, setVisibleCount] = useState(PAGE_SIZE);
  const [filterOpen, setFilterOpen] = useState(false);

  const filterRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    setSelectedCategory(initialCategory);
  }, [initialCategory]);

  useEffect(() => {
    setVisibleCount(PAGE_SIZE);
  }, [selectedCategory, codeMode, query, sortBy]);

  useEffect(() => {
    if (!filterOpen) return;
    const handleOutside = (e: MouseEvent) => {
      if (filterRef.current && !filterRef.current.contains(e.target as Node)) {
        setFilterOpen(false);
      }
    };
    const handleEsc = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setFilterOpen(false);
    };
    document.addEventListener('mousedown', handleOutside);
    document.addEventListener('keydown', handleEsc);
    return () => {
      document.removeEventListener('mousedown', handleOutside);
      document.removeEventListener('keydown', handleEsc);
    };
  }, [filterOpen]);

  const categoryCounts = useMemo(() => {
    const map: Record<string, number> = { All: snippets.length };
    for (const s of snippets) {
      map[s.category] = (map[s.category] ?? 0) + 1;
    }
    return map;
  }, [snippets]);

  const visibleCategories = useMemo(() => {
    const q = catQuery.trim().toLowerCase();
    const list = ['All', ...categories];
    if (!q) return list;
    return list.filter((c) => c.toLowerCase().includes(q));
  }, [categories, catQuery]);

  const filteredSnippets = useMemo(() => {
    const q = query.trim().toLowerCase();
    const filtered = snippets.filter((item) => {
      if (selectedCategory !== 'All' && item.category !== selectedCategory) return false;

      const hasJs = Boolean(item.js && item.js.trim().length > 0);
      if (codeMode === 'pure-css' && hasJs) return false;
      if (codeMode === 'with-js' && !hasJs) return false;

      if (!q) return true;
      return (
        item.name.toLowerCase().includes(q) ||
        item.description.toLowerCase().includes(q) ||
        item.category.toLowerCase().includes(q) ||
        item.tags.some((t) => t.toLowerCase().includes(q)) ||
        item.cssProperties.some((p) => p.toLowerCase().includes(q))
      );
    });

    return [...filtered].sort((a, b) => {
      if (sortBy === 'popular') return b.popularity - a.popularity;
      if (sortBy === 'newest') return b.createdAt.localeCompare(a.createdAt);
      return a.name.localeCompare(b.name);
    });
  }, [snippets, selectedCategory, codeMode, query, sortBy]);

  const visibleSnippets = filteredSnippets.slice(0, visibleCount);
  const hasMore = visibleCount < filteredSnippets.length;
  const activeFilterCount = (selectedCategory !== 'All' ? 1 : 0) + (codeMode !== 'all' ? 1 : 0);

  const resetAllFilters = () => {
    setSelectedCategory('All');
    setCodeMode('all');
    setQuery('');
    setCatQuery('');
  };

  return (
    <div className="max-w-7xl mx-auto px-5 sm:px-8 lg:px-10 py-10 sm:py-12">
      {/* Minimal Header */}
      <div className="pb-6 mb-7 border-b border-[#E0DDD5] flex flex-col sm:flex-row sm:items-end justify-between gap-4">
        <div>
          <span className="block font-mono text-[10px] uppercase tracking-[0.16em] text-[#F04E3E] font-bold mb-1.5">
            {eyebrow}
          </span>
          <h1 className="font-display text-3xl sm:text-4xl font-semibold text-[#151515] tracking-tight">
            {title}
          </h1>
        </div>
        <div className="font-mono text-xs text-[#6E6D68]">
          {filteredSnippets.length} / {snippets.length}
        </div>
      </div>

      {/* Unified Compact Search, Filter Popover & Sort Bar */}
      <div className="flex flex-wrap items-center justify-between gap-4 mb-8">
        <div className="relative flex-1 min-w-[220px] max-w-md border-b border-[#151515]/30 focus-within:border-[#F04E3E]">
          <Search className="w-4 h-4 text-[#6E6D68] absolute left-0 top-1/2 -translate-y-1/2" />
          <input
            type="search"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder={`Search ${title.toLowerCase()}...`}
            className="w-full pl-7 pr-2 py-2 bg-transparent text-sm text-[#151515] placeholder:text-[#8A8882] focus:outline-none"
          />
        </div>

        <div className="flex flex-wrap items-center gap-2.5">
          {/* Active Filter Chip */}
          {selectedCategory !== 'All' && (
            <button
              type="button"
              onClick={() => setSelectedCategory('All')}
              className="inline-flex items-center gap-1.5 px-2.5 py-1.5 bg-[#151515] text-white font-mono text-xs cursor-pointer hover:bg-[#F04E3E] transition-colors"
            >
              <span>{selectedCategory}</span>
              <X className="w-3 h-3" />
            </button>
          )}
          {codeMode !== 'all' && (
            <button
              type="button"
              onClick={() => setCodeMode('all')}
              className="inline-flex items-center gap-1.5 px-2.5 py-1.5 bg-[#ECEAE4] border border-[#E0DDD5] text-[#151515] font-mono text-xs cursor-pointer hover:border-[#151515]"
            >
              <span>{codeMode === 'pure-css' ? 'Pure CSS' : 'With JS'}</span>
              <X className="w-3 h-3" />
            </button>
          )}

          {/* Unified Interactive Filter Dropdown */}
          <div className="relative" ref={filterRef}>
            <button
              type="button"
              onClick={() => setFilterOpen((v) => !v)}
              aria-expanded={filterOpen}
              className={`inline-flex items-center gap-2 px-3.5 py-1.5 border font-mono text-xs cursor-pointer transition-colors ${
                filterOpen || activeFilterCount > 0
                  ? 'border-[#151515] bg-white text-[#151515]'
                  : 'border-[#E0DDD5] bg-white text-[#151515] hover:border-[#151515]'
              }`}
            >
              <SlidersHorizontal className="w-3.5 h-3.5 text-[#F04E3E]" />
              <span>Filter</span>
              {activeFilterCount > 0 && (
                <span className="px-1.5 py-0.5 bg-[#F04E3E] text-white text-[10px]">
                  {activeFilterCount}
                </span>
              )}
              <ChevronDown className={`w-3.5 h-3.5 transition-transform ${filterOpen ? 'rotate-180' : ''}`} />
            </button>

            {filterOpen && (
              <div className="absolute right-0 mt-2 w-72 sm:w-80 bg-white border border-[#151515] shadow-xl z-30 p-3.5 space-y-3.5">
                {/* Pure CSS / With JS Toggle */}
                <div>
                  <div className="font-mono text-[10px] uppercase tracking-[0.14em] text-[#8A8882] mb-2">
                    Implementation
                  </div>
                  <div className="grid grid-cols-3 border border-[#E0DDD5]">
                    {(
                      [
                        { id: 'all', label: 'All' },
                        { id: 'pure-css', label: 'Pure CSS' },
                        { id: 'with-js', label: 'With JS' },
                      ] as const
                    ).map((opt) => (
                      <button
                        key={opt.id}
                        type="button"
                        onClick={() => setCodeMode(opt.id)}
                        className={`py-1.5 font-mono text-[11px] cursor-pointer transition-colors ${
                          codeMode === opt.id
                            ? 'bg-[#151515] text-white'
                            : 'bg-[#F5F4F0] text-[#6E6D68] hover:text-[#151515]'
                        }`}
                      >
                        {opt.label}
                      </button>
                    ))}
                  </div>
                </div>

                {/* Category Search Inside Filter */}
                <div>
                  <div className="flex items-center justify-between mb-2">
                    <span className="font-mono text-[10px] uppercase tracking-[0.14em] text-[#8A8882]">
                      Category ({categories.length})
                    </span>
                    {activeFilterCount > 0 && (
                      <button
                        type="button"
                        onClick={resetAllFilters}
                        className="font-mono text-[10px] text-[#F04E3E] underline underline-offset-2 cursor-pointer"
                      >
                        Reset
                      </button>
                    )}
                  </div>

                  <input
                    type="search"
                    value={catQuery}
                    onChange={(e) => setCatQuery(e.target.value)}
                    placeholder="Find category..."
                    className="w-full px-2.5 py-1.5 mb-2 border border-[#E0DDD5] bg-[#F5F4F0] text-xs text-[#151515] placeholder:text-[#8A8882] focus:outline-none focus:border-[#151515]"
                  />

                  <div className="max-h-56 overflow-y-auto divide-y divide-[#E0DDD5]/60">
                    {visibleCategories.map((cat) => {
                      const active = selectedCategory === cat;
                      const count = categoryCounts[cat] ?? 0;
                      return (
                        <button
                          key={cat}
                          type="button"
                          onClick={() => {
                            setSelectedCategory(cat);
                            setFilterOpen(false);
                          }}
                          className={`w-full flex items-center justify-between px-2 py-2 text-left text-xs cursor-pointer transition-colors ${
                            active
                              ? 'bg-[#F5F4F0] text-[#F04E3E] font-semibold'
                              : 'text-[#151515] hover:bg-[#F5F4F0]'
                          }`}
                        >
                          <span className="flex items-center gap-2 truncate">
                            {active && <Check className="w-3 h-3 text-[#F04E3E] shrink-0" />}
                            <span className="truncate">{cat}</span>
                          </span>
                          <span className="font-mono text-[10px] text-[#8A8882] shrink-0">
                            {count}
                          </span>
                        </button>
                      );
                    })}
                  </div>
                </div>
              </div>
            )}
          </div>

          <select
            value={sortBy}
            onChange={(e) => setSortBy(e.target.value as SortOption)}
            aria-label="Sort snippets"
            className="px-3 py-1.5 border border-[#E0DDD5] bg-white font-mono text-xs text-[#151515] cursor-pointer focus:outline-none hover:border-[#151515]"
          >
            <option value="popular">Sort: Popular</option>
            <option value="newest">Sort: Newest</option>
            <option value="az">Sort: A–Z</option>
          </select>
        </div>
      </div>

      {/* Results Grid */}
      {visibleSnippets.length === 0 ? (
        <div className="border border-[#E0DDD5] bg-white p-12 text-center">
          <Layers className="w-6 h-6 text-[#F04E3E] mx-auto mb-2.5" />
          <h3 className="font-display font-medium text-base text-[#151515]">No matching snippets</h3>
          <button
            type="button"
            onClick={resetAllFilters}
            className="mt-4 px-4 py-2 bg-[#151515] text-white font-mono text-xs hover:bg-[#F04E3E] cursor-pointer"
          >
            Reset Filters
          </button>
        </div>
      ) : (
        <>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
            {visibleSnippets.map((snippet) => (
              <SnippetCard key={snippet.id} snippet={snippet} onSelect={setActiveSnippet} />
            ))}
          </div>

          {hasMore && (
            <div className="mt-10 flex justify-center">
              <button
                type="button"
                onClick={() => setVisibleCount((c) => c + PAGE_SIZE)}
                className="px-6 py-2.5 bg-[#151515] hover:bg-[#F04E3E] text-xs font-mono uppercase tracking-wider text-white transition-colors cursor-pointer"
              >
                Load More ({filteredSnippets.length - visibleSnippets.length} remaining)
              </button>
            </div>
          )}
        </>
      )}
    </div>
  );
};
