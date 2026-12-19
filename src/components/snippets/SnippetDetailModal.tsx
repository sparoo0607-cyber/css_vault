import React, { useEffect, useMemo, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { Heart, X, Sliders, ArrowRight, RotateCcw } from 'lucide-react';
import { Snippet } from '../../types/vault';
import { useVault } from '../../context/VaultContext';
import { LivePreviewFrame } from '../preview/LivePreviewFrame';
import { CodeViewer } from '../preview/CodeViewer';

interface SnippetDetailModalProps {
  snippet: Snippet | null;
  allSnippets: Snippet[];
  onClose: () => void;
  onSelectSnippet: (snippet: Snippet) => void;
}

export const SnippetDetailModal: React.FC<SnippetDetailModalProps> = ({
  snippet,
  allSnippets,
  onClose,
  onSelectSnippet,
}) => {
  const navigate = useNavigate();
  const { isFavourite, toggleFavourite, loadInPlayground, notify } = useVault();
  const [customVars, setCustomVars] = useState<Record<string, string>>({});

  useEffect(() => {
    if (!snippet) return;
    const defaults: Record<string, string> = {};
    snippet.controls?.forEach((ctrl) => {
      defaults[ctrl.cssVar] = ctrl.defaultValue;
    });
    setCustomVars(defaults);
  }, [snippet]);

  useEffect(() => {
    if (!snippet) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [snippet, onClose]);

  const relatedSnippets = useMemo(() => {
    if (!snippet) return [];
    return allSnippets
      .filter((s) => s.id !== snippet.id && (s.category === snippet.category || s.section === snippet.section))
      .sort((a, b) => {
        const aSameCat = a.category === snippet.category ? 1 : 0;
        const bSameCat = b.category === snippet.category ? 1 : 0;
        return bSameCat - aSameCat || b.popularity - a.popularity;
      })
      .slice(0, 3);
  }, [snippet, allSnippets]);

  if (!snippet) return null;

  const fav = isFavourite(snippet.id);
  const isDesign = snippet.section === 'design';

  const handleOpenInEditor = () => {
    loadInPlayground({
      html: snippet.html,
      css: snippet.css,
      js: snippet.js ?? '',
      templateId: snippet.id,
    });
    onClose();
    notify(`Loaded "${snippet.name}" in Code Editor`);
    navigate('/editor');
  };

  const resetCustomVars = () => {
    const defaults: Record<string, string> = {};
    snippet.controls?.forEach((ctrl) => {
      defaults[ctrl.cssVar] = ctrl.defaultValue;
    });
    setCustomVars(defaults);
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-2 sm:p-5 bg-[#151515]/50 backdrop-blur-sm">
      <div className="relative w-full max-w-6xl max-h-[94vh] bg-[#F5F4F0] border border-[#E0DDD5] shadow-2xl flex flex-col overflow-hidden">
        {/* Top Modal Header */}
        <div className="flex flex-wrap items-center justify-between gap-3 px-5 py-3.5 border-b border-[#E0DDD5] bg-white">
          <div className="flex items-center gap-3 min-w-0 font-mono text-[11px] uppercase tracking-[0.14em]">
            <span className="text-[#F04E3E] font-bold shrink-0">
              {snippet.section === 'design' ? 'Design' : snippet.section}
            </span>
            <span className="text-[#8A8882]">/</span>
            <span className="text-[#6E6D68] truncate">{snippet.category}</span>
          </div>

          <div className="flex items-center gap-2">
            <button
              type="button"
              onClick={() => toggleFavourite(snippet.id)}
              className={`inline-flex items-center gap-1.5 px-3 py-1.5 font-mono text-xs border transition-colors cursor-pointer ${
                fav
                  ? 'bg-[#F04E3E] border-[#F04E3E] text-white'
                  : 'bg-white border-[#E0DDD5] text-[#151515] hover:border-[#151515]'
              }`}
            >
              <Heart className={`w-3.5 h-3.5 ${fav ? 'fill-white' : ''}`} />
              {fav ? 'Saved' : 'Save'}
            </button>

            <button
              type="button"
              onClick={onClose}
              aria-label="Close snippet detail"
              className="p-1.5 bg-white border border-[#E0DDD5] text-[#151515] hover:border-[#151515] cursor-pointer"
            >
              <X className="w-4 h-4" />
            </button>
          </div>
        </div>

        {/* Scrollable Content */}
        <div className="flex-1 overflow-y-auto p-5 sm:p-7 space-y-7">
          <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-4">
            <div className="max-w-3xl">
              <h2 className="font-display text-2xl sm:text-3xl font-semibold text-[#151515] tracking-tight">
                {snippet.name}
              </h2>
              <p className="mt-2 text-sm sm:text-base text-[#6E6D68] leading-relaxed">
                {snippet.description}
              </p>
            </div>

            <div className="flex flex-wrap gap-1.5">
              {snippet.tags.map((tag) => (
                <span
                  key={tag}
                  className="px-2.5 py-0.5 font-mono text-[11px] bg-white text-[#151515] border border-[#E0DDD5]"
                >
                  #{tag}
                </span>
              ))}
            </div>
          </div>

          {/* Live Preview + Customization Controls */}
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-5">
            <div className={snippet.controls && snippet.controls.length > 0 ? 'lg:col-span-8' : 'lg:col-span-12'}>
              <LivePreviewFrame
                title={snippet.name}
                html={snippet.html}
                css={snippet.css}
                js={snippet.js}
                previewBg={snippet.previewBg}
                customVars={customVars}
                fullBleed={isDesign}
                heightClass={isDesign ? 'h-[440px]' : 'h-[340px]'}
              />
            </div>

            {snippet.controls && snippet.controls.length > 0 && (
              <div className="lg:col-span-4 border border-[#E0DDD5] bg-white p-4 flex flex-col justify-between">
                <div>
                  <div className="flex items-center justify-between mb-4 pb-3 border-b border-[#E0DDD5]">
                    <div className="flex items-center gap-2">
                      <Sliders className="w-4 h-4 text-[#F04E3E]" />
                      <span className="font-mono text-xs uppercase tracking-wider font-semibold text-[#151515]">
                        Live Controls
                      </span>
                    </div>
                    <button
                      type="button"
                      onClick={resetCustomVars}
                      className="inline-flex items-center gap-1 font-mono text-[11px] text-[#6E6D68] hover:text-[#151515] cursor-pointer"
                    >
                      <RotateCcw className="w-3 h-3" />
                      Reset
                    </button>
                  </div>

                  <div className="space-y-4">
                    {snippet.controls.map((ctrl) => {
                      const rawValue = customVars[ctrl.cssVar] ?? ctrl.defaultValue;
                      return (
                        <div key={ctrl.id}>
                          <div className="flex items-center justify-between text-xs font-medium text-[#151515] mb-1.5">
                            <span>{ctrl.label}</span>
                            <span className="font-mono text-[11px] text-[#F04E3E]">{rawValue}</span>
                          </div>

                          {ctrl.type === 'color' && (
                            <div className="flex items-center gap-2">
                              <input
                                type="color"
                                value={rawValue}
                                onChange={(e) =>
                                  setCustomVars((prev) => ({
                                    ...prev,
                                    [ctrl.cssVar]: e.target.value,
                                  }))
                                }
                                className="w-9 h-8 border border-[#E0DDD5] bg-white cursor-pointer"
                              />
                              <input
                                type="text"
                                value={rawValue}
                                onChange={(e) =>
                                  setCustomVars((prev) => ({
                                    ...prev,
                                    [ctrl.cssVar]: e.target.value,
                                  }))
                                }
                                className="flex-1 px-2.5 py-1.5 text-xs font-mono border border-[#E0DDD5] bg-white"
                              />
                            </div>
                          )}

                          {ctrl.type === 'range' && (
                            <input
                              type="range"
                              min={ctrl.min ?? 0}
                              max={ctrl.max ?? 100}
                              step={ctrl.step ?? 1}
                              value={parseFloat(rawValue) || 0}
                              onChange={(e) =>
                                setCustomVars((prev) => ({
                                  ...prev,
                                  [ctrl.cssVar]: `${e.target.value}${ctrl.unit ?? ''}`,
                                }))
                              }
                              className="w-full accent-[#F04E3E]"
                            />
                          )}

                          {ctrl.type === 'select' && ctrl.options && (
                            <select
                              value={rawValue}
                              onChange={(e) =>
                                setCustomVars((prev) => ({
                                  ...prev,
                                  [ctrl.cssVar]: e.target.value,
                                }))
                              }
                              className="w-full px-2.5 py-1.5 text-xs border border-[#E0DDD5] bg-white text-[#151515]"
                            >
                              {ctrl.options.map((opt) => (
                                <option key={opt.value} value={opt.value}>
                                  {opt.label}
                                </option>
                              ))}
                            </select>
                          )}
                        </div>
                      );
                    })}
                  </div>
                </div>

                <div className="mt-5 pt-3 border-t border-[#E0DDD5] font-mono text-[10px] uppercase tracking-wider text-[#6E6D68]">
                  Live CSS variable injection
                </div>
              </div>
            )}
          </div>

          {/* CSS Properties Chips */}
          {snippet.cssProperties.length > 0 && (
            <div className="flex flex-wrap items-center gap-2">
              <span className="font-mono text-[10px] uppercase tracking-[0.14em] text-[#6E6D68] mr-1">
                CSS Properties:
              </span>
              {snippet.cssProperties.map((prop) => (
                <code
                  key={prop}
                  className="px-2.5 py-1 text-xs font-mono bg-white text-[#151515] border border-[#E0DDD5]"
                >
                  {prop}
                </code>
              ))}
            </div>
          )}

          {/* Complete Source Code Tabs */}
          <CodeViewer
            title={snippet.name}
            html={snippet.html}
            css={snippet.css}
            js={snippet.js}
            onOpenInEditor={handleOpenInEditor}
          />

          {/* Related Snippets */}
          {relatedSnippets.length > 0 && (
            <div className="pt-4 border-t border-[#E0DDD5]">
              <h3 className="font-mono text-[11px] uppercase tracking-[0.14em] text-[#6E6D68] mb-3">
                Related Snippets
              </h3>
              <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
                {relatedSnippets.map((rel) => (
                  <button
                    key={rel.id}
                    type="button"
                    onClick={() => onSelectSnippet(rel)}
                    className="text-left p-4 border border-[#E0DDD5] bg-white hover:border-[#151515] transition-colors cursor-pointer group"
                  >
                    <div className="flex items-center justify-between gap-2">
                      <span className="font-mono text-[10px] text-[#F04E3E] uppercase tracking-wider">
                        {rel.category}
                      </span>
                      <ArrowRight className="w-3.5 h-3.5 text-[#6E6D68] group-hover:text-[#F04E3E]" />
                    </div>
                    <div className="font-display font-semibold text-sm text-[#151515] mt-1.5">
                      {rel.name}
                    </div>
                    <div className="text-xs text-[#6E6D68] line-clamp-1 mt-0.5">
                      {rel.description}
                    </div>
                  </button>
                ))}
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};
