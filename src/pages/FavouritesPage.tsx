import React, { useMemo, useState } from 'react';
import { Link } from 'react-router-dom';
import { Heart, Trash2, ArrowRight } from 'lucide-react';
import { ALL_SNIPPETS } from '../data';
import { useVault } from '../context/VaultContext';
import { SnippetCard } from '../components/snippets/SnippetCard';
import { SnippetSection } from '../types/vault';

export const FavouritesPage: React.FC = () => {
  const { favourites, clearFavourites, setActiveSnippet } = useVault();
  const [filterSection, setFilterSection] = useState<'all' | SnippetSection>('all');

  const savedSnippets = useMemo(() => {
    const map = new Map(ALL_SNIPPETS.map((s) => [s.id, s]));
    return favourites
      .map((id) => map.get(id))
      .filter((s): s is NonNullable<typeof s> => Boolean(s))
      .filter((s) => filterSection === 'all' || s.section === filterSection);
  }, [favourites, filterSection]);

  return (
    <div className="max-w-7xl mx-auto px-5 sm:px-8 lg:px-10 py-10 sm:py-12">
      <div className="pb-6 mb-8 border-b border-[#E0DDD5] flex flex-col sm:flex-row sm:items-end justify-between gap-4">
        <div>
          <span className="inline-flex items-center gap-1.5 font-mono text-[10px] uppercase tracking-[0.16em] text-[#F04E3E] font-bold mb-1.5">
            <Heart className="w-3 h-3 fill-[#F04E3E]" /> Saved
          </span>
          <h1 className="font-display text-3xl sm:text-4xl font-semibold text-[#151515] tracking-tight">
            Favourites
          </h1>
        </div>

        {favourites.length > 0 && (
          <button
            type="button"
            onClick={clearFavourites}
            className="inline-flex items-center gap-1.5 px-4 py-2 border border-[#E0DDD5] bg-white hover:border-[#F04E3E] hover:text-[#F04E3E] font-mono text-xs text-[#6E6D68] transition-colors cursor-pointer"
          >
            <Trash2 className="w-3.5 h-3.5" />
            Clear All ({favourites.length})
          </button>
        )}
      </div>

      {favourites.length > 0 && (
        <div className="flex flex-wrap gap-5 mb-7">
          {(
            [
              { id: 'all', label: 'All Saved' },
              { id: 'effect', label: 'Effects' },
              { id: 'component', label: 'Components' },
              { id: 'design', label: 'Component Designs' },
            ] as const
          ).map((f) => (
            <button
              key={f.id}
              type="button"
              onClick={() => setFilterSection(f.id)}
              className={`font-mono text-xs cursor-pointer transition-colors ${
                filterSection === f.id
                  ? 'text-[#F04E3E] font-bold underline underline-offset-4'
                  : 'text-[#6E6D68] hover:text-[#151515]'
              }`}
            >
              {f.label}
            </button>
          ))}
        </div>
      )}

      {savedSnippets.length === 0 ? (
        <div className="border border-dashed border-[#D8D4CA] bg-white p-12 text-center">
          <Heart className="w-7 h-7 text-[#F04E3E] mx-auto mb-3" />
          <h2 className="font-display text-xl font-semibold text-[#151515]">
            {favourites.length === 0 ? 'No saved snippets yet' : 'No saved snippets in this filter'}
          </h2>
          <p className="mt-1.5 text-sm text-[#6E6D68] max-w-md mx-auto">
            Click the heart button on any snippet card or detail modal to bookmark it here.
          </p>
          <div className="mt-5 flex justify-center gap-4">
            <Link
              to="/components"
              className="inline-flex items-center gap-1.5 px-4 py-2.5 bg-[#151515] hover:bg-[#F04E3E] text-white font-mono text-xs uppercase tracking-wider transition-colors"
            >
              Browse Components <ArrowRight className="w-3.5 h-3.5" />
            </Link>
            <Link
              to="/effects"
              className="inline-flex items-center gap-1.5 px-4 py-2.5 border border-[#E0DDD5] bg-white hover:border-[#151515] text-[#151515] font-mono text-xs uppercase tracking-wider"
            >
              Browse Effects
            </Link>
          </div>
        </div>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
          {savedSnippets.map((snippet) => (
            <SnippetCard key={snippet.id} snippet={snippet} onSelect={setActiveSnippet} />
          ))}
        </div>
      )}
    </div>
  );
};
