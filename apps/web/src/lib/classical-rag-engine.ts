import { MASTER_CANONICAL_CORPUS, CanonicalEditionRecord } from '@amal/evidence';
import { CLASSICAL_BOOKS_CHAPTERS, ClassicalChapter } from '../data/classical-chapters-data';
import {
  expandQueryTokens,
  isAskStopWord,
  variantsMatchText,
} from './ask-search';

export interface ClassicalAuthorityMatch {
  workId: string;
  bookTitleArabic: string;
  bookTitleTransliterated: string;
  authorName: string;
  authorDeathHijri: number;
  discipline: string;
  chapterIndex: number;
  chapter: ClassicalChapter;
  relevanceScore: number;
}

// Stop words (English + Roman Urdu question words) live in ask-search.ts.

/**
 * Normalizes user queries across Arabic, Urdu, and English Latin transliteration diacritics.
 */
export function normalizeQuery(str: string): string {
  if (!str) return '';
  return str
    .toLowerCase()
    // Latin transliteration diacritics
    .replace(/[āáàâä]/g, 'a')
    .replace(/[īíìîï]/g, 'i')
    .replace(/[ūúùûü]/g, 'u')
    .replace(/[ḥ]/g, 'h')
    .replace(/[ṣ]/g, 's')
    .replace(/[ḍ]/g, 'd')
    .replace(/[ṭ]/g, 't')
    .replace(/[ẓ]/g, 'z')
    .replace(/['"`ʻʿʾ]/g, '')
    // Arabic / Urdu diacritics & Tatweel
    .replace(/[\u064B-\u065F\u0670\u0640]/g, '')
    .replace(/[أإآٱ]/g, 'ا')
    .replace(/[يىئ]/g, 'ی')
    .replace(/ك/g, 'ک')
    .replace(/[ةهہۃ]/g, 'ہ')
    .replace(/[ؤ]/g, 'و')
    .replace(/[\s\-_]+/g, ' ')
    .trim();
}

/**
 * Classical book matcher.
 * Finds chapters whose title/text matches the query tokens. Results are
 * keyword matches only — they are not a fatwa and may be incomplete.
 */
export function findClassicalAuthorities(query: string, maxResults = 3): ClassicalAuthorityMatch[] {
  const normQuery = normalizeQuery(query);
  if (!normQuery || normQuery.length < 2) return [];

  const rawTokens = normQuery.split(' ');
  const queryTokens = rawTokens.filter((t) => t.length > 2 && !isAskStopWord(t));
  // Roman Urdu keyword layer: each token also matches its English /
  // Urdu-Arabic script corpus terms (sabr -> patience / صبر, etc.).
  const expandedTokens = expandQueryTokens(queryTokens);
  if (queryTokens.length === 0 && rawTokens.length > 0) {
    queryTokens.push(...rawTokens);
  }

  const matches: ClassicalAuthorityMatch[] = [];

  const bookMetaMap = new Map<string, CanonicalEditionRecord>();
  for (const b of MASTER_CANONICAL_CORPUS) {
    bookMetaMap.set(b.work_id, b);
  }

  for (const [workId, book] of Object.entries(CLASSICAL_BOOKS_CHAPTERS)) {
    if (!book || !book.chapters) continue;
    const meta = bookMetaMap.get(workId);
    if (!meta) continue; // merged/removed catalogue entries never surface as references

    const normBookTitle = normalizeQuery(meta?.title_transliterated || '');
    const normBookAr = normalizeQuery(meta?.title_arabic || '');
    const normAuthor = normalizeQuery(meta?.author_name || '');
    const normDiscipline = normalizeQuery(meta?.discipline || '');

    book.chapters.forEach((chapter, chapterIdx) => {
      // Never surface an empty chapter as a reference.
      const hasText =
        (chapter.arabicMatn || '').trim().length >= 3 ||
        (chapter.urduTranslation || '').trim().length >= 3 ||
        (chapter.englishSynopsis || '').trim().length >= 3;
      if (!hasText) return;
      let score = 0;

      const normTitleAr = normalizeQuery(chapter.chapterTitleArabic);
      const normTitleUr = normalizeQuery(chapter.chapterTitleUrdu);
      const normTitleEn = normalizeQuery(chapter.chapterTitleEnglish);
      const normSynopsis = normalizeQuery(chapter.englishSynopsis);
      const normUrdu = normalizeQuery(chapter.urduTranslation);
      const normArabic = normalizeQuery(chapter.arabicMatn);

      // 1. Exact phrase matches (High Priority)
      if (normTitleEn.includes(normQuery) || normTitleUr.includes(normQuery) || normTitleAr.includes(normQuery)) {
        score += 80;
      }
      if (normSynopsis.includes(normQuery)) {
        score += 50;
      }
      if (normUrdu.includes(normQuery)) {
        score += 45;
      }
      if (normArabic.includes(normQuery)) {
        score += 60;
      }

      // 2. Meaningful token matches (Roman Urdu tokens match through
      // their expanded corpus variants; counted once per query token)
      let matchedTokens = 0;
      for (const { variants } of expandedTokens) {
        let tokHit = false;
        if (
          variantsMatchText(variants, normTitleEn) ||
          variantsMatchText(variants, normTitleUr) ||
          variantsMatchText(variants, normTitleAr)
        ) {
          score += 20;
          tokHit = true;
        }
        if (variantsMatchText(variants, normSynopsis)) {
          score += 15;
          tokHit = true;
        }
        if (variantsMatchText(variants, normUrdu)) {
          score += 12;
          tokHit = true;
        }
        if (variantsMatchText(variants, normArabic)) {
          score += 18;
          tokHit = true;
        }
        // Discipline match (seerat -> SIRAH, hadith -> HADITH): the
        // chapter genuinely belongs to the asked subject.
        if (normDiscipline && variantsMatchText(variants, normDiscipline)) {
          score += 10;
          tokHit = true;
        }
        if (tokHit) matchedTokens++;
      }

      // Reward multi-token coherence
      if (queryTokens.length > 1 && matchedTokens >= queryTokens.length) {
        score += 40;
      }

      // 3. Author / Book title relevance (boost only — never counts as
      // a matched token, so a title coincidence alone cannot surface)
      for (const { variants } of expandedTokens) {
        if (
          variantsMatchText(variants, normAuthor) ||
          variantsMatchText(variants, normBookTitle) ||
          variantsMatchText(variants, normBookAr)
        ) {
          score += 25;
        }
      }

      // Require a real token/phrase hit, not only a book-title coincidence,
      // and at least half the query tokens for multi-token queries.
      const minMatchedTokens = Math.max(1, Math.ceil(queryTokens.length / 2));
      if (score >= 20 && matchedTokens >= minMatchedTokens) {
        matches.push({
          workId,
          bookTitleArabic: meta.title_arabic,
          bookTitleTransliterated: meta.title_transliterated,
          authorName: meta?.author_name || '',
          authorDeathHijri: meta?.author_death_hijri || 0,
          discipline: meta?.discipline || '',
          chapterIndex: chapterIdx,
          chapter,
          relevanceScore: score,
        });
      }
    });
  }

  // Sort descending by relevance score, then deduplicate: the same
  // chapter text stored under two catalogue titles (a known duplicate
  // in the chapter data) is shown once, under the higher-ranked title,
  // never as two separate references.
  const seenChapterText = new Set<string>();
  const deduped: ClassicalAuthorityMatch[] = [];
  for (const match of matches.sort((a, b) => b.relevanceScore - a.relevanceScore)) {
    const textKey = normalizeQuery(
      `${match.chapter.arabicMatn || ''} ${match.chapter.urduTranslation || ''}`
    ).slice(0, 240);
    if (textKey.length >= 20 && seenChapterText.has(textKey)) continue;
    if (textKey.length >= 20) seenChapterText.add(textKey);
    deduped.push(match);
    if (deduped.length >= maxResults) break;
  }
  return deduped;
}
