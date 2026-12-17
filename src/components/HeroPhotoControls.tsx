import { useState } from 'react';
import {
  Check,
  Copy,
  Link2,
  Link2Off,
  Minus,
  Plus,
  RotateCcw,
  SlidersHorizontal,
  X,
} from 'lucide-react';
import type { Language } from '../utils/furqanSearch';
import {
  formatHeroPhotoSummary,
  type HeroPhotoSettings,
  type HeroViewportMode,
  type ResponsiveHeroPhotoConfig,
} from '../utils/heroPhotoTuning';

interface HeroPhotoControlsProps {
  lang: Language;
  config: ResponsiveHeroPhotoConfig;
  activeViewport: HeroViewportMode;
  onUpdateSettings: (
    mode: HeroViewportMode,
    updater: HeroPhotoSettings | ((prev: HeroPhotoSettings) => HeroPhotoSettings)
  ) => void;
  onResetMode: (mode: HeroViewportMode) => void;
}

interface SliderSpec {
  key: keyof HeroPhotoSettings;
  label: { ar: string; en: string };
  min: number;
  max: number;
  unit: '%' | 'px';
  group: 'portrait' | 'background' | 'frame';
}

const SLIDER_SPECS: SliderSpec[] = [
  {
    key: 'fgScalePct',
    label: { ar: 'حجم صورتك', en: 'Your Portrait Size' },
    min: 65,
    max: 140,
    unit: '%',
    group: 'portrait',
  },
  {
    key: 'fgOffsetYPct',
    label: { ar: 'موضع صورتك رأسياً', en: 'Portrait Vertical' },
    min: -25,
    max: 25,
    unit: '%',
    group: 'portrait',
  },
  {
    key: 'bgScalePct',
    label: { ar: 'حجم الصورة الخلفية', en: 'Background Photo Size' },
    min: 65,
    max: 140,
    unit: '%',
    group: 'background',
  },
  {
    key: 'bgOffsetYPct',
    label: { ar: 'موضع الخلفية رأسياً', en: 'Background Vertical' },
    min: -25,
    max: 25,
    unit: '%',
    group: 'background',
  },
  {
    key: 'bgBrightnessPct',
    label: { ar: 'إضاءة الخلفية', en: 'Background Light' },
    min: 30,
    max: 110,
    unit: '%',
    group: 'background',
  },
  {
    key: 'bgBlurPx',
    label: { ar: 'ضبابية الخلفية', en: 'Background Blur' },
    min: 0,
    max: 16,
    unit: 'px',
    group: 'background',
  },
  {
    key: 'stageHeightPct',
    label: { ar: 'ارتفاع إطار الصورة', en: 'Frame Height' },
    min: 60,
    max: 100,
    unit: '%',
    group: 'frame',
  },
];

export function HeroPhotoControls({
  lang,
  config,
  activeViewport,
  onUpdateSettings,
  onResetMode,
}: HeroPhotoControlsProps) {
  const [open, setOpen] = useState(false);
  const [editingMode, setEditingMode] = useState<HeroViewportMode>(activeViewport);
  const [linkScales, setLinkScales] = useState(false);
  const [copied, setCopied] = useState(false);

  // When panel is opened for the current screen, let user switch freely or edit the active mode
  const targetMode = open ? editingMode : activeViewport;
  const current = config[targetMode];

  const handleOpenToggle = () => {
    if (!open) {
      setEditingMode(activeViewport);
    }
    setOpen((prev) => !prev);
  };

  const applyDeltaOrValue = (
    key: keyof HeroPhotoSettings,
    computeTarget: (prevVal: number) => number,
    min: number,
    max: number
  ) => {
    onUpdateSettings(targetMode, (prev) => {
      const oldVal = prev[key];
      const val = Math.min(Math.max(Math.round(computeTarget(oldVal)), min), max);
      const next: HeroPhotoSettings = { ...prev, [key]: val };

      if (linkScales) {
        const delta = val - oldVal;
        if (key === 'fgScalePct') {
          next.bgScalePct = Math.min(Math.max(prev.bgScalePct + delta, 65), 140);
        } else if (key === 'bgScalePct') {
          next.fgScalePct = Math.min(Math.max(prev.fgScalePct + delta, 65), 140);
        } else if (key === 'fgOffsetYPct') {
          next.bgOffsetYPct = Math.min(Math.max(prev.bgOffsetYPct + delta, -25), 25);
        } else if (key === 'bgOffsetYPct') {
          next.fgOffsetYPct = Math.min(Math.max(prev.fgOffsetYPct + delta, -25), 25);
        }
      }

      return next;
    });
  };

  const handleCopySummary = async () => {
    const summary = formatHeroPhotoSummary(targetMode, current);
    try {
      await navigator.clipboard.writeText(summary);
      setCopied(true);
      setTimeout(() => setCopied(false), 1800);
    } catch {
      setCopied(false);
    }
  };

  return (
    <>
      {/* Trigger button positioned cleanly at upper-end on mobile (under menu) and bottom-end on desktop */}
      <button
        type="button"
        onClick={handleOpenToggle}
        aria-expanded={open}
        aria-label={lang === 'ar' ? 'ضبط مقاسات الصورة' : 'Adjust photo sizes'}
        data-testid="photo-controls-toggle"
        className="absolute top-[4.75rem] end-5 lg:top-auto lg:bottom-8 lg:end-10 z-40 inline-flex items-center gap-2 rounded-lg border border-white/15 bg-[#0B0B0F]/80 px-3 py-2 text-xs font-medium text-[#F4F4F5] backdrop-blur-md transition hover:border-[#38BDF8]/60 hover:bg-[#111116]"
      >
        <SlidersHorizontal className="h-3.5 w-3.5 text-[#38BDF8]" />
        <span>{lang === 'ar' ? 'ضبط الصورة' : 'Photo Size'}</span>
        <span className="font-mono text-[11px] text-[#38BDF8]" dir="ltr">
          {config[activeViewport].fgScalePct}% / {config[activeViewport].bgScalePct}%
        </span>
      </button>

      {/* Non-blocking live tuning panel */}
      {open && (
        <aside
          aria-label={lang === 'ar' ? 'لوحة ضبط مقاس الصورة والخلفية' : 'Live photo size controls'}
          data-testid="photo-controls-panel"
          className="fixed bottom-4 inset-x-4 sm:inset-x-auto sm:end-6 lg:end-auto lg:start-10 lg:bottom-6 z-50 sm:w-[360px] lg:w-[490px] max-h-[52svh] lg:max-h-[42svh] overflow-y-auto rounded-2xl border border-white/15 bg-[#0A0A0E]/90 backdrop-blur-xl p-4 shadow-[0_20px_60px_rgba(0,0,0,0.85)]"
        >
          {/* Header */}
          <div className="flex items-center justify-between gap-2 pb-3 border-b border-white/10">
            <div className="flex items-center gap-2">
              <SlidersHorizontal className="h-4 w-4 text-[#38BDF8]" />
              <h2 className="text-sm font-semibold text-white">
                {lang === 'ar' ? 'ضبط الصورة والخلفية' : 'Photo & Background'}
              </h2>
            </div>

            <div className="flex items-center gap-1.5">
              <button
                type="button"
                onClick={() => onResetMode(targetMode)}
                aria-label={lang === 'ar' ? 'استعادة الافتراضي' : 'Reset defaults'}
                title={lang === 'ar' ? 'استعادة الافتراضي' : 'Reset defaults'}
                className="inline-flex h-7 items-center gap-1 rounded-md border border-white/12 px-2 text-[11px] text-[#A1A1AA] hover:border-white/30 hover:text-white transition"
              >
                <RotateCcw className="h-3 w-3" />
                <span>{lang === 'ar' ? 'افتراضي' : 'Reset'}</span>
              </button>
              <button
                type="button"
                onClick={() => setOpen(false)}
                aria-label={lang === 'ar' ? 'إغلاق لوحة الضبط' : 'Close photo controls'}
                className="inline-flex h-7 w-7 items-center justify-center rounded-md border border-white/12 text-[#A1A1AA] hover:border-white/30 hover:text-white transition"
              >
                <X className="h-3.5 w-3.5" />
              </button>
            </div>
          </div>

          {/* Mode tabs & Link scales toggle */}
          <div className="mt-3 flex items-center justify-between gap-2">
            <div
              role="group"
              aria-label={lang === 'ar' ? 'الشاشة المستهدفة' : 'Target viewport'}
              className="inline-flex rounded-lg border border-white/12 bg-black/40 p-0.5 text-[11px]"
            >
              <button
                type="button"
                onClick={() => setEditingMode('mobile')}
                aria-pressed={editingMode === 'mobile'}
                className={`rounded-md px-2.5 py-1 font-medium transition ${
                  editingMode === 'mobile'
                    ? 'bg-white/15 text-white'
                    : 'text-[#A1A1AA] hover:text-white'
                }`}
              >
                {lang === 'ar' ? 'موبايل' : 'Mobile'}
                {activeViewport === 'mobile' ? ' •' : ''}
              </button>
              <button
                type="button"
                onClick={() => setEditingMode('desktop')}
                aria-pressed={editingMode === 'desktop'}
                className={`rounded-md px-2.5 py-1 font-medium transition ${
                  editingMode === 'desktop'
                    ? 'bg-white/15 text-white'
                    : 'text-[#A1A1AA] hover:text-white'
                }`}
              >
                {lang === 'ar' ? 'كمبيوتر' : 'Desktop'}
                {activeViewport === 'desktop' ? ' •' : ''}
              </button>
            </div>

            <button
              type="button"
              onClick={() => setLinkScales((v) => !v)}
              aria-pressed={linkScales}
              className={`inline-flex items-center gap-1.5 rounded-lg border px-2.5 py-1 text-[11px] font-medium transition ${
                linkScales
                  ? 'border-[#38BDF8]/50 bg-[#38BDF8]/12 text-[#38BDF8]'
                  : 'border-white/12 text-[#A1A1AA] hover:text-white'
              }`}
            >
              {linkScales ? <Link2 className="h-3 w-3" /> : <Link2Off className="h-3 w-3" />}
              <span>{lang === 'ar' ? 'ربط الحجمين' : 'Link Sizes'}</span>
            </button>
          </div>

          {editingMode !== activeViewport && (
            <p className="mt-2 rounded-md border border-amber-400/25 bg-amber-400/10 px-2.5 py-1 text-[11px] text-amber-200">
              {lang === 'ar'
                ? `تعدّل الآن مقاس ${editingMode === 'mobile' ? 'الموبايل' : 'الكمبيوتر'} (شاشتك الحالية ${activeViewport === 'mobile' ? 'موبايل' : 'كمبيوتر'}).`
                : `Editing ${editingMode} preset (current viewport is ${activeViewport}).`}
            </p>
          )}

          {/* Live percentage summary bar */}
          <div
            dir="ltr"
            className="mt-3 grid grid-cols-3 gap-1.5 rounded-lg border border-white/10 bg-black/45 p-2 text-center font-mono text-[11px]"
          >
            <div>
              <span className="block text-[10px] text-[#7A7A84]">
                {lang === 'ar' ? 'صورتك' : 'Portrait'}
              </span>
              <span className="font-semibold text-[#38BDF8]">{current.fgScalePct}%</span>
            </div>
            <div>
              <span className="block text-[10px] text-[#7A7A84]">
                {lang === 'ar' ? 'الخلفية' : 'BG'}
              </span>
              <span className="font-semibold text-white">{current.bgScalePct}%</span>
            </div>
            <div>
              <span className="block text-[10px] text-[#7A7A84]">
                {lang === 'ar' ? 'الإطار' : 'Frame'}
              </span>
              <span className="font-semibold text-white">{current.stageHeightPct}%</span>
            </div>
          </div>

          {/* Sliders */}
          <div className="mt-3 space-y-3 lg:grid lg:grid-cols-2 lg:gap-x-4 lg:gap-y-2.5 lg:space-y-0">
            {SLIDER_SPECS.map((spec) => {
              const value = current[spec.key];
              const inputId = `hero-ctrl-${spec.key}`;
              const displayValue =
                spec.unit === '%' && spec.min < 0 && value > 0
                  ? `+${value}${spec.unit}`
                  : `${value}${spec.unit}`;

              return (
                <div
                  key={spec.key}
                  className={`space-y-1 ${spec.key === 'stageHeightPct' ? 'lg:col-span-2' : ''}`}
                >
                  <div className="flex items-center justify-between text-xs">
                    <label htmlFor={inputId} className="text-[#E4E4E7] font-medium">
                      {spec.label[lang]}
                    </label>
                    <div className="flex items-center gap-1" dir="ltr">
                      <button
                        type="button"
                        onClick={() => applyDeltaOrValue(spec.key, (v) => v - 1, spec.min, spec.max)}
                        aria-label={`${spec.label[lang]} -1`}
                        className="inline-flex h-5 w-5 items-center justify-center rounded border border-white/12 text-[#A1A1AA] hover:border-white/30 hover:text-white"
                      >
                        <Minus className="h-3 w-3" />
                      </button>
                      <span
                        data-testid={`val-${spec.key}`}
                        className="min-w-[46px] text-center font-mono text-[11px] font-semibold text-[#38BDF8]"
                      >
                        {displayValue}
                      </span>
                      <button
                        type="button"
                        onClick={() => applyDeltaOrValue(spec.key, (v) => v + 1, spec.min, spec.max)}
                        aria-label={`${spec.label[lang]} +1`}
                        className="inline-flex h-5 w-5 items-center justify-center rounded border border-white/12 text-[#A1A1AA] hover:border-white/30 hover:text-white"
                      >
                        <Plus className="h-3 w-3" />
                      </button>
                    </div>
                  </div>
                  <input
                    id={inputId}
                    type="range"
                    min={spec.min}
                    max={spec.max}
                    step={1}
                    value={value}
                    onChange={(e) => {
                      const num = Number(e.target.value);
                      applyDeltaOrValue(spec.key, () => num, spec.min, spec.max);
                    }}
                    className="h-1.5 w-full cursor-pointer appearance-none rounded-lg bg-white/15 accent-[#38BDF8]"
                  />
                </div>
              );
            })}
          </div>

          {/* Copy percentages footer */}
          <div className="mt-4 pt-3 border-t border-white/10 flex items-center justify-between gap-2">
            <span className="text-[11px] text-[#7A7A84]">
              {lang === 'ar' ? 'يُحفظ ويُطبّق فوراً' : 'Saved & applied live'}
            </span>
            <button
              type="button"
              onClick={handleCopySummary}
              className="inline-flex items-center gap-1.5 rounded-lg border border-white/15 bg-white/5 px-2.5 py-1.5 text-[11px] font-medium text-white hover:border-[#38BDF8]/50 transition"
            >
              {copied ? (
                <>
                  <Check className="h-3.5 w-3.5 text-emerald-400" />
                  <span>{lang === 'ar' ? 'تم النسخ' : 'Copied'}</span>
                </>
              ) : (
                <>
                  <Copy className="h-3.5 w-3.5 text-[#38BDF8]" />
                  <span>{lang === 'ar' ? 'نسخ النسب' : 'Copy Values'}</span>
                </>
              )}
            </button>
          </div>
        </aside>
      )}
    </>
  );
}
