import React from 'react';
import { GlobalCity } from '../../lib/global-locations';
import { useLanguage } from '../../context/LanguageContext';

interface PrayerActionBarProps {
  selectedCity: GlobalCity;
  qibla: { bearingDegrees: number; compassDirection: string; distanceKm: number };
  handleUseGPS: () => void;
  isLocating: boolean;
  onOpenSearch: () => void;
  onOpenOffsets: () => void;
  offsets: Record<string, number>;
  onOpenPrecision: () => void;
  isUrdu?: boolean;
  isSpiritualPause: boolean;
  toggleSpiritualPause: () => void;
  isManualCoordsOpen: boolean;
  setIsManualCoordsOpen: (open: boolean) => void;
}

export function PrayerActionBar({
  selectedCity,
  qibla,
  handleUseGPS,
  isLocating,
  onOpenSearch,
  onOpenOffsets,
  offsets,
  onOpenPrecision,
  isSpiritualPause,
  toggleSpiritualPause,
  isManualCoordsOpen,
  setIsManualCoordsOpen,
}: PrayerActionBarProps) {
  const { t } = useLanguage();
  const hasOffsets = Object.values(offsets).some((v) => v !== 0);

  return (
    <div
      style={{
        backgroundColor: '#0F291E',
        borderRadius: 14,
        padding: '18px 24px',
        color: '#F8FAFC',
        marginBottom: 20,
        display: 'flex',
        justifyContent: 'space-between',
        alignItems: 'center',
        flexWrap: 'wrap',
        gap: 16,
        boxShadow: '0 4px 6px -1px rgba(15, 41, 30, 0.2)',
      }}
    >
      <div>
        <div style={{ display: 'flex', alignItems: 'center', gap: 8 }}>
          <span style={{ fontSize: 18 }}>📍</span>
          <span style={{ fontSize: 18, fontWeight: 800, color: '#A7F3D0' }}>
            {selectedCity.name}, {selectedCity.country}
          </span>
          <span
            style={{
              fontSize: 11,
              backgroundColor: 'rgba(52, 211, 153, 0.2)',
              color: '#6EE7B7',
              padding: '2px 8px',
              borderRadius: 12,
              fontWeight: 700,
            }}
          >
            {t('ACTIVE', 'فعال', 'نشط', 'Fa\'al')}
          </span>
        </div>
        <div style={{ fontSize: 12, color: '#64748B', marginTop: 4, fontWeight: 500 }}>
          {t('Coordinates:', 'مقام / بلدیاتی کوآرڈینیٹس:', 'الإحداثيات:', 'Coordinates:')}{' '}
          {selectedCity.lat.toFixed(4)}° N, {selectedCity.lon.toFixed(4)}° E •{' '}
          {t('Qibla Bearing:', 'سمتِ قبلہ:', 'اتجاه القبلة:', 'Simt-e-Qibla:')}{' '}
          {qibla.bearingDegrees}° ({qibla.compassDirection}) •{' '}
          {t('Distance to Kaaba:', 'فاصلہ تا کعبہ معظمہ:', 'المسافة إلى الكعبة:', 'Faasla ta Ka\'ba:')}{' '}
          {qibla.distanceKm.toLocaleString()} {t('km', 'کلومیٹر', 'كم', 'km')}
        </div>
      </div>

      {/* Location Action Buttons */}
      <div style={{ display: 'flex', gap: 10, flexWrap: 'wrap' }}>
        <button
          onClick={handleUseGPS}
          disabled={isLocating}
          title={
            isLocating
              ? t('GPS location is being detected — please wait', 'جی پی ایس مقام تلاش ہو رہا ہے — براہ کرم انتظار کریں', 'جارٍ تحديد الموقع — يرجى الانتظار', 'GPS muqam talash ho raha hai — barah-e-karam intezar karein')
              : t('Use this device GPS location', 'اس آلے کا جی پی ایس مقام استعمال کریں', 'استخدام موقع GPS لهذا الجهاز', 'Is device ka GPS muqam istemal karein')
          }
          style={{
            display: 'flex',
            alignItems: 'center',
            gap: 6,
            padding: '8px 14px',
            borderRadius: 8,
            backgroundColor: '#047857',
            color: '#FFFFFF',
            border: 'none',
            fontWeight: 700,
            fontSize: 13,
            cursor: 'pointer',
          }}
        >
          <span>{isLocating ? '⏳' : '🎯'}</span>
          <span>
            {isLocating
              ? t('Detecting GPS...', 'جی پی ایس تلاش جاری ہے...', 'جارٍ تحديد الموقع...', 'GPS Talash Jari Hai...')
              : t('Use My GPS', 'میرا جغرافیائی مقام', 'استخدام الموقع الجغرافي الحالي', 'Mera GPS Muqam')}
          </span>
        </button>

        <button
          onClick={onOpenSearch}
          style={{
            display: 'flex',
            alignItems: 'center',
            gap: 6,
            padding: '8px 14px',
            borderRadius: 8,
            backgroundColor: 'rgba(255,255,255,0.15)',
            color: '#FFFFFF',
            border: '1px solid rgba(255,255,255,0.25)',
            fontWeight: 600,
            fontSize: 13,
            cursor: 'pointer',
          }}
        >
          <span>🔍</span>
          <span>{t('Search Any City / Town', 'شہر تلاش کریں', 'البحث عن مدينة أو بلدة', 'Shehr Talash Karein')}</span>
        </button>

        <button
          onClick={onOpenOffsets}
          style={{
            display: 'flex',
            alignItems: 'center',
            gap: 6,
            padding: '8px 14px',
            borderRadius: 8,
            backgroundColor: hasOffsets ? '#D97706' : 'rgba(255,255,255,0.15)',
            color: '#FFFFFF',
            border: '1px solid rgba(255,255,255,0.25)',
            fontWeight: 600,
            fontSize: 13,
            cursor: 'pointer',
          }}
        >
          <span>⚙️</span>
          <span>
            {hasOffsets
              ? t('Calibrated (± Min)', 'اوقات ایڈجسٹ شدہ (± منٹ)', 'مُعاير (± دقيقة)', 'Adjust Shuda (± Min)')
              : t('Calibrate / ± Minutes', 'اوقات ایڈجسٹمنٹ (± منٹ)', 'معايرة الأوقات (± دقيقة)', 'Auqat Adjustment (± Min)')}
          </span>
        </button>

        <button
          onClick={onOpenPrecision}
          style={{
            display: 'flex',
            alignItems: 'center',
            gap: 6,
            padding: '8px 14px',
            borderRadius: 8,
            backgroundColor: '#047857',
            color: '#FFFFFF',
            border: '1px solid #10B981',
            fontWeight: 700,
            fontSize: 13,
            cursor: 'pointer',
          }}
          title={t(
            'Compare 5 Global Fiqh Authorities & Asr Shadow Rules',
            'فقہی و فلکیاتی موازنہ دیکھیں',
            'مقارنة بين ٥ هيئات فقهية وقواعد ظل العصر',
            'Fiqhi wa Falakiyati Muwazna Dekhein'
          )}
        >
          <span>🔭</span>
          <span>
            {t(
              'Multi-Fiqh Verifier',
              'فقہی و فلکیاتی تحقیق',
              'التحقيق الفلكي والفقهي',
              'Fiqhi wa Falakiyati Tehqeeq'
            )}
          </span>
        </button>

        {/* Spiritual Pause Mode Toggle (For Sisters) */}
        <button
          onClick={toggleSpiritualPause}
          style={{
            display: 'flex',
            alignItems: 'center',
            gap: 6,
            padding: '8px 14px',
            borderRadius: 8,
            backgroundColor: isSpiritualPause ? '#9D174D' : 'rgba(255,255,255,0.15)',
            color: '#FFFFFF',
            border: isSpiritualPause ? '1px solid #F472B6' : '1px solid rgba(255,255,255,0.25)',
            fontWeight: 700,
            fontSize: 13,
            cursor: 'pointer',
          }}
          title={t(
            'Toggle Spiritual Pause Mode for Sisters',
            'ایامِ معافی و طہارت موڈ',
            'تبديل وضع العذر الشرعي للأخوات',
            'Ayyam-e-Ma\'afi wa Taharat Mode'
          )}
        >
          <span>🌸</span>
          <span>
            {isSpiritualPause
              ? t('Cycle Pause: ON', 'ایامِ معافی: فعال', 'العذر الشرعي: مفعّل', 'Ayyam-e-Ma\'afi: Fa\'al')
              : t('Spiritual Pause', 'ایامِ معافی موڈ', 'وضع العذر الشرعي', 'Ayyam-e-Ma\'afi Mode')}
          </span>
        </button>

        <button
          onClick={() => setIsManualCoordsOpen(!isManualCoordsOpen)}
          style={{
            display: 'flex',
            alignItems: 'center',
            gap: 6,
            padding: '8px 12px',
            borderRadius: 8,
            backgroundColor: 'transparent',
            color: '#E2E8F0',
            border: '1px solid rgba(255,255,255,0.2)',
            fontWeight: 600,
            fontSize: 13,
            cursor: 'pointer',
          }}
        >
          <span>🌐</span>
          <span>
            {t(
              'Manual Lat/Lon',
              'دستی طول بلد و عرض بلد',
              'إحداثيات يدوية (خط العرض/الطول)',
              'Dasti Lat/Lon Coordinates'
            )}
          </span>
        </button>
      </div>
    </div>
  );
}
