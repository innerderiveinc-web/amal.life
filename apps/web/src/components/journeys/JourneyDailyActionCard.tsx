import React from 'react';
import { AmalTheme } from '@amal/ui';
import { verifyContentCitation, SanadVerificationReport } from '../../lib/authenticity-pipeline';
import { useLanguage } from '../../context/LanguageContext';

export interface JourneyDayPlan {
  day: number;
  phase: number;
  phaseName: string;
  phaseNameRomanUrdu?: string;
  title: string;
  titleRomanUrdu?: string;
  action: string;
  actionRomanUrdu?: string;
  evidence?: {
    text: string;
    reference: string;
  };
  reflectionPrompt?: string;
  reflectionPromptRomanUrdu?: string;
}

export interface JourneyDailyActionCardProps {
  selectedDay: number;
  selectedDayPlan: JourneyDayPlan;
  isDayDone: boolean;
  reflectionText: string;
  totalDays: number;
  onReflectionChange: (text: string) => void;
  onToggleDayComplete: (dayNum: number) => void;
  onSelectDay: (dayNum: number) => void;
  onVerifySanad: (report: SanadVerificationReport) => void;
  t: (en: string, ur?: string, ar?: string, roman?: string) => string;
}

export const JourneyDailyActionCard: React.FC<JourneyDailyActionCardProps> = ({
  selectedDay,
  selectedDayPlan,
  isDayDone,
  reflectionText,
  totalDays,
  onReflectionChange,
  onToggleDayComplete,
  onSelectDay,
  onVerifySanad,
  t,
}) => {
  const { isRomanUrdu } = useLanguage();
  const displayPhaseName =
    isRomanUrdu && selectedDayPlan.phaseNameRomanUrdu
      ? selectedDayPlan.phaseNameRomanUrdu
      : selectedDayPlan.phaseName;
  const displayTitle =
    isRomanUrdu && selectedDayPlan.titleRomanUrdu
      ? selectedDayPlan.titleRomanUrdu
      : selectedDayPlan.title;
  const displayAction =
    isRomanUrdu && selectedDayPlan.actionRomanUrdu
      ? selectedDayPlan.actionRomanUrdu
      : selectedDayPlan.action;
  const displayReflection =
    isRomanUrdu && selectedDayPlan.reflectionPromptRomanUrdu
      ? selectedDayPlan.reflectionPromptRomanUrdu
      : selectedDayPlan.reflectionPrompt;
  return (
    <div
      style={{
        backgroundColor: isDayDone ? '#F0FDF4' : '#F9FAFB',
        border: `1px solid ${isDayDone ? '#BBF7D0' : '#E5E7EB'}`,
        borderRadius: 14,
        padding: 20,
      }}
    >
      <div
        style={{
          display: 'flex',
          justifyContent: 'space-between',
          alignItems: 'center',
          flexWrap: 'wrap',
          gap: 8,
          marginBottom: 10,
        }}
      >
        <div>
          <span
            style={{
              fontSize: 11,
              fontWeight: 700,
              color: AmalTheme.colors.primary,
              textTransform: 'uppercase',
              letterSpacing: 0.5,
            }}
          >
            {t('DAY', 'دن', 'اليوم', 'Din')} {selectedDay} · {displayPhaseName}
          </span>
          <h4 style={{ fontSize: 17, fontWeight: 800, margin: '4px 0 0', color: '#111827' }}>
            {displayTitle}
          </h4>
        </div>

        {isDayDone && (
          <span
            style={{
              backgroundColor: '#DCFCE7',
              color: '#166534',
              padding: '4px 10px',
              borderRadius: 8,
              fontSize: 12,
              fontWeight: 700,
            }}
          >
            ✓ {t('Completed for this Day', 'اس دن کا عمل مکمل', 'اكتمل عمل هذا اليوم', 'Is din ka amal mukammal')}
          </span>
        )}
      </div>

      {/* Micro-Action */}
      <div style={{ marginBottom: 14 }}>
        <div style={{ fontSize: 12, fontWeight: 700, color: '#374151', marginBottom: 4 }}>
          {t(
            "Today's Sunnah Action Step:",
            'آج کا مسنون عمل:',
            'الخطوة العملية المسنونة لليوم:',
            'Aaj ka masnoon amal:'
          )}
        </div>
        <p
          style={{
            fontSize: 14,
            color: '#1F2937',
            lineHeight: 1.6,
            margin: 0,
            fontWeight: 500,
          }}
        >
          {displayAction}
        </p>
      </div>

      {/* Hadith / Quran Evidence */}
      {selectedDayPlan.evidence && (
        <div
          style={{
            backgroundColor: '#FFFFFF',
            border: '1px solid #E5E7EB',
            borderLeft: `4px solid ${AmalTheme.colors.primary}`,
            borderRadius: 8,
            padding: '12px 14px',
            marginBottom: 16,
          }}
        >
          <div
            style={{
              fontSize: 11,
              fontWeight: 700,
              color: AmalTheme.colors.primary,
              marginBottom: 4,
            }}
          >
            {t(
              'PROPHETIC EVIDENCE / HADITH',
              'حدیث مبارکہ / سند',
              'الدليل من الحديث الشريف / السند',
              'Hadith Mubarakah / Sanad'
            )}
          </div>
          <p
            style={{
              fontSize: 13,
              color: '#374151',
              fontStyle: 'italic',
              margin: '0 0 6px',
              lineHeight: 1.5,
            }}
          >
            "{selectedDayPlan.evidence.text}"
          </p>
          <div
            style={{
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'space-between',
              marginTop: 4,
              flexWrap: 'wrap',
              gap: 6,
            }}
          >
            <span style={{ fontSize: 11, color: '#6B7280', fontWeight: 600 }}>
              — {selectedDayPlan.evidence.reference}
            </span>
            <button
              type="button"
              onClick={() => {
                const rep = verifyContentCitation(selectedDayPlan.evidence!.reference);
                onVerifySanad(rep);
              }}
              style={{
                padding: '2px 8px',
                borderRadius: 6,
                border: '1px solid #10B981',
                backgroundColor: '#ECFDF5',
                fontSize: 10,
                fontWeight: 800,
                color: '#065F46',
                cursor: 'pointer',
                display: 'flex',
                alignItems: 'center',
                gap: 3,
              }}
              title={t(
                'View Authenticity & Sanad Certificate',
                'تحقیق و سندِ روایت دیکھیں',
                'عرض شهادة التحقيق والسند',
                'Tehqeeq wa Sanad-e-Riwayat Dekhein'
              )}
            >
              <span>✓</span>
              <span>{t('Sanad Verified', 'مستند سند', 'سند صحيح معتمد', 'Mustanad Sanad')}</span>
            </button>
          </div>
        </div>
      )}

      {/* Muhasabah / Reflection Prompt */}
      {selectedDayPlan.reflectionPrompt && (
        <div style={{ marginBottom: 16 }}>
          <div style={{ fontSize: 12, fontWeight: 600, color: '#4B5563', marginBottom: 4 }}>
            💭{' '}
            {t(
              'Daily Muhasabah (Reflection):',
              'روزانہ کا محاسبہ:',
              'المحاسبة اليومية (التأمل):',
              'Rozana ka Muhasabah (Reflection):'
            )}
          </div>
          <p
            style={{
              fontSize: 13,
              color: '#6B7280',
              margin: '0 0 8px',
              fontStyle: 'italic',
            }}
          >
            {displayReflection}
          </p>
          <input
            type="text"
            placeholder={t(
              'Optional: Record a short personal reflection for this day...',
              'اختیاری: اس دن کا اپنا تاثر یا محاسبہ درج کریں...',
              'اختياري: سجّل تأملك ومحاسبتك لهذا اليوم...',
              'Ikhtiyari: Is din ka apna taasur ya muhasabah darj karein...'
            )}
            value={reflectionText}
            onChange={(e) => onReflectionChange(e.target.value)}
            style={{
              width: '100%',
              padding: '8px 12px',
              borderRadius: 8,
              border: '1px solid #D1D5DB',
              fontSize: 13,
              boxSizing: 'border-box',
              backgroundColor: '#FFFFFF',
            }}
          />
        </div>
      )}

      {/* Completion Action Button */}
      <div style={{ display: 'flex', alignItems: 'center', gap: 12 }}>
        <button
          onClick={() => onToggleDayComplete(selectedDay)}
          style={{
            backgroundColor: isDayDone ? '#F3F4F6' : AmalTheme.colors.primary,
            color: isDayDone ? '#4B5563' : '#FFFFFF',
            border: isDayDone ? '1px solid #D1D5DB' : 'none',
            borderRadius: 10,
            padding: '12px 20px',
            fontWeight: 700,
            fontSize: 14,
            cursor: 'pointer',
            display: 'flex',
            alignItems: 'center',
            gap: 8,
            transition: 'all 0.15s ease',
          }}
        >
          {isDayDone ? (
            <>
              <span>✓</span>{' '}
              {t(
                `Day ${selectedDay} Completed · Click to Undo`,
                `دن ${selectedDay} مکمل ہے · منسوخ کرنے کے لیے کلک کریں`,
                `اليوم ${selectedDay} مكتمل · اضغط للتراجع`,
                `Din ${selectedDay} Mukammal · Undo karne ke liye click karein`
              )}
            </>
          ) : (
            <>
              <span>✓</span>{' '}
              {t(
                `Mark Day ${selectedDay} Completed (Amal Done)`,
                `دن ${selectedDay} کا عمل مکمل نشان زد کریں`,
                `تحديد اليوم ${selectedDay} كمكتمل (تم العمل)`,
                `Din ${selectedDay} ka amal mukammal nishan zad karein`
              )}
            </>
          )}
        </button>

        {/* Navigation between days */}
        <div style={{ display: 'flex', gap: 6 }}>
          <button
            disabled={selectedDay <= 1}
            onClick={() => onSelectDay(selectedDay - 1)}
            style={{
              padding: '8px 12px',
              borderRadius: 8,
              backgroundColor: '#FFFFFF',
              border: '1px solid #D1D5DB',
              fontSize: 12,
              fontWeight: 600,
              cursor: selectedDay <= 1 ? 'not-allowed' : 'pointer',
              opacity: selectedDay <= 1 ? 0.5 : 1,
            }}
          >
            ← {t('Prev Day', 'پچھلا دن', 'اليوم السابق', 'Pichla Din')}
          </button>
          <button
            disabled={selectedDay >= totalDays}
            onClick={() => onSelectDay(selectedDay + 1)}
            style={{
              padding: '8px 12px',
              borderRadius: 8,
              backgroundColor: '#FFFFFF',
              border: '1px solid #D1D5DB',
              fontSize: 12,
              fontWeight: 600,
              cursor: selectedDay >= totalDays ? 'not-allowed' : 'pointer',
              opacity: selectedDay >= totalDays ? 0.5 : 1,
            }}
          >
            {t('Next Day', 'اگلا دن', 'اليوم التالي', 'Agla Din')} →
          </button>
        </div>
      </div>
    </div>
  );
};
