import React from 'react';
import { X, RotateCcw } from 'lucide-react';
import { useVault } from '../../context/VaultContext';
import { EditorThemeId } from '../../types/vault';

export const ThemeSettingsDrawer: React.FC = () => {
  const { isThemeDrawerOpen, setThemeDrawerOpen, preferences, updatePreferences, resetPreferences } =
    useVault();

  if (!isThemeDrawerOpen) return null;

  return (
    <div className="fixed inset-0 z-50 flex justify-end">
      <div
        className="fixed inset-0 bg-[#151515]/30 backdrop-blur-[1px]"
        onClick={() => setThemeDrawerOpen(false)}
      />

      <aside className="relative z-10 w-full max-w-sm bg-[#F5F4F0] border-l border-[#E0DDD5] h-full flex flex-col shadow-2xl">
        <div className="flex items-center justify-between px-5 py-4 border-b border-[#E0DDD5] bg-white">
          <div>
            <span className="block font-mono text-[10px] uppercase tracking-[0.16em] text-[#6E6D68]">
              Configuration
            </span>
            <h2 className="font-display font-semibold text-base text-[#151515]">
              Workspace Preferences
            </h2>
          </div>

          <button
            type="button"
            onClick={() => setThemeDrawerOpen(false)}
            className="p-1.5 border border-[#E0DDD5] bg-white hover:border-[#151515] cursor-pointer"
            aria-label="Close settings"
          >
            <X className="w-4 h-4 text-[#151515]" />
          </button>
        </div>

        <div className="flex-1 overflow-y-auto p-5 space-y-6">
          {/* Code Block Syntax Theme */}
          <div>
            <label className="block font-mono text-[10px] uppercase tracking-[0.14em] text-[#6E6D68] mb-2.5">
              Snippet Code Surface
            </label>
            <div className="grid grid-cols-2 gap-2">
              {(['light', 'dark'] as const).map((mode) => (
                <button
                  key={mode}
                  type="button"
                  onClick={() => updatePreferences({ codeBlockTheme: mode })}
                  className={`px-3 py-2.5 border text-left transition-colors cursor-pointer ${
                    preferences.codeBlockTheme === mode
                      ? 'border-[#151515] bg-white text-[#151515]'
                      : 'border-[#E0DDD5] bg-[#F5F4F0] text-[#6E6D68] hover:border-[#151515]'
                  }`}
                >
                  <div className="text-xs font-semibold capitalize text-[#151515]">{mode}</div>
                  <div className="text-[11px] text-[#6E6D68] mt-0.5">
                    {mode === 'light' ? 'Paper surface' : 'Ink charcoal'}
                  </div>
                </button>
              ))}
            </div>
          </div>

          {/* Code Editor Theme */}
          <div>
            <label className="block font-mono text-[10px] uppercase tracking-[0.14em] text-[#6E6D68] mb-2.5">
              Code Editor Theme
            </label>
            <div className="space-y-2">
              {(
                [
                  { id: 'coastal-light', name: 'Studio Paper', desc: 'Crisp white with coral cursor' },
                  { id: 'clean-paper', name: 'Warm Stone', desc: 'Soft neutral editorial contrast' },
                  { id: 'one-dark', name: 'One Dark Studio', desc: 'High-contrast dark syntax' },
                ] as { id: EditorThemeId; name: string; desc: string }[]
              ).map((theme) => (
                <button
                  key={theme.id}
                  type="button"
                  onClick={() => updatePreferences({ editorTheme: theme.id })}
                  className={`w-full px-3.5 py-2.5 border text-left transition-colors cursor-pointer flex items-center justify-between ${
                    preferences.editorTheme === theme.id
                      ? 'border-[#151515] bg-white'
                      : 'border-[#E0DDD5] bg-[#F5F4F0] hover:bg-white'
                  }`}
                >
                  <div>
                    <div className="text-xs font-semibold text-[#151515]">{theme.name}</div>
                    <div className="text-[11px] text-[#6E6D68]">{theme.desc}</div>
                  </div>
                  {preferences.editorTheme === theme.id && (
                    <span className="w-2 h-2 bg-[#F04E3E]" />
                  )}
                </button>
              ))}
            </div>
          </div>

          {/* Preview Canvas Backdrop */}
          <div>
            <label className="block font-mono text-[10px] uppercase tracking-[0.14em] text-[#6E6D68] mb-2.5">
              Preview Canvas Backdrop
            </label>
            <div className="grid grid-cols-3 gap-2">
              {(
                [
                  { id: 'clean', label: 'White' },
                  { id: 'subtle', label: 'Paper' },
                  { id: 'grid', label: 'Dot Grid' },
                ] as const
              ).map((opt) => (
                <button
                  key={opt.id}
                  type="button"
                  onClick={() => updatePreferences({ previewBackdrop: opt.id })}
                  className={`px-3 py-2 border text-xs font-medium cursor-pointer transition-colors ${
                    preferences.previewBackdrop === opt.id
                      ? 'bg-[#151515] border-[#151515] text-white'
                      : 'bg-white border-[#E0DDD5] text-[#6E6D68] hover:text-[#151515]'
                  }`}
                >
                  {opt.label}
                </button>
              ))}
            </div>
          </div>

          {/* Typography & Indentation */}
          <div className="space-y-4 pt-4 border-t border-[#E0DDD5]">
            <div>
              <div className="flex items-center justify-between text-xs font-medium text-[#151515] mb-1.5">
                <span>Editor Font Size</span>
                <span className="font-mono text-[#F04E3E]">{preferences.editorFontSize}px</span>
              </div>
              <input
                type="range"
                min={11}
                max={18}
                step={1}
                value={preferences.editorFontSize}
                onChange={(e) => updatePreferences({ editorFontSize: Number(e.target.value) })}
                className="w-full accent-[#F04E3E]"
              />
            </div>

            <div className="flex items-center justify-between">
              <span className="text-xs font-medium text-[#151515]">Tab Indentation</span>
              <div className="flex border border-[#E0DDD5] bg-white">
                {[2, 4].map((size) => (
                  <button
                    key={size}
                    type="button"
                    onClick={() => updatePreferences({ tabSize: size })}
                    className={`px-3 py-1 text-xs font-mono cursor-pointer ${
                      preferences.tabSize === size
                        ? 'bg-[#151515] text-white font-semibold'
                        : 'text-[#6E6D68]'
                    }`}
                  >
                    {size} sp
                  </button>
                ))}
              </div>
            </div>

            <label className="flex items-center justify-between cursor-pointer">
              <span className="text-xs font-medium text-[#151515]">Word Wrap in Editor</span>
              <input
                type="checkbox"
                checked={preferences.wordWrap}
                onChange={(e) => updatePreferences({ wordWrap: e.target.checked })}
                className="w-4 h-4 accent-[#F04E3E]"
              />
            </label>

            <label className="flex items-center justify-between cursor-pointer">
              <span className="text-xs font-medium text-[#151515]">Auto-Run Live Preview</span>
              <input
                type="checkbox"
                checked={preferences.autoRunPreview}
                onChange={(e) => updatePreferences({ autoRunPreview: e.target.checked })}
                className="w-4 h-4 accent-[#F04E3E]"
              />
            </label>

            <label className="flex items-center justify-between cursor-pointer">
              <span className="text-xs font-medium text-[#151515]">Reduced UI Motion</span>
              <input
                type="checkbox"
                checked={preferences.reducedMotion}
                onChange={(e) => updatePreferences({ reducedMotion: e.target.checked })}
                className="w-4 h-4 accent-[#F04E3E]"
              />
            </label>
          </div>
        </div>

        <div className="p-4 border-t border-[#E0DDD5] bg-white">
          <button
            type="button"
            onClick={resetPreferences}
            className="w-full inline-flex items-center justify-center gap-2 px-4 py-2 border border-[#E0DDD5] bg-[#F5F4F0] text-xs font-mono uppercase tracking-wider text-[#151515] hover:border-[#151515] cursor-pointer"
          >
            <RotateCcw className="w-3.5 h-3.5" />
            Restore Defaults
          </button>
        </div>
      </aside>
    </div>
  );
};
