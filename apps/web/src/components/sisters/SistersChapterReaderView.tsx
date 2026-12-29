import React, { useState } from 'react';
import { SanctuaryBook, SanctuaryBookChapter } from '../../lib/women-sanctuary-data';
import { useLanguage } from '../../context/LanguageContext';
import { arabicEvidenceLabels } from '../../lib/external-link-label';

export interface SistersChapterReaderViewProps {
  isUrdu?: boolean;
  readingBook: SanctuaryBook;
  activeChapter: SanctuaryBookChapter;
  onBackToBookIndex: () => void;
  onGenerateChapterCard: (book: SanctuaryBook, chapter: SanctuaryBookChapter) => void;
  onOpenSanad: (
    title: string,
    author: string,
    hash: string,
    citation: string,
    notesUrdu: string,
    notesEnglish: string,
    consensusUrdu: string
  ) => void;
}

export const SistersChapterReaderView: React.FC<SistersChapterReaderViewProps> = ({
  readingBook,
  activeChapter,
  onBackToBookIndex,
  onGenerateChapterCard,
  onOpenSanad,
}) => {
  const { language, t } = useLanguage();
  const chapterAny = activeChapter as any;
  const arabicText: string =
    activeChapter.arabicEvidence || chapterAny.arabicMatn || chapterAny.hawala || chapterAny.citation || '';
  const arabicLabels = arabicEvidenceLabels(arabicText, readingBook.id);
  const [showFullPdf, setShowFullPdf] = useState(false);

  return (
    <div
      style={{
        backgroundColor: '#FFFFFF',
        borderRadius: 16,
        padding: 24,
        border: '1px solid #E5E7EB',
        boxShadow: '0 4px 12px rgba(0,0,0,0.05)',
      }}
    >
      <div
        style={{
          display: 'flex',
          justifyContent: 'space-between',
          alignItems: 'center',
          marginBottom: 16,
          borderBottom: '1px solid #F3F4F6',
          paddingBottom: 12,
          flexWrap: 'wrap',
          gap: 10,
        }}
      >
        <button
          onClick={onBackToBookIndex}
          style={{
            backgroundColor: '#F3F4F6',
            border: 'none',
            padding: '6px 14px',
            borderRadius: 8,
            cursor: 'pointer',
            fontSize: 13,
            fontWeight: 600,
          }}
        >
          {t('← Back to Book Index', '← کتاب کی فہرست پر واپس', '← العودة إلى فهرس الكتاب', '← Kitab ki fehrist par wapis')}
        </button>

        <div style={{ display: 'flex', alignItems: 'center', gap: 8 }}>
          {readingBook.pdfUrl && (
            <button
              onClick={() => setShowFullPdf(!showFullPdf)}
              style={{
                backgroundColor: showFullPdf ? '#064E3B' : '#FEF3C7',
                color: showFullPdf ? '#FFFFFF' : '#92400E',
                border: '1px solid #FDE68A',
                padding: '6px 14px',
                borderRadius: 8,
                fontSize: 12.5,
                fontWeight: 700,
                cursor: 'pointer',
              }}
            >
              {showFullPdf
                ? t('📜 View Chapter Notes', '📜 منتخب باب دیکھیں', '📜 عرض الباب المختار', '📜 Muntakhab baab dekhein')
                : t('📑 Bundled PDF (check edition)', '📑 شامل PDF (نسخہ دیکھیں)', '📑 نسخة PDF مرفقة (تحقق من الطبعة)', '📑 Bundled PDF (nuskha dekhein)')}
            </button>
          )}

          <span
            style={{
              backgroundColor: '#ECFDF5',
              color: '#064E3B',
              padding: '4px 10px',
              borderRadius: 8,
              fontSize: 12,
              fontWeight: 700,
            }}
          >
            {language === 'ar'
              ? (readingBook.titleArabic || readingBook.titleUrdu)
              : language === 'ur'
              ? readingBook.titleUrdu
              : readingBook.titleEnglish}
          </span>
        </div>
      </div>

      {showFullPdf && readingBook.pdfUrl ? (
        <div style={{ display: 'flex', flexDirection: 'column', gap: 12 }}>
          <div
            style={{
              display: 'flex',
              justifyContent: 'space-between',
              alignItems: 'center',
              backgroundColor: '#F8FAFC',
              padding: '10px 16px',
              borderRadius: 10,
              border: '1px solid #E2E8F0',
            }}
          >
            <div style={{ fontSize: 13, fontWeight: 700, color: '#0F172A' }}>
              📑 {t('Bundled PDF — check title page for edition/volume — ', 'شامل PDF — نسخہ/جلد سرورق سے دیکھیں — ', 'نسخة PDF مرفقة — تحقق من الطبعة/المجلد — ', 'Bundled PDF — nuskha/jild title page se dekhein — ')}
              {language === 'ar'
                ? (readingBook.titleArabic || readingBook.titleUrdu)
                : language === 'ur'
                ? readingBook.titleUrdu
                : readingBook.titleEnglish}
            </div>
            <a
              href={readingBook.pdfUrl}
              target="_blank"
              rel="noopener noreferrer"
              style={{
                fontSize: 12,
                fontWeight: 700,
                color: '#064E3B',
                textDecoration: 'none',
                padding: '4px 10px',
                borderRadius: 6,
                backgroundColor: '#ECFDF5',
                border: '1px solid #A7F3D0',
              }}
            >
              ↗ {t('Open in New Window', 'الگ ونڈو میں کھولیں', 'فتح في نافذة جديدة', 'Alag window mein kholain')}
            </a>
          </div>

          <div
            style={{
              position: 'relative',
              width: '100%',
              height: '750px',
              borderRadius: 12,
              overflow: 'hidden',
              border: '1px solid #CBD5E1',
            }}
          >
            <iframe
              src={`${readingBook.pdfUrl}#toolbar=1&navpanes=1`}
              width="100%"
              height="100%"
              style={{ border: 'none' }}
              title={readingBook.titleEnglish}
            />
          </div>
        </div>
      ) : (
        <>
          <h2
            style={{
              fontSize: 22,
              fontWeight: 800,
              color: '#064E3B',
              marginBottom: 8,
            }}
          >
            {(language === 'ur' || language === 'ar') ? activeChapter.titleUrdu : activeChapter.titleEnglish}
          </h2>
          <p
            style={{
              fontSize: 14,
              color: '#6B7280',
              marginBottom: 16,
            }}
          >
            {(language === 'ur' || language === 'ar') ? activeChapter.titleEnglish : (activeChapter.titleUrdu ? `${activeChapter.titleUrdu} • ` : '')}{activeChapter.hadithOrFiqhReference}
          </p>

      {/* English Pedagogical Synopsis for English & Roman Urdu readers */}
      {activeChapter.summaryEnglish && (language === 'en' || language === 'roman') && (
        <div
          style={{
            backgroundColor: '#F0FDF4',
            border: '1px solid #BBF7D0',
            borderRadius: 12,
            padding: '14px 18px',
            marginBottom: 16,
          }}
        >
          <div
            style={{
              fontSize: 12,
              fontWeight: 800,
              color: '#166534',
              letterSpacing: '0.04em',
              marginBottom: 6,
              textTransform: 'uppercase',
            }}
          >
            {language === 'roman' ? 'English Khulasa (Synopsis)' : 'English Pedagogical Synopsis'}
          </div>
          <div style={{ fontSize: 14.5, lineHeight: 1.75, color: '#14532D' }}>
            {activeChapter.summaryEnglish}
          </div>
        </div>
      )}

      {/* Primary Key Takeaways */}
      <div
        style={{
          backgroundColor: '#F9FAFB',
          padding: 16,
          borderRadius: 12,
          border: '1px solid #E5E7EB',
          marginBottom: 20,
        }}
      >
        <div style={{ fontWeight: 700, marginBottom: 6, color: '#374151' }}>
          {t('Key Takeaways:', 'اہم ترین نکات:', 'أهم الفوائد والنقاط:', 'Aham Tareen Nukaat:')}
        </div>
        <ul style={{ margin: 0, paddingInlineStart: 20, lineHeight: 1.8 }}>
          {activeChapter.keyTakeaways.map((point, idx) => (
            <li key={idx} style={{ color: '#1F2937', fontSize: 14 }}>
              {point}
            </li>
          ))}
        </ul>
      </div>

      {/* Arabic string: for women's chapters this is a Hawala
          (citation), not Arabic matn — label it honestly. */}
      {arabicText && (
        <div style={{ fontSize: 12, fontWeight: 800, color: arabicLabels.isCitation ? '#92400E' : '#166534', marginBottom: 6 }}>
          {t(arabicLabels.en, arabicLabels.urdu, arabicLabels.arabic, arabicLabels.roman)}
        </div>
      )}
      {arabicText && (
        <div
          dir="rtl"
          style={{
            backgroundColor: '#F8FAFC',
            border: '1px solid #E2E8F0',
            borderRadius: 12,
            padding: '16px 20px',
            marginBottom: 16,
            fontFamily: 'var(--font-arabic), "Amiri", serif',
            fontSize: 20,
            lineHeight: 2.2,
            textAlign: 'right',
            color: '#0F172A',
          }}
        >
          {arabicText}
        </div>
      )}

      {/* Urdu khulasa (summary — not the complete book text) */}
      <div style={{ fontSize: 12, fontWeight: 700, color: '#92400E', backgroundColor: '#FFFBEB', border: '1px solid #FDE68A', borderRadius: 8, padding: '6px 10px', marginBottom: 8 }}>
        {t('Khulasa (summary of selected lessons — not the complete book)', 'خلاصہ (منتخب اسباق کا خلاصہ — مکمل کتاب نہیں)', 'خلاصة (دروس مختارة — ليست الكتاب الكامل)', 'Khulasa (muntakhab asbaaq ka khulasa — mukammal kitab nahi)')}
      </div>
      <div
        dir="rtl"
        style={{
          fontFamily: 'var(--font-urdu), "Noto Nastaliq Urdu", serif',
          fontSize: (language === 'ur' || language === 'ar') ? 18 : 16,
          lineHeight: 2.2,
          textAlign: 'right',
          color: '#111827',
          whiteSpace: 'pre-line',
          padding: '16px 8px',
        }}
      >
        {activeChapter.khulasaUrdu}
      </div>

      <div
        style={{
          marginTop: 24,
          paddingTop: 16,
          borderTop: '1px solid #E5E7EB',
          display: 'flex',
          justifyContent: 'space-between',
          alignItems: 'center',
        }}
      >
        <span style={{ fontSize: 12, color: '#6B7280' }}>
          {t('Source:', 'ماخذ:', 'المصدر:', 'Maakhaz:')} {activeChapter.hadithOrFiqhReference}
        </span>
        <div style={{ display: 'flex', gap: 8 }}>
          <button
            onClick={() => onGenerateChapterCard(readingBook, activeChapter)}
            style={{
              backgroundColor: '#FDF2F8',
              color: '#9D174D',
              border: '1px solid #FBCFE8',
              padding: '6px 12px',
              borderRadius: 8,
              fontSize: 12,
              fontWeight: 700,
              cursor: 'pointer',
              display: 'flex',
              alignItems: 'center',
              gap: 4,
            }}
          >
            <span>🎨</span>
            <span>{t('Create Wisdom Card', 'حکمت کارڈ بنائیں', 'إنشاء بطاقة الحكمة', 'Hikmat Card Banayein')}</span>
          </button>

          <button
            onClick={() =>
              onOpenSanad(
                readingBook.titleUrdu,
                readingBook.authorUrdu,
                '',
                activeChapter.hadithOrFiqhReference,
                activeChapter.summaryUrdu,
                activeChapter.summaryEnglish,
                readingBook.scholarlyConsensusUrdu
              )
            }
            style={{
              backgroundColor: '#ECFDF5',
              color: '#064E3B',
              border: '1px solid #A7F3D0',
              padding: '6px 12px',
              borderRadius: 8,
              fontSize: 12,
              fontWeight: 700,
              cursor: 'pointer',
              display: 'flex',
              alignItems: 'center',
              gap: 4,
            }}
          >
            <span>✓</span>
            <span>{t('Source Note', 'ماخذ نوٹ', 'ملاحظة المصدر', 'Makhaz Note')}</span>
          </button>
        </div>
      </div>
        </>
      )}
    </div>
  );
};
