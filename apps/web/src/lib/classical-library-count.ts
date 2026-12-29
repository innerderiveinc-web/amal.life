import { MASTER_CANONICAL_CORPUS } from '@amal/evidence';
import { WOMEN_CLASSICAL_CANON } from './women-sanctuary-data';
import {
  getBookContentStateCounts,
  getBookChapterCount,
} from './classical-chapters-data';

/**
 * Classical Library entry count derived from the actual data, for
 * screens that already import the corpus. Lightweight surfaces
 * (footer, About, navigation) should use LIBRARY_ENTRY_COUNT from
 * './content-counts' instead, so they do not pull the full datasets
 * into every page bundle. Both must agree: 146 master-corpus entries
 * (123 + 23 candidate additions 2026-12-29) + 21 women's books
 * = 167 catalogue entries (verified 2026-12-29;
 * catalogue entries, not complete books — see content-counts.ts).
 */
export const CLASSICAL_LIBRARY_BOOK_COUNT =
  MASTER_CANONICAL_CORPUS.length + WOMEN_CLASSICAL_CANON.length;

export const CATALOGUE_WORK_IDS: string[] = [
  ...MASTER_CANONICAL_CORPUS.map((w) => w.work_id),
  ...WOMEN_CLASSICAL_CANON.map((b) => b.id),
];

/**
 * Badge counts derived from data (catalogue IDs intersected with the
 * chapter map, so the non-catalogue CANON-FIQ-002 duplicate file
 * never inflates them): 1 Mukammal / 1 Juzwi (Madarij Jild 1 pilot)
 * / 98 Muntakhab / 67 Sirf Taaruf = 167 at 2026-12-30. Lightweight surfaces
 * use the matching constants in './content-counts'.
 */
export const LIBRARY_CONTENT_STATE_COUNTS =
  getBookContentStateCounts(CATALOGUE_WORK_IDS);

/** In-app chapter count for a catalogue entry (cards/badges). */
export { getBookChapterCount };
