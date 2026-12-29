import React from 'react';
import { useLanguage } from '../../context/LanguageContext';
import { LIBRARY_ENTRY_COUNT, LIBRARY_BADGE_BREAKDOWN_LABEL, SAHABIYYAT_COUNT_LABEL_EN, SAHABIYYAT_COUNT_LABEL_URDU, SAHABIYYAT_COUNT_LABEL_ARABIC } from '../../lib/content-counts';

export interface FooterTrustBannerProps {
  isUrdu?: boolean;
}

export const FooterTrustBanner: React.FC<FooterTrustBannerProps> = () => {
  const { t } = useLanguage();

  return (
    <div
      style={{
        backgroundColor: '#061710',
        padding: '22px 24px',
        borderBottom: '1px solid rgba(255,255,255,0.08)',
      }}
    >
      <div
        style={{
          maxWidth: 1240,
          width: '100%',
          boxSizing: 'border-box',
          margin: '0 auto',
          rowGap: 12,
          display: 'flex',
          justifyContent: 'space-between',
          alignItems: 'center',
          flexWrap: 'wrap',
          gap: 16,
        }}
      >
        <div style={{ display: 'flex', alignItems: 'center', gap: 14, flex: '1 1 320px', minWidth: 0 }}>
          <span style={{ fontSize: 32 }}>☾</span>
          <div>
            <div style={{ display: 'flex', alignItems: 'center', gap: 10, flexWrap: 'wrap' }}>
              <span
                style={{
                  fontSize: 15,
                  fontWeight: 800,
                  color: '#A7F3D0',
                  letterSpacing: 0.5,
                }}
              >
                {t(
                  'AHL AL-SUNNAH HERITAGE · AL-SAWAD AL-A\'ZAM',
                  'اہلسنت والجماعت (السواد الأعظم) · مستند شرعی ورثہ',
                  'تراث أهل السنة والجماعة · السواد الأعظم المعتمد',
                  'Ahl al-Sunnah Heritage · Al-Sawad al-A\'zam'
                )}
              </span>
              <span
                style={{
                  fontSize: 11,
                  backgroundColor: 'rgba(16, 185, 129, 0.2)',
                  color: '#34D399',
                  padding: '3px 10px',
                  borderRadius: 12,
                  fontWeight: 800,
                  letterSpacing: 0.5,
                  textTransform: 'uppercase',
                  border: '1px solid rgba(52, 211, 153, 0.3)',
                }}
              >
                {t('SOURCED FROM CLASSICAL TEXTS', 'کلاسیکی کتب سے ماخوذ', 'مستمد من كتب التراث', 'Classical Kitabon se Makhooz')}
              </span>
            </div>
            <p style={{ margin: '4px 0 0', fontSize: 13, color: '#CBD5E1', lineHeight: 1.5, overflowWrap: 'break-word' }}>
              {t(
                `Sunni practice presented with references to classical texts · ${LIBRARY_ENTRY_COUNT} catalogue entries (${LIBRARY_BADGE_BREAKDOWN_LABEL} — not complete books) · ${SAHABIYYAT_COUNT_LABEL_EN}`,
                `سنی معمولات کلاسیکی کتب کے حوالوں کے ساتھ · ${LIBRARY_ENTRY_COUNT} کیٹلاگ اندراجات (${LIBRARY_BADGE_BREAKDOWN_LABEL} — مکمل کتب نہیں) · ${SAHABIYYAT_COUNT_LABEL_URDU}`,
                `ممارسات سنية مع الإحالة إلى كتب التراث · ${LIBRARY_ENTRY_COUNT} إدراجاً في الفهرس (${LIBRARY_BADGE_BREAKDOWN_LABEL} — ليست كتباً كاملة) · ${SAHABIYYAT_COUNT_LABEL_ARABIC}`,
                `Sunni ma'moolat classical kitabon ke hawalon ke sath · ${LIBRARY_ENTRY_COUNT} catalogue entries (${LIBRARY_BADGE_BREAKDOWN_LABEL} — mukammal kitabein nahi) · ${SAHABIYYAT_COUNT_LABEL_EN}`
              )}
            </p>
          </div>
        </div>

        <div style={{ display: 'flex', gap: 12, alignItems: 'center', flexWrap: 'wrap' }}>
          <div
            style={{
              display: 'flex',
              alignItems: 'center',
              gap: 8,
              fontSize: 12,
              fontWeight: 700,
              color: '#34D399',
              backgroundColor: 'rgba(6, 78, 59, 0.45)',
              padding: '8px 16px',
              borderRadius: 20,
              border: '1px solid rgba(52, 211, 153, 0.3)',
            }}
          >
            <span
              style={{
                width: 8,
                height: 8,
                borderRadius: '50%',
                backgroundColor: '#10B981',
                display: 'inline-block',
                boxShadow: '0 0 8px #10B981',
              }}
            />
            <span>
              {t(
                'Sadaqah Jariyah Lil-Ummah · Completely free, no paid plans',
                'وقف لوجہ اللہ تعالیٰ · صدقہ جاریہ برائے امت',
                'وقف لوجه الله تعالى · صدقة جارية للأمة',
                'Ummat ke liye Sadaqah Jariyah · Poori app bilkul muft, ads ke baghair'
              )}
            </span>
          </div>
        </div>
      </div>
    </div>
  );
};
