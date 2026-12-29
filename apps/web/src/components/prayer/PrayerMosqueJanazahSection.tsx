import React from 'react';
import { LocalMosqueSettings } from '../../lib/prayer-utils';

interface PrayerMosqueJanazahSectionProps {
  mosqueSettings: LocalMosqueSettings;
  prayerTimes: any;
  onOpenMosqueModal: () => void;
  t: (en: string, ur?: string, ar?: string, roman?: string) => string;
}

export function PrayerMosqueJanazahSection({
  mosqueSettings,
  prayerTimes,
  onOpenMosqueModal,
  t,
}: PrayerMosqueJanazahSectionProps) {
  const addMins = (timeStr: string, mins: number) => {
    const parts = (timeStr || '00:00').split(':').map(Number);
    const h = parts[0] ?? 0;
    const m = parts[1] ?? 0;
    const total = h * 60 + m + mins;
    const newH = Math.floor(total / 60) % 24;
    const newM = total % 60;
    return `${String(newH).padStart(2, '0')}:${String(newM).padStart(2, '0')}`;
  };

  const mosquePrayerList = [
    {
      prayer: 'Fajr',
      adhanTime: prayerTimes.fajr,
      iqamahTime: addMins(prayerTimes.fajr, mosqueSettings.iqamahOffsets.fajr),
      offset: `+${mosqueSettings.iqamahOffsets.fajr}m`,
    },
    {
      prayer: 'Dhuhr',
      adhanTime: prayerTimes.dhuhr,
      iqamahTime: addMins(prayerTimes.dhuhr, mosqueSettings.iqamahOffsets.dhuhr),
      offset: `+${mosqueSettings.iqamahOffsets.dhuhr}m`,
    },
    {
      prayer: 'Asr',
      adhanTime: prayerTimes.asr,
      iqamahTime: addMins(prayerTimes.asr, mosqueSettings.iqamahOffsets.asr),
      offset: `+${mosqueSettings.iqamahOffsets.asr}m`,
    },
    {
      prayer: 'Maghrib',
      adhanTime: prayerTimes.maghrib,
      iqamahTime: addMins(prayerTimes.maghrib, mosqueSettings.iqamahOffsets.maghrib),
      offset: `+${mosqueSettings.iqamahOffsets.maghrib}m`,
    },
    {
      prayer: 'Isha',
      adhanTime: prayerTimes.isha,
      iqamahTime: addMins(prayerTimes.isha, mosqueSettings.iqamahOffsets.isha),
      offset: `+${mosqueSettings.iqamahOffsets.isha}m`,
    },
    {
      prayer: "Jumu'ah",
      adhanTime: prayerTimes.dhuhr,
      iqamahTime: mosqueSettings.iqamahOffsets.jumuah || '13:30',
      offset: t('your set time', 'آپ کا مقرر کردہ وقت', 'وقتك المضبوط', 'aap ka set kiya waqt'),
    },
  ];

  return (
    <div style={{ marginTop: 28 }}>
      {/* Mosque Iqamah Schedule */}
      <div
        style={{
          backgroundColor: '#FFFFFF',
          borderRadius: 12,
          padding: 24,
          border: '1px solid #E5E7EB',
        }}
      >
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: 14 }}>
          <div>
            <span
              style={{
                fontSize: 11,
                fontWeight: 800,
                color: '#15803D',
                letterSpacing: 1,
                textTransform: 'uppercase',
              }}
            >
              {t("JAMA'AT TIMES", 'جماعت کے اوقات', 'أوقات الجماعة', "JAMA'AT KE AUQAT")}
            </span>
            <h3 style={{ fontSize: 17, fontWeight: 800, color: '#1B4332', margin: '2px 0 0' }}>
              {mosqueSettings.configured && mosqueSettings.name
                ? mosqueSettings.name
                : t("Your Local Masjid Jama'at", 'آپ کی مقامی مسجد کی جماعت', 'جماعة مسجدك المحلي', 'Aap ki Muqami Masjid ki Jama\'at')}
            </h3>
          </div>
          <button
            onClick={onOpenMosqueModal}
            style={{
              fontSize: 12,
              backgroundColor: '#ECFDF5',
              color: '#065F46',
              border: '1px solid #A7F3D0',
              padding: '6px 12px',
              borderRadius: 8,
              fontWeight: 700,
              cursor: 'pointer',
              display: 'flex',
              alignItems: 'center',
              gap: 4,
            }}
          >
            <span>✏️</span>
            <span>
              {mosqueSettings.configured
                ? t('Customize Mosque', 'مسجد کی ترتیبات', 'تخصيص المسجد', 'Masjid ki Tarteebat')
                : t('Set My Masjid Times', 'میری مسجد کے اوقات سیٹ کریں', 'ضبط أوقات مسجدي', 'Meri Masjid ke Auqat Set Karein')}
            </span>
          </button>
        </div>

        {mosqueSettings.configured ? (
          <p style={{ fontSize: 13, color: '#4B5563', margin: '0 0 16px' }}>
            {t(
              "Jama'at (Iqamah) times below use the offsets you set for your masjid. Please confirm them against your masjid's own timetable, as Jama'at times follow the local masjid.",
              'نیچے جماعت (اقامت) کے اوقات آپ کے مقرر کردہ وقفوں سے بنے ہیں۔ براہ کرم اپنی مسجد کے نقشہ اوقات سے تصدیق کر لیں، کیونکہ جماعت کے اوقات مقامی مسجد کے مطابق ہوتے ہیں۔',
              'أوقات الجماعة (الإقامة) أدناه مبنية على الفوارق التي ضبطتها لمسجدك. يرجى التأكد منها من جدول مسجدك، فأوقات الجماعة تتبع المسجد المحلي.',
              "Neeche Jama'at (Iqamah) ke auqat aap ke set kiye hue waqfon se bane hain. Barah-e-karam apni masjid ke naqsha-e-auqat se tasdeeq kar lein, kyunke Jama'at ke auqat local masjid ke mutabiq hote hain."
            )}
          </p>
        ) : (
          <div style={{ padding: 14, borderRadius: 8, backgroundColor: '#FFFBEB', border: '1px solid #FDE68A', fontSize: 13, color: '#92400E', lineHeight: 1.6 }}>
            {t(
              "Jama'at times follow your local masjid, so no Jama'at/Iqamah times are shown until you set them. Tap 'Set My Masjid Times' and enter the offsets from your masjid's timetable.",
              "جماعت کے اوقات آپ کی مقامی مسجد کے مطابق ہوتے ہیں، اس لیے جب تک آپ خود سیٹ نہ کریں کوئی جماعت/اقامت وقت نہیں دکھایا جاتا۔ 'میری مسجد کے اوقات سیٹ کریں' دبائیں اور اپنی مسجد کے نقشہ اوقات کے مطابق وقفے درج کریں۔",
              "أوقات الجماعة تتبع مسجدك المحلي، لذا لا تُعرض أي أوقات جماعة/إقامة حتى تضبطها بنفسك. اضغط 'ضبط أوقات مسجدي' وأدخل الفوارق من جدول مسجدك.",
              "Jama'at ke auqat aap ki local masjid ke mutabiq hote hain, is liye jab tak aap khud set na karein koi Jama'at/Iqamah waqt nahi dikhaya jata. 'Meri Masjid ke Auqat Set Karein' dabayein aur apni masjid ke naqsha-e-auqat ke mutabiq waqfay darj karein."
            )}
          </div>
        )}

        {mosqueSettings.configured && (
        <div style={{ display: 'flex', flexDirection: 'column', gap: 8 }}>
          {mosquePrayerList.map((item, idx) => (
            <div
              key={idx}
              style={{
                display: 'flex',
                justifyContent: 'space-between',
                alignItems: 'center',
                padding: '8px 12px',
                borderRadius: 8,
                backgroundColor: '#F9FAFB',
                border: '1px solid #F3F4F6',
                fontSize: 13,
              }}
            >
              <span style={{ fontWeight: 700, color: '#111827' }}>{item.prayer}</span>
              <div style={{ display: 'flex', gap: 14, color: '#4B5563', alignItems: 'center' }}>
                <span style={{ fontSize: 12 }}>
                  Adhan: <strong>{item.adhanTime}</strong>
                </span>
                <span style={{ color: '#047857', fontWeight: 700 }}>
                  Iqamah: <strong>{item.iqamahTime}</strong>
                  <span style={{ fontSize: 10, color: '#6B7280', marginLeft: 4 }}>({item.offset})</span>
                </span>
              </div>
            </div>
          ))}
        </div>
        )}
      </div>
    </div>
  );
}
