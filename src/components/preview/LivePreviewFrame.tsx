import React, { useMemo, useState } from 'react';
import { Monitor, Laptop, Tablet, Smartphone, RotateCw, Maximize2, X } from 'lucide-react';
import { ViewportSize } from '../../types/vault';
import { buildSrcDoc } from '../../utils/codeBuilder';
import { useVault } from '../../context/VaultContext';

interface LivePreviewFrameProps {
  title: string;
  html: string;
  css: string;
  js?: string;
  previewBg?: string;
  customVars?: Record<string, string>;
  fullBleed?: boolean;
  heightClass?: string;
  showViewportControls?: boolean;
  showFullscreenButton?: boolean;
  compact?: boolean;
  interactive?: boolean;
  scale?: number;
}

const VIEWPORT_WIDTHS: Record<ViewportSize, string> = {
  desktop: '100%',
  laptop: '1024px',
  tablet: '768px',
  mobile: '375px',
};

export const LivePreviewFrame: React.FC<LivePreviewFrameProps> = ({
  title,
  html,
  css,
  js = '',
  previewBg,
  customVars,
  fullBleed = false,
  heightClass = 'h-[360px]',
  showViewportControls = true,
  showFullscreenButton = true,
  compact = false,
  interactive = true,
  scale = 1,
}) => {
  const { preferences } = useVault();
  const [viewport, setViewport] = useState<ViewportSize>('desktop');
  const [reloadKey, setReloadKey] = useState(0);
  const [isFullscreen, setIsFullscreen] = useState(false);

  const effectiveBg =
    previewBg ?? (preferences.previewBackdrop === 'subtle' ? '#F5F4F0' : '#FFFFFF');

  const srcDoc = useMemo(
    () =>
      buildSrcDoc({
        html,
        css,
        js,
        previewBg: effectiveBg,
        customVars,
        compact,
        fullBleed,
      }),
    [html, css, js, effectiveBg, customVars, compact, fullBleed]
  );

  const backdropGrid =
    preferences.previewBackdrop === 'grid'
      ? 'bg-[radial-gradient(#d4d0c7_1px,transparent_1px)] [background-size:16px_16px]'
      : '';

  const renderFrame = (inModal = false) => (
    <div
      className={`relative w-full overflow-hidden flex items-center justify-center ${
        inModal ? 'h-full' : heightClass
      } ${backdropGrid}`}
      style={{ backgroundColor: effectiveBg }}
    >
      <div
        className="h-full transition-all duration-200 flex items-center justify-center mx-auto bg-transparent"
        style={{
          width: inModal || showViewportControls ? VIEWPORT_WIDTHS[viewport] : '100%',
          maxWidth: '100%',
          borderLeft: viewport !== 'desktop' ? '1px solid #E0DDD5' : undefined,
          borderRight: viewport !== 'desktop' ? '1px solid #E0DDD5' : undefined,
        }}
      >
        <iframe
          key={`${reloadKey}-${viewport}-${inModal ? 'modal' : 'inline'}`}
          title={title}
          srcDoc={srcDoc}
          sandbox="allow-scripts"
          loading="lazy"
          className={`w-full h-full border-0 block ${!interactive ? 'pointer-events-none' : ''}`}
          style={
            scale !== 1 && !inModal
              ? {
                  width: `${100 / scale}%`,
                  height: `${100 / scale}%`,
                  transform: `scale(${scale})`,
                  transformOrigin: 'top left',
                }
              : undefined
          }
        />
      </div>
    </div>
  );

  return (
    <>
      <div className="border border-[#E0DDD5] bg-white overflow-hidden">
        {(showViewportControls || showFullscreenButton) && (
          <div className="flex items-center justify-between px-3.5 py-2 border-b border-[#E0DDD5] bg-[#F5F4F0]">
            <div className="flex items-center gap-2">
              <span className="w-2 h-2 bg-[#F04E3E]" />
              <span className="font-mono text-[10px] uppercase tracking-[0.14em] text-[#6E6D68] truncate max-w-[180px]">
                {viewport !== 'desktop' ? `${viewport} (${VIEWPORT_WIDTHS[viewport]})` : 'Live Canvas'}
              </span>
            </div>

            <div className="flex items-center gap-1">
              {showViewportControls && (
                <div className="hidden sm:flex items-center bg-white border border-[#E0DDD5] p-0.5 mr-1">
                  {(
                    [
                      { id: 'desktop', icon: Monitor, label: 'Desktop' },
                      { id: 'laptop', icon: Laptop, label: 'Laptop' },
                      { id: 'tablet', icon: Tablet, label: 'Tablet' },
                      { id: 'mobile', icon: Smartphone, label: 'Mobile' },
                    ] as const
                  ).map(({ id, icon: Icon, label }) => (
                    <button
                      key={id}
                      type="button"
                      onClick={() => setViewport(id)}
                      title={label}
                      className={`p-1.5 transition-colors cursor-pointer ${
                        viewport === id
                          ? 'bg-[#151515] text-white'
                          : 'text-[#6E6D68] hover:text-[#151515]'
                      }`}
                    >
                      <Icon className="w-3.5 h-3.5" />
                    </button>
                  ))}
                </div>
              )}

              <button
                type="button"
                onClick={() => setReloadKey((k) => k + 1)}
                title="Refresh preview"
                className="p-1.5 text-[#6E6D68] hover:text-[#151515] hover:bg-white border border-transparent hover:border-[#E0DDD5] transition-colors cursor-pointer"
              >
                <RotateCw className="w-3.5 h-3.5" />
              </button>

              {showFullscreenButton && (
                <button
                  type="button"
                  onClick={() => setIsFullscreen(true)}
                  title="Fullscreen preview"
                  className="p-1.5 text-[#6E6D68] hover:text-[#151515] hover:bg-white border border-transparent hover:border-[#E0DDD5] transition-colors cursor-pointer"
                >
                  <Maximize2 className="w-3.5 h-3.5" />
                </button>
              )}
            </div>
          </div>
        )}

        {renderFrame(false)}
      </div>

      {isFullscreen && (
        <div className="fixed inset-0 z-50 bg-[#151515]/55 backdrop-blur-sm flex flex-col p-3 sm:p-6">
          <div className="bg-white border border-[#E0DDD5] shadow-2xl flex-1 flex flex-col overflow-hidden">
            <div className="flex items-center justify-between px-4 py-3 border-b border-[#E0DDD5] bg-[#F5F4F0]">
              <div className="flex items-center gap-3">
                <span className="font-display font-semibold text-sm text-[#151515]">{title}</span>
                <div className="flex items-center bg-white border border-[#E0DDD5] p-0.5">
                  {(
                    [
                      { id: 'desktop', icon: Monitor, label: 'Desktop' },
                      { id: 'laptop', icon: Laptop, label: 'Laptop' },
                      { id: 'tablet', icon: Tablet, label: 'Tablet' },
                      { id: 'mobile', icon: Smartphone, label: 'Mobile' },
                    ] as const
                  ).map(({ id, icon: Icon, label }) => (
                    <button
                      key={id}
                      type="button"
                      onClick={() => setViewport(id)}
                      title={label}
                      className={`p-1.5 cursor-pointer ${
                        viewport === id
                          ? 'bg-[#151515] text-white'
                          : 'text-[#6E6D68] hover:text-[#151515]'
                      }`}
                    >
                      <Icon className="w-3.5 h-3.5" />
                    </button>
                  ))}
                </div>
              </div>

              <div className="flex items-center gap-2">
                <button
                  type="button"
                  onClick={() => setReloadKey((k) => k + 1)}
                  className="inline-flex items-center gap-1.5 px-3 py-1.5 text-xs font-mono border border-[#E0DDD5] bg-white hover:border-[#151515] cursor-pointer"
                >
                  <RotateCw className="w-3.5 h-3.5" />
                  Reload
                </button>
                <button
                  type="button"
                  onClick={() => setIsFullscreen(false)}
                  className="p-1.5 border border-[#E0DDD5] bg-white hover:border-[#151515] text-[#151515] cursor-pointer"
                  aria-label="Close fullscreen preview"
                >
                  <X className="w-4 h-4" />
                </button>
              </div>
            </div>
            <div className="flex-1 min-h-0">{renderFrame(true)}</div>
          </div>
        </div>
      )}
    </>
  );
};
