/**
 * AMAL OS Web — Ask search helpers (pure, no imports).
 *
 * 1. Roman Urdu keyword layer: maps common Roman Urdu terms to the
 *    English / transliteration / Urdu-Arabic script terms that actually
 *    occur in the in-app corpus (classical chapter titles, Urdu
 *    translations, Arabic matn, English synopses, wisdom cards), so a
 *    Roman Urdu question can match sourced excerpts already in the app.
 *    This layer adds NO new quotes, references or grades — it only
 *    widens matching over existing attributed material.
 * 2. Evidence hygiene: catalogue introductions ("Kitab taaruf") and
 *    app tool/calculator results are never quote-level evidence and
 *    must never be presented as a hawala (reference).
 */

/** Roman Urdu / transliteration variants -> corpus terms. */
export const ROMAN_URDU_KEYWORDS: Record<string, string[]> = {
  sabr: ['patience', 'patient', 'perseverance', 'صبر'],
  istiqamah: ['steadfastness', 'steadfast', 'uprightness', 'استقامت', 'istiqamat'],
  istiqamat: ['steadfastness', 'steadfast', 'uprightness', 'استقامت', 'istiqamah'],
  namaz: ['salah', 'prayer', 'نماز', 'صلا'],
  salah: ['namaz', 'prayer', 'نماز', 'صلا'],
  salat: ['salah', 'namaz', 'prayer', 'نماز', 'صلا'],
  wudu: ['ablution', 'وضو', 'wuzu'],
  wuzu: ['wudu', 'ablution', 'وضو'],
  ghusl: ['ritual bath', 'bathing', 'غسل'],
  taharah: ['purification', 'purity', 'طہارت', 'taharat'],
  taharat: ['taharah', 'purification', 'purity', 'طہارت'],
  paaki: ['purity', 'purification', 'پاکی', 'طہارت'],
  roza: ['fasting', 'sawm', 'روزہ', 'صوم'],
  rozay: ['fasting', 'sawm', 'روزہ', 'صوم'],
  sawm: ['fasting', 'roza', 'روزہ', 'صوم'],
  zakat: ['zakaat', 'almsgiving', 'زکو', 'زکات'],
  zakaat: ['zakat', 'almsgiving', 'زکو', 'زکات'],
  sadqa: ['charity', 'sadaqah', 'صدقہ'],
  sadaqah: ['charity', 'sadqa', 'صدقہ'],
  hajj: ['pilgrimage', 'حج'],
  umrah: ['umra', 'pilgrimage', 'عمرہ'],
  hijrat: ['hijrah', 'migration', 'emigration', 'ہجرت'],
  hijrah: ['hijrat', 'migration', 'emigration', 'ہجرت'],
  seerat: ['sirah', 'seerah', 'sirat', 'biography', 'سیرت'],
  sirah: ['seerat', 'seerah', 'sirat', 'biography', 'سیرت'],
  seerah: ['seerat', 'sirah', 'sirat', 'biography', 'سیرت'],
  sirat: ['seerat', 'sirah', 'seerah', 'biography', 'سیرت'],
  madina: ['madinah', 'medina', 'مدینہ'],
  madinah: ['madina', 'medina', 'مدینہ'],
  medina: ['madinah', 'madina', 'مدینہ'],
  makkah: ['makkah', 'mecca', 'مکہ'],
  makka: ['makkah', 'mecca', 'مکہ'],
  iman: ['faith', 'belief', 'ایمان'],
  taqwa: ['piety', 'god-consciousness', 'تقوی', 'تقویٰ'],
  shukr: ['gratitude', 'thankfulness', 'شکر'],
  dua: ['supplication', 'invocation', 'دعا'],
  quran: ['qur\'an', 'koran', 'قرآن'],
  hadith: ['hadees', 'tradition', 'حدیث'],
  hadees: ['hadith', 'tradition', 'حدیث'],
  walidain: ['parents', 'mother', 'father', 'والدین'],
  rizq: ['sustenance', 'provision', 'livelihood', 'رزق'],
  maut: ['death', 'dying', 'موت'],
  akhirah: ['hereafter', 'afterlife', 'آخرت', 'aakhirat'],
  aakhirat: ['akhirah', 'hereafter', 'afterlife', 'آخرت'],
  jannat: ['paradise', 'heaven', 'جنت'],
  jahannam: ['hell', 'hellfire', 'جہنم'],
  gunah: ['sins', 'sinful', 'گناہ'],
  tauba: ['repentance', 'tawbah', 'توبہ'],
  taubah: ['repentance', 'tawbah', 'tauba', 'توبہ'],
  tawbah: ['repentance', 'tauba', 'توبہ'],
  istighfar: ['seeking forgiveness', 'forgiveness', 'استغفار'],
  khushu: ['humility in prayer', 'concentration', 'خشوع'],
  niyyah: ['intention', 'نیت', 'niyat'],
  niyat: ['niyyah', 'intention', 'نیت'],
  ikhlas: ['sincerity', 'اخلاص'],
  tawakkul: ['reliance', 'trust in allah', 'توکل'],
  akhlaq: ['character', 'manners', 'اخلاق'],
  huqooq: ['rights', 'huquq', 'حقوق'],
  huquq: ['rights', 'huqooq', 'حقوق'],
  masjid: ['mosque', 'مسجد'],
  jummah: ['jumu\'ah', 'friday', 'جمعہ', 'juma'],
  juma: ['jumu\'ah', 'friday', 'جمعہ', 'jummah'],
  ramzan: ['ramadan', 'رمضان'],
  ramadan: ['ramzan', 'رمضان'],
  eid: ['festival'],
  nikah: ['marriage', 'نکاح'],
  miras: ['inheritance', 'virasat', 'میراث', 'وراثت'],
  virasat: ['inheritance', 'miras', 'وراثت'],
  halal: ['lawful', 'permissible', 'حلال'],
  haram: ['unlawful', 'forbidden', 'حرام'],
  riba: ['usury', 'interest', 'sood', 'ربا', 'سود'],
  sood: ['riba', 'usury', 'interest', 'سود'],
  qarz: ['debt', 'loan', 'قرض'],
  yateem: ['orphan', 'یتیم'],
  miskeen: ['poor', 'needy', 'مسکین'],
  humsaya: ['neighbour', 'neighbor', 'ہمسایہ', 'padosi'],
  padosi: ['neighbour', 'neighbor', 'پڑوسی', 'humsaya'],
  gheebat: ['backbiting', 'غیبت'],
  jhoot: ['lying', 'falsehood', 'جھوٹ'],
  ghussa: ['anger', 'غصہ'],
  hasad: ['envy', 'jealousy', 'حسد'],
  takabbur: ['arrogance', 'pride', 'تکبر'],
  riya: ['showing off', 'ostentation'],
  shirk: ['polytheism', 'شرک'],
  tawheed: ['tawhid', 'monotheism', 'توحید', 'tauheed'],
  tauheed: ['tawhid', 'tawheed', 'monotheism', 'توحید'],
  aqeedah: ['creed', 'aqidah', 'عقیدہ'],
  fiqh: ['jurisprudence', 'فقہ'],
  sunnah: ['sunnat', 'prophetic practice', 'سنت'],
  sunnat: ['sunnah', 'prophetic practice', 'سنت'],
  sahaba: ['companions', 'sahabah', 'صحابہ'],
  awliya: ['saints', 'اولیاء'],
  tasawwuf: ['sufism', 'spirituality', 'تصوف'],
  zikr: ['dhikr', 'remembrance', 'ذکر'],
  dhikr: ['zikr', 'remembrance', 'ذکر'],
  tasbih: ['dhikr', 'remembrance', 'تسبیح', 'tasbeeh'],
  tasbeeh: ['tasbih', 'dhikr', 'remembrance', 'تسبیح'],
  durood: ['salawat', 'blessings upon the prophet', 'درود'],
  barkat: ['barakah', 'blessing', 'برکت'],
  barakah: ['barkat', 'blessing', 'برکت'],
  maghfirat: ['forgiveness', 'مغفرت'],
  fazeelat: ['virtue', 'excellence', 'فضیلت'],
  ahkam: ['rulings', 'احکام'],
  masail: ['issues', 'rulings', 'مسائل'],
  ghazwa: ['expedition', 'battle', 'غزوہ', 'ghazawat'],
  ghazawat: ['expeditions', 'battles', 'غزوات'],
  miraj: ['ascension', 'معراج', "mi'raj"],
  wiladat: ['birth', 'nativity', 'ولادت'],
  wafat: ['demise', 'death', 'وفات'],
  qabar: ['grave', 'قبر'],
  barzakh: ['barzakh', 'برزخ'],
  qayamat: ['day of judgement', 'resurrection', 'قیامت'],
  hisab: ['accountability', 'reckoning', 'حساب'],
  ilm: ['knowledge', 'علم'],
  amal: ['action', 'deeds', 'عمل'],
  dil: ['heart'],
  nafs: ['soul', 'self', 'نفس'],
  shaitan: ['satan', 'devil', 'شیطان'],
  farishta: ['angel', 'فرشتہ'],
};

/** Roman Urdu question/function words that carry no topic signal. */
export const ASK_STOP_WORDS = new Set([
  'and', 'the', 'for', 'with', 'from', 'this', 'that', 'what', 'how', 'who',
  'why', 'are', 'was', 'not', 'you', 'your', 'about', 'can', 'does', 'did',
  'had', 'have', 'is', 'in', 'of', 'on', 'at', 'to', 'by', 'an', 'as',
  'ki', 'ka', 'ke', 'ko', 'se', 'mein', 'par', 'hai', 'hain', 'ho', 'aur',
  'kya', 'kyun', 'kise', 'kab', 'hui', 'hua', 'hue', 'kaise', 'kahan',
  'kaun', 'kon', 'batao', 'bataein', 'batayen', 'chahiye', 'wala', 'wali',
  'bhi', 'hi', 'to', 'na', 'ne', 'tha', 'thi', 'the', 'karna', 'karne',
  'karke', 'hota', 'hoti', 'hote', 'raha', 'rahi', 'gaya', 'gayi', 'liye',
  'bare', 'baare', 'mutalliq', 'hawala', 'hawale', 'sawal', 'jawab',
]);

export function isAskStopWord(token: string): boolean {
  return ASK_STOP_WORDS.has(token);
}

/** All corpus terms a query token should match against (token first). */
export function expandTokenVariants(token: string): string[] {
  const mapped = ROMAN_URDU_KEYWORDS[token] || [];
  return Array.from(new Set([token, ...mapped]));
}

export interface ExpandedToken {
  token: string;
  variants: string[];
}

export function expandQueryTokens(tokens: string[]): ExpandedToken[] {
  return tokens.map((token) => ({ token, variants: expandTokenVariants(token) }));
}

/** True when any variant occurs in already-normalized text. */
export function variantsMatchText(variants: string[], normalizedText: string): boolean {
  if (!normalizedText) return false;
  return variants.some((v) => v.length >= 2 && normalizedText.includes(v));
}

/**
 * English expansion of a query, for retrying the seed-evidence API whose
 * passages are English/Arabic: e.g. "Sabr aur Istiqamah" -> "patience
 * steadfastness". Returns '' when nothing expands.
 */
export function englishExpansionQuery(tokens: string[]): string {
  const terms: string[] = [];
  for (const token of tokens) {
    const mapped = ROMAN_URDU_KEYWORDS[token];
    if (mapped && mapped[0]) terms.push(mapped[0]);
  }
  return Array.from(new Set(terms)).join(' ');
}

/* ------------------------------------------------------------------ */
/* Evidence hygiene                                                    */
/* ------------------------------------------------------------------ */

const GENERIC_SOURCE_LABELS = new Set([
  '',
  'canonical',
  'canonical corpus',
  'verified',
  'verified citation',
  'corpus',
  'reference',
  'unknown',
  'n/a',
]);

/** Categories that are app features, never evidence/hawala. */
const TOOL_CATEGORIES = new Set(['TOOL', 'CALCULATOR', 'APP', 'UTILITY']);

function cleanText(value: unknown): string {
  return typeof value === 'string' ? value.trim() : '';
}

function specificLabel(value: unknown): string {
  const text = cleanText(value);
  return GENERIC_SOURCE_LABELS.has(text.toLowerCase()) ? '' : text;
}

/** True for app tool/calculator results (e.g. the Tasbih counter). */
export function isToolOrAppResult(item: any): boolean {
  if (!item || typeof item !== 'object') return false;
  const category = cleanText(item.category || item.sourceType).toUpperCase();
  if (TOOL_CATEGORIES.has(category)) return true;
  const id = cleanText(item.id).toLowerCase();
  return id.startsWith('tool-') || id.startsWith('calc-');
}

/** True for catalogue introduction snippets ("Kitab taaruf"), not quotes. */
export function isCatalogueIntroItem(item: any): boolean {
  if (!item || typeof item !== 'object') return false;
  return item.kind === 'catalogue-intro' || item.isCatalogueSnippet === true;
}

/**
 * A result is only shown as evidence when it carries actual quoted text
 * AND a named source/reference. Empty quotes, generic labels such as
 * "Canonical", catalogue introduction snippets, app tool/calculator
 * results, and explicitly low-relevance results are never evidence.
 */
export function isDisplayableEvidence(item: any): boolean {
  if (!item || typeof item !== 'object') return false;
  if (isToolOrAppResult(item)) return false;
  if (isCatalogueIntroItem(item)) return false;
  const quote =
    cleanText(item.translatedText) ||
    cleanText(item.translation) ||
    cleanText(item.text) ||
    cleanText(item.arabicText);
  if (quote.length < 3) return false;
  const source =
    specificLabel(item.reference) ||
    specificLabel(item.sourceType) ||
    specificLabel(item.source);
  if (!source) return false;
  const score = item.relevanceScore ?? item.score;
  if (typeof score === 'number' && score <= 0) return false;
  if (typeof item.confidence === 'number' && item.confidence > 0 && item.confidence < 0.25) {
    return false;
  }
  return true;
}
