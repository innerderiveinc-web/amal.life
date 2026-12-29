/**
 * AMAL OS Library — full-text (Mukammal / Juzwi Matn) static registry.
 *
 * Architecture: docs/FULL_TEXT_PLAN_2026-12-29.md §4. The actual text
 * lives OUTSIDE the JS bundle as lazy-fetched JSON under
 *   public/data/library/v1/manifest.json
 *   public/data/library/v1/<workId>/toc.json
 *   public/data/library/v1/<workId>/chunk-*.json
 * and is loaded only when a reader opens that book
 * (components/library/FullTextReader.tsx).
 *
 * This file is the lightweight static map the badge logic reads, so
 * library cards/headers can show an honest badge without fetching the
 * manifest. It MUST agree with manifest.json; scripts/library-verify.mjs
 * is the gate that checks the data side. Only add a book here when its
 * toc/chunks are actually placed and verified — never ahead of the text.
 *
 * Data contract (coordinator-placed files):
 *   manifest.json: { version, books: [{ workId, badge, coveragePct,
 *     sourceFile, edition, rights, segments, words, textHash, tocUrl }] }
 *   toc.json:      { workId, title, chapters: [{ id, title,
 *     pageStart, pageEnd, chunk }] }   // chunk = file name or URL
 *   chunk-*.json:  { workId, chapterId,
 *     segments: [{ id, page, text }] }
 *   textHash: sha256 hex (optionally "sha256:"-prefixed) of the
 *     normalized text — every segment in toc order, text NFC-normalized,
 *     trimmed, internal whitespace collapsed to single spaces, joined
 *     with "\n". library-verify.mjs recomputes exactly this.
 */

export type FullTextBadge = 'MUKAMMAL_MATN' | 'JUZWI_MATN';

export interface FullTextBookStatic {
  workId: string;
  badge: FullTextBadge;
  /** Coverage of the stated scope (e.g. Volume 1), percent. */
  coveragePct: number;
  /** Human scope label, e.g. "Jild 1 mukammal". */
  coverageLabel: string;
  tocUrl: string;
}

export const FULLTEXT_MANIFEST_URL = '/data/library/v1/manifest.json';

/**
 * Books with real full text in-app. Pilot (2026-12-30):
 * Madarij an-Nubuwwah Vol. 1 (English) — Juzwi Matn, ~99% of Vol. 1.
 * The rest of the catalogue has no full text yet and must not appear here.
 */
export const FULLTEXT_BOOKS: Record<string, FullTextBookStatic> = {
  'CANON-SIR-MADARIJ': {
    workId: 'CANON-SIR-MADARIJ',
    badge: 'JUZWI_MATN',
    coveragePct: 99,
    coverageLabel: 'Jild 1 mukammal',
    tocUrl: '/data/library/v1/CANON-SIR-MADARIJ/toc.json',
  },
};

export function getFullTextBook(
  workId: string
): FullTextBookStatic | undefined {
  return FULLTEXT_BOOKS[workId];
}

/* ---- Shapes of the lazy-fetched JSON (see contract above) ---- */

export interface FullTextManifestBook {
  workId: string;
  badge: FullTextBadge;
  coveragePct: number;
  sourceFile: string;
  edition: string;
  rights: string;
  segments: number;
  words: number;
  textHash: string;
  tocUrl: string;
}

export interface FullTextManifest {
  version: number | string;
  books: FullTextManifestBook[];
}

export interface FullTextTocChapter {
  id: string;
  title: string;
  pageStart?: number;
  pageEnd?: number;
  /** Chunk file name (relative to the toc) or absolute URL/path. */
  chunk: string;
}

export interface FullTextToc {
  workId: string;
  title: string;
  chapters: FullTextTocChapter[];
}

export interface FullTextSegment {
  id: string;
  page?: number | string;
  text: string;
}

export interface FullTextChunk {
  workId: string;
  chapterId: string;
  segments: FullTextSegment[];
}
