import React from 'react';
import Link from 'next/link';
import { useLanguage } from '../../context/LanguageContext';
import { LIBRARY_ENTRY_COUNT, LIBRARY_BADGE_BREAKDOWN_LABEL, SAHABIYYAT_COUNT_LABEL_EN, SAHABIYYAT_COUNT_LABEL_URDU, SAHABIYYAT_COUNT_LABEL_ARABIC, JOURNEY_MIN_DAYS, JOURNEY_MAX_DAYS } from '../../lib/content-counts';

export interface FooterNavigationGridProps {
  isUrdu?: boolean;
}

export const FooterNavigationGrid: React.FC<FooterNavigationGridProps> = () => {
  const { t } = useLanguage();

  return (
    <div
      className="footer-nav-grid"
      style={{
        display: 'grid',
        gridTemplateColumns: 'repeat(auto-fit, minmax(220px, 1fr))',
        gap: 20,
        marginBottom: 36,
        width: '100%',
        boxSizing: 'border-box',
        alignItems: 'stretch', overflowWrap: 'break-word',
      }}
    >
      {/* Column 1: Worship & Quran */}
      <div style={{ backgroundColor: 'rgba(255, 255, 255, 0.025)', border: '1px solid rgba(255, 255, 255, 0.07)', borderRadius: 14, padding: '20px 18px' }}>
        <h4
          style={{
            fontSize: 14,
            fontWeight: 800,
            color: '#6EE7B7',
            letterSpacing: 0.5,
            marginBottom: 16,
            display: 'flex',
            alignItems: 'center',
            gap: 8,
          }}
        >
          <span>{t('Worship & Al-Quran', 'عبادات و کلامِ پاک', 'العبادات والقرآن الكريم', 'Ibadat & Quran Kareem')}</span>
        </h4>
        <ul style={{ listStyle: 'none', padding: 0, margin: 0, display: 'flex', flexDirection: 'column', gap: 10 }}>
          <li>
            <Link
              href="/quran"
              style={{
                color: '#F1F5F9',
                textDecoration: 'none',
                fontSize: 13,
                fontWeight: 700,
                display: 'flex',
                alignItems: 'center',
                gap: 6,
              }}
            >
              <span style={{ color: '#34D399' }}>✦</span>
              <span>{t('Al-Quran Reader & Audio', 'قرآنِ کریم (تلاوت و ترجمہ)', 'القرآن الكريم (تلاوة وترجمة)', 'Quran Kareem (Tilawat & Tarjuma)')}</span>
            </Link>
          </li>
          <li>
            <Link
              href="/wisdom"
              style={{
                color: '#FDE68A',
                textDecoration: 'none',
                fontSize: 13,
                fontWeight: 700,
                display: 'flex',
                alignItems: 'center',
                gap: 6,
              }}
            >
              <span style={{ color: '#F59E0B' }}>★</span>
              <span>{t('Sacred Knowledge Cards', 'قرآنی حکمت کارڈز', 'بطاقات الحكمة القرآنية', 'Quranic Wisdom Cards')}</span>
            </Link>
          </li>
          <li>
            <Link href="/prayer" style={{ color: '#D1D5DB', textDecoration: 'none', fontSize: 13 }}>
              {t('Prayer Times & Qibla Compass', 'اوقاتِ نماز و قبلہ نما', 'مواقيت الصلاة وبوصلة القبلة', 'Namaz ke Auqat & Qibla')}
            </Link>
          </li>
          <li>
            <Link href="/tasbih" style={{ color: '#D1D5DB', textDecoration: 'none', fontSize: 13 }}>
              {t('Digital Masnoon Tasbih', 'مسنون تسبیح و اذکار', 'المسبحة المسنونة والأذكار', 'Masnoon Tasbih Counter')}
            </Link>
          </li>
          <li>
            <Link href="/calendar" style={{ color: '#D1D5DB', textDecoration: 'none', fontSize: 13 }}>
              {t('Hijri Calendar & Sunnah Fasting', 'ہجری کیلنڈر و مسنون روزے', 'التقويم الهجري وصيام السنة', 'Hijri Calendar aur Rozey')}
            </Link>
          </li>
          <li>
            <Link href="/tajweed" style={{ color: '#D1D5DB', textDecoration: 'none', fontSize: 13 }}>
              {t('Tajweed & Audio Pronunciation', 'تجوید و مخارج صوتی مشق', 'التجويد ومخارج الحروف الصوتية', 'Tajweed & Makharij Audio')}
            </Link>
          </li>
          <li>
            <Link href="/hajj" style={{ color: '#D1D5DB', textDecoration: 'none', fontSize: 13 }}>
              {t('Hajj & Umrah Pilgrimage Guide', 'حج و عمرہ رہنمائی', 'دليل مناسك الحج والعمرة', 'Hajj & Umrah Guide')}
            </Link>
          </li>
        </ul>
      </div>

      {/* Column 2: Ilm & Sirah */}
      <div style={{ backgroundColor: 'rgba(255, 255, 255, 0.025)', border: '1px solid rgba(255, 255, 255, 0.07)', borderRadius: 14, padding: '20px 18px' }}>
        <h4
          style={{
            fontSize: 14,
            fontWeight: 800,
            color: '#6EE7B7',
            letterSpacing: 0.5,
            marginBottom: 16,
            display: 'flex',
            alignItems: 'center',
            gap: 8,
          }}
        >
          <span>{t('Knowledge & Prophetic Sirah', 'علم و سیرتِ مبارکہ ﷺ', 'العلم والسيرة النبوية الشريفة ﷺ', 'Ilm & Sirat-un-Nabi ﷺ')}</span>
        </h4>
        <ul style={{ listStyle: 'none', padding: 0, margin: 0, display: 'flex', flexDirection: 'column', gap: 10 }}>
          <li>
            <Link href="/sirah" style={{ color: '#D1D5DB', textDecoration: 'none', fontSize: 13 }}>
              {t('Living Sirah & Shama\'il', 'سیرت النبی ﷺ و شمائل', 'السيرة النبوية والشمائل المحمدية', 'Sirat-un-Nabi ﷺ & Shamail')}
            </Link>
          </li>
          <li>
            <Link href="/library" style={{ color: '#D1D5DB', textDecoration: 'none', fontSize: 13 }}>
              {t(`Classical Library (${LIBRARY_ENTRY_COUNT} entries: ${LIBRARY_BADGE_BREAKDOWN_LABEL})`, `کلاسیکی لائبریری (${LIBRARY_ENTRY_COUNT} کیٹلاگ اندراجات: ${LIBRARY_BADGE_BREAKDOWN_LABEL})`, `المكتبة التراثية (${LIBRARY_ENTRY_COUNT} إدراجاً: ${LIBRARY_BADGE_BREAKDOWN_LABEL})`, `Classical Library (${LIBRARY_ENTRY_COUNT} catalogue entries: ${LIBRARY_BADGE_BREAKDOWN_LABEL})`)}
            </Link>
          </li>
          <li>
            <Link href="/sisters?tab=sahabiyyat" style={{ color: '#D1D5DB', textDecoration: 'none', fontSize: 13 }}>
              {t(SAHABIYYAT_COUNT_LABEL_EN, SAHABIYYAT_COUNT_LABEL_URDU, SAHABIYYAT_COUNT_LABEL_ARABIC, SAHABIYYAT_COUNT_LABEL_EN)}
            </Link>
          </li>
          <li>
            <Link href="/audio" style={{ color: '#D1D5DB', textDecoration: 'none', fontSize: 13 }}>
              {t('Quran Audio (4 Master Qurra)', 'تلاوتِ قرآن (۴ معتمد قراء)', 'تلاوات القرآن (٤ قراء معتمدين)', 'Quran Audio (4 Mashhoor Qurra)')}
            </Link>
          </li>
          <li>
            <Link href="/ask" style={{ color: '#D1D5DB', textDecoration: 'none', fontSize: 13 }}>
              {t('Ask AMAL (search with references)', 'دینی سوال و حوالہ جات', 'اسأل أمل (بحث مع المراجع)', 'Ask AMAL (Kitabon se Khoj)')}
            </Link>
          </li>
          <li>
            <Link href="/vault" style={{ color: '#D1D5DB', textDecoration: 'none', fontSize: 13 }}>
              {t('Knowledge Vault & Study Notes', 'علمی ذخیرہ و خطبات کے نوٹس', 'خزانة المعرفة وملاحظات الخطب', 'Knowledge Vault & Bayanat')}
            </Link>
          </li>
          <li>
            <Link href="/journeys" style={{ color: '#D1D5DB', textDecoration: 'none', fontSize: 13 }}>
              {t(`Spiritual Journeys (${JOURNEY_MIN_DAYS}–${JOURNEY_MAX_DAYS} days)`, `دینی سفر (${JOURNEY_MIN_DAYS}–${JOURNEY_MAX_DAYS} روز)`, `الرحلات الإيمانية (${JOURNEY_MIN_DAYS}–${JOURNEY_MAX_DAYS} يوماً)`, `Deeni Journeys (${JOURNEY_MIN_DAYS}–${JOURNEY_MAX_DAYS} din)`)}
            </Link>
          </li>
        </ul>
      </div>

      {/* Column 3: Fiqh & Family OS */}
      <div style={{ backgroundColor: 'rgba(255, 255, 255, 0.025)', border: '1px solid rgba(255, 255, 255, 0.07)', borderRadius: 14, padding: '20px 18px' }}>
        <h4
          style={{
            fontSize: 14,
            fontWeight: 800,
            color: '#6EE7B7',
            letterSpacing: 0.5,
            marginBottom: 16,
            display: 'flex',
            alignItems: 'center',
            gap: 8,
          }}
        >
          <span>{t('Fiqh Guidance & Family OS', 'فقہی احکام و خاندانی نظام', 'الأحكام الفقهية والنظام الأسري', 'Fiqh & Family Guidance')}</span>
        </h4>
        <ul style={{ listStyle: 'none', padding: 0, margin: 0, display: 'flex', flexDirection: 'column', gap: 10 }}>
          <li>
            <Link href="/calculator" style={{ color: '#D1D5DB', textDecoration: 'none', fontSize: 13 }}>
              {t('Zakat & Nisab Calculator', 'زکوٰۃ و نصاب کیلکولیٹر', 'حاسبة الزكاة والنصاب', 'Zakat & Gold Calculator')}
            </Link>
          </li>
          <li>
            <Link href="/calculator#miras" style={{ color: '#D1D5DB', textDecoration: 'none', fontSize: 13 }}>
              {t('Miras Quranic Inheritance Shares', 'میراثِ شرعیہ و فرائض کی تقسیم', 'الميراث الشرعي وحساب الفرائض', 'Miras & Property Share Calculator')}
            </Link>
          </li>
          <li>
            <Link href="/decision-room" style={{ color: '#D1D5DB', textDecoration: 'none', fontSize: 13 }}>
              {t('Decision Room & Scholar Packet', 'ڈیسیژن روم و مفتی پیکٹ', 'غرفة القرار وحزمة المستفتي', 'Decision Room (Mufti Packet)')}
            </Link>
          </li>
          <li>
            <Link href="/family" style={{ color: '#D1D5DB', textDecoration: 'none', fontSize: 13 }}>
              {t('Family Deen Hub & Supervisions', 'خاندانی دینی نظام و حفاظت', 'حماية ورقابة الأسرة المسلمة', 'Family Deen Hub & Tarbiyah')}
            </Link>
          </li>
          <li>
            <Link href="/reflections" style={{ color: '#D1D5DB', textDecoration: 'none', fontSize: 13 }}>
              {t('Evening Muhasabah & Reflections', 'شام کا محاسبہ و نجی ڈائری', 'محاسبة المساء والخواطر الخاصة', 'Daily Reflection (Aaj ka Jaiza)')}
            </Link>
          </li>
          <li>
            <Link href="/goals" style={{ color: '#D1D5DB', textDecoration: 'none', fontSize: 13 }}>
              {t('Spiritual Habits & Goals Tracker', 'دینی مقاصد و عادات', 'متتبع الأهداف والعادات الإيمانية', 'Deeni Goals & Habits Tracker')}
            </Link>
          </li>
        </ul>
      </div>

      {/* Column 4: Sovereign Trust, Policy & Legal */}
      <div style={{ backgroundColor: 'rgba(255, 255, 255, 0.025)', border: '1px solid rgba(255, 255, 255, 0.07)', borderRadius: 14, padding: '20px 18px' }}>
        <h4
          style={{
            fontSize: 14,
            fontWeight: 800,
            color: '#6EE7B7',
            letterSpacing: 0.5,
            marginBottom: 16,
            display: 'flex',
            alignItems: 'center',
            gap: 8,
          }}
        >
          <span>{t('Privacy, Terms & Trust', 'پرائیویسی، شرائط و امانت', 'الخصوصية والشروط والأمانة', 'Privacy, Terms & Trust')}</span>
        </h4>
        <ul style={{ listStyle: 'none', padding: 0, margin: 0, display: 'flex', flexDirection: 'column', gap: 10 }}>
          <li>
            <Link
              href="/terms"
              style={{
                color: '#A7F3D0',
                textDecoration: 'none',
                fontSize: 13,
                fontWeight: 700,
                display: 'flex',
                alignItems: 'center',
                gap: 6,
              }}
            >
              <span>{t('Terms of Service & Adab', 'شرائط و شرعی آداب', 'شروط الاستخدام والآداب الشرعية', 'Terms of Service & Rules')}</span>
            </Link>
          </li>
          <li>
            <Link
              href="/privacy"
              style={{
                color: '#A7F3D0',
                textDecoration: 'none',
                fontSize: 13,
                fontWeight: 700,
                display: 'flex',
                alignItems: 'center',
                gap: 6,
              }}
            >
              <span>{t('Privacy Policy & Ad-Free Core', 'پرائیویسی پالیسی', 'سياسة الخصوصية', 'Privacy Policy')}</span>
            </Link>
          </li>
          <li>
            <Link
              href="/copyright"
              style={{
                color: '#A7F3D0',
                textDecoration: 'none',
                fontSize: 13,
                fontWeight: 700,
                display: 'flex',
                alignItems: 'center',
                gap: 6,
              }}
            >
              <span>{t('Copyright, Waqf & Attribution', 'کاپی رائٹ، وقف و اوپن سورس', 'حقوق التأليف والوقف والمصادر', 'Copyright & Open Source')}</span>
            </Link>
          </li>
          <li>
            <Link href="/about" style={{ color: '#D1D5DB', textDecoration: 'none', fontSize: 13 }}>
              {t('About AMAL OS & Epistemic Creed', 'تعارف و شرعی منہج', 'عن نظام أمل والمنهج المعرفي', 'About AMAL OS (Hamara Maqsad)')}
            </Link>
          </li>
          <li>
            <Link href="/contact" style={{ color: '#D1D5DB', textDecoration: 'none', fontSize: 13 }}>
              {t('Contact & Scholarly Inquiries', 'رابطہ و شرعی استفسار', 'الاتصال والاستفسار العلمي الشرعي', 'Contact & Help')}
            </Link>
          </li>
          <li>
            <Link
              href="/settings"
              style={{
                color: '#FDE68A',
                textDecoration: 'none',
                fontSize: 13,
                fontWeight: 700,
              }}
            >
              {t('System Settings & Control', 'مرکزی ترتیبات', 'إعدادات النظام العامة', 'Settings & Preferences')}
            </Link>
          </li>
        </ul>
      </div>
    </div>
  );
};
