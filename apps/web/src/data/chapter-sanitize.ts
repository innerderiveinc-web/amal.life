/**
 * AMAL OS — Chapter data sanitiser (data layer, 2026-12-29).
 *
 * Raw chapter JSON files (src/data/chapters/*.json and the public/
 * copies fetched at runtime) still carry legacy fields and a few
 * known defects. Every consumer must pass chapter data through
 * sanitizeBookChapters() — chapters/index.ts does so for the bundled
 * map and classical-chapters-data.ts does so for fetched public JSON —
 * so the following never reach the UI:
 *
 * - Legacy `verifiedExternalUrl` / `verifiedExternalName` keys
 *   (26 differed from current links, some pointed at the wrong book,
 *   names were inflated e.g. "Complete Scan"). Stripped; the honest
 *   external link comes from EXTERNAL_SOURCE_LINKS instead.
 * - Women's books (CANON-NIS-*): `arabicMatn` is only a citation
 *   string (36/36 chapters), not Arabic matn. Flagged
 *   `arabicMatnKind: 'hawala_citation'`, citation exposed as
 *   `hawalaReference`, content labelled derived/muntakhab khulasa.
 * - Jannati Zewar (CANON-NIS-01) and Bahar-e-Shariat chapters whose
 *   chapterTitleArabic repeated one invented book title on every
 *   chapter: replaced with the chapter's own Urdu title so titles
 *   are distinct and real.
 * - Script artifacts: Bengali digits (NIS-01 citation) converted to
 *   Urdu digits; the Russian word in Al-Fiqh al-Akbar's chapter title
 *   (CANON-AQD-002) removed, leaving the correct Arabic title.
 * - Bahar-e-Shariat (CANON-FIQ-HNF-001): the Arabic paragraph is a
 *   fiqh hawala summary, not the book's Urdu text — labelled
 *   `contentKind: 'muntakhab_hawala'`.
 */

import { ClassicalBookWithChapters, ClassicalChapter } from './classical-chapters-types';

const BENGALI_DIGITS = '০১২৩৪৫৬৭৮৯';
const URDU_DIGITS = '۰۱۲۳۴۵۶۷۸۹';

export function fixScriptArtifacts(text: string): string {
  if (!text) return text;
  let out = text.replace(/[০-৯]/g, (d) => URDU_DIGITS[BENGALI_DIGITS.indexOf(d)] ?? d);
  // Al-Fiqh al-Akbar ch.2 title artifact: "...وَالْك приобретение (الْكَسْبُ)"
  out = out.replace(/\s*приобретение\s*/g, ' ');
  out = out.replace(/وَالْك\s+\(الْكَسْبُ\)/g, 'وَالْكَسْبِ');
  return out;
}

function sanitizeChapter(workId: string, chapter: ClassicalChapter): ClassicalChapter {
  const isWomens = workId.startsWith('CANON-NIS-');
  const next: ClassicalChapter = {
    ...chapter,
    chapterTitleArabic: fixScriptArtifacts(chapter.chapterTitleArabic || ''),
    chapterTitleUrdu: fixScriptArtifacts(chapter.chapterTitleUrdu || ''),
    chapterTitleEnglish: fixScriptArtifacts(chapter.chapterTitleEnglish || ''),
    arabicMatn: fixScriptArtifacts(chapter.arabicMatn || ''),
    urduTranslation: fixScriptArtifacts(chapter.urduTranslation || ''),
    englishSynopsis: fixScriptArtifacts(chapter.englishSynopsis || ''),
    scholarlyNotes: fixScriptArtifacts(chapter.scholarlyNotes || ''),
  };

  if (isWomens) {
    // Citation string, not matn — label honestly.
    next.arabicMatnKind = 'hawala_citation';
    next.hawalaReference = next.arabicMatn;
    next.contentKind =
      workId === 'CANON-NIS-01' ? 'derived_khulasa' : 'muntakhab_khulasa';
    // Distinct, real chapter titles: Urdu books have no Arabic chapter
    // titles; the repeated invented Arabic book title is replaced by
    // the chapter's own Urdu title.
    next.chapterTitleArabic = next.chapterTitleUrdu;
  }

  if (workId === 'CANON-FIQ-HNF-001') {
    // Bahar-e-Shariat is an Urdu work; the Arabic paragraph is a
    // muntakhab hawala summary, not the book's text.
    next.contentKind = 'muntakhab_hawala';
    next.arabicMatnKind = 'hawala_citation';
    next.hawalaReference = 'Muntakhab hawala khulasa — Bahar-e-Shariat ka asal Urdu matn nahi';
    if (!next.chapterTitleArabic || next.chapterTitleArabic === next.chapterTitleUrdu) {
      next.chapterTitleArabic = next.chapterTitleUrdu;
    }
    next.scholarlyNotes = next.scholarlyNotes.replace(
      /certified by the highest scholars of Ahl al-Sunnah\.?/i,
      'a widely used Urdu Hanafi reference; in-app material is a selected khulasa.'
    );
  }

  return next;
}

export function sanitizeBookChapters(
  book: ClassicalBookWithChapters
): ClassicalBookWithChapters {
  if (!book || !Array.isArray(book.chapters)) return book;
  const { workId, chapters } = book;
  // Deliberately drop legacy verifiedExternal* and any other raw keys:
  // only workId, sanitised chapters and an honest external link (set by
  // classical-chapters-data from EXTERNAL_SOURCE_LINKS) survive.
  return {
    workId,
    chapters: chapters.map((c) => sanitizeChapter(workId, c)),
  };
}
