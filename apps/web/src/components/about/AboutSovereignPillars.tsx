import React from 'react';
import Link from 'next/link';
import { useLanguage } from '../../context/LanguageContext';
import { LIBRARY_ENTRY_COUNT, LIBRARY_BADGE_BREAKDOWN_LABEL, SAHABIYYAT_COUNT_LABEL_EN, SAHABIYYAT_COUNT_LABEL_URDU, SAHABIYYAT_COUNT_LABEL_ARABIC } from '../../lib/content-counts';

export const AboutSovereignPillars: React.FC = () => {
  const { t } = useLanguage();

  return (
    <>
      {/* Five Core Pillars */}
      <section style={{ marginBottom: 56 }}>
        <div style={{ textAlign: 'center', marginBottom: 36 }}>
          <h2 style={{ fontSize: 26, fontWeight: 800, color: '#1B4332' }}>
            {t(
              'The Core Principles of AMAL OS',
              'امل او ایس کے بنیادی اصول',
              'المبادئ الأساسية لنظام عمل',
              'AMAL OS ke Paanch Buniyadi Usool'
            )}
          </h2>
          <p style={{ fontSize: 14, color: '#6B7280', marginTop: 6 }}>
            {t(
              'The principles behind every line of code we write',
              'ہمارے ۵ بنیادی اصول — جن پر اس پورے سسٹم کی بنیاد رکھی گئی ہے',
              'المبادئ الحاكمة لكل سطر برمجي نكتبه',
              'Hamare 5 Buniyadi Usool — jin par is poore system ki bunyad rakhi gayi hai'
            )}
          </p>
        </div>

        <div
          style={{
            display: 'grid',
            gridTemplateColumns: 'repeat(auto-fit, minmax(300px, 1fr))',
            gap: 20,
          }}
        >
          {[
            {
              icon: '🌿',
              title: t('Sakinah Calm (No Points, No Leaderboards)', 'سکینہ و وقار (بغیر اسکور اور مقابلے کے)', 'السكينة والهدوء (دون نقاط أو منافسات)', 'Sakinah wa Waqar (Baghair Score aur Muqable ke)'),
              desc: t(
                'There are no Taqwa Points and no public leaderboards. A simple day counter (streak) is shown only as a private reminder of consistency — it is not a score, it is never ranked against other people, and missing a day carries no penalty or guilt message. Faith is for Allah (Ikhlas); AMAL OS aims at peaceful, steady habits rooted in Prophetic ease.',
                'کوئی اسکور یا عوامی مقابلہ نہیں ہے۔ دنوں کی سادہ گنتی (streak) صرف آپ کی اپنی یاددہانی کے لیے ہے — یہ کوئی نمبر نہیں، دوسروں سے موازنہ نہیں ہوتا، اور دن چھوٹ جانے پر کوئی سزا یا شرمندگی کا پیغام نہیں آتا۔ عبادت صرف اللہ کی رضا (اخلاص) کے لیے ہے۔',
                'لا نقاط ولا منافسات علنية. عدّاد الأيام البسيط تذكير خاص بالاستمرارية فقط، وليس درجة ولا يقارن بالآخرين، ولا عقوبة عند فوات يوم. العبادة لله وحده بإخلاص.',
                'Koi taqwa points ya public muqabla nahi hai. Dinon ki saada ginti (streak) sirf apni yaad-dihani ke liye hai — score nahi, doosron se muwazna nahi, aur din chhoot jane par koi guilt message nahi. Ibadat sirf Allah ke liye (Ikhlas) hai.'
              ),
            },
            {
              icon: '🛡️',
              title: t('No Ads, No Data Selling & Private Notes', 'اشتہارات اور ڈیٹا فروخت کے بغیر، نجی نوٹس', 'دون إعلانات أو بيع بيانات، وملاحظات خاصة', 'Ishtiharat aur Data Farokht ke Baghair, Niji Notes'),
              desc: t(
                'No commercial ads and no selling of your data to brokers. Most personal data (reflections, goals, settings) is stored in your browser on this device. A few features contact a server — for example live gold/silver rates for Zakat, downloading a Surah, and account/billing if you sign in. The Privacy Policy lists each case plainly.',
                'کوئی تجارتی اشتہارات نہیں، نہ لوکیشن بروکرز کو بیچی جاتی ہے، اور نہ کوئی بیہیویرل ٹریکر موجود ہے۔ آپ کا شام کا نجی محاسبہ اور توبہ مکمل طور پر آپ کے اپنے فون میں محفوظ رہتی ہے۔',
                'خالٍ تماماً من الإعلانات ومن بيع البيانات لأي جهة. محاسبتك المسائية وتأملاتك الخاصة تظل محفوظة ومحمية على جهازك المحلي.',
                'Commercial ads nahi, data becha nahi jata. Zyada tar zaati data (muhasabah, goals, settings) isi device ke browser mein rehta hai. Kuch features server se rabta karte hain — maslan Zakat ke live rate, Surah download, aur sign-in par account/billing. Tafseel Privacy Policy mein hai.'
              ),
            },
            {
              icon: '⚖️',
              title: t('Fatwa Firewall & Scholar Oversight', 'اہلِ علم کی نگرانی اور فتویٰ فائر وال', 'ضوابط الإفتاء وإشراف العلماء', 'Ahl-e-Ilm ki Nigrani aur Fatwa Firewall'),
              desc: t(
                'Issuing legal verdicts (Fatwas) belongs exclusively to living, qualified Islamic jurists (Muftis). AMAL OS strictly prohibits machine-generated rulings; all fiqh discussions cite canonical classical texts, and complex inquiries are routed directly to living scholars.',
                'شریعت کے حتمی فیصلے اور فتاویٰ صرف زندہ و مستند مفتیانِ کرام کا منصب ہیں۔ امل میں کسی خود ساختہ رائے کی قطعی ممانعت ہے؛ تمام فقہی مباحث صرف مستند کلاسیکی کتب سے پیش کیے جاتے ہیں اور پیچیدہ سوالات باقاعدہ اہل علم کے سپرد کیے جاتے ہیں۔',
                'إصدار الفتاوى الشرعية حق حصري للفقهاء والمفتين المؤهلين. يمنع نظام عمل الأحكام المستحدثة آلياً، ويعتمد على النصوص التراثية الموثقة.',
                'Fatwa dena sirf ahl-e-ilm aur muftiyan-e-kiram ka mansab hai. AMAL OS machine rulings se pak hai aur sirf classical maraje pesh karta hai.'
              ),
            },
            {
              icon: '🕌',
              title: t('Ahl al-Sunnah & Four-Madhhab Parity', 'اہل سنت و جماعت اور چاروں فقہی مذاہب کا احترام', 'أهل السنة والجماعة والمذاهب الأربعة', 'Ahl-e-Sunnat wa Jamaat aur Charon Fiqhi Mazahib ka Ehtiram'),
              desc: t(
                "Universal fidelity to the Sawad al-A'zam. We honor Imam Abu Hanifa, Imam Malik, Imam al-Shafi'i, and Imam Ahmad ibn Hanbal equally, providing full Madhhab toggles for Asr times, Zakat, and comparative Fiqh.",
                'سوادِ اعظم کے مسلکِ حق پر کامل استقامت۔ امام اعظم ابو حنیفہ، امام مالک، امام شافعی، اور امام احمد بن حنبل رحمہم اللہ کا یکساں احترام، اور عصر کے اوقات اور زکوٰۃ کے لیے مذاہب کے انتخاب کی مکمل سہولت۔',
                'الالتزام بالسواد الأعظم وأئمة الفقه الأربعة (أبو حنيفة، مالك، الشافعي، أحمد بن حنبل) مع إتاحة خيارات المذاهب في مواقيت الصلاة والزكاة.',
                'Sawad-e-A\'zam ke manhaj par Charon Madhahib (Hanafi, Maliki, Shafi\'i, Hanbali) ka yaksaan ehtiram aur options.'
              ),
            },
            {
              icon: '🧭',
              title: t('On-Device Deterministic Math', 'ڈیوائس پر ریاضیاتی و فلکیاتی حساب', 'حسابات فلكية قطعية على الجهاز', 'Device par Riyaziati wa Falkiyati Hisab'),
              desc: t(
                'Prayer times, Hijri dates and Qibla direction are calculated on your device, so those keep working without internet. Features that need fresh data — live gold/silver rates, downloading a Surah you have not opened before, sign-in and billing — do need a connection.',
                'نماز کے اوقات، ہجری تاریخ، اور قبلہ کی سمت کا قطعی حساب مکمل طور پر آپ کی ڈیوائس پر ہوتا ہے۔ یہ ایپ انٹرنیٹ کے بغیر سو فیصد آف لائن کام کرتی ہے۔',
                'مواقيت الصلاة، التقويم الهجري، واتجاه القبلة تُحسب فلكياً على الجهاز مباشرة دون الحاجة لإنترنت أو خوادم خارجية.',
                'Namaz ke auqat, Hijri tareekh aur Qibla rukh device par calculate hote hain, is liye internet ke baghair bhi chalte hain. Live rate, nayi Surah download, sign-in aur billing ke liye internet chahiye.'
              ),
            },
            {
              icon: '📚',
              title: t(`Classical Library (${LIBRARY_ENTRY_COUNT} entries: ${LIBRARY_BADGE_BREAKDOWN_LABEL})`, `کلاسیکی لائبریری (${LIBRARY_ENTRY_COUNT} اندراجات: ${LIBRARY_BADGE_BREAKDOWN_LABEL})`, `المكتبة التراثية (${LIBRARY_ENTRY_COUNT} إدراجاً: ${LIBRARY_BADGE_BREAKDOWN_LABEL})`, `Classical Kutub Khana (${LIBRARY_ENTRY_COUNT} catalogue entries: ${LIBRARY_BADGE_BREAKDOWN_LABEL})`),
              desc: t(
                `Library entries name their author and source (for example Al-Hidayah, Al-Umm, Al-Risalah, Al-Mughni, Bahar-e-Shariat, Riyadh al-Salihin) so you can check a reference yourself: ${LIBRARY_BADGE_BREAKDOWN_LABEL}. External links are not AMAL-verified editions. Profiles: ${SAHABIYYAT_COUNT_LABEL_EN}.`,
                `ہر اندراج میں مصنف و ماخذ درج ہے (الہدایہ، الام، الرسالہ، المغنی، بہارِ شریعت، ریاض الصالحین) تاکہ حوالہ خود دیکھا جا سکے: ${LIBRARY_BADGE_BREAKDOWN_LABEL}۔ بیرونی لنک AMAL سے تصدیق شدہ نسخے نہیں۔ نقوش: ${SAHABIYYAT_COUNT_LABEL_URDU}۔`,
                `يذكر كل إدراج مؤلفه ومصدره (الهداية، الأم، الرسالة، المغني، بهار شريعت، رياض الصالحين) لمراجعة المرجع بنفسك: ${LIBRARY_BADGE_BREAKDOWN_LABEL}. الروابط الخارجية ليست طبعات موثقة من التطبيق. السير: ${SAHABIYYAT_COUNT_LABEL_ARABIC}.`,
                `Har entry mein musannif o makhaz darj hai (Al-Hidayah, Bahar-e-Shariat, Riyadh al-Salihin) taake hawala khud dekha ja sake: ${LIBRARY_BADGE_BREAKDOWN_LABEL}. External links AMAL-verified editions nahi hain. Profiles: ${SAHABIYYAT_COUNT_LABEL_EN}.`
              ),
            },
          ].map((pillar, idx) => (
            <div
              key={idx}
              style={{
                backgroundColor: '#FFFFFF',
                borderRadius: 12,
                padding: 24,
                border: '1px solid #E5E7EB',
                boxShadow: '0 2px 4px rgba(0,0,0,0.03)',
              }}
            >
              <div style={{ fontSize: 32, marginBottom: 12 }}>{pillar.icon}</div>
              <h3 style={{ fontSize: 16, fontWeight: 800, color: '#1B4332', marginBottom: 8 }}>
                {pillar.title}
              </h3>
              <p style={{ fontSize: 13, color: '#4B5563', lineHeight: 1.6, margin: 0 }}>
                {pillar.desc}
              </p>
            </div>
          ))}
        </div>
      </section>

      {/* 4 CANONICAL PILLARS: HOW DIGITAL TECHNOLOGY SERVES CLASSICAL SCHOLARSHIP */}
      <section style={{ marginBottom: 56 }}>
        <div
          style={{
            backgroundColor: '#0F291E',
            borderRadius: 16,
            padding: '36px 32px',
            color: '#FFFFFF',
            border: '2px solid #D4AF37',
            boxShadow: '0 8px 24px rgba(15, 41, 30, 0.15)',
          }}
        >
          <div style={{ textAlign: 'center', maxWidth: 760, margin: '0 auto 36px' }}>
            <div
              style={{
                display: 'inline-flex',
                alignItems: 'center',
                gap: 8,
                backgroundColor: 'rgba(212, 175, 55, 0.15)',
                border: '1px solid rgba(212, 175, 55, 0.4)',
                padding: '5px 14px',
                borderRadius: 20,
                fontSize: 11,
                fontWeight: 800,
                color: '#FDE68A',
                marginBottom: 14,
                letterSpacing: 0.8,
              }}
            >
              <span>🛡️</span> {t('ZERO FATWA FABRICATIONS · STRICT SCHOLARLY BOUNDARIES', 'خود ساختہ فتویٰ بالکل نہیں · سخت علمی حدود', 'لا فتاوى مختلقة · حدود علمية صارمة', 'Khud-sakhta Fatwa Bilkul Nahi · Sakht Ilmi Hudood')}
            </div>
            <h2
              style={{
                fontSize: 'clamp(22px, 3vw, 28px)',
                fontWeight: 800,
                margin: '0 0 10px',
                color: '#FFFFFF',
              }}
            >
              {t(
                'How Digital Research Serves Classical Scholarship',
                '۴ بنیادی ستون: ڈیجیٹل ریسرچ کس طرح کلاسیکی علوم کی خدمت کرتی ہے',
                'الأركان الأربعة: كيف يخدم البحث الرقمي العلوم الشرعية',
                '4 Buniyadi Sutoon: Digital Research Classical Uloom ki Khidmat'
              )}
            </h2>
            <p style={{ fontSize: 15, color: '#A7F3D0', margin: 0, fontWeight: 700 }}>
              {t(
                'Digital Research Serving Classical Scholarship (Clerical Assistant, Never a Mufti)',
                'روایتی علومِ دینیہ کی خدمت میں ڈیجیٹل انڈیکس (صرف کاتب و خادم، کبھی مفتی نہیں)',
                'البحث الرقمي في خدمة التراث الإسلامي (كاتب وخادم، وليس مفتياً)',
                'Digital Research Classical Uloom ki Khidmat mein (Sirf Kaatib, Mufti Nahi)'
              )}
            </p>
            <p style={{ fontSize: 13, color: '#D1D5DB', marginTop: 12, lineHeight: 1.6 }}>
              {t(
                'Islam requires rigorous fidelity to truth. In AMAL OS, digital technology is never a Mufti, Lawgiver, or Preacher. It is strictly a specialized digital clerk (Kaatib) and indexer that upholds canonical Ahl al-Sunnah literature without altering a single letter of sacred text.',
                'اسلام سچائی اور امانت داری پر سخت اصرار کرتا ہے۔ امل او ایس میں جدید ٹیکنالوجی کبھی مفتی، شارع یا خطیب نہیں بنتی؛ بلکہ یہ صرف ایک تخصیصی کاتب اور اشاریہ ہے جو کتبِ اہل سنت کی نصوص میں بغیر کسی رد و بدل کے ان کی خدمت انجام دیتا ہے۔',
                'يتطلب الإسلام تحري الصدق والأمانة. في نظام عمل، التكنولوجيا ليست مفتياً ولا مشرعاً، بل هي مجرد كاتب مفهرس ومساعد تقني يخدم نصوص أهل السنة دون تبديل.',
                'Islam amanatdari par zor deta hai. AMAL OS mein technology mufti ya shar\'i judge nahi, balki ek digital kaatib hai jo sacred texts ko bina badle organize karta hai.'
              )}
            </p>
          </div>

          {/* The 4 Cards Grid */}
          <div
            style={{
              display: 'grid',
              gridTemplateColumns: 'repeat(auto-fit, minmax(280px, 1fr))',
              gap: 20,
              marginBottom: 30,
            }}
          >
            {/* Card 1 */}
            <div
              style={{
                backgroundColor: 'rgba(255, 255, 255, 0.05)',
                borderRadius: 12,
                border: '1px solid rgba(255, 255, 255, 0.12)',
                padding: 22,
                display: 'flex',
                flexDirection: 'column',
                justifyContent: 'space-between',
              }}
            >
              <div>
                <div style={{ display: 'flex', alignItems: 'center', gap: 10, marginBottom: 12 }}>
                  <div
                    style={{
                      width: 40,
                      height: 40,
                      borderRadius: 10,
                      backgroundColor: 'rgba(52, 211, 153, 0.15)',
                      display: 'flex',
                      alignItems: 'center',
                      justifyContent: 'center',
                      fontSize: 20,
                      border: '1px solid rgba(52, 211, 153, 0.3)',
                    }}
                  >
                    💬
                  </div>
                  <div>
                    <span
                      style={{
                        fontSize: 10,
                        fontWeight: 800,
                        color: '#34D399',
                        letterSpacing: 0.5,
                        textTransform: 'uppercase',
                      }}
                    >
                      {t(
                        'Pillar 1 · Search & Guidance',
                        'بنیاد ۱ · تلاش و رہنمائی',
                        'الركن ١ · البحث والاهتداء',
                        'Bunyaad 1 · Talash wa Rahnumai'
                      )}
                    </span>
                    <h3 style={{ fontSize: 16, fontWeight: 800, color: '#FFFFFF', margin: 0 }}>
                      {t('Semantic Evidence Retrieval', 'معنوی بنیاد پر دلائل کی تلاش', 'استرجاع الأدلة بالمعنى', 'Ma\'nawi Bunyad par Dalail ki Talash')}
                    </h3>
                  </div>
                </div>
                <div style={{ fontSize: 12, fontWeight: 700, color: '#86EFAC', marginBottom: 8 }}>
                  {t(
                    '("Ask AMAL" — Emotional & Practical Retrieval)',
                    '("Ask AMAL" — احساس و ضرورت کی بنیاد پر قرآنی نصوص کی تلاش)',
                    '("اسأل عمل" — استرجاع النصوص بحسب الحاجة الروحية والواقعية)',
                    '("Ask AMAL" — Ehsas wa Zaroorat ki Bunyad par Qurani Nusoos ki Talash)'
                  )}
                </div>
                <p style={{ fontSize: 13, color: '#E5E7EB', lineHeight: 1.6, margin: 0 }}>
                  {t('When a user writes: “I feel overwhelmed by workplace pressure and cannot focus during prayer,” the semantic search engine identifies the exact Ayahs on Sakinah (peace) and Sabr (patience) from the classical catalogue with its named sources — always check the original book for research and fatwa.', 'جب کوئی صارف لکھتا ہے: ”میں دفتر کے دباؤ سے پریشان ہوں اور نماز میں توجہ نہیں دے پاتا“ تو معنوی تلاش کا نظام سکینہ اور صبر پر متعلقہ آیات کلاسیکی کیٹلاگ سے ماخذ کے ذکر کے ساتھ تلاش کرتا ہے — تحقیق و فتویٰ کے لیے اصل کتاب دیکھیں۔', 'عندما يكتب المستخدم: «أشعر بضغط العمل ولا أستطيع التركيز في الصلاة»، يحدد محرك البحث الدلالي الآيات المتعلقة بالسكينة والصبر من الفهرس التراثي مع ذكر المصدر — راجع الأصل للبحث والفتوى.', 'Jab koi user likhta hai: “Main daftar ke dabao se pareshan hun aur namaz mein tawajjoh nahi de pata” to ma\'nawi talash ka nizam Sakinah aur Sabr par mutalliqah Ayatein classical catalogue se makhaz ke zikr ke sath talash karta hai — tehqeeq o fatwa ke liye asal kitab dekhein.')}
                </p>
              </div>
              <div
                style={{
                  marginTop: 16,
                  paddingTop: 12,
                  borderTop: '1px solid rgba(255, 255, 255, 0.08)',
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'space-between',
                  fontSize: 11,
                  color: '#CBD5E1',
                  fontWeight: 500,
                }}
              >
                <span>{t("Shar'i Boundary: sources named, originals to be checked", 'شرعی حد: ماخذ درج، اصل کتاب سے تصدیق', 'الحد الشرعي: المصدر مذكور، راجع الأصل', "Shar'i Hadd: makhaz darj, asal kitab se tasdeeq")}</span>
                <Link href="/ask" style={{ color: '#6EE7B7', textDecoration: 'none', fontWeight: 700 }}>
                  {t('Try Ask AMAL ➔', 'Ask AMAL آزمائیں ←', 'جرّب اسأل عمل ←', 'Ask AMAL Aazmayein ➔')}
                </Link>
              </div>
            </div>

            {/* Card 2 */}
            <div
              style={{
                backgroundColor: 'rgba(255, 255, 255, 0.05)',
                borderRadius: 12,
                border: '1px solid rgba(255, 255, 255, 0.12)',
                padding: 22,
                display: 'flex',
                flexDirection: 'column',
                justifyContent: 'space-between',
              }}
            >
              <div>
                <div style={{ display: 'flex', alignItems: 'center', gap: 10, marginBottom: 12 }}>
                  <div
                    style={{
                      width: 40,
                      height: 40,
                      borderRadius: 10,
                      backgroundColor: 'rgba(52, 211, 153, 0.15)',
                      display: 'flex',
                      alignItems: 'center',
                      justifyContent: 'center',
                      fontSize: 20,
                      border: '1px solid rgba(52, 211, 153, 0.3)',
                    }}
                  >
                    🎯
                  </div>
                  <div>
                    <span
                      style={{
                        fontSize: 10,
                        fontWeight: 800,
                        color: '#34D399',
                        letterSpacing: 0.5,
                        textTransform: 'uppercase',
                      }}
                    >
                      {t(
                        'Pillar 2 · Niyyah Engine',
                        'بنیاد ۲ · نیت انجن',
                        'الركن ٢ · محرك النية والعمل',
                        'Bunyaad 2 · Niyyah Engine'
                      )}
                    </span>
                    <h3 style={{ fontSize: 16, fontWeight: 800, color: '#FFFFFF', margin: 0 }}>
                      {t('Intention-to-Action Translation', 'نیت کو عمل میں بدلنا', 'تحويل النية إلى عمل', 'Niyyah ko Amal mein Badalna')}
                    </h3>
                  </div>
                </div>
                <div style={{ fontSize: 12, fontWeight: 700, color: '#86EFAC', marginBottom: 8 }}>
                  {t(
                    '(Transforming broad goals into structured Sunnah habits)',
                    '(عام نیتوں کو باقاعدہ مسنون اعمال میں تبدیل کرنا)',
                    '(تحويل المقاصد العامة إلى عادات مسنونة محكمة)',
                    '(Aam Niyyaton ko Baqaida Masnoon Amaal mein Tabdeel Karna)'
                  )}
                </div>
                <p style={{ fontSize: 13, color: '#E5E7EB', lineHeight: 1.6, margin: 0 }}>
                  {t('Digital routines break down sweeping aspirations (such as “I want to establish Tahajjud”) into progressive, micro-habit roadmaps rooted in the Sunnah (e.g., praying 2 Rakahs Witr before sleep, sleeping on right side with Taharah, setting a gentle alarm).', 'ڈیجیٹل معمولات بڑی خواہشات (مثلاً ”میں تہجد قائم کرنا چاہتا ہوں“) کو سنت پر مبنی چھوٹی عادتوں کے تدریجی منصوبے میں بدل دیتے ہیں (مثلاً سونے سے پہلے ۲ رکعت وتر، طہارت کے ساتھ دائیں کروٹ سونا، نرم الارم لگانا)۔', 'تحوّل الروتينات الرقمية الطموحات الكبيرة (مثل «أريد قيام التهجد») إلى خطط تدريجية لعادات صغيرة مستندة إلى السنة (مثل ركعتي الوتر قبل النوم، والنوم على الجانب الأيمن بطهارة، وضبط منبه لطيف).', 'Digital mamoolat bari khwahishat (maslan “Main Tahajjud qaim karna chahta hun”) ko Sunnat par mabni chhoti aadaton ke tadreeji mansoobe mein badal dete hain (maslan sone se pehle 2 Raka\'at Witr, taharat ke saath daayein karwat sona, narm alarm lagana).')}
                </p>
              </div>
              <div
                style={{
                  marginTop: 16,
                  paddingTop: 12,
                  borderTop: '1px solid rgba(255, 255, 255, 0.08)',
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'space-between',
                  fontSize: 11,
                  color: '#CBD5E1',
                  fontWeight: 500,
                }}
              >
                <span>{t("Shar'i Boundary: Sunnah Habits Only", 'شرعی حد: صرف مسنون عادات', 'الحد الشرعي: عادات مسنونة فقط', "Shar'i Hadd: Sirf Masnoon Aadatein")}</span>
                <Link href="/journeys" style={{ color: '#6EE7B7', textDecoration: 'none', fontWeight: 700 }}>
                  {t('View Journeys ➔', 'سفرِ عمل دیکھیں ←', 'عرض الرحلات ←', 'Safar-e-Amal Dekhein ➔')}
                </Link>
              </div>
            </div>

            {/* Card 3 */}
            <div
              style={{
                backgroundColor: 'rgba(255, 255, 255, 0.05)',
                borderRadius: 12,
                border: '1px solid rgba(255, 255, 255, 0.12)',
                padding: 22,
                display: 'flex',
                flexDirection: 'column',
                justifyContent: 'space-between',
              }}
            >
              <div>
                <div style={{ display: 'flex', alignItems: 'center', gap: 10, marginBottom: 12 }}>
                  <div
                    style={{
                      width: 40,
                      height: 40,
                      borderRadius: 10,
                      backgroundColor: 'rgba(52, 211, 153, 0.15)',
                      display: 'flex',
                      alignItems: 'center',
                      justifyContent: 'center',
                      fontSize: 20,
                      border: '1px solid rgba(52, 211, 153, 0.3)',
                    }}
                  >
                    🔗
                  </div>
                  <div>
                    <span
                      style={{
                        fontSize: 10,
                        fontWeight: 800,
                        color: '#34D399',
                        letterSpacing: 0.5,
                        textTransform: 'uppercase',
                      }}
                    >
                      {t(
                        'Pillar 3 · Classical Heritage',
                        'بنیاد ۳ · تراث و علمی اسناد',
                        'الركن ٣ · الإسناد والتراث الأصيل',
                        'Bunyaad 3 · Turas wa Ilmi Asnad'
                      )}
                    </span>
                    <h3 style={{ fontSize: 16, fontWeight: 800, color: '#FFFFFF', margin: 0 }}>
                      {t('Automatic Cross-Referencing', 'خودکار باہمی حوالہ جات', 'الإحالة المرجعية التلقائية', 'Khudkar Bahami Hawala-jaat')}
                    </h3>
                  </div>
                </div>
                <div style={{ fontSize: 12, fontWeight: 700, color: '#86EFAC', marginBottom: 8 }}>
                  {t(
                    '(Linking Quran with Kanz-ul-Iman, Khaza\'in & Bahar-e-Shariat)',
                    '(قرآن کریم کو کنز الایمان، خزائن العرفان اور بہارِ شریعت سے جوڑنا)',
                    '(ربط القرآن بكنز الإيمان وخزائن العرفان وبهار شريعت)',
                    '(Quran Kareem ko Kanz-ul-Iman, Khazain wa Bahar-e-Shariat se Jorna)'
                  )}
                </div>
                <p style={{ fontSize: 13, color: '#E5E7EB', lineHeight: 1.6, margin: 0 }}>
                  {t('When reading a verse in the Holy Quran, the cross-referencing index automatically surfaces corresponding commentary from Khaza\'in-ul-Irfan, legal applications from Bahar-e-Shariat, and relevant Hadith from Riyadh al-Salihin, providing complete context in seconds.', 'قرآن کریم کی آیت پڑھتے وقت باہمی حوالہ جات کا اشاریہ خودکار طور پر خزائن العرفان کی تفسیر، بہارِ شریعت کے فقہی مسائل اور ریاض الصالحین کی متعلقہ حدیث سامنے لاتا ہے، یوں چند لمحوں میں مکمل پس منظر مل جاتا ہے۔', 'عند قراءة آية من القرآن الكريم، يعرض فهرس الإحالات تلقائياً التفسير من خزائن العرفان، والتطبيقات الفقهية من بهار شريعت، والحديث ذا الصلة من رياض الصالحين، فيوفر السياق الكامل في ثوانٍ.', 'Quran Kareem ki ayat parhte waqt bahami hawala-jaat ka ishariya khudkar tor par Khaza\'in-ul-Irfan ki tafseer, Bahar-e-Shariat ke fiqhi masail aur Riyadh al-Salihin ki mutalliqah Hadith samne lata hai, yun chand lamhon mein mukammal pas-manzar mil jata hai.')}
                </p>
              </div>
              <div
                style={{
                  marginTop: 16,
                  paddingTop: 12,
                  borderTop: '1px solid rgba(255, 255, 255, 0.08)',
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'space-between',
                  fontSize: 11,
                  color: '#CBD5E1',
                  fontWeight: 500,
                }}
              >
                <span>{t("Shar'i Boundary: Unaltered Primary Sources", 'شرعی حد: غیر تبدیل شدہ اصل مآخذ', 'الحد الشرعي: مصادر أصلية دون تغيير', "Shar'i Hadd: Ghair Tabdeel-shuda Asal Maakhiz")}</span>
                <Link href="/library" style={{ color: '#6EE7B7', textDecoration: 'none', fontWeight: 700 }}>
                  {t('Explore the Library ➔', 'کتب خانہ دیکھیں ←', 'استكشف المكتبة ←', 'Kutub Khana Dekhein ➔')}
                </Link>
              </div>
            </div>

            {/* Card 4 */}
            <div
              style={{
                backgroundColor: 'rgba(255, 255, 255, 0.05)',
                borderRadius: 12,
                border: '1px solid rgba(255, 255, 255, 0.12)',
                padding: 22,
                display: 'flex',
                flexDirection: 'column',
                justifyContent: 'space-between',
              }}
            >
              <div>
                <div style={{ display: 'flex', alignItems: 'center', gap: 10, marginBottom: 12 }}>
                  <div
                    style={{
                      width: 40,
                      height: 40,
                      borderRadius: 10,
                      backgroundColor: 'rgba(52, 211, 153, 0.15)',
                      display: 'flex',
                      alignItems: 'center',
                      justifyContent: 'center',
                      fontSize: 20,
                      border: '1px solid rgba(52, 211, 153, 0.3)',
                    }}
                  >
                    ⚖️
                  </div>
                  <div>
                    <span
                      style={{
                        fontSize: 10,
                        fontWeight: 800,
                        color: '#34D399',
                        letterSpacing: 0.5,
                        textTransform: 'uppercase',
                      }}
                    >
                      {t(
                        'Pillar 4 · Mufti Secretariat',
                        'بنیاد ۴ · فتویٰ سیکریٹریٹ',
                        'الركن ٤ · أمانة الفتوى والاستفتاء',
                        'Bunyaad 4 · Fatwa Secretariat'
                      )}
                    </span>
                    <h3 style={{ fontSize: 16, fontWeight: 800, color: '#FFFFFF', margin: 0 }}>
                      {t('Mufti Query Dossier Preparation', 'مفتی صاحب کے لیے سوال کی فائل تیار کرنا', 'إعداد ملف الاستفتاء للمفتي', 'Mufti Sahib ke liye Sawal ki File Tayyar Karna')}
                    </h3>
                  </div>
                </div>
                <div style={{ fontSize: 12, fontWeight: 700, color: '#86EFAC', marginBottom: 8 }}>
                  {t(
                    '(Organized Dossier Structuring for Human Muftis)',
                    '(مفتیانِ کرام کے لیے سوال و حالات کی باقاعدہ فائل بندی)',
                    '(تنظيم ملف الاستفتاء الفقهي للسادة المفتين)',
                    '(Muftiyan-e-Kiram ke liye Sawal wa Halat ki Baqaida File Bandi)'
                  )}
                </div>
                <p style={{ fontSize: 13, color: '#E5E7EB', lineHeight: 1.6, margin: 0 }}>
                  {t('When a user submits a complex question, the system structures the background details (context, timeline, parties involved) into an organized case brief for a qualified human Mufti to review, speeding up authentic scholarly response times without ever attempting to issue the verdict itself.', 'جب کوئی صارف پیچیدہ سوال بھیجتا ہے تو نظام پس منظر کی تفصیلات (حالات، وقت، متعلقہ افراد) کو مستند مفتی صاحب کے جائزے کے لیے منظم فائل کی صورت دیتا ہے، یوں مستند علمی جواب میں تیزی آتی ہے، خود فیصلہ جاری کرنے کی کوشش کیے بغیر۔', 'عندما يرسل المستخدم سؤالاً معقداً، ينظم النظام تفاصيل الخلفية (السياق والجدول الزمني والأطراف) في ملف منظم ليراجعه مفتٍ مؤهل، مما يسرّع الرد العلمي الموثوق دون أن يحاول إصدار الحكم بنفسه.', 'Jab koi user pechida sawal bhejta hai to nizam pas-manzar ki tafseelat (halat, waqt, mutalliqah afraad) ko mustanad Mufti Sahib ke jaize ke liye munazzam file ki soorat deta hai, yun mustanad ilmi jawab mein tezi aati hai, khud faisla jari karne ki koshish kiye baghair.')}
                </p>
              </div>
              <div
                style={{
                  marginTop: 16,
                  paddingTop: 12,
                  borderTop: '1px solid rgba(255, 255, 255, 0.08)',
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'space-between',
                  fontSize: 11,
                  color: '#CBD5E1',
                  fontWeight: 500,
                }}
              >
                <span>{t("Shar'i Boundary: Strict Human Mufti Ifta", 'شرعی حد: فتویٰ صرف مستند مفتی صاحب کا', 'الحد الشرعي: الإفتاء للمفتي المؤهل فقط', "Shar'i Hadd: Fatwa Sirf Mustanad Mufti Sahib ka")}</span>
                <Link href="/decision-room" style={{ color: '#6EE7B7', textDecoration: 'none', fontWeight: 700 }}>
                  {t('Deen Decision Room ➔', 'دینی فیصلہ روم ←', 'غرفة القرار الديني ←', 'Deeni Faisla Room ➔')}
                </Link>
              </div>
            </div>
          </div>

          {/* Bottom Comparative Table Banner */}
          <div
            style={{
              backgroundColor: 'rgba(0, 0, 0, 0.25)',
              borderRadius: 12,
              padding: '16px 20px',
              border: '1px solid rgba(212, 175, 55, 0.25)',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'space-between',
              flexWrap: 'wrap',
              gap: 12,
              fontSize: 12,
            }}
          >
            <div style={{ display: 'flex', alignItems: 'center', gap: 10 }}>
              <span style={{ fontSize: 20 }}>📜</span>
              <span style={{ color: '#F9FAFB' }}>
                <strong>{t('Our commitment:', 'ہمارا عہد:', 'التزامنا:', 'Hamara ahad:')}</strong>{' '}
                {t(
                  'Machine learning is our clerk; classical consensus (Ijma) is our anchor; human scholars are our arbiters.',
                  'مشین لرننگ ہمارا منشی ہے، فقہی اجماع ہماری بنیاد ہے، اور علمائے کرام ہمارے فیصل ہیں۔',
                  'التعلم الآلي هو كاتبنا، والإجماع الفقهي هو مرساتنا، والعلماء الأجلاء هم مراجعنا.',
                  'Machine learning hamara clerk hai, Ijma hamara anchor hai, ulama hamare faisal hain.'
                )}
              </span>
            </div>
            <span style={{ color: '#D4AF37', fontWeight: 800 }}>
              {t(
                'Ad-Free · References Named · Ahl al-Sunnah',
                'اشتہارات سے پاک · حوالے درج · اہلِ سنت و جماعت',
                'خالٍ من الإعلانات · مأمون من الهذيان · أهل السنة والجماعة',
                'Ishtiharat se Pak · Hawale Darj · Ahl-e-Sunnat wa Jamaat'
              )}
            </span>
          </div>
        </div>
      </section>
    </>
  );
};
