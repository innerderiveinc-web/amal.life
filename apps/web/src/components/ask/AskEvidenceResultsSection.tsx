import React from 'react';
import { AmalTheme } from '@amal/ui';
import { SacredAiDisclaimer } from '../common/SacredAiDisclaimer';
import { useLanguage } from '../../context/LanguageContext';

interface AskEvidenceResultsSectionProps {
  results: any[] | null;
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

/**
 * A result is only shown when it carries actual quoted text AND a named
 * source/reference. Empty quotes, generic labels such as "Canonical", and
 * explicitly low-relevance results are never presented as evidence.
 */
export function isDisplayableEvidence(item: any): boolean {
  if (!item || typeof item !== 'object') return false;
  const quote =
    cleanText(item.translatedText) ||
    cleanText(item.translation) ||
    cleanText(item.text) ||
    cleanText(item.arabicText);
  if (quote.length < 3) return false;
  const source = specificLabel(item.reference) || specificLabel(item.sourceType) || specificLabel(item.source);
  if (!source) return false;
  const score = item.relevanceScore ?? item.score;
  if (typeof score === 'number' && score <= 0) return false;
  if (typeof item.confidence === 'number' && item.confidence > 0 && item.confidence < 0.25) return false;
  return true;
}

export const AskEvidenceResultsSection: React.FC<AskEvidenceResultsSectionProps> = ({
  results,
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
          {t(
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
