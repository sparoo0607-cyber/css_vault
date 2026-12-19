import React from 'react';
import { useSearchParams } from 'react-router-dom';
import { LibraryBrowser } from '../components/snippets/LibraryBrowser';
import { EFFECT_CATEGORIES, EFFECTS_SNIPPETS } from '../data';

export const EffectsPage: React.FC = () => {
  const [params] = useSearchParams();
  const initialCategory = params.get('category') || 'All';

  return (
    <LibraryBrowser
      eyebrow="02"
      title="Effects"
      snippets={EFFECTS_SNIPPETS}
      categories={EFFECT_CATEGORIES}
      initialCategory={initialCategory}
    />
  );
};
