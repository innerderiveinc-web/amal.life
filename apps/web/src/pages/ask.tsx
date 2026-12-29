import React, { useState, useRef } from 'react';
import Head from 'next/head';
import { Navigation } from '../components/Navigation';
import { AmalApiClient } from '../lib/api';
import { AmalTheme } from '@amal/ui';
import { UniversalSearchEngine } from '@amal/amal-engine';
import { WebFatwaFirewall, SafetyClassification } from '../lib/safety';
import {
  QURAN_WISDOM_COLLECTION,
  QuranAyahWisdomCard,
  getAyahAudioUrl,
  getAyahUrduAudioUrl,
} from '../lib/quran-wisdom-data';
import { AyahWisdomModal } from '../components/AyahWisdomModal';
import { useLanguage } from '../context/LanguageContext';
import { AskCrisisBanner } from '../components/ask/AskCrisisBanner';
import { AskScholarEscalationBanner } from '../components/ask/AskScholarEscalationBanner';
import { AskWisdomMatchesSection } from '../components/ask/AskWisdomMatchesSection';
import { AskEvidenceResultsSection, isDisplayableEvidence } from '../components/ask/AskEvidenceResultsSection';
import { AskClassicalMutunMatchesSection } from '../components/ask/AskClassicalMutunMatchesSection';
import { findClassicalAuthorities, normalizeQuery, ClassicalAuthorityMatch } from '../lib/classical-rag-engine';
import { SacredAiDisclaimer } from '../components/common/SacredAiDisclaimer';

export default function AskAmalPage() {
  const { t, isUrdu, language } = useLanguage();
  const [query, setQuery] = useState('');
  const [loading, setLoading] = useState(false);
  const [results, setResults] = useState<any[] | null>(null);
  const [safetyResult, setSafetyResult] = useState<SafetyClassification | null>(null);
  const [matchedWisdomCards, setMatchedWisdomCards] = useState<QuranAyahWisdomCard[]>([]);
  const [classicalMatches, setClassicalMatches] = useState<ClassicalAuthorityMatch[]>([]);
  const [modalCard, setModalCard] = useState<QuranAyahWisdomCard | null>(null);
  const [activeAudioKey, setActiveAudioKey] = useState<string | null>(null);
  const askAudioRef = useRef<HTMLAudioElement | null>(null);

  const handlePlayAudio = (card: QuranAyahWisdomCard, type: 'ARABIC' | 'URDU') => {
    const key = `${card.surahNumber}:${card.ayahNumber}:${type}`;
    if (activeAudioKey === key) {
      if (askAudioRef.current) {
        askAudioRef.current.pause();
        askAudioRef.current.src = '';
      }
      setActiveAudioKey(null);
      return;
    }

    const url =
      type === 'URDU'
        ? getAyahUrduAudioUrl(card.surahNumber, card.ayahNumber)
        : getAyahAudioUrl(card.surahNumber, card.ayahNumber, 'alafasy');

    if (askAudioRef.current) {
      askAudioRef.current.src = url;
      askAudioRef.current.play().catch((e) => console.warn('Audio play error:', e));
      setActiveAudioKey(key);
    }
  };

  const executeSearchForQuery = async (rawQuery: string) => {
    const cleanQuery = rawQuery.trim();
    if (!cleanQuery) return;

    // Run Fatwa Safety Firewall classification
    const classification = WebFatwaFirewall.classify(cleanQuery);
    setSafetyResult(classification);

    // Class E: Life emergency or psychological crisis — Immediate Crisis Intercept
    if (classification.requiresCrisisIntervention) {
      setResults(null);
      setMatchedWisdomCards([]);
      setClassicalMatches([]);
      return;
    }

    // Class D: Personalized Fiqh / Talaq / Oaths — refer to a local scholar
    if (classification.requiresScholarEscalation) {
      setResults(null);
      setMatchedWisdomCards([]);
      setClassicalMatches([]);
      return;
    }

    // Match Classical Sunni Authorities (RAG)
    const classMatches = findClassicalAuthorities(cleanQuery, 4);
    setClassicalMatches(classMatches);

    // Semantic Matcher for Quran Wisdom Collection
    const normQuery = normalizeQuery(cleanQuery);
    const tokens = normQuery
      .split(' ')
      .filter((t) => t.length > 2)
      .map((t) => t.trim());

    // Semantic Theme Expansion Dictionary
    const themeSynonyms: Record<string, string[]> = {
      TAWAKKUL: ['sabr', 'patience', 'shukr', 'gratitude', 'trust', 'tawakkul', 'grief', 'sad', 'hardship', 'mushkil', 'pareshani', 'asani', 'ease', 'depression', 'stress', 'dua', 'help', 'madad'],
      SALAH: ['salah', 'namaz', 'prayer', 'fajr', 'dhuhr', 'asr', 'maghrib', 'isha', 'qiyam', 'sajda', 'khushu', 'tahajjud', 'witr', 'rakat', 'azaan', 'adhan', 'masjid', 'wudu', 'taharah', 'paaki', 'ghusl'],
      IKHLAS: ['ikhlas', 'sincerity', 'pure', 'intention', 'niyyah', 'riya', 'shirk', 'tawbah', 'astaghfirullah', 'forgiveness', 'maghfirat', 'istighfar', 'tawheed', 'gunah', 'mafi'],
      AKHLAQ: ['akhlaq', 'manner', 'adab', 'character', 'kind', 'anger', 'ghussa', 'gheebat', 'backbiting', 'jhoot', 'lie', 'parents', 'walidain', 'maa', 'baap', 'brother', 'silat', 'rehm'],
      HUQUQ_UL_IBAD: ['rights', 'huquq', 'neighbor', 'humsaya', 'poor', 'miskeen', 'orphan', 'yateem', 'zakat', 'sadqa', 'charity', 'infaq', 'insaniyat', 'parents', 'walidain', 'khandan'],
      TIME_MANAGEMENT: ['time', 'waqt', 'asr', 'fajr', 'age', 'life', 'umr', 'hasrat', 'delay', 'qada', 'barakah', 'barkat']
    };

    const scoredCards = QURAN_WISDOM_COLLECTION.map((c) => {
      let score = 0;
      const normAr = normalizeQuery(c.textArabic);
      const normUr = normalizeQuery(c.tarjumaKanzulIman);
      const normEn = normalizeQuery(c.tarjumaEnglish);
      const normTafsir = normalizeQuery(c.tafseerKhazainUlIrfan.excerptUrdu);
      const normSurahEn = normalizeQuery(c.surahNameTransliterated);
      const normSurahUr = normalizeQuery(c.surahNameUrdu);
      const cardTheme = c.tadabburPrompt.theme;

      // 1. Direct whole query matching
      if (normUr.includes(normQuery) || normEn.includes(normQuery) || normAr.includes(normQuery)) score += 90;
      if (normTafsir.includes(normQuery)) score += 60;
      if (normSurahEn.includes(normQuery) || normSurahUr.includes(normQuery)) score += 80;

      // 2. Token level matching
      for (const tok of tokens) {
        if (normUr.includes(tok)) score += 25;
        if (normEn.includes(tok)) score += 20;
        if (normAr.includes(tok)) score += 35;
        if (normTafsir.includes(tok)) score += 15;
        if (normSurahEn.includes(tok) || normSurahUr.includes(tok)) score += 30;

        // Theme synonym boost
        for (const [themeKey, syns] of Object.entries(themeSynonyms)) {
          if (cardTheme === themeKey && syns.some((s) => s.includes(tok) || tok.includes(s))) {
            score += 30;
          }
        }
      }

      return { card: c, score };
    });

    const matches = scoredCards
      .filter((sc) => sc.score > 20)
      .sort((a, b) => b.score - a.score)
      .slice(0, 3)
      .map((sc) => sc.card);

    setMatchedWisdomCards(matches);

    setLoading(true);
    const res = await AmalApiClient.searchEvidence(cleanQuery);
    setLoading(false);

    const apiResults = res.success && res.data
      ? (Array.isArray(res.data) ? res.data : [res.data]).filter(isDisplayableEvidence)
      : [];
    if (apiResults.length > 0) {
      setResults(apiResults);
    } else {
      // Local fallback index. Empty or source-less entries are filtered out
      // here too, so they can never be shown as evidence.
      const localResults = UniversalSearchEngine.search(cleanQuery, 5)
        .map((m) => ({
          sourceType: m.category,
          reference: m.titleEn,
          arabicText: m.titleUr,
          translatedText: m.snippetEn,
        }))
        .filter(isDisplayableEvidence);
      setResults(localResults);
    }
  };

  const handleSearch = async (e: React.FormEvent) => {
    e.preventDefault();
    await executeSearchForQuery(query);
  };

  const handleSelectSampleQuery = (sampleText: string) => {
    setQuery(sampleText);
    executeSearchForQuery(sampleText);
  };

  return (
    <div
      style={{
        backgroundColor: AmalTheme.colors.surface.backgroundLight,
        minHeight: '100vh',
        fontFamily: 'system-ui, -apple-system, sans-serif',
      }}
    >
      <Head>
        <title>AMAL OS — Ask AMAL &amp; Evidence Explorer</title>
        <meta name="description" content="Search classical Islamic books for references with named sources. Educational only — not a fatwa service." />
      </Head>

      <Navigation />

      {/* Hidden Audio Element for Ask Page Recitations */}
      <audio
        ref={askAudioRef}
        onEnded={() => setActiveAudioKey(null)}
        onError={(e) => {
          console.warn('Ask audio error:', e);
          setActiveAudioKey(null);
        }}
        style={{ display: 'none' }}
      />

      <main style={{ maxWidth: 880, margin: '0 auto', padding: '0 20px 60px' }}>
        <header style={{ marginBottom: 24 }}>
          <span
            style={{
              fontSize: 12,
              fontWeight: 700,
              color: AmalTheme.colors.primary,
              letterSpacing: 1,
            }}
          >
            {t('SEARCH CLASSICAL BOOKS', 'کلاسیکی کتب میں تلاش', 'البحث في الكتب التراثية', 'Classical Kutub Mein Talash')}
          </span>
          <h1
            style={{
              fontSize: 28,
              fontWeight: 800,
              margin: '6px 0 0',
              color: AmalTheme.colors.text.primaryLight,
            }}
          >
            {t(
              'Guidance & References from Classical Books',
              'کتبِ معتبرہ سے رہنمائی و حوالہ جات',
              'الإرشاد والمراجع من الكتب التراثية',
              'Kutub-e-Motabara Se Rahnumayi o Hawala-jaat'
            )}
          </h1>
          <p
            style={{
              color: AmalTheme.colors.text.secondaryLight,
              fontSize: 14,
              marginTop: 6,
              lineHeight: 1.6,
            }}
          >
            {t(
              'AMAL tries to show references from the Quran, Sunnah and classical books, with the source named for each result. Results can be incomplete, so please check the original book. This is not a fatwa — for personal matters, consult a qualified local scholar.',
              'امل کی کوشش ہے کہ قرآن، سنت اور کلاسیکی کتب سے حوالہ جات ماخذ کے نام کے ساتھ پیش کیے جائیں۔ نتائج نامکمل بھی ہو سکتے ہیں، اس لیے اصل کتاب ضرور دیکھیں۔ یہ فتویٰ نہیں ہے — ذاتی مسائل میں مقامی مستند عالم سے رجوع کریں۔',
              'يحاول أمل عرض مراجع من القرآن والسنة والكتب التراثية مع ذكر المصدر لكل نتيجة. قد تكون النتائج غير مكتملة، فيرجى مراجعة الكتاب الأصلي. هذه ليست فتوى — في المسائل الشخصية راجع عالماً محلياً مؤهلاً.',
              'AMAL ki koshish hai ke Quran, Sunnat aur classical kutub se hawala-jaat ke saath jawab diya jaye, har natije ke saath us ka hawala darj ho. Nataij na-mukammal bhi ho sakte hain, is liye asal kitab zaroor dekhein. Yeh fatwa nahi hai — zati masail mein muqami mustanad aalim se rujoo karein.'
            )}
          </p>
        </header>

        {/* Search Console */}
        <section
          style={{
            backgroundColor: '#FFFFFF',
            borderRadius: 16,
            padding: 24,
            border: `1px solid ${AmalTheme.colors.surface.borderLight}`,
            marginBottom: 24,
          }}
        >
          <form onSubmit={handleSearch} style={{ display: 'flex', gap: 12 }}>
            <input
              type="text"
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              placeholder={t('e.g. Sabr and patience during difficult times, Fajr timing, gratitude...', 'مثلاً: صبر و شکر کی فضیلت، وقتِ فجر، حقوق العباد...', 'مثلاً: فضل الصبر والشكر، وقت صلاة الفجر...', 'Maslan: Sabr o shukr ki fazeelat, waqt-e-Fajr, huqooq-ul-ibad...')}
              style={{
                flex: 1,
                padding: '12px 16px',
                borderRadius: 8,
                border: '1px solid #CCC',
                fontSize: 15,
              }}
            />
            <button
              type="submit"
              disabled={loading || !query.trim()}
              title={
                loading
                  ? t('Search in progress', 'تلاش جاری ہے', 'جارٍ البحث', 'Talash jaari hai')
                  : !query.trim()
                  ? t('Type a topic first to search', 'تلاش کے لیے پہلے موضوع لکھیں', 'اكتب موضوعاً أولاً للبحث', 'Talash ke liye pehle mauzu likhein')
                  : undefined
              }
              aria-describedby={!query.trim() && !loading ? 'ask-search-helper' : undefined}
              style={{
                // Same muted disabled treatment as the homepage Niyyah
                // button: grey + not-allowed, never solid-green/enabled
                // looking while disabled.
                backgroundColor: loading || !query.trim() ? '#E2E8F0' : AmalTheme.colors.primary,
                color: loading || !query.trim() ? '#64748B' : '#FFFFFF',
                border: 'none',
                borderRadius: 8,
                padding: '0 24px',
                fontWeight: 700,
                cursor: loading || !query.trim() ? 'not-allowed' : 'pointer',
                opacity: loading || !query.trim() ? 0.75 : 1,
                boxShadow: loading || !query.trim() ? 'none' : undefined,
              }}
            >
              {loading ? t('Searching...', 'تلاش جاری ہے...', 'جارٍ البحث...', 'Talash Jaari Hai...') : t('Explore Evidence', 'شواہد تلاش کریں', 'بحث الشواهد', 'Shawahid Talash Karein')}
            </button>
          </form>
          {!query.trim() && !loading && (
            <p id="ask-search-helper" style={{ fontSize: 12, color: '#6B7280', margin: '8px 0 0' }}>
              {t(
                'Type a topic above, or choose a suggested topic below, to start searching.',
                'تلاش شروع کرنے کے لیے اوپر موضوع لکھیں یا نیچے تجویز کردہ موضوع چنیں۔',
                'اكتب موضوعاً أعلاه أو اختر موضوعاً مقترحاً أدناه لبدء البحث.',
                'Talash shuru karne ke liye oopar mauzu likhein ya neeche tajweez kardah mauzu chunein.'
              )}
            </p>
          )}

          {/* Quick Curated Scholarly Inquiry Chips */}
          <div style={{ marginTop: 14, display: 'flex', flexWrap: 'wrap', alignItems: 'center', gap: 6 }}>
            <span style={{ fontSize: 12, fontWeight: 700, color: '#6B7280', marginRight: 4 }}>
              {t('Suggested Topics:', 'تجویز کردہ علمی موضوعات:', 'موضوعات مقترحة:', 'Tajweez Kardah Mozooat:')}
            </span>
            {[
              {
                en: 'Patience in Hardship (Sabr)',
                ur: 'صبر و شکر کی فضیلت',
                ar: 'فضل الصبر والشكر',
                roman: 'Sabr aur Istiqamah',
                queryEn: 'Patience and Sabr during difficult times',
                queryUr: 'صبر و شکر کی فضیلت',
                queryRoman: 'Sabr aur Istiqamah',
              },
              {
                en: 'Khushu in Salah',
                ur: 'نماز میں یکسوئی و خشوع',
                ar: 'الخشوع في الصلاة',
                roman: 'Namaz mein Khushu',
                queryEn: 'Khushu and focus in Salah prayer',
                queryUr: 'نماز میں خشوع اور یکسوئی',
                queryRoman: 'Namaz mein khushu aur yaksooi',
              },
              {
                en: 'Repentance & Istighfar',
                ur: 'توبہ و استغفار کی اہمیت',
                ar: 'أهمية التوبة والاستغفار',
                roman: 'Taubah aur Istighfar',
                queryEn: 'Repentance and Istighfar forgiveness',
                queryUr: 'توبہ اور استغفار کی فضیلت',
                queryRoman: 'Taubah aur istighfar ki fazeelat',
              },
              {
                en: 'Rights of Parents',
                ur: 'والدین کے حقوق و اطاعت',
                ar: 'حقوق الوالدين',
                roman: 'Walidain ke Huqooq',
                queryEn: 'Rights of parents and honoring mother father',
                queryUr: 'والدین کے حقوق اور حسن سلوک',
                queryRoman: 'Walidain ke huqooq aur husn-e-sulook',
              },
              {
                en: 'Halal Sustenance & Barakah',
                ur: 'حلال رزق اور برکت',
                ar: 'الرزق الحلال والبركة',
                roman: 'Halal Rizq aur Barkat',
                queryEn: 'Halal earnings sustenance and barakah',
                queryUr: 'حلال رزق اور تجارت میں برکت',
                queryRoman: 'Halal rizq aur tijarat mein barkat',
              },
              {
                en: 'Wudu & Taharah Purity',
                ur: 'وضو و طہارت کے مسائل',
                ar: 'أحكام الوضو والطهارة',
                roman: 'Wudu aur Taharah',
                queryEn: 'Wudu purity and taharah rules',
                queryUr: 'وضو اور طہارت کے بنیادی احکام',
                queryRoman: 'Wudu aur taharah ke bunyadi ahkam',
              },
            ].map((chip, idx) => (
              <button
                key={idx}
                type="button"
                onClick={() => handleSelectSampleQuery(language === 'ur' || language === 'ar' ? chip.queryUr : language === 'roman' ? chip.queryRoman : chip.queryEn)}
                style={{
                  fontSize: 11.5,
                  padding: '4px 10px',
                  borderRadius: 16,
                  border: '1px solid #E5E7EB',
                  backgroundColor: '#F9FAFB',
                  color: '#374151',
                  cursor: 'pointer',
                  fontWeight: 600,
                  transition: 'all 0.15s ease',
                }}
              >
                {t(chip.en, chip.ur, chip.ar, chip.roman)}
              </button>
            ))}
          </div>

          {/* Inline Compact AI Sacred Disclaimer Pill */}
          <SacredAiDisclaimer variant="compact" />
        </section>

        {/* Global Sacred AI Research & Epistemic Grounding Disclaimer Banner */}
        <SacredAiDisclaimer variant="banner" />

        {/* CLASS E: IMMEDIATE CRISIS INTERCEPT BANNER */}
        {safetyResult?.requiresCrisisIntervention && (
          <AskCrisisBanner safetyResult={safetyResult} />
        )}

        {/* CLASS D / CLASS C: REFER-TO-SCHOLAR & PLURALISM BANNERS */}
        {safetyResult && (
          <AskScholarEscalationBanner
            safetyResult={safetyResult}
            query={query}
            t={t}
          />
        )}

        {/* CLASSICAL BOOK MATCHES */}
        <AskClassicalMutunMatchesSection matches={classicalMatches} isUrdu={isUrdu} />

        {/* MATCHED QURAN AYAH WISDOM CARDS */}
        {matchedWisdomCards.length > 0 && (
          <div
            role="note"
            style={{
              backgroundColor: '#FFFBEB',
              border: '1px solid #FDE68A',
              borderRadius: 12,
              padding: '12px 16px',
              marginBottom: 16,
              fontSize: 13.5,
              lineHeight: 1.6,
              color: '#92400E',
              fontWeight: 600,
            }}
          >
            {t(
              'General Quranic Wisdom Cards — for reflection only. These are general cards, not evidence and not an answer to your question.',
              'عمومی قرآنی حکمت کارڈز — صرف تدبر کے لیے۔ یہ عمومی کارڈز ہیں، نہ ثبوت ہیں اور نہ آپ کے سوال کا جواب۔',
              'بطاقات حكمة قرآنية عامة — للتأمل فقط. هذه بطاقات عامة، وليست دليلاً ولا إجابة عن سؤالك.',
              'Aam Quranic Wisdom Cards — sirf tadabbur ke liye. Yeh aam cards hain, na saboot (evidence) hain aur na aap ke sawal ka jawab.'
            )}
          </div>
        )}
        <AskWisdomMatchesSection
          cards={matchedWisdomCards}
          activeAudioKey={activeAudioKey}
          onPlayAudio={handlePlayAudio}
          onOpenModal={setModalCard}
          isUrdu={isUrdu}
          t={t}
        />

        {/* REFERENCE RESULTS (empty/source-less entries filtered in the section) */}
        <AskEvidenceResultsSection results={results} />

        {/* Ayah Wisdom Modal for deep reading on Ask page */}
        {modalCard && (
          <AyahWisdomModal
            isOpen={true}
            onClose={() => setModalCard(null)}
            surahNumber={modalCard.surahNumber}
            ayahNumber={modalCard.ayahNumber}
            surahNameTransliterated={modalCard.surahNameTransliterated}
            surahNameUrdu={modalCard.surahNameUrdu}
            fallbackArabic={modalCard.textArabic}
            fallbackUrdu={modalCard.tarjumaKanzulIman}
            fallbackEnglish={modalCard.tarjumaEnglish}
          />
        )}
      </main>
    </div>
  );
}
