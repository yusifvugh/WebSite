import { useEffect, useState } from 'react';
import type { Language } from '../utils/furqanSearch';
import { UI_COPY } from '../data/portfolioData';
import {
  getDefaultHeroPhotoConfig,
  HERO_PHOTO_STORAGE_KEY,
  parseHeroPhotoConfig,
  type HeroPhotoSettings,
  type HeroViewportMode,
  type ResponsiveHeroPhotoConfig,
} from '../utils/heroPhotoTuning';
import { HeroPhotoControls } from './HeroPhotoControls';

const BG_PHOTO_SRC = '/assets/aistudio/Picsart_26-12-16_16-43-54-582_d012919a.png';
const FG_CUTOUT_SRC = '/assets/aistudio/Firefly_RemoveBackground_92732065.png';

interface HeroFullBleedProps {
  lang: Language;
}

export function HeroFullBleed({ lang }: HeroFullBleedProps) {

  const [bgFailed, setBgFailed] = useState(false);
  const [fgFailed, setFgFailed] = useState(false);
  const [isDesktop, setIsDesktop] = useState(() =>
    typeof window !== 'undefined' ? window.matchMedia('(min-width: 1024px)').matches : false
  );
  const [photoConfig, setPhotoConfig] = useState<ResponsiveHeroPhotoConfig>(() => {
    if (typeof window === 'undefined') return getDefaultHeroPhotoConfig();
    try {
      return parseHeroPhotoConfig(window.localStorage.getItem(HERO_PHOTO_STORAGE_KEY));
    } catch {
      return getDefaultHeroPhotoConfig();
    }
  });

  useEffect(() => {
    const mq = window.matchMedia('(min-width: 1024px)');
    setIsDesktop(mq.matches);
    const onChange = (e: MediaQueryListEvent) => setIsDesktop(e.matches);
    mq.addEventListener('change', onChange);
    return () => mq.removeEventListener('change', onChange);
  }, []);

  const activeViewport: HeroViewportMode = isDesktop ? 'desktop' : 'mobile';
  const activeSettings = photoConfig[activeViewport];

  const handleUpdateSettings = (
    mode: HeroViewportMode,
    updater: HeroPhotoSettings | ((prev: HeroPhotoSettings) => HeroPhotoSettings)
  ) => {
    setPhotoConfig((prev) => {
      const nextModeSettings =
        typeof updater === 'function' ? updater(prev[mode]) : updater;
      const updated = { ...prev, [mode]: nextModeSettings };
      try {
        window.localStorage.setItem(HERO_PHOTO_STORAGE_KEY, JSON.stringify(updated));
      } catch {
        // Ignore storage quota errors
      }
      return updated;
    });
  };

  const handleResetMode = (mode: HeroViewportMode) => {
    const defaults = getDefaultHeroPhotoConfig();
    handleUpdateSettings(mode, defaults[mode]);
  };

  return (
    <section
      id="home"
      data-testid="fullbleed-hero-stage"
      className="relative min-h-[100svh] w-full overflow-hidden bg-[#070709] flex flex-col justify-end lg:justify-center pb-8 lg:pb-0"
    >
      {/* INTEGRATED PORTRAIT STAGE */}
      <div
        aria-hidden="true"
        data-testid="hero-portrait-stage"
        style={{
          height: `${activeSettings.stageHeightPct}svh`,
          WebkitMaskImage:
            'linear-gradient(to bottom, transparent 0%, rgba(0,0,0,0.55) 5%, #000 15%, #000 96%, rgba(0,0,0,0.5) 98.5%, transparent 100%)',
          maskImage:
            'linear-gradient(to bottom, transparent 0%, rgba(0,0,0,0.55) 5%, #000 15%, #000 96%, rgba(0,0,0,0.5) 98.5%, transparent 100%)',
        }}
        className="pointer-events-none absolute inset-x-0 bottom-0 w-full lg:inset-auto lg:bottom-0 lg:end-[2%] xl:end-[3%] lg:w-auto lg:aspect-[1122/1402] z-0 select-none overflow-hidden"
      >
        {/* Layer 0: Static Background Street & Sunset Scene */}
        <div
          data-testid="depth-layer-background"
          className="absolute inset-0 z-0"
        >
          <div
            data-testid="bg-tuned-wrapper"
            style={{
              transformOrigin: '50% 62%',
              transform: `translate3d(0, ${activeSettings.bgOffsetYPct}%, 0) scale(${activeSettings.bgScalePct / 100})`,
              filter: `brightness(${activeSettings.bgBrightnessPct / 100}) contrast(1.06) saturate(0.8) blur(${activeSettings.bgBlurPx}px)`,
            }}
            className="w-full h-full"
          >
            {!bgFailed ? (
              <img
                src={BG_PHOTO_SRC}
                alt=""
                referrerPolicy="no-referrer"
                draggable={false}
                onError={() => setBgFailed(true)}
                className="w-full h-full object-cover object-bottom lg:object-contain lg:object-bottom"
              />
            ) : (
              <div className="w-full h-full bg-gradient-to-b from-[#17171D] via-[#0E0E13] to-[#070709]" />
            )}
          </div>
          {/* Light edge depth */}
          <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_60%_30%,transparent_54%,rgba(7,7,9,0.14)_100%)]" />
        </div>

        {/* Light Left-Biased Feather (Header Center Kept Clear) */}
        <div className="absolute inset-y-0 start-0 z-[5] w-[14%] lg:w-[20%] bg-gradient-to-r from-[#070709]/45 lg:from-[#070709] via-[#070709]/12 lg:via-[#070709]/30 to-transparent rtl:bg-gradient-to-l" />
        <div className="hidden lg:block absolute inset-y-0 end-0 z-[5] w-[8%] bg-gradient-to-l from-[#070709] via-[#070709]/15 to-transparent rtl:bg-gradient-to-r" />

        {/* Layer 1: Vertically Stretched Youssef Behind Portrait */}
        <div
          data-testid="depth-layer-midground"
          dir="ltr"
          className="absolute inset-x-0 top-[18%] lg:top-[17%] z-10 flex flex-col items-center text-center px-2 lg:px-4"
        >
          <span className="font-editorial font-extrabold leading-[0.8] tracking-[-0.04em] origin-top scale-y-[3.85] lg:scale-y-[3.55] select-none text-[clamp(3.25rem,14.8vw,5.2rem)] lg:text-[clamp(3.6rem,6.6vw,5.5rem)] bg-gradient-to-b from-white/88 via-[#E4E4E7]/48 via-55% to-transparent bg-clip-text text-transparent drop-shadow-[0_14px_30px_rgba(0,0,0,0.45)]">
            {UI_COPY.hero.portraitFirst}
          </span>
        </div>

        {/* Layer 2: Static Crisp Subject Cutout */}
        <div
          data-testid="depth-layer-foreground"
          className="absolute inset-0 z-20"
        >
          {!fgFailed && (
            <div
              data-testid="fg-tuned-wrapper"
              style={{
                transformOrigin: '50% 62%',
                transform: `translate3d(0, ${activeSettings.fgOffsetYPct}%, 0) scale(${activeSettings.fgScalePct / 100})`,
              }}
              className="w-full h-full"
            >
              <img
                src={FG_CUTOUT_SRC}
                alt={
                  lang === 'ar'
                    ? 'صورة شخصية كاملة ليوسف'
                    : 'Full-body portrait of Yusuf'
                }
                referrerPolicy="no-referrer"
                draggable={false}
                onError={() => setFgFailed(true)}
                className="w-full h-full object-cover object-bottom lg:object-contain lg:object-bottom"
              />
            </div>
          )}
        </div>

        {/* Subtle Bottom-Start Corner Scrim Behind Role Title Only */}
        <div className="absolute bottom-0 start-0 z-[25] h-[24%] w-[74%] lg:hidden bg-[radial-gradient(ellipse_88%_82%_at_10%_100%,rgba(7,7,9,0.55)_0%,rgba(7,7,9,0.22)_52%,transparent_86%)] rtl:bg-[radial-gradient(ellipse_88%_82%_at_90%_100%,rgba(7,7,9,0.55)_0%,rgba(7,7,9,0.22)_52%,transparent_86%)]" />
      </div>

      {/* FOREGROUND COMPACT ROLE TITLE ONLY */}
      <div className="relative z-30 mx-auto w-full max-w-[1320px] px-6 lg:px-10 pt-24 lg:pt-8">
        <div className="max-w-lg">
          <h1 className="font-display font-bold tracking-[-0.025em] leading-[1.12] text-[clamp(1.25rem,4.6vw,1.8rem)] lg:text-[clamp(1.7rem,2.35vw,2.2rem)] text-white drop-shadow-[0_2px_14px_rgba(0,0,0,0.92)] [text-wrap:balance]">
            {lang === 'ar' ? (
              <>
                <span className="block text-[#F4F4F5]">
                  مطور <span className="text-[#38BDF8]">{UI_COPY.hero.roleHighlight[lang]}</span>
                </span>
                <span className="block text-[#E4E4E7] lg:text-white">
                  و Full-Stack
                </span>
              </>
            ) : (
              <>
                <span className="block text-[#F4F4F5]">
                  <span className="text-[#38BDF8]">{UI_COPY.hero.roleHighlight[lang]}</span> &amp;
                </span>
                <span className="block text-[#E4E4E7] lg:text-white">
                  Full-Stack Developer
                </span>
              </>
            )}
          </h1>
        </div>
      </div>
      {/* LIVE USER PHOTO & BACKGROUND SIZE CONTROLS */}
      <HeroPhotoControls
        lang={lang}
        config={photoConfig}
        activeViewport={activeViewport}
        onUpdateSettings={handleUpdateSettings}
        onResetMode={handleResetMode}
      />
    </section>
  );
}
