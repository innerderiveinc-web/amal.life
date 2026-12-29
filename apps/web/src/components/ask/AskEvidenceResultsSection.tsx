import React from 'react';
import { AmalTheme } from '@amal/ui';
import { SacredAiDisclaimer } from '../common/SacredAiDisclaimer';
import { useLanguage } from '../../context/LanguageContext';
import { isDisplayableEvidence } from '../../lib/ask-search';

// Re-exported so existing imports keep working. The rule itself lives in
// lib/ask-search.ts: catalogue introductions and app tool/calculator
// results are never quote-level evidence.
export { isDisplayableEvidence };

interface AskEvidenceResultsSectionProps {
  results: any[] | null;
  /** Classical passages / wisdom cards / kitab taaruf already shown above. */
  hasOtherResults?: boolean;
}

export interface CatalogueIntroItem {
  id: string;
  titleEn: string;
  titleUr: string;
  snippetEn: string;
  snippetUr: string;
  href: string;
  category: string;
}

const GENERIC_SOURCE_LABELS = new Set([
  '',
  'canonical',
  'canonical corpus',
  'verified',
  'verified citation',
  'corpus',
  'reference',
  'unknown',
  'n/a',
]);

function cleanText(value: unknown): string {
  return typeof value === 'string' ? value.trim() : '';
}

function specificLabel(value: unknown): string {
  const text = cleanText(value);
  return GENERIC_SOURCE_LABELS.has(text.toLowerCase()) ? '' : text;
}

export const AskEvidenceResultsSection: React.FC<AskEvidenceResultsSectionProps> = ({
  results,
  hasOtherResults,
}) => {
  const { t } = useLanguage();
  if (!results) return null;

  const displayable = results.filter(isDisplayableEvidence);

  if (displayable.length === 0) {
    return (
      <section>
        <div
          style={{
            backgroundColor: '#FFFFFF',
            padding: 24,
            borderRadius: 12,
            textAlign: 'center',
            color: '#4B5563',
            lineHeight: 1.6,
          }}
        >
          {hasOtherResults
            ? t(
                'No quote-level reference was found in the evidence collection on this topic. The book passages and introductions above are what the app currently holds — please check the original book, or consult a qualified local scholar. This is not a fatwa.',
                'شواہد کے مجموعے میں اس موضوع پر اقتباس درجے کا حوالہ نہیں ملا۔ اوپر دیے گئے اقتباسات و تعارف ہی اس وقت ایپ میں موجود ہیں — اصل کتاب دیکھیں یا مقامی عالم سے رجوع کریں۔ یہ فتویٰ نہیں ہے۔',
                'لم يُعثر على مرجع بنص مقتبس في مجموعة الشواهد حول هذا الموضوع. النصوص والتعريفات أعلاه هي ما تحتويه التطبيق حالياً — راجع الكتاب الأصلي أو عالماً محلياً مؤهلاً. هذه ليست فتوى.',
                'Shawahid ke majmue mein is mauzu par iqtibas darje ka hawala nahi mila. Oopar diye gaye iqtibasat o taaruf hi is waqt app mein maujood hain — asal kitab dekhein ya muqami aalim se rujoo karein. Yeh fatwa nahi hai.'
              )
            : t(
                'No reliable reference was found on this topic. Please try rephrasing your question, or consult a qualified local scholar. This is not a fatwa.',
                'اس موضوع پر مستند حوالہ نہیں ملا — سوال بدل کر دیکھیں یا مقامی عالم سے رجوع کریں۔ یہ فتویٰ نہیں ہے۔',
                'لم يُعثر على مرجع موثوق في هذا الموضوع. جرّب إعادة صياغة السؤال أو راجع عالماً محلياً مؤهلاً. هذه ليست فتوى.',
                'Is mauzu par mustanad hawala nahi mila — sawal badal kar dekhein ya muqami aalim se rujoo karein. Yeh fatwa nahi hai.'
              )}
        </div>
        <SacredAiDisclaimer variant="footnote" />
      </section>
    );
  }

  return (
    <section>
      <h2 style={{ fontSize: 18, fontWeight: 700, margin: '0 0 16px' }}>
        {t(
          `References found (${displayable.length} ${displayable.length === 1 ? 'result' : 'results'})`,
          `ملے ہوئے حوالہ جات (${displayable.length})`,
          `المراجع التي وُجدت (${displayable.length})`,
          `Mile hue hawala-jaat (${displayable.length})`
        )}
      </h2>
      <div style={{ display: 'flex', flexDirection: 'column', gap: 16 }}>
        {displayable.map((item: any, idx: number) => {
          const reference = specificLabel(item.reference);
          const sourceType = specificLabel(item.sourceType) || specificLabel(item.source);
          const quote =
            cleanText(item.translatedText) || cleanText(item.translation) || cleanText(item.text);
          return (
            <div
              key={idx}
              style={{
                backgroundColor: '#FFFFFF',
                borderRadius: 16,
                padding: 20,
                border: `1px solid ${AmalTheme.colors.surface.borderLight}`,
              }}
            >
              <div
                style={{
                  display: 'flex',
                  justifyContent: 'space-between',
                  alignItems: 'center',
                  flexWrap: 'wrap',
                  gap: 8,
                  marginBottom: 12,
                }}
              >
                <span
                  style={{
                    fontSize: 11,
                    padding: '3px 8px',
                    borderRadius: 6,
                    backgroundColor: '#E8F5E9',
                    color: '#2E7D32',
                    fontWeight: 700,
                  }}
                >
                  {t('Source', 'ماخذ', 'المصدر', 'Hawala')}: {sourceType || reference}
                </span>
                {reference && reference !== sourceType && (
                  <span style={{ fontSize: 12, fontWeight: 700, color: '#666' }}>
                    {t('Reference', 'حوالہ', 'المرجع', 'Hawala')}: {reference}
                  </span>
                )}
              </div>

              {cleanText(item.arabicText) && (
                <div
                  style={{
                    fontFamily: 'serif',
                    fontSize: 20,
                    direction: 'rtl',
                    lineHeight: 1.8,
                    color: '#1A202C',
                    marginBottom: 12,
                    padding: 12,
                    backgroundColor: '#F7FAFC',
                    borderRadius: 8,
                  }}
                >
                  {item.arabicText}
                </div>
              )}

              {quote && (
                <p
                  style={{
                    fontSize: 15,
                    lineHeight: 1.6,
                    color: '#2D3748',
                    margin: '0 0 12px',
                  }}
                >
                  &ldquo;{quote}&rdquo;
                </p>
              )}

              <div
                style={{
                  fontSize: 12,
                  color: '#718096',
                  borderTop: '1px solid #EDF2F7',
                  paddingTop: 10,
                }}
              >
                {t(
                  'Source as named above — please check the original book before acting on it. This is not a fatwa.',
                  'ماخذ اوپر درج ہے — عمل سے پہلے اصل کتاب میں دیکھ لیں۔ یہ فتویٰ نہیں ہے۔',
                  'المصدر مذكور أعلاه — يرجى مراجعة الكتاب الأصلي قبل العمل به. هذه ليست فتوى.',
                  'Hawala oopar darj hai — amal se pehle asal kitab mein dekh lein. Yeh fatwa nahi hai.'
                )}
              </div>
            </div>
          );
        })}
      </div>

      <SacredAiDisclaimer variant="footnote" />
    </section>
  );
};

/**
 * Catalogue introductions ("Kitab taaruf"): book descriptions from the
 * local catalogue index. These are NOT quotes and NOT evidence, so they
 * are shown in their own clearly-labelled section — never with quote
 * marks, never under a "Hawala / Source" label. App tool/calculator
 * results are filtered out before they reach this component.
 */
export const AskCatalogueIntroSection: React.FC<{
  items: CatalogueIntroItem[];
}> = ({ items }) => {
  const { t } = useLanguage();
  if (!items || items.length === 0) return null;
  return (
    <section style={{ marginTop: 24 }}>
      <h2 style={{ fontSize: 18, fontWeight: 700, margin: '0 0 6px' }}>
        {t(
          'Book introductions (Kitab taaruf)',
          'کتابوں کا تعارف',
          'تعريف بالكتب',
          'Kitab Taaruf'
        )}
      </h2>
      <p style={{ fontSize: 13, color: '#6B7280', lineHeight: 1.6, margin: '0 0 16px' }}>
        {t(
          'These are catalogue descriptions of books in the library — introductions only, not quotations and not evidence for your question. Open the book to read its actual text.',
          'یہ لائبریری کی کتابوں کے تعارفی خاکے ہیں — صرف تعارف، نہ اقتباس ہیں اور نہ آپ کے سوال کا ثبوت۔ اصل متن کے لیے کتاب کھولیں۔',
          'هذه أوصاف تعريفية بكتب المكتبة — تعريف فقط، ليست اقتباسات ولا دليلاً على سؤالك. افتح الكتاب لقراءة نصه الفعلي.',
          'Yeh library ki kitabon ke taarufi khake hain — sirf taaruf, na iqtibas hain aur na aap ke sawal ka saboot. Asal matn ke liye kitab kholein.'
        )}
      </p>
      <div style={{ display: 'flex', flexDirection: 'column', gap: 12 }}>
        {items.map((item) => (
          <div
            key={item.id}
            style={{
              backgroundColor: '#FFFBEB',
              borderRadius: 12,
              padding: '14px 18px',
              border: '1px dashed #F59E0B',
            }}
          >
            <span
              style={{
                fontSize: 11,
                padding: '3px 8px',
                borderRadius: 6,
                backgroundColor: '#FEF3C7',
                color: '#92400E',
                fontWeight: 700,
              }}
            >
              {t('Kitab taaruf — not a quotation', 'تعارف — اقتباس نہیں', 'تعريف — ليس اقتباساً', 'Kitab taaruf — iqtibas nahi')}
            </span>
            <div style={{ fontSize: 15, fontWeight: 700, color: '#1F2937', margin: '10px 0 4px' }}>
              {item.titleEn}
            </div>
            {item.titleUr && (
              <div
                style={{
                  fontFamily: 'serif',
                  fontSize: 15,
                  direction: 'rtl',
                  textAlign: 'right',
                  color: '#4B5563',
                  marginBottom: 6,
                }}
              >
                {item.titleUr}
              </div>
            )}
            <p style={{ fontSize: 14, lineHeight: 1.6, color: '#374151', margin: '0 0 8px' }}>
              {item.snippetEn}
            </p>
            {item.href && item.href.startsWith('/') && (
              <a
                href={item.href}
                style={{ fontSize: 13, fontWeight: 700, color: '#92400E', textDecoration: 'none' }}
              >
                {t('Open in Library →', 'لائبریری میں کھولیں ➔', 'افتح في المكتبة ➔', 'Library Mein Kholein ➔')}
              </a>
            )}
          </div>
        ))}
      </div>
    </section>
  );
};
