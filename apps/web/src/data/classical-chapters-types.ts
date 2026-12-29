/**
 * AMAL OS — Classical Chapters & Canonical Literature Interfaces
 *
 * Types for multi-chapter classical Arabic/Urdu datasets, local PDF records,
 * and external source links (not AMAL-verified editions).
 */

export interface ClassicalChapter {
  chapterId: string;
  chapterTitleArabic: string;
  chapterTitleUrdu: string;
  chapterTitleEnglish: string;
  /**
   * Arabic text where a genuine excerpt is catalogued. For women's
   * books (CANON-NIS-*) this field historically held only a citation
   * string; those chapters are flagged `arabicMatnKind:
   * 'hawala_citation'` and the citation is also exposed as
   * `hawalaReference` — UI must label it "Hawala (citation)", not
   * "Arabic matn". See chapter-sanitize.ts.
   */
  arabicMatn: string;
  arabicMatnKind?: 'matn' | 'hawala_citation';
  /** Citation/reference string when arabicMatnKind is hawala_citation. */
  hawalaReference?: string;
  /**
   * Honest content kind: 'muntakhab_khulasa' = selected summary,
   * 'derived_khulasa' = summary derived from the named book's topics
   * (not its verbatim text), 'muntakhab_hawala' = selected reference
   * material. Absent = excerpt as catalogued.
   */
  contentKind?: 'muntakhab_khulasa' | 'derived_khulasa' | 'muntakhab_hawala';
  urduTranslation: string;
  englishSynopsis: string;
  scholarlyNotes: string;
}

export interface ClassicalBookWithChapters {
  workId: string;
  chapters: ClassicalChapter[];
  /** External source link as catalogued; NOT an AMAL-verified edition. */
  externalUrl?: string;
  externalName?: string;
  // Legacy verifiedExternalUrl/verifiedExternalName keys still present
  // in some raw chapter JSON files are stripped by chapter-sanitize.ts
  // before any consumer sees them; they are not part of this type and
  // must never be displayed as verification.
}

export interface LocalPdfRecord {
  workId: string;
  pdfUrl: string;
  pdfTitle: string;
  fileSizeBytes: string;
  language: string;
  descriptionUrdu: string;
}
