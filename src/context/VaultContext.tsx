import React, { createContext, useContext, useState, useCallback, useEffect } from 'react';
import { useLocalStorage } from '../hooks/useLocalStorage';
import { PlaygroundState, Snippet, UserPreferences } from '../types/vault';

interface ToastMessage {
  id: string;
  text: string;
  tone?: 'info' | 'success';
}

interface VaultContextValue {
  favourites: string[];
  toggleFavourite: (id: string) => void;
  isFavourite: (id: string) => boolean;
  clearFavourites: () => void;
  preferences: UserPreferences;
  updatePreferences: (patch: Partial<UserPreferences>) => void;
  resetPreferences: () => void;
  playground: PlaygroundState;
  setPlayground: React.Dispatch<React.SetStateAction<PlaygroundState>>;
  loadInPlayground: (payload: { html: string; css: string; js?: string; templateId?: string }) => void;
  isSearchOpen: boolean;
  setSearchOpen: (open: boolean) => void;
  isThemeDrawerOpen: boolean;
  setThemeDrawerOpen: (open: boolean) => void;
  activeSnippet: Snippet | null;
  setActiveSnippet: (snippet: Snippet | null) => void;
  toasts: ToastMessage[];
  notify: (text: string, tone?: 'info' | 'success') => void;
}

const DEFAULT_PREFERENCES: UserPreferences = {
  editorTheme: 'coastal-light',
  codeBlockTheme: 'light',
  editorFontSize: 13,
  tabSize: 2,
  wordWrap: true,
  autoRunPreview: true,
  previewBackdrop: 'clean',
  reducedMotion: false,
};

const INITIAL_PLAYGROUND: PlaygroundState = {
  html: `<section class="coastal-card">
  <span class="pill">CSS VAULT</span>
  <h2>Coastal Editorial Card</h2>
  <p>Edit HTML, CSS, or JavaScript on the left to inspect changes live in this isolated viewport.</p>
  <button class="cta-btn" id="pingBtn">Explore Interaction</button>
</section>`,
  css: `.coastal-card {
  max-width: 400px;
  padding: 28px;
  background: #ffffff;
  border: 1px solid #e8eeee;
  border-radius: 14px;
  box-shadow: 0 8px 24px -12px rgba(21, 21, 21, 0.08);
  transition: transform 0.25s ease, border-color 0.25s ease;
}

.coastal-card:hover {
  transform: translateY(-3px);
  border-color: #85d1db;
}

.pill {
  display: inline-block;
  padding: 4px 10px;
  font-size: 11px;
  font-weight: 600;
  letter-spacing: 0.06em;
  background: #c9fdf2;
  color: #151515;
  border-radius: 999px;
  margin-bottom: 14px;
}

.coastal-card h2 {
  margin: 0 0 8px;
  font-family: "Space Grotesk", sans-serif;
  font-size: 22px;
  color: #151515;
}

.coastal-card p {
  margin: 0 0 20px;
  font-size: 14px;
  line-height: 1.6;
  color: #666666;
}

.cta-btn {
  padding: 10px 18px;
  border: 1px solid #85d1db;
  background: #b3ebf2;
  color: #151515;
  font-weight: 600;
  font-size: 13px;
  border-radius: 8px;
  cursor: pointer;
  transition: background 0.2s ease, transform 0.15s ease;
}

.cta-btn:hover {
  background: #85d1db;
}

.cta-btn:active {
  transform: scale(0.98);
}`,
  js: `const btn = document.getElementById('pingBtn');
if (btn) {
  let clicks = 0;
  btn.addEventListener('click', () => {
    clicks += 1;
    btn.textContent = \`Clicked \${clicks} time\${clicks === 1 ? '' : 's'}\`;
  });
}`,
  activeTemplateId: 'coastal-card',
  updatedAt: new Date().toISOString(),
};

const VaultContext = createContext<VaultContextValue | undefined>(undefined);

export const VaultProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [favourites, setFavourites] = useLocalStorage<string[]>('cssvault:favourites', []);
  const [preferences, setPreferences] = useLocalStorage<UserPreferences>(
    'cssvault:preferences',
    DEFAULT_PREFERENCES
  );
  const [playground, setPlayground] = useLocalStorage<PlaygroundState>(
    'cssvault:playground',
    INITIAL_PLAYGROUND
  );

  const [isSearchOpen, setSearchOpen] = useState(false);
  const [isThemeDrawerOpen, setThemeDrawerOpen] = useState(false);
  const [activeSnippet, setActiveSnippet] = useState<Snippet | null>(null);
  const [toasts, setToasts] = useState<ToastMessage[]>([]);

  const notify = useCallback((text: string, tone: 'info' | 'success' = 'success') => {
    const id = `${Date.now()}-${Math.random().toString(36).slice(2, 7)}`;
    setToasts((prev) => [...prev.slice(-3), { id, text, tone }]);
    window.setTimeout(() => {
      setToasts((prev) => prev.filter((t) => t.id !== id));
    }, 2600);
  }, []);

  const toggleFavourite = useCallback(
    (id: string) => {
      setFavourites((prev) => {
        const exists = prev.includes(id);
        const next = exists ? prev.filter((item) => item !== id) : [id, ...prev];
        notify(exists ? 'Removed from Favourites' : 'Saved to Favourites');
        return next;
      });
    },
    [setFavourites, notify]
  );

  const isFavourite = useCallback((id: string) => favourites.includes(id), [favourites]);

  const clearFavourites = useCallback(() => {
    setFavourites([]);
    notify('Cleared all favourites', 'info');
  }, [setFavourites, notify]);

  const updatePreferences = useCallback(
    (patch: Partial<UserPreferences>) => {
      setPreferences((prev) => ({ ...prev, ...patch }));
    },
    [setPreferences]
  );

  const resetPreferences = useCallback(() => {
    setPreferences(DEFAULT_PREFERENCES);
    notify('Preferences restored to defaults', 'info');
  }, [setPreferences, notify]);

  const loadInPlayground = useCallback(
    (payload: { html: string; css: string; js?: string; templateId?: string }) => {
      setPlayground({
        html: payload.html,
        css: payload.css,
        js: payload.js ?? '',
        activeTemplateId: payload.templateId,
        updatedAt: new Date().toISOString(),
      });
    },
    [setPlayground]
  );

  // Global Cmd+K / Ctrl+K listener
  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      if ((e.metaKey || e.ctrlKey) && e.key.toLowerCase() === 'k') {
        e.preventDefault();
        setSearchOpen((prev) => !prev);
      } else if (e.key === 'Escape') {
        setSearchOpen(false);
        setThemeDrawerOpen(false);
      }
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, []);

  return (
    <VaultContext.Provider
      value={{
        favourites,
        toggleFavourite,
        isFavourite,
        clearFavourites,
        preferences,
        updatePreferences,
        resetPreferences,
        playground,
        setPlayground,
        loadInPlayground,
        isSearchOpen,
        setSearchOpen,
        isThemeDrawerOpen,
        setThemeDrawerOpen,
        activeSnippet,
        setActiveSnippet,
        toasts,
        notify,
      }}
    >
      {children}
    </VaultContext.Provider>
  );
};

export function useVault() {
  const ctx = useContext(VaultContext);
  if (!ctx) {
    throw new Error('useVault must be used within a VaultProvider');
  }
  return ctx;
}
