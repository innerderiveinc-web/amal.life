import React from 'react';
import Head from 'next/head';
import Link from 'next/link';
import { Navigation } from '../components/Navigation';
import { useLanguage } from '../context/LanguageContext';

// AMAL OS is completely free as sadaqah jariyah (decision 2026-12-30).
// This page intentionally has no plans, prices, checkout or payment UI,
// and makes no billing API calls. Voluntary sadaqah details will be
// published here only when they are ready — nothing is collected here yet.
export default function FreeSadaqahPage() {
  const { t } = useLanguage();

  const included = [
    t('Quran, prayer times, Qibla, adhkar and tasbih', 'قرآن، نماز کے اوقات، قبلہ، اذکار اور تسبیح', 'القرآن ومواقيت الصلاة والقبلة والأذكار والتسبيح', 'Quran, Namaz ke auqat, Qibla, adhkar aur tasbih'),
    t('The classical library, with author and source named for each text', 'کلاسیکی کتب خانہ، ہر متن کے مصنف و ماخذ کے ساتھ', 'المكتبة التراثية، مع ذكر المؤلف والمصدر لكل نص', 'Classical library, har matn ke musannif o makhaz ke sath'),
    t('Journeys, family and sisters sections, calculators and evidence search', 'روحانی اسفار، خاندان و خواتین کے حصے، کیلکولیٹر اور حوالہ جات کی تلاش', 'الرحلات وأقسام الأسرة والأخوات والحاسبات والبحث في الأدلة', 'Journeys, family aur khawateen ke hisse, calculators aur hawala-jaat ki talash'),
    t('No advertisements, and your data is not sold', 'کوئی اشتہار نہیں، اور آپ کا ڈیٹا فروخت نہیں کیا جاتا', 'لا إعلانات، ولا يُباع بياناتكم', 'Koi ishtihar nahi, aur aap ka data farokht nahi kiya jata'),
  ];

  return (
    <div style={{ backgroundColor: '#F8FAF9', minHeight: '100vh', paddingBottom: 90, fontFamily: 'system-ui, -apple-system, sans-serif' }}>
      <Head>
        <title>{t('AMAL OS — Completely Free as Sadaqah Jariyah', 'امل او ایس — صدقہ جاریہ کے طور پر بالکل مفت', 'أمل — مجاني بالكامل صدقة جارية', 'AMAL OS — Sadaqah Jariyah ke tor par Bilkul Muft')}</title>
        <meta
          name="description"
          content="AMAL OS and its classical library are completely free as sadaqah jariyah — no paid plans, no paywall. Voluntary sadaqah details will be shared here when ready."
        />
      </Head>

      <Navigation />

      <main style={{ maxWidth: 880, margin: '0 auto', padding: '24px 20px' }}>
        <section style={{ background: 'linear-gradient(135deg, #064E3B 0%, #043929 60%, #022C22 100%)', borderRadius: 20, padding: '36px 30px', color: '#FFFFFF', marginBottom: 24 }}>
          <div style={{ display: 'inline-block', backgroundColor: 'rgba(254, 240, 138, 0.15)', color: '#FEF08A', padding: '4px 12px', borderRadius: 20, fontSize: 12, fontWeight: 700, marginBottom: 12 }}>
            {t('SADAQAH JARIYAH · COMPLETELY FREE', 'صدقہ جاریہ · بالکل مفت', 'صدقة جارية · مجاني بالكامل', 'SADAQAH JARIYAH · BILKUL MUFT')}
          </div>
          <h1 style={{ fontSize: 'clamp(26px, 4vw, 36px)', fontWeight: 900, margin: '0 0 12px', lineHeight: 1.25 }}>
            {t(
              'AMAL OS is completely free — as sadaqah jariyah',
              'امل او ایس بالکل مفت ہے — صدقہ جاریہ کے طور پر',
              'أمل مجاني بالكامل — صدقة جارية',
              'AMAL OS bilkul muft hai — sadaqah jariyah ke tor par'
            )}
          </h1>
          <p style={{ color: '#D1FAE5', maxWidth: 720, margin: 0, lineHeight: 1.7, fontSize: 15.5 }}>
            {t(
              'The whole app and its library are free for everyone. There are no paid plans, no subscription and no paywall — nothing in AMAL OS is locked behind a payment. It is offered as sadaqah jariyah, and readers are requested to remember it in their duas.',
              'پوری ایپ اور اس کا کتب خانہ سب کے لیے مفت ہے۔ کوئی ادا شدہ پلان، سبسکرپشن یا پے وال نہیں — امل او ایس میں کوئی چیز ادائیگی کے پیچھے مقفل نہیں۔ یہ صدقہ جاریہ کے طور پر پیش ہے، اور پڑھنے والوں سے دعاؤں میں یاد رکھنے کی درخواست ہے۔',
              'التطبيق كاملاً ومكتبته مجانيان للجميع. لا خطط مدفوعة ولا اشتراك ولا حاجز دفع — لا شيء في أمل مقفل خلف دفع. إنه مقدَّم صدقةً جارية، ونرجو من القرّاء الدعاء.',
              'Poori app aur is ki library sab ke liye muft hai. Koi paid plan, subscription ya paywall nahi — AMAL OS mein koi cheez payment ke peeche band nahi. Yeh sadaqah jariyah ke tor par pesh hai, aur parhne walon se duaon mein yaad rakhne ki darkhwast hai.'
            )}
          </p>
        </section>

        <section style={{ backgroundColor: '#FFFFFF', borderRadius: 16, padding: 26, border: '1px solid #E5E7EB', marginBottom: 24 }}>
          <h2 style={{ fontSize: 19, fontWeight: 800, color: '#111827', margin: '0 0 14px' }}>
            {t('Everything is included, free', 'سب کچھ شامل ہے، مفت', 'كل شيء مشمول، مجاناً', 'Sab kuch shamil hai, muft')}
          </h2>
          <ul style={{ margin: 0, paddingLeft: 20, color: '#374151', fontSize: 14.5, lineHeight: 1.9 }}>
            {included.map((item) => (
              <li key={item}>{item}</li>
            ))}
          </ul>
          <div style={{ display: 'flex', gap: 10, flexWrap: 'wrap', marginTop: 20 }}>
            <Link href="/library" style={{ textDecoration: 'none', padding: '10px 18px', borderRadius: 10, backgroundColor: '#064E3B', color: '#FFFFFF', fontWeight: 800, fontSize: 14 }}>
              {t('Open the Library ➔', 'کتب خانہ کھولیں ➔', 'افتح المكتبة ➔', 'Library Kholein ➔')}
            </Link>
            <Link href="/prayer" style={{ textDecoration: 'none', padding: '10px 18px', borderRadius: 10, backgroundColor: '#FFFFFF', color: '#065F46', border: '1px solid #065F46', fontWeight: 800, fontSize: 14 }}>
              {t('Prayer Times', 'نماز کے اوقات', 'مواقيت الصلاة', 'Namaz ke Auqat')}
            </Link>
            <Link href="/quran" style={{ textDecoration: 'none', padding: '10px 18px', borderRadius: 10, backgroundColor: '#FFFFFF', color: '#065F46', border: '1px solid #065F46', fontWeight: 800, fontSize: 14 }}>
              {t('Read Quran', 'قرآن پڑھیں', 'اقرأ القرآن', 'Quran Parhein')}
            </Link>
          </div>
        </section>

        <section style={{ backgroundColor: '#FFFBEB', borderRadius: 16, padding: 26, border: '1px solid #FDE68A' }}>
          <h2 style={{ fontSize: 19, fontWeight: 800, color: '#92400E', margin: '0 0 10px' }}>
            {t('Voluntary sadaqah', 'رضاکارانہ صدقہ', 'الصدقة الطوعية', 'Razakarana Sadaqah')}
          </h2>
          <p style={{ color: '#78350F', fontSize: 14.5, lineHeight: 1.7, margin: '0 0 10px' }}>
            {t(
              'AMAL OS is not run to earn money, and using it never requires any payment. If you wish, you may support its upkeep with a voluntary sadaqah — entirely by your own choice, and never a condition for using the app or the library.',
              'امل او ایس کمائی کے لیے نہیں چلایا جاتا، اور اس کے استعمال کے لیے کبھی کوئی ادائیگی لازم نہیں۔ اگر آپ چاہیں تو اس کی دیکھ بھال کے لیے رضاکارانہ صدقہ دے سکتے ہیں — مکمل طور پر آپ کی اپنی مرضی سے، اور ایپ یا کتب خانے کے استعمال کی شرط کبھی نہیں۔',
              'لا يُدار أمل لكسب المال، واستخدامه لا يتطلب أي دفع أبداً. إن رغبتم، يمكنكم دعم صيانته بصدقة طوعية — باختياركم الكامل، وليست شرطاً لاستخدام التطبيق أو المكتبة أبداً.',
              'AMAL OS kamai ke liye nahi chalaya jata, aur is ke istemal ke liye kabhi koi payment lazmi nahi. Agar aap chahein to is ki dekh-bhal ke liye razakarana sadaqah de sakte hain — mukammal tor par aap ki apni marzi se, aur app ya library ke istemal ki shart kabhi nahi.'
            )}
          </p>
          <p style={{ color: '#92400E', fontSize: 14, lineHeight: 1.7, margin: 0, fontWeight: 600 }}>
            {t(
              'Sadaqah details will be shared here soon, in shaa Allah. Until then, no payment is being collected on this page — please do not send money to any account claiming to collect for AMAL OS.',
              'صدقے کی تفصیلات جلد یہیں درج کی جائیں گی، ان شاء اللہ۔ تب تک اس صفحے پر کوئی ادائیگی وصول نہیں کی جا رہی — براہ کرم امل او ایس کے نام پر مانگنے والے کسی اکاؤنٹ کو رقم نہ بھیجیں۔',
              'ستُشارك تفاصيل الصدقة هنا قريباً إن شاء الله. وحتى ذلك الحين لا يُجمع أي دفع في هذه الصفحة — يرجى عدم إرسال مال إلى أي حساب يدّعي الجمع لأمل.',
              'Sadaqah ki tafseelat jald yahin darj ki jayengi, in shaa Allah. Tab tak is page par koi payment wasool nahi ki ja rahi — barah-e-karam AMAL OS ke naam par mangne wale kisi account ko raqam na bhejein.'
            )}
          </p>
        </section>
      </main>
    </div>
  );
}
