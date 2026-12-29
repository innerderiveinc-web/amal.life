#!/usr/bin/env node
/**
 * library-verify.mjs — AMAL OS full-text library data gate.
 * Plain Node, no dependencies. Plan: docs/FULL_TEXT_PLAN_2026-12-29.md §4.
 *
 * Usage:
 *   node apps/web/scripts/library-verify.mjs [libraryV1Dir]
 * Default dir: apps/web/public/data/library/v1 (relative to this script).
 *
 * Checks (FAIL = exit 1):
 *   - manifest.json schema: { version, books: [{ workId, badge,
 *     coveragePct, sourceFile, edition, rights, segments, words,
 *     textHash, tocUrl }] }; badge MUKAMMAL_MATN | JUZWI_MATN;
 *     MUKAMMAL_MATN requires coveragePct >= 98; duplicate workId fails.
 *   - toc.json per book: workId matches, chapters non-empty, chapter
 *     ids unique, pageStart <= pageEnd when both present.
 *   - chunk-*.json per chapter: workId/chapterId match, segments
 *     non-empty, segment ids unique across the whole book, text
 *     non-empty. Chunk file > 200 KB = WARN (split it).
 *   - manifest.segments equals the actual segment count.
 *   - textHash recomputed and compared. Contract: sha256 hex
 *     (optionally "sha256:"-prefixed) of every segment in toc order,
 *     text NFC-normalized, trimmed, internal whitespace collapsed to
 *     single spaces, joined with "\n".
 *   - The same textHash on two different books = FAIL (wrong-book
 *     text served under two titles — the 2026-12-29 audit failure).
 * WARN only: manifest.words off by >2% from recount, orphan chunk
 * files in a book folder that no toc chapter references.
 *
 * A missing manifest is a FAIL, not a pass: no book may carry a
 * Mukammal/Juzwi badge in the app until this script passes on the
 * placed data.
 */
import { createHash } from 'node:crypto';
import { existsSync, readFileSync, readdirSync, statSync } from 'node:fs';
import { dirname, join, resolve } from 'node:path';
import { fileURLToPath } from 'node:url';

const scriptDir = dirname(fileURLToPath(import.meta.url));
const root = process.argv[2]
  ? resolve(process.argv[2])
  : join(scriptDir, '..', 'public', 'data', 'library', 'v1');

const CHUNK_WARN_BYTES = 200 * 1024;
let failures = 0;
let warnings = 0;

function fail(msg) {
  failures += 1;
  console.error(`FAIL  ${msg}`);
}
function warn(msg) {
  warnings += 1;
  console.warn(`WARN  ${msg}`);
}
function isNonEmptyString(v) {
  return typeof v === 'string' && v.trim().length > 0;
}
function readJson(path, label) {
  try {
    return JSON.parse(readFileSync(path, 'utf8'));
  } catch (err) {
    fail(`${label}: cannot read/parse ${path} (${err.message})`);
    return null;
  }
}
/**
 * Map a manifest/toc reference (URL path, relative path or bare file
 * name) to a file inside the v1 root. "/data/library/v1/X/toc.json"
 * and "X/toc.json" both resolve to <root>/X/toc.json; a bare
 * "chunk-001.json" resolves inside the book folder.
 */
function resolveRef(ref, bookDir) {
  if (!isNonEmptyString(ref)) return null;
  let p = ref.replace(/^https?:\/\/[^/]+/i, '');
  const marker = '/data/library/v1/';
  const at = p.indexOf(marker);
  if (at !== -1) p = p.slice(at + marker.length);
  p = p.replace(/^\//, '').replace(/^\.\//, '');
  if (!p.includes('/')) return join(bookDir, p);
  return join(root, p);
}
function normalizeText(text) {
  return text.normalize('NFC').trim().replace(/\s+/g, ' ');
}

const manifestPath = join(root, 'manifest.json');
if (!existsSync(manifestPath)) {
  console.error(
    `FAIL  manifest not found: ${manifestPath}\n` +
      '      Full-text data is not placed yet; no Mukammal/Juzwi badge may ship until it is.'
  );
  process.exit(1);
}
const manifest = readJson(manifestPath, 'manifest');
if (!manifest) process.exit(1);
if (manifest.version === undefined || manifest.version === null) {
  fail('manifest: missing "version"');
}
if (!Array.isArray(manifest.books) || manifest.books.length === 0) {
  fail('manifest: "books" must be a non-empty array');
  process.exit(1);
}

const seenWorkIds = new Set();
const hashOwner = new Map(); // normalized textHash -> workId

for (const book of manifest.books) {
  const label = `book ${book?.workId ?? '(no workId)'}`;
  for (const field of [
    'workId', 'badge', 'coveragePct', 'sourceFile', 'edition',
    'rights', 'segments', 'words', 'textHash', 'tocUrl',
  ]) {
    if (book[field] === undefined || book[field] === null || book[field] === '') {
      fail(`${label}: manifest missing "${field}"`);
    }
  }
  if (!isNonEmptyString(book.workId)) continue;
  if (seenWorkIds.has(book.workId)) fail(`${label}: duplicate workId in manifest`);
  seenWorkIds.add(book.workId);
  if (!['MUKAMMAL_MATN', 'JUZWI_MATN'].includes(book.badge)) {
    fail(`${label}: badge must be MUKAMMAL_MATN or JUZWI_MATN, got ${JSON.stringify(book.badge)}`);
  }
  if (typeof book.coveragePct !== 'number' || book.coveragePct < 0 || book.coveragePct > 100) {
    fail(`${label}: coveragePct must be a number 0-100`);
  } else if (book.badge === 'MUKAMMAL_MATN' && book.coveragePct < 98) {
    fail(`${label}: MUKAMMAL_MATN requires coveragePct >= 98, got ${book.coveragePct} (use JUZWI_MATN)`);
  }
  for (const field of ['sourceFile', 'edition', 'rights', 'tocUrl']) {
    if (!isNonEmptyString(book[field])) fail(`${label}: "${field}" must be a non-empty string`);
  }

  const bookDir = join(root, book.workId);
  const tocPath = resolveRef(book.tocUrl, bookDir);
  if (!tocPath || !existsSync(tocPath)) {
    fail(`${label}: toc file not found (${book.tocUrl} -> ${tocPath})`);
    continue;
  }
  const toc = readJson(tocPath, label);
  if (!toc) continue;
  if (toc.workId !== book.workId) {
    fail(`${label}: toc workId ${JSON.stringify(toc.workId)} does not match manifest`);
  }
  if (!isNonEmptyString(toc.title)) warn(`${label}: toc title missing`);
  if (!Array.isArray(toc.chapters) || toc.chapters.length === 0) {
    fail(`${label}: toc chapters must be a non-empty array`);
    continue;
  }

  const chapterIds = new Set();
  const segmentIds = new Set();
  const referencedChunks = new Set();
  const normalizedSegments = [];
  let segmentCount = 0;
  let wordCount = 0;

  for (const chapter of toc.chapters) {
    const clabel = `${label} chapter ${chapter?.id ?? '(no id)'}`;
    if (!isNonEmptyString(chapter.id)) { fail(`${clabel}: missing id`); continue; }
    if (chapterIds.has(chapter.id)) fail(`${clabel}: duplicate chapter id`);
    chapterIds.add(chapter.id);
    if (!isNonEmptyString(chapter.title)) warn(`${clabel}: title missing`);
    if (
      typeof chapter.pageStart === 'number' &&
      typeof chapter.pageEnd === 'number' &&
      chapter.pageStart > chapter.pageEnd
    ) {
      fail(`${clabel}: pageStart ${chapter.pageStart} > pageEnd ${chapter.pageEnd}`);
    }
    const chunkPath = resolveRef(chapter.chunk, bookDir);
    if (!chunkPath || !existsSync(chunkPath)) {
      fail(`${clabel}: chunk file not found (${chapter.chunk} -> ${chunkPath})`);
      continue;
    }
    referencedChunks.add(chunkPath);
    const size = statSync(chunkPath).size;
    if (size > CHUNK_WARN_BYTES) {
      warn(`${clabel}: chunk is ${Math.round(size / 1024)} KB (> 200 KB) — split it`);
    }
    let chunk = readJson(chunkPath, clabel);
    if (!chunk) continue;
    if (chunk.workId !== book.workId) {
      fail(`${clabel}: chunk workId ${JSON.stringify(chunk.workId)} does not match ${book.workId}`);
    }
    if (Array.isArray(chunk.chapters)) {
      const found = chunk.chapters.find((c) => c.id === chapter.id);
      chunk = found ? { workId: chunk.workId, chapterId: found.id, segments: found.segments } : chunk;
    }
    if (chunk.chapterId !== chapter.id) {
      fail(`${clabel}: chunk chapterId ${JSON.stringify(chunk.chapterId)} does not match toc chapter id`);
    }
    if (!Array.isArray(chunk.segments) || chunk.segments.length === 0) {
      fail(`${clabel}: segments must be a non-empty array`);
      continue;
    }
    for (const segment of chunk.segments) {
      if (!isNonEmptyString(segment.id)) {
        fail(`${clabel}: segment missing id`);
        continue;
      }
      if (segmentIds.has(segment.id)) {
        fail(`${label}: duplicate segment id ${JSON.stringify(segment.id)}`);
      }
      segmentIds.add(segment.id);
      if (!isNonEmptyString(segment.text)) {
        fail(`${label} segment ${segment.id}: text empty`);
        continue;
      }
      const normalized = normalizeText(segment.text);
      normalizedSegments.push(normalized);
      segmentCount += 1;
      wordCount += normalized.split(' ').filter(Boolean).length;
    }
  }

  if (typeof book.segments === 'number' && book.segments !== segmentCount) {
    fail(`${label}: manifest segments ${book.segments} != actual ${segmentCount}`);
  }
  if (typeof book.words === 'number' && book.words > 0) {
    const drift = Math.abs(book.words - wordCount) / book.words;
    if (drift > 0.02) {
      warn(`${label}: manifest words ${book.words} vs recount ${wordCount} (${(drift * 100).toFixed(1)}% drift)`);
    }
  }

  const recomputed = createHash('sha256')
    .update(normalizedSegments.join('\n'), 'utf8')
    .digest('hex');
  const declared = String(book.textHash ?? '').replace(/^sha256:/i, '').toLowerCase();
  if (!/^[0-9a-f]{64}$/.test(declared)) {
    fail(`${label}: textHash is not a sha256 hex digest`);
  } else if (declared !== recomputed) {
    fail(`${label}: textHash mismatch (manifest ${declared.slice(0, 12)}… != recomputed ${recomputed.slice(0, 12)}…)`);
  }
  const owner = hashOwner.get(recomputed);
  if (owner && owner !== book.workId) {
    fail(`${label}: same textHash as ${owner} — wrong-book text under two titles`);
  }
  hashOwner.set(recomputed, book.workId);

  if (existsSync(bookDir)) {
    for (const name of readdirSync(bookDir)) {
      if (/^chunk-.*\.json$/.test(name) && !referencedChunks.has(join(bookDir, name))) {
        warn(`${label}: orphan chunk file not referenced by toc: ${name}`);
      }
    }
  }

  console.log(
    `OK    ${book.workId}: ${book.badge} ${book.coveragePct}% · ` +
      `${toc.chapters.length} chapters · ${segmentCount} segments · ` +
      `${wordCount} words · hash ${recomputed.slice(0, 12)}…`
  );
}

console.log(
  `\n${manifest.books.length} book(s) checked · ${failures} failure(s) · ${warnings} warning(s)`
);
process.exit(failures > 0 ? 1 : 0);
