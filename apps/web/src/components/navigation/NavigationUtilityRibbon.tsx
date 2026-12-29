import React, { useState } from 'react';
import Link from 'next/link';
import { CloudSyncBadge } from './CloudSyncBadge';

export interface NavigationUtilityRibbonProps {
  isOnline: boolean;
  isMounted: boolean;
  hijri: { day: number; monthNameEnglish: string; monthNameUrdu: string; monthNameArabic?: string; year: number };
  nextPrayer: any;
  currentLang: string;
  user: any;
  currentPath: string;
  switchLanguage: (lang: 'en' | 'ur' | 'ar' | 'roman') => void;
  onOpenBookmarks?: () => void;
}

export const NavigationUtilityRibbon: React.FC<NavigationUtilityRibbonProps> = ({
  isOnline,
  isMounted,
  hijri,
  nextPrayer,
  currentLang,
  user,
  currentPath,
  switchLanguage,
  onOpenBookmarks,
}) => {
  const [isProfileMenuOpen, setIsProfileMenuOpen] = useState(false);
  return (
    <>
      {/* 0. OFFLINE RESILIENCE BANNER */}
      {!isOnline && (
        <div
          style={{
            backgroundColor: '#78350F',
            color: '#FEF3C7',
            padding: '6px 20px',
            fontSize: 11,
            fontWeight: 700,
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            gap: 10,
            borderBottom: '1px solid rgba(251, 191, 36, 0.4)',
            letterSpacing: 0.2,
            flexWrap: 'wrap',
          }}
        >
          <span>◐</span>
          <span>
            <strong>{currentLang === 'ur' ? 'آف لائن موڈ متحرک ہے:' : currentLang === 'ar' ? 'وضع عدم الاتصال مفعل:' : currentLang === 'roman' ? 'Offline Mode fa\'al hai:' : 'Offline Mode Active:'}</strong>{' '}
            {currentLang === 'ur'
              ? 'نماز کے اوقات، قبلہ سمت اور مقامی والٹ اسی ڈیوائس پر آف لائن کام کرتے ہیں۔'
              : currentLang === 'ar'
              ? 'مواقيت الصلاة واتجاه القبلة والخزانة المحلية تعمل دون اتصال على هذا الجهاز.'
              : currentLang === 'roman'
              ? 'Namaz ke auqat, Qibla simt aur local vault isi device par offline kaam karte hain.'
              : 'On-device prayer times, Qibla direction and the local vault work offline on this device.'}
          </span>
          <span
            style={{
              fontSize: 11,
              opacity: 0.9,
              backgroundColor: 'rgba(0,0,0,0.2)',
              padding: '2px 8px',
              borderRadius: 10,
            }}
          >
            {currentLang === 'ur' ? 'آڈیو اسٹریمنگ کے لیے انٹرنیٹ یا مقامی کیش درکار ہے' : currentLang === 'ar' ? 'البث الصوتي يتطلب إنترنت أو ذاكرة محلية' : currentLang === 'roman' ? 'Audio streaming ke liye internet ya local cache chahiye' : 'Streaming audio requires internet or local cache'}
          </span>
        </div>
      )}

      {/* 1. TOP UTILITY & LIVE CONTEXT RIBBON (Streamlined & Max-Width Aligned) */}
      <div
        style={{
          backgroundColor: '#061710',
          borderBottom: '1px solid rgba(255,255,255,0.08)',
        }}
      >
        <div
          style={{
            maxWidth: 1380,
            width: '100%',
            boxSizing: 'border-box',
            margin: '0 auto',
            padding: '6px clamp(10px, 3vw, 20px)',
            rowGap: 4,
            fontSize: 11,
            display: 'flex',
            justifyContent: 'space-between',
            alignItems: 'center',
            flexWrap: 'wrap',
            gap: '4px 10px',
            color: '#D1D5DB',
          }}
        >
          {/* Left: Live Hijri Date & Prayer Countdown */}
          <div style={{ display: 'flex', alignItems: 'center', gap: 8, flexWrap: 'nowrap', overflowX: 'auto', whiteSpace: 'nowrap', flexShrink: 1, minWidth: 0, maxWidth: '100%', scrollbarWidth: 'none' }}>
            <div style={{ display: 'flex', alignItems: 'center', gap: 6 }}>
              <span style={{ color: '#86EFAC' }}>☾</span>
              <span suppressHydrationWarning style={{ fontWeight: 700, color: '#F9FAFB' }}>
                {isMounted
                  ? currentLang === 'ar'
                    ? `${hijri.day} ${hijri.monthNameArabic || hijri.monthNameEnglish} ${hijri.year} هـ`
                    : currentLang === 'ur'
                    ? `${hijri.day} ${hijri.monthNameUrdu} ${hijri.year}ھ`
                    : `${hijri.day} ${hijri.monthNameEnglish} ${hijri.year} AH`
                  : '...'}
              </span>
            </div>

            <span style={{ color: 'rgba(255,255,255,0.2)' }}>•</span>

            <Link
              href="/prayer"
              aria-label="View Detailed Prayer Times and Qibla Compass"
              style={{ textDecoration: 'none', display: 'flex', alignItems: 'center', gap: 6, color: '#A7F3D0', minHeight: 32 }}
            >
              <span>☾</span>
              <span suppressHydrationWarning>
                {isMounted && nextPrayer ? (
                  <>
                    <span style={{ color: '#CBD5E1' }}>
                      {currentLang === 'ur'
                        ? `اگلی نماز: ${nextPrayer.nameUrdu}`
                        : currentLang === 'ar'
                        ? `الصلاة القادمة: ${nextPrayer.nameUrdu}`
                        : currentLang === 'roman'
                        ? `Agli Namaz: ${nextPrayer.nameEnglish}`
                        : `Next Salah: ${nextPrayer.nameEnglish}`}
                    </span>{' '}
                    <strong suppressHydrationWarning style={{ color: '#FFFFFF' }}>
                      {nextPrayer.time}
                    </strong>{' '}
                    <span
                      className="nav-prayer-countdown"
                      suppressHydrationWarning
                      style={{ fontSize: 11, fontWeight: 700, color: '#34D399' }}
                    >
                      ({currentLang === 'ur'
                        ? nextPrayer.formattedCountdownUrdu
                        : currentLang === 'roman'
                        ? nextPrayer.formattedCountdownEnglish
                        : nextPrayer.formattedCountdownEnglish})
                    </span>
                  </>
                ) : (
                  <span>
                    {currentLang === 'ur'
                      ? 'اوقاتِ نماز'
                      : currentLang === 'ar'
                      ? 'مواقيت الصلاة'
                      : currentLang === 'roman'
                      ? 'Namaz ke Auqat'
                      : 'Prayer Times'}
                  </span>
                )}
              </span>
            </Link>

            <span
              className="nav-hanafi-badge"
              style={{
                color: '#6EE7B7',
                fontSize: 11,
                backgroundColor: 'rgba(52, 211, 153, 0.15)',
                padding: '1px 6px',
                borderRadius: 4,
                fontWeight: 700,
                border: '1px solid rgba(52, 211, 153, 0.25)',
              }}
            >
              Hanafi
            </span>
          </div>

          {/* Right: language stays visible; theme/Tahajjud/account/settings/
              bookmarks/support live in one Profile & Settings menu so the
              top bar stays uncluttered. Search + All Apps are in the main bar. */}
          <div className="desktop-only nav-ribbon-tools" style={{ display: 'flex', alignItems: 'center', gap: 8, flexWrap: 'nowrap', minWidth: 0, justifyContent: 'flex-end' }}>
            {/* 4-Language Switcher (EN, اردو, العربية, Roman) */}
            <div
              style={{
                display: 'flex',
                gap: 2,
                backgroundColor: 'rgba(255,255,255,0.08)',
                padding: '2px',
                borderRadius: 6,
                border: '1px solid rgba(255,255,255,0.1)',
              }}
            >
              {(['en', 'ur', 'ar', 'roman'] as const).map((l) => (
                <button
                  key={l}
                  onClick={() => switchLanguage(l)}
                  aria-label={`Switch interface language to ${
                    l === 'en' ? 'English' : l === 'ur' ? 'Urdu' : l === 'ar' ? 'Arabic' : 'Roman Urdu'
                  }`}
                  style={{
                    border: 'none',
                    borderRadius: 4,
                    padding: '4px 9px',
                    fontSize: 11,
                    fontWeight: currentLang === l ? 800 : 500,
                    backgroundColor: currentLang === l ? '#10B981' : 'transparent',
                    color: currentLang === l ? '#064E3B' : '#D1D5DB',
                    cursor: 'pointer',
                    transition: 'background-color 0.15s ease',
                  }}
                >
                  {l === 'en' ? 'EN' : l === 'ur' ? 'اردو' : l === 'ar' ? 'العربية' : 'Roman'}
                </button>
              ))}
            </div>

            {/* Profile & Settings menu */}
            <div style={{ position: 'relative' }}>
              <button
                onClick={() => setIsProfileMenuOpen((v) => !v)}
                aria-haspopup="menu"
                aria-expanded={isProfileMenuOpen}
                aria-label="Profile and settings menu"
                style={{
                  border: '1px solid rgba(255, 255, 255, 0.16)',
                  borderRadius: 14,
                  padding: '3px 10px',
                  fontSize: 11,
                  fontWeight: 600,
                  backgroundColor: 'rgba(255, 255, 255, 0.06)',
                  color: '#E5E7EB',
                  cursor: 'pointer',
                  display: 'flex',
                  alignItems: 'center',
                  gap: 5,
                }}
              >
                <span>◉</span>
                <span className="nav-profile-label" suppressHydrationWarning>
                  {isMounted && user && !user.isGuest
                    ? user.name
                    : currentLang === 'ur'
                    ? 'پروفائل و ترتیبات'
                    : currentLang === 'ar'
                    ? 'الحساب والإعدادات'
                    : currentLang === 'roman'
                    ? 'Profile & Settings'
                    : 'Profile & Settings'}
                </span>
                <span style={{ fontSize: 9 }}>▾</span>
              </button>

              {isProfileMenuOpen && (
                <div
                  role="menu"
                  style={{
                    position: 'absolute',
                    top: 'calc(100% + 8px)',
                    right: 0,
                    minWidth: 230,
                    backgroundColor: '#0B241A',
                    border: '1px solid rgba(255,255,255,0.14)',
                    borderRadius: 12,
                    boxShadow: '0 18px 40px rgba(0,0,0,0.45)',
                    padding: 8,
                    zIndex: 1300,
                    display: 'flex',
                    flexDirection: 'column',
                    gap: 2,
                  }}
                >
                  {[
                    {
                      glyph: '◉',
                      label: isMounted && user && !user.isGuest ? user.name : currentLang === 'ur' ? 'اکاؤنٹ / سائن ان' : 'Account / Sign In',
                      action: () => window.dispatchEvent(new CustomEvent('amal-open-auth')),
                    },
                    {
                      glyph: '◑',
                      label: currentLang === 'ur' ? 'تھیم' : 'Theme',
                      action: () => window.dispatchEvent(new CustomEvent('amal-open-theme')),
                    },
                    {
                      glyph: '☾',
                      label: currentLang === 'ur' ? 'تہجد موڈ' : 'Tahajjud Mode',
                      action: () => window.dispatchEvent(new CustomEvent('amal-toggle-tahajjud')),
                    },
                    {
                      glyph: '⚑',
                      label: currentLang === 'ur' ? 'محفوظ شدہ نشانات' : currentLang === 'roman' ? 'Mehfoozat (Bookmarks)' : 'Bookmarks & History',
                      action: () => onOpenBookmarks && onOpenBookmarks(),
                    },
                    {
                      glyph: '♡',
                      label: currentLang === 'ur' ? 'وقف میں تعاون' : 'Support Waqf',
                      action: () => window.dispatchEvent(new CustomEvent('amal-open-waqf')),
                    },
                  ].map((item) => (
                    <button
                      key={item.label}
                      role="menuitem"
                      onClick={() => {
                        setIsProfileMenuOpen(false);
                        if (typeof window !== 'undefined') item.action();
                      }}
                      style={{
                        display: 'flex',
                        alignItems: 'center',
                        gap: 9,
                        width: '100%',
                        textAlign: 'left',
                        border: 'none',
                        backgroundColor: 'transparent',
                        color: '#E5E7EB',
                        fontSize: 12,
                        fontWeight: 600,
                        padding: '8px 10px',
                        borderRadius: 8,
                        cursor: 'pointer',
                      }}
                    >
                      <span style={{ width: 16, textAlign: 'center' }}>{item.glyph}</span>
                      <span>{item.label}</span>
                    </button>
                  ))}
                  <Link
                    href="/settings"
                    role="menuitem"
                    onClick={() => setIsProfileMenuOpen(false)}
                    style={{
                      display: 'flex',
                      alignItems: 'center',
                      gap: 9,
                      textDecoration: 'none',
                      color: currentPath === '/settings' ? '#A7F3D0' : '#E5E7EB',
                      fontSize: 12,
                      fontWeight: 600,
                      padding: '8px 10px',
                      borderRadius: 8,
                    }}
                  >
                    <span style={{ width: 16, textAlign: 'center' }}>⚙</span>
                    <span>{currentLang === 'ur' ? 'ترتیبات' : currentLang === 'ar' ? 'الإعدادات' : 'Settings'}</span>
                  </Link>
                  <div style={{ padding: '6px 10px 4px', borderTop: '1px solid rgba(255,255,255,0.1)' }}>
                    <CloudSyncBadge currentLang={currentLang} />
                  </div>
                </div>
              )}
            </div>
          </div>
        </div>
      </div>
    </>
  );
};
