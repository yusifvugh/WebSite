import type { FurqanEntry, Language } from '../utils/furqanSearch';

export type ProjectCategory = 'all' | 'app' | 'library' | 'database';

export interface ProjectItem {
  id: string;
  category: Exclude<ProjectCategory, 'all'>;
  index: string;
  year: string;
  status: Record<Language, string>;
  title: Record<Language, string>;
  subtitle: Record<Language, string>;
  summary: Record<Language, string>;
  architecture: Record<Language, string[]>;
  stack: string[];
  metrics: {
    label: Record<Language, string>;
    value: string;
  }[];
  hasInteractiveDemo?: boolean;
  codeSnippet: string;
}

export const TECH_STACK = [
  { id: 'flutter', label: 'Flutter' },
  { id: 'dart', label: 'Dart' },
  { id: 'android', label: 'Android' },
  { id: 'typescript', label: 'TypeScript' },
  { id: 'sqlite', label: 'SQLite' },
  { id: 'github', label: 'GitHub' },
];

export const FURQAN_SAMPLE_ENTRIES: FurqanEntry[] = [
  {
    id: '1:1',
    surahNumber: 1,
    ayahNumber: 1,
    surahAr: 'الفاتحة',
    surahEn: 'Al-Fatihah',
    textUthmani: 'بِسْمِ ٱللَّهِ ٱلرَّحْمَـٰنِ ٱلرَّحِيمِ',
    translationEn: 'In the name of Allah, the Entirely Merciful, the Especially Merciful.',
    root: 'س م و · أ ل ه · ر ح م',
    juz: 1,
  },
  {
    id: '2:2',
    surahNumber: 2,
    ayahNumber: 2,
    surahAr: 'البقرة',
    surahEn: 'Al-Baqarah',
    textUthmani: 'ذَٰلِكَ ٱلْكِتَـٰبُ لَا رَيْبَ ۛ فِيهِ ۛ هُدًى لِّلْمُتَّقِينَ',
    translationEn: 'This is the Book about which there is no doubt, a guidance for those conscious of Allah.',
    root: 'ك ت ب · ر ي ب · ه د ي',
    juz: 1,
  },
  {
    id: '2:255',
    surahNumber: 2,
    ayahNumber: 255,
    surahAr: 'البقرة',
    surahEn: 'Al-Baqarah',
    textUthmani: 'ٱللَّهُ لَآ إِلَـٰهَ إِلَّا هُوَ ٱلْحَىُّ ٱلْقَيُّومُ',
    translationEn: 'Allah - there is no deity except Him, the Ever-Living, the Sustainer of all existence.',
    root: 'ح ي ي · ق و م',
    juz: 3,
  },
  {
    id: '24:35',
    surahNumber: 24,
    ayahNumber: 35,
    surahAr: 'النور',
    surahEn: 'An-Nur',
    textUthmani: 'ٱللَّهُ نُورُ ٱلسَّمَـٰوَٰتِ وَٱلْأَرْضِ',
    translationEn: 'Allah is the Light of the heavens and the earth.',
    root: 'ن و ر · س م و · أ ر ض',
    juz: 18,
  },
  {
    id: '55:13',
    surahNumber: 55,
    ayahNumber: 13,
    surahAr: 'الرحمن',
    surahEn: 'Ar-Rahman',
    textUthmani: 'فَبِأَىِّ ءَالَآءِ رَبِّكُمَا تُكَذِّبَانِ',
    translationEn: 'So which of the favors of your Lord would you deny?',
    root: 'أ ل و · ر ب ب · ك ذ ب',
    juz: 27,
  },
  {
    id: '112:1',
    surahNumber: 112,
    ayahNumber: 1,
    surahAr: 'الإخلاص',
    surahEn: 'Al-Ikhlas',
    textUthmani: 'قُلْ هُوَ ٱللَّهُ أَحَدٌ',
    translationEn: 'Say, He is Allah, who is One.',
    root: 'ق و ل · أ ح د',
    juz: 30,
  },
];

export const PROJECTS: ProjectItem[] = [
  {
    id: 'al-furqan-app',
    category: 'app',
    index: '01',
    year: '2026',
    status: {
      ar: 'مكتمل وجاهز للنشر',
      en: 'Completed',
    },
    title: {
      ar: 'تطبيق الفرقان',
      en: 'Al-Furqan Application',
    },
    subtitle: {
      ar: 'قارئ قرآني متكامل بلا تشتيت · تلاوة وتفسير دون اتصال',
      en: "Qur'an App · Offline Recitation & Tafsir",
    },
    summary: {
      ar: 'تجربة قراءة وتدبر مصممة بهدوء بصري كامل وبنية محلية سريعة، تدعم القراءة الليلية المريحة للعين، مزامنة التلاوة، والانتقال الفوري بين السور والأجزاء والآيات بدون تأخير.',
      en: 'An architectural reading and reflection experience engineered for visual calm and sub-frame responsiveness, with adaptive dark typography, audio-verse sync, and instant offline navigation.',
    },
    architecture: {
      ar: [
        'محرك عرض نصوص عثمانية فائق الوضوح مع ضبط دقيق للمسافات وتدرج السطوع في الوضع الداكن.',
        'إدارة حالة محلية كاملة لحفظ مواضع القراءة، الملاحظات، والختمات دون الاعتماد على الشبكة.',
        'مزامنة صوتية دقيقة على مستوى الآية مع تخزين ذكي للتلاوات الصوتية.',
      ],
      en: [
        'Crisp Uthmani script rendering pipeline calibrated for zero-glare OLED dark reading.',
        'Local-first reading state preserving bookmarks, reflection notes, and khatmah progress offline.',
        'Ayah-level audio timestamp synchronization with intelligent offline recitation caching.',
      ],
    },
    stack: ['Flutter', 'Dart', 'Al-Furqan SDK', 'SQLite', 'Offline Audio'],
    metrics: [
      { label: { ar: 'زمن الفتح البارد', en: 'Cold Start' }, value: '< 380ms' },
      { label: { ar: 'العمل دون إنترنت', en: 'Offline Coverage' }, value: '100%' },
    ],
    codeSnippet: `final session = await FurqanReader.open(
  surah: 24,
  ayah: 35,
  script: ScriptType.uthmani,
  theme: ReaderTheme.obsidianCalm,
);`,
  },
  {
    id: 'al-furqan-library',
    category: 'library',
    index: '02',
    year: '2026',
    status: {
      ar: 'حزمة مكتملة للنشر',
      en: 'Release Ready',
    },
    title: {
      ar: 'مكتبة الفرقان البرمجية',
      en: 'Al-Furqan Core Library',
    },
    subtitle: {
      ar: 'مكتبة معيارية لمعالجة النصوص القرآنية والبحث',
      en: 'Modular SDK for Quranic Parsing, Normalization & Search',
    },
    summary: {
      ar: 'حزمة برمجية موثقة بالكامل تفصل منطق التحليل والبحث اللغوي عن واجهة المستخدم. تدعم تجريد التشكيل الذكي، تحليل مراجع الآيات، وحساب الأرباع والأحزاب بدقة حتمية.',
      en: 'A strictly typed, modular SDK decoupling Quranic text processing from UI layers. Provides diacritic-insensitive Arabic normalization, verse reference parsing, and deterministic juz/hizb indexing.',
    },
    architecture: {
      ar: [
        'خوارزمية توحيد الحروف العربية وتجريد التشكيل للبحث الفوري دون أخطاء إملائية شائعة.',
        'محلل مراجع ذكي يقبل صيغ مثل (2:255) أو اسم السورة بالعربية والإنجليزية.',
        'صفر اعتماديات خارجية في النواة الأساسية لضمان سرعة البناء والتوافق التام.',
      ],
      en: [
        'Arabic orthography normalizer stripping harakat and unifying Alef/Teh Marbuta variants.',
        'Deterministic verse reference parser supporting numeric citations (2:255) and bilingual titles.',
        'Zero runtime dependencies in the core package for minimal bundle footprint.',
      ],
    },
    stack: ['Dart / TypeScript', 'Open Source', 'Unit Tested', 'Unicode Arabic'],
    metrics: [
      { label: { ar: 'حجم الحزمة المضغوط', en: 'Gzipped Size' }, value: '4.2 KB' },
      { label: { ar: 'تغطية الاختبارات', en: 'Test Coverage' }, value: '98%' },
    ],
    hasInteractiveDemo: true,
    codeSnippet: `import { normalizeArabic, parseVerseRef } from '@yusuf/furqan-core';

const ref = parseVerseRef('2:255'); // { surah: 2, ayah: 255 }
const clean = normalizeArabic('بِسْمِ ٱللَّهِ'); // 'بسم الله'`,
  },
  {
    id: 'al-furqan-database',
    category: 'database',
    index: '03',
    year: '2026',
    status: {
      ar: 'مهيكلة ومفهرسة بالكامل',
      en: 'Indexed & Ready',
    },
    title: {
      ar: 'قاعدة بيانات الفرقان',
      en: 'Al-Furqan Relational Database',
    },
    subtitle: {
      ar: 'قاعدة بيانات مفهرسة بالكامل مع بحث نصي فوري FTS5',
      en: 'Pre-Indexed Schema · FTS5 Full-Text & Root Morphology Engine',
    },
    summary: {
      ar: 'بنية بيانات محكمة تجمع السور والآيات، الجذور اللغوية، التفسير المربوط، والبيانات المرجعية في حزمة SQLite محسّنة تستجيب لاستعلامات البحث النصي الكامل في أجزاء من الثانية.',
      en: 'A compact, pre-indexed relational and FTS5 SQLite database uniting Uthmani & Imlaei scripts, triliteral roots, page/juz mappings, and aligned tafsir editions in a single portable artifact.',
    },
    architecture: {
      ar: [
        'جداول علائقية معيارية مع فهارس مركبة للسورة والآية والصفحة والجزء والربع.',
        'فهرس بحث نصي كامل (FTS5) منفصل للنص المجرّد مع الحفاظ على العرض العثماني الأصلي.',
        'بناء حتمي والتحقق من التكامل عبر بصمات SHA-256 قبل النشر.',
      ],
      en: [
        'Normalized relational tables with composite indexes on surah, ayah, mushaf page, and juz.',
        'Dual-column FTS5 virtual table indexing normalized text while returning verified Uthmani script.',
        'Deterministic build pipeline with SHA-256 integrity verification prior to distribution.',
      ],
    },
    stack: ['SQLite', 'FTS5', 'Schema Migrations', 'SHA-256 Verified'],
    metrics: [
      { label: { ar: 'زمن الاستعلام', en: 'Query Latency' }, value: '< 12ms' },
      { label: { ar: 'الآيات المفهرسة', en: 'Indexed Ayahs' }, value: '6,236' },
    ],
    hasInteractiveDemo: true,
    codeSnippet: `SELECT s.name_ar, a.ayah_number, a.text_uthmani
FROM ayahs_fts f
JOIN ayahs a ON a.id = f.rowid
JOIN surahs s ON s.number = a.surah_number
WHERE ayahs_fts MATCH 'نور*' LIMIT 10;`,
  },
];

export const ENGINEERING_PRINCIPLES = [
  {
    index: '01',
    title: {
      ar: 'تطوير تطبيقات الموبايل والويب',
      en: 'Cross-Platform & Full-Stack Craft',
    },
    description: {
      ar: 'بناء تطبيقات Flutter سريعة الاستجابة وأنظمة ويب كاملة بواجهات داكنة دقيقة وتجربة مستخدم خالية من التعقيد.',
      en: 'Shipping 60fps Flutter mobile apps paired with clean full-stack TypeScript architectures and resilient offline-first sync.',
    },
    tags: 'Flutter · Dart · TypeScript',
  },
  {
    index: '02',
    title: {
      ar: 'قواعد البيانات المحلية والبحث الفوري',
      en: 'Local-First Data & FTS5 Search',
    },
    description: {
      ar: 'تصميم مخططات SQLite وفهارس FTS5 عالية الأداء تعمل فوراً دون انتظار الشبكة أو التضحية بتكامل البيانات.',
      en: 'Designing compact SQLite schemas and FTS5 indexes that deliver sub-12ms lookups entirely offline with deterministic integrity.',
    },
    tags: 'SQLite · FTS5 · Deterministic Indexing',
  },
  {
    index: '03',
    title: {
      ar: 'هندسة النصوص العربية والمكتبات',
      en: 'Arabic Typography & Open Libraries',
    },
    description: {
      ar: 'معالجة دقيقة للنصوص العثمانية والإملائية، تجريد التشكيل، وبناء مكتبات معيارية نظيفة قابلة لإعادة الاستخدام.',
      en: 'Precision handling of Uthmani Unicode glyphs, diacritic normalization, and zero-dependency parsing libraries.',
    },
    tags: 'Unicode · Parsing · Open Source',
  },
  {
    index: '04',
    title: {
      ar: 'التصميم المينيماليست وطبقات العمق',
      en: 'Spatial Depth & Minimalist Motion',
    },
    description: {
      ar: 'دمج الصور الشخصية في الواجهة بشكل كامل مع طبقات عمق ثلاثية وتأثيرات بصرية ناعمة تخدم القراءة والتركيز.',
      en: 'Seamless full-bleed photographic integration, multi-plane depth parallax, and GPU-composited transitions without visual clutter.',
    },
    tags: 'Depth Parallax · Film Grain · WCAG AA',
  },
];

export const UI_COPY = {
  brand: {
    ar: 'يوسف',
    en: 'Yusuf',
  },
  nav: {
    home: { ar: 'الرئيسية', en: 'Home' },
    about: { ar: 'نبذة', en: 'About' },
    projects: { ar: 'الفرقان', en: 'Projects' },
    tech: { ar: 'التقنيات', en: 'Tech' },
    contact: { ar: 'تواصل', en: 'Contact' },
  },
  ctaTop: {
    ar: 'الفرقان · Releases',
    en: 'Al-Furqan Repo',
  },
  hero: {
    availability: {
      ar: 'متاح لفرص العمل والمشاريع',
      en: 'Available for opportunities',
    },
    motto: {
      ar: 'فكرة · برمجة · ابتكار',
      en: 'Dream · Code · Innovate',
    },
    portraitFirst: 'Youssef',
    roleHighlight: {
      ar: 'Flutter',
      en: 'Flutter',
    },
    roleRest: {
      ar: 'ومطور Full-Stack',
      en: '& Full-Stack Developer',
    },
    lead: {
      ar: 'أبني تطبيقات هادئة وسريعة، وأنهيت للتو تطوير تطبيق الفرقان مع مكتبته البرمجية وقاعدة بياناته المفهرسة استعداداً لإطلاقها.',
      en: 'Building innovative solutions, crafting quiet offline-first apps, and launching the Al-Furqan application, library, and indexed database.',
    },
    primaryCta: {
      ar: 'استكشف مشاريعي',
      en: 'View My Projects',
    },
    secondaryCta: {
      ar: 'نبذة عني',
      en: 'About Me',
    },
    techLabel: {
      ar: 'التقنيات التي أعمل بها',
      en: 'Technologies I Work With',
    },
    spotlightTitle: {
      ar: 'الفرقان',
      en: 'Al-Furqan',
    },
    spotlightStatus: {
      ar: 'مكتمل',
      en: 'Completed',
    },
    spotlightSub: {
      ar: 'تطبيق القرآن والمكتبة والداتا بيز',
      en: "Qur'an App, Library & DB",
    },
    scrollDown: {
      ar: 'مرّر للأسفل',
      en: 'Scroll Down',
    },
  },
  about: {
    heading: {
      ar: 'من التأسيس إلى الإطلاق',
      en: 'From Architecture to Release',
    },
    body: {
      ar: 'أركز على بناء برمجيات عملية تبدأ بقاعدة بيانات نظيفة ومنطق مفصول وقابل للاختبار، ثم تتجسد في واجهة هادئة وسريعة. منظومة الفرقان هي أحدث أعمالي المتكاملة: تطبيق قراءة وتدبر، مكتبة معالجة نصوص عربية، وقاعدة بيانات محلية مفهرسة بالكامل.',
      en: 'I build software from the data layer upward—starting with deterministic schemas, modular parsing libraries, and clean test suites before shaping calm, dark minimalist interfaces. The Al-Furqan ecosystem brings all three together into one cohesive release.',
    },
    metrics: [
      { value: '03', label: { ar: 'إصدارات جاهزة للنشر', en: 'Core Releases Ready' } },
      { value: '114', label: { ar: 'سورة مفهرسة بالكامل', en: 'Surahs Indexed' } },
      { value: '< 12ms', label: { ar: 'زمن البحث المحلي', en: 'Local Query Latency' } },
      { value: '6,236', label: { ar: 'آية بنص عثماني موثق', en: 'Verified Ayahs' } },
    ],
  },
  ecosystem: {
    heading: {
      ar: 'منظومة الفرقان والمشاريع',
      en: 'Selected Work · Al-Furqan Ecosystem',
    },
    subheading: {
      ar: 'ثلاثة مكونات متكاملة انتهى تطويرها وجاهزة للنشر: التطبيق، المكتبة، وقاعدة البيانات.',
      en: 'Three cohesive pillars built from scratch and prepared for public release: application, core SDK, and indexed database.',
    },
    filters: {
      all: { ar: 'الكل', en: 'All' },
      app: { ar: 'التطبيق', en: 'App' },
      library: { ar: 'المكتبة', en: 'Library' },
      database: { ar: 'قاعدة البيانات', en: 'Database' },
    },
    openCase: {
      ar: 'استعراض التفاصيل والتجربة',
      en: 'Inspect Architecture',
    },
  },
  craft: {
    heading: {
      ar: 'المجالات والتقنيات',
      en: 'Engineering & Tech Stack',
    },
    subheading: {
      ar: 'المبادئ والأدوات التي اعتمدت عليها في بناء الفرقان وكل مشروع أعمل عليه.',
      en: 'Core architectural standards and tools applied across Al-Furqan and every system I ship.',
    },
  },
  demo: {
    title: {
      ar: 'تجربة حية لمحرك مكتبة وقاعدة بيانات الفرقان',
      en: 'Live Al-Furqan Library & Database Lookup',
    },
    placeholder: {
      ar: 'ابحث بدون تشكيل مثل: نور، الرحمن، أو اكتب مرجع مثل 2:255',
      en: 'Search without diacritics (e.g. نور, الرحمن) or cite 2:255',
    },
    noResults: {
      ar: 'لا توجد نتائج مطابقة في العينة التجريبية. جرّب "2:255" أو "نور" أو "الفاتحة".',
      en: 'No matching entries in the sample index. Try "2:255", "Al-Fatihah", or "نور".',
    },
  },
  contact: {
    heading: {
      ar: 'لنعمل معاً',
      en: 'Let’s Work Together',
    },
    subheading: {
      ar: 'متاح للمشاريع الهندسية، تطوير تطبيقات Flutter، وبناء أنظمة البيانات السريعة.',
      en: 'Available for Flutter & full-stack engineering, architectural consulting, and collaborations.',
    },
    emailLabel: {
      ar: 'البريد المباشر',
      en: 'Direct Email',
    },
    copyEmail: {
      ar: 'نسخ البريد',
      en: 'Copy Email',
    },
    copiedEmail: {
      ar: 'تم النسخ',
      en: 'Copied',
    },
    form: {
      nameLabel: { ar: 'الاسم', en: 'Name' },
      namePlaceholder: { ar: 'اسمك الكامل', en: 'Your name' },
      emailLabel: { ar: 'البريد الإلكتروني', en: 'Email' },
      emailPlaceholder: { ar: 'name@example.com', en: 'name@example.com' },
      messageLabel: { ar: 'الرسالة', en: 'Message' },
      messagePlaceholder: {
        ar: 'أخبرني عن مشروعك أو فكرتك...',
        en: 'Tell me about your project or inquiry...',
      },
      submit: { ar: 'إرسال الرسالة', en: 'Send Message' },
      successTitle: { ar: 'تم استلام رسالتك بنجاح', en: 'Message recorded' },
      successBody: {
        ar: 'شكراً لتواصلك. تم حفظ رسالتك محلياً ويمكنك إرسال رسالة أخرى في أي وقت.',
        en: 'Thank you for reaching out. Your inquiry has been saved cleanly.',
      },
      recentNotes: { ar: 'الرسائل المرسلة', en: 'Sent Inquiries' },
    },
  },
  footer: {
    rights: {
      ar: '© 2026 يوسف · مطور Flutter و Full-Stack',
      en: '© 2026 Yusuf · Flutter & Full-Stack Developer',
    },
    backToTop: {
      ar: 'العودة للأعلى',
      en: 'Back to Top',
    },
  },
} as const;
