/**
 * AMAL OS — Consolidated Duas Source
 *
 * One list for every structured dua/dhikr entry that previously lived in
 * five separate silos:
 *  - Morning/evening adhkar (adhkar-data, 12)
 *  - Motherhood & family duas (women-sanctuary-data, 10)
 *  - Daily-rotation duas (DailyKnowledgeEngine, 12)
 *  - Hajj/Umrah stage duas (OfflineResilienceEngine, 9 stages)
 *  - Masnoon tasbih presets (MasnoonTasbihEngine, 7)
 *
 * Entries are mapped into one shape and de-duplicated by Arabic text, so
 * the same dua appearing in two silos is listed once. The original silo
 * files remain the storage for their own screens; this module is the
 * single source any "all duas" list UI should read from.
 */
import {
  DailyKnowledgeEngine,
  MasnoonTasbihEngine,
  offlineResilienceEngine,
} from '@amal/amal-engine';
import { SUNNAH_ADHKAR_LIST } from './adhkar-data';
import { MOTHERHOOD_FAMILY_DUAS } from './women-sanctuary-data';

export type DuaSource =
  | 'ADHKAR'
  | 'FAMILY'
  | 'DAILY'
  | 'HAJJ'
  | 'TASBIH';

export interface UnifiedDua {
  id: string;
  source: DuaSource;
  titleEnglish: string;
  titleUrdu: string;
  arabicText: string;
  transliteration?: string;
  translationUrdu?: string;
  translationEnglish?: string;
  translationRomanUrdu?: string;
  reference: string;
}

const fromAdhkar: UnifiedDua[] = SUNNAH_ADHKAR_LIST.map((d) => ({
  id: `adhkar-${d.id}`,
  source: 'ADHKAR',
  titleEnglish: d.titleEnglish,
  titleUrdu: d.titleUrdu,
  arabicText: d.arabicText,
  transliteration: d.transliteration,
  translationUrdu: d.translationUrdu,
  translationEnglish: d.translationEnglish,
  reference: d.sourceHadith,
}));

const fromFamily: UnifiedDua[] = MOTHERHOOD_FAMILY_DUAS.map((d) => ({
  id: `family-${d.id}`,
  source: 'FAMILY',
  titleEnglish: d.titleEnglish,
  titleUrdu: d.titleUrdu,
  arabicText: d.arabicText,
  transliteration: d.transliteration,
  translationUrdu: d.translationUrdu,
  translationEnglish: d.translationEnglish,
  translationRomanUrdu: d.translationRomanUrdu,
  reference: d.reference,
}));

const fromDaily: UnifiedDua[] = DailyKnowledgeEngine.getAllDuas().map(
  (d, i) => ({
    id: `daily-${i + 1}`,
    source: 'DAILY' as const,
    titleEnglish: d.titleEnglish,
    titleUrdu: d.titleUrdu,
    arabicText: d.arabicText,
    translationUrdu: d.urduTranslation,
    translationEnglish: d.englishTranslation,
    reference: d.sourceBook,
  })
);

const fromHajj: UnifiedDua[] = offlineResilienceEngine
  .getPilgrimageRites()
  .flatMap((stage) =>
    stage.authenticDuas.map((d, i) => ({
      id: `hajj-${stage.stage.toLowerCase()}-${i + 1}`,
      source: 'HAJJ' as const,
      titleEnglish: `${d.title} (${stage.title})`,
      titleUrdu: stage.titleUrdu,
      arabicText: d.arabic,
      transliteration: d.transliteration,
      translationUrdu: d.urdu,
      translationEnglish: d.englishMeaning,
      translationRomanUrdu: d.romanUrduMeaning,
      reference: d.reference,
    }))
  );

const fromTasbih: UnifiedDua[] = MasnoonTasbihEngine.getAllPresets().map(
  (d) => ({
    id: `tasbih-${d.id}`,
    source: 'TASBIH' as const,
    titleEnglish: d.transliteration,
    titleUrdu: d.urduTranslation,
    arabicText: d.arabicText,
    transliteration: d.transliteration,
    translationUrdu: d.urduTranslation,
    translationEnglish: d.englishTranslation,
    reference: d.hadithSource,
  })
);

function dedupeByArabic(duas: UnifiedDua[]): UnifiedDua[] {
  const seen = new Set<string>();
  const result: UnifiedDua[] = [];
  for (const dua of duas) {
    const key = dua.arabicText.replace(/\s+/g, ' ').trim();
    if (seen.has(key)) continue;
    seen.add(key);
    result.push(dua);
  }
  return result;
}

/** Every structured dua in AMAL web, de-duplicated by Arabic text. */
export const ALL_DUAS: UnifiedDua[] = dedupeByArabic([
  ...fromAdhkar,
  ...fromFamily,
  ...fromDaily,
  ...fromHajj,
  ...fromTasbih,
]);

export const ALL_DUAS_COUNT = ALL_DUAS.length;

/** Family duas re-exported so family-dua UI reads through this source. */
export { MOTHERHOOD_FAMILY_DUAS };
export type { MasnoonFamilyDua } from './women-sanctuary-data';
