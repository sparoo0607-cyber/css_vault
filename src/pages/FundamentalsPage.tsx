import React, { useEffect, useMemo, useState } from 'react';
import { useNavigate, useSearchParams } from 'react-router-dom';
import { Search, FileCode2, Sliders } from 'lucide-react';
import { FUNDAMENTAL_TOPICS } from '../data';
import { LivePreviewFrame } from '../components/preview/LivePreviewFrame';
import { CodeViewer } from '../components/preview/CodeViewer';
import { useVault } from '../context/VaultContext';

export const FundamentalsPage: React.FC = () => {
  const navigate = useNavigate();
  const [params, setParams] = useSearchParams();
  const { loadInPlayground, notify } = useVault();

  const initialId = params.get('topic') || FUNDAMENTAL_TOPICS[0].id;
  const [selectedId, setSelectedId] = useState(initialId);
  const [filterText, setFilterText] = useState('');
  const [liveProps, setLiveProps] = useState<Record<string, string>>({});

  useEffect(() => {
    const qTopic = params.get('topic');
    if (qTopic && FUNDAMENTAL_TOPICS.some((t) => t.id === qTopic)) {
      setSelectedId(qTopic);
    }
  }, [params]);

  const activeTopic = useMemo(
    () => FUNDAMENTAL_TOPICS.find((t) => t.id === selectedId) ?? FUNDAMENTAL_TOPICS[0],
    [selectedId]
  );

  useEffect(() => {
    const defaults: Record<string, string> = {};
    activeTopic.interactiveControls?.forEach((c) => {
      defaults[c.name] = c.defaultValue;
    });
    setLiveProps(defaults);
  }, [activeTopic]);

  const filteredTopics = useMemo(() => {
    const q = filterText.trim().toLowerCase();
    if (!q) return FUNDAMENTAL_TOPICS;
    return FUNDAMENTAL_TOPICS.filter(
      (t) =>
        t.title.toLowerCase().includes(q) ||
        t.summary.toLowerCase().includes(q) ||
        t.group.toLowerCase().includes(q)
    );
  }, [filterText]);

  const effectiveCss = useMemo(() => {
    if (!activeTopic.interactiveControls || activeTopic.interactiveControls.length === 0) {
      return activeTopic.demoCss;
    }
    const injected = Object.entries(liveProps)
      .map(([prop, val]) => `${prop}: ${val};`)
      .join(' ');
    const targetSelector = activeTopic.id === 'flexbox' ? '.fx-box' : '.gd-box';
    return `${activeTopic.demoCss}\n${targetSelector} { ${injected} }`;
  }, [activeTopic, liveProps]);

  const handleSelectTopic = (id: string) => {
    setSelectedId(id);
    setParams({ topic: id });
  };

  const handleOpenInEditor = () => {
    loadInPlayground({
      html: activeTopic.demoHtml,
      css: effectiveCss,
      js: activeTopic.demoJs ?? '',
      templateId: activeTopic.id,
    });
    notify(`Loaded "${activeTopic.title}" into Code Editor`);
    navigate('/editor');
  };

  return (
    <div className="max-w-7xl mx-auto px-5 sm:px-8 lg:px-10 py-10 sm:py-12">
      {/* Editorial Header */}
      <div className="pb-6 mb-8 border-b border-[#E0DDD5] flex flex-col sm:flex-row sm:items-end justify-between gap-4">
        <div>
          <span className="block font-mono text-[10px] uppercase tracking-[0.16em] text-[#F04E3E] font-bold mb-1.5">
            05
          </span>
          <h1 className="font-display text-3xl sm:text-4xl font-semibold text-[#151515] tracking-tight">
            CSS Fundamentals
          </h1>
        </div>
        <div className="font-mono text-xs text-[#6E6D68]">
          {FUNDAMENTAL_TOPICS.length} topics
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-7 items-start">
        {/* Topic Sidebar */}
        <aside className="lg:col-span-4 border border-[#E0DDD5] bg-white p-4 lg:sticky lg:top-20">
          <div className="relative mb-3 border-b border-[#E0DDD5]">
            <Search className="w-3.5 h-3.5 text-[#6E6D68] absolute left-1 top-1/2 -translate-y-1/2" />
            <input
              type="search"
              value={filterText}
              onChange={(e) => setFilterText(e.target.value)}
              placeholder="Filter 25 topics..."
              className="w-full pl-7 pr-2 py-2 bg-transparent text-xs text-[#151515] placeholder:text-[#8A8882] focus:outline-none"
            />
          </div>

          <div className="max-h-[460px] overflow-y-auto divide-y divide-[#E0DDD5]/60 pr-1">
            {filteredTopics.map((topic, i) => {
              const active = topic.id === activeTopic.id;
              return (
                <button
                  key={topic.id}
                  type="button"
                  onClick={() => handleSelectTopic(topic.id)}
                  className={`w-full text-left px-2.5 py-2.5 transition-colors flex items-center justify-between gap-2 cursor-pointer ${
                    active
                      ? 'bg-[#151515] text-white font-semibold'
                      : 'text-[#6E6D68] hover:bg-[#F5F4F0] hover:text-[#151515]'
                  }`}
                >
                  <div className="flex items-center gap-2.5 min-w-0">
                    <span className={`font-mono text-[10px] ${active ? 'text-[#F04E3E]' : 'opacity-70'}`}>
                      {String(i + 1).padStart(2, '0')}
                    </span>
                    <span className="text-xs sm:text-sm truncate">{topic.title}</span>
                  </div>
                  <span className="font-mono text-[10px] uppercase tracking-wider opacity-70 shrink-0">
                    {topic.group.split(' ')[0]}
                  </span>
                </button>
              );
            })}
          </div>
        </aside>

        {/* Active Topic Detail Panel */}
        <article className="lg:col-span-8 space-y-6">
          <div className="border border-[#E0DDD5] bg-white p-6 sm:p-8 space-y-5">
            <div className="flex flex-wrap items-center justify-between gap-3">
              <span className="font-mono text-[10px] uppercase tracking-[0.16em] text-[#F04E3E] font-bold">
                {activeTopic.group}
              </span>
              <button
                type="button"
                onClick={handleOpenInEditor}
                className="inline-flex items-center gap-1.5 px-3.5 py-1.5 bg-[#151515] text-white font-mono text-xs hover:bg-[#F04E3E] transition-colors cursor-pointer"
              >
                <FileCode2 className="w-3.5 h-3.5" />
                Practice in Editor
              </button>
            </div>

            <div>
              <h2 className="font-display text-2xl sm:text-3xl font-semibold text-[#151515] tracking-tight">
                {activeTopic.title}
              </h2>
              <p className="mt-2 text-sm sm:text-base text-[#6E6D68] leading-relaxed">
                {activeTopic.summary}
              </p>
            </div>

            <div className="space-y-3 text-sm text-[#151515]/85 leading-relaxed">
              {activeTopic.explanation.map((para, index) => (
                <p key={index}>{para}</p>
              ))}
            </div>

            {/* Syntax Pattern */}
            <div className="border border-[#E0DDD5] bg-[#F5F4F0] p-4">
              <div className="font-mono text-[10px] uppercase tracking-[0.14em] text-[#6E6D68] mb-2">
                Syntax Pattern
              </div>
              <pre className="font-mono text-xs sm:text-sm text-[#151515] overflow-x-auto m-0">
                <code>{activeTopic.syntaxExample}</code>
              </pre>
            </div>

            {/* Key Properties Table */}
            <div className="border border-[#E0DDD5] overflow-hidden">
              <table className="w-full text-left border-collapse text-xs sm:text-sm">
                <thead className="bg-[#F5F4F0] border-b border-[#E0DDD5]">
                  <tr>
                    <th className="py-2.5 px-4 font-mono text-[11px] uppercase tracking-wider text-[#151515]">
                      Property / Concept
                    </th>
                    <th className="py-2.5 px-4 font-mono text-[11px] uppercase tracking-wider text-[#151515]">
                      Behavior
                    </th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-[#E0DDD5]">
                  {activeTopic.keyRules.map((rule) => (
                    <tr key={rule.property}>
                      <td className="py-2.5 px-4 font-mono text-xs text-[#F04E3E] font-semibold whitespace-nowrap">
                        {rule.property}
                      </td>
                      <td className="py-2.5 px-4 text-[#6E6D68]">{rule.description}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>

          {/* Interactive Property Controls */}
          {activeTopic.interactiveControls && activeTopic.interactiveControls.length > 0 && (
            <div className="border border-[#151515] bg-white p-5">
              <div className="flex items-center gap-2 mb-3">
                <Sliders className="w-4 h-4 text-[#F04E3E]" />
                <h3 className="font-mono text-xs uppercase tracking-wider font-semibold text-[#151515]">
                  Interactive Property Playground
                </h3>
              </div>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                {activeTopic.interactiveControls.map((ctrl) => (
                  <div key={ctrl.name}>
                    <label className="block text-xs font-mono font-semibold text-[#151515] mb-1.5">
                      {ctrl.label}
                    </label>
                    <div className="flex flex-wrap gap-1.5">
                      {ctrl.options.map((opt) => (
                        <button
                          key={opt}
                          type="button"
                          onClick={() =>
                            setLiveProps((prev) => ({ ...prev, [ctrl.name]: opt }))
                          }
                          className={`px-2.5 py-1 text-xs font-mono border cursor-pointer transition-colors ${
                            liveProps[ctrl.name] === opt
                              ? 'bg-[#151515] text-white border-[#151515]'
                              : 'bg-[#F5F4F0] text-[#151515] border-[#E0DDD5] hover:border-[#151515]'
                          }`}
                        >
                          {opt}
                        </button>
                      ))}
                    </div>
                  </div>
                ))}
              </div>
            </div>
          )}

          {/* Live Demonstration & Complete Code */}
          <LivePreviewFrame
            title={`${activeTopic.title} Demo`}
            html={activeTopic.demoHtml}
            css={effectiveCss}
            js={activeTopic.demoJs}
            heightClass="h-[240px]"
          />

          <CodeViewer
            title={activeTopic.title}
            html={activeTopic.demoHtml}
            css={effectiveCss}
            js={activeTopic.demoJs}
            onOpenInEditor={handleOpenInEditor}
          />
        </article>
      </div>
    </div>
  );
};
