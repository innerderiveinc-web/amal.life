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
  arabicMatn: string;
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
  /** Legacy field names still present in chapter JSON data files.
   *  Not displayed anywhere; do not treat as verification. */
  verifiedExternalUrl?: string;
  verifiedExternalName?: string;
}

export interface LocalPdfRecord {
  workId: string;
  pdfUrl: string;
  pdfTitle: string;
  fileSizeBytes: string;
  language: string;
  descriptionUrdu: string;
}
