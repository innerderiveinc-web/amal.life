import React, { useEffect } from 'react';
import Link from 'next/link';
import { useLanguage } from '../../context/LanguageContext';

export interface NavAppItem {
  title: string;
  titleUrdu: string;
  titleArabic?: string;
  titleRoman?: string;
  href: string;
  icon: string;
}

export interface AppsLauncherPopoverProps {
  isOpen: boolean;
  onToggle: () => void;
  onClose: () => void;
  allApps: NavAppItem[];
  currentLang: 'en' | 'ur' | 'ar' | 'roman';
  currentPath: string;
}

export const AppsLauncherPopover: React.FC<AppsLauncherPopoverProps> = ({
  isOpen,
  onToggle,
  onClose,
  allApps,
  currentLang,
  currentPath,
}) => {
  const { t } = useLanguage();

  useEffect(() => {
    if (!isOpen) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    document.addEventListener('keydown', onKeyDown);
    return () => document.removeEventListener('keydown', onKeyDown);
  }, [isOpen, onClose]);

  return (
    <div style={{ position: 'relative' }}>
      <button
        onClick={onToggle}
        aria-haspopup="true"
        aria-expanded={isOpen}
        aria-label="Open AMAL All Apps and Hubs Menu"
        style={{
          display: 'flex',
          alignItems: 'center',
          gap: 6,
          border: '1px solid #E2E8F0',
          borderRadius: 8,
          padding: '6px 12px',
          minHeight: 38,
          backgroundColor: isOpen ? '#064E3B' : '#FFFFFF',
          color: isOpen ? '#FFFFFF' : '#1E293B',
          fontSize: 12,
          fontWeight: 700,
          cursor: 'pointer',
          boxShadow: '0 1px 2px rgba(0,0,0,0.04)',
          transition: 'all 0.15s ease',
        }}
        title={`All ${allApps.length} AMAL OS Applications & Tools`}
      >
        <span style={{ fontSize: 13 }}>⠿</span>
        <span>
          {currentLang === 'ur'
            ? 'تمام ایپس'
            : currentLang === 'ar'
            ? 'جميع التطبيقات'
            : currentLang === 'roman'
            ? 'Tamam Apps'
            : 'All Apps'}
        </span>
      </button>

      {/* 9-Dots Popover Grid */}
      {isOpen && (
        <div
          role="menu"
          aria-label={t('All Apps', 'تمام ایپس', 'جميع التطبيقات', 'Tamam Apps')}
          style={{
            position: 'absolute',
            top: '115%',
            right: 0,
            backgroundColor: '#FFFFFF',
            borderRadius: 14,
            boxShadow: '0 20px 25px -5px rgba(0, 0, 0, 0.15), 0 10px 10px -5px rgba(0, 0, 0, 0.08)',
            border: '1px solid #E5E7EB',
            width: 'min(380px, calc(100vw - 32px))',
            padding: 16,
            zIndex: 1200,
          }}
        >
          <div
            style={{
              display: 'flex',
              justifyContent: 'space-between',
              alignItems: 'center',
              marginBottom: 12,
              paddingBottom: 8,
              borderBottom: '1px solid #F3F4F6',
            }}
          >
            <span style={{ fontSize: 13, fontWeight: 800, color: '#111827' }}>
              {t(`AMAL OS SUITE (${allApps.length})`, `عمل او ایس مکمل سویٹ (${allApps.length})`, `حزمة AMAL OS (${allApps.length})`, `AMAL OS SUITE (${allApps.length})`)}
            </span>
            <span style={{ display: 'flex', alignItems: 'center', gap: 8 }}>
              <span style={{ fontSize: 11, color: '#047857', fontWeight: 600 }}>
                {t('Local Offline Engines', 'مقامی آف لائن انجن', 'محركات محلية بدون إنترنت', 'Local Offline Engines')}
              </span>
              <button
                type="button"
                onClick={onClose}
                aria-label={t('Close All Apps menu', 'تمام ایپس مینو بند کریں', 'إغلاق قائمة التطبيقات', 'Tamam Apps menu band karein')}
                style={{ border: '1px solid #E5E7EB', backgroundColor: '#F9FAFB', borderRadius: 8, width: 30, height: 30, cursor: 'pointer', fontSize: 14, lineHeight: 1, color: '#374151' }}
              >
                ✕
              </button>
            </span>
          </div>

          <div
            style={{
              display: 'grid',
              gridTemplateColumns: 'repeat(3, 1fr)',
              gap: 10,
            }}
          >
            {allApps.map((app) => (
              <Link
                key={app.href}
                href={app.href}
                onClick={onClose}
                style={{
                  display: 'flex',
                  flexDirection: 'column',
                  alignItems: 'center',
                  textAlign: 'center',
                  padding: '10px 6px',
                  minWidth: 0,
                  overflowWrap: 'anywhere',
                  borderRadius: 8,
                  textDecoration: 'none',
                  backgroundColor: currentPath === app.href ? '#ECFDF5' : '#F9FAFB',
                  border: `1px solid ${currentPath === app.href ? '#A7F3D0' : '#F3F4F6'}`,
                }}
              >
                <span style={{ fontSize: 22, marginBottom: 4 }}>{app.icon}</span>
                <span style={{ fontSize: 11, fontWeight: 700, color: '#1F2937', lineHeight: 1.2 }}>
                  {currentLang === 'roman'
                    ? app.titleRoman || app.titleUrdu || app.title
                    : currentLang === 'ur'
                    ? app.titleUrdu
                    : currentLang === 'ar'
                    ? app.titleArabic || app.titleUrdu || app.title
                    : app.title}
                </span>
              </Link>
            ))}
          </div>
        </div>
      )}
    </div>
  );
};
