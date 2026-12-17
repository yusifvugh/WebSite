export type Language = 'ar' | 'en';

export interface FurqanEntry {
  id: string;
  surahNumber: number;
  ayahNumber: number;
  surahAr: string;
  surahEn: string;
  textUthmani: string;
  translationEn: string;
  root: string;
  juz: number;
}

export interface ContactFormInput {
  name: string;
  email: string;
  message: string;
}

export interface ContactValidationResult {
  valid: boolean;
  errors: Partial<Record<keyof ContactFormInput, string>>;
}

export function normalizeArabic(input: string, expandDaggerAlef = false): string {
  const prepared = expandDaggerAlef ? input.replace(/\u0670/g, 'ا') : input;
  return prepared
    .replace(/[\u064B-\u065F\u0670\u06D6-\u06ED\u0640]/g, '')
    .replace(/[أإآٱ]/g, 'ا')
    .replace(/ة/g, 'ه')
    .replace(/ى/g, 'ي')
    .replace(/\s+/g, ' ')
    .trim();
}

export function parseVerseRef(query: string): { surah: number; ayah?: number } | null {
  const trimmed = query.trim();
  const match = /^(\d{1,3})(?::(\d{1,3}))?$/.exec(trimmed);
  if (!match) return null;
  const surah = Number(match[1]);
  if (surah < 1 || surah > 114) return null;
  const ayah = match[2] !== undefined ? Number(match[2]) : undefined;
  if (ayah !== undefined && (ayah < 1 || ayah > 286)) return null;
  return { surah, ayah };
}

export function searchFurqanEntries(entries: FurqanEntry[], query: string): FurqanEntry[] {
  const trimmed = query.trim();
  if (!trimmed) return entries;

  const ref = parseVerseRef(trimmed);
  if (ref) {
    return entries.filter((entry) => {
      if (entry.surahNumber !== ref.surah) return false;
      if (ref.ayah !== undefined) return entry.ayahNumber === ref.ayah;
      return true;
    });
  }

  const normalizedQueryAr = normalizeArabic(trimmed);
  const lowerQueryEn = trimmed.toLowerCase();

  return entries.filter((entry) => {
    const arTextCompact = normalizeArabic(entry.textUthmani, false);
    const arTextExpanded = normalizeArabic(entry.textUthmani, true);
    const arSurah = normalizeArabic(entry.surahAr);
    const arRoot = normalizeArabic(entry.root);

    return (
      (normalizedQueryAr.length > 0 &&
        (arTextCompact.includes(normalizedQueryAr) ||
          arTextExpanded.includes(normalizedQueryAr) ||
          arSurah.includes(normalizedQueryAr) ||
          arRoot.includes(normalizedQueryAr))) ||
      entry.surahEn.toLowerCase().includes(lowerQueryEn) ||
      entry.translationEn.toLowerCase().includes(lowerQueryEn)
    );
  });
}

export function validateContactForm(
  input: ContactFormInput,
  lang: Language
): ContactValidationResult {
  const errors: Partial<Record<keyof ContactFormInput, string>> = {};
  const name = input.name.trim();
  const email = input.email.trim();
  const message = input.message.trim();

  if (name.length < 2) {
    errors.name =
      lang === 'ar'
        ? 'يرجى إدخال اسمك الكامل (حرفين على الأقل).'
        : 'Please enter your name (at least 2 characters).';
  }

  if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
    errors.email =
      lang === 'ar'
        ? 'يرجى إدخال بريد إلكتروني صحيح.'
        : 'Please enter a valid email address.';
  }

  if (message.length < 10) {
    errors.message =
      lang === 'ar'
        ? 'يرجى كتابة تفاصيل الرسالة (10 أحرف على الأقل).'
        : 'Please write at least 10 characters in your message.';
  }

  return {
    valid: Object.keys(errors).length === 0,
    errors,
  };
}
