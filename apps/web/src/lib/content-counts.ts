/**
 * Single source for content counts shown in navigation, homepage,
 * Sisters Sanctuary, About, footer and library headers.
 *
 * These are intentionally lightweight constants (not imports of the full
 * data arrays) so the top navigation does not pull the large Sisters
 * datasets into every page bundle. Screens that already import the data
 * arrays (e.g. the Library page) use `.length` directly and must agree
 * with the numbers below.
 *
 * Verified against the actual data on 2026-12-29 (trust fixes):
 * - MASTER_CANONICAL_CORPUS (packages/evidence corpus waves):
 *   wave1 31 + wave2 22 + wave3 23 + treasures 47 = 123 entries,
 *   plus 24 candidate additions (2026-12-29/30, CANON-ADD-001..024,
 *   books verified in Irfan's islamic book folder / Downloads;
 *   metadata + introduction only, Sirf Taaruf; ADD-024 is the formerly unnamed Hazrat Fatima (r.a.) scanned PDF, title page verified) = 147 entries.
 *   Seven duplicate entries for the same book were merged into one
 *   entry each (Radd al-Muhtar, Zad al-Mustaqni', Risalah
 *   al-Qayrawaniyyah, Madarij al-Nubuwwah, Sahaba-e-Kiram Ki Misali
 *   Biwiyan, Fatawa Razawiyyah, Al-Bidayah wan-Nihayah); a merged
 *   entry can sit on multiple shelves via also_on_shelves, so shelf
 *   counts add up to more than the catalogue total.
 * - WOMEN_CLASSICAL_CANON in src/data/women-sanctuary-data.ts has 21 books
 *   (CANON-NIS-01 … CANON-NIS-21).
 * - Library total = 147 + 21 = 168 catalogue entries. This is NOT 168
 *   complete books in-app: 1 entry is Mukammal Matn (the Quran, 114
 *   Surahs), 1 is Juzwi Matn (Madarij an-Nubuwwah Jild 1, ~99% of
 *   Vol. 1, full-text pilot 2026-12-30), 98 are Muntakhab Asbaaq
 *   (selected lessons/summaries) and 68 are Sirf Taaruf
 *   (introduction/metadata only; 44 + 24 candidates).
 *   1 + 1 + 98 + 68 = 168.
 *   Screens that import the data derive these from
 *   getBookContentState() per entry and must agree. Every book shows
 *   its content-state badge; never label the total "168 Kitabein"
 *   without that qualification.
 * - The Library "Sisters" shelf/filter shows the 21 women's books
 *   (the former extra master-corpus duplicate was merged into
 *   CANON-NIS-21). Women's in-app content is muntakhab asbaaq /
 *   khulasa, not complete texts.
 * - DETAILED_SAHABIYYAT_PROFILES in
 *   src/data/sahabiyyat-detailed-biographies.ts has 15 profiles
 *   (sah-01 … sah-15), of which 13 are Sahabiyyat and 2 (Maryam and
 *   Asiyah) are Qur'ani misalein (Quranic examples), not Sahabiyyat.
 *   Never label the 15 simply "15 Sahabiyyat"; use
 *   "13 Sahabiyyat + 2 Qur'ani Misalein".
 * - JOURNEY_TEMPLATES in src/data/journey-templates-data.ts has 9
 *   journeys with durationDays 7, 10, 14, 14, 14, 14, 21, 21 and 30.
 *   There is no 40-day journey; never label journeys "40-Day".
 * If books/profiles/journeys are added or removed, update the numbers
 * here only; every header/menu/footer label reads from this file.
 */
export const MASTER_LIBRARY_ENTRY_COUNT = 147;
export const WOMEN_BOOK_COUNT = 21;
export const LIBRARY_ENTRY_COUNT =
  MASTER_LIBRARY_ENTRY_COUNT + WOMEN_BOOK_COUNT; // 168 catalogue entries
export const SISTERS_SHELF_ENTRY_COUNT = WOMEN_BOOK_COUNT; // 21
export const MUKAMMAL_MATN_COUNT = 1;
export const JUZWI_MATN_COUNT = 1;
export const MUNTAKHAB_ASBAAQ_COUNT = 98;
export const SIRF_TAARUF_COUNT = 68;
/** e.g. "1 Mukammal Matn · 1 Juzwi Matn · 98 Muntakhab Asbaaq · 68 Sirf Taaruf" */
export const LIBRARY_BADGE_BREAKDOWN_LABEL =
  `${MUKAMMAL_MATN_COUNT} Mukammal Matn · ${JUZWI_MATN_COUNT} Juzwi Matn · ${MUNTAKHAB_ASBAAQ_COUNT} Muntakhab Asbaaq · ${SIRF_TAARUF_COUNT} Sirf Taaruf`;
export const SAHABIYYAT_ONLY_COUNT = 13;
export const QURANI_MISAL_COUNT = 2;
/** Total profiles (13 Sahabiyyat + 2 Qur'ani misalein). Do not label
 *  this total "Sahabiyyat" without the qualification below. */
export const SAHABIYYAT_COUNT = SAHABIYYAT_ONLY_COUNT + QURANI_MISAL_COUNT; // 15 profiles
export const SAHABIYYAT_COUNT_LABEL_EN =
  `${SAHABIYYAT_ONLY_COUNT} Sahabiyyat + ${QURANI_MISAL_COUNT} Qur'ani Misalein`;
export const SAHABIYYAT_COUNT_LABEL_ROMAN = SAHABIYYAT_COUNT_LABEL_EN;
export const SAHABIYYAT_COUNT_LABEL_URDU =
  `${SAHABIYYAT_ONLY_COUNT} صحابیات + ${QURANI_MISAL_COUNT} قرآنی مثالیں`;
export const SAHABIYYAT_COUNT_LABEL_ARABIC =
  `${SAHABIYYAT_ONLY_COUNT} صحابية + مثالان قرآنيان`;
export const JOURNEY_COUNT = 9;
export const JOURNEY_MIN_DAYS = 7;
export const JOURNEY_MAX_DAYS = 30;
