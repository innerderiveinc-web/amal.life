import React, { useState, useEffect } from 'react';
import { useLanguage } from '../../context/LanguageContext';
import { CelebrationRipple } from '../ui/CelebrationRipple';

interface IstiqamahData {
  streak: number;
  lastDate: string;
  prayers: {
    fajr: boolean;
    dhuhr: boolean;
    asr: boolean;
    maghrib: boolean;
    isha: boolean;
  };
}

interface MamoolIstiqamahStreakProps {
  isUrdu?: boolean;
}

export const MamoolIstiqamahStreak: React.FC<MamoolIstiqamahStreakProps> = () => {
  const { t, isUrdu, isArabic, isRomanUrdu } = useLanguage();
  const [data, setData] = useState<IstiqamahData>({
    streak: 0,
    lastDate: '',
    prayers: { fajr: false, dhuhr: false, asr: false, maghrib: false, isha: false },
  });
  const [isExpanded, setIsExpanded] = useState(false);
  const [hasMounted, setHasMounted] = useState(false);
  const [celebrating, setCelebrating] = useState(false);

  useEffect(() => {
    setHasMounted(true);
    if (typeof window === 'undefined') return;

    const todayStr = new Date().toISOString().split('T')[0] || '';
    // Fresh users start at 0. A streak only exists once a prayer has
    // actually been logged (amal_istiqamah_last_date is set at that point);
    // a stored count with no last-logged date is the old seeded default
    // and is not shown as the user's own progress.
    const lastDate = localStorage.getItem('amal_istiqamah_last_date') || '';
    const savedStreak = lastDate
      ? parseInt(localStorage.getItem('amal_istiqamah_streak') || '0', 10)
      : 0;
    const savedPrayers = localStorage.getItem(`amal_prayers_${todayStr}`);

    let currentStreak = Number.isNaN(savedStreak) ? 0 : savedStreak;
    if (lastDate && lastDate !== todayStr) {
      const yesterday = new Date();
      yesterday.setDate(yesterday.getDate() - 1);
      const yesterdayStr = yesterday.toISOString().split('T')[0] || '';

      if (lastDate !== yesterdayStr) {
        currentStreak = 0;
      }
    }

    const prayers = savedPrayers
      ? JSON.parse(savedPrayers)
      : { fajr: false, dhuhr: false, asr: false, maghrib: false, isha: false };

    setData({
      streak: currentStreak,
      lastDate: todayStr,
      prayers,
    });
  }, []);

  const togglePrayer = (prayerKey: keyof IstiqamahData['prayers']) => {
    if (typeof window === 'undefined') return;

    const todayStr = new Date().toISOString().split('T')[0] || '';
    const isActivating = !data.prayers[prayerKey];
    const updatedPrayers = { ...data.prayers, [prayerKey]: isActivating };

    if (isActivating) {
      setCelebrating(true);
    }

    let newStreak = data.streak;
    const lastDate = localStorage.getItem('amal_istiqamah_last_date') || '';

    if (lastDate !== todayStr) {
      const yesterday = new Date();
      yesterday.setDate(yesterday.getDate() - 1);
      const yesterdayStr = yesterday.toISOString().split('T')[0] || '';
      if (lastDate === yesterdayStr && newStreak > 0) {
        newStreak += 1;
      } else {
        // First prayer ever logged (or first after a gap): day 1 starts now,
        // earned by this action rather than seeded in advance.
        newStreak = 1;
      }
      localStorage.setItem('amal_istiqamah_streak', newStreak.toString());
      localStorage.setItem('amal_istiqamah_last_date', todayStr);
    }

    localStorage.setItem(`amal_prayers_${todayStr}`, JSON.stringify(updatedPrayers));

    setData({
      streak: newStreak,
      lastDate: todayStr,
      prayers: updatedPrayers,
    });
  };

  if (!hasMounted) return null;

  const completedCount = Object.values(data.prayers).filter(Boolean).length;
  const isAllCompleted = completedCount === 5;

  const PRAYER_BUTTONS: { key: keyof IstiqamahData['prayers']; label: string }[] = [
    { key: 'fajr', label: t('Fajr', 'فجر', 'الفجر', 'Fajr') },
    { key: 'dhuhr', label: t('Dhuhr', 'ظہر', 'الظهر', 'Dhuhr') },
    { key: 'asr', label: t('Asr', 'عصر', 'العصر', 'Asr') },
    { key: 'maghrib', label: t('Maghrib', 'مغرب', 'المغرب', 'Maghrib') },
    { key: 'isha', label: t('Isha', 'عشاء', 'العشاء', 'Isha') },
  ];

  return (
    <div
      className="amal-ambient-card"
      style={{
        position: 'relative',
        borderRadius: 16,
        padding: '14px 18px',
        marginTop: 14,
        marginBottom: 8,
        overflow: 'hidden',
      }}
    >
      <CelebrationRipple active={celebrating} onComplete={() => setCelebrating(false)} />
      <div
        style={{
          display: 'flex',
          justifyContent: 'space-between',
          alignItems: 'center',
          flexWrap: 'wrap',
          gap: 10,
        }}
      >
        {/* Left: Streak & Habit info */}
        <div style={{ display: 'flex', alignItems: 'center', gap: 10 }}>
          <div
            style={{
              width: 38,
              height: 38,
              borderRadius: 10,
              backgroundColor: isAllCompleted ? '#DCFCE7' : '#FEF3C7',
              border: `1px solid ${isAllCompleted ? '#86EFAC' : '#FDE68A'}`,
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              fontSize: 18,
            }}
          >
            {isAllCompleted ? '✓' : data.streak > 0 ? '●' : '○'}
          </div>

          <div>
            <div style={{ display: 'flex', alignItems: 'center', gap: 6 }}>
              <span style={{ fontSize: 13, fontWeight: 800, color: '#0F172A' }}>
                {data.streak > 0
                  ? t(
                      `${data.streak}-Day Istiqamah Streak`,
                      `${data.streak} روزہ مسلسل استقامت`,
                      `سلسلة الاستقامة: ${data.streak} أيام`,
                      `${data.streak} Din Istiqamah Streak`
                    )
                  : t(
                      'Start your Istiqamah today',
                      'آج سے استقامت کا آغاز کریں',
                      'ابدأ الاستقامة من اليوم',
                      'Aaj se Istiqamah ka aaghaz karein'
                    )}
              </span>
              <span
                style={{
                  fontSize: 10,
                  fontWeight: 700,
                  backgroundColor: completedCount > 0 ? '#ECFDF5' : '#F1F5F9',
                  color: completedCount > 0 ? '#047857' : '#64748B',
                  padding: '2px 7px',
                  borderRadius: 12,
                  border: `1px solid ${completedCount > 0 ? '#A7F3D0' : '#CBD5E1'}`,
                }}
              >
                {completedCount}/5 {t('Prayers Logged', 'نمازیں ادا', 'صلوات مؤداة', 'Namazein Ada')}
              </span>
            </div>
            <div style={{ fontSize: 11, color: '#64748B', marginTop: 2 }}>
              {t(
                'Consistency is most beloved to Allah — 1-tap prayer accountability',
                '«أَحَبُّ الأَعْمَالِ إِلَى اللَّهِ أَدْوَمُهَا وَإِنْ قَلَّ» — روزانہ کی مسلسل بندگی',
                '«أحب الأعمال إلى الله أدومها وإن قل» — محاسبة الصلوات اليومية',
                'Allah ko wo amal mehboob hai jo daaimi ho — Rozmarrah namaz ki pabandi'
              )}
            </div>
          </div>
        </div>

        {/* Right: Quick toggle drawer button */}
        <button
          onClick={() => setIsExpanded(!isExpanded)}
          style={{
            fontSize: 11.5,
            fontWeight: 700,
            color: '#065F46',
            backgroundColor: '#ECFDF5',
            border: '1px solid #A7F3D0',
            padding: '5px 12px',
            borderRadius: 8,
            cursor: 'pointer',
            display: 'flex',
            alignItems: 'center',
            gap: 5,
            transition: 'all 0.15s ease',
          }}
        >
          <span>{isExpanded ? '▲' : '▼'}</span>
          <span>
            {isExpanded
              ? t('Hide Checklist', 'مختصر کریں', 'إخفاء القائمة', 'Mukhtasar Karein')
              : t('Log Daily Prayers', 'روزانہ نماز چیک لسٹ', 'تسجيل الصلوات اليومية', 'Rozana Namaz Checklist')}
          </span>
        </button>
      </div>

      {/* Expandable 5-Prayer Checklist */}
      {isExpanded && (
        <div
          style={{
            marginTop: 12,
            paddingTop: 12,
            borderTop: '1px dashed #CBD5E1',
            display: 'flex',
            gap: 8,
            flexWrap: 'wrap',
          }}
        >
          {PRAYER_BUTTONS.map((p) => {
            const isDone = data.prayers[p.key];
            return (
              <button
                key={p.key}
                onClick={() => togglePrayer(p.key)}
                className="amal-pressable"
                style={{
                  flex: '1 1 70px',
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                  gap: 6,
                  padding: '8px 10px',
                  borderRadius: 12,
                  fontSize: 12,
                  fontWeight: 700,
                  cursor: 'pointer',
                  backgroundColor: isDone ? '#065F46' : '#FFFFFF',
                  color: isDone ? '#FFFFFF' : '#334155',
                  border: isDone ? '1.5px solid #065F46' : '1px solid #CBD5E1',
                  boxShadow: isDone ? '0 4px 12px rgba(6, 95, 70, 0.22)' : '0 1px 3px rgba(0, 0, 0, 0.02)',
                  transition: 'all 0.18s cubic-bezier(0.16, 1, 0.3, 1)',
                }}
              >
                <span>{isDone ? '✓' : '○'}</span>
                <span>{p.label}</span>
              </button>
            );
          })}
        </div>
      )}
    </div>
  );
};
