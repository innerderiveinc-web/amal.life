import React from 'react';
import Link from 'next/link';
import { useLanguage } from '../../context/LanguageContext';

export const AboutStewardshipSection: React.FC = () => {
  const { t } = useLanguage();

  return (
    <>
      {/* Engineering & Stewardship by Qsura India Pvt Ltd */}
      <section
        style={{
          backgroundColor: '#FFFFFF',
          borderRadius: 16,
          padding: '36px 32px',
          border: '1px solid #E5E7EB',
          marginBottom: 48,
          boxShadow: '0 1px 3px rgba(0,0,0,0.04)',
        }}
      >
        <div style={{ display: 'flex', alignItems: 'center', gap: 12, marginBottom: 16 }}>
          <span style={{ fontSize: 28 }}>🏛️</span>
          <div>
            <h2 style={{ fontSize: 20, fontWeight: 800, color: '#1B4332', margin: 0 }}>
              {t(
                'Engineering & Stewardship by Qsura India Pvt Ltd',
                'قصورہ انڈیا پرائیویٹ لمیٹڈ کی سرپرستی اور انجینئرنگ',
                'التطوير الهندسي والأمانة المؤسسية لشركة قصورة',
                'Qsura India Pvt Ltd ki Sarparasti aur Engineering'
              )}
            </h2>
            <span style={{ fontSize: 12, color: '#059669', fontWeight: 700 }}>
              {t('Public Benefit Islamic Technology', 'عوامی فلاح و شرعی امانت', 'تقنية إسلامية للنفع العام والأمانة الشرعية', 'Awami Falah wa Shar\'i Amanat')}
            </span>
          </div>
        </div>
        <p style={{ fontSize: 14, color: '#374151', lineHeight: 1.7, margin: '0 0 14px' }}>
          {t(
            'AMAL OS is the intellectual property of Qsura India Pvt Ltd, founded and architected by Dr. Irfan Ashraf. It is built for Muslims who want daily worship, classical references and family routines in one calm place, following Ahl al-Sunnah wal-Jama\'ah.',
            'عمل او ایس قصورہ انڈیا پرائیویٹ لمیٹڈ کی فکری ملکیت ہے جس کے بانی اور چیف آرکیٹیکٹ ڈاکٹر عرفان اشرف ہیں۔ امتِ مسلمہ کے لیے ایک خود مختار اور نجی اسلامی پلیٹ فارم کے طور پر تیار کردہ یہ سسٹم جدید ترین ٹیکنالوجی اور اہل سنت و جماعت کے مسلکِ اعتدال کا سنگم ہے۔',
            'نظام أمل هو ملكية فكرية لشركة قصورة إنديا الخاصة المحدودة، أسسه وصممه الدكتور عرفان أشرف كمنظومة إسلامية سيادية تجمع بين دقة التكنولوجيا المعاصرة وأصالة منهج أهل السنة والجماعة.',
            'AMAL OS Qsura India Pvt Ltd ki intellectual property hai, jise Dr. Irfan Ashraf ne architect kiya hai — modern technology aur Ahl al-Sunnah orthodoxy ka behtareen imtizaj.'
          )}
        </p>
        <div style={{ backgroundColor: '#F8FAFC', borderRadius: 12, padding: '16px 20px', border: '1px solid #E2E8F0', marginBottom: 16 }}>
          <div style={{ fontSize: 13, fontWeight: 700, color: '#0F172A', marginBottom: 4 }}>
            {t('Founder & Chief Architect: ', 'بانی و چیف آرکیٹیکٹ: ', 'المؤسس والمهندس الرئيسي: ', 'Bani wa Chief Architect: ')}
            <span style={{ color: '#065F46' }}>{t('Dr. Irfan Ashraf', 'ڈاکٹر عرفان اشرف', 'د. عرفان أشرف', 'Dr. Irfan Ashraf')}</span>
          </div>
          <div style={{ fontSize: 12, color: '#64748B', lineHeight: 1.6 }}>
            {t(
              'Steward Entity: Qsura India Pvt Ltd · Guiding the mission of delivering an ad-free, private, mathematically exact Islamic computing system free from sectarian deviation and commercial exploitation.',
              'نگران ادارہ: قصورہ انڈیا پرائیویٹ لمیٹڈ · اشتہارات سے پاک، پرائیویٹ، اور قطعی ریاضیاتی اسلامی کمپیوٹنگ سسٹم جو ہر قسم کے تجارتی استحصال سے پاک ہو۔',
              'الجهة الراعية: شركة قصورة إنديا · تحقيق رؤية منصة إسلامية خالية من الإعلانات والتتبع التجاري ومبنية على الحسابات الفلكية القطعية.',
              'Nigran Idara: Qsura India Pvt Ltd · Ad-free, private, mathematically exact computing system jo har tarah ke commercial ads se pak ho.'
            )}
          </div>
        </div>
        <p style={{ fontSize: 14, color: '#4B5563', lineHeight: 1.7, margin: 0 }}>
          {t(
            'Qsura India Pvt Ltd aims to keep AMAL OS ad-free and free of data selling, grounded in the consensus of Sawad al-A\'zam. Core features are free to use; optional paid plans may be offered for extra services such as workspaces, and any change to pricing will be shown on the pricing page before you pay anything.',
            'قصورہ انڈیا پرائیویٹ لمیٹڈ عہد کرتا ہے کہ امل او ایس ہمیشہ کمرشل اشتہارات اور ٹریکنگ سے پاک رہے گا، سوادِ اعظم کے متفقہ اصولوں پر قائم رہے گا، اور اس کے حسابی انجن بارگاہِ الٰہی میں خدمت کے لیے وقف رہیں گے۔',
            'تلتزم شركة قصورة بأن يظل نظام أمل خالياً تماماً من الإعلانات والتتبع التجاري، مؤصلاً على منهج السواد الأعظم، ومحفوظاً من التشويه الآلي، وقفاً في خدمة عبادة الله تعالى.',
            'Qsura India Pvt Ltd ki koshish hai ke AMAL OS ad-free rahe aur data na becha jaye. Bunyadi sahulatein free hain; kuch extra services ke liye optional paid plans ho sakte hain, aur qeemat mein koi tabdeeli pricing page par pehle dikhai jayegi.'
          )}
        </p>
      </section>

      {/* Contact & Scholarly Review Banner */}
      <section
        style={{
          backgroundColor: '#E8F5E9',
          borderRadius: 14,
          padding: '36px 28px',
          border: '1px solid #A7F3D0',
          textAlign: 'center',
          maxWidth: 860,
          margin: '0 auto',
        }}
      >
        <span style={{ fontSize: 36 }}>📬</span>
        <h3
          style={{
            fontSize: 20,
            fontWeight: 800,
            color: '#1B4332',
            marginTop: 10,
            marginBottom: 8,
          }}
        >
          {t(
            'Scholarly Feedback & Community Contact',
            'علمی نظرثانی اور ادارہ جاتی رابطہ',
            'المراجعات العلمية والتواصل المؤسسي',
            'Ilmi Nazar-sani aur Idara-jati Rabta'
          )}
        </h3>
        <p
          style={{
            fontSize: 14,
            color: '#166534',
            maxWidth: 640,
            margin: '0 auto 20px',
            lineHeight: 1.6,
          }}
        >
          {t(
            'Are you an Islamic scholar (Alim / Mufti), researcher, or seeker with feedback, corpus corrections, or institutional inquiries? We welcome scholarly review with deep gratitude.',
            'کیا آپ ایک مستند عالمِ دین، مفتی، محقق یا علمی طالب علم ہیں جو کتب و حوالہ جات کی تصحیح یا تجاویز دینا چاہتے ہیں؟ ہم آپ کے علمی فیڈ بیک کا تہہ دل سے خیر مقدم کرتے ہیں۔',
            'هل أنت باحث شرعي أو مفتٍ أو طالب علم ترغب في تقديم مراجعات أو تصويبات تراثية؟ نرحب بمراجعاتكم العلمية ببالغ الامتنان والتقدير.',
            'Kya aap ek aalim, mufti ya researcher hain jo references ya corpus mein koi suggestion dena chahte hain? Hum scholarly review ka tahe-dil se khair-maqdam karte hain.'
          )}
        </p>
        <div style={{ display: 'flex', justifyContent: 'center', gap: 14, flexWrap: 'wrap' }}>
          <a
            href="mailto:scholars@amal.life"
            style={{
              backgroundColor: '#1B4332',
              color: '#FFFFFF',
              padding: '10px 20px',
              borderRadius: 8,
              fontWeight: 700,
              fontSize: 13,
              textDecoration: 'none',
            }}
          >
            {t('Contact Scholarly Desk (scholars@amal.life)', 'علمی ڈیسک سے رابطہ (scholars@amal.life)', 'مراسلة المكتب العلمي (scholars@amal.life)', 'Ilmi Desk se Rabta (scholars@amal.life)')}
          </a>
          <Link
            href="/privacy"
            style={{
              backgroundColor: '#FFFFFF',
              color: '#1B4332',
              padding: '10px 20px',
              borderRadius: 8,
              fontWeight: 700,
              fontSize: 13,
              textDecoration: 'none',
              border: '1px solid #A7F3D0',
            }}
          >
            {t('Read Privacy Pledge 🔒', 'رازداری اور امانت کا عہدنامہ 🔒', 'ميثاق الخصوصية والأمانة 🔒', 'Razdaari aur Amanat ka Ahadnama 🔒')}
          </Link>
        </div>
      </section>
    </>
  );
};
