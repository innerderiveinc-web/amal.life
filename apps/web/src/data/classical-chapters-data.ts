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
export type BookContentState = 'MUKAMMAL_MATN' | 'MUNTAKHAB_ASBAAQ' | 'SIRF_TAARUF';
export function getBookContentState(workId: string): BookContentState {
  if (workId === 'CANON-QUR-001') return 'MUKAMMAL_MATN'; // 114 surahs in Quran reader
  return CLASSICAL_BOOKS_CHAPTERS[workId] ? 'MUNTAKHAB_ASBAAQ' : 'SIRF_TAARUF';
}
export const BOOK_CONTENT_STATE_LABEL: Record<BookContentState, string> = {
  MUKAMMAL_MATN: 'Mukammal Matn',
  MUNTAKHAB_ASBAAQ: 'Muntakhab Asbaaq',
  SIRF_TAARUF: 'Sirf Taaruf — muntakhab asbaaq jald',
};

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
 * External source links per catalogue entry.
 * These are EXTERNAL links (Shamela / Sunnah.com / Maktaba-tul-Madina /
 * Archive.org), not AMAL-verified editions. Archive.org entries marked
 * "external search" are search pages, not a specific edition.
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
  'CANON-HAD-008': { url: "https://sunnah.com/ahmad", name: "Sunnah.com / Shamela (Musnad Ahmad)" },
  'CANON-TAF-001': { url: "https://shamela.ws/book/43", name: "Al-Maktaba al-Shamela (Tafsir al-Tabari)" },
  'CANON-TAF-002': { url: "https://shamela.ws/book/23604", name: "Al-Maktaba al-Shamela (Tafsir Ibn Kathir)" },
  'CANON-TAF-003': { url: "https://shamela.ws/book/23605", name: "Al-Maktaba al-Shamela (Tafsir al-Qurtubi)" },
  'CANON-TAF-004': { url: "https://shamela.ws/book/23606", name: "Al-Maktaba al-Shamela (Tafsir al-Baydawi)" },
  'CANON-FIQ-HAN-001': { url: "https://shamela.ws/book/11545", name: "Al-Maktaba al-Shamela (Al-Hidayah fi Sharh al-Bidayah)" },
  'CANON-FIQ-HAN-002': { url: "https://shamela.ws/book/8354", name: "Al-Maktaba al-Shamela (Mukhtasar al-Quduri)" },
  'CANON-FIQ-HAN-003': { url: "https://shamela.ws/book/1208", name: "Al-Maktaba al-Shamela (Hashiyat Ibn Abidin - Radd al-Muhtar)" },
  'CANON-FIQ-MAL-001': { url: "https://shamela.ws/book/22", name: "Al-Maktaba al-Shamela (Al-Mudawwanah al-Kubra)" },
  'CANON-FIQ-MAL-002': { url: "https://shamela.ws/book/7521", name: "Al-Maktaba al-Shamela (Al-Risalah al-Qayrawaniyyah)" },
  'CANON-FIQ-MAL-003': { url: "https://shamela.ws/book/9906", name: "Al-Maktaba al-Shamela (Mukhtasar Khalil)" },
  'CANON-FIQ-SHA-001': { url: "https://shamela.ws/book/9479", name: "Al-Maktaba al-Shamela (Kitab al-Umm - Imam al-Shafi'i)" },
  'CANON-FIQ-SHA-002': { url: "https://shamela.ws/book/1258", name: "Al-Maktaba al-Shamela (Minhaj al-Talibin - Imam al-Nawawi)" },
  'CANON-FIQ-HNB-001': { url: "https://archive.org/search?query=al+mughni+ibn+qudamah", name: "Archive.org par talash — external search, kisi makhsoos edition ka link nahi (Al-Mughni - Ibn Qudamah)" },
  'CANON-FIQ-HNB-002': { url: "https://shamela.ws/book/9924", name: "Al-Maktaba al-Shamela (Zad al-Mustaqni')" },
  'CANON-SIR-001': { url: "https://shamela.ws/book/23833", name: "Al-Maktaba al-Shamela (Sirat Ibn Hisham)" },
  'CANON-SHM-001': { url: "https://sunnah.com/shamail", name: "Sunnah.com (Al-Shama'il al-Muhammadiyyah)" },
  'CANON-SIR-002': { url: "https://shamela.ws/book/4445", name: "Al-Maktaba al-Shamela (Al-Bidayah wan-Nihayah)" },
  'CANON-SIR-003': { url: "https://shamela.ws/book/10839", name: "Al-Maktaba al-Shamela (Al-Shifa bi-Ta'rif Huquq al-Mustafa)" },
  'CANON-TAZ-001': { url: "https://shamela.ws/book/21650", name: "Al-Maktaba al-Shamela (Ihya 'Ulum al-Din - Imam al-Ghazali)" },
  'CANON-TAZ-002': { url: "https://archive.org/search?query=ghunyat+talibeen", name: "Archive.org par talash — external search, kisi makhsoos edition ka link nahi (Al-Ghuniyah - Shaykh Abdul Qadir Jilani)" },
  'CANON-TAZ-003': { url: "https://archive.org/search?query=al+risalah+al+qushayriyyah", name: "Archive.org par talash — external search, kisi makhsoos edition ka link nahi (Al-Risalah al-Qushayriyyah)" },
  'CANON-TAZ-004': { url: "https://shamela.ws/book/22756", name: "Al-Maktaba al-Shamela (Al-Hikam al-Ata'iyyah)" },

  // Wave 2
  'CANON-SHR-001': { url: "https://shamela.ws/book/1673", name: "Al-Maktaba al-Shamela (Fath al-Bari Sharh Sahih al-Bukhari)" },
  'CANON-SHR-002': { url: "https://shamela.ws/book/1711", name: "Al-Maktaba al-Shamela (Al-Minhaj Sharh Sahih Muslim - Al-Nawawi)" },
  'CANON-SHR-003': { url: "https://shamela.ws/book/22774", name: "Al-Maktaba al-Shamela (Mirqat al-Mafatih - Mulla Ali al-Qari)" },
  'CANON-SHR-004': { url: "https://shamela.ws/book/11546", name: "Al-Maktaba al-Shamela (Sharh Ma'ani al-Athar - Imam al-Tahawi)" },
  'CANON-TAF-005': { url: "https://shamela.ws/book/23635", name: "Al-Maktaba al-Shamela (Tafsir al-Jalalayn)" },
  'CANON-TAF-006': { url: "https://shamela.ws/book/23608", name: "Al-Maktaba al-Shamela (Ma'alim al-Tanzil - Imam al-Baghawi)" },
  'CANON-TAF-007': { url: "https://shamela.ws/book/23626", name: "Al-Maktaba al-Shamela (Mafatih al-Ghayb - Fakhr al-Din al-Razi)" },
  'CANON-TAF-008': { url: "https://shamela.ws/book/23633", name: "Al-Maktaba al-Shamela (Ruh al-Ma'ani - Al-Alusi)" },
  'CANON-FIQ-HAN-004': { url: "https://shamela.ws/book/11547", name: "Al-Maktaba al-Shamela (Bada'i al-Sana'i - Al-Kasani)" },
  'CANON-FIQ-HAN-005': { url: "https://shamela.ws/book/11548", name: "Al-Maktaba al-Shamela (Al-Bahr al-Ra'iq - Ibn Nujaym)" },
  'CANON-FIQ-MAL-004': { url: "https://shamela.ws/book/1199", name: "Al-Maktaba al-Shamela (Bidayat al-Mujtahid - Ibn Rushd)" },
  'CANON-FIQ-MAL-005': { url: "https://shamela.ws/book/10838", name: "Al-Maktaba al-Shamela (Al-Tamhid - Ibn Abd al-Barr)" },
  'CANON-FIQ-SHA-003': { url: "https://shamela.ws/book/21590", name: "Al-Maktaba al-Shamela (Al-Majmu' Sharh al-Muhadhdhab - Al-Nawawi)" },
  'CANON-FIQ-HNB-003': { url: "https://shamela.ws/book/8461", name: "Al-Maktaba al-Shamela (Kashshaf al-Qina' - Al-Buhuti)" },
  'CANON-SIR-004': { url: "https://archive.org/search?query=al+rawd+al+unuf+suhayli", name: "Archive.org par talash — external search, kisi makhsoos edition ka link nahi (Al-Rawd al-Unuf - Al-Suhayli)" },
  'CANON-SIR-005': { url: "https://archive.org/search?query=dalail+al+nubuwwah+bayhaqi", name: "Archive.org par talash — external search, kisi makhsoos edition ka link nahi (Dala'il al-Nubuwwah - Al-Bayhaqi)" },
  'CANON-SIR-006': { url: "https://shamela.ws/book/10840", name: "Al-Maktaba al-Shamela (Al-Mawahib al-Ladunniyyah - Al-Qastallani)" },
  'CANON-SIR-MADARIJ': { url: "https://archive.org/search?query=MadarijUnNabuwatUrduComplete", name: "Archive.org par talash — external search, kisi makhsoos edition ka link nahi (Madarij-un-Nubuwwah - Shaykh Abd al-Haqq Muhaddith Dehlawi)" },
  'CANON-TAZ-005': { url: "https://archive.org/search?query=futuh+al+ghayb+jilani", name: "Archive.org par talash — external search, kisi makhsoos edition ka link nahi (Futuh al-Ghayb - Shaykh Abdul Qadir Jilani)" },
  'CANON-TAZ-006': { url: "https://shamela.ws/book/21651", name: "Al-Maktaba al-Shamela (Qut al-Qulub - Abu Talib al-Makki)" },
  'CANON-TAZ-007': { url: "https://shamela.ws/book/21704", name: "Al-Maktaba al-Shamela (Awarif al-Ma'arif - Al-Suhrawardi)" },
  'CANON-TAZ-008': { url: "https://shamela.ws/book/828", name: "Al-Maktaba al-Shamela (Hilyat al-Awliya - Abu Nu'aym)" },
  'CANON-TAZ-009': { url: "https://archive.org/search?query=masnavi+rumi+complete", name: "Archive.org par talash — external search, kisi makhsoos edition ka link nahi (Masnavi Ma'navi - Mawlana Rumi)" },

  // Wave 3
  'CANON-MST-001': { url: "https://shamela.ws/book/22757", name: "Al-Maktaba al-Shamela (Muqaddimat Ibn al-Salah)" },
  'CANON-MST-002': { url: "https://shamela.ws/book/22758", name: "Al-Maktaba al-Shamela (Nuzhat al-Nazar - Ibn Hajar)" },
  'CANON-MST-003': { url: "https://shamela.ws/book/22759", name: "Al-Maktaba al-Shamela (Tadrib al-Rawi - Al-Suyuti)" },
  'CANON-MST-004': { url: "https://shamela.ws/book/10639", name: "Al-Maktaba al-Shamela (Al-Jawahir al-Mukallalah - Al-Sakhawi)" },
  'CANON-USL-001': { url: "https://shamela.ws/book/21591", name: "Al-Maktaba al-Shamela (Al-Risalah - Imam al-Shafi'i)" },
  'CANON-USL-002': { url: "https://shamela.ws/book/21592", name: "Al-Maktaba al-Shamela (Al-Mustasfa - Imam al-Ghazali)" },
  'CANON-USL-003': { url: "https://shamela.ws/book/21593", name: "Al-Maktaba al-Shamela (Al-Burhan - Imam al-Haramayn al-Juwayni)" },
  'CANON-USL-004': { url: "https://shamela.ws/book/21594", name: "Al-Maktaba al-Shamela (Al-Muwafaqat - Imam al-Shatibi)" },
  'CANON-QWD-001': { url: "https://shamela.ws/book/11549", name: "Al-Maktaba al-Shamela (Al-Ashbah wa al-Naza'ir - Ibn Nujaym al-Hanafi)" },
  'CANON-QWD-002': { url: "https://shamela.ws/book/21595", name: "Al-Maktaba al-Shamela (Al-Ashbah wa al-Naza'ir - Al-Suyuti al-Shafi'i)" },
  'CANON-QWD-003': { url: "https://shamela.ws/book/21596", name: "Al-Maktaba al-Shamela (Qawa'id al-Ahkam - Izz al-Din ibn 'Abd al-Salam)" },
  'CANON-AQD-001': { url: "https://shamela.ws/book/22760", name: "Al-Maktaba al-Shamela (Al-Aqidah al-Tahawiyyah)" },
  'CANON-AQD-002': { url: "https://archive.org/search?query=fiqh+akbar+abu+hanifa", name: "Archive.org par talash — external search, kisi makhsoos edition ka link nahi (Al-Fiqh al-Akbar - Abu Hanifah)" },
  'CANON-AQD-003': { url: "https://shamela.ws/book/22761", name: "Al-Maktaba al-Shamela (Al-Ibanah - Abu al-Hasan al-Ash'ari)" },
  'CANON-AQD-004': { url: "https://shamela.ws/book/22762", name: "Al-Maktaba al-Shamela (Kitab al-Tawhid - Al-Maturidi)" },
  'CANON-AQD-005': { url: "https://shamela.ws/book/22763", name: "Al-Maktaba al-Shamela (Jawharat al-Tawhid - Al-Laqqani)" },
  'CANON-HAD-009': { url: "https://shamela.ws/book/1324", name: "Al-Maktaba al-Shamela (Al-Sunan al-Kubra - Al-Bayhaqi)" },
  'CANON-HAD-010': { url: "https://shamela.ws/book/1325", name: "Al-Maktaba al-Shamela (Sahih Ibn Khuzaymah)" },
  'CANON-HAD-011': { url: "https://shamela.ws/book/1326", name: "Al-Maktaba al-Shamela (Sahih Ibn Hibban)" },
  'CANON-HAD-012': { url: "https://shamela.ws/book/1327", name: "Al-Maktaba al-Shamela (Al-Mustadrak - Al-Hakim al-Nisapuri)" },
  'CANON-HIS-002': { url: "https://shamela.ws/book/10906", name: "Al-Maktaba al-Shamela (Siyar A'lam al-Nubala - Al-Dhahabi)" },
  'CANON-HIS-003': { url: "https://shamela.ws/book/1209", name: "Al-Maktaba al-Shamela (Tabaqat al-Shafi'iyyah al-Kubra - Al-Subki)" },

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
  'CANON-FIQ-HNF-003': { url: "https://shamela.ws/book/8355", name: "Al-Maktaba al-Shamela (Nur al-Idah - Al-Shurunbulali)" },
  'CANON-FIQ-HNF-004': { url: "https://shamela.ws/book/8356", name: "Al-Maktaba al-Shamela (Maraqi al-Falah - Al-Shurunbulali)" },
  'CANON-FIQ-HNF-005': { url: "https://shamela.ws/book/11551", name: "Al-Maktaba al-Shamela (Kanz al-Daqaiq - Al-Nasafi)" },
  'CANON-FIQ-SHAF-001': { url: "https://shamela.ws/book/9550", name: "Al-Maktaba al-Shamela (Matn Abi Shuja' - Ghayat al-Ikhtisar)" },
  'CANON-FIQ-SHAF-002': { url: "https://shamela.ws/book/9551", name: "Al-Maktaba al-Shamela (Safinat al-Najah - Salim al-Hadrami)" },
  'CANON-FIQ-SHAF-003': { url: "https://shamela.ws/book/9552", name: "Al-Maktaba al-Shamela (Umdat al-Salik - Ibn al-Naqib al-Misri)" },
  'CANON-FIQ-COMP-001': { url: "https://shamela.ws/book/11552", name: "Al-Maktaba al-Shamela (Al-Fiqh 'ala al-Madhahib al-Arba'ah)" },
  'CANON-FIQ-HNB-004': { url: "https://shamela.ws/book/8460", name: "Al-Maktaba al-Shamela (Umdat al-Fiqh - Ibn Qudamah)" },
  'CANON-FIQ-HNB-006': { url: "https://shamela.ws/book/8461", name: "Al-Maktaba al-Shamela (Akhsar al-Mukhtasarat - Ibn Balban)" },

  // Maktaba-tul-Madina Masterworks
  'CANON-TAF-010': { url: "https://www.dawateislami.net/bookslibrary/ur/kanz-ul-iman", name: "Maktaba-tul-Madina (Kanz-ul-Iman - Ala Hazrat Imam Ahmad Raza)" },
  'CANON-TAF-011': { url: "https://www.dawateislami.net/bookslibrary/ur/khazain-ul-irfan", name: "Maktaba-tul-Madina (Khaza'in-ul-Irfan - Sadr al-Afadil Muradabadi)" },
  'CANON-HAD-015': { url: "https://www.dawateislami.net/bookslibrary/ur/muwatta-imam-muhammad", name: "Maktaba-tul-Madina / Shamela (Muwatta Imam Muhammad al-Shaybani)" },
  'CANON-SHR-005': { url: "https://www.dawateislami.net/bookslibrary/ur/nuzhat-ul-qari", name: "Maktaba-tul-Madina (Nuzhat-ul-Qari Sharh Sahih al-Bukhari 5 Vols)" },
  'CANON-SHR-006': { url: "https://www.dawateislami.net/bookslibrary/ur/miraat-ul-manajeeh", name: "Maktaba-tul-Madina (Mir'at-ul-Manajih Sharh Mishkat 8 Vols)" },
  'CANON-FIQ-HNF-008': { url: "https://www.dawateislami.net/bookslibrary/ur/qanoon-e-shariat", name: "Maktaba-tul-Madina (Qanoon-e-Shariat - Qazi Shamsuddin Jaunpuri)" },
  'CANON-SIR-007': { url: "https://www.dawateislami.net/bookslibrary/ur/khasais-ul-kubra", name: "Maktaba-tul-Madina / Shamela (Al-Khasa'is al-Kubra - Imam al-Suyuti)" },
  'CANON-TAZ-010': { url: "https://www.dawateislami.net/bookslibrary/ur/minhaj-ul-abideen", name: "Maktaba-tul-Madina / Shamela (Minhaj al-Abidin - Imam al-Ghazali)" },
  'CANON-TAZ-014': { url: "https://www.dawateislami.net/bookslibrary/ur/kashf-ul-mahjoob", name: "Maktaba-tul-Madina / Marfat (Kashf al-Mahjub - Sayyid Ali al-Hujwiri Data Ganj Bakhsh)" },
  'CANON-FIQ-HAN-006': { url: "https://archive.org/details/FP79717", name: "Al-Matba'ah al-Amiriyyah Bulaq Edition (10 Vols, 5,163 Pages) / Archive.org" },
  'CANON-TAZ-011': { url: "https://www.dawateislami.net/bookslibrary/ur/mukashafat-ul-quloob", name: "Maktaba-tul-Madina / Shamela (Mukashafat al-Qulub - Imam al-Ghazali)" },
  'CANON-TAZ-013': { url: "https://www.dawateislami.net/bookslibrary/ur/kimiya-e-saadat", name: "Maktaba-tul-Madina (Kimiya-e-Sa'adat - Imam al-Ghazali)" },
  'CANON-TAZ-015': { url: "https://www.dawateislami.net/bookslibrary/ur/tanbih-ul-ghafileen", name: "Maktaba-tul-Madina / Shamela (Tanbih al-Ghafilin - Faqih Abu al-Layth)" },
  'CANON-AQD-006': { url: "https://www.dawateislami.net/bookslibrary/ur/al-mutamad-al-mustanad", name: "Maktaba-tul-Madina (Al-Mu'taqad al-Muntaqad - Badayuni & Imam Ahmad Raza)" },
  'CANON-SIR-008': { url: "https://www.dawateislami.net/bookslibrary/ur/seerat-e-mustafa", name: "Maktaba-tul-Madina (Sirat-e-Mustafa - Allama Abdul Mustafa Azmi)" },
  'CANON-SIR-009': { url: "https://shamela.ws/book/11133", name: "Al-Maktaba al-Shamela (Ar-Raheeq al-Makhtum)" },
  'CANON-TAZ-012': { url: "https://shamela.ws/book/21654", name: "Maktaba-tul-Madina / Shamela (Bidayat al-Hidayah - Imam al-Ghazali)" },
  'CANON-TAZ-016': { url: "https://shamela.ws/book/21703", name: "Maktaba-tul-Madina / Shamela (Ayyuhal Walad - Imam al-Ghazali)" },
  'CANON-TAZ-017': { url: "https://archive.org/search?query=gulistan+bostan+sadi", name: "Archive.org par talash — external search, kisi makhsoos edition ka link nahi (Hikayat-e-Sa'di - Sa'di Shirazi)" },
  'CANON-FIQ-MAL-006': { url: "https://shamela.ws/book/7522", name: "Al-Maktaba al-Shamela (Matn Ibn Ashir)" },
  'CANON-HAD-013': { url: "https://shamela.ws/book/1329", name: "Al-Maktaba al-Shamela (Sunan al-Darimi)" },

  // Bundled PDF files (real files in public/books)
  'CANON-AQD-AFZAL-SIDDIQ': { url: "/books/afzal-ul-siddiqeen.pdf", name: "Bundled PDF (Afzal-ul-Siddiqeen - Sayyiduna Abu Bakr)" },
  'CANON-AQD-BUKHARI-SUNNAT': { url: "/books/bukhari-sharif-aqaid-ahl-e-sunnat.pdf", name: "Bundled PDF (Bukhari Sharif aur Aqa'id Ahl-e-Sunnat)" },
  'CANON-DEV-50-JAMI-DUAS': { url: "/books/50-jami-duas-prophetic-prayers.pdf", name: "Bundled PDF (50 Jami' Duas of the Prophet ﷺ)" },
  'CANON-DEV-FORTRESS-MUSLIM': { url: "/books/fortress-of-the-muslim.pdf", name: "Bundled PDF (Fortress of the Muslim / Hisn al-Muslim)" },
  'CANON-TAR-STORIES-OF-IMAN': { url: "/books/stories-of-iman-print-edition.pdf", name: "Bundled PDF (Stories of Iman Overhauled Print Edition)" },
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
      return { url: 'https://shamela.ws', name: 'Al-Maktaba al-Shamela (external site — is kitab ka makhsoos link darj nahi, wahan talash karein)' };
  }
}
