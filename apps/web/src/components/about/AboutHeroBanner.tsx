import React from 'react';
import Link from 'next/link';
import { useLanguage } from '../../context/LanguageContext';
import { LIBRARY_ENTRY_COUNT, LIBRARY_BADGE_BREAKDOWN_LABEL, SAHABIYYAT_COUNT_LABEL_EN, SAHABIYYAT_COUNT_LABEL_URDU, SAHABIYYAT_COUNT_LABEL_ARABIC } from '../../lib/content-counts';

export const AboutHeroBanner: React.FC = () => {
  const { t } = useLanguage();

  return (
    <section
      style={{
        background: 'linear-gradient(135deg, #0F291E 0%, #1B4332 60%, #2D6A4F 100%)',
        color: '#FFFFFF',
        padding: '60px 24px 50px',
        textAlign: 'center',
        borderBottom: '4px solid #D4AF37',
      }}
    >
      <div style={{ maxWidth: 900, margin: '0 auto' }}>
        <div
          style={{
            display: 'inline-flex',
            alignItems: 'center',
            gap: 8,
            backgroundColor: 'rgba(212, 175, 55, 0.15)',
            border: '1px solid rgba(212, 175, 55, 0.4)',
            padding: '6px 16px',
            borderRadius: 20,
            fontSize: 12,
            fontWeight: 700,
            color: '#FDE68A',
            marginBottom: 20,
            textTransform: 'uppercase',
            letterSpacing: 1,
          }}
        >
          <span>🕌</span> {t('About & Methodology', 'تعارف اور منہجِ تحقیق', 'عن المنظومة والمنهج العلمي', 'About aur Manhaj-e-Tehqeeq')}
        </div>

        <h1
          style={{
            fontSize: 'clamp(28px, 4vw, 42px)',
            fontWeight: 900,
            lineHeight: 1.2,
            marginBottom: 16,
            letterSpacing: -0.5,
          }}
        >
          {t('From Niyyah to Amal.', 'نیت سے عمل تک۔', 'من النية إلى العمل.', 'Niyyah se Amal tak.')}
        </h1>

        <p
          style={{
            fontSize: 'clamp(15px, 2vw, 18px)',
            color: '#D1FAE5',
            lineHeight: 1.6,
            maxWidth: 720,
            margin: '0 auto 28px',
          }}
        >
          {t(
            'A private, reference-based Muslim life companion—designed to bring calm, intentional worship into daily modern life without commercial ads. Some features (such as live gold/silver rates and downloading a Surah) use the internet; see the Privacy Policy for exactly what is stored where.',
            'ایک خود مختار، نجی اور مستند اسلامی نظامِ حیات — جو کمرشل اشتہارات، فرقہ وارانہ تعصب اور غیر مصدقہ دعووں سے پاک رہ کر روزمرہ جدید زندگی میں پرسکون اور مخلصانہ عبادت کو ممکن بناتا ہے۔',
            'منظومة إسلامية سيادية خاصة ومؤصلة بالأدلة — صُممت لتمكين العبادة الهادئة والمخلصة في الحياة اليومية المعاصرة بعيداً عن الإعلانات التجارية والتعصب الحزبي.',
            'Ek private, references par mabni Muslim life companion — commercial ads ke baghair. Kuch features (live sone-chandi ke rate, Surah download) internet istemal karte hain; tafseel Privacy Policy mein hai.'
          )}
        </p>

        <div
          style={{
            display: 'flex',
            justifyContent: 'center',
            gap: 16,
            flexWrap: 'wrap',
          }}
        >
          <Link
            href="/prayer"
            style={{
              backgroundColor: '#D4AF37',
              color: '#0F291E',
              padding: '12px 24px',
              borderRadius: 8,
              fontWeight: 800,
              fontSize: 14,
              textDecoration: 'none',
            }}
          >
            {t('Explore Daily Suite →', 'روزمرہ معمولات دیکھیں →', 'استكشف المنظومة اليومية ←', 'Rozmarrah Mamoolat Dekhein →')}
          </Link>
          <Link
            href="/library"
            style={{
              backgroundColor: 'rgba(255,255,255,0.1)',
              color: '#FFFFFF',
              padding: '12px 24px',
              borderRadius: 8,
              fontWeight: 700,
              fontSize: 14,
              textDecoration: 'none',
              border: '1px solid rgba(255,255,255,0.2)',
            }}
          >
            {t(`Classical Library (${LIBRARY_ENTRY_COUNT} entries: ${LIBRARY_BADGE_BREAKDOWN_LABEL}) · ${SAHABIYYAT_COUNT_LABEL_EN}`, `کلاسیکی لائبریری (${LIBRARY_ENTRY_COUNT} اندراجات: ${LIBRARY_BADGE_BREAKDOWN_LABEL}) · ${SAHABIYYAT_COUNT_LABEL_URDU}`, `المكتبة التراثية (${LIBRARY_ENTRY_COUNT} إدراجاً: ${LIBRARY_BADGE_BREAKDOWN_LABEL}) · ${SAHABIYYAT_COUNT_LABEL_ARABIC}`, `Classical Kutub Khana (${LIBRARY_ENTRY_COUNT} catalogue entries: ${LIBRARY_BADGE_BREAKDOWN_LABEL}) · ${SAHABIYYAT_COUNT_LABEL_EN}`)}
          </Link>
        </div>
      </div>
    </section>
  );
};
