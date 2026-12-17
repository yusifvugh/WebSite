import { useEffect, useRef, useState } from 'react';
import { ArrowUpRight, Check, ChevronDown, Globe, Menu, X } from 'lucide-react';
import type { Language } from '../utils/furqanSearch';
import { UI_COPY } from '../data/portfolioData';

interface NavbarProps {
  lang: Language;
  onChangeLang: (lang: Language) => void;
}

export function Navbar({ lang, onChangeLang }: NavbarProps) {
  const [mobileOpen, setMobileOpen] = useState(false);
  const [langMenuOpen, setLangMenuOpen] = useState(false);
  const langMenuRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        setLangMenuOpen(false);
        setMobileOpen(false);
      }
    };
    const onClickOutside = (e: MouseEvent) => {
      if (langMenuRef.current && !langMenuRef.current.contains(e.target as Node)) {
        setLangMenuOpen(false);
      }
    };
    window.addEventListener('keydown', onKeyDown);
    window.addEventListener('mousedown', onClickOutside);
    return () => {
      window.removeEventListener('keydown', onKeyDown);
      window.removeEventListener('mousedown', onClickOutside);
    };
  }, []);

  const navItems = [
    { href: '#home', label: UI_COPY.nav.home[lang] },
    { href: '#about', label: UI_COPY.nav.about[lang] },
    { href: '#projects', label: UI_COPY.nav.projects[lang] },
    { href: '#tech', label: UI_COPY.nav.tech[lang] },
    { href: '#contact', label: UI_COPY.nav.contact[lang] },
  ];

  const handleSelectLanguage = (nextLang: Language) => {
    onChangeLang(nextLang);
    setLangMenuOpen(false);
    setMobileOpen(false);
  };

  return (
    <header className="absolute inset-x-0 top-0 z-40">
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-x-0 top-0 -bottom-6 bg-[radial-gradient(ellipse_38%_110%_at_0%_0%,rgba(7,7,9,0.82)_0%,rgba(7,7,9,0.36)_46%,transparent_78%),radial-gradient(ellipse_32%_105%_at_100%_0%,rgba(7,7,9,0.72)_0%,rgba(7,7,9,0.28)_48%,transparent_78%)] rtl:bg-[radial-gradient(ellipse_38%_110%_at_100%_0%,rgba(7,7,9,0.82)_0%,rgba(7,7,9,0.36)_46%,transparent_78%),radial-gradient(ellipse_32%_105%_at_0%_0%,rgba(7,7,9,0.72)_0%,rgba(7,7,9,0.28)_48%,transparent_78%)]"
      />
      <div className="relative mx-auto flex max-w-[1320px] items-center justify-between gap-8 px-6 lg:px-10 pt-5 pb-8">
        {/* Zone 1: Floating Single-line Wordmark */}
        <a
          href="#home"
          className="font-display text-lg font-bold tracking-tight text-[#F4F4F5] [text-shadow:0_1px_12px_rgba(0,0,0,0.65)] whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#38BDF8] rounded-sm"
        >
          {UI_COPY.brand[lang]}
        </a>

        {/* Zone 2: 5 Floating Single-Line Nav Links */}
        <nav
          aria-label={lang === 'ar' ? 'التنقل الرئيسي' : 'Primary Navigation'}
          className="hidden md:flex items-center gap-7 text-sm font-medium text-zinc-300 [text-shadow:0_1px_10px_rgba(0,0,0,0.7)]"
        >
          {navItems.map((item, idx) => (
            <a
              key={item.href}
              href={item.href}
              className={`whitespace-nowrap shrink-0 py-1 transition-colors duration-150 hover:text-white focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#38BDF8] rounded-sm ${
                idx === 0 ? 'text-white underline decoration-white/80 underline-offset-8' : ''
              }`}
            >
              {item.label}
            </a>
          ))}
        </nav>

        {/* Zone 3: Floating Language Dropdown + Primary Action (Desktop) / Menu Toggle (Mobile) */}
        <div className="flex items-center gap-2.5 shrink-0">
          {/* Desktop Language Dropdown */}
          <div ref={langMenuRef} className="relative hidden md:block">
            <button
              type="button"
              onClick={() => setLangMenuOpen((prev) => !prev)}
              aria-expanded={langMenuOpen}
              aria-haspopup="menu"
              aria-label={lang === 'ar' ? 'تغيير اللغة' : 'Change language'}
              className="inline-flex items-center gap-1.5 rounded-full border border-white/[0.12] bg-[#070709]/20 backdrop-blur-[2px] px-3 py-2 text-xs font-medium text-[#F4F4F5] whitespace-nowrap shrink-0 transition-colors duration-150 hover:border-white/30 hover:bg-white/[0.08] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#38BDF8]"
            >
              <Globe className="w-3.5 h-3.5 text-zinc-300" aria-hidden="true" />
              <span>{lang === 'ar' ? 'العربية' : 'EN'}</span>
              <ChevronDown
                className={`w-3.5 h-3.5 text-zinc-400 transition-transform duration-150 ${
                  langMenuOpen ? 'rotate-180' : ''
                }`}
                aria-hidden="true"
              />
            </button>

            {langMenuOpen && (
              <div
                role="menu"
                aria-label={lang === 'ar' ? 'قائمة اللغة' : 'Language menu'}
                className="absolute end-0 mt-2 w-40 rounded-xl border border-white/[0.1] bg-[#0B0B0E]/92 backdrop-blur-md p-1.5 shadow-2xl"
              >
                <button
                  type="button"
                  role="menuitemradio"
                  aria-checked={lang === 'en'}
                  onClick={() => handleSelectLanguage('en')}
                  className={`flex w-full items-center justify-between rounded-lg px-3 py-2 text-xs font-medium transition-colors ${
                    lang === 'en'
                      ? 'bg-white/[0.1] text-white'
                      : 'text-zinc-300 hover:bg-white/[0.06] hover:text-white'
                  }`}
                >
                  <span>English</span>
                  {lang === 'en' && <Check className="w-3.5 h-3.5 text-[#38BDF8]" aria-hidden="true" />}
                </button>
                <button
                  type="button"
                  role="menuitemradio"
                  aria-checked={lang === 'ar'}
                  onClick={() => handleSelectLanguage('ar')}
                  className={`mt-0.5 flex w-full items-center justify-between rounded-lg px-3 py-2 text-xs font-medium transition-colors ${
                    lang === 'ar'
                      ? 'bg-white/[0.1] text-white'
                      : 'text-zinc-300 hover:bg-white/[0.06] hover:text-white'
                  }`}
                >
                  <span>العربية</span>
                  {lang === 'ar' && <Check className="w-3.5 h-3.5 text-[#38BDF8]" aria-hidden="true" />}
                </button>
              </div>
            )}
          </div>

          <a
            href="#projects"
            className="hidden sm:inline-flex items-center gap-1.5 rounded-full border border-white/[0.14] bg-[#070709]/20 backdrop-blur-[2px] px-4 py-2 text-xs font-medium text-[#F4F4F5] whitespace-nowrap shrink-0 transition-colors duration-150 hover:border-white/35 hover:bg-white/[0.08] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#38BDF8]"
          >
            <span>{UI_COPY.ctaTop[lang]}</span>
            <ArrowUpRight className="w-3.5 h-3.5 text-zinc-300" aria-hidden="true" />
          </a>

          <button
            type="button"
            onClick={() => setMobileOpen((prev) => !prev)}
            aria-expanded={mobileOpen}
            aria-label={lang === 'ar' ? 'فتح قائمة التنقل' : 'Toggle navigation menu'}
            className="inline-flex md:hidden items-center justify-center rounded-lg border border-white/[0.12] bg-[#070709]/20 backdrop-blur-[2px] p-2.5 text-zinc-100 hover:border-white/30 hover:text-white focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#38BDF8]"
          >
            {mobileOpen ? <X className="w-4 h-4" /> : <Menu className="w-4 h-4" />}
          </button>
        </div>
      </div>

      {mobileOpen && (
        <nav
          aria-label={lang === 'ar' ? 'قائمة الهاتف' : 'Mobile Navigation'}
          className="md:hidden border-t border-white/[0.08] bg-[#0B0B0E]/95 backdrop-blur-md px-6 py-4 flex flex-col gap-2"
        >
          {navItems.map((item) => (
            <a
              key={item.href}
              href={item.href}
              onClick={() => setMobileOpen(false)}
              className="py-2 text-sm font-medium text-zinc-300 hover:text-white"
            >
              {item.label}
            </a>
          ))}

          {/* Mobile Language Switcher inside Dropdown Menu */}
          <div className="mt-2 border-t border-white/[0.08] pt-3 flex items-center justify-between gap-3">
            <span className="inline-flex items-center gap-2 text-xs font-medium text-zinc-400">
              <Globe className="w-3.5 h-3.5" aria-hidden="true" />
              <span>{lang === 'ar' ? 'اللغة' : 'Language'}</span>
            </span>
            <div className="inline-flex items-center gap-1 rounded-lg border border-white/[0.1] bg-[#111114] p-1">
              <button
                type="button"
                onClick={() => handleSelectLanguage('en')}
                aria-pressed={lang === 'en'}
                className={`rounded-md px-3 py-1.5 text-xs font-medium transition-colors ${
                  lang === 'en' ? 'bg-[#F4F4F5] text-[#070709]' : 'text-zinc-300 hover:text-white'
                }`}
              >
                English
              </button>
              <button
                type="button"
                onClick={() => handleSelectLanguage('ar')}
                aria-pressed={lang === 'ar'}
                className={`rounded-md px-3 py-1.5 text-xs font-medium transition-colors ${
                  lang === 'ar' ? 'bg-[#F4F4F5] text-[#070709]' : 'text-zinc-300 hover:text-white'
                }`}
              >
                العربية
              </button>
            </div>
          </div>

          <a
            href="#projects"
            onClick={() => setMobileOpen(false)}
            className="mt-2 inline-flex items-center justify-center rounded-full border border-white/[0.14] bg-white/[0.08] px-4 py-2.5 text-xs font-semibold text-white"
          >
            {UI_COPY.ctaTop[lang]}
          </a>
        </nav>
      )}
    </header>
  );
}
