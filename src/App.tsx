import React, { useEffect } from 'react';
import { BrowserRouter, Route, Routes, useLocation } from 'react-router-dom';
import { Analytics } from '@vercel/analytics/react';
import { VaultProvider, useVault } from './context/VaultContext';
import { MainLayout } from './layouts/MainLayout';
import { HomePage } from './pages/HomePage';
import { CodeEditorPage } from './pages/CodeEditorPage';
import { EffectsPage } from './pages/EffectsPage';
import { ComponentsPage } from './pages/ComponentsPage';
import { DesignsPage } from './pages/DesignsPage';
import { FundamentalsPage } from './pages/FundamentalsPage';
import { FavouritesPage } from './pages/FavouritesPage';
import { GlobalSearchModal } from './components/search/GlobalSearchModal';
import { SnippetDetailModal } from './components/snippets/SnippetDetailModal';
import { ALL_SNIPPETS } from './data';

const ScrollToTop: React.FC = () => {
  const { pathname } = useLocation();
  useEffect(() => {
    window.scrollTo(0, 0);
  }, [pathname]);
  return null;
};

const AppShell: React.FC = () => {
  const { activeSnippet, setActiveSnippet } = useVault();

  return (
    <>
      <ScrollToTop />
      <MainLayout>
        <Routes>
          <Route path="/" element={<HomePage />} />
          <Route path="/editor" element={<CodeEditorPage />} />
          <Route path="/effects" element={<EffectsPage />} />
          <Route path="/components" element={<ComponentsPage />} />
          <Route path="/designs" element={<DesignsPage />} />
          <Route path="/fundamentals" element={<FundamentalsPage />} />
          <Route path="/favourites" element={<FavouritesPage />} />
          <Route path="*" element={<HomePage />} />
        </Routes>
      </MainLayout>

      <GlobalSearchModal />
      <SnippetDetailModal
        snippet={activeSnippet}
        allSnippets={ALL_SNIPPETS}
        onClose={() => setActiveSnippet(null)}
        onSelectSnippet={setActiveSnippet}
      />
    </>
  );
};

export const App: React.FC = () => {
  return (
    <BrowserRouter>
      <VaultProvider>
        <AppShell />
      </VaultProvider>
      <Analytics />
    </BrowserRouter>
  );
};

export default App;
