import test from 'node:test';
import assert from 'node:assert/strict';
import {
  clamp,
  lerp,
  normalizePointerOffset,
  computeDepthLayers,
} from './depthMath';
import {
  normalizeArabic,
  parseVerseRef,
  searchFurqanEntries,
  validateContactForm,
} from './furqanSearch';
import { FURQAN_SAMPLE_ENTRIES } from '../data/portfolioData';
import {
  clampHeroPhotoSettings,
  formatHeroPhotoSummary,
  getDefaultHeroPhotoConfig,
  parseHeroPhotoConfig,
} from './heroPhotoTuning';

test('clamp constrains values to bounds', () => {
  assert.equal(clamp(5, -1, 1), 1);
  assert.equal(clamp(-5, -1, 1), -1);
  assert.equal(clamp(0.4, -1, 1), 0.4);
});

test('lerp interpolates smoothly toward target', () => {
  assert.equal(lerp(0, 10, 0.5), 5);
  assert.equal(lerp(10, 20, 0), 10);
  assert.equal(lerp(10, 20, 1), 20);
});

test('normalizePointerOffset centers and clamps coordinates', () => {
  const rect = { left: 100, top: 200, width: 400, height: 500 };
  assert.deepEqual(normalizePointerOffset(300, 450, rect), { x: 0, y: 0 });
  assert.deepEqual(normalizePointerOffset(500, 700, rect), { x: 1, y: 1 });
  assert.deepEqual(normalizePointerOffset(0, 0, rect), { x: -1, y: -1 });
});

test('computeDepthLayers produces opposing background/foreground parallax with scale protection', () => {
  const layers = computeDepthLayers({ x: 1, y: -0.5, intensity: 1 });
  assert.ok(layers.background.tx < 0, 'background shifts subtly opposite cursor');
  assert.ok(layers.foreground.tx > 0, 'foreground shifts with cursor');
  assert.ok(
    layers.foreground.scale > layers.background.scale,
    'foreground scales slightly larger than background to prevent ghosting'
  );
  assert.ok(
    Math.abs(layers.midground.tx) > Math.abs(layers.foreground.tx),
    'sandwiched midground travels smoothly behind foreground'
  );
});

test('computeDepthLayers zeroes motion when reducedMotion is enabled', () => {
  const layers = computeDepthLayers({ x: 0.8, y: 0.9, reducedMotion: true });
  assert.equal(layers.background.tx, 0);
  assert.equal(layers.foreground.tx, 0);
  assert.equal(layers.tilt.rotateX, 0);
  assert.equal(layers.tilt.rotateY, 0);
});

test('normalizeArabic strips diacritics and normalizes Alef variants', () => {
  assert.equal(normalizeArabic('بِسْمِ ٱللَّهِ'), 'بسم الله');
  assert.equal(normalizeArabic('أَحَدٌ'), 'احد');
  assert.equal(normalizeArabic('الفَاتِحَة'), 'الفاتحه');
});

test('parseVerseRef parses valid surah and ayah citations', () => {
  assert.deepEqual(parseVerseRef('2:255'), { surah: 2, ayah: 255 });
  assert.deepEqual(parseVerseRef('112'), { surah: 112, ayah: undefined });
  assert.equal(parseVerseRef('0:1'), null);
  assert.equal(parseVerseRef('115:1'), null);
  assert.equal(parseVerseRef('hello'), null);
});

test('searchFurqanEntries finds Arabic text without diacritics and English surah names', () => {
  const byCite = searchFurqanEntries(FURQAN_SAMPLE_ENTRIES, '2:255');
  assert.equal(byCite.length, 1);
  assert.equal(byCite[0].id, '2:255');

  const byArabic = searchFurqanEntries(FURQAN_SAMPLE_ENTRIES, 'نور السماوات');
  assert.equal(byArabic.length, 1);
  assert.equal(byArabic[0].id, '24:35');

  const byEnglish = searchFurqanEntries(FURQAN_SAMPLE_ENTRIES, 'Ikhlas');
  assert.equal(byEnglish.length, 1);
  assert.equal(byEnglish[0].id, '112:1');
});

test('validateContactForm rejects empty or invalid submissions and accepts valid ones', () => {
  const invalid = validateContactForm({ name: 'A', email: 'bad', message: 'short' }, 'en');
  assert.equal(invalid.valid, false);
  assert.ok(invalid.errors.name);
  assert.ok(invalid.errors.email);
  assert.ok(invalid.errors.message);

  const valid = validateContactForm(
    { name: 'Ahmed', email: 'ahmed@example.com', message: 'Interested in collaborating on Al-Furqan.' },
    'en'
  );
  assert.equal(valid.valid, true);
  assert.deepEqual(valid.errors, {});
});

test('heroPhotoTuning provides expected defaults, clamps bounds, and parses JSON safely', () => {
  const defaults = getDefaultHeroPhotoConfig();
  assert.equal(defaults.mobile.stageHeightPct, 95);
  assert.equal(defaults.desktop.stageHeightPct, 96);
  assert.equal(defaults.mobile.fgScalePct, 98);
  assert.equal(defaults.mobile.bgScalePct, 100);
  assert.equal(defaults.mobile.bgBrightnessPct, 89);

  const clamped = clampHeroPhotoSettings(
    { fgScalePct: 999, bgScalePct: 10, stageHeightPct: 20, bgBlurPx: 99 },
    defaults.mobile
  );
  assert.equal(clamped.fgScalePct, 140);
  assert.equal(clamped.bgScalePct, 65);
  assert.equal(clamped.stageHeightPct, 60);
  assert.equal(clamped.bgBlurPx, 16);

  const fallback = parseHeroPhotoConfig('{invalid-json');
  assert.deepEqual(fallback, defaults);

  const parsed = parseHeroPhotoConfig(
    JSON.stringify({ mobile: { fgScalePct: 92, bgScalePct: 112 } })
  );
  assert.equal(parsed.mobile.fgScalePct, 92);
  assert.equal(parsed.mobile.bgScalePct, 112);
  assert.equal(parsed.desktop.stageHeightPct, 96);

  const summary = formatHeroPhotoSummary('mobile', parsed.mobile);
  assert.ok(summary.includes('Portrait: 92%'));
  assert.ok(summary.includes('Background: 112%'));
});
