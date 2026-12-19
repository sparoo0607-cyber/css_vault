import React, { useCallback, useEffect, useMemo, useRef, useState } from 'react';
import CodeMirror from '@uiw/react-codemirror';
import { html as htmlLang } from '@codemirror/lang-html';
import { css as cssLang } from '@codemirror/lang-css';
import { javascript as jsLang } from '@codemirror/lang-javascript';
import { oneDark } from '@codemirror/theme-one-dark';
import { EditorView } from '@codemirror/view';
import type { Extension } from '@codemirror/state';
import {
  Play,
  RotateCw,
  RotateCcw,
  Copy,
  Check,
  Download,
  FileArchive,
  Upload,
  Wand2,
  Maximize2,
  Minimize2,
  Columns2,
  Monitor,
  Laptop,
  Tablet,
  Smartphone,
  Keyboard,
  Palette,
} from 'lucide-react';
import { useVault } from '../context/VaultContext';
import { STARTER_TEMPLATES } from '../data';
import { EditorThemeId, ViewportSize } from '../types/vault';
import {
  buildCombinedCode,
  buildSrcDoc,
  buildStandaloneHtml,
  copyToClipboard,
  downloadProjectZip,
  downloadTextFile,
  formatCssCode,
  formatHtmlCode,
  formatJsCode,
} from '../utils/codeBuilder';

type EditorTab = 'html' | 'css' | 'js';
type PanelMode = 'split' | 'editor' | 'preview';

const VIEWPORT_WIDTHS: Record<ViewportSize, string> = {
  desktop: '100%',
  laptop: '1024px',
  tablet: '768px',
  mobile: '375px',
};

const STUDIO_PAPER_THEME = EditorView.theme({
  '&': {
    backgroundColor: '#FFFFFF',
    color: '#151515',
  },
  '.cm-gutters': {
    backgroundColor: '#F5F4F0',
    color: '#8A8882',
    borderRight: '1px solid #E0DDD5',
  },
  '.cm-activeLineGutter': {
    backgroundColor: '#ECEAE4',
    color: '#151515',
  },
  '.cm-activeLine': {
    backgroundColor: '#FAF9F6',
  },
  '&.cm-focused .cm-selectionBackground, ::selection': {
    backgroundColor: '#FADAD6',
  },
  '.cm-cursor': {
    borderLeftColor: '#F04E3E',
  },
});

const WARM_STONE_THEME = EditorView.theme({
  '&': {
    backgroundColor: '#FAF9F6',
    color: '#151515',
  },
  '.cm-gutters': {
    backgroundColor: '#ECEAE4',
    color: '#6E6D68',
    borderRight: '1px solid #E0DDD5',
  },
  '.cm-activeLine': {
    backgroundColor: '#F5F4F0',
  },
});

export const CodeEditorPage: React.FC = () => {
  const { playground, setPlayground, preferences, updatePreferences, notify } = useVault();
  const [activeTab, setActiveTab] = useState<EditorTab>('html');
  const [panelMode, setPanelMode] = useState<PanelMode>('split');
  const [viewport, setViewport] = useState<ViewportSize>('desktop');
  const [projectName, setProjectName] = useState('studio-sandbox');
  const [copied, setCopied] = useState(false);
  const [showShortcuts, setShowShortcuts] = useState(false);
  const [previewKey, setPreviewKey] = useState(0);

  const [renderedCode, setRenderedCode] = useState({
    html: playground.html,
    css: playground.css,
    js: playground.js,
  });

  const fileInputRef = useRef<HTMLInputElement>(null);

  useEffect(() => {
    if (!preferences.autoRunPreview) return;
    const timer = window.setTimeout(() => {
      setRenderedCode({
        html: playground.html,
        css: playground.css,
        js: playground.js,
      });
    }, 180);
    return () => window.clearTimeout(timer);
  }, [playground.html, playground.css, playground.js, preferences.autoRunPreview]);

  const handleRunPreview = useCallback(() => {
    setRenderedCode({
      html: playground.html,
      css: playground.css,
      js: playground.js,
    });
    setPreviewKey((k) => k + 1);
  }, [playground.html, playground.css, playground.js]);

  const handleFormat = useCallback(() => {
    setPlayground((prev) => ({
      ...prev,
      html: formatHtmlCode(prev.html),
      css: formatCssCode(prev.css),
      js: formatJsCode(prev.js),
      updatedAt: new Date().toISOString(),
    }));
    notify('Formatted HTML, CSS, and JavaScript');
  }, [setPlayground, notify]);

  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      const mod = e.metaKey || e.ctrlKey;
      if (!mod) return;

      if (e.key.toLowerCase() === 's') {
        e.preventDefault();
        handleRunPreview();
        notify('Workspace saved locally & preview updated');
      } else if (e.shiftKey && e.key.toLowerCase() === 'f') {
        e.preventDefault();
        handleFormat();
      } else if (e.key === '1') {
        e.preventDefault();
        setActiveTab('html');
      } else if (e.key === '2') {
        e.preventDefault();
        setActiveTab('css');
      } else if (e.key === '3') {
        e.preventDefault();
        setActiveTab('js');
      }
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [handleFormat, handleRunPreview, notify]);

  const handleTemplateSelect = (templateId: string) => {
    const tpl = STARTER_TEMPLATES.find((t) => t.id === templateId);
    if (!tpl) return;
    setPlayground({
      html: tpl.html,
      css: tpl.css,
      js: tpl.js,
      activeTemplateId: tpl.id,
      updatedAt: new Date().toISOString(),
    });
    setProjectName(tpl.id);
    setRenderedCode({ html: tpl.html, css: tpl.css, js: tpl.js });
    notify(`Loaded starter template: ${tpl.name}`);
  };

  const handleReset = () => {
    const def = STARTER_TEMPLATES[0];
    setPlayground({
      html: def.html,
      css: def.css,
      js: def.js,
      activeTemplateId: def.id,
      updatedAt: new Date().toISOString(),
    });
    setRenderedCode({ html: def.html, css: def.css, js: def.js });
    notify('Editor reset to starter template', 'info');
  };

  const handleCopyAll = async () => {
    const ok = await copyToClipboard(
      buildCombinedCode(playground.html, playground.css, playground.js)
    );
    if (ok) {
      setCopied(true);
      notify('Copied complete HTML + CSS + JS code');
      window.setTimeout(() => setCopied(false), 1600);
    }
  };

  const handleExportHtml = () => {
    const content = buildStandaloneHtml(
      projectName || 'CSS Vault Project',
      playground.html,
      playground.css,
      playground.js
    );
    downloadTextFile(`${projectName || 'css-vault-project'}.html`, content);
    notify('Exported standalone HTML file');
  };

  const handleDownloadZip = async () => {
    await downloadProjectZip(
      projectName || 'css-vault-project',
      playground.html,
      playground.css,
      playground.js
    );
    notify('Downloaded project ZIP archive');
  };

  const handleImportFiles = async (e: React.ChangeEvent<HTMLInputElement>) => {
    const files = e.target.files;
    if (!files || files.length === 0) return;

    let nextHtml = playground.html;
    let nextCss = playground.css;
    let nextJs = playground.js;
    let importedCount = 0;

    for (const file of Array.from(files)) {
      const text = await file.text();
      const lower = file.name.toLowerCase();
      if (lower.endsWith('.html') || lower.endsWith('.htm')) {
        const bodyMatch = text.match(/<body[^>]*>([\s\S]*?)<\/body>/i);
        nextHtml = bodyMatch ? bodyMatch[1].trim() : text;
        importedCount += 1;
      } else if (lower.endsWith('.css')) {
        nextCss = text;
        importedCount += 1;
      } else if (lower.endsWith('.js')) {
        nextJs = text;
        importedCount += 1;
      }
    }

    if (importedCount > 0) {
      setPlayground({
        html: nextHtml,
        css: nextCss,
        js: nextJs,
        updatedAt: new Date().toISOString(),
      });
      notify(`Imported ${importedCount} file${importedCount === 1 ? '' : 's'} into editor`);
    }
    e.target.value = '';
  };

  const editorExtensions = useMemo(() => {
    const langExt =
      activeTab === 'html' ? htmlLang() : activeTab === 'css' ? cssLang() : jsLang();
    const list: Extension[] = [langExt];
    if (preferences.wordWrap) {
      list.push(EditorView.lineWrapping);
    }
    return list;
  }, [activeTab, preferences.wordWrap]);

  const editorTheme = useMemo(() => {
    if (preferences.editorTheme === 'one-dark') return oneDark;
    if (preferences.editorTheme === 'clean-paper') return WARM_STONE_THEME;
    return STUDIO_PAPER_THEME;
  }, [preferences.editorTheme]);

  const srcDoc = useMemo(
    () =>
      buildSrcDoc({
        html: renderedCode.html,
        css: renderedCode.css,
        js: renderedCode.js,
        previewBg: '#FFFFFF',
      }),
    [renderedCode]
  );

  const activeValue =
    activeTab === 'html'
      ? playground.html
      : activeTab === 'css'
      ? playground.css
      : playground.js;

  const handleCodeChange = (val: string) => {
    setPlayground((prev) => ({
      ...prev,
      [activeTab]: val,
      updatedAt: new Date().toISOString(),
    }));
  };

  return (
    <div className="max-w-[1600px] mx-auto px-4 sm:px-6 lg:px-8 py-6 space-y-4">
      {/* Top Playground Control Bar */}
      <div className="border border-[#E0DDD5] bg-white p-3.5 sm:p-4 flex flex-wrap items-center justify-between gap-3">
        <div className="flex flex-wrap items-center gap-3">
          <span className="font-mono text-[10px] uppercase tracking-[0.16em] text-[#F04E3E] font-bold">
            01
          </span>

          <span className="font-mono text-xs font-semibold text-[#151515] px-1">
            {projectName}
          </span>

          <select
            value={playground.activeTemplateId || ''}
            onChange={(e) => handleTemplateSelect(e.target.value)}
            aria-label="Starter template"
            className="px-3 py-1.5 border border-[#E0DDD5] bg-white text-xs font-mono text-[#151515] cursor-pointer focus:outline-none focus:border-[#151515]"
          >
            <option value="" disabled>
              Load Starter Template...
            </option>
            {STARTER_TEMPLATES.map((tpl) => (
              <option key={tpl.id} value={tpl.id}>
                Template: {tpl.name}
              </option>
            ))}
          </select>

          <div className="inline-flex items-center gap-1.5 px-2.5 py-1.5 border border-[#E0DDD5] bg-white font-mono text-xs">
            <Palette className="w-3.5 h-3.5 text-[#F04E3E]" />
            <select
              value={preferences.editorTheme}
              onChange={(e) =>
                updatePreferences({ editorTheme: e.target.value as EditorThemeId })
              }
              aria-label="Editor theme"
              className="bg-transparent text-[#151515] focus:outline-none cursor-pointer"
            >
              <option value="coastal-light">Studio Paper</option>
              <option value="clean-paper">Warm Stone</option>
              <option value="one-dark">One Dark</option>
            </select>
          </div>
        </div>

        {/* Action Buttons */}
        <div className="flex flex-wrap items-center gap-1.5">
          <input
            ref={fileInputRef}
            type="file"
            accept=".html,.htm,.css,.js"
            multiple
            onChange={handleImportFiles}
            className="hidden"
          />
          <button
            type="button"
            onClick={() => fileInputRef.current?.click()}
            className="inline-flex items-center gap-1.5 px-3 py-1.5 border border-[#E0DDD5] bg-white hover:border-[#151515] font-mono text-xs text-[#151515] cursor-pointer"
            title="Import .html, .css, or .js files"
          >
            <Upload className="w-3.5 h-3.5" />
            Import
          </button>

          <button
            type="button"
            onClick={handleFormat}
            className="inline-flex items-center gap-1.5 px-3 py-1.5 border border-[#E0DDD5] bg-white hover:border-[#151515] font-mono text-xs text-[#151515] cursor-pointer"
            title="Format code (Ctrl+Shift+F)"
          >
            <Wand2 className="w-3.5 h-3.5" />
            Format
          </button>

          <button
            type="button"
            onClick={handleCopyAll}
            className="inline-flex items-center gap-1.5 px-3 py-1.5 border border-[#E0DDD5] bg-white hover:border-[#151515] font-mono text-xs text-[#151515] cursor-pointer"
          >
            {copied ? <Check className="w-3.5 h-3.5 text-[#F04E3E]" /> : <Copy className="w-3.5 h-3.5" />}
            Copy All
          </button>

          <button
            type="button"
            onClick={handleExportHtml}
            className="inline-flex items-center gap-1.5 px-3 py-1.5 border border-[#E0DDD5] bg-white hover:border-[#151515] font-mono text-xs text-[#151515] cursor-pointer"
          >
            <Download className="w-3.5 h-3.5" />
            Export HTML
          </button>

          <button
            type="button"
            onClick={handleDownloadZip}
            className="inline-flex items-center gap-1.5 px-3 py-1.5 bg-[#F04E3E] hover:bg-[#D93D2E] font-mono text-xs text-white cursor-pointer"
          >
            <FileArchive className="w-3.5 h-3.5" />
            Download ZIP
          </button>

          <button
            type="button"
            onClick={handleReset}
            className="p-1.5 border border-[#E0DDD5] bg-white hover:border-[#F04E3E] text-[#6E6D68] hover:text-[#F04E3E] cursor-pointer"
            title="Reset editor"
            aria-label="Reset editor"
          >
            <RotateCcw className="w-3.5 h-3.5" />
          </button>

          <button
            type="button"
            onClick={() => setShowShortcuts((s) => !s)}
            className={`p-1.5 border cursor-pointer ${
              showShortcuts
                ? 'bg-[#151515] border-[#151515] text-white'
                : 'bg-white border-[#E0DDD5] text-[#6E6D68]'
            }`}
            title="Keyboard shortcuts"
            aria-label="Keyboard shortcuts"
          >
            <Keyboard className="w-3.5 h-3.5" />
          </button>
        </div>
      </div>

      {showShortcuts && (
        <div className="border border-[#151515] bg-white px-4 py-2.5 flex flex-wrap items-center gap-5 font-mono text-xs text-[#151515]">
          <span><strong className="text-[#F04E3E]">Ctrl/Cmd + S</strong> Save &amp; Run</span>
          <span><strong className="text-[#F04E3E]">Ctrl/Cmd + Shift + F</strong> Format Code</span>
          <span><strong className="text-[#F04E3E]">Ctrl/Cmd + 1 / 2 / 3</strong> Switch HTML / CSS / JS</span>
          <span><strong className="text-[#F04E3E]">Ctrl/Cmd + K</strong> Global Search</span>
        </div>
      )}

      {/* Main Split Workspace */}
      <div
        className={`grid gap-4 ${
          panelMode === 'split' ? 'grid-cols-1 lg:grid-cols-12' : 'grid-cols-1'
        }`}
      >
        {/* Editor Pane */}
        {panelMode !== 'preview' && (
          <section
            className={`${
              panelMode === 'split' ? 'lg:col-span-6' : ''
            } border border-[#E0DDD5] bg-white overflow-hidden flex flex-col min-h-[540px]`}
          >
            <div className="flex items-center justify-between px-3.5 py-2 border-b border-[#E0DDD5] bg-[#F5F4F0]">
              <div className="flex items-center gap-1">
                {(
                  [
                    { id: 'html', label: 'HTML' },
                    { id: 'css', label: 'CSS' },
                    { id: 'js', label: 'JS' },
                  ] as const
                ).map((t) => (
                  <button
                    key={t.id}
                    type="button"
                    onClick={() => setActiveTab(t.id)}
                    className={`px-3 py-1 font-mono text-xs uppercase tracking-wider transition-colors cursor-pointer ${
                      activeTab === t.id
                        ? 'bg-[#151515] text-white'
                        : 'text-[#6E6D68] hover:text-[#151515]'
                    }`}
                  >
                    {t.label}
                  </button>
                ))}
              </div>

              <div className="flex items-center gap-1.5">
                <button
                  type="button"
                  onClick={handleRunPreview}
                  className="inline-flex items-center gap-1 px-2.5 py-1 bg-[#151515] text-white font-mono text-xs hover:bg-[#F04E3E] transition-colors cursor-pointer"
                >
                  <Play className="w-3 h-3" />
                  Run
                </button>
                <button
                  type="button"
                  onClick={() => setPanelMode(panelMode === 'editor' ? 'split' : 'editor')}
                  title={panelMode === 'editor' ? 'Restore split view' : 'Expand editor'}
                  className="p-1.5 border border-[#E0DDD5] bg-white text-[#151515] hover:border-[#151515] cursor-pointer"
                >
                  {panelMode === 'editor' ? (
                    <Columns2 className="w-3.5 h-3.5" />
                  ) : (
                    <Maximize2 className="w-3.5 h-3.5" />
                  )}
                </button>
              </div>
            </div>

            <div className="flex-1 overflow-auto">
              <CodeMirror
                value={activeValue}
                height="500px"
                theme={editorTheme}
                extensions={editorExtensions}
                onChange={handleCodeChange}
                basicSetup={{
                  lineNumbers: true,
                  highlightActiveLine: true,
                  foldGutter: true,
                  tabSize: preferences.tabSize,
                  autocompletion: true,
                }}
                style={{ fontSize: `${preferences.editorFontSize}px` }}
              />
            </div>
          </section>
        )}

        {/* Live Isolated Preview Pane */}
        {panelMode !== 'editor' && (
          <section
            className={`${
              panelMode === 'split' ? 'lg:col-span-6' : ''
            } border border-[#E0DDD5] bg-white overflow-hidden flex flex-col min-h-[540px]`}
          >
            <div className="flex items-center justify-between px-3.5 py-2 border-b border-[#E0DDD5] bg-[#F5F4F0]">
              <div className="flex items-center gap-2">
                <span className="w-2 h-2 bg-[#F04E3E]" />
                <span className="font-mono text-[10px] uppercase tracking-[0.14em] text-[#6E6D68]">
                  Live Canvas ({viewport})
                </span>
              </div>

              <div className="flex items-center gap-1.5">
                <div className="hidden sm:flex items-center bg-white border border-[#E0DDD5] p-0.5">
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

                <button
                  type="button"
                  onClick={() => setPreviewKey((k) => k + 1)}
                  title="Refresh preview"
                  className="p-1.5 border border-[#E0DDD5] bg-white text-[#6E6D68] hover:text-[#151515] cursor-pointer"
                >
                  <RotateCw className="w-3.5 h-3.5" />
                </button>

                <button
                  type="button"
                  onClick={() => setPanelMode(panelMode === 'preview' ? 'split' : 'preview')}
                  title={panelMode === 'preview' ? 'Restore split view' : 'Expand preview'}
                  className="p-1.5 border border-[#E0DDD5] bg-white text-[#151515] hover:border-[#151515] cursor-pointer"
                >
                  {panelMode === 'preview' ? (
                    <Minimize2 className="w-3.5 h-3.5" />
                  ) : (
                    <Maximize2 className="w-3.5 h-3.5" />
                  )}
                </button>
              </div>
            </div>

            <div className="flex-1 bg-[#F5F4F0] flex items-center justify-center overflow-auto">
              <div
                className="h-full min-h-[490px] bg-white transition-all duration-200 mx-auto"
                style={{
                  width: VIEWPORT_WIDTHS[viewport],
                  maxWidth: '100%',
                  borderLeft: viewport !== 'desktop' ? '1px solid #E0DDD5' : undefined,
                  borderRight: viewport !== 'desktop' ? '1px solid #E0DDD5' : undefined,
                }}
              >
                <iframe
                  key={`${previewKey}-${viewport}`}
                  title="CSS Vault Live Playground Preview"
                  srcDoc={srcDoc}
                  sandbox="allow-scripts"
                  className="w-full h-full min-h-[490px] border-0 block"
                />
              </div>
            </div>
          </section>
        )}
      </div>
    </div>
  );
};
