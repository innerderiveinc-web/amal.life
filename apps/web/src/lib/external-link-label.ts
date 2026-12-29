/**
 * Honest labels for external book links and Arabic evidence strings.
 *
 * Deep check 2026-12-29: many Shamela links are unverified (sequential
 * ID runs, duplicates), 27 entries fall back to a site homepage, and
 * Archive.org links are search pages. UI must therefore never claim an
 * external link "opens the book / complete edition" unless the data
 * carries an explicit verified flag. Search/homepage links are labelled
 * as search ("Shamela par talash").
 *
 * Defensive by design: every flag below is optional, so data files may
 * add `verified` / `linkVerified` / `isSearch` / `kind` later without
 * breaking this helper. With no flags present, classification falls
 * back to the URL shape alone.
 */

export interface ExternalLinkLike {
  url?: string | null;
  name?: string | null;
  /** Any of these being true is the only way a link may be presented
   *  as opening the (verified) book. */
  verified?: boolean;
  linkVerified?: boolean;
  isVerified?: boolean;
  verifiedEdition?: boolean;
  editionVerified?: boolean;
  /** Explicit search-page markers from data, if ever added. */
  isSearch?: boolean;
  searchOnly?: boolean;
  kind?: string;
  linkKind?: string;
}

export type ExternalLinkKind = 'verified' | 'search' | 'homepage' | 'unverified';

export interface ExternalLinkLabels {
  kind: ExternalLinkKind;
  site: string;
  en: string;
  urdu: string;
  arabic: string;
  roman: string;
}

function siteName(url: string, name?: string | null): string {
  const u = url.toLowerCase();
  if (u.includes('shamela.ws')) return 'Shamela';
  if (u.includes('archive.org')) return 'Archive.org';
  if (u.includes('sunnah.com')) return 'Sunnah.com';
  if (u.includes('quran.com')) return 'Quran.com';
  if (u.includes('dawateislami')) return 'Maktaba-tul-Madina';
  if (name && /shamela/i.test(name)) return 'Shamela';
  if (name && /archive/i.test(name)) return 'Archive.org';
  return 'External site';
}

export function classifyExternalLink(link: ExternalLinkLike): ExternalLinkKind {
  const anyLink = link as Record<string, unknown>;
  if (
    link.verified === true ||
    link.linkVerified === true ||
    link.isVerified === true ||
    link.verifiedEdition === true ||
    link.editionVerified === true ||
    anyLink.verifiedExternal === true
  ) {
    return 'verified';
  }
  const kind = String(link.kind || link.linkKind || '').toLowerCase();
  if (link.isSearch === true || link.searchOnly === true || kind.includes('search')) {
    return 'search';
  }
  const url = String(link.url || '');
  if (!url) return 'unverified';
  let path = '';
  let search = '';
  try {
    const parsed = new URL(url);
    path = parsed.pathname || '/';
    search = parsed.search || '';
  } catch {
    path = url;
  }
  const lower = url.toLowerCase();
  if (
    lower.includes('/search') ||
    lower.includes('search?') ||
    lower.includes('?q=') ||
    lower.includes('&q=') ||
    lower.includes('advancedsearch') ||
    /[?&](query|keyword|search)=/.test(lower)
  ) {
    return 'search';
  }
  // Site root (e.g. https://shamela.ws) is a homepage fallback, not an
  // edition of this book — present it as a place to search.
  if ((path === '/' || path === '') && !search) return 'homepage';
  return 'unverified';
}

export function externalLinkLabels(link: ExternalLinkLike): ExternalLinkLabels {
  const kind = classifyExternalLink(link);
  const site = siteName(String(link.url || ''), link.name);
  if (kind === 'verified') {
    return {
      kind,
      site,
      en: `Open the book on ${site} (verified link)`,
      urdu: `${site} پر کتاب کھولیں (تصدیق شدہ لنک)`,
      arabic: `فتح الكتاب على ${site} (رابط موثق)`,
      roman: `${site} par kitab kholein (tasdeeq-shuda link)`,
    };
  }
  if (kind === 'search' || kind === 'homepage') {
    return {
      kind,
      site,
      en: `Search on ${site} (search page — not a direct link to this book)`,
      urdu: `${site} پر تلاش کریں (تلاش کا صفحہ — اس کتاب کا براہِ راست لنک نہیں)`,
      arabic: `البحث على ${site} (صفحة بحث — ليس رابطاً مباشراً لهذا الكتاب)`,
      roman: `${site} par talash (search — is kitab ka makhsoos link nahi, wahan talash karein)`,
    };
  }
  return {
    kind,
    site,
    en: `${site} link (unverified — may not open this book; search and check the edition)`,
    urdu: `${site} لنک (غیر تصدیق شدہ — یہ کتاب کھلنا یقینی نہیں؛ تلاش کر کے نسخہ دیکھیں)`,
    arabic: `رابط ${site} (غير موثق — قد لا يفتح هذا الكتاب؛ ابحث وتحقق من الطبعة)`,
    roman: `${site} link (ghair-tasdeeq-shuda — kitab khulna yaqeeni nahi, talash karke nuskha tasdeeq karein)`,
  };
}

/**
 * Women's (NIS) chapters: the `arabicMatn` / `arabicEvidence` string is
 * a citation ("صحیح البخاری، حدیث رقم ۳"), not Arabic book text
 * (36/36 in the deep check). Such strings must be labelled
 * "Hawala (citation)", never "Arabic matn".
 */
export function isCitationLikeArabic(
  text: string | null | undefined,
  workId?: string | null
): boolean {
  const value = String(text || '').trim();
  if (!value) return false;
  const words = value.split(/\s+/).filter(Boolean).length;
  const citationPattern =
    /(حدیث رقم|حديث رقم|رقم الحديث|صحیح البخاری|صحيح البخاري|صحیح مسلم|صحيح مسلم|سنن |جامع الترمذی|جامع الترمذي|hadith\s*(no|number|#)|no\.\s*\d+)/i;
  if (citationPattern.test(value) && words <= 20) return true;
  const isWomens = !!workId && /NIS/i.test(workId);
  if (isWomens && words <= 20) return true;
  return false;
}

export interface ArabicEvidenceLabels {
  isCitation: boolean;
  en: string;
  urdu: string;
  arabic: string;
  roman: string;
}

export function arabicEvidenceLabels(
  text: string | null | undefined,
  workId?: string | null
): ArabicEvidenceLabels {
  if (isCitationLikeArabic(text, workId)) {
    return {
      isCitation: true,
      en: 'Hawala (citation) — Arabic matn is not in-app for this lesson',
      urdu: 'حوالہ (citation) — اس سبق کا عربی متن ایپ میں نہیں ہے',
      arabic: 'الإحالة (مرجع) — النص العربي غير متوفر في التطبيق لهذا الدرس',
      roman: 'Hawala (citation) — is sabaq ka Arabic matn app mein nahi hai',
    };
  }
  return {
    isCitation: false,
    en: 'Arabic matn (selected excerpt — not the complete book)',
    urdu: 'عربی متن (منتخب اقتباس — مکمل کتاب نہیں)',
    arabic: 'النص العربي (مقتطف مختار — ليس الكتاب الكامل)',
    roman: 'Arabic matn (muntakhab excerpt — mukammal kitab nahi)',
  };
}
