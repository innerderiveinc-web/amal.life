import React from 'react';
import { useLanguage } from '../../context/LanguageContext';

export interface FooterBottomBarProps {
  isUrdu?: boolean;
}

export const FooterBottomBar: React.FC<FooterBottomBarProps> = () => {
  const { t } = useLanguage();

  return (
    <div
      style={{
        borderTop: '1px solid rgba(255,255,255,0.1)',
        paddingTop: 22,
        display: 'flex',
        justifyContent: 'space-between',
        alignItems: 'center',
        flexWrap: 'wrap',
        gap: 16,
        fontSize: 12,
        color: '#CBD5E1',
      }}
    >
      <div style={{ flex: '1 1 320px', minWidth: 0 }}>
        <div style={{ display: 'flex', alignItems: 'center', gap: 6, flexWrap: 'wrap' }}>
          <span style={{ fontWeight: 800, color: '#FFFFFF' }}>© 2026 AMAL OS by Qsura India Pvt Ltd.</span>
          <span style={{ color: '#CBD5E1' }}>
            {t(
              'All Rights Reserved.',
              'تمام حقوق شرعی اغراض کے لیے محفوظ ہیں۔',
              'جميع الحقوق محفوظة للأغراض الشرعية.',
              'All rights reserved for sacred educational purposes.'
            )}
          </span>
          <span style={{ color: '#34D399', fontWeight: 700 }}>
            · {t(
              'Waqf Lil-Ummah',
              'وقف برائے خدمتِ امتِ محمدیہ ﷺ',
              'وقف لخدمة الأمة المحمدية ﷺ',
              'Khidmat-e-Ummat ke liye Waqf'
            )}
          </span>
        </div>
        <div style={{ fontSize: 11, color: '#CBD5E1', marginTop: 2, lineHeight: 1.6, overflowWrap: 'break-word', maxWidth: 720 }}>
          {t(
            'Crafted & Stewarded by Qsura India Pvt Ltd · Founder & Chief Architect: Dr. Irfan Ashraf · Sadaqah Jariyah Lil-Ummah · Completely free as sadaqah jariyah — no paid plans, no paywall',
            'قصورہ انڈیا پرائیویٹ لمیٹڈ کی نگرانی میں · بانی و چیف آرکیٹیکٹ: ڈاکٹر عرفان اشرف · صدقہ جاریہ برائے امت · صدقہ جاریہ کے طور پر بالکل مفت — کوئی ادا شدہ پلان نہیں',
            'بإشراف قصورة إنديا · المؤسس والمهندس الرئيسي: د. عرفان أشرف · صدقة جارية للأمة · مجاني بالكامل صدقةً جارية — لا خطط مدفوعة',
            'Qsura India Pvt Ltd ki nigrani mein · Bani wa Chief Architect: Dr. Irfan Ashraf · Sadaqah Jariyah Lil-Ummah · Sadaqah jariyah ke tor par bilkul muft — koi paid plan nahi'
          )}
        </div>
      </div>

      {/* Share action (legal links live in the navigation grid above) */}
      <div className="footer-bottom-pills" style={{ display: 'flex', gap: 10, alignItems: 'center', flexWrap: 'wrap' }}>
        <button
          type="button"
          onClick={async () => {
            const text =
              `*AMAL OS — نیت سے عمل تک*\n\n` +
              `بنیادی سہولات اشتہارات کے بغیر، کلاسیکی کتب کے حوالوں کے ساتھ:\n` +
              `📖 قرآن مجید مع تلاوت، کنز الایمان و تفسیری بصیرت\n` +
              `🕌 فلکیاتی اوقاتِ نماز مع سحری و افطار کیلنڈر\n` +
              `🧭 لائیو قبلہ کمپاس و سولر آرک سینسرز\n` +
              `✨ مستند لائبریری و ڈیجیٹل مسنون تسبیح\n\n` +
              `ملاحظہ فرمائیں: https://amal.life`;
            if (typeof navigator !== 'undefined' && navigator.share) {
              try {
                await navigator.share({
                  title: 'AMAL OS — Niyyah se Amal tak',
                  text,
                });
                return;
              } catch (e: any) {
                if (e?.name === 'AbortError') return;
              }
            }
            window.open(`https://api.whatsapp.com/send?text=${encodeURIComponent(text)}`, '_blank');
          }}
          style={{
            color: '#FDE68A',
            backgroundColor: 'rgba(217, 119, 6, 0.2)',
            border: '1px solid rgba(245, 158, 11, 0.4)',
            padding: '6px 14px',
            borderRadius: 20,
            fontSize: 12,
            fontWeight: 700,
            cursor: 'pointer',
            display: 'flex',
            alignItems: 'center',
            gap: 6,
            transition: 'all 0.15s ease',
          }}
          title={t('Share AMAL OS with friends and family (Sadaqah Jariyah)', 'اپنے دوستوں اور اہلِ خانہ کے ساتھ شیئر فرمائیں (صدقہ جاریہ)', 'مشاركة نظام أمل مع الأهل والأصدقاء', 'Share AMAL OS with family')}
        >
          <span>📲</span>
          <span>{t('Share AMAL OS', 'شیئر کریں (صدقہ جاریہ)', 'مشاركة أمل', 'Share AMAL')}</span>
        </button>
      </div>
    </div>
  );
};
