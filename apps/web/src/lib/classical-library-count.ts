import { MASTER_CANONICAL_CORPUS } from '@amal/evidence';
import { WOMEN_CLASSICAL_CANON } from './women-sanctuary-data';

/**
 * Classical Library entry count derived from the actual data, for
 * screens that already import the corpus. Lightweight surfaces
 * (footer, About, navigation) should use LIBRARY_ENTRY_COUNT from
 * './content-counts' instead, so they do not pull the full datasets
 * into every page bundle. Both must agree: 123 master-corpus entries
 * + 21 women's books = 144 catalogue entries (verified 2026-12-29;
 * catalogue entries, not complete books — see content-counts.ts).
 */
export const CLASSICAL_LIBRARY_BOOK_COUNT =
  MASTER_CANONICAL_CORPUS.length + WOMEN_CLASSICAL_CANON.length;
