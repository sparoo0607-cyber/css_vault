import React from 'react';
import { useSearchParams } from 'react-router-dom';
import { LibraryBrowser } from '../components/snippets/LibraryBrowser';
import { DESIGN_CATEGORIES, DESIGN_SNIPPETS } from '../data';

export const DesignsPage: React.FC = () => {
  const [params] = useSearchParams();
  const initialCategory = params.get('category') || 'All';

  return (
    <LibraryBrowser
      eyebrow="04"
      title="Component Designs"
      snippets={DESIGN_SNIPPETS}
      categories={DESIGN_CATEGORIES}
      initialCategory={initialCategory}
    />
  );
};
