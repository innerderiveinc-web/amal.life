import React, { useState, useEffect } from 'react';
import Head from 'next/head';
import Link from 'next/link';
import { useRouter } from 'next/router';
import { Navigation } from '../components/Navigation';
import { AmalTheme } from '@amal/ui';
import { MASTER_CANONICAL_CORPUS, CanonicalEditionRecord } from '@amal/evidence';
import { WOMEN_CLASSICAL_CANON } from '../lib/women-sanctuary-data';
import { QURAN_SURAHS_COLLECTION, QuranSurahData } from '../lib/quran-surahs-data';
import { ALL_114_SURAHS, QuranSurahMeta } from '../lib/quran-114-directory';
import { getBookChapters, getBookContentState, ClassicalBookWithChapters } from '../lib/classical-chapters-data';
import { SAHABIYYAT_COUNT_LABEL_EN, SAHABIYYAT_COUNT_LABEL_URDU, SAHABIYYAT_COUNT_LABEL_ARABIC, MUKAMMAL_MATN_COUNT, JUZWI_MATN_COUNT, MUNTAKHAB_ASBAAQ_COUNT, SIRF_TAARUF_COUNT } from '../lib/content-counts';

const WOMEN_CANONICAL_EDITIONS: CanonicalEditionRecord[] = WOMEN_CLASSICAL_CANON.map((b) => ({
  work_id: b.id,
  title_arabic: b.titleArabic || b.titleUrdu,
  title_transliterated: b.titleEnglish,
  author_name: b.authorEnglish,
  // 0 = living author or death year not recorded (never invent 1400 AH).
  author_death_hijri: (b as any).authorDeathHijri ?? 0,
  discipline: b.category === 'fiqh_taharah' ? 'HANAFI_FIQH' : 'ISLAMIC_HISTORY',
  edition_publisher: 'Not recorded in catalogue (external link where shown)',
  publication_city: 'Not recorded in catalogue',
  critical_editor_muhaqqiq: 'Not recorded in catalogue',
  volume_count: 1,
  rights_status: 'RIGHTS_NOT_RECORDED' as any,
  scholarly_consensus_summary: b.scholarlyConsensusUrdu,
  // Per-book description, carried through for the detail page. Defensive:
  // accept current and possible renamed fields from the books data.
  ...({
    description:
      (b as any).descriptionEnglish || (b as any).description || (b as any).description_english || '',
    description_urdu:
      (b as any).descriptionUrdu || (b as any).description_urdu || '',
  } as any),
  scholarly_authority_level: b.classicalSourceTier as any,
  canonical_tier: (b.classicalSourceTier === 'TIER_A_CANONICAL'
    ? 'TIER_A_CANONICAL'
    : b.classicalSourceTier === 'TIER_B_CLASSICAL_AUTHORITATIVE'
    ? 'TIER_B_CLASSICAL_AUTHORITATIVE'
    : 'TIER_C_LATER_CLASSICAL') as 'TIER_A_CANONICAL' | 'TIER_B_CLASSICAL_AUTHORITATIVE' | 'TIER_C_LATER_CLASSICAL',
}));

export const ALL_CANONICAL_WORKS: CanonicalEditionRecord[] = [
  // Honest display label (parallel C2 fix, reapplied 2026-12-29): in-app
  // content is an excerpt (2 chapters, 5 sample questions), not 350 Q&A.
  ...MASTER_CANONICAL_CORPUS.map((w) =>
    w.work_id === 'CANON-SIRAH-350-QA'
      ? { ...w, title_transliterated: 'Sirah Questions & Answers — Excerpt (in-app: 2 chapters, 5 sample questions)' }
      : w
  ),
  ...WOMEN_CANONICAL_EDITIONS,
];
// Badge counts: single-source constants from lib/content-counts.ts,
// identical on server and client. (Previously derived here by reducing
// over the chapter map; a stale dev-server SSR bundle could render the
// pre-pilot split 99 Muntakhab while the client hydrated 98, causing a
// hydration mismatch. Constants verified against data 2026-12-30:
// 1 Mukammal / 1 Juzwi / 98 Muntakhab / 67 Sirf Taaruf = 167.)
export const LIBRARY_BADGE_COUNTS = {
  MUKAMMAL_MATN: MUKAMMAL_MATN_COUNT,
  JUZWI_MATN: JUZWI_MATN_COUNT,
  MUNTAKHAB_ASBAAQ: MUNTAKHAB_ASBAAQ_COUNT,
  SIRF_TAARUF: SIRF_TAARUF_COUNT,
};
import { AyahWisdomModal } from '../components/AyahWisdomModal';
import { showAmalToast } from '../components/Toast';
import { UniversalContentShareModal, UniversalCardPayload } from '../components/cards/UniversalContentShareModal';
import { LibrarySidebar } from '../components/library/LibrarySidebar';
import { LibraryWorkDetail } from '../components/library/LibraryWorkDetail';
import { LibraryReaderModal } from '../components/library/LibraryReaderModal';
import { LibraryGridView } from '../components/library/LibraryGridView';
import { LibraryBookshelfView } from '../components/library/LibraryBookshelfView';
import { useLanguage } from '../context/LanguageContext';

export default function LibraryPage() {
  const { t, isUrdu, isArabic } = useLanguage();
  const router = useRouter();
  const [search, setSearch] = useState('');
  const [selectedDiscipline, setSelectedDiscipline] = useState('ALL');
  const [selectedWork, setSelectedWork] = useState<CanonicalEditionRecord | null>(ALL_CANONICAL_WORKS[0] || null);
  const [sharePayload, setSharePayload] = useState<UniversalCardPayload | null>(null);

  // View Mode: Shelves (Categorized), Grid (Paginated 12/page), or Split (Researcher index)
  const [viewMode, setViewMode] = useState<'SHELVES' | 'GRID' | 'SPLIT'>('SHELVES');
  const [isSanadInspectorOpen, setIsSanadInspectorOpen] = useState(false);

  // In-App Reader State
  const [isReaderModalOpen, setIsReaderModalOpen] = useState(false);
  const [readerTheme, setReaderTheme] = useState<'CLEAN' | 'SEPIA' | 'DARK'>('CLEAN');
  const [fontSize, setFontSize] = useState<number>(18);

  // Quran 114 Surahs Reader State
  const [selectedSurahNumber, setSelectedSurahNumber] = useState<number>(1);
  const [surahSearchFilter, setSurahSearchFilter] = useState<string>('');
  const [loadedSurahsCache, setLoadedSurahsCache] = useState<Record<number, QuranSurahData>>(() => {
    const initial: Record<number, QuranSurahData> = {};
    for (const s of QURAN_SURAHS_COLLECTION) {
      initial[s.surahNumber] = s;
    }
    return initial;
  });
  const [isLoadingSurah, setIsLoadingSurah] = useState<boolean>(false);
  const [surahFetchError, setSurahFetchError] = useState<string | null>(null);

  // Multi-Chapter Classical Book Sub-State
  const [selectedChapterIndex, setSelectedChapterIndex] = useState<number>(0);

  // Smart Resume / Bookmark Persistence State
  const [libraryLastRead, setLibraryLastRead] = useState<{
    workId: string;
    chapterIndex: number;
    workTitleArabic: string;
    workTitleTransliterated: string;
    chapterTitleUrdu?: string;
    timestamp: number;
  } | null>(null);

  // Quran Ayah Wisdom Modal State
  const [activeWisdomAyah, setActiveWisdomAyah] = useState<{ surahNumber: number; ayahNumber: number } | null>(null);

  // Restore Last Read Classical Library Book on Mount
  useEffect(() => {
    if (typeof window === 'undefined') return;
    try {
      const saved = localStorage.getItem('amal_last_read_library');
      if (saved) {
        const parsed = JSON.parse(saved);
        const knownWork =
          parsed && parsed.workId
            ? ALL_CANONICAL_WORKS.find((w) => w.work_id === parsed.workId)
            : undefined;
        if (knownWork) {
          // Titles come from the catalogue, not from storage, so a stale
          // or seeded value can never display a book that was not read.
          setLibraryLastRead({
            ...parsed,
            workTitleArabic: knownWork.title_arabic,
            workTitleTransliterated: knownWork.title_transliterated,
          });
        } else {
          localStorage.removeItem('amal_last_read_library');
        }
      }
    } catch (e) {
      console.warn('Failed to load last read library position:', e);
    }
  }, []);

  const filterCategories = [
    { key: 'ALL', label: `${t('All Works', 'تمام کتب', 'جميع الكتب', 'Tamam Kutub')} (${ALL_CANONICAL_WORKS.length})` },
    { key: 'SISTERS', label: `${t('Women\'s Books & Sahabiyyat', 'گوشۂ خواتین و صحابیات', 'كتب النساء والصحابيات', 'Kutub-e-Khawateen o Sahabiyyat')} (${WOMEN_CLASSICAL_CANON.length})` },
    { key: 'DUA', label: t('Duas & Liturgies', 'ادعیہ و اوراد', 'الأدعية والأوراد', 'Duas & Liturgies') },
    { key: 'HADITH', label: t('Hadith & Commentaries', 'حدیث و شروحات', 'الحديث والشروح', 'Hadith o Shurooh') },
    { key: 'TAFSIR', label: t('Tafsir', 'تفسیر قرآن', 'التفسير', 'Tafsir') },
    { key: 'HANAFI', label: t('Hanafi Fiqh', 'فقہ حنفی', 'الفقه الحنفي', 'Hanafi Fiqh') },
    { key: 'MALIKI', label: t('Maliki Fiqh', 'فقہ مالکی', 'الفقه المالكي', 'Maliki Fiqh') },
    { key: 'SHAFII', label: t('Shafi\'i Fiqh', 'فقہ شافعی', 'الفقه الشافعي', 'Shafi\'i Fiqh') },
    { key: 'HANBALI', label: t('Hanbali Fiqh', 'فقہ حنبلی', 'الفقه الحنبلي', 'Hanbali Fiqh') },
    { key: 'USUL', label: t('Usul & Principles', 'اصول و قواعد', 'الأصول والقواعد', 'Usool o Qawaid') },
    { key: 'MUSTALAH', label: t('Mustalah Hadith', 'اصولِ حدیث', 'مصطلح الحديث', 'Mustalah Hadith') },
    { key: 'AQEEDAH', label: t('Aqeedah', 'عقائد و کلام', 'العقيدة', 'Aqaid o Kalam') },
    { key: 'SIRAH', label: t('Sirah & Shama\'il', 'سیرت و شمائل', 'السيرة والشمائل', 'Seerat o Shamail') },
    { key: 'TAZKIYAH', label: t('Tazkiyah & Tasawwuf', 'تزکیہ و تصوف', 'التزكية والتصوف', 'Tazkiyah o Tasawwuf') },
    { key: 'HISTORY', label: t('Tarikh & Tabaqat', 'تاریخ و طبقات', 'التاريخ والطبقات', 'Tareekh o Tabaqat') },
  ];

  const normalizeSearchText = (str: string): string => {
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
      // Arabic / Urdu Tashkeel & Letter normalization
      .replace(/[\u064B-\u065F\u0670\u0640]/g, '') // Arabic diacritics & Tatweel
      .replace(/[أإآٱ]/g, 'ا')
      .replace(/[يىئ]/g, 'ی')
      .replace(/ك/g, 'ک')
      .replace(/[ةهہۃ]/g, 'ہ')
      .replace(/[ؤ]/g, 'و')
      .replace(/[\s\-_]+/g, ' ')
      .trim();
  };

  // Search relevance (2026-12-29 trust fix): exact/prefix title matches rank
  // first (e.g. "Bukhari" -> Sahih al-Bukhari before commentaries or books
  // that merely mention Bukhari in a chapter), then title-token, author,
  // publisher/editor/id, and chapter-content-only matches last.
  // Results are deduped by work_id and by normalized title+author.
  const scoreWork = (item: CanonicalEditionRecord): number => {
    const normSearch = normalizeSearchText(search);
    if (!normSearch) return 0;
    const q = search.toLowerCase().trim();
    const normAr = normalizeSearchText(item.title_arabic);
    const normTrans = normalizeSearchText(item.title_transliterated);
    const normAuthor = normalizeSearchText(item.author_name);
    const normPub = normalizeSearchText(item.edition_publisher);
    const normEditor = normalizeSearchText(item.critical_editor_muhaqqiq);
    const normId = item.work_id.toLowerCase();
    const tokens = normSearch.split(' ').filter(Boolean);
    let score = -1;
    if (normTrans === normSearch || normAr === normSearch) score = Math.max(score, 1000);
    if (normTrans.startsWith(normSearch) || normAr.startsWith(normSearch)) score = Math.max(score, 900);
    // Title contains the whole query (e.g. "Sahih al-Bukhari" for "bukhari"):
    // shorter titles rank higher, so the book itself beats its commentaries.
    if (normTrans.includes(normSearch) || normAr.includes(normSearch)) {
      score = Math.max(score, 800 - Math.min(120, normTrans.length));
    }
    if (tokens.length > 1 && tokens.every((tok) => normTrans.includes(tok) || normAr.includes(tok))) score = Math.max(score, 700);
    if (normAuthor.includes(normSearch)) score = Math.max(score, 500);
    if (tokens.length > 1 && tokens.every((tok) => normTrans.includes(tok) || normAuthor.includes(tok) || normAr.includes(tok))) score = Math.max(score, 450);
    if (normPub.includes(normSearch) || normEditor.includes(normSearch) || normId.includes(q)) score = Math.max(score, 300);
    if (score < 0) {
      const bookData = getBookChapters(item.work_id);
      const matchesChapterContent = bookData?.chapters?.some((ch) => {
        const hay = normalizeSearchText(
          ch.chapterTitleArabic + ' ' + ch.arabicMatn + ' ' + ch.chapterTitleUrdu + ' ' +
          ch.urduTranslation + ' ' + ch.chapterTitleEnglish + ' ' + ch.englishSynopsis
        );
        return hay.includes(normSearch);
      });
      if (matchesChapterContent) score = 100;
    }
    return score;
  };

  const matchesDiscipline = (item: CanonicalEditionRecord): boolean => {
    if (search.trim()) return true; // cross-cutting search ignores shelf filter
    const shelves = [item.discipline, ...(item.also_on_shelves || [])];
    switch (selectedDiscipline) {
      case 'SISTERS': return item.work_id.startsWith('CANON-NIS-');
      case 'DUA': return item.work_id.includes('DUA') || item.work_id.includes('DEV');
      case 'HANAFI': return shelves.includes('HANAFI_FIQH');
      case 'MALIKI': return shelves.includes('MALIKI_FIQH');
      case 'SHAFII': return shelves.includes('SHAFII_FIQH');
      case 'HANBALI': return shelves.includes('HANBALI_FIQH');
      case 'SIRAH': return shelves.includes('SIRAH') || shelves.includes('SHAMAIL');
      case 'TAZKIYAH': return shelves.includes('TAZKIYAH') || shelves.includes('SPIRITUAL_HERITAGE');
      case 'USUL': return shelves.includes('USUL_AL_FIQH');
      case 'MUSTALAH': return shelves.includes('MUSTALAH_AL_HADITH');
      case 'HISTORY': return shelves.includes('ISLAMIC_HISTORY');
      case 'HADITH': return shelves.includes('HADITH');
      case 'TAFSIR': return shelves.includes('TAFSIR');
      case 'AQEEDAH': return shelves.includes('AQEEDAH');
      default: return true;
    }
  };

  const filteredWorks = (() => {
    const searching = !!search.trim();
    let scored = ALL_CANONICAL_WORKS
      .filter(matchesDiscipline)
      .map((item) => ({ item, score: searching ? scoreWork(item) : 0 }))
      .filter(({ score }) => !searching || score >= 0)
      .sort((a, b) => b.score - a.score);
    // Relevance filter (2026-12-29 leftover fix): when the query matches a
    // title/author/publisher (score >= 300), drop chapter-content-only
    // matches (score 100) — e.g. "Bukhari" must not list Sirat-e-Khadijah
    // or Tafsir al-Qurtubi merely because a chapter cites Bukhari.
    // Content-only search still works when nothing matches title/author.
    if (searching && scored.some(({ score }) => score >= 300)) {
      scored = scored.filter(({ score }) => score >= 300);
    }
    const seenIds = new Set<string>();
    const seenTitles = new Set<string>();
    const out: CanonicalEditionRecord[] = [];
    for (const { item } of scored) {
      // One result per book in search, regardless of shelves or author
      // spelling variants: dedupe by normalized title alone while searching.
      const titleKey = searching
        ? normalizeSearchText(item.title_transliterated)
        : normalizeSearchText(item.title_transliterated) + '|' + normalizeSearchText(item.author_name);
      if (seenIds.has(item.work_id) || seenTitles.has(titleKey)) continue;
      seenIds.add(item.work_id);
      seenTitles.add(titleKey);
      out.push(item);
    }
    return out;
  })();
  const isQuran = selectedWork?.discipline === 'QURAN' || selectedWork?.work_id === 'CANON-QUR-001';

  const bookChaptersData: ClassicalBookWithChapters | null = selectedWork && !isQuran
    ? getBookChapters(
        selectedWork.work_id,
        selectedWork.title_arabic,
        selectedWork.title_transliterated,
        selectedWork.author_name,
        selectedWork.discipline
      )
    : null;

  // Auto-open book or surah from deep-link query params (?work=... or ?surah=...)
  useEffect(() => {
    if (!router.isReady) return;
    const { work, surah } = router.query;
    if (work && typeof work === 'string') {
      const found = ALL_CANONICAL_WORKS.find((w) => w.work_id === work);
      if (found) {
        setSelectedWork(found);
        setIsReaderModalOpen(true);
      }
    } else if (surah && typeof surah === 'string') {
      const sNum = parseInt(surah, 10);
      if (!isNaN(sNum) && sNum >= 1 && sNum <= 114) {
        const quranWork = ALL_CANONICAL_WORKS.find((w) => w.discipline === 'QURAN') || ALL_CANONICAL_WORKS[0];
        if (quranWork) setSelectedWork(quranWork);
        handleSelectSurah(sNum);
        setIsReaderModalOpen(true);
      }
    }
  }, [router.isReady, router.query]);

  const handleOpenReader = () => {
    setIsReaderModalOpen(true);
    showAmalToast(`Opened Reader for ${selectedWork?.title_transliterated}`, 'info');
  };

  const handleSelectWorkFromCard = (work: CanonicalEditionRecord) => {
    setSelectedWork(work);
    setSelectedChapterIndex(0);
    setIsSanadInspectorOpen(true);
  };

  const handleOpenReaderForWork = (work: CanonicalEditionRecord) => {
    setSelectedWork(work);
    setSelectedChapterIndex(0);
    if (work.discipline === 'QURAN' || work.work_id === 'CANON-QUR-001') {
      setSelectedSurahNumber(1);
    }
    setIsReaderModalOpen(true);
    showAmalToast(`Opened Reader for ${work.title_transliterated}`, 'info');
  };

  // Persist Last Read Book & Chapter in Library
  useEffect(() => {
    if (typeof window === 'undefined' || !selectedWork || !isReaderModalOpen) return;
    try {
      const chap = bookChaptersData?.chapters[selectedChapterIndex];
      const payload = {
        workId: selectedWork.work_id,
        chapterIndex: selectedChapterIndex,
        workTitleArabic: selectedWork.title_arabic,
        workTitleTransliterated: selectedWork.title_transliterated,
        chapterTitleUrdu: chap?.chapterTitleUrdu || chap?.chapterTitleArabic || '',
        timestamp: Date.now(),
      };
      localStorage.setItem('amal_last_read_library', JSON.stringify(payload));
      setLibraryLastRead(payload);
    } catch (e) {
      console.warn('Failed to save last read library state:', e);
    }
  }, [selectedWork, selectedChapterIndex, isReaderModalOpen, bookChaptersData]);

  const handleResumeLastRead = () => {
    if (!libraryLastRead) return;
    const work = ALL_CANONICAL_WORKS.find((w) => w.work_id === libraryLastRead.workId);
    if (work) {
      setSelectedWork(work);
      setSelectedChapterIndex(libraryLastRead.chapterIndex || 0);
      setIsReaderModalOpen(true);
      showAmalToast(
        t(
          `📖 Resumed reading: ${work.title_transliterated} · Chapter ${(libraryLastRead.chapterIndex || 0) + 1}`,
          `📖 آخری مطالعہ بحال ہو گیا: ${work.title_arabic || work.title_transliterated} · باب ${(libraryLastRead.chapterIndex || 0) + 1}`,
          `📖 استئناف القراءة: ${work.title_arabic} · الباب ${(libraryLastRead.chapterIndex || 0) + 1}`,
          `📖 Aakhri mutala bahaal ho gaya: ${work.title_transliterated} · Baab ${(libraryLastRead.chapterIndex || 0) + 1}`
        ),
        'success'
      );
    }
  };

  // Dynamic Surah Fetcher for All 114 Surahs
  const handleSelectSurah = async (surahNum: number) => {
    setSelectedSurahNumber(surahNum);
    setSurahFetchError(null);

    const meta = ALL_114_SURAHS.find((s) => s.number === surahNum);
    if (loadedSurahsCache[surahNum] && meta && loadedSurahsCache[surahNum].verses.length >= meta.ayahsCount) {
      return;
    }

    setIsLoadingSurah(true);
    try {
      const res = await fetch(`https://api.alquran.cloud/v1/surah/${surahNum}/editions/quran-uthmani,ur.kanzuliman,en.sahih`);
      if (!res.ok) {
        throw new Error(`HTTP Error ${res.status}`);
      }
      const data = await res.json();
      if (data.code === 200 && Array.isArray(data.data) && data.data.length >= 3) {
        const uthmani = data.data[0];
        const urdu = data.data[1];
        const english = data.data[2];

        const verses = uthmani.ayahs.map((ayah: any, idx: number) => ({
          ayahNumber: ayah.numberInSurah,
          textArabic: ayah.text,
          textUrdu: urdu.ayahs[idx]?.text || '',
          textEnglish: english.ayahs[idx]?.text || '',
        }));

        const newSurah: QuranSurahData = {
          surahNumber: surahNum,
          nameArabic: meta?.nameArabic || uthmani.name,
          nameTransliterated: meta?.nameTransliterated || uthmani.englishName,
          nameUrdu: meta?.nameUrdu || '',
          nameEnglish: meta?.nameEnglish || uthmani.englishNameTranslation,
          revelationType: (meta?.revelationType || (uthmani.revelationType === 'Meccan' ? 'MECCAN' : 'MEDINAN')) as ('MECCAN' | 'MEDINAN'),
          ayahsCount: meta?.ayahsCount || uthmani.numberOfAyahs,
          verses,
        };

        setLoadedSurahsCache((prev) => ({ ...prev, [surahNum]: newSurah }));
      } else {
        throw new Error('Invalid response structure from Quran API');
      }
    } catch (err: any) {
      console.warn('Surah online load failed, checking fallback:', err);
      setSurahFetchError('Internet connection required to download this Surah for the first time. Beloved daily Surahs (1, 2, 36, 67, 112, 113, 114) are pre-loaded offline.');
    } finally {
      setIsLoadingSurah(false);
    }
  };

  const currentSurah = loadedSurahsCache[selectedSurahNumber] || loadedSurahsCache[1]!;

  const belovedSurahShortcuts = [
    { num: 1, label: 'الفاتحة' },
    { num: 18, label: 'الكهف' },
    { num: 36, label: 'يس' },
    { num: 55, label: 'الرحمن' },
    { num: 56, label: 'الواقعة' },
    { num: 67, label: 'الملك' },
    { num: 112, label: 'الإخلاص' },
    { num: 113, label: 'الفلق' },
    { num: 114, label: 'الناس' },
  ];

  const filteredSurahList = ALL_114_SURAHS.filter((s) => {
    if (!surahSearchFilter.trim()) return true;
    const q = surahSearchFilter.toLowerCase().trim();
    return (
      s.number.toString() === q ||
      s.nameTransliterated.toLowerCase().includes(q) ||
      s.nameArabic.includes(surahSearchFilter.trim()) ||
      s.nameUrdu.includes(surahSearchFilter.trim()) ||
      s.nameEnglish.toLowerCase().includes(q)
    );
  });

  return (
    <div style={{ backgroundColor: AmalTheme.colors.surface.backgroundLight, minHeight: '100vh', fontFamily: 'system-ui, -apple-system, sans-serif' }}>
      <Head>
        <title>{t('AMAL OS — Classical Library & Reader', 'عمل او ایس — کلاسیکی لائبریری', 'نظام عمل — المكتبة التراثية', 'AMAL OS — Classical Library & Reader')}</title>
        <meta name="description" content={`Classical Sunni library with ${ALL_CANONICAL_WORKS.length} catalogue entries: Kanz-ul-Iman, Bahar-e-Shariat, Hadith collections and Islamic jurisprudence, each listed with author and source.`} />
      </Head>

      <Navigation />

      <main style={{ maxWidth: 1140, margin: '0 auto', padding: '0 24px 80px' }}>
        {/* Breadcrumb / Top Bar */}
        <div style={{ padding: '16px 0 8px', display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
          <div style={{ display: 'flex', alignItems: 'center', gap: 8, fontSize: 13, color: '#666' }}>
            <Link href="/" style={{ color: AmalTheme.colors.primary, textDecoration: 'none' }}>Home</Link>
            <span>/</span>
            <span>{t('Classical Library', 'کلاسیکی لائبریری', 'المكتبة التراثية', 'Classical Library')}</span>
          </div>
          <div style={{ fontSize: 12, color: '#888' }}>
            {ALL_CANONICAL_WORKS.length} {t('Classical Works · Sources Named for Each Text', 'معتبر کتب · بغیر کسی اختراع کے', 'كتاباً معتمداً مسجلاً · دون أي تلفيق', 'Classical Works · Sources Named for Each Text')}
          </div>
        </div>

        {/* Sadaqah jariyah note */}
        <div style={{ backgroundColor: '#FFFBEB', border: '1px solid #FDE68A', borderRadius: 14, padding: '14px 18px', marginBottom: 16, color: '#92400E', fontSize: 14, fontWeight: 600, lineHeight: 1.65 }}>
          {t(
            'This library is completely free as sadaqah jariyah — readers are requested to remember it in their duas.',
            'یہ کتب خانہ صدقہ جاریہ کے طور پر بالکل مفت ہے — پڑھنے والوں سے دعا کی درخواست ہے۔',
            'هذه المكتبة مجانية بالكامل صدقةً جارية — نرجو من القرّاء الدعاء.',
            'Yeh library sadaqah jariyah ke tor par bilkul muft hai — parhne walon se dua ki darkhwast hai.'
          )}
        </div>

        {/* Header Hero */}
        <header style={{
          backgroundColor: '#FFFFFF',
          borderRadius: 16,
          padding: '28px 32px',
          border: `1px solid ${AmalTheme.colors.surface.borderLight}`,
          marginBottom: 24,
          boxShadow: '0 2px 8px rgba(0,0,0,0.03)',
        }}>
          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', flexWrap: 'wrap', gap: 16 }}>
            <div>
              <div style={{ display: 'flex', alignItems: 'center', gap: 10, marginBottom: 6 }}>
                <span style={{
                  fontSize: 11,
                  fontWeight: 700,
                  letterSpacing: 1.2,
                  textTransform: 'uppercase',
                  color: AmalTheme.colors.primary,
                  backgroundColor: '#E8F5E9',
                  padding: '4px 10px',
                  borderRadius: 12,
                }}>
                  THE AHL AL-SUNNAH CANON
                </span>
                <span style={{ fontSize: 13, color: '#666' }}>•</span>
                <span style={{ fontSize: 13, color: '#444', fontWeight: 600 }}>
                  {t("Sawād al-A'zam Heritage", 'تراثِ سوادِ اعظم', 'تراث السواد الأعظم', "Sawad-e-A'zam Heritage")}
                </span>
              </div>
              <h1 style={{ fontSize: 28, fontWeight: 800, color: '#0F172A', margin: '4px 0 8px' }}>
                {t('Curated Classical Reader & Research Index', 'منتخب کلاسیکی مطالعہ و تحقیقی اشاریہ', 'القراءات التراثية المنتقاة ودليل البحث العلمي', 'Curated Classical Reader & Research Index')}
              </h1>
              <div style={{ fontSize: 16, fontWeight: 700, color: AmalTheme.colors.primary, marginBottom: 8 }}>
                {t(
                  'Maktaba-e-Sawad-e-Azam — Classical Sunni Library & Reader',
                  'مكتبة السواد الأعظم — قراءات منتخبہ ودليل البحث العلمي',
                  'مكتبة السواد الأعظم — القراءات المعتمدة',
                  'Maktaba-e-Sawad-e-Azam — Classical Sunni Library & Reader'
                )}
              </div>
              <p style={{ fontSize: 14, color: '#475569', maxWidth: 740, lineHeight: 1.6, margin: 0 }}>
                {t(
                  `Catalogue of ${ALL_CANONICAL_WORKS.length} entries across the sacred disciplines, each listed with its author and source. This is not ${ALL_CANONICAL_WORKS.length} complete books in-app: ${LIBRARY_BADGE_COUNTS.MUKAMMAL_MATN} Mukammal Matn (the Quran), ${LIBRARY_BADGE_COUNTS.JUZWI_MATN} Juzwi Matn (Madarij an-Nubuwwah, Volume 1), ${LIBRARY_BADGE_COUNTS.MUNTAKHAB_ASBAAQ} Muntakhab Asbaaq (selected lessons/summaries) and ${LIBRARY_BADGE_COUNTS.SIRF_TAARUF} Sirf Taaruf (introduction only, no in-app text) — each card shows its badge and lesson count before you open it. External links are not AMAL-verified editions; search links are labelled as search. Profiles: ${SAHABIYYAT_COUNT_LABEL_EN}.`,
                  `شرعی علوم پر ${ALL_CANONICAL_WORKS.length} کیٹلاگ اندراجات، ہر ایک مصنف و ماخذ کے ساتھ۔ یہ ${ALL_CANONICAL_WORKS.length} مکمل کتب ایپ میں نہیں ہیں: ${LIBRARY_BADGE_COUNTS.MUKAMMAL_MATN} Mukammal Matn (قرآن)، ${LIBRARY_BADGE_COUNTS.JUZWI_MATN} Juzwi Matn (مدارج النبوۃ جلد ۱)، ${LIBRARY_BADGE_COUNTS.MUNTAKHAB_ASBAAQ} Muntakhab Asbaaq اور ${LIBRARY_BADGE_COUNTS.SIRF_TAARUF} Sirf Taaruf (ایپ میں متن نہیں) — ہر کارڈ پر بیج اور اسباق کی تعداد کھولنے سے پہلے درج ہے۔ بیرونی لنک AMAL سے تصدیق شدہ نسخے نہیں؛ تلاش کے لنک تلاش ہی لکھے ہیں۔ نقوش: ${SAHABIYYAT_COUNT_LABEL_URDU}۔`,
                  `فهرس من ${ALL_CANONICAL_WORKS.length} إدراجاً عبر العلوم الشرعية، كل إدراج مع مؤلفه ومصدره. ليست ${ALL_CANONICAL_WORKS.length} كتاباً كاملاً في التطبيق: ${LIBRARY_BADGE_COUNTS.MUKAMMAL_MATN} Mukammal Matn (القرآن)، ${LIBRARY_BADGE_COUNTS.JUZWI_MATN} Juzwi Matn (مدارج النبوة، المجلد الأول)، ${LIBRARY_BADGE_COUNTS.MUNTAKHAB_ASBAAQ} Muntakhab Asbaaq و${LIBRARY_BADGE_COUNTS.SIRF_TAARUF} Sirf Taaruf (تعريف فقط، لا نص في التطبيق). الروابط الخارجية ليست طبعات موثقة؛ روابط البحث مبيّنة كبحث. السير: ${SAHABIYYAT_COUNT_LABEL_ARABIC}.`,
                  `Sharai uloom par ${ALL_CANONICAL_WORKS.length} catalogue entries, har ek musannif o makhaz ke sath. Yeh ${ALL_CANONICAL_WORKS.length} mukammal kitabein app mein nahi hain: ${LIBRARY_BADGE_COUNTS.MUKAMMAL_MATN} Mukammal Matn (Quran), ${LIBRARY_BADGE_COUNTS.JUZWI_MATN} Juzwi Matn (Madarij an-Nubuwwah, Jild 1), ${LIBRARY_BADGE_COUNTS.MUNTAKHAB_ASBAAQ} Muntakhab Asbaaq aur ${LIBRARY_BADGE_COUNTS.SIRF_TAARUF} Sirf Taaruf (app mein matn nahi) — har card par badge aur asbaaq ki tadaad kholne se pehle darj hai. External links AMAL-verified editions nahi hain; search links par talash hi likha hai. Profiles: ${SAHABIYYAT_COUNT_LABEL_EN}.`
                )}
              </p>
            </div>

            <div style={{ textAlign: 'right' }}>
              <span style={{
                display: 'inline-block',
                padding: '6px 14px',
                borderRadius: 20,
                fontSize: 12,
                backgroundColor: '#E8F5E9',
                color: '#2E7D32',
                fontWeight: 700,
              }}>
                SOURCES NAMED FOR EACH TEXT
              </span>
              <div style={{ fontSize: 11, color: '#777', marginTop: 4 }}>
                Author &amp; source shown per book · Report any error via Contact
              </div>
            </div>
          </div>
        </header>

        {/* Dedicated Quran & Wisdom Hub Quick Jump Banner */}
        <div
          style={{
            backgroundColor: '#F0FDF4',
            borderRadius: 14,
            padding: '16px 20px',
            border: '1px solid #86EFAC',
            marginBottom: 16,
            display: 'flex',
            justifyContent: 'space-between',
            alignItems: 'center',
            flexWrap: 'wrap',
            gap: 12,
          }}
        >
          <div style={{ display: 'flex', alignItems: 'center', gap: 12 }}>
            <span style={{ fontSize: 24 }}>📖</span>
            <div>
              <div style={{ fontSize: 14, fontWeight: 800, color: '#166534' }}>
                Looking for the Dedicated Quran Wisdom &amp; Listening Experience?
              </div>
              <div style={{ fontSize: 12, color: '#4B5563' }}>
                Complete 114 Surahs, Kanz-ul-Iman Tarjuma, Khaza&apos;in-ul-Irfan Tafsir, and 2-min Quick Wisdom cards.
              </div>
            </div>
          </div>

          <Link
            href="/quran"
            style={{
              padding: '8px 16px',
              borderRadius: 8,
              backgroundColor: '#166534',
              color: '#FFFFFF',
              textDecoration: 'none',
              fontSize: 12,
              fontWeight: 700,
              display: 'flex',
              alignItems: 'center',
              gap: 6,
            }}
          >
            <span>Open Al-Quran &amp; Wisdom</span>
            <span>➔</span>
          </Link>
        </div>

        {/* Dedicated Sisters Sanctuary banner (count derived from WOMEN_CLASSICAL_CANON) */}
        <div
          style={{
            backgroundColor: '#FDF2F8',
            borderRadius: 14,
            padding: '16px 20px',
            border: '1px solid #FECDD3',
            marginBottom: 20,
            display: 'flex',
            justifyContent: 'space-between',
            alignItems: 'center',
            flexWrap: 'wrap',
            gap: 12,
          }}
        >
          <div style={{ display: 'flex', alignItems: 'center', gap: 12 }}>
            <span style={{ fontSize: 24 }}>✿</span>
            <div>
              <div style={{ fontSize: 14, fontWeight: 800, color: '#9D174D' }}>
                {t(
                  `The Sisters Sanctuary: ${WOMEN_CLASSICAL_CANON.length} women's books (muntakhab asbaaq / khulasa — not complete texts)`,
                  `گوشۂ خواتین: ${WOMEN_CLASSICAL_CANON.length} کتب (منتخب اسباق/خلاصہ — مکمل متن نہیں)`,
                  `جناح الأخوات: ${WOMEN_CLASSICAL_CANON.length} كتاباً في فقه المرأة والصحابيات`,
                  `Gosha-e-Khawateen: ${WOMEN_CLASSICAL_CANON.length} kitabein (muntakhab asbaaq / khulasa — mukammal matn nahi)`
                )}
              </div>
              <div style={{ fontSize: 12, color: '#4B5563' }}>
                {t(
                  "Jannati Zewar, Bahar-e-Shari'at, Al-Ijabah by Imam al-Zarkashi, Seerat Aisha, and Taharah Fiqh.",
                  'جنتی زیور، بہارِ شریعت، الاجابة امام زرکشی، سیرت عائشہؓ اور فقہی مسائلِ طہارت۔',
                  'جنتي زيور، بهار شريعت، الإجابة للإمام الزركشي، سيرة السيدة عائشة، وأحكام الطهارة.',
                  'Jannati Zewar, Bahar-e-Shari\'at, Al-Ijabah Imam Zarkashi, Seerat Aisha, aur Fiqh-e-Taharah.'
                )}
              </div>
            </div>
          </div>

          <Link
            href="/sisters"
            style={{
              padding: '8px 16px',
              borderRadius: 8,
              backgroundColor: '#9D174D',
              color: '#FFFFFF',
              textDecoration: 'none',
              fontSize: 12,
              fontWeight: 700,
              display: 'flex',
              alignItems: 'center',
              gap: 6,
            }}
          >
            <span>🌸 {t('Open Sisters Sanctuary', 'گوشۂ خواتین کھولیں', 'فتح جناح الأخوات', 'Sisters Sanctuary Kholein')}</span>
            <span>➔</span>
          </Link>
        </div>

        {/* Smart Resume Last Read Classical Work Banner */}
        {libraryLastRead && (
          <div
            style={{
              backgroundColor: '#FFFFFF',
              borderRadius: 14,
              padding: '14px 20px',
              border: '1px solid #A7F3D0',
              marginBottom: 20,
              display: 'flex',
              justifyContent: 'space-between',
              alignItems: 'center',
              flexWrap: 'wrap',
              gap: 12,
              boxShadow: '0 2px 6px rgba(16, 185, 129, 0.06)',
            }}
          >
            <div style={{ display: 'flex', alignItems: 'center', gap: 12 }}>
              <span style={{ fontSize: 22 }}>🔖</span>
              <div>
                <div style={{ fontSize: 13, fontWeight: 800, color: '#065F46' }}>
                  {t('Resume Last Read', 'آخری مطالعہ بحال کریں', 'استئناف القراءة الأخيرة', 'Aakhri Mutala Bahal Karein')}: {(isUrdu || isArabic) ? libraryLastRead.workTitleArabic : libraryLastRead.workTitleTransliterated}
                </div>
                {libraryLastRead.chapterTitleUrdu && (
                  <div style={{ fontSize: 12, color: '#047857', marginTop: 2 }}>
                    {t('Chapter', 'باب', 'الباب', 'Bab')}: {(isUrdu || isArabic) ? libraryLastRead.chapterTitleUrdu : ((libraryLastRead as any).chapterTitleEnglish || libraryLastRead.chapterTitleUrdu)} · #{(libraryLastRead.chapterIndex || 0) + 1}
                  </div>
                )}
              </div>
            </div>
            <button
              onClick={handleResumeLastRead}
              style={{
                padding: '8px 18px',
                borderRadius: 8,
                backgroundColor: '#065F46',
                color: '#FFFFFF',
                fontWeight: 700,
                fontSize: 12,
                border: 'none',
                cursor: 'pointer',
                boxShadow: '0 1px 3px rgba(0,0,0,0.1)',
                display: 'flex',
                alignItems: 'center',
                gap: 6,
                transition: 'all 0.15s ease',
              }}
            >
              <span>{t('Resume Reading', 'مطالعہ جاری رکھیں', 'متابعة القراءة', 'Mutala Jari Rakhein')}</span>
              <span>➔</span>
            </button>
          </div>
        )}

        {/* Global Search & View Mode Switcher Header */}
        <section
          style={{
            backgroundColor: '#FFFFFF',
            borderRadius: 16,
            padding: '20px 24px',
            border: `1px solid ${AmalTheme.colors.surface.borderLight}`,
            marginBottom: 20,
            boxShadow: '0 2px 8px rgba(0,0,0,0.03)',
          }}
        >
          <div style={{ display: 'flex', gap: 14, flexWrap: 'wrap', alignItems: 'center', justifyContent: 'space-between', marginBottom: 14 }}>
            {/* Search Input */}
            <div style={{ flex: 1, minWidth: 280 }}>
              <input
                type="text"
                value={search}
                onChange={(e) => setSearch(e.target.value)}
                placeholder={t(
                  `Search ${ALL_CANONICAL_WORKS.length} catalogue entries by book title or author...`,
                  `کتاب کے نام یا مصنف سے تلاش کریں (${ALL_CANONICAL_WORKS.length} اندراجات)...`,
                  `ابحث باسم الكتاب أو المؤلف (${ALL_CANONICAL_WORKS.length} مدخلاً)...`,
                  `Kitab ke naam ya musannif se talash karein (${ALL_CANONICAL_WORKS.length} entries)...`
                )}
                style={{
                  width: '100%',
                  padding: '12px 16px',
                  fontSize: 14,
                  borderRadius: 10,
                  border: '1px solid #CBD5E1',
                  outline: 'none',
                  boxSizing: 'border-box',
                }}
              />
            </div>

            {/* View Mode Switcher: Bookshelves vs Paginated Grid vs Split Inspector */}
            <div
              style={{
                display: 'inline-flex',
                backgroundColor: '#F1F5F9',
                padding: 4,
                borderRadius: 12,
                border: '1px solid #E2E8F0',
                gap: 4,
              }}
            >
              <button
                onClick={() => setViewMode('SHELVES')}
                style={{
                  padding: '8px 14px',
                  borderRadius: 8,
                  border: 'none',
                  backgroundColor: viewMode === 'SHELVES' ? '#FFFFFF' : 'transparent',
                  color: viewMode === 'SHELVES' ? AmalTheme.colors.primary : '#475569',
                  fontWeight: viewMode === 'SHELVES' ? 800 : 600,
                  fontSize: 12.5,
                  cursor: 'pointer',
                  display: 'flex',
                  alignItems: 'center',
                  gap: 6,
                  boxShadow: viewMode === 'SHELVES' ? '0 1px 3px rgba(0,0,0,0.08)' : 'none',
                  transition: 'all 0.15s ease',
                }}
              >
                <span>📚</span>
                <span>{t('Bookshelves', 'الماریاں (رفوف)', 'رفوف العلوم', 'Bookshelves')}</span>
              </button>

              <button
                onClick={() => setViewMode('GRID')}
                style={{
                  padding: '8px 14px',
                  borderRadius: 8,
                  border: 'none',
                  backgroundColor: viewMode === 'GRID' ? '#FFFFFF' : 'transparent',
                  color: viewMode === 'GRID' ? AmalTheme.colors.primary : '#475569',
                  fontWeight: viewMode === 'GRID' ? 800 : 600,
                  fontSize: 12.5,
                  cursor: 'pointer',
                  display: 'flex',
                  alignItems: 'center',
                  gap: 6,
                  boxShadow: viewMode === 'GRID' ? '0 1px 3px rgba(0,0,0,0.08)' : 'none',
                  transition: 'all 0.15s ease',
                }}
              >
                <span>🗂️</span>
                <span>{t('Paginated Grid', 'گرڈ منظر', 'شبكة الكتب', 'Paginated Grid')}</span>
              </button>

              <button
                onClick={() => setViewMode('SPLIT')}
                style={{
                  padding: '8px 14px',
                  borderRadius: 8,
                  border: 'none',
                  backgroundColor: viewMode === 'SPLIT' ? '#FFFFFF' : 'transparent',
                  color: viewMode === 'SPLIT' ? AmalTheme.colors.primary : '#475569',
                  fontWeight: viewMode === 'SPLIT' ? 800 : 600,
                  fontSize: 12.5,
                  cursor: 'pointer',
                  display: 'flex',
                  alignItems: 'center',
                  gap: 6,
                  boxShadow: viewMode === 'SPLIT' ? '0 1px 3px rgba(0,0,0,0.08)' : 'none',
                  transition: 'all 0.15s ease',
                }}
              >
                <span>📋</span>
                <span>{t('Researcher Index', 'فہرستِ محققین', 'فهرس البحث', 'Researcher Index')}</span>
              </button>
            </div>
          </div>

          {/* Discipline Filter Quick Pills */}
          <div style={{ display: 'flex', flexWrap: 'wrap', gap: 6 }}>
            {filterCategories.map((cat) => (
              <button
                key={cat.key}
                onClick={() => setSelectedDiscipline(cat.key)}
                style={{
                  padding: '5px 12px',
                  borderRadius: 16,
                  border: selectedDiscipline === cat.key ? `1px solid ${AmalTheme.colors.primary}` : '1px solid #E2E8F0',
                  fontSize: 12,
                  fontWeight: 600,
                  backgroundColor:
                    selectedDiscipline === cat.key ? AmalTheme.colors.primary : '#F8FAFC',
                  color: selectedDiscipline === cat.key ? '#FFFFFF' : '#475569',
                  cursor: 'pointer',
                  transition: 'all 0.15s ease',
                }}
              >
                {cat.label}
              </button>
            ))}
          </div>
        </section>

        <p style={{ fontSize: 12.5, color: '#64748B', lineHeight: 1.6, margin: '0 0 16px' }}>
          {t(
            'Categories overlap: one entry can appear on more than one shelf, so shelf counts add up to more than the catalogue total. For example, Al-Bidayah wan-Nihayah is one entry on both the Sirah and History shelves, and the 21 women\'s books also appear on their discipline shelves. Duplicate entries for the same book were merged (2026-12-29).',
            'زمرے ایک دوسرے سے ملتے ہیں: ایک کتاب ایک سے زیادہ شیلف پر آ سکتی ہے، اس لیے شیلفوں کا مجموعہ کل تعداد سے زیادہ ہوتا ہے۔ مثلاً البدایہ والنہایہ سیرت اور تاریخ دونوں میں درج ہے، اور خواتین کے شیلف پر ۲۲ اندراجات ہیں — ۲۱ خواتین کی کتب اور مرکزی فہرست سے صحابیات کی ایک کتاب۔',
            'تتداخل التصنيفات: قد يظهر الكتاب الواحد على أكثر من رف، لذا يتجاوز مجموع الرفوف العدد الكلي. فالبداية والنهاية مدرجة في السيرة والتاريخ معاً، ورف النساء يعرض ٢٢ مدخلاً — ٢١ كتاباً للنساء وكتاباً عن الصحابيات من الفهرس الرئيسي.',
            'Categories overlap ho sakti hain: ek entry ek se zyada shelf par aa sakti hai, is liye shelf counts ka majmua catalogue total se zyada hota hai. Maslan Al-Bidayah wan-Nihayah ek hi entry hai jo Sirah aur Tareekh dono shelves par hai, aur 21 khawateen ki kitabein apni discipline shelves par bhi aati hain. Ek hi kitab ki duplicate entries merge kar di gayi hain (2026-12-29).'
          )}
        </p>

        {/* View Mode 1: Bookshelves (رفوف العلوم) — Organized by discipline without endless scroll */}
        {viewMode === 'SHELVES' && (
          <LibraryBookshelfView
            works={filteredWorks}
            searchActive={!!search.trim()}
            selectedWork={selectedWork}
            onSelectWork={handleSelectWorkFromCard}
            onOpenReader={handleOpenReaderForWork}
            onFilterDiscipline={(discKey) => setSelectedDiscipline(discKey)}
          />
        )}

        {/* View Mode 2: Paginated Grid (شبكة الكتب) — 12 books per page with page controls */}
        {viewMode === 'GRID' && (
          <LibraryGridView
            works={filteredWorks}
            selectedWork={selectedWork}
            onSelectWork={handleSelectWorkFromCard}
            onOpenReader={handleOpenReaderForWork}
            pageSize={12}
          />
        )}

        {/* View Mode 3: Split Researcher View (فهرس البحث) */}
        {viewMode === 'SPLIT' && (
          <div className="library-split-grid" style={{ display: 'grid', gridTemplateColumns: '1.2fr 1.8fr', gap: 24 }}>
            <LibrarySidebar
              search={search}
              setSearch={setSearch}
              selectedDiscipline={selectedDiscipline}
              setSelectedDiscipline={setSelectedDiscipline}
              filterCategories={filterCategories}
              filteredWorks={filteredWorks}
              selectedWork={selectedWork}
              onSelectWork={(work) => {
                setSelectedWork(work);
                setSelectedChapterIndex(0);
                if (typeof window !== 'undefined' && window.innerWidth <= 768) {
                  setTimeout(() => {
                    document.getElementById('library-detail-panel')?.scrollIntoView({ behavior: 'smooth' });
                  }, 100);
                }
              }}
            />

            <LibraryWorkDetail
              selectedWork={selectedWork}
              onOpenReader={handleOpenReader}
            />
          </div>
        )}
      </main>

      {/* Critical Sanad & Provenance Modal (When clicked from Shelves or Grid view) */}
      {isSanadInspectorOpen && selectedWork && (
        <div
          onClick={() => setIsSanadInspectorOpen(false)}
          style={{
            position: 'fixed',
            inset: 0,
            backgroundColor: 'rgba(0, 0, 0, 0.6)',
            backdropFilter: 'blur(4px)',
            zIndex: 1000,
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            padding: 20,
          }}
        >
          <div
            onClick={(e) => e.stopPropagation()}
            style={{
              backgroundColor: '#FFFFFF',
              borderRadius: 20,
              maxWidth: 820,
              width: '100%',
              maxHeight: '90vh',
              overflowY: 'auto',
              boxShadow: '0 25px 50px -12px rgba(0, 0, 0, 0.25)',
              position: 'relative',
              padding: 24,
            }}
          >
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: 16 }}>
              <div style={{ fontSize: 13, fontWeight: 700, color: AmalTheme.colors.primary, textTransform: 'uppercase' }}>
                📜 Critical Sanad &amp; Edition Provenance
              </div>
              <button
                onClick={() => setIsSanadInspectorOpen(false)}
                style={{
                  border: 'none',
                  backgroundColor: '#F1F5F9',
                  width: 32,
                  height: 32,
                  borderRadius: 16,
                  cursor: 'pointer',
                  fontSize: 16,
                  fontWeight: 700,
                }}
              >
                ✕
              </button>
            </div>

            <LibraryWorkDetail
              selectedWork={selectedWork}
              onOpenReader={() => {
                setIsSanadInspectorOpen(false);
                handleOpenReader();
              }}
            />
          </div>
        </div>
      )}

      {/* FULL IN-APP READER MODAL */}
      {isReaderModalOpen && selectedWork && (
        <LibraryReaderModal
          isOpen={isReaderModalOpen}
          onClose={() => setIsReaderModalOpen(false)}
          selectedWork={selectedWork}
          readerTheme={readerTheme}
          setReaderTheme={setReaderTheme}
          fontSize={fontSize}
          setFontSize={setFontSize}
          selectedChapterIndex={selectedChapterIndex}
          setSelectedChapterIndex={setSelectedChapterIndex}
          selectedSurahNumber={selectedSurahNumber}
          onSelectSurah={handleSelectSurah}
          surahSearchFilter={surahSearchFilter}
          setSurahSearchFilter={setSurahSearchFilter}
          filteredSurahList={filteredSurahList}
          belovedSurahShortcuts={belovedSurahShortcuts}
          currentSurah={currentSurah}
          isLoadingSurah={isLoadingSurah}
          surahFetchError={surahFetchError}
          onSharePayload={(payload) => setSharePayload(payload)}
          onOpenWisdomModal={(sNum, aNum) => setActiveWisdomAyah({ surahNumber: sNum, ayahNumber: aNum })}
        />
      )}

      {/* DEDICATED AYAH WISDOM & LISTENING CARD MODAL */}
      {activeWisdomAyah && (
        <AyahWisdomModal
          isOpen={true}
          onClose={() => setActiveWisdomAyah(null)}
          surahNumber={activeWisdomAyah.surahNumber}
          ayahNumber={activeWisdomAyah.ayahNumber}
          surahNameTransliterated={loadedSurahsCache[activeWisdomAyah.surahNumber]?.nameTransliterated}
          surahNameUrdu={loadedSurahsCache[activeWisdomAyah.surahNumber]?.nameUrdu}
          fallbackArabic={loadedSurahsCache[activeWisdomAyah.surahNumber]?.verses?.find((v) => v.ayahNumber === activeWisdomAyah.ayahNumber)?.textArabic}
          fallbackUrdu={loadedSurahsCache[activeWisdomAyah.surahNumber]?.verses?.find((v) => v.ayahNumber === activeWisdomAyah.ayahNumber)?.textUrdu}
          fallbackEnglish={loadedSurahsCache[activeWisdomAyah.surahNumber]?.verses?.find((v) => v.ayahNumber === activeWisdomAyah.ayahNumber)?.textEnglish}
        />
      )}

      {/* Sacred Universal Share Modal */}
      {sharePayload && (
        <UniversalContentShareModal
          isOpen={!!sharePayload}
          onClose={() => setSharePayload(null)}
          payload={sharePayload}
        />
      )}
    </div>
  );
}
