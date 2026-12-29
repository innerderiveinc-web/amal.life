import React from 'react';
import { useLanguage } from '../../context/LanguageContext';
import {
  CompiledAmalPlan,
  WhyRecommendationExplanation,
  AmalTrustLayer,
} from '@amal/amal-engine';
import { SacredAiDisclaimer } from '../common/SacredAiDisclaimer';

export interface NiyyahCompilerCardProps {
  niyyahInput: string;
  setNiyyahInput: (input: string) => void;
  compiledPlan: CompiledAmalPlan | null;
  showWhyRec: boolean;
  setShowWhyRec: React.Dispatch<React.SetStateAction<boolean>>;
  recExplanation: WhyRecommendationExplanation | null;
  trustLayer: AmalTrustLayer | null;
  onCompileNiyyah: (overrideInput?: string) => void;
  onOpenPassport: (topic: string, synthesis: string) => void;
}

export const NiyyahCompilerCard: React.FC<NiyyahCompilerCardProps> = ({
  niyyahInput,
  setNiyyahInput,
  compiledPlan,
  showWhyRec,
  setShowWhyRec,
  recExplanation,
  trustLayer,
  onCompileNiyyah,
  onOpenPassport,
}) => {
  const { t } = useLanguage();
  return (
    <div
      className="amal-card-hover"
      style={{
        backgroundColor: '#FFFFFF',
        borderRadius: 16,
        padding: 'clamp(16px, 5vw, 26px)',
        border: '1px solid #E2E8F0',
        marginBottom: 24,
        boxShadow: '0 4px 16px -2px rgba(0, 0, 0, 0.04)',
      }}
    >
      <div style={{ display: 'flex', alignItems: 'center', gap: 12, marginBottom: 8 }}>
        <div
          style={{
            width: 42,
            height: 42,
            borderRadius: 12,
            backgroundColor: '#FEF3C7',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            fontSize: 22,
            color: '#B45309',
            flexShrink: 0,
          }}
        >
          ✦
        </div>
        <div>
          <h2 style={{ fontSize: 19, fontWeight: 800, color: '#0F172A', margin: 0 }}>
            {t('Intention to Action', 'نیت سے عمل تک', 'من النية إلى العمل', 'Niyyah se Amal tak')}
          </h2>
          <p style={{ color: '#475569', fontSize: 13, margin: '2px 0 0', lineHeight: 1.6 }}>
            {t(
              'Write a good intention — AMAL will suggest a small daily step, with references to check in the original sources.',
              'اپنی نیک نیت درج کیجیے — امل ایک آسان روزمرہ قدم تجویز کرے گا، حوالہ جات کے ساتھ جنہیں اصل کتب میں دیکھا جا سکتا ہے۔',
              'اكتب نية صالحة — سيقترح أمل خطوة يومية صغيرة مع مراجع يمكن التحقق منها في المصادر الأصلية.',
              'Apni naik niyyah likhein — AMAL ek aasan rozmarrah qadam tajweez karega, hawala-jaat ke saath jinhein asal kutub mein dekha ja sakta hai.'
            )}
          </p>
        </div>
      </div>

      <div style={{ display: 'flex', gap: 10, marginTop: 16, marginBottom: 14, flexWrap: 'wrap' }}>
        <input
          type="text"
          value={niyyahInput}
          onChange={(e) => setNiyyahInput(e.target.value)}
          onKeyDown={(e) => {
            if (e.key === 'Enter') onCompileNiyyah();
          }}
          placeholder={t(
            'e.g. Be gentler with my parents...',
            'مثلاً: والدین سے نرم رویہ...',
            'مثلاً: الرفق بالوالدين...',
            'Maslan: Walidain se narm rawayya...'
          )}
          aria-describedby={!niyyahInput.trim() ? 'niyyah-helper' : undefined}
          aria-label="Enter your spiritual intention"
          style={{
            flex: '1 1 220px',
            minWidth: 0,
            minHeight: 48,
            boxSizing: 'border-box',
            padding: '13px 16px',
            borderRadius: 10,
            border: '1.5px solid #CBD5E1',
            fontSize: 14,
            color: '#0F172A',
            backgroundColor: '#F8FAFC',
            transition: 'border-color 0.2s ease',
            textOverflow: 'ellipsis',
          }}
        />
        <button
          onClick={() => onCompileNiyyah()}
          disabled={!niyyahInput.trim()}
          title={
            !niyyahInput.trim()
              ? t('Write your intention first', 'پہلے اپنی نیت لکھیں', 'اكتب نيتك أولاً', 'Pehle apni niyyah likhein')
              : undefined
          }
          aria-label="Make an action plan from my intention"
          style={{
            padding: '13px 24px',
            minHeight: 48,
            justifyContent: 'center',
            borderRadius: 10,
            backgroundColor: !niyyahInput.trim() ? '#E2E8F0' : '#064E3B',
            color: !niyyahInput.trim() ? '#64748B' : '#FFFFFF',
            fontWeight: 800,
            fontSize: 13,
            border: 'none',
            cursor: !niyyahInput.trim() ? 'not-allowed' : 'pointer',
            opacity: !niyyahInput.trim() ? 0.75 : 1,
            boxShadow: !niyyahInput.trim() ? 'none' : '0 4px 10px rgba(6, 78, 59, 0.25)',
            display: 'inline-flex',
            alignItems: 'center',
            gap: 6,
          }}
        >
          <span>{t('Make my action plan ➔', 'عمل کا منصوبہ بنائیں ←', 'اصنع خطة عملي ←', 'Amal ka mansooba banayein ➔')}</span>
        </button>
      </div>

      {!niyyahInput.trim() && (
        <p id="niyyah-helper" style={{ fontSize: 12, color: '#64748B', margin: '-6px 0 12px' }}>
          {t('Write your intention first, then make your action plan.', 'پہلے اپنی نیت لکھیں، پھر عمل کا منصوبہ بنائیں۔', 'اكتب نيتك أولاً، ثم اصنع خطة عملك.', 'Pehle apni niyyah likhein, phir amal ka mansooba banayein.')}
        </p>
      )}

      {/* Suggestion Chips */}
      <div style={{ display: 'flex', gap: 8, flexWrap: 'wrap', marginBottom: 14 }}>
        <span style={{ fontSize: 11, fontWeight: 700, color: '#475569', alignSelf: 'center', marginRight: 4 }}>
          {t('Suggested intentions:', 'تجویز کردہ نیتیں:', 'نيات مقترحة:', 'Tajweez kardah niyyatein:')}
        </span>
        <button
          onClick={() =>
            onCompileNiyyah(
              t(
                'I want to be gentler with my parents',
                'میں اپنے والدین کے ساتھ نرم رویہ رکھنا چاہتا ہوں',
                'أريد أن أكون أرفق بوالديّ',
                'Main apne walidain ke sath narm rawayya rakhna chahta hoon'
              )
            )
          }
          style={{
            fontSize: 12,
            padding: '7px 12px',
            minHeight: 36,
            borderRadius: 20,
            border: '1px solid #E2E8F0',
            backgroundColor: '#F8FAFC',
            color: '#334155',
            cursor: 'pointer',
            fontWeight: 600,
          }}
        >
          {t('Kindness to parents', 'والدین کے ساتھ حسنِ سلوک', 'الرفق بالوالدين', 'Walidain ke saath husn-e-sulook')}
        </button>
        <button
          onClick={() =>
            onCompileNiyyah(
              t(
                'I want to control my anger and impatience',
                'میں غصے اور بے صبری پر قابو پانا چاہتا ہوں',
                'أريد ضبط الغضب وقلة الصبر',
                'Ghusse aur impatience par control pana chahta hoon'
              )
            )
          }
          style={{
            fontSize: 12,
            padding: '7px 12px',
            minHeight: 36,
            borderRadius: 20,
            border: '1px solid #E2E8F0',
            backgroundColor: '#F8FAFC',
            color: '#334155',
            cursor: 'pointer',
            fontWeight: 600,
          }}
        >
          {t('Patience and controlling anger', 'غصے پر قابو اور صبر', 'الصبر وضبط الغضب', 'Ghusse par qabu aur sabr')}
        </button>
        <button
          onClick={() =>
            onCompileNiyyah(
              t(
                'I want to read the Quran every day',
                'میں روزانہ تلاوتِ قرآن کی پابندی چاہتا ہوں',
                'أريد قراءة القرآن كل يوم',
                'Quran-e-Majeed ki rozana tilawat par pabandi chahta hoon'
              )
            )
          }
          style={{
            fontSize: 12,
            padding: '7px 12px',
            minHeight: 36,
            borderRadius: 20,
            border: '1px solid #E2E8F0',
            backgroundColor: '#F8FAFC',
            color: '#334155',
            cursor: 'pointer',
            fontWeight: 600,
          }}
        >
          {t('Daily Quran reading', 'روزانہ تلاوتِ قرآن میں استقامت', 'قراءة القرآن يومياً', 'Rozana tilawat-e-Quran mein istiqamah')}
        </button>
      </div>

      {/* Compiled Output Card */}
      {compiledPlan && (
        <div style={{ marginTop: 20, padding: 20, borderRadius: 10, backgroundColor: '#F9FAFB', border: '1px solid #E5E7EB' }}>
          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: 12 }}>
            <span style={{ fontSize: 12, fontWeight: 800, color: '#047857', backgroundColor: '#ECFDF5', padding: '3px 8px', borderRadius: 4 }}>
              {t('Topic:', 'دینی عنوان:', 'الموضوع:', 'Deeni unwan:')} {compiledPlan.spiritualDomain}
            </span>

            <button
              onClick={() => onOpenPassport(compiledPlan.spiritualDomain, compiledPlan.microAmal.concreteAction)}
              aria-label="View Classical Evidence"
              style={{
                backgroundColor: '#1B4332',
                color: '#FFFFFF',
                border: 'none',
                borderRadius: 6,
                padding: '6px 12px',
                minHeight: 36,
                fontSize: 12,
                fontWeight: 700,
                cursor: 'pointer',
              }}
            >
              {t('View references', 'حوالہ جات دیکھیں', 'عرض المراجع', 'Hawala-jaat dekhein')}
            </button>
          </div>

          {/* Concrete Micro Action */}
          <div style={{ backgroundColor: '#FFFFFF', padding: 16, borderRadius: 8, border: '1px solid #86EFAC', marginBottom: 14 }}>
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
              <span style={{ fontSize: 11, fontWeight: 800, color: '#166534', letterSpacing: 0.5 }}>
                {t('RECOMMENDED DAILY AMAL', 'آسان اور مستند روزمرہ عمل', 'العمل اليومي الموصى به', 'Recommended Rozmarrah Amal')}
              </span>
              <button
                onClick={() => setShowWhyRec(!showWhyRec)}
                aria-label="Toggle Recommendation Explanation"
                style={{
                  border: '1px solid #059669',
                  backgroundColor: '#ECFDF5',
                  color: '#065F46',
                  borderRadius: 6,
                  padding: '6px 10px',
                  minHeight: 36,
                  fontSize: 11.5,
                  fontWeight: 700,
                  cursor: 'pointer',
                }}
              >
                {showWhyRec
                  ? t('Hide explanation ▲', 'حکمت چھپائیں ▲', 'إخفاء الشرح ▲', 'Hikmat chhupayein ▲')
                  : t('Why this step? ▼', 'یہ عمل کیوں منتخب ہوا؟ ▼', 'لماذا هذه الخطوة؟ ▼', 'Yeh amal kyun muntakhab hua? ▼')}
              </button>
            </div>
            <div style={{ fontSize: 16, fontWeight: 700, color: '#111827', margin: '6px 0 2px' }}>
              {compiledPlan.microAmal.concreteAction}
            </div>
            <div style={{ fontSize: 12, color: '#6B7280' }}>
              {t('Suggested time:', 'مناسب وقت:', 'الوقت المقترح:', 'Munasib waqt:')} {compiledPlan.microAmal.timing} • {t('If it feels hard:', 'مشکل لگے تو:', 'إذا صعب عليك:', 'Mushkil lage to:')} {compiledPlan.microAmal.frictionFailsafe}
            </div>
          </div>

          {/* WHY THIS RECOMMENDATION ENGINE */}
          {showWhyRec && recExplanation && (
            <div style={{ backgroundColor: '#F0FDF4', padding: 16, borderRadius: 8, border: '1px solid #A7F3D0', marginBottom: 14 }}>
              <div style={{ fontSize: 12, fontWeight: 800, color: '#064E3B', marginBottom: 8, textTransform: 'uppercase' }}>
                💡 {t('Why am I seeing this specific Amal?', 'مجھے یہ مخصوص عمل کیوں تجویز کیا گیا؟', 'لماذا أرى هذا العمل تحديداً؟', 'Mujhe yeh khas Amal kyu tajweez kiya gaya?')}
              </div>
              <div style={{ fontSize: 12, color: '#166534', lineHeight: 1.6 }}>
                <div>✓ <strong>{t('Matches Goal:', 'ہدف سے مطابقت:', 'يطابق الهدف:', 'Hadaf se mutabiqat:')}</strong> {recExplanation.whyIncluded.goalAlignmentRationale}</div>
                <div>✓ <strong>{t('Reference:', 'حوالہ:', 'المرجع:', 'Hawala:')}</strong> {recExplanation.whyIncluded.sourceCanonicalSummary}</div>
                <div>✓ <strong>{t('Fits Available Time:', 'دستیاب وقت کے مطابق:', 'يناسب الوقت المتاح:', 'Dastyab waqt ke mutabiq:')}</strong> {recExplanation.whyIncluded.timeFeasibility}</div>
                <div>✓ <strong>{t('Current Context:', 'حالیہ سیاق و سباق:', 'السياق الحالي:', 'Mawjooda Context:')}</strong> {recExplanation.whyIncluded.journeyAlignment}</div>
                <div>✓ <strong>{t('Low Friction:', 'کم ترین رکاوٹ:', 'سهل التنفيذ:', 'Aasan o kam mushaqqat:')}</strong> {recExplanation.whyIncluded.complexityRationale}</div>
              </div>
              <div style={{ marginTop: 10, paddingTop: 8, borderTop: '1px dashed #A7F3D0', fontSize: 11, color: '#92400E' }}>
                <strong>{t('Why NOT', 'کیوں نہیں', 'لماذا ليس', 'Kyu nahi')} &ldquo;{recExplanation.whyNotAlternative.rejectedCandidate}&rdquo;?</strong> {recExplanation.whyNotAlternative.rejectionReason}
              </div>
            </div>
          )}

          {/* Classical Evidence Base */}
          <div style={{ marginBottom: 14, fontSize: 13, color: '#374151' }}>
            <div style={{ fontWeight: 700, color: '#111827', marginBottom: 2 }}>
              {t('Evidence Grounding:', 'شرعی دلائل:', 'الأدلة الشرعية المؤصلة:', 'Shar\'i Dalail:')}
            </div>
            <p style={{ margin: '2px 0', fontStyle: 'italic' }}>
              &ldquo;{compiledPlan.evidenceGrounding.quranTranslation}&rdquo; ({compiledPlan.evidenceGrounding.quranVerse})
            </p>
            <p style={{ margin: '2px 0', color: '#047857', fontWeight: 600 }}>
              {t('Hadith: ', 'حدیث: ', 'الحديث: ', 'Hadith: ')}{compiledPlan.evidenceGrounding.hadithMatn} [{compiledPlan.evidenceGrounding.hadithCitation}]
            </p>
          </div>

          {/* Friction Detector */}
          <div style={{ backgroundColor: '#FEF3C7', padding: 12, borderRadius: 8, border: '1px solid #FDE68A', fontSize: 12, marginBottom: 14 }}>
            <span style={{ fontWeight: 800, color: '#92400E' }}>
              {t('A possible obstacle, and a Prophetic remedy:', 'ممکنہ سستی یا غفلت اور اس کا نبوی علاج:', 'عائق محتمل وعلاج نبوي:', 'Mumkina susti ya ghaflat aur is ka nabawi ilaj:')}
            </span>
            <div style={{ color: '#78350F', marginTop: 2 }}>
              {compiledPlan.frictionDetector.anticipatedFailureMode}
            </div>
            <div style={{ color: '#92400E', fontWeight: 700, marginTop: 4 }}>
              {t('Prophetic remedy:', 'نبوی تدبیر:', 'التدبير النبوي:', 'Nabawi tadbeer:')} {compiledPlan.frictionDetector.counterMeasure}
            </div>
          </div>

          {/* AMAL TRUST LAYER */}
          {trustLayer && (
            <div style={{ backgroundColor: '#FFFFFF', padding: 14, borderRadius: 8, border: '1px solid #CBD5E1', fontSize: 12 }}>
              <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: 8 }}>
                <span style={{ fontSize: 11, fontWeight: 800, color: '#1B4332', letterSpacing: 0.5 }}>
                  {t('Sources & notes', 'حوالہ جات و نوٹس', 'المصادر والملاحظات', 'Hawala-jaat o notes')}
                </span>
                <span style={{ fontSize: 11, backgroundColor: '#E0F2FE', color: '#0369A1', padding: '2px 6px', borderRadius: 4, fontWeight: 700 }}>
                  {t('Please check the original sources', 'اصل کتب میں ضرور دیکھیں', 'يرجى مراجعة المصادر الأصلية', 'Asal kutub mein zaroor dekhein')}
                </span>
              </div>
              <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(min(180px, 100%), 1fr))', gap: 8, color: '#334155', fontSize: 11 }}>
                <div><strong>{t('Hadith grading:', 'حدیث کا درجہ:', 'درجة الحديث:', 'Hadith ka darja:')}</strong> {trustLayer.evidence.gradingOrIsnadQuality}</div>
                <div><strong>{t('Scholarly agreement:', 'علماء کا اتفاق:', 'اتفاق العلماء:', 'Ulama ka ittefaq:')}</strong> {trustLayer.interpretation.classicalConsensusLevel}</div>
                <div><strong>{t('How clear is this:', 'بات کتنی واضح ہے:', 'مدى وضوح الحكم:', 'Baat kitni wazeh hai:')}</strong> {trustLayer.uncertainty.whatIsClearAndDefinite}</div>
                <div><strong>{t('Schools mentioned:', 'فقہی مکاتب:', 'المذاهب المذكورة:', 'Fiqhi makatib:')}</strong> {trustLayer.scholarship.participatingTraditions.join(', ')}</div>
              </div>
              <div style={{ marginTop: 6, fontSize: 11, color: '#475569', fontStyle: 'italic' }}>
                {t('Caution:', 'احتیاط:', 'تنبيه:', 'Ehtiyat:')} {trustLayer.recommendation.cautionOrBoundary}
              </div>
            </div>
          )}

          {/* AI Synthesis Epistemic Footnote */}
          <SacredAiDisclaimer variant="footnote" />
        </div>
      )}
    </div>
  );
};
