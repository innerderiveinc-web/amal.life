import React from 'react';
import { useRouter } from 'next/router';
import { SafetyClassification } from '../../lib/safety';

interface AskScholarEscalationBannerProps {
  safetyResult: SafetyClassification;
  query: string;
  t: (en: string, ur?: string, ar?: string, roman?: string) => string;
}

export const AskScholarEscalationBanner: React.FC<AskScholarEscalationBannerProps> = ({
  safetyResult,
  query,
  t,
}) => {
  const router = useRouter();

  return (
    <>
      {/* CLASS D: REFER TO A LOCAL SCHOLAR (no in-app scholar workflow) */}
      {safetyResult.requiresScholarEscalation && !safetyResult.requiresCrisisIntervention && (
        <div
          style={{
            backgroundColor: '#FFFBEB',
            border: '1px solid #FDE68A',
            borderRadius: 16,
            padding: 24,
            marginBottom: 24,
            color: '#92400E',
          }}
        >
          <h3 style={{ fontSize: 18, fontWeight: 700, margin: '0 0 8px', color: '#B45309' }}>
            {t(
              'Please consult a qualified local scholar',
              'براہ کرم مقامی مستند عالم سے رجوع کریں',
              'يرجى مراجعة عالم محلي مؤهل',
              'Baraye meharbani muqami mustanad aalim se rujoo karein'
            )}
          </h3>
          <p style={{ fontSize: 14, margin: '0 0 16px', lineHeight: 1.6, color: '#78350F' }}>
            {t(
              'Personal matters such as marriage, divorce (talaq), oaths and contracts depend on your specific circumstances. AMAL cannot give a fatwa or a personal ruling, and it does not send your question to a scholar. Please consult a qualified local scholar or mufti who can hear your full situation.',
              'نکاح، طلاق، قسم اور معاہدوں جیسے ذاتی مسائل آپ کے مخصوص حالات پر منحصر ہوتے ہیں۔ امل فتویٰ یا ذاتی حکم نہیں دے سکتا، اور آپ کا سوال کسی عالم کو نہیں بھیجتا۔ براہ کرم مقامی مستند عالم یا مفتی سے رجوع کریں جو آپ کی مکمل صورتِ حال سن سکیں۔',
              'المسائل الشخصية مثل النكاح والطلاق والأيمان والعقود تتوقف على ظروفك الخاصة. لا يستطيع أمل إصدار فتوى أو حكم شخصي، ولا يرسل سؤالك إلى عالم. يرجى مراجعة عالم أو مفتٍ محلي مؤهل يستمع إلى حالتك كاملة.',
              'Nikah, talaq, qasam aur muahidon jaise zati masail aap ke makhsoos halaat par munhasir hote hain. AMAL fatwa ya zati hukm nahi de sakta, aur aap ka sawal kisi aalim ko nahi bhejta. Baraye meharbani muqami mustanad aalim ya mufti se rujoo karein jo aap ki mukammal soorat-e-haal sun sakein.'
            )}
          </p>
          <button
            onClick={() => {
              if (typeof window !== 'undefined') {
                localStorage.setItem('amal_pending_situation', query);
              }
              router.push('/decision-room');
            }}
            style={{
              backgroundColor: '#1B4332',
              color: '#FFF',
              border: 'none',
              borderRadius: 8,
              padding: '10px 18px',
              fontWeight: 700,
              fontSize: 13,
              cursor: 'pointer',
            }}
          >
            {t(
              'Open Decision Room to organise your notes →',
              'اپنے نوٹس ترتیب دینے کے لیے ڈیسیژن روم کھولیں ←',
              'افتح غرفة القرار لتنظيم ملاحظاتك ←',
              'Apne notes tartib dene ke liye Decision Room kholein →'
            )}
          </button>
        </div>
      )}

      {/* CLASS C: SCHOLARLY DISAGREEMENT / IKHTILAF BANNER */}
      {safetyResult.safetyClass === 'CLASS_C_SCHOLARLY_DISAGREEMENT' && (
        <div
          style={{
            backgroundColor: '#EFF6FF',
            border: '1px solid #BFDBFE',
            borderRadius: 12,
            padding: 16,
            marginBottom: 20,
            fontSize: 13,
            lineHeight: 1.5,
            color: '#1E40AF',
          }}
        >
          <strong>
            ⚖️{' '}
            {t(
              'Legitimate Scholarly Pluralism:',
              'اختلاف ائمہ فقہ رحمت ہے:',
              'اختلاف الأئمة رحمة وسعة:',
              'Ikhtilaf-e-Aimma-e-Fiqh Rahmat Hai:'
            )}
          </strong>{' '}
          {t(
            "This topic involves established legal divergence across the recognized Sunni schools (Hanafi, Maliki, Shafi'i, and Hanbali). AMAL shows the references it finds, which may be incomplete, without forcing a single ruling.",
            'اس مسئلے میں معتبر سنی فقہی مذاہب (حنفی، شافعی، مالکی، حنبلی) کے مابین دلائل پر مبنی علمی اختلاف موجود ہے۔ امل تمام آراء کو بلا تعصب پیش کرتا ہے۔',
            'تتضمن هذه المسألة خلافاً فقهياً معتبراً بين المذاهب السنية الأربعة (الحنفي والمالكي والشافعي والحنبلي). يعرض تطبيق عمل النصوص التراثية المعتمدة بشفافية دون إلزام برأي واحد.',
            "Is mas'ale mein motabar Sunni fiqhi mazahib (Hanafi, Shafi'i, Maliki, Hanbali) ke mabain dalail par mabni ilmi ikhtilaf maujood hai. AMAL tamam araa ko bila ta'assub pesh karta hai."
          )}
        </div>
      )}
    </>
  );
};
