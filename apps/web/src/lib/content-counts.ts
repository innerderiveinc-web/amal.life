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
 *   wave1 31 + wave2 22 + wave3 23 + treasures 47 = 123 entries.
 *   Seven duplicate entries for the same book were merged into one
 *   entry each (Radd al-Muhtar, Zad al-Mustaqni', Risalah
 *   al-Qayrawaniyyah, Madarij al-Nubuwwah, Sahaba-e-Kiram Ki Misali
 *   Biwiyan, Fatawa Razawiyyah, Al-Bidayah wan-Nihayah); a merged
 *   entry can sit on multiple shelves via also_on_shelves, so shelf
 *   counts add up to more than the catalogue total.
 * - WOMEN_CLASSICAL_CANON in src/data/women-sanctuary-data.ts has 21 books
 *   (CANON-NIS-01 … CANON-NIS-21).
 * - Library total = 123 + 21 = 144 catalogue entries. This is NOT 144
 *   complete books in-app: 1 entry is Mukammal Matn (the Quran, 114
 *   Surahs), 100 are Muntakhab Asbaaq (selected lessons/summaries) and
 *   43 are Sirf Taaruf (introduction/metadata only). Every book shows
 *   its content-state badge; never label the total "144 Kitabein"
 *   without that qualification.
 * - The Library "Sisters" shelf/filter shows the 21 women's books
 *   (the former extra master-corpus duplicate was merged into
 *   CANON-NIS-21). Women's in-app content is muntakhab asbaaq /
 *   khulasa, not complete texts.
 * - DETAILED_SAHABIYYAT_PROFILES in
 *   src/data/sahabiyyat-detailed-biographies.ts has 15 profiles
 *   (sah-01 … sah-15).
 * - JOURNEY_TEMPLATES in src/data/journey-templates-data.ts has 9
 *   journeys with durationDays 7, 10, 14, 14, 14, 14, 21, 21 and 30.
 *   There is no 40-day journey; never label journeys "40-Day".
 * If books/profiles/journeys are added or removed, update the numbers
 * here only; every header/menu/footer label reads from this file.
 */
export const MASTER_LIBRARY_ENTRY_COUNT = 123;
export const WOMEN_BOOK_COUNT = 21;
export const LIBRARY_ENTRY_COUNT =
  MASTER_LIBRARY_ENTRY_COUNT + WOMEN_BOOK_COUNT; // 144 catalogue entries
export const SISTERS_SHELF_ENTRY_COUNT = WOMEN_BOOK_COUNT; // 21
export const SAHABIYYAT_COUNT = 15;
export const JOURNEY_COUNT = 9;
export const JOURNEY_MIN_DAYS = 7;
export const JOURNEY_MAX_DAYS = 30;
