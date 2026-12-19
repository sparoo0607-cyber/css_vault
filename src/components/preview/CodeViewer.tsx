import React, { useMemo, useState } from 'react';
import Prism from 'prismjs';
import 'prismjs/components/prism-markup';
import 'prismjs/components/prism-css';
import 'prismjs/components/prism-javascript';
import { Check, Copy, Download, FileCode2 } from 'lucide-react';
import {
  buildCombinedCode,
  buildStandaloneHtml,
  copyToClipboard,
  downloadTextFile,
} from '../../utils/codeBuilder';
import { useVault } from '../../context/VaultContext';

interface CodeViewerProps {
  title: string;
  html: string;
  css: string;
  js?: string;
  onOpenInEditor?: () => void;
}

type CodeTab = 'html' | 'css' | 'js';

export const CodeViewer: React.FC<CodeViewerProps> = ({
  title,
  html,
  css,
  js = '',
  onOpenInEditor,
}) => {
  const { preferences, notify } = useVault();
  const hasJs = js.trim().length > 0;
  const [activeTab, setActiveTab] = useState<CodeTab>('html');
  const [copiedState, setCopiedState] = useState<string | null>(null);

  const currentTab = activeTab === 'js' && !hasJs ? 'html' : activeTab;

  const activeCode = useMemo(() => {
    if (currentTab === 'html') return html.trim();
    if (currentTab === 'css') return css.trim();
    return js.trim();
  }, [currentTab, html, css, js]);

  const highlighted = useMemo(() => {
    const lang =
      currentTab === 'html'
        ? Prism.languages.markup
        : currentTab === 'css'
        ? Prism.languages.css
        : Prism.languages.javascript;
    return Prism.highlight(activeCode, lang, currentTab === 'html' ? 'markup' : currentTab);
  }, [activeCode, currentTab]);

  const handleCopy = async (label: string, content: string) => {
    const ok = await copyToClipboard(content);
    if (ok) {
      setCopiedState(label);
      notify(`Copied ${label} to clipboard`);
      window.setTimeout(() => setCopiedState(null), 1600);
    }
  };

  const handleDownload = () => {
    const slug = title
      .toLowerCase()
      .replace(/[^a-z0-9]+/g, '-')
      .replace(/(^-|-$)/g, '');
    const fileContent = buildStandaloneHtml(title, html, css, js);
    downloadTextFile(`${slug || 'snippet'}.html`, fileContent);
    notify('Downloaded standalone HTML snippet');
  };

  const isDarkCode = preferences.codeBlockTheme === 'dark';

  return (
    <div
      className={`border border-[#E0DDD5] overflow-hidden ${
        isDarkCode ? 'bg-[#151515] code-theme-dark' : 'bg-white'
      }`}
    >
      {/* Top Toolbar */}
      <div
        className={`flex flex-wrap items-center justify-between gap-2 px-3.5 py-2.5 border-b ${
          isDarkCode ? 'border-[#2D2C29] bg-[#1C1B19]' : 'border-[#E0DDD5] bg-[#F5F4F0]'
        }`}
      >
        <div className="flex items-center gap-1">
          {(
            [
              { id: 'html', label: 'HTML', visible: true },
              { id: 'css', label: 'CSS', visible: true },
              { id: 'js', label: 'JS', visible: hasJs },
            ] as const
          )
            .filter((t) => t.visible)
            .map((tab) => (
              <button
                key={tab.id}
                type="button"
                onClick={() => setActiveTab(tab.id)}
                className={`px-3 py-1 text-xs font-mono uppercase tracking-wider transition-colors cursor-pointer ${
                  currentTab === tab.id
                    ? 'bg-[#151515] text-white'
                    : isDarkCode
                    ? 'text-[#A8A59C] hover:text-white'
                    : 'text-[#6E6D68] hover:text-[#151515]'
                }`}
              >
                {tab.label}
              </button>
            ))}
        </div>

        <div className="flex flex-wrap items-center gap-1.5">
          <button
            type="button"
            onClick={() => handleCopy('HTML', html)}
            className={`inline-flex items-center gap-1 px-2.5 py-1 text-xs font-mono border transition-colors cursor-pointer ${
              isDarkCode
                ? 'border-[#2D2C29] text-[#EAE8E1] hover:border-white'
                : 'border-[#E0DDD5] bg-white text-[#151515] hover:border-[#151515]'
            }`}
          >
            {copiedState === 'HTML' ? <Check className="w-3 h-3 text-[#F04E3E]" /> : <Copy className="w-3 h-3" />}
            HTML
          </button>

          <button
            type="button"
            onClick={() => handleCopy('CSS', css)}
            className={`inline-flex items-center gap-1 px-2.5 py-1 text-xs font-mono border transition-colors cursor-pointer ${
              isDarkCode
                ? 'border-[#2D2C29] text-[#EAE8E1] hover:border-white'
                : 'border-[#E0DDD5] bg-white text-[#151515] hover:border-[#151515]'
            }`}
          >
            {copiedState === 'CSS' ? <Check className="w-3 h-3 text-[#F04E3E]" /> : <Copy className="w-3 h-3" />}
            CSS
          </button>

          {hasJs && (
            <button
              type="button"
              onClick={() => handleCopy('JavaScript', js)}
              className={`inline-flex items-center gap-1 px-2.5 py-1 text-xs font-mono border transition-colors cursor-pointer ${
                isDarkCode
                  ? 'border-[#2D2C29] text-[#EAE8E1] hover:border-white'
                  : 'border-[#E0DDD5] bg-white text-[#151515] hover:border-[#151515]'
              }`}
            >
              {copiedState === 'JavaScript' ? (
                <Check className="w-3 h-3 text-[#F04E3E]" />
              ) : (
                <Copy className="w-3 h-3" />
              )}
              JS
            </button>
          )}

          <button
            type="button"
            onClick={() => handleCopy('All Code', buildCombinedCode(html, css, js))}
            className="inline-flex items-center gap-1 px-2.5 py-1 text-xs font-mono bg-[#F04E3E] text-white hover:bg-[#D93D2E] transition-colors cursor-pointer"
          >
            {copiedState === 'All Code' ? <Check className="w-3 h-3" /> : <Copy className="w-3 h-3" />}
            Copy All
          </button>

          <button
            type="button"
            onClick={handleDownload}
            className={`inline-flex items-center gap-1 px-2.5 py-1 text-xs font-mono border transition-colors cursor-pointer ${
              isDarkCode
                ? 'border-[#2D2C29] text-[#EAE8E1] hover:border-white'
                : 'border-[#E0DDD5] bg-white text-[#151515] hover:border-[#151515]'
            }`}
            title="Download standalone HTML file"
          >
            <Download className="w-3 h-3" />
            Save
          </button>

          {onOpenInEditor && (
            <button
              type="button"
              onClick={onOpenInEditor}
              className="inline-flex items-center gap-1 px-2.5 py-1 text-xs font-mono bg-[#151515] text-white hover:bg-[#2a2a2a] transition-colors cursor-pointer"
            >
              <FileCode2 className="w-3 h-3 text-[#F04E3E]" />
              Edit Live
            </button>
          )}
        </div>
      </div>

      {/* Highlighted Code Surface */}
      <div className="max-h-[380px] overflow-auto p-4">
        <pre className={`language-${currentTab === 'html' ? 'markup' : currentTab} !m-0 !p-0`}>
          <code
            className={`language-${currentTab === 'html' ? 'markup' : currentTab}`}
            dangerouslySetInnerHTML={{ __html: highlighted }}
          />
        </pre>
      </div>
    </div>
  );
};
