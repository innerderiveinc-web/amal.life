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
 * Verified against the actual data on 2026-12-29 by counting entries:
 * - MASTER_CANONICAL_CORPUS (packages/evidence corpus waves):
 *   wave1 31 + wave2 22 + wave3 24 + treasures 53 = 130 entries.
 * - WOMEN_CLASSICAL_CANON in src/data/women-sanctuary-data.ts has 21 books
 *   (CANON-NIS-01 … CANON-NIS-21; categories fiqh_taharah 5 +
 *   ummahat_banat 8 + sahabiyyat_muhaddithat 5 + salihat_tarbiyat 3 = 21).
 * - Library total = 130 + 21 = 151 catalogue entries. Note: a few works
 *   are listed twice under different categories/editions (e.g.
 *   Al-Bidayah wan-Nihayah under both Sirah and History), so 151 is the
 *   entry count, not a count of unique titles.
 * - The Library "Sisters" shelf/filter shows 22 entries: the 21 women's
 *   books plus CANON-SAHABIYYAT-001 from the master corpus.
 * - DETAILED_SAHABIYYAT_PROFILES in
 *   src/data/sahabiyyat-detailed-biographies.ts has 15 profiles
 *   (sah-01 … sah-15).
 * - JOURNEY_TEMPLATES in src/data/journey-templates-data.ts has 9
 *   journeys with durationDays 7, 10, 14, 14, 14, 14, 21, 21 and 30.
 *   There is no 40-day journey; never label journeys "40-Day".
 * If books/profiles/journeys are added or removed, update the numbers
 * here only; every header/menu/footer label reads from this file.
 */
export const MASTER_LIBRARY_ENTRY_COUNT = 130;
export const WOMEN_BOOK_COUNT = 21;
export const LIBRARY_ENTRY_COUNT =
  MASTER_LIBRARY_ENTRY_COUNT + WOMEN_BOOK_COUNT; // 151
export const SISTERS_SHELF_ENTRY_COUNT = WOMEN_BOOK_COUNT + 1; // 22
export const SAHABIYYAT_COUNT = 15;
export const JOURNEY_COUNT = 9;
export const JOURNEY_MIN_DAYS = 7;
export const JOURNEY_MAX_DAYS = 30;
