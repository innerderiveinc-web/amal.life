/**
 * AMAL OS — Modular Classical Books & Spiritual Liturgies Dataset
 * 
 * Re-architected modular facade:
 * - Full individual chapter datasets decomposed into apps/web/src/data/chapters/{workId}.json
 * - Canonical types unified in classical-chapters-types.ts
 * - Zero breaking changes for existing UI reader components
 * - Strictly adhering to Ahl al-Sunnah wal-Jama'ah (Sawad al-A'zam)
 */

export * from './classical-chapters-types';
import { ClassicalBookWithChapters, ClassicalChapter, LocalPdfRecord } from './classical-chapters-types';
export { CLASSICAL_BOOKS_CHAPTERS } from './chapters';
import { CLASSICAL_BOOKS_CHAPTERS } from './chapters';
import { sanitizeBookChapters } from './chapter-sanitize';
import { FULLTEXT_BOOKS } from '../lib/fulltext-manifest';

/**
 * Exact-ID chapter lookup only (2026-12-29 trust fix).
 * Title-substring aliasing was removed: it served another book's text under
 * titles such as Tafsir al-Qurtubi (Quran chapters), Mafatih al-Ghayb
 * (Futuh al-Ghayb), Al-Bahr al-Ra'iq (Kanz al-Daqaiq) and the Risalah
 * entries (Muwatta). A book with no chapter file of its own returns null
 * and the UI shows the honest "Sirf Taaruf" state.
 */
export function getBookChapters(
  workId: string,
  _titleArabic?: string,
  _titleTransliterated?: string,
  _author?: string,
  _discipline?: string
): ClassicalBookWithChapters | null {
  return CLASSICAL_BOOKS_CHAPTERS[workId] || null;
}

/** Honest per-book content state for badges. */
export type BookContentState =
  | 'MUKAMMAL_MATN'
  | 'JUZWI_MATN'
  | 'MUNTAKHAB_ASBAAQ'
  | 'SIRF_TAARUF';
export function getBookContentState(workId: string): BookContentState {
  if (workId === 'CANON-QUR-001') return 'MUKAMMAL_MATN'; // 114 surahs in Quran reader
  // Real full text placed as lazy JSON (lib/fulltext-manifest.ts);
  // pilot: CANON-SIR-MADARIJ, Juzwi Matn, Jild 1 ~99%.
  const fullText = FULLTEXT_BOOKS[workId];
  if (fullText) return fullText.badge;
  return CLASSICAL_BOOKS_CHAPTERS[workId] ? 'MUNTAKHAB_ASBAAQ' : 'SIRF_TAARUF';
}
export const BOOK_CONTENT_STATE_LABEL: Record<BookContentState, string> = {
  MUKAMMAL_MATN: 'Mukammal Matn',
  // Pilot-specific scope label; generalise when a second Juzwi book lands
  // (per-book scope lives in FULLTEXT_BOOKS[].coverageLabel).
  JUZWI_MATN: 'Juzwi Matn (Jild 1 mukammal)',
  MUNTAKHAB_ASBAAQ: 'Muntakhab Asbaaq',
  SIRF_TAARUF: 'Sirf Taaruf — muntakhab asbaaq jald',
};

/**
 * In-app chapter count per book, for cards/badges so thin depth is
 * visible (e.g. "Muntakhab Asbaaq · 1 chapter"). Derived from the
 * sanitised chapter map; CANON-QUR-001 counts its 114 surahs.
 * Non-catalogue chapter files (e.g. CANON-FIQ-002, a Quduri
 * duplicate) are present in the raw map but must be intersected
 * with catalogue IDs by count consumers — see
 * getBookContentStateCounts below.
 */
export function getBookChapterCount(workId: string): number {
  if (workId === 'CANON-QUR-001') return 114;
  return CLASSICAL_BOOKS_CHAPTERS[workId]?.chapters.length ?? 0;
}

export const BOOK_CHAPTER_COUNTS: Record<string, number> = Object.fromEntries(
  Object.entries(CLASSICAL_BOOKS_CHAPTERS).map(([id, book]) => [
    id,
    id === 'CANON-QUR-001' ? 114 : book.chapters.length,
  ])
);

/**
 * Badge counts derived from data for a given catalogue ID list.
 * Catalogue is 167 entries; with the Madarij Vol. 1 full-text pilot
 * (2026-12-30) the split is 1 Mukammal / 1 Juzwi / 98 Muntakhab /
 * 67 Sirf Taaruf (44 + 23 candidates) = 167.
 * (The former 100/43 claim counted CANON-FIQ-002, not in catalogue.)
 */
export function getBookContentStateCounts(catalogueIds: string[]): {
  mukammal: number;
  juzwi: number;
  muntakhab: number;
  sirfTaaruf: number;
  total: number;
} {
  let mukammal = 0;
  let juzwi = 0;
  let muntakhab = 0;
  let sirfTaaruf = 0;
  for (const id of catalogueIds) {
    const state = getBookContentState(id);
    if (state === 'MUKAMMAL_MATN') mukammal += 1;
    else if (state === 'JUZWI_MATN') juzwi += 1;
    else if (state === 'MUNTAKHAB_ASBAAQ') muntakhab += 1;
    else sirfTaaruf += 1;
  }
  return { mukammal, juzwi, muntakhab, sirfTaaruf, total: catalogueIds.length };
}

const runtimeChaptersCache = new Map<string, ClassicalBookWithChapters>();

/**
 * High-performance runtime lazy-loader for classical chapters.
 * Fetches decoupled /data/chapters/${workId}.json on demand, preventing client bundle bloat.
 * Falls back seamlessly to in-memory bundled edition if offline or during initial hydration.
 */
export async function fetchBookChapters(
  workId: string,
  titleArabic?: string,
  titleTransliterated?: string,
  author?: string,
  discipline?: string
): Promise<ClassicalBookWithChapters | null> {
  if (runtimeChaptersCache.has(workId)) {
    return runtimeChaptersCache.get(workId)!;
  }

  // Only fetch the public copy for books that have their own bundled
  // chapter file; otherwise a stale public JSON could serve wrong-book text.
  if (typeof window !== 'undefined' && CLASSICAL_BOOKS_CHAPTERS[workId]) {
    try {
      const res = await fetch(`/data/chapters/${workId}.json`);
      if (res.ok) {
        const data = (await res.json()) as ClassicalBookWithChapters;
        if (data && data.workId === workId && Array.isArray(data.chapters) && data.chapters.length > 0) {
          runtimeChaptersCache.set(workId, data);
          return data;
        }
      }
    } catch {
      // Gracefully fall back to bundled editions
    }
  }

  const bundled = getBookChapters(workId, titleArabic, titleTransliterated, author, discipline);
  if (bundled) {
    runtimeChaptersCache.set(workId, bundled);
  }
  return bundled;
}


/**
 * External source links per catalogue entry (all 167).
 * These are EXTERNAL links, not AMAL-verified editions. The 71 former
 * Shamela deep links were unverified (36 in sequential-ID runs, one ID
 * on two books) and were replaced 2026-12-29 with honest Archive.org
 * search links labelled "external search" — search pages, not a
 * specific edition. Remaining named links are Sunnah.com/Quran.com
 * collection pages and Maktaba-tul-Madina book pages, still external
 * and not edition-verified by AMAL.
 */
export const EXTERNAL_SOURCE_LINKS: Record<string, { url: string; name: string }> = {
  // Wave 1
  'CANON-QUR-001': { url: "https://quran.com", name: "Quran.com (external link)" },
  'CANON-HAD-001': { url: "https://sunnah.com/bukhari", name: "Sunnah.com (Sahih al-Bukhari)" },
  'CANON-HAD-002': { url: "https://sunnah.com/muslim", name: "Sunnah.com (Sahih Muslim)" },
  'CANON-HAD-003': { url: "https://sunnah.com/abudawud", name: "Sunnah.com (Sunan Abi Dawud)" },
  'CANON-HAD-004': { url: "https://sunnah.com/tirmidhi", name: "Sunnah.com (Jami al-Tirmidhi)" },
  'CANON-HAD-005': { url: "https://sunnah.com/nasai", name: "Sunnah.com (Sunan al-Nasa'i)" },
  'CANON-HAD-006': { url: "https://sunnah.com/ibnmajah", name: "Sunnah.com (Sunan Ibn Majah)" },
  'CANON-HAD-007': { url: "https://sunnah.com/malik", name: "Sunnah.com (Muwatta Malik)" },
  'CANON-HAD-008': { url: "https://sunnah.com/ahmad", name: "Sunnah.com (Musnad Ahmad)" },
  'CANON-TAF-001': { url: "https://archive.org/search?query=Tafsir+al+Tabari", name: "Archive.org par talash — external search, kisi makhsoos edition ka link nahi (Tafsir al Tabari)" },
  'CANON-TAF-002': { url: "https://archive.org/search?query=Tafsir+Ibn+Kathir", name: "Archive.org par talash — external search, kisi makhsoos edition ka link nahi (Tafsir Ibn Kathir)" },
  'CANON-TAF-003': { url: "https://archive.org/search?query=Tafsir+al+Qurtubi", name: "Archive.org par talash — external search, kisi makhsoos edition ka link nahi (Tafsir al Qurtubi)" },
  'CANON-TAF-004': { url: "https://archive.org/search?query=Tafsir+al+Baydawi", name: "Archive.org par talash — external search, kisi makhsoos edition ka link nahi (Tafsir al Baydawi)" },
  'CANON-FIQ-HAN-001': { url: "https://archive.org/search?query=Al+Hidayah+fi+Sharh+al+Bidayah", name: "Archive.org par talash — external search, kisi makhsoos edition ka link nahi (Al Hidayah fi Sharh al Bidayah)" },
  'CANON-FIQ-HAN-002': { url: "https://archive.org/search?query=Mukhtasar+al+Quduri", name: "Archive.org par talash — external search, kisi makhsoos edition ka link nahi (Mukhtasar al Quduri)" },
  'CANON-FIQ-HAN-003': { url: "https://archive.org/search?query=Hashiyat+Ibn+Abidin+Radd+al+Muhtar", name: "Archive.org par talash — external search, kisi makhsoos edition ka link nahi (Hashiyat Ibn Abidin Radd al Muhtar)" },
  'CANON-FIQ-MAL-001': { url: "https://archive.org/search?query=Al+Mudawwanah+al+Kubra", name: "Archive.org par talash — external search, kisi makhsoos edition ka link nahi (Al Mudawwanah al Kubra)" },
  'CANON-FIQ-MAL-002': { url: "https://archive.org/search?query=Al+Risalah+al+Qayrawaniyyah", name: "Archive.org par talash — external search, kisi makhsoos edition ka link nahi (Al Risalah al Qayrawaniyyah)" },
  'CANON-FIQ-MAL-003': { url: "https://archive.org/search?query=Mukhtasar+Khalil", name: "Archive.org par talash — external search, kisi makhsoos edition ka link nahi (Mukhtasar Khalil)" },
  'CANON-FIQ-SHA-001': { url: "https://archive.org/search?query=Kitab+al+Umm+Imam+al+Shafi%27i", name: "Archive.org par talash — external search, kisi makhsoos edition ka link nahi (Kitab al Umm Imam al Shafi'i)" },
  'CANON-FIQ-SHA-002': { url: "https://archive.org/search?query=Minhaj+al+Talibin+Imam+al+Nawawi", name: "Archive.org par talash — external search, kisi makhsoos edition ka link nahi (Minhaj al Talibin Imam al Nawawi)" },
  'CANON-FIQ-HNB-001': { url: "https://archive.org/search?query=al+mughni+ibn+qudamah", name: "Archive.org par talash — external search, kisi makhsoos edition ka link nahi (Al-Mughni - Ibn Qudamah)" },
  'CANON-FIQ-HNB-002': { url: "https://archive.org/search?query=Zad+al+Mustaqni%27", name: "Archive.org par talash — external search, kisi makhsoos edition ka link nahi (Zad al Mustaqni')" },
  'CANON-SIR-001': { url: "https://archive.org/search?query=Sirat+Ibn+Hisham", name: "Archive.org par talash — external search, kisi makhsoos edition ka link nahi (Sirat Ibn Hisham)" },
  'CANON-SHM-001': { url: "https://sunnah.com/shamail", name: "Sunnah.com (Al-Shama'il al-Muhammadiyyah)" },
  'CANON-SIR-002': { url: "https://archive.org/search?query=Al+Bidayah+wan+Nihayah", name: "Archive.org par talash — external search, kisi makhsoos edition ka link nahi (Al Bidayah wan Nihayah)" },
  'CANON-SIR-003': { url: "https://archive.org/search?query=Al+Shifa+bi+Ta%27rif+Huquq+al+Mustafa", name: "Archive.org par talash — external search, kisi makhsoos edition ka link nahi (Al Shifa bi Ta'rif Huquq al Mustafa)" },
  'CANON-TAZ-001': { url: "https://archive.org/search?query=Ihya+%27Ulum+al+Din+Imam+al+Ghazali", name: "Archive.org par talash — external search, kisi makhsoos edition ka link nahi (Ihya 'Ulum al Din Imam al Ghazali)" },
  'CANON-TAZ-002': { url: "https://archive.org/search?query=ghunyat+talibeen", name: "Archive.org par talash — external search, kisi makhsoos edition ka link nahi (Al-Ghuniyah - Shaykh Abdul Qadir Jilani)" },
  'CANON-TAZ-003': { url: "https://archive.org/search?query=al+risalah+al+qushayriyyah", name: "Archive.org par talash — external search, kisi makhsoos edition ka link nahi (Al-Risalah al-Qushayriyyah)" },
  'CANON-TAZ-004': { url: "https://archive.org/search?query=Al+Hikam+al+Ata%27iyyah", name: "Archive.org par talash — external search, kisi makhsoos edition ka link nahi (Al Hikam al Ata'iyyah)" },

  // Wave 2
  'CANON-SHR-001': { url: "https://archive.org/search?query=Fath+al+Bari+Sharh+Sahih+al+Bukhari", name: "Archive.org par talash — external search, kisi makhsoos edition ka link nahi (Fath al Bari Sharh Sahih al Bukhari)" },
  'CANON-SHR-002': { url: "https://archive.org/search?query=Al+Minhaj+Sharh+Sahih+Muslim+Al+Nawawi", name: "Archive.org par talash — external search, kisi makhsoos edition ka link nahi (Al Minhaj Sharh Sahih Muslim Al Nawawi)" },
  'CANON-SHR-003': { url: "https://archive.org/search?query=Mirqat+al+Mafatih+Mulla+Ali+al+Qari", name: "Archive.org par talash — external search, kisi makhsoos edition ka link nahi (Mirqat al Mafatih Mulla Ali al Qari)" },
  'CANON-SHR-004': { url: "https://archive.org/search?query=Sharh+Ma%27ani+al+Athar+Imam+al+Tahawi", name: "Archive.org par talash — external search, kisi makhsoos edition ka link nahi (Sharh Ma'ani al Athar Imam al Tahawi)" },
  'CANON-TAF-005': { url: "https://archive.org/search?query=Tafsir+al+Jalalayn", name: "Archive.org par talash — external search, kisi makhsoos edition ka link nahi (Tafsir al Jalalayn)" },
  'CANON-TAF-006': { url: "https://archive.org/search?query=Ma%27alim+al+Tanzil+Imam+al+Baghawi", name: "Archive.org par talash — external search, kisi makhsoos edition ka link nahi (Ma'alim al Tanzil Imam al Baghawi)" },
  'CANON-TAF-007': { url: "https://archive.org/search?query=Mafatih+al+Ghayb+Fakhr+al+Din+al+Razi", name: "Archive.org par talash — external search, kisi makhsoos edition ka link nahi (Mafatih al Ghayb Fakhr al Din al Razi)" },
  'CANON-TAF-008': { url: "https://archive.org/search?query=Ruh+al+Ma%27ani+Al+Alusi", name: "Archive.org par talash — external search, kisi makhsoos edition ka link nahi (Ruh al Ma'ani Al Alusi)" },
  'CANON-FIQ-HAN-004': { url: "https://archive.org/search?query=Bada%27i+al+Sana%27i+Al+Kasani", name: "Archive.org par talash — external search, kisi makhsoos edition ka link nahi (Bada'i al Sana'i Al Kasani)" },
  'CANON-FIQ-HAN-005': { url: "https://archive.org/search?query=Al+Bahr+al+Ra%27iq+Ibn+Nujaym", name: "Archive.org par talash — external search, kisi makhsoos edition ka link nahi (Al Bahr al Ra'iq Ibn Nujaym)" },
  'CANON-FIQ-MAL-004': { url: "https://archive.org/search?query=Bidayat+al+Mujtahid+Ibn+Rushd", name: "Archive.org par talash — external search, kisi makhsoos edition ka link nahi (Bidayat al Mujtahid Ibn Rushd)" },
  'CANON-FIQ-MAL-005': { url: "https://archive.org/search?query=Al+Tamhid+Ibn+Abd+al+Barr", name: "Archive.org par talash — external search, kisi makhsoos edition ka link nahi (Al Tamhid Ibn Abd al Barr)" },
  'CANON-FIQ-SHA-003': { url: "https://archive.org/search?query=Al+Majmu%27+Sharh+al+Muhadhdhab+Al+Nawawi", name: "Archive.org par talash — external search, kisi makhsoos edition ka link nahi (Al Majmu' Sharh al Muhadhdhab Al Nawawi)" },
  'CANON-FIQ-HNB-003': { url: "https://archive.org/search?query=Kashshaf+al+Qina%27+Al+Buhuti", name: "Archive.org par talash — external search, kisi makhsoos edition ka link nahi (Kashshaf al Qina' Al Buhuti)" },
  'CANON-SIR-004': { url: "https://archive.org/search?query=al+rawd+al+unuf+suhayli", name: "Archive.org par talash — external search, kisi makhsoos edition ka link nahi (Al-Rawd al-Unuf - Al-Suhayli)" },
  'CANON-SIR-005': { url: "https://archive.org/search?query=dalail+al+nubuwwah+bayhaqi", name: "Archive.org par talash — external search, kisi makhsoos edition ka link nahi (Dala'il al-Nubuwwah - Al-Bayhaqi)" },
  'CANON-SIR-006': { url: "https://archive.org/search?query=Al+Mawahib+al+Ladunniyyah+Al+Qastallani", name: "Archive.org par talash — external search, kisi makhsoos edition ka link nahi (Al Mawahib al Ladunniyyah Al Qastallani)" },
  'CANON-SIR-MADARIJ': { url: "https://archive.org/search?query=MadarijUnNabuwatUrduComplete", name: "Archive.org par talash — external search, kisi makhsoos edition ka link nahi (Madarij-un-Nubuwwah - Shaykh Abd al-Haqq Muhaddith Dehlawi)" },
  'CANON-TAZ-005': { url: "https://archive.org/search?query=futuh+al+ghayb+jilani", name: "Archive.org par talash — external search, kisi makhsoos edition ka link nahi (Futuh al-Ghayb - Shaykh Abdul Qadir Jilani)" },
  'CANON-TAZ-006': { url: "https://archive.org/search?query=Qut+al+Qulub+Abu+Talib+al+Makki", name: "Archive.org par talash — external search, kisi makhsoos edition ka link nahi (Qut al Qulub Abu Talib al Makki)" },
  'CANON-TAZ-007': { url: "https://archive.org/search?query=Awarif+al+Ma%27arif+Al+Suhrawardi", name: "Archive.org par talash — external search, kisi makhsoos edition ka link nahi (Awarif al Ma'arif Al Suhrawardi)" },
  'CANON-TAZ-008': { url: "https://archive.org/search?query=Hilyat+al+Awliya+Abu+Nu%27aym", name: "Archive.org par talash — external search, kisi makhsoos edition ka link nahi (Hilyat al Awliya Abu Nu'aym)" },
  'CANON-TAZ-009': { url: "https://archive.org/search?query=masnavi+rumi+complete", name: "Archive.org par talash — external search, kisi makhsoos edition ka link nahi (Masnavi Ma'navi - Mawlana Rumi)" },

  // Wave 3
  'CANON-MST-001': { url: "https://archive.org/search?query=Muqaddimat+Ibn+al+Salah", name: "Archive.org par talash — external search, kisi makhsoos edition ka link nahi (Muqaddimat Ibn al Salah)" },
  'CANON-MST-002': { url: "https://archive.org/search?query=Nuzhat+al+Nazar+Ibn+Hajar", name: "Archive.org par talash — external search, kisi makhsoos edition ka link nahi (Nuzhat al Nazar Ibn Hajar)" },
  'CANON-MST-003': { url: "https://archive.org/search?query=Tadrib+al+Rawi+Al+Suyuti", name: "Archive.org par talash — external search, kisi makhsoos edition ka link nahi (Tadrib al Rawi Al Suyuti)" },
  'CANON-MST-004': { url: "https://archive.org/search?query=Al+Jawahir+al+Mukallalah+Al+Sakhawi", name: "Archive.org par talash — external search, kisi makhsoos edition ka link nahi (Al Jawahir al Mukallalah Al Sakhawi)" },
  'CANON-USL-001': { url: "https://archive.org/search?query=Al+Risalah+Imam+al+Shafi%27i", name: "Archive.org par talash — external search, kisi makhsoos edition ka link nahi (Al Risalah Imam al Shafi'i)" },
  'CANON-USL-002': { url: "https://archive.org/search?query=Al+Mustasfa+Imam+al+Ghazali", name: "Archive.org par talash — external search, kisi makhsoos edition ka link nahi (Al Mustasfa Imam al Ghazali)" },
  'CANON-USL-003': { url: "https://archive.org/search?query=Al+Burhan+Imam+al+Haramayn+al+Juwayni", name: "Archive.org par talash — external search, kisi makhsoos edition ka link nahi (Al Burhan Imam al Haramayn al Juwayni)" },
  'CANON-USL-004': { url: "https://archive.org/search?query=Al+Muwafaqat+Imam+al+Shatibi", name: "Archive.org par talash — external search, kisi makhsoos edition ka link nahi (Al Muwafaqat Imam al Shatibi)" },
  'CANON-QWD-001': { url: "https://archive.org/search?query=Al+Ashbah+wa+al+Naza%27ir+Ibn+Nujaym+al+Hanafi", name: "Archive.org par talash — external search, kisi makhsoos edition ka link nahi (Al Ashbah wa al Naza'ir Ibn Nujaym al Hanafi)" },
  'CANON-QWD-002': { url: "https://archive.org/search?query=Al+Ashbah+wa+al+Naza%27ir+Al+Suyuti+al+Shafi%27i", name: "Archive.org par talash — external search, kisi makhsoos edition ka link nahi (Al Ashbah wa al Naza'ir Al Suyuti al Shafi'i)" },
  'CANON-QWD-003': { url: "https://archive.org/search?query=Qawa%27id+al+Ahkam+Izz+al+Din+ibn+%27Abd+al+Salam", name: "Archive.org par talash — external search, kisi makhsoos edition ka link nahi (Qawa'id al Ahkam Izz al Din ibn 'Abd al Salam)" },
  'CANON-AQD-001': { url: "https://archive.org/search?query=Al+Aqidah+al+Tahawiyyah", name: "Archive.org par talash — external search, kisi makhsoos edition ka link nahi (Al Aqidah al Tahawiyyah)" },
  'CANON-AQD-002': { url: "https://archive.org/search?query=fiqh+akbar+abu+hanifa", name: "Archive.org par talash — external search, kisi makhsoos edition ka link nahi (Al-Fiqh al-Akbar - Abu Hanifah)" },
  'CANON-AQD-003': { url: "https://archive.org/search?query=Al+Ibanah+Abu+al+Hasan+al+Ash%27ari", name: "Archive.org par talash — external search, kisi makhsoos edition ka link nahi (Al Ibanah Abu al Hasan al Ash'ari)" },
  'CANON-AQD-004': { url: "https://archive.org/search?query=Kitab+al+Tawhid+Al+Maturidi", name: "Archive.org par talash — external search, kisi makhsoos edition ka link nahi (Kitab al Tawhid Al Maturidi)" },
  'CANON-AQD-005': { url: "https://archive.org/search?query=Jawharat+al+Tawhid+Al+Laqqani", name: "Archive.org par talash — external search, kisi makhsoos edition ka link nahi (Jawharat al Tawhid Al Laqqani)" },
  'CANON-HAD-009': { url: "https://archive.org/search?query=Al+Sunan+al+Kubra+Al+Bayhaqi", name: "Archive.org par talash — external search, kisi makhsoos edition ka link nahi (Al Sunan al Kubra Al Bayhaqi)" },
  'CANON-HAD-010': { url: "https://archive.org/search?query=Sahih+Ibn+Khuzaymah", name: "Archive.org par talash — external search, kisi makhsoos edition ka link nahi (Sahih Ibn Khuzaymah)" },
  'CANON-HAD-011': { url: "https://archive.org/search?query=Sahih+Ibn+Hibban", name: "Archive.org par talash — external search, kisi makhsoos edition ka link nahi (Sahih Ibn Hibban)" },
  'CANON-HAD-012': { url: "https://archive.org/search?query=Al+Mustadrak+Al+Hakim+al+Nisapuri", name: "Archive.org par talash — external search, kisi makhsoos edition ka link nahi (Al Mustadrak Al Hakim al Nisapuri)" },
  'CANON-HIS-002': { url: "https://archive.org/search?query=Siyar+A%27lam+al+Nubala+Al+Dhahabi", name: "Archive.org par talash — external search, kisi makhsoos edition ka link nahi (Siyar A'lam al Nubala Al Dhahabi)" },
  'CANON-HIS-003': { url: "https://archive.org/search?query=Tabaqat+al+Shafi%27iyyah+al+Kubra+Al+Subki", name: "Archive.org par talash — external search, kisi makhsoos edition ka link nahi (Tabaqat al Shafi'iyyah al Kubra Al Subki)" },

  // Treasures
  'CANON-DUA-001': { url: "https://quran.com", name: "Quran.com (The 40 Rabbana Duas of the Quran)" },
  'CANON-DUA-002': { url: "https://sunnah.com/hisn", name: "Sunnah.com (Hisn al-Muslim)" },
  'CANON-DUA-003': { url: "https://archive.org/search?query=al+hisn+al+hasin", name: "Archive.org par talash — external search, kisi makhsoos edition ka link nahi (Al-Hisn al-Hasin - Ibn al-Jazari)" },
  'CANON-DUA-004': { url: "https://archive.org/search?query=munajat+maqbool", name: "Archive.org par talash — external search, kisi makhsoos edition ka link nahi (Munajat-e-Maqbool - Mawlana Thanvi)" },
  'CANON-DUA-005': { url: "https://archive.org/search?query=dalail+al+khayrat+jazuli", name: "Archive.org par talash — external search, kisi makhsoos edition ka link nahi (Dala'il al-Khayrat - Al-Jazuli)" },
  'CANON-DUA-006': { url: "https://archive.org/search?query=manzil+shifa+hizb+bahr", name: "Archive.org par talash — external search, kisi makhsoos edition ka link nahi (Manzil al-Shifa & Hizb al-Bahr)" },
  'CANON-DEV-001': { url: "https://archive.org/search?query=qasida+burda+busiri", name: "Archive.org par talash — external search, kisi makhsoos edition ka link nahi (Qasidah al-Burdah - Al-Busiri)" },
  'CANON-DEV-002': { url: "https://www.dawateislami.net/bookslibrary/ur/hadaiq-e-bakhshish", name: "Maktaba-tul-Madina (Hadaiq-e-Bakhshish / Salam-e-Raza)" },
  'CANON-HAD-040': { url: "https://sunnah.com/nawawi40", name: "Sunnah.com (Al-Arba'un al-Nawawiyyah)" },
  'CANON-FIQ-HNF-001': { url: "https://www.dawateislami.net/bookslibrary/ur/bahar-e-shariat", name: "Maktaba-tul-Madina / Al-Majlis al-Madinat-ul-Ilmiyyah (Bahar-e-Shariat 3 Vols)" },
  'CANON-FIQ-HNF-002': { url: "https://archive.org/search?query=talim+ul+islam", name: "Archive.org par talash — external search, kisi makhsoos edition ka link nahi (Ta'lim al-Islam)" },
  'CANON-FIQ-HNF-003': { url: "https://archive.org/search?query=Nur+al+Idah+Al+Shurunbulali", name: "Archive.org par talash — external search, kisi makhsoos edition ka link nahi (Nur al Idah Al Shurunbulali)" },
  'CANON-FIQ-HNF-004': { url: "https://archive.org/search?query=Maraqi+al+Falah+Al+Shurunbulali", name: "Archive.org par talash — external search, kisi makhsoos edition ka link nahi (Maraqi al Falah Al Shurunbulali)" },
  'CANON-FIQ-HNF-005': { url: "https://archive.org/search?query=Kanz+al+Daqaiq+Al+Nasafi", name: "Archive.org par talash — external search, kisi makhsoos edition ka link nahi (Kanz al Daqaiq Al Nasafi)" },
  'CANON-FIQ-SHAF-001': { url: "https://archive.org/search?query=Matn+Abi+Shuja%27+Ghayat+al+Ikhtisar", name: "Archive.org par talash — external search, kisi makhsoos edition ka link nahi (Matn Abi Shuja' Ghayat al Ikhtisar)" },
  'CANON-FIQ-SHAF-002': { url: "https://archive.org/search?query=Safinat+al+Najah+Salim+al+Hadrami", name: "Archive.org par talash — external search, kisi makhsoos edition ka link nahi (Safinat al Najah Salim al Hadrami)" },
  'CANON-FIQ-SHAF-003': { url: "https://archive.org/search?query=Umdat+al+Salik+Ibn+al+Naqib+al+Misri", name: "Archive.org par talash — external search, kisi makhsoos edition ka link nahi (Umdat al Salik Ibn al Naqib al Misri)" },
  'CANON-FIQ-COMP-001': { url: "https://archive.org/search?query=Al+Fiqh+%27ala+al+Madhahib+al+Arba%27ah", name: "Archive.org par talash — external search, kisi makhsoos edition ka link nahi (Al Fiqh 'ala al Madhahib al Arba'ah)" },
  'CANON-FIQ-HNB-004': { url: "https://archive.org/search?query=Umdat+al+Fiqh+Ibn+Qudamah", name: "Archive.org par talash — external search, kisi makhsoos edition ka link nahi (Umdat al Fiqh Ibn Qudamah)" },
  'CANON-FIQ-HNB-006': { url: "https://archive.org/search?query=Akhsar+al+Mukhtasarat+Ibn+Balban", name: "Archive.org par talash — external search, kisi makhsoos edition ka link nahi (Akhsar al Mukhtasarat Ibn Balban)" },

  // Maktaba-tul-Madina Masterworks
  'CANON-TAF-010': { url: "https://www.dawateislami.net/bookslibrary/ur/kanz-ul-iman", name: "Maktaba-tul-Madina (Kanz-ul-Iman - Ala Hazrat Imam Ahmad Raza)" },
  'CANON-TAF-011': { url: "https://www.dawateislami.net/bookslibrary/ur/khazain-ul-irfan", name: "Maktaba-tul-Madina (Khaza'in-ul-Irfan - Sadr al-Afadil Muradabadi)" },
  'CANON-HAD-015': { url: "https://www.dawateislami.net/bookslibrary/ur/muwatta-imam-muhammad", name: "Maktaba-tul-Madina (Muwatta Imam Muhammad al-Shaybani)" },
  'CANON-SHR-005': { url: "https://www.dawateislami.net/bookslibrary/ur/nuzhat-ul-qari", name: "Maktaba-tul-Madina (Nuzhat-ul-Qari Sharh Sahih al-Bukhari 5 Vols)" },
  'CANON-SHR-006': { url: "https://www.dawateislami.net/bookslibrary/ur/miraat-ul-manajeeh", name: "Maktaba-tul-Madina (Mir'at-ul-Manajih Sharh Mishkat 8 Vols)" },
  'CANON-FIQ-HNF-008': { url: "https://www.dawateislami.net/bookslibrary/ur/qanoon-e-shariat", name: "Maktaba-tul-Madina (Qanoon-e-Shariat - Qazi Shamsuddin Jaunpuri)" },
  'CANON-SIR-007': { url: "https://www.dawateislami.net/bookslibrary/ur/khasais-ul-kubra", name: "Maktaba-tul-Madina (Al-Khasa'is al-Kubra - Imam al-Suyuti)" },
  'CANON-TAZ-010': { url: "https://www.dawateislami.net/bookslibrary/ur/minhaj-ul-abideen", name: "Maktaba-tul-Madina (Minhaj al-Abidin - Imam al-Ghazali)" },
  'CANON-TAZ-014': { url: "https://www.dawateislami.net/bookslibrary/ur/kashf-ul-mahjoob", name: "Maktaba-tul-Madina (Kashf al-Mahjub - Sayyid Ali al-Hujwiri Data Ganj Bakhsh)" },
  'CANON-FIQ-HAN-006': { url: "https://archive.org/search?query=Al+Matba%27ah+al+Amiriyyah+Bulaq+Edition+%2810+Vols%2C+5%2C163+Pages%29+%2F+Archive.org", name: "Archive.org par talash — external search, kisi makhsoos edition ka link nahi (Al Matba'ah al Amiriyyah Bulaq Edition (10 Vols, 5,163 Pages) / Archive.org)" },
  'CANON-TAZ-011': { url: "https://www.dawateislami.net/bookslibrary/ur/mukashafat-ul-quloob", name: "Maktaba-tul-Madina (Mukashafat al-Qulub - Imam al-Ghazali)" },
  'CANON-TAZ-013': { url: "https://www.dawateislami.net/bookslibrary/ur/kimiya-e-saadat", name: "Maktaba-tul-Madina (Kimiya-e-Sa'adat - Imam al-Ghazali)" },
  'CANON-TAZ-015': { url: "https://www.dawateislami.net/bookslibrary/ur/tanbih-ul-ghafileen", name: "Maktaba-tul-Madina (Tanbih al-Ghafilin - Faqih Abu al-Layth)" },
  'CANON-AQD-006': { url: "https://www.dawateislami.net/bookslibrary/ur/al-mutamad-al-mustanad", name: "Maktaba-tul-Madina (Al-Mu'taqad al-Muntaqad - Badayuni & Imam Ahmad Raza)" },
  'CANON-SIR-008': { url: "https://www.dawateislami.net/bookslibrary/ur/seerat-e-mustafa", name: "Maktaba-tul-Madina (Sirat-e-Mustafa - Allama Abdul Mustafa Azmi)" },
  'CANON-SIR-009': { url: "https://archive.org/search?query=Ar+Raheeq+al+Makhtum", name: "Archive.org par talash — external search, kisi makhsoos edition ka link nahi (Ar Raheeq al Makhtum)" },
  'CANON-TAZ-012': { url: "https://archive.org/search?query=Bidayat+al+Hidayah+Imam+al+Ghazali", name: "Archive.org par talash — external search, kisi makhsoos edition ka link nahi (Bidayat al Hidayah Imam al Ghazali)" },
  'CANON-TAZ-016': { url: "https://archive.org/search?query=Ayyuhal+Walad+Imam+al+Ghazali", name: "Archive.org par talash — external search, kisi makhsoos edition ka link nahi (Ayyuhal Walad Imam al Ghazali)" },
  'CANON-TAZ-017': { url: "https://archive.org/search?query=gulistan+bostan+sadi", name: "Archive.org par talash — external search, kisi makhsoos edition ka link nahi (Hikayat-e-Sa'di - Sa'di Shirazi)" },
  'CANON-FIQ-MAL-006': { url: "https://archive.org/search?query=Matn+Ibn+Ashir", name: "Archive.org par talash — external search, kisi makhsoos edition ka link nahi (Matn Ibn Ashir)" },
  'CANON-HAD-013': { url: "https://archive.org/search?query=Sunan+al+Darimi", name: "Archive.org par talash — external search, kisi makhsoos edition ka link nahi (Sunan al Darimi)" },


  // Catalogue entries formerly falling back to a generic homepage:
  // honest external search links (women's books use their own
  // catalogued external link, corrected the same way).
  'CANON-SIRAH-MUSTAFA-ENG': { url: "https://archive.org/search?query=seerat+e+mustafa+abdul+mustafa+azmi+english", name: "Archive.org par talash — external search, kisi makhsoos edition ka link nahi (Seerat-e-Mustafa English)" },
  'CANON-MAWLID-IBN-KATHIR': { url: "https://archive.org/search?query=mawlid+ibn+kathir", name: "Archive.org par talash — external search, kisi makhsoos edition ka link nahi (Mawlid Ibn Kathir)" },
  'CANON-HADITH-JAME-ASHRAF': { url: "https://archive.org/search?query=jame+ashraf+hadith", name: "Archive.org par talash — external search, kisi makhsoos edition ka link nahi (Kitab Jame Ashraf)" },
  'CANON-HADITH-HIFZ-001': { url: "https://sunnah.com", name: "Sunnah.com (external site — Sahihayn se muntakhab ahadith wahan talash karein)" },
  'CANON-SIRAH-350-QA': { url: "https://archive.org/search?query=seerat+350+sawal+jawab", name: "Archive.org par talash — external search, kisi makhsoos edition ka link nahi (Seerat 350 Sawal o Jawab)" },
  'CANON-SIRAH-HAMARE-HUZOOR': { url: "https://archive.org/search?query=hamare+huzoor+seerat", name: "Archive.org par talash — external search, kisi makhsoos edition ka link nahi (Hamare Huzoor)" },
  'CANON-NIS-01': { url: "https://www.dawateislami.net/bookslibrary/ur/jannati-zewar", name: "Maktaba-tul-Madina (Jannati Zewar — Mawlana Ashraf Ali Thanvi; external link)" },
  'CANON-NIS-02': { url: "https://www.dawateislami.net/bookslibrary/ur/bahar-e-shariat", name: "Maktaba-tul-Madina (Bahar-e-Shari'at; external link)" },
  'CANON-NIS-03': { url: "https://www.dawateislami.net/bookslibrary/ur/fatawa-razawiyya", name: "Maktaba-tul-Madina (Fatawa Razawiyyah; external link)" },
  'CANON-NIS-04': { url: "https://www.dawateislami.net/bookslibrary/ur/islami-behno-ki-namaz", name: "Maktaba-tul-Madina (Islami Behnon Ki Namaz; external link)" },
  'CANON-NIS-05': { url: "https://archive.org/search?query=Huquq+uz+Zawjain+Amjadi", name: "Archive.org par talash — external search, kisi makhsoos edition ka link nahi (Huquq-e-Zawjain)" },
  'CANON-NIS-06': { url: "https://archive.org/search?query=Sayyidah+Khadijah+Alawi+Maliki", name: "Archive.org par talash — external search, kisi makhsoos edition ka link nahi (Sayyidah Khadijah al-Kubra)" },
  'CANON-NIS-07': { url: "https://archive.org/search?query=al+ijabah+zarkashi+aisha", name: "Archive.org par talash — external search, kisi makhsoos edition ka link nahi (Al-Ijabah - Imam al-Zarkashi)" },
  'CANON-NIS-08': { url: "https://archive.org/search?query=Seerat+Hazrat+Aisha+Owaisi", name: "Archive.org par talash — external search, kisi makhsoos edition ka link nahi (Seerat-e-Aisha Siddiqah)" },
  'CANON-NIS-09': { url: "https://archive.org/search?query=Thughur+al+Basim+Suyuti", name: "Archive.org par talash — external search, kisi makhsoos edition ka link nahi (Thughur al-Basim)" },
  'CANON-NIS-10': { url: "https://archive.org/search?query=Seerat+Sayyidah+Fatimah+Owaisi", name: "Archive.org par talash — external search, kisi makhsoos edition ka link nahi (Seerat-e-Fatimah az-Zahra)" },
  'CANON-NIS-11': { url: "https://archive.org/search?query=Banat+e+Mustafa+Azmi", name: "Archive.org par talash — external search, kisi makhsoos edition ka link nahi (Banat-e-Mustafa)" },
  'CANON-NIS-12': { url: "https://archive.org/search?query=Hazrat+Halima+Sadia+Owaisi", name: "Archive.org par talash — external search, kisi makhsoos edition ka link nahi (Sayyidatuna Halimah Sa'diyah)" },
  'CANON-NIS-13': { url: "https://archive.org/search?query=madarij+un+nubuwwah+abdul+haqq", name: "Archive.org par talash — external search, kisi makhsoos edition ka link nahi (Madarij al-Nubuwwah)" },
  'CANON-NIS-14': { url: "https://archive.org/search?query=Tazkar+e+Sahabiyat+Owaisi", name: "Archive.org par talash — external search, kisi makhsoos edition ka link nahi (Tazkar-e-Sahabiyyat)" },
  'CANON-NIS-15': { url: "https://archive.org/search?query=al+isabah+ibn+hajar", name: "Archive.org par talash — external search, kisi makhsoos edition ka link nahi (Al-Isabah - Ibn Hajar)" },
  'CANON-NIS-16': { url: "https://archive.org/search?query=tabaqat+ibn+sad+women", name: "Archive.org par talash — external search, kisi makhsoos edition ka link nahi (Al-Tabaqat al-Kubra - Ibn Sa'd)" },
  'CANON-NIS-17': { url: "https://archive.org/search?query=Al-Muhaddithat+Akram+Nadwi", name: "Archive.org par talash — external search, kisi makhsoos edition ka link nahi (Al-Muhaddithat - Shaykh Akram Nadwi)" },
  'CANON-NIS-18': { url: "https://archive.org/search?query=Dhikr+an+Niswah+Sulami", name: "Archive.org par talash — external search, kisi makhsoos edition ka link nahi (Dhikr al-Niswah - al-Sulami)" },
  'CANON-NIS-19': { url: "https://archive.org/search?query=Rabia+Basri+Urdu", name: "Archive.org par talash — external search, kisi makhsoos edition ka link nahi (Tazkirah-e-Rabi'ah Basri)" },
  'CANON-NIS-20': { url: "https://archive.org/search?query=Maa+Ki+Godh+Azmi", name: "Archive.org par talash — external search, kisi makhsoos edition ka link nahi (Maa Ki God)" },
  'CANON-NIS-21': { url: "https://archive.org/search?query=sahaba+ki+misali+biwiyan", name: "Archive.org par talash — external search, kisi makhsoos edition ka link nahi (Sahaba-e-Kiram Ki Misali Biwiyan)" },

  // Bundled PDF files (real files in public/books)
  'CANON-AQD-AFZAL-SIDDIQ': { url: "/books/afzal-ul-siddiqeen.pdf", name: "Bundled PDF (Afzal-ul-Siddiqeen - Sayyiduna Abu Bakr)" },
  'CANON-AQD-BUKHARI-SUNNAT': { url: "/books/bukhari-sharif-aqaid-ahl-e-sunnat.pdf", name: "Bundled PDF (Bukhari Sharif aur Aqa'id Ahl-e-Sunnat)" },
  'CANON-DEV-50-JAMI-DUAS': { url: "/books/50-jami-duas-prophetic-prayers.pdf", name: "Bundled PDF (50 Jami' Duas of the Prophet ﷺ)" },
  'CANON-DEV-FORTRESS-MUSLIM': { url: "/books/fortress-of-the-muslim.pdf", name: "Bundled PDF (Fortress of the Muslim / Hisn al-Muslim)" },
  'CANON-TAR-STORIES-OF-IMAN': { url: "/books/stories-of-iman-print-edition.pdf", name: "Bundled PDF (Stories of Iman Overhauled Print Edition)" },
  // Candidate additions 2026-12-29 (search links only, not editions)
  'CANON-ADD-001': { url: "https://archive.org/search?query=Aulad+kay+Huqooq+Dawat-e-Islami", name: "Archive.org par talash — external search, kisi makhsoos edition ka link nahi (Aulad kay Huqooq (Rights of Children))" },
  'CANON-ADD-002': { url: "https://archive.org/search?query=Walidain+Zaujain+Asatza+kay+Huqooq", name: "Archive.org par talash — external search, kisi makhsoos edition ka link nahi (Walidain, Zaujain aur Asatza kay Huqooq)" },
  'CANON-ADD-003': { url: "https://archive.org/search?query=Faizan-e-Baba+Farid+Ganj+Shakar", name: "Archive.org par talash — external search, kisi makhsoos edition ka link nahi (Faizan-e-Baba Farid Ganj-e-Shakar)" },
  'CANON-ADD-004': { url: "https://archive.org/search?query=Faizan-e-Data+Ali+Hajveri", name: "Archive.org par talash — external search, kisi makhsoos edition ka link nahi (Faizan-e-Data Ali Hajveri)" },
  'CANON-ADD-005': { url: "https://archive.org/search?query=Faizan-e-Khwaja+Ghareeb+Nawaz", name: "Archive.org par talash — external search, kisi makhsoos edition ka link nahi (Faizan-e-Khwaja Ghareeb Nawaz)" },
  'CANON-ADD-006': { url: "https://archive.org/search?query=Tazkira-e-Imam+Ahmad+Raza", name: "Archive.org par talash — external search, kisi makhsoos edition ka link nahi (Tazkira-e-Imam Ahmad Raza)" },
  'CANON-ADD-007': { url: "https://archive.org/search?query=Tazkira+Mujaddid+Alf+Sani", name: "Archive.org par talash — external search, kisi makhsoos edition ka link nahi (Tazkira Mujaddid-e-Alf-e-Sani)" },
  'CANON-ADD-008': { url: "https://archive.org/search?query=Anwaarul+Hadees+Jalaluddin+Amjadi", name: "Archive.org par talash — external search, kisi makhsoos edition ka link nahi (Anwaarul Hadees (Roman Urdu))" },
  'CANON-ADD-009': { url: "https://archive.org/search?query=Tuhfat+al-Qari+Sharh+Bukhari+Palanpuri", name: "Archive.org par talash — external search, kisi makhsoos edition ka link nahi (Tuhfat al-Qari — Sharh Sahih al-Bukhari)" },
  'CANON-ADD-010': { url: "https://archive.org/search?query=Bukhari+Sharif+aur+Aqaid+Ahl+Sunnat", name: "Archive.org par talash — external search, kisi makhsoos edition ka link nahi (Bukhari Sharif aur Aqaid-e-Ahl-e-Sunnat)" },
  'CANON-ADD-011': { url: "https://archive.org/search?query=Tafsir+Madarik+al+Tanzil+Nasafi", name: "Archive.org par talash — external search, kisi makhsoos edition ka link nahi (Tafsir-e-Madarik (Madarik al-Tanzil))" },
  'CANON-ADD-012': { url: "https://archive.org/search?query=Afzal-ul-Siddiqeen", name: "Archive.org par talash — external search, kisi makhsoos edition ka link nahi (Afzal-ul-Siddiqeen)" },
  'CANON-ADD-013': { url: "https://archive.org/search?query=Anwaar-e-Ahmadi", name: "Archive.org par talash — external search, kisi makhsoos edition ka link nahi (Anwaar-e-Ahmadi)" },
  'CANON-ADD-014': { url: "https://archive.org/search?query=Ummahat+al+Muminin+Urdu+kitab", name: "Archive.org par talash — external search, kisi makhsoos edition ka link nahi (Ummahat al-Muminin)" },
  'CANON-ADD-015': { url: "https://archive.org/search?query=Darood+o+Salam+ka+Anmol+Khazana", name: "Archive.org par talash — external search, kisi makhsoos edition ka link nahi (Darood o Salam ka Anmol Khazana)" },
  'CANON-ADD-016': { url: "https://archive.org/search?query=Nabi+ki+50+Jame+Duain", name: "Archive.org par talash — external search, kisi makhsoos edition ka link nahi (Nabi ﷺ ki 50 Jame Duain)" },
  'CANON-ADD-017': { url: "https://archive.org/search?query=Stories+of+Iman+Irfan+Ashraf", name: "Archive.org par talash — external search, kisi makhsoos edition ka link nahi (Stories of Iman)" },
  'CANON-ADD-018': { url: "https://archive.org/search?query=Modern+Muslim+Handbook+Workbook+Irfan+Ashraf", name: "Archive.org par talash — external search, kisi makhsoos edition ka link nahi (The Modern Muslim Handbook Workbook)" },
  'CANON-ADD-019': { url: "https://archive.org/search?query=Aao+Deen+Seekhein", name: "Archive.org par talash — external search, kisi makhsoos edition ka link nahi (Aao Deen Seekhein)" },
  'CANON-ADD-020': { url: "https://archive.org/search?query=Lets+Learn+Our+Deen+English", name: "Archive.org par talash — external search, kisi makhsoos edition ka link nahi (Lets Learn Our Deen (English Edition))" },
  'CANON-ADD-021': { url: "https://archive.org/search?query=Noor-ul-Hidayat", name: "Archive.org par talash — external search, kisi makhsoos edition ka link nahi (Noor-ul-Hidayat)" },
  'CANON-ADD-022': { url: "https://archive.org/search?query=Safar-e-Deen+Workbook", name: "Archive.org par talash — external search, kisi makhsoos edition ka link nahi (Safar-e-Deen Workbook)" },
  'CANON-ADD-023': { url: "https://archive.org/search?query=Tibb-e-Nabawi+Urdu", name: "Archive.org par talash — external search, kisi makhsoos edition ka link nahi (Tibb-e-Nabawi)" },
  'CANON-ADD-024': { url: "https://archive.org/search?query=Our+Liege+Lady+Fatimah+the+Resplendent+Saqqaf", name: "Archive.org par talash — external search, kisi makhsoos edition ka link nahi (Our Liege Lady Fatimah the Resplendent)" },
};

/**
 * Bundled PDF files actually present in public/books (sizes checked
 * 2026-12-29). The DEMO-watermarked 113 MB Tuhfat al-Qari PDF formerly
 * linked under Sahih al-Bukhari, and placeholder stub PDFs (27-106 bytes)
 * formerly presented as complete scans, were unpublished: no embed/link.
 * The files themselves were not deleted.
 */

export const LOCAL_CANONICAL_PDFS: Record<string, LocalPdfRecord> = {
  'CANON-FIQ-HAN-006': {
    workId: 'CANON-FIQ-HAN-006',
    pdfUrl: '/books/fath-al-qadeer-sharh-al-hidayah.pdf',
    pdfTitle: 'Fath al-Qadir Sharh al-Hidayah (فتح القدير للعاجز الفقير - كمال الدين ابن الهمام)',
    fileSizeBytes: '136.4 MB',
    language: 'Arabic (Vocalized Matn & Critical Commentary)',
    descriptionUrdu: 'امام کمال الدین ابن الہمام کی شہرۂ آفاق فتح القدیر شرح الہدایہ کا مکمل عربی نسخہ',
  },
  'CANON-TAF-004': {
    workId: 'CANON-TAF-004',
    pdfUrl: '/books/tafsir-al-baydawi-anwar-al-tanzil.pdf',
    pdfTitle: 'Anwar al-Tanzil wa-Asrar al-Ta\'wil (تفسير البيضاوي)',
    fileSizeBytes: '19.5 MB',
    language: 'Arabic',
    descriptionUrdu: 'قاضی ناصر الدین بیضاوی کی معرکہ آرا بلاغتی و کلامی تفسیر انوار التنزیل و اسرار التاویل',
  },
  'CANON-TAF-005': {
    workId: 'CANON-TAF-005',
    pdfUrl: '/books/tafsir-jalalayn-al-mufassal-arabic.pdf',
    pdfTitle: 'Tafsir al-Jalalayn al-Mufassal (المفصل في تفسير القرآن الكريم - جلال الدين السيوطي والمحلي)',
    fileSizeBytes: '62.6 MB',
    language: 'Arabic',
    descriptionUrdu: 'امام جلال الدین محلی و امام سیوطی کی شہرۂ آفاق تفسیر جلالین کا مکمل مفصل عربی نسخہ مع حواشی',
  },
  'CANON-TAF-007': {
    workId: 'CANON-TAF-007',
    pdfUrl: '/books/tafsir-kabir-fazl-e-qadeer-urdu.pdf',
    pdfTitle: 'Fazl-e-Qadeer: Urdu Translation of Tafsir al-Kabir (فضل قدیر - تفسیر کبیر امام فخر الدین رازی)',
    fileSizeBytes: '32.8 MB',
    language: 'Urdu',
    descriptionUrdu: 'امام فخر الدین رازی کی عظیم الشان تفسیر کبیر (مفاتیح الغیب) کا مستند اردو ترجمہ و تشریح',
  },
  'CANON-HAD-002': {
    workId: 'CANON-HAD-002',
    pdfUrl: '/books/sahih-muslim-siyanah-ibn-salah.pdf',
    pdfTitle: 'Sahih Muslim wa Siyanat Sahih Muslim (صحیح مسلم مع صيانة صحيح مسلم لابن الصلاح)',
    fileSizeBytes: '43.6 MB',
    language: 'Arabic',
    descriptionUrdu: 'امام مسلم بن الحجاج کا صحیح مسلم مع کتاب صیانۃ صحیح مسلم و علل احادیث از امام ابن الصلاح',
  },
  'CANON-HAD-005': {
    workId: 'CANON-HAD-005',
    pdfUrl: '/books/sunan-nasai-urdu-vol1.pdf',
    pdfTitle: 'Sunan al-Nasa\'i — Jild 1 (سنن نسائی شریف، پہلی جلد اردو ترجمہ و شرح)',
    fileSizeBytes: '13.5 MB (Jild 1)',
    language: 'Urdu / Arabic',
    descriptionUrdu: 'امام احمد بن شعیب نسائی کی سنن صغریٰ کے اردو ایڈیشن کی پہلی جلد؛ باقی جلدیں شامل نہیں',
  },
  'CANON-HAD-007': {
    workId: 'CANON-HAD-007',
    pdfUrl: '/books/muwatta-imam-malik-urdu-vol1.pdf',
    pdfTitle: 'Muwatta Imam Malik — Jild 1 (مؤطا امام مالک، پہلی جلد اردو ترجمہ و حواشی)',
    fileSizeBytes: '11.7 MB (Jild 1)',
    language: 'Urdu / Arabic',
    descriptionUrdu: 'امام دار الہجرۃ مالک بن انس کے مؤطا کے اردو ایڈیشن کی پہلی جلد؛ باقی جلدیں شامل نہیں',
  },
  'CANON-AQD-AFZAL-SIDDIQ': {
    workId: 'CANON-AQD-AFZAL-SIDDIQ',
    pdfUrl: '/books/afzal-ul-siddiqeen.pdf',
    pdfTitle: 'Afzal-ul-Siddiqeen (افضل الصدیقین فی مناقب ابی بکر الصدیق)',
    fileSizeBytes: '4.7 MB',
    language: 'Urdu',
    descriptionUrdu: 'خلیفہ بلا فصل سیدنا ابوبکر صدیق رضی اللہ عنہ کی افضلیت و فضائل پر مستند علمی و کلامی کتاب',
  },
  'CANON-AQD-BUKHARI-SUNNAT': {
    workId: 'CANON-AQD-BUKHARI-SUNNAT',
    pdfUrl: '/books/bukhari-sharif-aqaid-ahl-e-sunnat.pdf',
    pdfTitle: 'Bukhari Sharif aur Aqa\'id Ahl-e-Sunnat (بخاری شریف اور عقائد اہل سنت)',
    fileSizeBytes: '91.2 MB',
    language: 'Urdu',
    descriptionUrdu: 'صحیح بخاری کی متصل روایات سے سواد اعظم اہل سنت کے اساسی عقائد کا تفصیلی اثبات',
  },
  'CANON-DEV-50-JAMI-DUAS': {
    workId: 'CANON-DEV-50-JAMI-DUAS',
    pdfUrl: '/books/50-jami-duas-prophetic-prayers.pdf',
    pdfTitle: '50 Jami\' Duas of the Prophet ﷺ (نبی ﷺ کی ۵۰ جامع دعائیں اردو)',
    fileSizeBytes: '9.2 MB',
    language: 'Arabic / Urdu',
    descriptionUrdu: 'حضور نبی کریم ﷺ کی ۵۰ جامع اور بابرکت دعائیں مع اعراب، اردو ترجمہ اور مسنون فضائل',
  },
  'CANON-DEV-FORTRESS-MUSLIM': {
    workId: 'CANON-DEV-FORTRESS-MUSLIM',
    pdfUrl: '/books/fortress-of-the-muslim.pdf',
    pdfTitle: 'Fortress of the Muslim (Hisn al-Muslim — حصن المسلم)',
    fileSizeBytes: '0.6 MB',
    language: 'English / Arabic',
    descriptionUrdu: 'قرآن و سنت سے ماخوذ مسنون اذکار و دعاؤں کا مشہور و معروف مجموعہ',
  },
  'CANON-TAR-STORIES-OF-IMAN': {
    workId: 'CANON-TAR-STORIES-OF-IMAN',
    pdfUrl: '/books/stories-of-iman-print-edition.pdf',
    pdfTitle: 'Stories of Iman (Print Edition — بچوں و نوجوانوں کی ایمانی کہانیاں)',
    fileSizeBytes: '8.1 MB',
    language: 'Urdu / English',
    descriptionUrdu: 'نئی نسل کی ایمانی، اخلاقی اور روحانی تربیت کے لیے منتخب سچے اور سبق آموز واقعات',
  },
};

export function getLocalPdfForWork(workId: string): LocalPdfRecord | null {
  // Exact ID only: cross-book PDF aliases (e.g. Al-Hidayah -> Fath al-Qadir,
  // Tafsir al-Tabari -> Jalalayn) were removed 2026-12-29.
  return LOCAL_CANONICAL_PDFS[workId] || null;
}

/**
 * External source link for a catalogue entry. Not an AMAL verification:
 * the link opens an external site; Archive.org entries are search pages.
 */
export function getExternalSourceUrl(workId: string, discipline?: string): { url: string; name: string } {
  if (EXTERNAL_SOURCE_LINKS[workId]) {
    return EXTERNAL_SOURCE_LINKS[workId];
  }
  switch (discipline) {
    case 'QURAN':
    case 'TAFSIR':
      return { url: 'https://quran.com', name: 'Quran.com (external site — is kitab ka makhsoos link darj nahi)' };
    case 'HADITH':
    case 'SHAMAIL':
    case 'MUSTALAH_AL_HADITH':
      return { url: 'https://sunnah.com', name: 'Sunnah.com (external site — is kitab ka makhsoos link darj nahi)' };
    default:
      return { url: 'https://archive.org/search', name: 'External edition link jald — filhaal Archive.org par talash karein (search page, makhsoos edition ka link nahi)' };
  }
}
