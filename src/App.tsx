import { useEffect, useState } from 'react';
import { NoiseOverlay } from './components/NoiseOverlay';
import { Navbar } from './components/Navbar';
import { HeroFullBleed } from './components/HeroFullBleed';
import { EcosystemSection } from './components/EcosystemSection';
import { ProjectModal } from './components/ProjectModal';
import { ContactSection } from './components/ContactSection';
import {
  ENGINEERING_PRINCIPLES,
  UI_COPY,
  type ProjectItem,
} from './data/portfolioData';
import type { Language } from './utils/furqanSearch';

export default function App() {
  const [lang, setLang] = useState<Language>('en');
  const [selectedProject, setSelectedProject] = useState<ProjectItem | null>(null);

  useEffect(() => {
    document.documentElement.lang = lang;
    document.documentElement.dir = lang === 'ar' ? 'rtl' : 'ltr';
  }, [lang]);

  return (
    <div className="relative min-h-screen bg-[#070709] text-[#F4F4F5] overflow-x-clip">
      {/* Global Full-Screen Film Grain / Noise Overlay above all elements */}
      <NoiseOverlay />

      <Navbar lang={lang} onChangeLang={setLang} />

      <main>
        {/* Full-Bleed Portrait & Depth Parallax Hero */}
        <HeroFullBleed lang={lang} />

        {/* About & Release Metrics Strip */}
        <section
          id="about"
          className="mx-auto max-w-[1320px] px-6 lg:px-10 py-20 border-t border-white/[0.08]"
        >
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-start">
            <div className="lg:col-span-5">
              <h2 className="font-display text-2xl sm:text-4xl font-semibold tracking-tight text-white [text-wrap:balance]">
                {UI_COPY.about.heading[lang]}
              </h2>
            </div>
            <div className="lg:col-span-7">
              <p className="text-[15px] sm:text-base leading-[1.75] text-zinc-400">
                {UI_COPY.about.body[lang]}
              </p>

              <div className="mt-10 grid grid-cols-2 sm:grid-cols-4 gap-6 border-t border-white/[0.08] pt-8">
                {UI_COPY.about.metrics.map((metric) => (
                  <div key={metric.value} className="space-y-1">
                    <div
                      dir="ltr"
                      className="inline-block font-mono-tabular text-2xl sm:text-3xl font-semibold tracking-tight text-white"
                    >
                      {metric.value}
                    </div>
                    <div className="text-xs text-zinc-400">{metric.label[lang]}</div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </section>

        {/* Al-Furqan Ecosystem Projects Section */}
        <EcosystemSection lang={lang} onSelectProject={setSelectedProject} />

        {/* Engineering & Tech Stack Index */}
        <section
          id="tech"
          className="mx-auto max-w-[1320px] px-6 lg:px-10 py-20 sm:py-24 border-t border-white/[0.08]"
        >
          <div className="max-w-2xl">
            <h2 className="font-display text-2xl sm:text-4xl font-semibold tracking-tight text-white">
              {UI_COPY.craft.heading[lang]}
            </h2>
            <p className="mt-3 text-[15px] leading-relaxed text-zinc-400">
              {UI_COPY.craft.subheading[lang]}
            </p>
          </div>

          <div className="mt-12 divide-y divide-white/[0.08] border-y border-white/[0.08]">
            {ENGINEERING_PRINCIPLES.map((item) => (
              <div
                key={item.index}
                className="grid grid-cols-1 md:grid-cols-12 items-baseline gap-4 py-7"
              >
                <div className="md:col-span-1 font-mono-tabular text-xs text-[#38BDF8]">
                  {item.index}.
                </div>
                <h3 className="md:col-span-4 font-display text-lg font-semibold text-white">
                  {item.title[lang]}
                </h3>
                <p className="md:col-span-5 text-sm leading-relaxed text-zinc-400">
                  {item.description[lang]}
                </p>
                <div className="md:col-span-2 text-xs text-zinc-500 md:text-end">
                  {item.tags}
                </div>
              </div>
            ))}
          </div>
        </section>

        {/* Contact Section */}
        <ContactSection lang={lang} />
      </main>

      {/* Quiet Minimal Footer */}
      <footer className="border-t border-white/[0.08]">
        <div className="mx-auto flex max-w-[1320px] items-center justify-between gap-4 px-6 lg:px-10 py-6 text-xs text-zinc-500">
          <span>{UI_COPY.footer.rights[lang]}</span>
          <a
            href="#home"
            className="text-zinc-400 hover:text-white transition-colors whitespace-nowrap shrink-0"
          >
            {UI_COPY.footer.backToTop[lang]}
          </a>
        </div>
      </footer>

      <ProjectModal
        project={selectedProject}
        lang={lang}
        onClose={() => setSelectedProject(null)}
      />
    </div>
  );
}
