import { useState } from 'react';
import { ArrowUpRight } from 'lucide-react';
import {
  PROJECTS,
  UI_COPY,
  type ProjectCategory,
  type ProjectItem,
} from '../data/portfolioData';
import type { Language } from '../utils/furqanSearch';

interface EcosystemSectionProps {
  lang: Language;
  onSelectProject: (project: ProjectItem) => void;
}

const FILTER_KEYS: ProjectCategory[] = ['all', 'app', 'library', 'database'];

export function EcosystemSection({ lang, onSelectProject }: EcosystemSectionProps) {
  const [filter, setFilter] = useState<ProjectCategory>('all');

  const filteredProjects =
    filter === 'all' ? PROJECTS : PROJECTS.filter((p) => p.category === filter);

  return (
    <section
      id="projects"
      className="mx-auto max-w-[1320px] px-6 lg:px-10 py-20 sm:py-24 border-t border-white/[0.08]"
    >
      <div className="flex flex-col md:flex-row md:items-end justify-between gap-6">
        <div className="max-w-2xl">
          <h2 className="font-display text-2xl sm:text-4xl font-semibold tracking-tight text-white">
            {UI_COPY.ecosystem.heading[lang]}
          </h2>
          <p className="mt-3 text-[15px] leading-relaxed text-zinc-400">
            {UI_COPY.ecosystem.subheading[lang]}
          </p>
        </div>

        {/* Interactive Filter Tabs */}
        <div
          role="group"
          aria-label={lang === 'ar' ? 'تصفية مكونات الفرقان' : 'Filter Al-Furqan pillars'}
          className="inline-flex items-center gap-1 rounded-xl border border-white/[0.08] bg-[#111114] p-1 self-start"
        >
          {FILTER_KEYS.map((key) => {
            const active = filter === key;
            return (
              <button
                key={key}
                type="button"
                onClick={() => setFilter(key)}
                aria-pressed={active}
                className={`rounded-lg px-3.5 py-2 text-xs font-medium whitespace-nowrap shrink-0 transition-colors duration-150 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#D4A853] ${
                  active
                    ? 'bg-[#F4F4F5] text-[#070709]'
                    : 'text-zinc-400 hover:text-white'
                }`}
              >
                {UI_COPY.ecosystem.filters[key][lang]}
              </button>
            );
          })}
        </div>
      </div>

      {/* Editorial Bento Grid */}
      <div className="mt-10 grid grid-cols-1 lg:grid-cols-3 gap-6">
        {filteredProjects.map((project, idx) => {
          const isFeatured = filter === 'all' && idx === 0;
          return (
            <article
              key={project.id}
              className={`group flex flex-col justify-between rounded-2xl border border-white/[0.08] bg-[#111114] p-6 sm:p-7 transition-colors duration-200 hover:border-white/20 ${
                isFeatured ? 'lg:col-span-2' : 'lg:col-span-1'
              }`}
            >
              <div>
                {/* Quiet Unboxed Metadata */}
                <div className="flex items-center justify-between gap-3 text-xs text-zinc-400">
                  <div className="flex items-center gap-2 font-mono-tabular">
                    <span>{project.index}</span>
                    <span aria-hidden="true">·</span>
                    <span>{project.year}</span>
                    <span aria-hidden="true">·</span>
                    <span className="text-[#D4A853]">{project.status[lang]}</span>
                  </div>
                </div>

                <h3 className="mt-4 font-display text-xl sm:text-2xl font-semibold tracking-tight text-white">
                  {project.title[lang]}
                </h3>
                <p className="mt-1.5 text-sm text-zinc-400">
                  {project.subtitle[lang]}
                </p>

                <p className="mt-4 text-[15px] leading-relaxed text-zinc-300">
                  {project.summary[lang]}
                </p>

                {/* Preview Code Block for Featured or Technical Depth */}
                <pre
                  dir="ltr"
                  className="mt-5 overflow-x-auto rounded-xl border border-white/[0.06] bg-[#070709] p-4 font-mono-tabular text-xs leading-relaxed text-zinc-300"
                >
                  <code>{project.codeSnippet}</code>
                </pre>
              </div>

              <div className="mt-6 pt-5 border-t border-white/[0.08] flex flex-col sm:flex-row sm:items-center justify-between gap-4">
                <div className="flex flex-wrap items-center gap-x-2 gap-y-1 text-xs text-zinc-400">
                  {project.stack.slice(0, 3).map((tech, tIdx) => (
                    <span key={tech} className="inline-flex items-center gap-2">
                      {tIdx > 0 && <span aria-hidden="true">·</span>}
                      <span>{tech}</span>
                    </span>
                  ))}
                </div>

                <button
                  type="button"
                  onClick={() => onSelectProject(project)}
                  className="inline-flex items-center gap-1.5 text-xs font-semibold text-[#F4F4F5] hover:text-[#D4A853] whitespace-nowrap shrink-0 transition-colors duration-150 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#D4A853] rounded-sm"
                >
                  <span>{UI_COPY.ecosystem.openCase[lang]}</span>
                  <ArrowUpRight className="w-3.5 h-3.5" aria-hidden="true" />
                </button>
              </div>
            </article>
          );
        })}
      </div>
    </section>
  );
}
