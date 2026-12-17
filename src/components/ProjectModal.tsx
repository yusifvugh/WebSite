import { useEffect, useMemo, useState } from 'react';
import { Search, X } from 'lucide-react';
import type { ProjectItem } from '../data/portfolioData';
import { FURQAN_SAMPLE_ENTRIES, UI_COPY } from '../data/portfolioData';
import { searchFurqanEntries, type Language } from '../utils/furqanSearch';

interface ProjectModalProps {
  project: ProjectItem | null;
  lang: Language;
  onClose: () => void;
}

export function ProjectModal({ project, lang, onClose }: ProjectModalProps) {
  const [query, setQuery] = useState('');

  useEffect(() => {
    setQuery('');
  }, [project?.id]);

  useEffect(() => {
    if (!project) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        onClose();
      }
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [project, onClose]);

  const results = useMemo(
    () => searchFurqanEntries(FURQAN_SAMPLE_ENTRIES, query),
    [query]
  );

  if (!project) return null;

  return (
    <div
      className="fixed inset-0 z-40 flex items-center justify-center bg-black/80 backdrop-blur-sm p-4 sm:p-6"
      role="presentation"
      onClick={(e) => {
        if (e.target === e.currentTarget) onClose();
      }}
    >
      <div
        role="dialog"
        aria-modal="true"
        aria-labelledby="modal-project-title"
        className="relative w-full max-w-3xl max-h-[88vh] overflow-y-auto rounded-2xl border border-white/[0.1] bg-[#0E0E12] p-6 sm:p-8 text-[#F4F4F5] shadow-2xl"
      >
        <div className="flex items-start justify-between gap-4 border-b border-white/[0.08] pb-5">
          <div>
            <div className="flex items-center gap-2 text-xs text-zinc-400 font-mono-tabular">
              <span>{project.index}</span>
              <span aria-hidden="true">·</span>
              <span>{project.year}</span>
              <span aria-hidden="true">·</span>
              <span className="text-[#D4A853]">{project.status[lang]}</span>
            </div>
            <h3
              id="modal-project-title"
              className="mt-2 font-display text-2xl sm:text-3xl font-semibold tracking-tight text-white"
            >
              {project.title[lang]}
            </h3>
            <p className="mt-1 text-sm text-zinc-400">{project.subtitle[lang]}</p>
          </div>

          <button
            type="button"
            onClick={onClose}
            aria-label={lang === 'ar' ? 'إغلاق النافذة' : 'Close dialog'}
            className="inline-flex h-10 w-10 shrink-0 items-center justify-center rounded-lg border border-white/[0.1] bg-[#15151B] text-zinc-300 transition-colors hover:border-white/25 hover:text-white focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#D4A853]"
          >
            <X className="w-4 h-4" />
          </button>
        </div>

        <div className="mt-6 space-y-6">
          <p className="text-[15px] leading-relaxed text-zinc-300">
            {project.summary[lang]}
          </p>

          {/* Metrics Row */}
          <div className="grid grid-cols-2 gap-4 border-y border-white/[0.08] py-4">
            {project.metrics.map((m) => (
              <div key={m.value}>
                <div
                  dir="ltr"
                  className="inline-block font-mono-tabular text-xl font-semibold text-white"
                >
                  {m.value}
                </div>
                <div className="mt-0.5 text-xs text-zinc-400">{m.label[lang]}</div>
              </div>
            ))}
          </div>

          {/* Interactive Library / Database Live Lookup */}
          {project.hasInteractiveDemo && (
            <div className="rounded-2xl border border-white/[0.08] bg-[#09090C] p-4 sm:p-5">
              <label
                htmlFor="furqan-live-query"
                className="block text-sm font-semibold text-white"
              >
                {UI_COPY.demo.title[lang]}
              </label>

              <div className="relative mt-3">
                <Search
                  className="pointer-events-none absolute top-1/2 -translate-y-1/2 start-3.5 w-4 h-4 text-zinc-500"
                  aria-hidden="true"
                />
                <input
                  id="furqan-live-query"
                  type="search"
                  value={query}
                  onChange={(e) => setQuery(e.target.value)}
                  placeholder={UI_COPY.demo.placeholder[lang]}
                  className="w-full rounded-xl border border-white/[0.1] bg-[#070709] py-2.5 ps-10 pe-4 text-sm text-white placeholder:text-zinc-500 focus:border-[#D4A853] focus:outline-none"
                />
              </div>

              <div className="mt-3 space-y-2.5 max-h-56 overflow-y-auto">
                {results.length === 0 ? (
                  <p className="rounded-xl border border-white/[0.06] bg-[#070709] p-4 text-xs text-zinc-400">
                    {UI_COPY.demo.noResults[lang]}
                  </p>
                ) : (
                  results.map((entry) => (
                    <div
                      key={entry.id}
                      className="rounded-xl border border-white/[0.08] bg-[#070709] p-4"
                    >
                      <div className="flex items-center justify-between gap-2 text-xs text-zinc-400 font-mono-tabular">
                        <span>
                          {lang === 'ar' ? entry.surahAr : entry.surahEn} · {entry.id}
                        </span>
                        <span>
                          {lang === 'ar' ? `الجزء ${entry.juz}` : `Juz ${entry.juz}`}
                        </span>
                      </div>
                      <p
                        dir="rtl"
                        className="mt-2 text-base font-medium leading-loose text-white"
                      >
                        {entry.textUthmani}
                      </p>
                      <p className="mt-1 text-xs text-zinc-400 leading-relaxed">
                        {entry.translationEn}
                      </p>
                      <div className="mt-2 text-[11px] text-[#D4A853]/90 font-mono-tabular">
                        {lang === 'ar' ? 'الجذور: ' : 'Roots: '}
                        {entry.root}
                      </div>
                    </div>
                  ))
                )}
              </div>
            </div>
          )}

          {/* Architecture Highlights */}
          <div>
            <h4 className="text-sm font-semibold text-white">
              {lang === 'ar' ? 'البنية الهندسية' : 'Architectural Highlights'}
            </h4>
            <ul className="mt-3 space-y-2.5 text-sm text-zinc-300 leading-relaxed">
              {project.architecture[lang].map((item, idx) => (
                <li key={idx} className="flex items-start gap-2.5">
                  <span className="font-mono-tabular text-xs text-[#D4A853] mt-1">
                    0{idx + 1}.
                  </span>
                  <span>{item}</span>
                </li>
              ))}
            </ul>
          </div>

          {/* Code Sample */}
          <div>
            <h4 className="text-sm font-semibold text-white">
              {lang === 'ar' ? 'نموذج التنفيذ' : 'Implementation Sample'}
            </h4>
            <pre
              dir="ltr"
              className="mt-2.5 overflow-x-auto rounded-xl border border-white/[0.08] bg-[#070709] p-4 font-mono-tabular text-xs leading-relaxed text-zinc-200"
            >
              <code>{project.codeSnippet}</code>
            </pre>
          </div>

          {/* Unboxed Stack Metadata */}
          <div className="flex flex-wrap items-center gap-x-2.5 gap-y-1 border-t border-white/[0.08] pt-4 text-xs text-zinc-400">
            {project.stack.map((tech, idx) => (
              <span key={tech} className="inline-flex items-center gap-2.5">
                {idx > 0 && <span aria-hidden="true">·</span>}
                <span>{tech}</span>
              </span>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}
