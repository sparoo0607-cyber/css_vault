import React, { useState } from 'react';
import { Link, NavLink } from 'react-router-dom';
import { Menu, X } from 'lucide-react';
import { useVault } from '../context/VaultContext';
import { ThemeSettingsDrawer } from '../components/layout/ThemeSettingsDrawer';
import { ToastContainer } from '../components/ui/DesignPrimitives';

const NAV_ITEMS = [
  { to: '/editor', label: 'Editor' },
  { to: '/effects', label: 'Effects' },
  { to: '/components', label: 'Components' },
  { to: '/designs', label: 'Designs' },
  { to: '/fundamentals', label: 'Fundamentals' },
];

export const MainLayout: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const { favourites, setSearchOpen, setThemeDrawerOpen } = useVault();
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  return (
    <div className="min-h-screen flex flex-col bg-[#F5F4F0] text-[#151515]">
      <header className="sticky top-0 z-40 bg-[#F5F4F0]/95 backdrop-blur-sm border-b border-[#E0DDD5]">
        <div className="max-w-7xl mx-auto px-5 sm:px-8 lg:px-10 h-16 flex items-center justify-between gap-6">
          <Link to="/" className="font-mono font-bold text-xl sm:text-2xl tracking-tight text-[#F04E3E] leading-none shrink-0">
            &lsquo;css vault
          </Link>

          <div className="hidden lg:flex items-center gap-6">
            <nav className="flex items-center gap-6" aria-label="Main navigation">
              {NAV_ITEMS.map((item) => (
                <NavLink
                  key={item.to}
                  to={item.to}
                  className={({ isActive }) =>
                    `text-[14px] font-medium underline underline-offset-[5px] decoration-1 transition-colors whitespace-nowrap ${
                      isActive
                        ? 'text-[#F04E3E] decoration-[#F04E3E]'
                        : 'text-[#151515] decoration-[#151515]/45 hover:text-[#F04E3E] hover:decoration-[#F04E3E]'
                    }`
                  }
                >
                  {item.label}
                </NavLink>
              ))}
            </nav>

            <span className="h-3.5 w-px bg-[#D8D4CA]" aria-hidden="true" />

            <div className="flex items-center gap-5">
              <button
                type="button"
                onClick={() => setSearchOpen(true)}
                className="text-[13px] font-mono text-[#151515] underline underline-offset-[5px] decoration-1 decoration-[#151515]/45 hover:text-[#F04E3E] hover:decoration-[#F04E3E] cursor-pointer"
              >
                Search
              </button>

              <NavLink
                to="/favourites"
                className={({ isActive }) =>
                  `text-[13px] font-mono underline underline-offset-[5px] decoration-1 transition-colors ${
                    isActive
                      ? 'text-[#F04E3E] decoration-[#F04E3E]'
                      : 'text-[#151515] decoration-[#151515]/45 hover:text-[#F04E3E] hover:decoration-[#F04E3E]'
                  }`
                }
              >
                Saved ({favourites.length})
              </NavLink>

              <button
                type="button"
                onClick={() => setThemeDrawerOpen(true)}
                className="text-[13px] font-mono text-[#6E6D68] hover:text-[#151515] underline underline-offset-[5px] decoration-1 decoration-[#6E6D68]/45 cursor-pointer"
              >
                Prefs
              </button>
            </div>
          </div>

          <div className="flex lg:hidden items-center gap-3">
            <button
              type="button"
              onClick={() => setSearchOpen(true)}
              className="font-mono text-xs underline underline-offset-4 text-[#151515] cursor-pointer"
            >
              Search
            </button>
            <NavLink
              to="/favourites"
              className="font-mono text-xs underline underline-offset-4 text-[#151515]"
            >
              Saved({favourites.length})
            </NavLink>
            <button
              type="button"
              onClick={() => setMobileMenuOpen((v) => !v)}
              aria-label="Toggle navigation menu"
              className="p-1.5 border border-[#E0DDD5] bg-white text-[#151515] cursor-pointer"
            >
              {mobileMenuOpen ? <X className="w-4 h-4" /> : <Menu className="w-4 h-4" />}
            </button>
          </div>
        </div>

        {mobileMenuOpen && (
          <div className="lg:hidden border-t border-[#E0DDD5] bg-[#F5F4F0] px-5 py-4 space-y-2.5">
            {NAV_ITEMS.map((item) => (
              <NavLink
                key={item.to}
                to={item.to}
                onClick={() => setMobileMenuOpen(false)}
                className={({ isActive }) =>
                  `block text-sm font-medium underline underline-offset-4 ${
                    isActive ? 'text-[#F04E3E]' : 'text-[#151515]'
                  }`
                }
              >
                {item.label}
              </NavLink>
            ))}
            <button
              type="button"
              onClick={() => {
                setMobileMenuOpen(false);
                setThemeDrawerOpen(true);
              }}
              className="block text-sm font-mono text-[#6E6D68] underline underline-offset-4 cursor-pointer"
            >
              Preferences
            </button>
          </div>
        )}
      </header>

      <main className="flex-1">{children}</main>

      <footer className="border-t border-[#E0DDD5] bg-[#F5F4F0] mt-20">
        <div className="max-w-7xl mx-auto px-5 sm:px-8 lg:px-10 py-8 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
          <div className="flex items-center gap-6">
            <span className="font-mono font-bold text-base text-[#F04E3E]">&lsquo;css vault</span>
            <span className="font-mono text-[11px] uppercase tracking-[0.14em] text-[#8A8882]">
              2026
            </span>
          </div>

          <div className="flex flex-wrap items-center gap-5 text-xs">
            <Link to="/editor" className="underline underline-offset-4 decoration-[#151515]/40 hover:text-[#F04E3E]">
              Editor
            </Link>
            <Link to="/effects" className="underline underline-offset-4 decoration-[#151515]/40 hover:text-[#F04E3E]">
              Effects
            </Link>
            <Link to="/components" className="underline underline-offset-4 decoration-[#151515]/40 hover:text-[#F04E3E]">
              Components
            </Link>
            <Link to="/designs" className="underline underline-offset-4 decoration-[#151515]/40 hover:text-[#F04E3E]">
              Designs
            </Link>
            <Link to="/fundamentals" className="underline underline-offset-4 decoration-[#151515]/40 hover:text-[#F04E3E]">
              Fundamentals
            </Link>
          </div>
        </div>
      </footer>

      <ThemeSettingsDrawer />
      <ToastContainer />
    </div>
  );
};
