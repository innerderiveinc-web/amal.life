import React, { useState, useMemo, useEffect } from 'react';
import Head from 'next/head';
import { Navigation } from '../components/Navigation';
import { prayerQiblaEngine, MadhhabAsr, CalculationMethod } from '@amal/amal-engine';
import { GLOBAL_CITIES, GlobalCity, searchGlobalCities } from '../lib/global-locations';
import { showAmalToast } from '../components/Toast';
import {
  getLiveNextPrayer,
  getSavedOffsets,
  applyOffsets,
  calculateMakroohTimes,
  detectDefaultCityFromTimezone,
  getSavedMosqueSettings,
  saveMosqueSettings,
  LocalMosqueSettings,
} from '../lib/prayer-utils';
import {
  getSavedAzaanSettings,
  saveAzaanSettings,
  playAzaanAudio,
  AzaanSettings,
  AzaanSoundType,
} from '../lib/azaan-audio';
import { PrayerOffsetsModal } from '../components/prayer/PrayerOffsetsModal';
import { MosqueIqamahModal } from '../components/prayer/MosqueIqamahModal';
import { CitySearchModal } from '../components/prayer/CitySearchModal';
import { TahajjudSmartHub } from '../components/prayer/TahajjudSmartHub';
import { computeMultiFiqhReport } from '../lib/prayer-precision-engine';
import { MultiFiqhPrecisionModal } from '../components/prayer/MultiFiqhPrecisionModal';
import { useLanguage } from '../context/LanguageContext';
import { triggerHaptic } from '../lib/haptics';

// Modularized Prayer Subcomponents
import { PrayerActionBar } from '../components/prayer/PrayerActionBar';
import { PrayerManualCoordsPanel } from '../components/prayer/PrayerManualCoordsPanel';
import { PrayerSpiritualPauseBanner } from '../components/prayer/PrayerSpiritualPauseBanner';
import { PrayerAzaanBar } from '../components/prayer/PrayerAzaanBar';
import { PrayerFiqhControls } from '../components/prayer/PrayerFiqhControls';
import { PrayerScheduleCard } from '../components/prayer/PrayerScheduleCard';
import { PrayerQiblaCard } from '../components/prayer/PrayerQiblaCard';
import { PrayerMosqueJanazahSection } from '../components/prayer/PrayerMosqueJanazahSection';
import { PrayerFiqhDifferenceGuide } from '../components/prayer/PrayerFiqhDifferenceGuide';
import { CelestialSolarArc } from '../components/prayer/CelestialSolarArc';
import { IconCompass } from '../components/icons/AmalIcons';

export default function PrayerTimesPage() {
  const { t, isUrdu } = useLanguage();

  const [selectedCity, setSelectedCity] = useState<GlobalCity>(() => {
    return detectDefaultCityFromTimezone();
  });
  // True until the user picks/saves a location (or a saved one is loaded)
  const [isDefaultLocation, setIsDefaultLocation] = useState<boolean>(true);
  const [madhhab, setMadhhab] = useState<MadhhabAsr>('HANAFI');
  const [method, setMethod] = useState<CalculationMethod>('KARACHI');

  // Minute offsets for local masjid calibration (+/- min)
  const [offsets, setOffsets] = useState<Record<string, number>>({ fajr: 0, dhuhr: 0, asr: 0, maghrib: 0, isha: 0 });
  const [isOffsetsModalOpen, setIsOffsetsModalOpen] = useState(false);
  const [isPrecisionModalOpen, setIsPrecisionModalOpen] = useState(false);

  // Multi-Fiqh Precision Astronomical Report
  const precisionReport = useMemo(() => {
    return computeMultiFiqhReport(selectedCity.name, selectedCity.lat, selectedCity.lon);
  }, [selectedCity]);

  // Azaan Audio & Push Notification State
  const [azaanSettings, setAzaanSettings] = useState<AzaanSettings>(() => getSavedAzaanSettings());
  const [isPlayingAzaan, setIsPlayingAzaan] = useState(false);

  // Spiritual Pause Mode (For Sisters during Cycle / Postnatal)
  const [isSpiritualPause, setIsSpiritualPause] = useState<boolean>(false);

  useEffect(() => {
    if (typeof window !== 'undefined') {
      setIsSpiritualPause(localStorage.getItem('amal_spiritual_pause_mode') === 'true');
    }
  }, []);

  const toggleSpiritualPause = () => {
    triggerHaptic('medium');
    const newVal = !isSpiritualPause;
    setIsSpiritualPause(newVal);
    if (typeof window !== 'undefined') {
      localStorage.setItem('amal_spiritual_pause_mode', newVal ? 'true' : 'false');
    }
  };

  // Local Mosque Profile State
  // Start unconfigured (no Jama'at times shown) and load any saved
  // user-configured mosque settings after mount.
  const [mosqueSettings, setMosqueSettings] = useState<LocalMosqueSettings>({
    name: '',
    configured: false,
    iqamahOffsets: { fajr: 25, dhuhr: 30, asr: 20, maghrib: 7, isha: 30, jumuah: '13:30' },
  });
  const [isMosqueModalOpen, setIsMosqueModalOpen] = useState(false);
  const [editMosqueName, setEditMosqueName] = useState('');
  const [editIqamahOffsets, setEditIqamahOffsets] = useState({
    fajr: 25,
    dhuhr: 30,
    asr: 20,
    maghrib: 7,
    isha: 30,
    jumuah: '13:30',
  });

  // Search & Global Geocoding State
  const [isSearchOpen, setIsSearchOpen] = useState(false);
  const [citySearchQuery, setCitySearchQuery] = useState('');
  const [isLocating, setIsLocating] = useState(false);
  const [isGeocoding, setIsGeocoding] = useState(false);
  const [externalResults, setExternalResults] = useState<any[]>([]);

  // Manual Coordinates State
  const [isManualCoordsOpen, setIsManualCoordsOpen] = useState(false);
  const [manualLat, setManualLat] = useState(28.6139);
  const [manualLon, setManualLon] = useState(77.2090);
  const [manualCityName, setManualCityName] = useState('Delhi / New Delhi');

  // Load saved preferences on mount
  useEffect(() => {
    if (typeof window === 'undefined') return;

    try {
      const savedCityJson = localStorage.getItem('amal_user_city');
      if (savedCityJson) {
        const parsed = JSON.parse(savedCityJson);
        if (parsed && parsed.name && typeof parsed.lat === 'number') {
          setSelectedCity(parsed);
          setIsDefaultLocation(false);
          setManualCityName(parsed.name);
          setManualLat(parsed.lat);
          setManualLon(parsed.lon);
          if (parsed.defaultMethod) setMethod(parsed.defaultMethod);
        }
      }
    } catch (_) {}

    const savedOffsets = getSavedOffsets();
    setOffsets(savedOffsets);
    setMosqueSettings(getSavedMosqueSettings());

    const savedMadhhab = localStorage.getItem('amal_user_madhhab') as MadhhabAsr;
    if (savedMadhhab === 'HANAFI' || savedMadhhab === 'STANDARD_JUMHUR') {
      setMadhhab(savedMadhhab);
    }

    const savedMethod = localStorage.getItem('amal_user_calc_method') as CalculationMethod;
    if (savedMethod) {
      setMethod(savedMethod);
    }
  }, []);

  const handleSelectCity = (city: GlobalCity) => {
    triggerHaptic('selection');
    setSelectedCity(city);
    setIsDefaultLocation(false);
    setManualCityName(city.name);
    setManualLat(city.lat);
    setManualLon(city.lon);
    if (city.defaultMethod) {
      setMethod(city.defaultMethod);
    }
    setIsSearchOpen(false);

    if (typeof window !== 'undefined') {
      localStorage.setItem('amal_user_city', JSON.stringify(city));
      window.dispatchEvent(new Event('amal_prayer_settings_changed'));
    }
    showAmalToast(`Prayer schedule calibrated to ${city.name}`, 'success');
  };

  const handleMadhhabChange = (newMadhhab: MadhhabAsr) => {
    triggerHaptic('medium');
    setMadhhab(newMadhhab);
    if (typeof window !== 'undefined') {
      localStorage.setItem('amal_user_madhhab', newMadhhab);
      window.dispatchEvent(new Event('amal_prayer_settings_changed'));
    }
    showAmalToast(newMadhhab === 'HANAFI' ? 'Asr time set to Hanafi (2x Shadow)' : 'Asr time set to Jumhur (1x Shadow)', 'info');
  };

  const handleMethodChange = (newMethod: CalculationMethod) => {
    triggerHaptic('selection');
    setMethod(newMethod);
    if (typeof window !== 'undefined') {
      localStorage.setItem('amal_user_calc_method', newMethod);
      window.dispatchEvent(new Event('amal_prayer_settings_changed'));
    }
    showAmalToast(`Calculation method updated to: ${newMethod}`, 'info');
  };

  const handleUpdateOffset = (prayerKey: string, delta: number) => {
    triggerHaptic('selection');
    const updated = { ...offsets, [prayerKey]: (offsets[prayerKey] || 0) + delta };
    setOffsets(updated);
    if (typeof window !== 'undefined') {
      localStorage.setItem('amal_user_prayer_offsets', JSON.stringify(updated));
      window.dispatchEvent(new Event('amal_prayer_settings_changed'));
    }
  };

  const handleResetOffsets = () => {
    triggerHaptic('heavy');
    const zero = { fajr: 0, dhuhr: 0, asr: 0, maghrib: 0, isha: 0 };
    setOffsets(zero);
    if (typeof window !== 'undefined') {
      localStorage.setItem('amal_user_prayer_offsets', JSON.stringify(zero));
      window.dispatchEvent(new Event('amal_prayer_settings_changed'));
    }
    showAmalToast(t('Minute offsets reset to astronomical default', 'اوقات کے منٹس اصل فلکیاتی معیار پر بحال ہو گئے', 'تمت إعادة ضبط دقائق التوقيت إلى المعيار الفلكي', 'Minute offsets astronomical default par reset ho gaye'), 'info');
  };

  const handleToggleAzaan = () => {
    triggerHaptic('medium');
    const updated = { ...azaanSettings, enabled: !azaanSettings.enabled };
    setAzaanSettings(updated);
    saveAzaanSettings(updated);
    showAmalToast(updated.enabled ? t('Azaan alerts enabled 🔊', 'اذان الرٹس فعال ہیں 🔊', 'تم تفعيل تنبيهات الأذان 🔊', 'Azaan alerts active hain 🔊') : t('Azaan audio muted 🔇', 'اذان کی آواز خاموش 🔇', 'تم كتم صوت الأذان 🔇', 'Azaan audio muted 🔇'), 'info');
  };

  const handleTestPlayAzaan = () => {
    triggerHaptic('light');
    setIsPlayingAzaan(true);
    playAzaanAudio(azaanSettings.soundType, azaanSettings.volume);
    showAmalToast(t(`Playing preview: ${azaanSettings.soundType}`, `اذان کا پیش نظارہ: ${azaanSettings.soundType}`, `تشغيل تجريبي للأذان: ${azaanSettings.soundType}`, `Playing preview: ${azaanSettings.soundType}`), 'info');
    setTimeout(() => setIsPlayingAzaan(false), 5500);
  };

  const handleSoundTypeChange = (soundType: AzaanSoundType) => {
    triggerHaptic('selection');
    const updated = { ...azaanSettings, soundType };
    setAzaanSettings(updated);
    saveAzaanSettings(updated);
    playAzaanAudio(soundType, azaanSettings.volume);
    showAmalToast(t(`Azaan tone set to: ${soundType}`, `اذان کی آواز متعین: ${soundType}`, `تم تحديد نغمة الأذان: ${soundType}`, `Azaan tone set to: ${soundType}`), 'info');
  };

  const handleRequestBrowserNotification = async () => {
    triggerHaptic('selection');
    if (typeof window === 'undefined' || !('Notification' in window)) {
      showAmalToast(t('Notifications not supported in this browser', 'اس براؤزر میں نوٹیفکیشن کی سہولت دستیاب نہیں ہے', 'الإشعارات غير مدعومة في هذا المتصفح', 'Is browser me notifications supported nahi hain'), 'warning');
      return;
    }
    const perm = await Notification.requestPermission();
    if (perm === 'granted') {
      triggerHaptic('success');
      const updated = { ...azaanSettings, notificationsEnabled: true };
      setAzaanSettings(updated);
      saveAzaanSettings(updated);
      showAmalToast(t('Browser Prayer notifications enabled successfully! 🔔', 'نماز کے نوٹیفکیشن کامیابی سے فعال ہو گئے! 🔔', 'تم تفعيل إشعارات الصلاة في المتصفح بنجاح! 🔔', 'Prayer notifications kamyabi se enable ho gaye! 🔔'), 'success');
      new Notification('AMAL OS — Azaan Alerts Active', {
        body: 'You will receive timely alerts for each Salah.',
        icon: '/favicon.ico',
      });
    } else {
      triggerHaptic('warning');
      showAmalToast(t('Notification permission was dismissed or blocked.', 'نوٹیفکیشن کی اجازت بلاک یا مسترد کر دی گئی۔', 'تم رفض إذن الإشعارات.', 'Notification permission block ho gayi.'), 'warning');
    }
  };

  const handleSaveMosque = () => {
    triggerHaptic('success');
    const updated: LocalMosqueSettings = {
      name: editMosqueName.trim(),
      configured: true,
      iqamahOffsets: editIqamahOffsets,
    };
    setMosqueSettings(updated);
    saveMosqueSettings(updated);
    setIsMosqueModalOpen(false);
    showAmalToast(t(`Your mosque Jama'at settings have been saved${updated.name ? `: ${updated.name}` : ''}`, `آپ کی مسجد کی جماعت کی ترتیبات محفوظ ہو گئیں${updated.name ? `: ${updated.name}` : ''}`, `تم حفظ إعدادات جماعة مسجدك${updated.name ? `: ${updated.name}` : ''}`, `Aap ki masjid ki Jama'at settings save ho gayin${updated.name ? `: ${updated.name}` : ''}`), 'success');
  };

  // Browser Geolocation / GPS Auto-Detection
  const handleUseGPS = () => {
    if (typeof window === 'undefined' || !('geolocation' in navigator)) {
      showAmalToast(t('Geolocation is not supported by your browser', 'آپ کا براؤزر جغرافیائی مقام کو سپورٹ نہیں کرتا', 'تحديد الموقع غير مدعوم في هذا المتصفح', 'Browser me GPS support nahi hai'), 'warning');
      return;
    }

    setIsLocating(true);
    showAmalToast(t('Detecting your GPS coordinates...', 'جی پی ایس مقام تلاش کیا جا رہا ہے...', 'جارٍ تحديد إحداثيات الموقع...', 'GPS coordinates talash ho rahe hain...'), 'info');

    navigator.geolocation.getCurrentPosition(
      async (pos) => {
        setIsLocating(false);
        const lat = Number(pos.coords.latitude.toFixed(4));
        const lon = Number(pos.coords.longitude.toFixed(4));

        let detectedName = `GPS Location (${lat}° N, ${lon}° E)`;
        let countryName = 'Current Device';

        try {
          const res = await fetch(`https://nominatim.openstreetmap.org/reverse?lat=${lat}&lon=${lon}&format=json`);
          const data = await res.json();
          if (data && data.address) {
            detectedName = data.address.city || data.address.town || data.address.suburb || data.address.state_district || data.address.state || detectedName;
            countryName = data.address.country || countryName;
          }
        } catch (_) {}

        const gpsCity: GlobalCity = {
          name: detectedName,
          country: countryName,
          region: 'Live GPS',
          lat,
          lon,
          defaultMethod: method,
        };

        handleSelectCity(gpsCity);
      },
      (err) => {
        setIsLocating(false);
        showAmalToast(`GPS Detection Failed: ${err.message}`, 'warning');
      },
      { timeout: 10000, enableHighAccuracy: true }
    );
  };

  // Worldwide Online Search
  const handleSearchWorldMap = async () => {
    if (!citySearchQuery.trim()) return;
    setIsGeocoding(true);
    try {
      const res = await fetch(`https://nominatim.openstreetmap.org/search?q=${encodeURIComponent(citySearchQuery)}&format=json&limit=6`);
      const data = await res.json();
      setIsGeocoding(false);
      if (Array.isArray(data) && data.length > 0) {
        setExternalResults(data);
      } else {
        setExternalResults([]);
        showAmalToast(t('No places found on map. Try entering exact coordinates.', 'نقشے پر کوئی مقام نہیں ملا۔ براہ کرم درست نام یا کوآرڈینیٹس درج کریں۔', 'لم يتم العثور على أماكن في الخريطة.', 'Map par koi muqam nahi mila.'), 'warning');
      }
    } catch (_) {
      setIsGeocoding(false);
      showAmalToast(t('Could not query global map. Check network connection.', 'عالمی نقشے سے رابطہ نہیں ہو سکا۔ انٹرنیٹ کنکشن چیک کریں۔', 'تعذر الاتصال بالخريطة العالمية. تحقق من الاتصال.', 'Global map se connection nahi ho saka.'), 'warning');
    }
  };

  const handleApplyManualCoords = () => {
    const customCity: GlobalCity = {
      name: manualCityName || 'Custom Location',
      country: 'Manual Coordinates',
      region: 'User Defined',
      lat: Number(manualLat),
      lon: Number(manualLon),
      defaultMethod: method,
    };
    handleSelectCity(customCity);
    setIsManualCoordsOpen(false);
  };

  const filteredPresetCities = useMemo(() => {
    return searchGlobalCities(citySearchQuery);
  }, [citySearchQuery]);

  const [now, setNow] = useState<Date>(() => new Date());

  useEffect(() => {
    setNow(new Date());
    const interval = setInterval(() => setNow(new Date()), 60000);
    return () => clearInterval(interval);
  }, []);

  const rawPrayerTimes = useMemo(() => {
    return prayerQiblaEngine.calculatePrayerTimes(
      { latitude: selectedCity.lat, longitude: selectedCity.lon },
      now,
      madhhab,
      method
    );
  }, [selectedCity, madhhab, method, now]);

  const prayerTimes = useMemo(() => {
    return applyOffsets(rawPrayerTimes, offsets);
  }, [rawPrayerTimes, offsets]);

  const makroohTimes = useMemo(() => {
    return calculateMakroohTimes(prayerTimes.sunrise, prayerTimes.dhuhr, prayerTimes.maghrib);
  }, [prayerTimes]);

  const nextPrayer = useMemo(() => {
    try {
      return getLiveNextPrayer(prayerTimes, now);
    } catch {
      return null;
    }
  }, [prayerTimes, now]);

  const qibla = useMemo(() => {
    return prayerQiblaEngine.calculateQibla({
      latitude: selectedCity.lat,
      longitude: selectedCity.lon,
    });
  }, [selectedCity]);

  const prayerList = [
    { key: 'fajr', name: 'Fajr', nameUrdu: 'فجر', nameArabic: 'الفجر', time: prayerTimes.fajr, icon: '☀' },
    { key: 'sunrise', name: 'Sunrise', nameUrdu: 'طلوعِ آفتاب', nameArabic: 'الشروق', time: prayerTimes.sunrise, icon: '◎' },
    { key: 'dhuhr', name: 'Dhuhr', nameUrdu: 'ظہر', nameArabic: 'الظهر', time: prayerTimes.dhuhr, icon: '☀' },
    { key: 'asr', name: 'Asr', nameUrdu: 'عصر', nameArabic: 'العصر', time: prayerTimes.asr, icon: '◐' },
    { key: 'maghrib', name: 'Maghrib', nameUrdu: 'مغرب', nameArabic: 'المغرب', time: prayerTimes.maghrib, icon: '◑' },
    { key: 'isha', name: 'Isha', nameUrdu: 'عشاء', nameArabic: 'العشاء', time: prayerTimes.isha, icon: '☾' },
  ];

  const isNight = (() => {
    const mins = now.getHours() * 60 + now.getMinutes();
    const toMins = (x: string) => { const p = (x || '00:00').split(':').map(Number); return (p[0] ?? 0) * 60 + (p[1] ?? 0); };
    const mag = toMins(prayerTimes.maghrib); const faj = toMins(prayerTimes.fajr);
    return mag > faj ? mins >= mag || mins < faj : mins >= mag && mins < faj;
  })();

  return (
    <div style={{ minHeight: '100vh', backgroundColor: '#FDFBF7' }}>
      <Head>
        <title>Precision Prayer Times & Qibla Compass | AMAL OS</title>
        <meta
          name="description"
          content="Worldwide prayer times and Qibla compass for Delhi, Mumbai, Lucknow, Hyderabad, and every city worldwide with precision Hanafi 2x and Subcontinent 18° twilight calculations."
        />
      </Head>
      <Navigation />

      <main style={{ maxWidth: 1040, margin: '0 auto', padding: '0 24px 80px' }}>
        {/* Header */}
        <div style={{ marginBottom: 24 }}>
          <div style={{ display: 'flex', alignItems: 'center', gap: 10, marginBottom: 8 }}>
            <IconCompass size={30} color="#166534" />
            <h1 style={{ fontSize: 28, fontWeight: 800, color: '#1B4332', margin: 0 }}>
              {t('Precision Prayer Times & Qibla Direction', 'درست نماز کے اوقات و سمتِ قبلہ', 'مواقيت الصلاة الدقيقة واتجاه القبلة', 'Durust Namaz ke Auqat & Qibla Direction')}
            </h1>
          </div>
          <p style={{ color: '#4B5563', margin: 0, fontSize: 14 }}>
            {t(
              'Astronomical calculations using classical fiqh parameters (Subh Sadiq, Zawal buffer, Mislayn vs Misl al-Awwal Asr). Please confirm with your local masjid timetable.',
              'کلاسیکی فقہی اصولوں (صبحِ صادق، زوال بفر، مثلین بمقابلہ مثلِ اول عصر) کے مطابق فلکیاتی حسابات۔',
              'حسابات فلكية دقيقة وفق المعايير الفقهية التراثية (الصبح الصادق، واحتياط الزوال، والمثلين مقابل المثل الأول للعصر).',
              'Classical Fiqh usoolon (Subh Sadiq, Zawal buffer, Mislayn vs Misl al-Awwal Asr) ke mutabiq falakiyati hisaabaat.'
            )}
          </p>
          {isDefaultLocation && (
            <div style={{ marginTop: 14, padding: '12px 16px', borderRadius: 12, backgroundColor: '#FFFBEB', border: '1px solid #FDE68A', display: 'flex', justifyContent: 'space-between', alignItems: 'center', flexWrap: 'wrap', gap: 10 }}>
              <span style={{ fontSize: 13, fontWeight: 700, color: '#92400E' }}>
                {t(
                  `Default location: ${selectedCity.name} — please set your own location for accurate times.`,
                  `طے شدہ مقام: ${selectedCity.name} — درست اوقات کے لیے اپنا مقام مقرر کریں۔`,
                  `الموقع الافتراضي: ${selectedCity.name} — يرجى تعيين موقعك الخاص لمواقيت دقيقة.`,
                  `Default location: ${selectedCity.name} — durust auqat ke liye apni location set karein.`
                )}
              </span>
              <button
                onClick={() => setIsSearchOpen(true)}
                style={{ padding: '7px 14px', borderRadius: 8, backgroundColor: '#065F46', color: '#FFFFFF', border: 'none', fontWeight: 700, fontSize: 12, cursor: 'pointer' }}
              >
                {t('Set my location', 'میرا مقام مقرر کریں', 'تعيين موقعي', 'Meri location set karein')}
              </button>
            </div>
          )}
        </div>

        {/* Raat ko Tahajjud countdown sab se numayan */}
        {isNight && (
        <TahajjudSmartHub
          maghribTime={prayerTimes.maghrib}
          fajrTime={prayerTimes.fajr}
          qiyamThirdTime={prayerTimes.qiyamThird}
          midnightTime={prayerTimes.midnight}
          cityName={selectedCity.name}
        />
        )}

        {/* 1. ACTIVE LOCATION STATUS & ACTION BAR */}
        <PrayerActionBar
          selectedCity={selectedCity}
          qibla={qibla}
          handleUseGPS={handleUseGPS}
          isLocating={isLocating}
          onOpenSearch={() => setIsSearchOpen(true)}
          onOpenOffsets={() => setIsOffsetsModalOpen(true)}
          offsets={offsets}
          onOpenPrecision={() => setIsPrecisionModalOpen(true)}
          isUrdu={isUrdu}
          isSpiritualPause={isSpiritualPause}
          toggleSpiritualPause={toggleSpiritualPause}
          isManualCoordsOpen={isManualCoordsOpen}
          setIsManualCoordsOpen={setIsManualCoordsOpen}
        />

        {/* 2. MANUAL COORDINATES INPUT PANEL (IF TOGGLED) */}
        <PrayerManualCoordsPanel
          isOpen={isManualCoordsOpen}
          manualCityName={manualCityName}
          setManualCityName={setManualCityName}
          manualLat={manualLat}
          setManualLat={setManualLat}
          manualLon={manualLon}
          setManualLon={setManualLon}
          onApplyManualCoords={handleApplyManualCoords}
        />

        {/* 3. SPIRITUAL PAUSE MODE BANNER (FOR SISTERS IN CYCLE) */}
        <PrayerSpiritualPauseBanner
          isSpiritualPause={isSpiritualPause}
          isUrdu={isUrdu}
          toggleSpiritualPause={toggleSpiritualPause}
        />

        {/* 4. AUDIO AZAAN & BROWSER ALERT NOTIFICATIONS */}
        <PrayerAzaanBar
          azaanSettings={azaanSettings}
          isPlayingAzaan={isPlayingAzaan}
          handleSoundTypeChange={handleSoundTypeChange}
          handleTestPlayAzaan={handleTestPlayAzaan}
          handleToggleAzaan={handleToggleAzaan}
          handleRequestBrowserNotification={handleRequestBrowserNotification}
          t={t}
        />

        {/* 5. FIQH CONTROLS BAR: MADHHAB & METHOD */}
        <PrayerFiqhControls
          madhhab={madhhab}
          handleMadhhabChange={handleMadhhabChange}
          method={method}
          handleMethodChange={handleMethodChange}
        />

        {/* 5.5. CELESTIAL SOLAR ARC (PURE MATHEMATICAL VECTOR SKY TRANSIT) */}
        <CelestialSolarArc
          prayerTimes={prayerTimes}
          nextPrayer={nextPrayer}
          cityName={selectedCity.name}
          t={t}
        />

        {/* 6. Grid: Prayer Schedule & Qibla Compass */}
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(280px, 1fr))', gap: 24 }}>
          <PrayerScheduleCard
            prayerList={prayerList}
            prayerTimes={prayerTimes}
            nextPrayer={nextPrayer}
            makroohTimes={makroohTimes}
            now={now}
            selectedCityName={selectedCity.name}
            isUrdu={isUrdu}
            t={t}
          />

          <PrayerQiblaCard
            qibla={qibla}
            selectedCityName={selectedCity.name}
          />
        </div>
        <p style={{ color: '#64748B', margin: '10px 0 0', fontSize: 12 }}>
          {t(
            'Qibla direction above is calculated from your selected city. This page does not measure your device compass heading, so it cannot confirm which way you are currently facing.',
            'اوپر سمتِ قبلہ آپ کے منتخب شہر سے حساب کی گئی ہے۔ یہ صفحہ آپ کے آلے کی کمپاس سمت نہیں ناپتا، لہٰذا یہ تصدیق نہیں کر سکتا کہ آپ اس وقت کس طرف رخ کیے ہوئے ہیں۔',
            'اتجاه القبلة أعلاه محسوب من مدينتك المختارة. هذه الصفحة لا تقيس اتجاه بوصلة جهازك، لذا لا يمكنها تأكيد الجهة التي تواجهها حالياً.',
            'Upar Qibla direction aap ke muntakhab sheher se hisaab ki gayi hai. Yeh safah aap ke device ki compass simt nahi naapta, is liye yeh tasdeeq nahi kar sakta ke aap is waqt kis taraf rukh kiye hue hain.'
          )}
        </p>

        {/* 7. TAHAJJUD HUB (din mein yahan; raat ko upar numayan) */}
        {!isNight && (
        <TahajjudSmartHub
          maghribTime={prayerTimes.maghrib}
          fajrTime={prayerTimes.fajr}
          qiyamThirdTime={prayerTimes.qiyamThird}
          midnightTime={prayerTimes.midnight}
          cityName={selectedCity.name}
        />
        )}

        {/* 8. LOCAL MOSQUE IQAMAH SYNC & JANAZAH SECTION */}
        <PrayerMosqueJanazahSection
          mosqueSettings={mosqueSettings}
          prayerTimes={prayerTimes}
          onOpenMosqueModal={() => {
            setEditMosqueName(mosqueSettings.name);
            setEditIqamahOffsets({ ...mosqueSettings.iqamahOffsets });
            setIsMosqueModalOpen(true);
          }}
          t={t}
        />

        {/* 9. EDUCATIONAL & FIQHI GUIDE: WHY PRAYER TIMES DIFFER */}
        <PrayerFiqhDifferenceGuide t={t} />
      </main>

      {/* MODALS */}
      <PrayerOffsetsModal
        isOpen={isOffsetsModalOpen}
        onClose={() => setIsOffsetsModalOpen(false)}
        rawPrayerTimes={rawPrayerTimes}
        prayerTimes={prayerTimes}
        offsets={offsets}
        onUpdateOffset={handleUpdateOffset}
        onResetOffsets={handleResetOffsets}
      />

      <MosqueIqamahModal
        isOpen={isMosqueModalOpen}
        onClose={() => setIsMosqueModalOpen(false)}
        editMosqueName={editMosqueName}
        setEditMosqueName={setEditMosqueName}
        editIqamahOffsets={editIqamahOffsets}
        setEditIqamahOffsets={setEditIqamahOffsets}
        onSaveMosque={handleSaveMosque}
      />

      <CitySearchModal
        isOpen={isSearchOpen}
        onClose={() => setIsSearchOpen(false)}
        citySearchQuery={citySearchQuery}
        setCitySearchQuery={setCitySearchQuery}
        handleSearchWorldMap={handleSearchWorldMap}
        isGeocoding={isGeocoding}
        handleUseGPS={handleUseGPS}
        externalResults={externalResults}
        filteredPresetCities={filteredPresetCities}
        selectedCity={selectedCity}
        handleSelectCity={handleSelectCity}
        method={method}
      />

      <MultiFiqhPrecisionModal
        report={precisionReport}
        isOpen={isPrecisionModalOpen}
        onClose={() => setIsPrecisionModalOpen(false)}
      />
    </div>
  );
}
