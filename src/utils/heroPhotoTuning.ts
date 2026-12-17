import { clamp } from './depthMath';

export interface HeroPhotoSettings {
  stageHeightPct: number;
  fgScalePct: number;
  fgOffsetYPct: number;
  bgScalePct: number;
  bgOffsetYPct: number;
  bgBrightnessPct: number;
  bgBlurPx: number;
}

export type HeroViewportMode = 'mobile' | 'desktop';

export interface ResponsiveHeroPhotoConfig {
  mobile: HeroPhotoSettings;
  desktop: HeroPhotoSettings;
}

export const HERO_PHOTO_STORAGE_KEY = 'yusuf_hero_photo_v2';

export function getDefaultHeroPhotoConfig(): ResponsiveHeroPhotoConfig {
  return {
    mobile: {
      stageHeightPct: 95,
      fgScalePct: 98,
      fgOffsetYPct: 0,
      bgScalePct: 100,
      bgOffsetYPct: 0,
      bgBrightnessPct: 89,
      bgBlurPx: 0,
    },
    desktop: {
      stageHeightPct: 96,
      fgScalePct: 100,
      fgOffsetYPct: 0,
      bgScalePct: 100,
      bgOffsetYPct: 0,
      bgBrightnessPct: 76,
      bgBlurPx: 0,
    },
  };
}

export function clampHeroPhotoSettings(
  partial: Partial<HeroPhotoSettings> | undefined,
  fallback: HeroPhotoSettings
): HeroPhotoSettings {
  const safeNum = (val: unknown, min: number, max: number, def: number): number => {
    if (typeof val !== 'number' || !Number.isFinite(val)) return def;
    return Math.round(clamp(val, min, max));
  };

  return {
    stageHeightPct: safeNum(partial?.stageHeightPct, 60, 100, fallback.stageHeightPct),
    fgScalePct: safeNum(partial?.fgScalePct, 65, 140, fallback.fgScalePct),
    fgOffsetYPct: safeNum(partial?.fgOffsetYPct, -25, 25, fallback.fgOffsetYPct),
    bgScalePct: safeNum(partial?.bgScalePct, 65, 140, fallback.bgScalePct),
    bgOffsetYPct: safeNum(partial?.bgOffsetYPct, -25, 25, fallback.bgOffsetYPct),
    bgBrightnessPct: safeNum(partial?.bgBrightnessPct, 30, 110, fallback.bgBrightnessPct),
    bgBlurPx: safeNum(partial?.bgBlurPx, 0, 16, fallback.bgBlurPx),
  };
}

export function parseHeroPhotoConfig(raw: string | null): ResponsiveHeroPhotoConfig {
  const defaults = getDefaultHeroPhotoConfig();
  if (!raw) return defaults;
  try {
    const parsed = JSON.parse(raw) as Partial<ResponsiveHeroPhotoConfig>;
    return {
      mobile: clampHeroPhotoSettings(parsed.mobile, defaults.mobile),
      desktop: clampHeroPhotoSettings(parsed.desktop, defaults.desktop),
    };
  } catch {
    return defaults;
  }
}

export function formatHeroPhotoSummary(
  mode: HeroViewportMode,
  settings: HeroPhotoSettings
): string {
  return `[${mode}] Portrait: ${settings.fgScalePct}% (Y: ${settings.fgOffsetYPct}%) | Background: ${settings.bgScalePct}% (Y: ${settings.bgOffsetYPct}%) | Frame: ${settings.stageHeightPct}% | Light: ${settings.bgBrightnessPct}% | Blur: ${settings.bgBlurPx}px`;
}
