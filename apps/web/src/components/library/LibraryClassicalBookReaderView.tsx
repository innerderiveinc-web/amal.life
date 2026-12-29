import React, { useState, useEffect, memo } from 'react';
import { CanonicalEditionRecord } from '@amal/evidence';
import {
  ClassicalBookWithChapters,
  ClassicalChapter,
  getLocalPdfForWork,
} from '../../lib/classical-chapters-data';
import { getCanonicalBookProfile } from '../../data/canonical-book-introductions';
import { UniversalCardPayload } from '../cards/UniversalContentShareModal';
import { useLanguage } from '../../context/LanguageContext';
import { externalLinkLabels, arabicEvidenceLabels } from '../../lib/external-link-label';

export interface LibraryClassicalBookReaderViewProps {
  selectedWork: CanonicalEditionRecord;
  bookChaptersData: ClassicalBookWithChapters | null;
  currentChapter?: ClassicalChapter;
  selectedChapterIndex: number;
  setSelectedChapterIndex: (idx: number) => void;
  readerTheme: 'CLEAN' | 'SEPIA' | 'DARK';
  fontSize: number;
  externalSource: { name: string; url: string };
  onSharePayload: (payload: UniversalCardPayload) => void;
}

const LibraryClassicalBookReaderViewInner: React.FC<LibraryClassicalBookReaderViewProps> = ({
  selectedWork,
  bookChaptersData,
  currentChapter,
  selectedChapterIndex,
  setSelectedChapterIndex,
  readerTheme,
  fontSize,
  externalSource,
  onSharePayload,
}) => {
  const { language, t } = useLanguage();
  const localPdf = getLocalPdfForWork(selectedWork.work_id);
  const chapterCount = bookChaptersData?.chapters?.length ?? 0;
  const externalLabels = externalLinkLabels(externalSource as any);
  const arabicLabels = arabicEvidenceLabels(
    currentChapter?.arabicMatn,
    selectedWork.work_id
  );
  const bookProfile = getCanonicalBookProfile(selectedWork.work_id);
  // Default: curated lessons if present; bundled PDF if that is all there is; otherwise Sirf Taaruf introduction view
  const [readerMode, setReaderMode] = useState<'CURATED' | 'FULL_PDF'>(
    bookChaptersData && currentChapter ? 'CURATED' : localPdf ? 'FULL_PDF' : 'CURATED'
  );


  return (
    <div style={{ display: 'flex', flexDirection: 'column', gap: 16 }}>
      {/* SCHOLARLY TRANSPARENCY NOTICE & DUAL-MODE TAB SWITCHER */}
      <div
        style={{
          backgroundColor:
            readerTheme === 'DARK'
              ? '#0F172A'
              : readerTheme === 'SEPIA'
              ? '#F2E6CE'
              : '#F0FDF4',
          borderRadius: 14,
          padding: '14px 18px',
          border: `1px solid ${
            readerTheme === 'DARK'
              ? '#334155'
              : readerTheme === 'SEPIA'
              ? '#E2D4B7'
              : '#A7F3D0'
          }`,
          display: 'flex',
          flexDirection: 'column',
          gap: 12,
        }}
      >
        <div
          style={{
            display: 'flex',
            justifyContent: 'space-between',
            alignItems: 'center',
            flexWrap: 'wrap',
            gap: 10,
          }}
        >
          <div style={{ display: 'flex', alignItems: 'center', gap: 10, flex: 1, minWidth: 260 }}>
            <span style={{ fontSize: 22 }}>⚖️</span>
            <div>
              <div
                style={{
                  fontSize: 14,
                  fontWeight: 800,
                  color: readerTheme === 'DARK' ? '#34D399' : '#065F46',
                  display: 'flex',
                  alignItems: 'center',
                  gap: 8,
                  flexWrap: 'wrap',
                }}
              >
                <span>«مُنتَخَبَات دِرَاسِيَّة تَعْلِيمِيَّة»</span>
                <span style={{ fontSize: 12.5, fontWeight: 700, opacity: 0.9 }}>
                  • {t(`Selected lessons (${chapterCount} asbaaq in-app — not the complete book)`, `منتخب اسباق (${chapterCount} اسباق ایپ میں — مکمل کتاب نہیں)`, `دروس مختارة (${chapterCount} في التطبيق — ليس الكتاب الكامل)`, `Muntakhab Asbaaq (${chapterCount} asbaaq app mein — mukammal kitab nahi)`)}
                </span>
              </div>
              <div
                style={{
                  fontSize: 12,
                  color: readerTheme === 'DARK' ? '#94A3B8' : '#475569',
                  marginTop: 3,
                  lineHeight: 1.5,
                }}
              >
                {t(
                  'These chapters contain curated pedagogical excerpts from this classical volume. This is not the complete book. Where a bundled PDF exists it is labelled as such; otherwise use the external source link and verify the edition yourself.',
                  'یہ ابواب منتخب اسباق/خلاصہ ہیں، مکمل کتاب نہیں۔ جہاں شامل PDF ہے وہاں واضح درج ہے؛ ورنہ بیرونی لنک استعمال کریں اور نسخے کی خود تصدیق کریں۔',
                  'هذه الفصول دروس/خلاصات مختارة، وليست الكتاب الكامل. حيث توجد نسخة PDF مرفقة فهي مبيّنة؛ وإلا فاستخدم الرابط الخارجي وتحقق من الطبعة بنفسك.',
                  'Yeh abwaab is kitab ke bunyadi taleemi o tadreesi khulasa par mushtamil hain. Yeh mukammal kitab nahi hai. Jahan bundled PDF hai wahan wazeh darj hai; warna external link istemal karein aur nuskhe ki khud tasdeeq karein.'
                )}
              </div>
              <div
                style={{
                  marginTop: 6,
                  padding: '5px 10px',
                  borderRadius: 6,
                  backgroundColor: readerTheme === 'DARK' ? '#1E293B' : '#FEF3C7',
                  border: readerTheme === 'DARK' ? '1px solid #334155' : '1px solid #FDE68A',
                  fontSize: 11,
                  color: readerTheme === 'DARK' ? '#FCD34D' : '#92400E',
                  lineHeight: 1.4,
                }}
              >
                <strong>«{t('Scholarly Adab Note', 'تَنبِيهٌ شَرعِيٌّ وَأَدَبُ الطَّالِب', 'تنبيه شرعي وأدب الطالب', 'Shar\'i Tanbeeh o Adab')}»</strong>:{' '}
                {t(
                  'Reading classical texts builds foundational understanding; it does not replace formalized study under qualified scholars and certified Muftis. For complex queries, refer to an authentic Dar-ul-Ifta.',
                  'مطالعۂ کتب برائے معلومات و بنیادی فہم ہے؛ یہ جید علماء و مفتیانِ کرام سے باضابطہ کسبِ فیض کا متبادل نہیں ہے۔ پیچیدہ مسائل میں ہمیشہ مستند دار الافتاء سے رجوع فرمائیں۔',
                  'مطالعة الكتب لبناء الفهم ولا تغني عن التلقي من العلماء المعتمدين والمفتين العدول.',
                  'Kitabon ka mutala bunyadi feham ke liye hai; yeh mustanad ulema o muftiyan se dars lene ka mutabadil nahi hai. Pechida masail mein certified Dar-ul-Ifta se rujoo karein.'
                )}
              </div>
            </div>
          </div>

          {/* DUAL MODE TABS */}
          <div
            style={{
              display: 'flex',
              backgroundColor: readerTheme === 'DARK' ? '#1E293B' : '#E2E8F0',
              padding: 3,
              borderRadius: 10,
              gap: 4,
            }}
          >
            <button
              onClick={() => setReaderMode('CURATED')}
              style={{
                padding: '6px 14px',
                borderRadius: 8,
                fontSize: 12.5,
                fontWeight: 700,
                border: 'none',
                cursor: 'pointer',
                backgroundColor:
                  readerMode === 'CURATED'
                    ? '#065F46'
                    : 'transparent',
                color:
                  readerMode === 'CURATED'
                    ? '#FFFFFF'
                    : readerTheme === 'DARK'
                    ? '#94A3B8'
                    : '#334155',
                transition: 'all 0.15s ease',
              }}
            >
              📜 {t('Curated Lessons (Summary)', 'منتخب اسباق و خلاصہ', 'منتخبات دراسية', 'Curated Lessons (Khulasa)')}
            </button>

            <button
              onClick={() => setReaderMode('FULL_PDF')}
              style={{
                padding: '6px 14px',
                borderRadius: 8,
                fontSize: 12.5,
                fontWeight: 700,
                border: 'none',
                cursor: 'pointer',
                backgroundColor:
                  readerMode === 'FULL_PDF'
                    ? '#065F46'
                    : 'transparent',
                color:
                  readerMode === 'FULL_PDF'
                    ? '#FFFFFF'
                    : readerTheme === 'DARK'
                    ? '#94A3B8'
                    : '#334155',
                transition: 'all 0.15s ease',
              }}
            >
              📑 {localPdf ? t('Bundled PDF', 'شامل PDF', 'نسخة PDF المرفقة', 'Bundled PDF') : t(externalLabels.en, externalLabels.urdu, externalLabels.arabic, externalLabels.roman)}
            </button>
          </div>
        </div>
      </div>

      {/* MODE 1: CURATED LESSONS & ARABIC MATN */}
      {readerMode === 'CURATED' && (
        <>
          {bookChaptersData && currentChapter ? (
            <div style={{ display: 'flex', flexDirection: 'column', gap: 16 }}>
              {/* Chapters Switcher */}
              <div
                style={{
                  display: 'flex',
                  gap: 8,
                  overflowX: 'auto',
                  paddingBottom: 8,
                  borderBottom: `1px solid ${
                    readerTheme === 'DARK' ? '#334155' : '#E5E7EB'
                  }`,
                }}
              >
                {bookChaptersData.chapters.map((chap, idx) => (
                  <button
                    key={chap.chapterId}
                    onClick={() => setSelectedChapterIndex(idx)}
                    style={{
                      padding: '8px 16px',
                      borderRadius: 8,
                      fontSize: 13.5,
                      fontWeight: 700,
                      cursor: 'pointer',
                      border: 'none',
                      backgroundColor:
                        selectedChapterIndex === idx
                          ? '#065F46'
                          : readerTheme === 'DARK'
                          ? '#0F172A'
                          : '#F1F5F9',
                      color:
                        selectedChapterIndex === idx
                          ? '#FFFFFF'
                          : readerTheme === 'DARK'
                          ? '#CBD5E1'
                          : '#334155',
                      whiteSpace: 'nowrap',
                      transition: 'all 0.15s ease',
                    }}
                  >
                    {chap.chapterTitleArabic}
                  </button>
                ))}
              </div>

              {/* Chapter Title Badge */}
              <div
                style={{
                  backgroundColor:
                    readerTheme === 'DARK'
                      ? '#0F172A'
                      : readerTheme === 'SEPIA'
                      ? '#F2E6CE'
                      : '#ECFDF5',
                  padding: '14px 18px',
                  borderRadius: 12,
                  display: 'flex',
                  justifyContent: 'space-between',
                  alignItems: 'center',
                  flexWrap: 'wrap',
                  gap: 10,
                }}
              >
                <div>
                  <div
                    style={{
                      fontWeight: 800,
                      fontSize: 17,
                      color: readerTheme === 'DARK' ? '#34D399' : '#065F46',
                      direction: language === 'ur' || language === 'ar' ? 'rtl' : 'ltr',
                      textAlign: language === 'ur' || language === 'ar' ? 'right' : 'left',
                    }}
                  >
                    {language === 'roman'
                      ? (currentChapter.chapterTitleEnglish || currentChapter.chapterTitleUrdu)
                      : (language === 'ur' ? currentChapter.chapterTitleUrdu : (currentChapter.chapterTitleEnglish || currentChapter.chapterTitleUrdu))}
                  </div>
                  <div
                    style={{
                      fontSize: 13,
                      color: readerTheme === 'DARK' ? '#94A3B8' : '#475569',
                      marginTop: 2,
                    }}
                  >
                    {currentChapter.chapterTitleEnglish}
                  </div>
                </div>

                <div style={{ display: 'flex', alignItems: 'center', gap: 8 }}>
                  {localPdf && (
                    <button
                      onClick={() => setReaderMode('FULL_PDF')}
                      style={{
                        padding: '6px 12px',
                        borderRadius: 8,
                        border: '1px solid #FDE68A',
                        backgroundColor: '#FEF3C7',
                        color: '#92400E',
                        fontSize: 12,
                        fontWeight: 700,
                        cursor: 'pointer',
                      }}
                    >
                      📑 {t('Open Bundled PDF', 'شامل PDF کھولیں', 'فتح نسخة PDF المرفقة', 'Bundled PDF Kholein')}
                    </button>
                  )}

                  <button
                    type="button"
                    onClick={() => {
                      const firstArabicLine =
                        currentChapter.arabicMatn.split('\n')[0] || currentChapter.arabicMatn;
                      const firstUrduLine =
                        currentChapter.urduTranslation.split('\n')[0] || currentChapter.urduTranslation;
                      onSharePayload({
                        category: 'HADITH',
                        titleUrdu: currentChapter.chapterTitleUrdu,
                        badgeContext: selectedWork.title_transliterated,
                        arabicText: arabicLabels.isCitation ? '' : firstArabicLine.slice(0, 320),
                        primaryTextUrdu: firstUrduLine.slice(0, 360),
                        secondaryTextEnglish: currentChapter.englishSynopsis?.slice(0, 240),
                        sourceCitation: `${selectedWork.title_arabic} · ${currentChapter.chapterTitleUrdu}`,
                      });
                    }}
                    style={{
                      padding: '6px 14px',
                      borderRadius: 8,
                      border: '1px solid #10B981',
                      backgroundColor: '#065F46',
                      color: '#FFFFFF',
                      fontSize: 12,
                      fontWeight: 700,
                      cursor: 'pointer',
                    }}
                  >
                    📸 {t('Create Card', 'کارڈ بنائیں', 'إنشاء بطاقة', 'Card Banayein')}
                  </button>
                </div>
              </div>

              {/* Arabic string: Hawala (citation) for NIS/citation-like
                  strings, otherwise selected Arabic excerpt. Never call
                  a citation string "Arabic matn". */}
              <div style={{ fontSize: 12, fontWeight: 800, color: arabicLabels.isCitation ? '#92400E' : '#166534' }}>
                {t(arabicLabels.en, arabicLabels.urdu, arabicLabels.arabic, arabicLabels.roman)}
              </div>
              <div
                style={{
                  padding: 20,
                  borderRadius: 14,
                  backgroundColor:
                    readerTheme === 'DARK'
                      ? '#0F172A'
                      : readerTheme === 'SEPIA'
                      ? '#FAF4E6'
                      : '#F9FAFB',
                  border: `1px solid ${
                    readerTheme === 'DARK' ? '#334155' : '#E5E7EB'
                  }`,
                }}
              >
                <div
                  dir="rtl"
                  style={{
                    fontFamily: 'var(--font-arabic), "Amiri", serif',
                    fontSize: Math.max(20, fontSize + 4),
                    lineHeight: 2.3,
                    textAlign: 'right',
                    whiteSpace: 'pre-line',
                    color: readerTheme === 'DARK' ? '#F8FAFC' : '#0F172A',
                    fontWeight: 500,
                  }}
                >
                  {currentChapter.arabicMatn}
                </div>
              </div>

              {/* Urdu Translation Box */}
              <div
                style={{
                  padding: 20,
                  borderRadius: 14,
                  backgroundColor:
                    readerTheme === 'DARK'
                      ? '#0F172A'
                      : readerTheme === 'SEPIA'
                      ? '#FAF4E6'
                      : '#F9FAFB',
                  border: `1px solid ${
                    readerTheme === 'DARK' ? '#334155' : '#E5E7EB'
                  }`,
                }}
              >
                <div
                  dir="rtl"
                  style={{
                    fontFamily: 'var(--font-urdu), serif',
                    fontSize: Math.max(17, fontSize + 1),
                    lineHeight: 2.2,
                    textAlign: 'right',
                    whiteSpace: 'pre-line',
                    color: readerTheme === 'DARK' ? '#CBD5E1' : '#1E293B',
                  }}
                >
                  {currentChapter.urduTranslation}
                </div>
              </div>

              {/* Scholarly Notes & Synopsis */}
              {(currentChapter.englishSynopsis || currentChapter.scholarlyNotes) && (
                <div
                  style={{
                    padding: 16,
                    borderRadius: 12,
                    backgroundColor: readerTheme === 'DARK' ? '#1E293B' : '#F8FAFC',
                    border: `1px solid ${readerTheme === 'DARK' ? '#334155' : '#E2E8F0'}`,
                    fontSize: 13,
                    color: readerTheme === 'DARK' ? '#94A3B8' : '#475569',
                    lineHeight: 1.6,
                  }}
                >
                  {currentChapter.englishSynopsis && (
                    <div style={{ marginBottom: currentChapter.scholarlyNotes ? 6 : 0 }}>
                      <strong>{t('Synopsis:', 'خلاصہ:', 'الخلاصة:', 'Khulasa:')}</strong> {currentChapter.englishSynopsis}
                    </div>
                  )}
                  {currentChapter.scholarlyNotes && (
                    <div style={{ fontStyle: 'italic' }}>
                      <strong>{t('Scholarly Note:', 'علمی حاشیہ:', 'حاشية علمية:', 'Ilmi Hashiya:')}</strong> {currentChapter.scholarlyNotes}
                    </div>
                  )}
                </div>
              )}
            </div>
          ) : (
            /* Comprehensive Scholarly Exegesis & Topical Index View */
            <div style={{ display: 'flex', flexDirection: 'column', gap: 16 }}>
              {/* Introduction Box */}
              <div
                style={{
                  padding: '24px 22px',
                  backgroundColor: readerTheme === 'DARK' ? '#0F172A' : '#F8FAFC',
                  borderRadius: 14,
                  border: `1px solid ${readerTheme === 'DARK' ? '#334155' : '#E2E8F0'}`,
                }}
              >
                <div style={{ display: 'flex', alignItems: 'center', gap: 8, marginBottom: 8 }}>
                  <span style={{ fontSize: 18 }}>🏛️</span>
                  <span style={{ fontSize: 13, fontWeight: 800, color: '#065F46' }}>
                    {t(
                      'Scholarly Introduction & Significance',
                      'مقدمہ و علمی اہمیت',
                      'مقدمة وأهمية الكتاب العلمية',
                      'Muqaddamah o Ilmi Ahmiyat'
                    )}
                  </span>
                </div>

                <div
                  dir="rtl"
                  style={{
                    fontFamily: 'var(--font-urdu), serif',
                    fontSize: 16,
                    lineHeight: 2.1,
                    color: readerTheme === 'DARK' ? '#E2E8F0' : '#1E293B',
                    marginBottom: 12,
                  }}
                >
                  {bookProfile?.significanceUrdu || `${selectedWork.title_transliterated} اہلِ سنت و جماعت کے معتبر ترین اور اصیل علمی مصادر میں شمار ہوتی ہے۔`}
                </div>

                {bookProfile?.authorBioUrdu && (
                  <div
                    dir="rtl"
                    style={{
                      fontFamily: 'var(--font-urdu), serif',
                      fontSize: 14.5,
                      lineHeight: 2.0,
                      color: readerTheme === 'DARK' ? '#94A3B8' : '#475569',
                      padding: 12,
                      backgroundColor: readerTheme === 'DARK' ? '#1E293B' : '#FFFFFF',
                      borderRadius: 10,
                      border: `1px solid ${readerTheme === 'DARK' ? '#334155' : '#E5E7EB'}`,
                      marginBottom: 12,
                    }}
                  >
                    <strong>{t('Author Biography:', 'مصنف کا تعارف:', 'ترجمة المؤلف:', 'Musannif ka Ta\'aruf:')} </strong> {bookProfile.authorBioUrdu}
                  </div>
                )}

                {bookProfile?.studyMethodologyUrdu && (
                  <div
                    style={{
                      fontSize: 13,
                      lineHeight: 1.7,
                      color: readerTheme === 'DARK' ? '#94A3B8' : '#334155',
                      padding: 12,
                      backgroundColor: readerTheme === 'DARK' ? '#1E293B' : '#ECFDF5',
                      borderRadius: 10,
                      border: `1px solid ${readerTheme === 'DARK' ? '#334155' : '#A7F3D0'}`,
                    }}
                  >
                    <strong>{t('Study Methodology:', 'طریقۂ مطالعہ و منہج:', 'منهجية الدراسة والمطالعة:', 'Tareeqa-e-Mutala o Manhaj:')} </strong> {bookProfile.studyMethodologyUrdu}
                  </div>
                )}
              </div>

              {/* Topical Index */}
              {bookProfile?.topicalIndex && bookProfile.topicalIndex.length > 0 && (
                <div
                  style={{
                    padding: '20px',
                    backgroundColor: readerTheme === 'DARK' ? '#0F172A' : '#FFFFFF',
                    borderRadius: 14,
                    border: `1px solid ${readerTheme === 'DARK' ? '#334155' : '#E2E8F0'}`,
                  }}
                >
                  <h4 style={{ fontSize: 15, fontWeight: 800, margin: '0 0 12px', color: '#065F46' }}>
                    {t(
                      'Topical Chapter Index',
                      'فہرستِ ابواب و موضوعات',
                      'فهرس الأبواب والموضوعات',
                      'Fehrist-e-Abwaab o Mauzoo\'aat'
                    )}
                  </h4>
                  <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(260px, 1fr))', gap: 10 }}>
                    {bookProfile.topicalIndex.map((sec) => (
                      <div
                        key={sec.sectionNumber}
                        style={{
                          padding: 12,
                          borderRadius: 10,
                          backgroundColor: readerTheme === 'DARK' ? '#1E293B' : '#F8FAFC',
                          border: `1px solid ${readerTheme === 'DARK' ? '#334155' : '#E2E8F0'}`,
                        }}
                      >
                        <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: 4 }}>
                          <span style={{ fontSize: 11, fontWeight: 800, color: '#065F46' }}>
                            {t(`Section ${sec.sectionNumber}`, `باب ${sec.sectionNumber}`, `الباب ${sec.sectionNumber}`, `Baab ${sec.sectionNumber}`)}
                          </span>
                          <span style={{ fontSize: 12, fontFamily: 'var(--font-arabic)', direction: 'rtl', fontWeight: 700 }}>
                            {sec.titleArabic}
                          </span>
                        </div>
                        <div style={{ fontSize: 13, fontWeight: 700, color: '#0F172A', marginBottom: 2 }}>
                          {(language === 'ur' || language === 'ar') ? sec.titleUrdu : sec.titleEnglish}
                        </div>
                        <div style={{ fontSize: 11, color: '#64748B' }}>
                          {sec.coreThemes}
                        </div>
                      </div>
                    ))}
                  </div>
                </div>
              )}

              {/* Action: Open Complete Edition Tab */}
              <div
                style={{
                  padding: 16,
                  textAlign: 'center',
                  backgroundColor: readerTheme === 'DARK' ? '#1E293B' : '#FEF3C7',
                  borderRadius: 12,
                  border: `1px solid ${readerTheme === 'DARK' ? '#334155' : '#FDE68A'}`,
                }}
              >
                <div style={{ fontSize: 14, fontWeight: 700, color: '#92400E', marginBottom: 8 }}>
                  {t(
                    `Sirf Taaruf — no in-app text for this book yet (introduction/metadata only). The complete book (${selectedWork.volume_count} catalogued volume(s)) is not in-app; the external link below is unverified/search as labelled.`,
                    `صرف تعارف — منتخب اسباق جلد۔ مکمل کتاب (${selectedWork.volume_count} درج جلدیں) ایپ میں نہیں ہے؛ بیرونی ماخذ دیکھیں۔`,
                    `تعريف فقط — دروس مختارة قريباً. الكتاب الكامل (${selectedWork.volume_count} مجلدات مدرجة) ليس في التطبيق؛ انظر المصدر الخارجي.`,
                    `Sirf Taaruf — is kitab ka matn app mein nahi hai (sirf taaruf o maloomat). Mukammal kitab (${selectedWork.volume_count} catalogued jildein) app mein nahi hai; neeche external link ghair-tasdeeq-shuda/search hai jaisa label par likha hai.`
                  )}
                </div>
                <button
                  onClick={() => setReaderMode('FULL_PDF')}
                  style={{
                    padding: '10px 24px',
                    borderRadius: 10,
                    backgroundColor: '#065F46',
                    color: '#FFFFFF',
                    fontSize: 13,
                    fontWeight: 700,
                    border: 'none',
                    cursor: 'pointer',
                    boxShadow: '0 2px 6px rgba(6, 95, 70, 0.25)',
                  }}
                >
                  📑 {t(
                    'External Source Dekhein',
                    'بیرونی ماخذ دیکھیں',
                    'انظر المصدر الخارجي',
                    'External Source Dekhein'
                  )}
                </button>
              </div>
            </div>
          )}
        </>
      )}

      {/* MODE 2: COMPLETE ORIGINAL BOOK (FULL EMBEDDED IN-APP PDF VIEWER) */}
      {readerMode === 'FULL_PDF' && (
        <div style={{ display: 'flex', flexDirection: 'column', gap: 14 }}>
          {localPdf ? (
            /* A) DIRECT LOCAL IN-APP PDF STREAMING VIEWER */
            <div>
              {/* PDF Header Controls */}
              <div
                style={{
                  display: 'flex',
                  justifyContent: 'space-between',
                  alignItems: 'center',
                  backgroundColor: readerTheme === 'DARK' ? '#0F172A' : '#F8FAFC',
                  padding: '12px 18px',
                  borderRadius: 12,
                  border: `1px solid ${readerTheme === 'DARK' ? '#334155' : '#E2E8F0'}`,
                  marginBottom: 10,
                  flexWrap: 'wrap',
                  gap: 10,
                }}
              >
                <div>
                  <div style={{ fontWeight: 800, fontSize: 15, color: '#0F172A' }}>
                    {localPdf.pdfTitle}
                  </div>
                  <div style={{ fontSize: 12, color: '#64748B', marginTop: 2 }}>
                    {t('Language:', 'زبان:', 'اللغة:', 'Zuban:')} <strong>{localPdf.language}</strong> • {t('Size:', 'سائز:', 'الحجم:', 'Size:')} <strong>{localPdf.fileSizeBytes}</strong> • {t('Bundled PDF — check title page for edition/volume', 'شامل PDF — نسخہ/جلد سرورق سے دیکھیں', 'نسخة PDF مرفقة — تحقق من الطبعة/المجلد من صفحة العنوان', 'Bundled PDF — nuskha/jild title page se dekhein')}
                  </div>
                </div>

                <div style={{ display: 'flex', gap: 8 }}>
                  <a
                    href={localPdf.pdfUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    style={{
                      padding: '7px 14px',
                      borderRadius: 8,
                      backgroundColor: '#FFFFFF',
                      color: '#065F46',
                      border: '1px solid #A7F3D0',
                      fontSize: 12,
                      fontWeight: 700,
                      textDecoration: 'none',
                      display: 'flex',
                      alignItems: 'center',
                      gap: 4,
                    }}
                  >
                    <span>↗</span>
                    <span>{t('Fullscreen Window', 'فل اسکرین نئی ونڈو', 'ملء الشاشة في نافذة جديدة', 'Fullscreen Nayi Window')}</span>
                  </a>
                  <a
                    href={localPdf.pdfUrl}
                    download
                    style={{
                      padding: '7px 14px',
                      borderRadius: 8,
                      backgroundColor: '#065F46',
                      color: '#FFFFFF',
                      fontSize: 12,
                      fontWeight: 700,
                      textDecoration: 'none',
                      display: 'flex',
                      alignItems: 'center',
                      gap: 4,
                    }}
                  >
                    <span>📥</span>
                    <span>{t('Download PDF', 'ڈاؤن لوڈ PDF', 'تحميل PDF', 'Download PDF')}</span>
                  </a>
                </div>
              </div>

              {/* EMBEDDED INTERACTIVE PDF VIEWER IFRAME */}
              <div
                style={{
                  position: 'relative',
                  width: '100%',
                  height: '750px',
                  borderRadius: 14,
                  overflow: 'hidden',
                  border: '1px solid #CBD5E1',
                  boxShadow: '0 4px 12px rgba(0,0,0,0.06)',
                  backgroundColor: '#525659',
                }}
              >
                <iframe
                  src={`${localPdf.pdfUrl}#toolbar=1&navpanes=1`}
                  width="100%"
                  height="100%"
                  style={{ border: 'none' }}
                  title={localPdf.pdfTitle}
                />
              </div>

              {/* Reader Helpful Guidance */}
              <div
                style={{
                  marginTop: 8,
                  fontSize: 12,
                  color: '#64748B',
                  textAlign: 'center',
                }}
              >
                💡 {t(
                  'You can view all pages, zoom, and search inside this viewer using your mouse, keyboard, or scrollbar.',
                  'آپ اس موڈل کے اندر ماؤس، کی بورڈ، یا اسکرول بار سے تمام صفحات دیکھ سکتے ہیں، زوم کر سکتے ہیں اور تلاش کر سکتے ہیں۔',
                  'يمكنكم تصفح جميع الصفحات والتكبير والبحث داخل هذا العارض باستخدام الفأرة أو لوحة المفاتيح.',
                  'Aap is modal ke andar mouse, keyboard, ya scroll se tamam safhaat dekh sakte hain, zoom aur search kar sakte hain.'
                )}
              </div>
            </div>
          ) : (
            /* B) EXTERNAL SOURCE LINK ONLY — no auto-embedded search results (could be wrong/DEMO edition) */
            <div style={{ display: 'flex', flexDirection: 'column', gap: 12 }}>
              <div
                style={{
                  padding: '24px 20px',
                  backgroundColor: readerTheme === 'DARK' ? '#0F172A' : '#F8FAFC',
                  borderRadius: 14,
                  border: `1px solid ${readerTheme === 'DARK' ? '#334155' : '#E2E8F0'}`,
                  textAlign: 'center',
                }}
              >
                <div style={{ fontSize: 34, marginBottom: 8 }}>🏛️</div>
                <h3 style={{ fontSize: 17, fontWeight: 800, margin: '0 0 6px', color: readerTheme === 'DARK' ? '#F8FAFC' : '#0F172A' }}>
                  {t('External link (not AMAL-verified)', 'بیرونی لنک (AMAL سے تصدیق شدہ نہیں)', 'رابط خارجي (غير موثق من التطبيق)', 'External link (AMAL-verified nahi)')} — {selectedWork.title_transliterated} ({selectedWork.title_arabic})
                </h3>
                <p
                  style={{
                    fontSize: 13,
                    color: readerTheme === 'DARK' ? '#94A3B8' : '#475569',
                    maxWidth: 620,
                    margin: '0 auto 14px',
                    lineHeight: 1.6,
                  }}
                >
                  {t(
                    `The complete book is not in-app. This external link (${selectedWork.volume_count} catalogued volume(s)) is provided for convenience; AMAL has not verified that edition — check the title page, editor and volume before relying on it.`,
                    `مکمل کتاب ایپ میں نہیں ہے۔ یہ بیرونی لنک (${selectedWork.volume_count} درج جلدیں) سہولت کے لیے ہے؛ AMAL نے اس نسخے کی تصدیق نہیں کی — سرورق، محقق اور جلد خود دیکھیں۔`,
                    `الكتاب الكامل ليس في التطبيق. هذا الرابط الخارجي (${selectedWork.volume_count} مجلدات مدرجة) للراحة فقط؛ لم يتحقق التطبيق من تلك الطبعة — تحقق من صفحة العنوان والمحقق والمجلد بنفسك.`,
                    `Mukammal kitab app mein nahi hai. Yeh external link (${selectedWork.volume_count} catalogued jildein) sahoolat ke liye hai; AMAL ne is nuskhe ki tasdeeq nahi ki — title page, muhaqqiq aur jild khud dekhein.`
                  )}
                </p>

                <div
                  style={{
                    display: 'inline-flex',
                    flexDirection: 'column',
                    gap: 10,
                    alignItems: 'center',
                  }}
                >
                  <a
                    href={externalSource.url}
                    target="_blank"
                    rel="noopener noreferrer"
                    style={{
                      display: 'inline-flex',
                      alignItems: 'center',
                      gap: 8,
                      padding: '10px 20px',
                      borderRadius: 10,
                      backgroundColor: '#065F46',
                      color: '#FFFFFF',
                      fontSize: 13.5,
                      fontWeight: 700,
                      textDecoration: 'none',
                      boxShadow: '0 2px 6px rgba(6, 95, 70, 0.25)',
                  }}
                >
                  <span>🏛️</span>
                  <span>{t(externalLabels.en, externalLabels.urdu, externalLabels.arabic, externalLabels.roman)} ↗</span>
                </a>
              </div>
              </div>
            </div>
          )}
        </div>
      )}
    </div>
  );
};

export const LibraryClassicalBookReaderView = memo(LibraryClassicalBookReaderViewInner);
