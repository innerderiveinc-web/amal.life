import React from 'react';
import { PropheticContextResult } from '@amal/amal-engine';
import { useLanguage } from '../../context/LanguageContext';

export interface PropheticContextCardProps {
  struggleQuery: string;
  setStruggleQuery: (q: string) => void;
  propheticContext: PropheticContextResult | null;
  onSearchPropheticContext: (overrideQuery?: string) => void;
}

export const PropheticContextCard: React.FC<PropheticContextCardProps> = ({
  struggleQuery,
  setStruggleQuery,
  propheticContext,
  onSearchPropheticContext,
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
            backgroundColor: '#E0F2FE',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            fontSize: 22,
            color: '#0369A1',
            flexShrink: 0,
          }}
        >
          ❧
        </div>
        <div>
          <h2 style={{ fontSize: 19, fontWeight: 800, color: '#0F172A', margin: 0 }}>
            {t('Guidance from the Prophet\'s Life ﷺ', 'سیرتِ مبارکہ سے عملی تسکین و رہنمائی', 'الإرشاد من سيرة النبي ﷺ', 'Seerat-e-Mubaraka se rahnumai')}
          </h2>
          <p style={{ color: '#475569', fontSize: 13, lineHeight: 1.6, margin: '2px 0 0' }}>
            {t(
              'Describe a difficulty you are facing — AMAL will look for a related moment from the Seerah and the wisdom in it.',
              'اپنی روزمرہ کشمکش یا پریشانی بیان کریں — سیرت النبی ﷺ سے تاریخی مماثلت اور نبوی حکمت دریافت کیجیے۔',
              'صف صعوبة تواجهها — سيبحث أمل عن موقف مشابه من السيرة والحكمة فيه.',
              'Apni rozmarrah pareshani bayan karein — Seerat-un-Nabi ﷺ se mumasilat aur nabawi hikmat dekhein.'
            )}
          </p>
        </div>
      </div>

      <div style={{ display: 'flex', gap: 10, marginTop: 16, marginBottom: 14, flexWrap: 'wrap' }}>
        <input
          type="text"
          value={struggleQuery}
          onChange={(e) => setStruggleQuery(e.target.value)}
          onKeyDown={(e) => {
            if (e.key === 'Enter') onSearchPropheticContext();
          }}
          placeholder={t(
            'e.g. Unfair treatment at work...',
            'مثلاً: دفتر میں ناانصافی...',
            'مثلاً: ظلم في العمل...',
            'Maslan: Daftar mein na-insafi...'
          )}
          aria-describedby={!struggleQuery.trim() ? 'seerah-helper' : undefined}
          aria-label="Describe life challenge or struggle"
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
          onClick={() => onSearchPropheticContext()}
          disabled={!struggleQuery.trim()}
          title={
            !struggleQuery.trim()
              ? t('Describe your difficulty first', 'پہلے اپنی پریشانی لکھیں', 'صف صعوبتك أولاً', 'Pehle apni pareshani likhein')
              : undefined
          }
          aria-label="Find guidance from the Seerah"
          style={{
            padding: '13px 24px',
            minHeight: 48,
            justifyContent: 'center',
            borderRadius: 10,
            backgroundColor: !struggleQuery.trim() ? '#E2E8F0' : '#064E3B',
            color: !struggleQuery.trim() ? '#64748B' : '#FFFFFF',
            fontWeight: 800,
            fontSize: 13,
            border: 'none',
            cursor: !struggleQuery.trim() ? 'not-allowed' : 'pointer',
            opacity: !struggleQuery.trim() ? 0.75 : 1,
            boxShadow: !struggleQuery.trim() ? 'none' : '0 4px 10px rgba(6, 78, 59, 0.25)',
            display: 'inline-flex',
            alignItems: 'center',
            gap: 6,
          }}
        >
          <span>{t('Find Seerah guidance ➔', 'سیرت سے مماثلت تلاش کریں ←', 'ابحث في السيرة ←', 'Seerat se mumasilat talash karein ➔')}</span>
        </button>
      </div>

      {!struggleQuery.trim() && (
        <p id="seerah-helper" style={{ fontSize: 12, color: '#64748B', margin: '-6px 0 12px' }}>
          {t('Describe your difficulty first, then find Seerah guidance.', 'پہلے اپنی پریشانی لکھیں، پھر سیرت سے رہنمائی تلاش کریں۔', 'صف صعوبتك أولاً، ثم ابحث في السيرة.', 'Pehle apni pareshani likhein, phir Seerat se rahnumai talash karein.')}
        </p>
      )}

      {/* Suggestion Chips */}
      <div style={{ display: 'flex', gap: 8, flexWrap: 'wrap', marginBottom: 14 }}>
        <span style={{ fontSize: 11, fontWeight: 700, color: '#475569', alignSelf: 'center', marginRight: 4 }}>
          {t('Common trials:', 'عام انسانی آزمائشیں:', 'ابتلاءات شائعة:', 'Aam insani azmaishein:')}
        </span>
        <button
          onClick={() =>
            onSearchPropheticContext(
              t(
                'I was treated unfairly at work and someone else took credit for my work.',
                'دفتر میں میرے ساتھ ناانصافی ہوئی اور میرے کام کا کریڈٹ کسی اور کو دے دیا گیا۔',
                'تعرضت لظلم في العمل وأخذ شخص آخر الفضل عن عملي.',
                'Office mein mujhe unfair treatment mila aur mere kaam ka credit kisi aur ko de diya gaya.'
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
          {t('Unfair treatment / lost credit at work', 'محنت کا کریڈٹ چھن جانا یا ناانصافی', 'الظلم أو ضياع الفضل في العمل', 'Mehnat ka credit chhin jana ya na-insafi')}
        </button>
        <button
          onClick={() =>
            onSearchPropheticContext(
              t(
                'Deep grief and a test of patience at the death of a close loved one.',
                'کسی قریبی عزیز کی وفات پر شدید غم اور صبر کا امتحان۔',
                'حزن شديد وامتحان صبر عند وفاة عزيز قريب.',
                'Kisi qareebi aziz ki wafat par shadeed gham aur sabr ka imtihan.'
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
          {t('Grief at losing a loved one', 'عزیز کے انتقال پر صدمہ و غم (تعزیت)', 'الحزن عند فقد عزيز', 'Aziz ke inteqal par sadma o gham')}
        </button>
      </div>

      {propheticContext && (
        <div
          style={{
            marginTop: 16,
            padding: 18,
            borderRadius: 10,
            backgroundColor: '#F0FDF4',
            border: '1px solid #86EFAC',
          }}
        >
          <div style={{ fontSize: 11, fontWeight: 800, color: '#166534', letterSpacing: 0.5 }}>
            {t('FROM THE SEERAH', 'سیرتِ مبارکہ سے', 'من السيرة النبوية', 'Seerat-e-Mubaraka se')} ({propheticContext.historicalParallel.yearHijriOrGregorian})
          </div>
          <h3 style={{ fontSize: 17, fontWeight: 800, color: '#111827', margin: '6px 0 4px' }}>
            {propheticContext.historicalParallel.eventTitle}
          </h3>
          <p style={{ fontSize: 13, color: '#374151', margin: '4px 0 8px', lineHeight: 1.5 }}>
            {propheticContext.historicalParallel.whatActuallyHappened}
          </p>
          <div style={{ fontSize: 12, color: '#047857', fontWeight: 600, marginBottom: 10 }}>
            {t('How the Prophet ﷺ responded:', 'نبی کریم ﷺ کا طرزِ عمل:', 'كيف تصرف النبي ﷺ:', 'Nabi Kareem ﷺ ka tarz-e-amal:')} {propheticContext.historicalParallel.propheticReaction}
          </div>

          {/* Guardrail Disclaimer */}
          <div
            style={{
              backgroundColor: '#FEF3C7',
              padding: 8,
              borderRadius: 6,
              fontSize: 11,
              color: '#92400E',
              fontWeight: 600,
              marginBottom: 10,
            }}
          >
            {propheticContext.theologicalGuardrailDisclaimer}
          </div>

          {/* Character Principle & Amal */}
          <div style={{ fontSize: 13, color: '#14532D' }}>
            <strong>{t('Character Principle:', 'خلقی اصول:', 'المبدأ الأخلاقي:', 'Character Principle:')}</strong> {propheticContext.characterPrinciple.virtueName} —{' '}
            {propheticContext.characterPrinciple.practicalTakeaway}
          </div>
          <div style={{ marginTop: 8, fontSize: 12, color: '#166534', fontWeight: 700 }}>
            {t('Suggested Action:', 'تجویز کردہ عمل:', 'العمل المقترح:', 'Tajweez Karda Amal:')} {propheticContext.optionalAmalAction}
          </div>
        </div>
      )}
    </div>
  );
};
