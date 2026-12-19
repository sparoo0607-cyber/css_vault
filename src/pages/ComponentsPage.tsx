import React from 'react';
import { useSearchParams } from 'react-router-dom';
import { LibraryBrowser } from '../components/snippets/LibraryBrowser';
import { COMPONENT_CATEGORIES, COMPONENT_SNIPPETS } from '../data';

export const ComponentsPage: React.FC = () => {
  const [params] = useSearchParams();
  const initialCategory = params.get('category') || 'All';

  return (
    <LibraryBrowser
      eyebrow="03"
      title="Components"
      snippets={COMPONENT_SNIPPETS}
      categories={COMPONENT_CATEGORIES}
      initialCategory={initialCategory}
    />
  );
};
