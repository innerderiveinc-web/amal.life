import React, { useState, useEffect, useMemo, memo } from 'react';
import { useLanguage } from '../../context/LanguageContext';
import { showAmalToast } from '../Toast';
import { TahajjudCalculationGrid } from './TahajjudCalculationGrid';
import { TahajjudSunnahGuide } from './TahajjudSunnahGuide';

export interface TahajjudSmartHubProps {
  maghribTime: string; // "HH:MM"
  fajrTime: string; // "HH:MM"
  qiyamThirdTime: string; // "HH:MM"
  midnightTime: string; // "HH:MM"
  cityName: string;
}

const TahajjudSmartHubInner: React.FC<TahajjudSmartHubProps> = ({
  maghribTime,
  fajrTime,
  qiyamThirdTime,
  midnightTime,
  cityName,
}) => {
  const { t } = useLanguage();
  const [now, setNow] = useState<Date>(() => new Date());
  const [showGuide, setShowGuide] = useState(false);
  const [isPlayingAlarmTest, setIsPlayingAlarmTest] = useState(false);

  // Update clock every 30 seconds
  useEffect(() => {
    const timer = setInterval(() => setNow(new Date()), 30000);
    return () => clearInterval(timer);
  }, []);

  // Parse "HH:MM" into minutes from midnight
  const parseTimeToMinutes = (timeStr: string): number => {
    const parts = (timeStr || '00:00').split(':').map(Number);
    return (parts[0] ?? 0) * 60 + (parts[1] ?? 0);
  };

  // Convert minutes from midnight to 12-hour AM/PM string
  const formatMinutesTo12Hour = (totalMinutes: number): string => {
    const norm = (((totalMinutes % 1440) + 1440) % 1440);
    const hours24 = Math.floor(norm / 60);
    const mins = norm % 60;
    const period = hours24 >= 12 ? 'PM' : 'AM';
    const hours12 = hours24 % 12 || 12;
    return `${hours12}:${String(mins).padStart(2, '0')} ${period}`;
  };

  // Status & Countdown Calculation
  const calculation = useMemo(() => {
    const currentMins = now.getHours() * 60 + now.getMinutes();
    const maghribMins = parseTimeToMinutes(maghribTime);
    const fajrMins = parseTimeToMinutes(fajrTime);
    const qiyamMins = parseTimeToMinutes(qiyamThirdTime);
    const midnightMins = parseTimeToMinutes(midnightTime);

    // Total night duration (Maghrib to next morning's Fajr)
    const nightDurationMins = (fajrMins + 1440 - maghribMins) % 1440;

    let isActive = false;
    let isUpcoming = false;
    let diffMinutes = 0;

    // The Tahajjud window runs from qiyam (last third of the night) to
    // Fajr and may cross midnight. Outside the window the countdown is
    // always to the NEXT occurrence of qiyam — including daytime hours
    // after Fajr (e.g. 11:38 AM with qiyam at 1:23 AM counts to tonight,
    // never 0).
    const windowCrossesMidnight = qiyamMins >= fajrMins;
    const inWindow = windowCrossesMidnight
      ? currentMins >= qiyamMins || currentMins < fajrMins
      : currentMins >= qiyamMins && currentMins < fajrMins;
    if (inWindow) {
      isActive = true;
      diffMinutes = (fajrMins - currentMins + 1440) % 1440;
    } else {
      isUpcoming = true;
      diffMinutes = (qiyamMins - currentMins + 1440) % 1440;
    }

    const diffHours = Math.floor(diffMinutes / 60);
    const diffMinsRemainder = diffMinutes % 60;
    const formattedDiff = `${diffHours > 0 ? `${diffHours} گھنٹے ` : ''}${diffMinsRemainder} منٹ`;
    const formattedDiffEn = `${diffHours > 0 ? `${diffHours}h ` : ''}${diffMinsRemainder}m`;
    const formattedDiffAr = `${diffHours > 0 ? `${diffHours} ساعة ` : ''}${diffMinsRemainder} دقيقة`;
    const formattedDiffRoman = `${diffHours > 0 ? `${diffHours} ghante ` : ''}${diffMinsRemainder} minute`;

    return {
      isActive,
      isUpcoming,
      diffMinutes,
      formattedDiff,
      formattedDiffEn,
      formattedDiffAr,
      formattedDiffRoman,
      nightDurationHours: (nightDurationMins / 60).toFixed(1),
      qiyam12h: formatMinutesTo12Hour(qiyamMins),
      fajr12h: formatMinutesTo12Hour(fajrMins),
      midnight12h: formatMinutesTo12Hour(midnightMins),
      maghrib12h: formatMinutesTo12Hour(maghribMins),
    };
  }, [now, maghribTime, fajrTime, qiyamThirdTime, midnightTime]);

  // Gentle Tahajjud Alarm Tone Synth
  const playTahajjudChime = () => {
    if (typeof window === 'undefined') return;
    try {
      setIsPlayingAlarmTest(true);
      const AudioCtx = window.AudioContext || window.webkitAudioContext;
      if (AudioCtx) {
        const ctx = new AudioCtx();
        const freqs = [293.66, 369.99, 440.0, 587.33];
        freqs.forEach((freq, idx) => {
          const osc = ctx.createOscillator();
          const gain = ctx.createGain();
          osc.type = 'sine';
          osc.frequency.setValueAtTime(freq, ctx.currentTime + idx * 0.22);
          gain.gain.setValueAtTime(0, ctx.currentTime + idx * 0.22);
          gain.gain.linearRampToValueAtTime(0.08, ctx.currentTime + idx * 0.22 + 0.04);
          gain.gain.exponentialRampToValueAtTime(0.001, ctx.currentTime + idx * 0.22 + 0.55);
          osc.connect(gain);
          gain.connect(ctx.destination);
          osc.start(ctx.currentTime + idx * 0.22);
          osc.stop(ctx.currentTime + idx * 0.22 + 0.55);
        });
        setTimeout(() => setIsPlayingAlarmTest(false), 1600);
      }
    } catch {
      setIsPlayingAlarmTest(false);
    }
  };

  // Download Calendar ICS Alarm for phone
  const handleDownloadICS = () => {
    const [qH, qM] = (qiyamThirdTime || '02:30').split(':').map(Number);
    const d = new Date();
    d.setHours(qH ?? 2, qM ?? 30, 0, 0);
    // Next occurrence: if today's qiyam time has already passed, use tomorrow.
    if (d.getTime() <= now.getTime()) {
      d.setDate(d.getDate() + 1);
    }
    const end = new Date(d.getTime() + 60 * 60 * 1000);

    const pad = (n: number) => String(n).padStart(2, '0');
    const fmt = (x: Date) =>
      `${x.getFullYear()}${pad(x.getMonth() + 1)}${pad(x.getDate())}T${pad(x.getHours())}${pad(x.getMinutes())}00`;
    const startStr = fmt(d);
    const endStr = fmt(end);

    const icsContent = [
      'BEGIN:VCALENDAR',
      'VERSION:2.0',
      'PRODID:-//AMAL OS//Tahajjud Calculator//EN',
      'BEGIN:VEVENT',
      `SUMMARY:Tahajjud & Sulus al-Akhir (${cityName})`,
      `DESCRIPTION:Sacred Last Third of the Night has begun in ${cityName}. Hadith Qudsi: Allah descends to the lowest heaven offering forgiveness and answering prayers (Sahih al-Bukhari 1145).`,
      `DTSTART:${startStr}`,
      `DTEND:${endStr}`,
      'BEGIN:VALARM',
      'TRIGGER:-PT15M',
      'ACTION:DISPLAY',
      'DESCRIPTION:Tahajjud begins in 15 minutes. Prepare with gentle Sunnah wudu and miswak.',
      'END:VALARM',
      'END:VEVENT',
      'END:VCALENDAR',
    ].join('\r\n');

    const blob = new Blob([icsContent], { type: 'text/calendar;charset=utf-8' });
    const link = document.createElement('a');
    link.href = URL.createObjectURL(blob);
    link.download = `tahajjud-${cityName.toLowerCase().replace(/\s+/g, '-')}.ics`;
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
    showAmalToast(
      t(
        'Tahajjud alarm calendar event downloaded! Open to add to your mobile calendar.',
        'تہجد الارم کا کیلنڈر ایونٹ ڈاؤنلوڈ ہو گیا۔ اپنے موبائل کیلنڈر میں شامل کریں۔',
        'تم تنزيل موعد منبه صلاة التهجد! افتحه لإضافته إلى تقويم هاتفك.',
        'Tahajjud alarm calendar event download ho gaya! Mobile calendar mein add karein.'
      ),
      'success'
    );
  };

  return (
    <div
      style={{
        marginTop: 24,
        background: calculation.isActive
          ? 'linear-gradient(135deg, #064E3B 0%, #022C22 100%)'
          : 'linear-gradient(135deg, #0F172A 0%, #020617 100%)',
        borderRadius: 16,
        padding: '24px 28px',
        color: '#FFFFFF',
        boxShadow: calculation.isActive
          ? '0 10px 25px -5px rgba(16,185,129,0.3), 0 0 0 1px #34D399'
          : '0 4px 14px rgba(0,0,0,0.2)',
        position: 'relative',
        overflow: 'hidden',
      }}
    >
      {/* Decorative Starry Glow Overlay */}
      <div
        style={{
          position: 'absolute',
          top: -40,
          right: -40,
          width: 180,
          height: 180,
          borderRadius: '50%',
          backgroundColor: calculation.isActive ? 'rgba(52, 211, 153, 0.15)' : 'rgba(56, 189, 248, 0.1)',
          filter: 'blur(30px)',
          pointerEvents: 'none',
        }}
      />

      {/* Header & Status Indicator */}
      <div
        style={{
          display: 'flex',
          justifyContent: 'space-between',
          alignItems: 'flex-start',
          flexWrap: 'wrap',
          gap: 16,
          marginBottom: 18,
        }}
      >
        <div>
          <div style={{ display: 'flex', alignItems: 'center', gap: 8, marginBottom: 6 }}>
            <span style={{ fontSize: 24 }}>🌙</span>
            <span
              style={{
                fontSize: 11,
                fontWeight: 800,
                padding: '3px 10px',
                borderRadius: 12,
                backgroundColor: calculation.isActive ? '#10B981' : '#334155',
                color: '#FFFFFF',
                letterSpacing: 0.5,
              }}
            >
              {calculation.isActive ? '✨ GOLDEN HOURS ACTIVE NOW' : 'TAHAJJUD & SULUS AL-AKHIR'}
            </span>
            <span style={{ fontSize: 12, opacity: 0.75 }}>• {cityName}</span>
          </div>

          <h2
            style={{
              margin: 0,
              fontSize: 22,
              fontWeight: 900,
              color: calculation.isActive ? '#A7F3D0' : '#F8FAFC',
            }}
          >
            {t(
              'Sacred Last Third of the Night & Tahajjud',
              'رات کا آخری تہائی حصہ و نمازِ تہجد',
              'الثلث الأخير من الليل وصلاة التهجد المباركة',
              'Raat ka Aakhri Tehai Hissa o Namaz-e-Tahajjud'
            )}
          </h2>
        </div>

        {/* Action Buttons: Alarm Preview, ICS & Guide Toggle */}
        <div style={{ display: 'flex', alignItems: 'center', gap: 8, flexWrap: 'wrap' }}>
          <button
            type="button"
            onClick={playTahajjudChime}
            disabled={isPlayingAlarmTest}
            style={{
              padding: '6px 12px',
              borderRadius: 8,
              backgroundColor: 'rgba(255, 255, 255, 0.12)',
              border: '1px solid rgba(255, 255, 255, 0.2)',
              color: '#FDE68A',
              fontSize: 12,
              fontWeight: 700,
              cursor: 'pointer',
              display: 'flex',
              alignItems: 'center',
              gap: 5,
            }}
            title={
              isPlayingAlarmTest
                ? t('Chime is already playing', 'چائم پہلے سے بج رہا ہے', 'التنبيه يعمل بالفعل', 'Chime pehle se baj raha hai')
                : t('Play gentle wake-up chime', 'دھیمی چائم سنیں', 'تشغيل تنبيه لطيف', 'Dheemi chime sunein')
            }
          >
            <span>{isPlayingAlarmTest ? '🔊' : '🔔'}</span>
            <span>
              {isPlayingAlarmTest
                ? t('Playing...', 'بج رہا ہے...', 'جارٍ التشغيل...', 'Baj raha hai...')
                : t('Test Chime', 'چائم سنیں', 'تجربة التنبيه', 'Chime Sunein')}
            </span>
          </button>

          <button
            type="button"
            onClick={handleDownloadICS}
            style={{
              padding: '6px 12px',
              borderRadius: 8,
              backgroundColor: calculation.isActive ? '#10B981' : '#059669',
              border: 'none',
              color: '#FFFFFF',
              fontSize: 12,
              fontWeight: 700,
              cursor: 'pointer',
              display: 'flex',
              alignItems: 'center',
              gap: 5,
              boxShadow: '0 2px 6px rgba(0,0,0,0.2)',
            }}
            title="Download ICS reminder for mobile calendar"
          >
            <span>⏰</span>
            <span>{t('Set Alarm (ICS)', 'الارم سیٹ کریں', 'ضبط المنبه في التقويم', 'Alarm Set Karein (ICS)')}</span>
          </button>

          <button
            type="button"
            onClick={() => setShowGuide(!showGuide)}
            style={{
              padding: '6px 12px',
              borderRadius: 8,
              backgroundColor: showGuide ? '#FEF3C7' : 'rgba(255, 255, 255, 0.1)',
              border: '1px solid rgba(255, 255, 255, 0.15)',
              color: showGuide ? '#92400E' : '#FFFFFF',
              fontSize: 12,
              fontWeight: 700,
              cursor: 'pointer',
              display: 'flex',
              alignItems: 'center',
              gap: 5,
            }}
          >
            <span>📖</span>
            <span>
              {showGuide
                ? t('Close Guide ▲', 'طریقہ بند کریں ▲', 'إغلاق الدليل ▲', 'Tariqa Band Karein ▲')
                : t('Sunnah Guide ▼', 'مسنون طریقہ ▼', 'الدليل المسنون ▼', 'Sunnah Tariqa ▼')}
            </span>
          </button>
        </div>
      </div>

      {/* Main Countdown & Window Grid */}
      <TahajjudCalculationGrid calculation={calculation} />

      {/* Sunnah Guide & Hadith Qudsi */}
      <TahajjudSunnahGuide showGuide={showGuide} />
    </div>
  );
};

/** Memoized export — skips re-render when prayer times haven't changed */
export const TahajjudSmartHub = memo(TahajjudSmartHubInner);
