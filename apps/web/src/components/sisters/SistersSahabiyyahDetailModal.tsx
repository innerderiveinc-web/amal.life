import React, { useState, useEffect, memo } from 'react';
import { SahabiyyatProfile } from '../../lib/women-sanctuary-data';
import { SAHABIYYAT_ROMAN_URDU } from '../../data/sahabiyyat-roman-urdu';
import { saveBookmark, isBookmarked, recordReadingHistory } from '../../lib/bookmarks-store';
import { showAmalToast } from '../Toast';
import { useLanguage } from '../../context/LanguageContext';

interface SistersSahabiyyahDetailModalProps {
  sah: SahabiyyatProfile;
  isUrdu?: boolean;
  onClose: () => void;
  onOpenSanad: (
    title: string,
    author: string,
    hash: string,
    citation: string,
    notesUrdu: string,
    notesEnglish: string,
    consensusUrdu: string
  ) => void;
  onGenerateCard: (sah: SahabiyyatProfile) => void;
}

function SistersSahabiyyahDetailModalInner({
  sah,
  onClose,
  onOpenSanad,
  onGenerateCard,
}: SistersSahabiyyahDetailModalProps) {
  const { language, t } = useLanguage();
  const isRtl = language === 'ur' || language === 'ar';
  const [activeSection, setActiveSection] = useState<'bio' | 'hadith' | 'milestones' | 'scholars' | 'lessons'>('bio');
  const [isSaved, setIsSaved] = useState(false);

  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [onClose]);

  useEffect(() => {
    if (sah) {
      setIsSaved(isBookmarked(`sah_${sah.id}`));
      recordReadingHistory({
        id: `sah_${sah.id}`,
        titleUrdu: sah.nameUrdu,
        titleEnglish: sah.nameEnglish,
        categoryLabel: sah.profileCategory === 'quranic_exemplar' ? 'Qur\'anic Exemplar' : 'Sahabiyyat',
        routeUrl: '/sisters',
      });
    }
  }, [sah]);

  const handleToggleBookmark = () => {
    const saved = saveBookmark({
      id: `sah_${sah.id}`,
      category: 'sahabiyyat',
      titleArabic: sah.nameArabic,
      titleUrdu: sah.nameUrdu,
      titleEnglish: sah.nameEnglish,
      sourceOrAuthor: sah.titleUrdu,
      targetId: sah.id,
      excerpt: sah.biographyUrdu.slice(0, 80) + '...',
    });
    setIsSaved(saved);
    showAmalToast(
      saved
        ? t('Biography saved to bookmarks', 'سوانح محفوظ کر لی گئی', 'تم حفظ السيرة في المفضلات', 'Sawaneh mehfooz kar li gayi')
        : t('Bookmark removed', 'بک مارک ہٹا دیا گیا', 'تمت إزالة الإشارة المرجعية', 'Bookmark hata diya gaya'),
      saved ? 'success' : 'info'
    );
  };

  const roman = SAHABIYYAT_ROMAN_URDU[sah.id];
  const isRoman = language === 'roman';
  const paragraphsUrdu = sah.exhaustiveBiographyUrdu || [sah.biographyUrdu];
  const paragraphsEnglish = sah.exhaustiveBiographyEnglish || [sah.biographyEnglish];
  const paragraphsRoman = roman?.exhaustiveBiographyRomanUrdu || sah.exhaustiveBiographyRomanUrdu || (sah.biographyRomanUrdu ? [sah.biographyRomanUrdu] : paragraphsEnglish);
  const bioParagraphs = (language === 'ur' || language === 'ar')
    ? paragraphsUrdu
    : language === 'roman'
      ? paragraphsRoman
      : paragraphsEnglish;

  return (
    <div
      style={{
        position: 'fixed',
        top: 0,
        left: 0,
        right: 0,
        bottom: 0,
        backgroundColor: 'rgba(5, 46, 22, 0.7)',
        backdropFilter: 'blur(6px)',
        zIndex: 9999,
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'center',
        padding: '16px',
      }}
      onClick={onClose}
    >
      <div
        style={{
          backgroundColor: '#FFFFFF',
          borderRadius: 20,
          width: '100%',
          maxWidth: 820,
          maxHeight: '92vh',
          display: 'flex',
          flexDirection: 'column',
          boxShadow: '0 25px 50px -12px rgba(0, 0, 0, 0.35)',
          overflow: 'hidden',
          border: '1px solid #D1FAE5',
        }}
        onClick={(e) => e.stopPropagation()}
      >
        {/* Modal Header */}
        <div
          style={{
            background: 'linear-gradient(135deg, #064E3B 0%, #047857 60%, #059669 100%)',
            color: '#FFFFFF',
            padding: '24px 28px',
            position: 'relative',
          }}
        >
          <div
            style={{
              position: 'absolute',
              top: 18,
              left: isRtl ? 18 : 'auto',
              right: isRtl ? 'auto' : 18,
              display: 'flex',
              alignItems: 'center',
              gap: 8,
            }}
          >
            <button
              onClick={handleToggleBookmark}
              style={{
                background: isSaved ? '#FEF3C7' : 'rgba(255, 255, 255, 0.15)',
                color: isSaved ? '#92400E' : '#FFFFFF',
                border: isSaved ? '1px solid #FDE68A' : 'none',
                borderRadius: 8,
                padding: '6px 12px',
                fontSize: 12,
                fontWeight: 700,
                cursor: 'pointer',
                display: 'flex',
                alignItems: 'center',
                gap: 5,
                transition: 'all 0.2s',
              }}
              title={isSaved ? t('Remove Bookmark', 'بک مارک ہٹائیں', 'إزالة الإشارة', 'Bookmark Hatayein') : t('Save for Later', 'بعد کے لیے محفوظ کریں', 'حفظ لاحقاً', 'Baad ke liye mahfooz karein')}
            >
              <span>{isSaved ? '🔖' : '📑'}</span>
              <span>{isSaved ? t('Saved', 'محفوظ شدہ', 'تم الحفظ', 'Mahfooz Shuda') : t('Bookmark', 'بک مارک', 'إشارة مرجعية', 'Bookmark')}</span>
            </button>

            <button
              onClick={onClose}
              aria-label="Close"
              style={{
                background: 'rgba(255, 255, 255, 0.15)',
                border: 'none',
                borderRadius: '50%',
                width: 36,
                height: 36,
                color: '#FFFFFF',
                fontSize: 20,
                cursor: 'pointer',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                transition: 'background 0.2s',
              }}
            >
              ✕
            </button>
          </div>

          <div style={{ display: 'flex', alignItems: 'center', gap: 10, marginBottom: 8 }}>
            <span
              style={{
                backgroundColor: 'rgba(251, 191, 36, 0.25)',
                color: '#FDE68A',
                border: '1px solid rgba(251, 191, 36, 0.4)',
                padding: '3px 12px',
                borderRadius: 20,
                fontSize: 12,
                fontWeight: 700,
                letterSpacing: 0.5,
              }}
            >
              {t(sah.titleEnglish, sah.titleUrdu, sah.titleUrdu, roman?.titleRomanUrdu || sah.titleEnglish)}
            </span>
            <span style={{ fontSize: 13, color: '#A7F3D0' }}>{isRoman ? (roman?.eraRomanUrdu || sah.era) : isRtl ? sah.era : (sah.eraEnglish || sah.era)}</span>
          </div>

          <h2
            style={{
              fontSize: 26,
              fontWeight: 800,
              margin: '0 0 4px 0',
              fontFamily: isRtl ? "'Jameel Noori Nastaleeq', 'Noto Nastaliq Urdu', serif" : 'inherit',
              lineHeight: 1.4,
            }}
          >
            {language === 'ar' ? sah.nameArabic : (language === 'ur' ? sah.nameUrdu : (language === 'roman' ? (sah.nameEnglish || sah.nameUrdu) : sah.nameEnglish))}
          </h2>

          {language !== 'ar' && (
            <div style={{ fontSize: 14, color: '#D1FAE5', fontWeight: 600, direction: 'rtl' }}>
              {sah.nameArabic}
            </div>
          )}

          {sah.profileCategory === 'quranic_exemplar' && (
            <div style={{ fontSize: 12, fontWeight: 800, color: '#FDE68A', marginTop: 6 }}>
              {t('Qur\'anic exemplar — not a Sahabiyyah', 'قرآنی مثال — صحابیہ نہیں', 'مثال قرآني — ليست صحابية', 'Qur\'ani misal — Sahabiyyah nahi')}
            </div>
          )}
          <div style={{ fontSize: 13, color: '#A7F3D0', marginTop: 6 }}>
            {isRoman ? (roman?.kinshipRomanUrdu || sah.kinshipToProphetEnglish || sah.kinshipToProphet) : isRtl ? sah.kinshipToProphet : (sah.kinshipToProphetEnglish || sah.kinshipToProphet)}
          </div>
        </div>

        {/* Section Navigation Tabs */}
        <div
          style={{
            display: 'flex',
            borderBottom: '1px solid #E5E7EB',
            backgroundColor: '#F9FAFB',
            padding: '0 16px',
            overflowX: 'auto',
            gap: 4,
          }}
        >
          <button
            onClick={() => setActiveSection('bio')}
            style={{
              padding: '12px 16px',
              border: 'none',
              borderBottom: activeSection === 'bio' ? '3px solid #047857' : '3px solid transparent',
              backgroundColor: 'transparent',
              color: activeSection === 'bio' ? '#064E3B' : '#6B7280',
              fontWeight: activeSection === 'bio' ? 700 : 500,
              fontSize: 14,
              cursor: 'pointer',
              whiteSpace: 'nowrap',
            }}
          >
            📖 {t('Detailed Biography', 'مفصل سوانحِ حیات', 'السيرة التفصيلية', 'Mufassal Sawaneh-e-Hayat')}
          </button>

          {sah.propheticPraiseHadithArabic && (
            <button
              onClick={() => setActiveSection('hadith')}
              style={{
                padding: '12px 16px',
                border: 'none',
                borderBottom: activeSection === 'hadith' ? '3px solid #047857' : '3px solid transparent',
                backgroundColor: 'transparent',
                color: activeSection === 'hadith' ? '#064E3B' : '#6B7280',
                fontWeight: activeSection === 'hadith' ? 700 : 500,
                fontSize: 14,
                cursor: 'pointer',
                whiteSpace: 'nowrap',
              }}
            >
              ✨ {t('Prophetic Praise', 'فرمانِ مصطفیٰ ﷺ', 'المدائح النبوية ﷺ', 'Farman-e-Mustafa ﷺ')}
            </button>
          )}

          {sah.majorHistoricalMilestones && sah.majorHistoricalMilestones.length > 0 && (
            <button
              onClick={() => setActiveSection('milestones')}
              style={{
                padding: '12px 16px',
                border: 'none',
                borderBottom: activeSection === 'milestones' ? '3px solid #047857' : '3px solid transparent',
                backgroundColor: 'transparent',
                color: activeSection === 'milestones' ? '#064E3B' : '#6B7280',
                fontWeight: activeSection === 'milestones' ? 700 : 500,
                fontSize: 14,
                cursor: 'pointer',
                whiteSpace: 'nowrap',
              }}
            >
              🏛️ {t('Historical Milestones', 'تاریخی سنگِ میل', 'المحطات التاريخية', 'Tareekhi Sang-e-Meel')}
            </button>
          )}

          {sah.classicalScholarlyEndorsements && sah.classicalScholarlyEndorsements.length > 0 && (
            <button
              onClick={() => setActiveSection('scholars')}
              style={{
                padding: '12px 16px',
                border: 'none',
                borderBottom: activeSection === 'scholars' ? '3px solid #047857' : '3px solid transparent',
                backgroundColor: 'transparent',
                color: activeSection === 'scholars' ? '#064E3B' : '#6B7280',
                fontWeight: activeSection === 'scholars' ? 700 : 500,
                fontSize: 14,
                cursor: 'pointer',
                whiteSpace: 'nowrap',
              }}
            >
              📜 {t('Scholarly Testimonies', 'کبار ائمہ کی توثیق', 'شهادات كبار العلماء', 'Kibar Aimma Ki Tauseeq')}
            </button>
          )}

          <button
            onClick={() => setActiveSection('lessons')}
            style={{
              padding: '12px 16px',
              border: 'none',
              borderBottom: activeSection === 'lessons' ? '3px solid #047857' : '3px solid transparent',
              backgroundColor: 'transparent',
              color: activeSection === 'lessons' ? '#064E3B' : '#6B7280',
              fontWeight: activeSection === 'lessons' ? 700 : 500,
              fontSize: 14,
              cursor: 'pointer',
              whiteSpace: 'nowrap',
            }}
          >
            💡 {t('Daily Sunnah Lessons', 'عملی اسباق', 'الدروس والفوائد العملية', 'Amali Asbaaq')}
          </button>
        </div>

        {/* Modal Scrollable Body */}
        <div
          style={{
            padding: '24px 28px',
            overflowY: 'auto',
            flex: 1,
            display: 'flex',
            flexDirection: 'column',
            gap: 20,
          }}
        >
          {/* SECTION: BIOGRAPHY */}
          {activeSection === 'bio' && (
            <div style={{ display: 'flex', flexDirection: 'column', gap: 16 }}>
              {sah.lineageAndBackgroundUrdu && (
                <div
                  style={{
                    backgroundColor: '#F0FDF4',
                    border: '1px solid #BBF7D0',
                    borderRadius: 12,
                    padding: '16px 20px',
                  }}
                >
                  <div
                    style={{
                      fontSize: 13,
                      fontWeight: 800,
                      color: '#166534',
                      marginBottom: 6,
                      display: 'flex',
                      alignItems: 'center',
                      gap: 6,
                    }}
                  >
                    <span>🌿</span>
                    <span>{t('Noble Lineage & Background', 'مبارک نسب و خاندانی پس منظر', 'النسب الشريف والخلفية الكريمة', 'Mubarak Nasab o Khandani Pas-e-Manzar')}</span>
                  </div>
                  <p
                    style={{
                      margin: 0,
                      fontSize: 14,
                      lineHeight: 1.8,
                      color: '#1F2937',
                      textAlign: isRtl ? 'right' : 'left',
                      direction: isRtl ? 'rtl' : 'ltr',
                    }}
                  >
                    {(language === 'ur' || language === 'ar') ? sah.lineageAndBackgroundUrdu : language === 'roman' ? (roman?.lineageRomanUrdu || sah.lineageAndBackgroundRomanUrdu || sah.lineageAndBackgroundEnglish) : sah.lineageAndBackgroundEnglish}
                  </p>
                </div>
              )}

              {/* Grand Prophetic Praise Hadith Banner in Bio */}
              {sah.propheticPraiseHadithArabic && (
                <div
                  style={{
                    backgroundColor: '#FFFBEB',
                    border: '1.5px solid #FDE68A',
                    borderRadius: 14,
                    padding: '20px 22px',
                    boxShadow: '0 4px 12px rgba(217, 119, 6, 0.08)',
                  }}
                >
                  <div
                    style={{
                      fontSize: 12.5,
                      fontWeight: 800,
                      color: '#B45309',
                      marginBottom: 10,
                      display: 'flex',
                      alignItems: 'center',
                      gap: 6,
                    }}
                  >
                    <span>👑</span>
                    <span>{t('Prophetic Hadith in Her Praise (Fazail):', 'فرمانِ رسول اللہ ﷺ میں شان، فضیلت و منقبت:', 'الأحاديث النبوية في الفضائل والمناقب:', 'Farman-e-Rasool ﷺ Mein Fazilat o Manqabat:')}</span>
                  </div>

                  <div
                    dir="rtl"
                    style={{
                      fontSize: 19,
                      lineHeight: 2,
                      color: '#1E293B',
                      fontFamily: "'Amiri', 'Traditional Arabic', serif",
                      textAlign: 'center',
                      padding: '14px 18px',
                      backgroundColor: '#FFFFFF',
                      borderRadius: 10,
                      border: '1px dashed #FCD34D',
                      marginBottom: 12,
                    }}
                  >
                    {sah.propheticPraiseHadithArabic}
                  </div>

                  <div
                    style={{
                      fontSize: 14.5,
                      lineHeight: 1.8,
                      color: '#374151',
                      direction: isRtl ? 'rtl' : 'ltr',
                      textAlign: isRtl ? 'right' : 'left',
                    }}
                  >
                    <strong>{t('Translation:', 'اردو ترجمہ:', 'المعنى:', 'Tarjuma:')} </strong>
                    {(language === 'ur' || language === 'ar') ? sah.propheticPraiseHadithUrdu : language === 'roman' ? (roman?.propheticPraiseRomanUrdu || sah.propheticPraiseHadithRomanUrdu || sah.propheticPraiseHadithEnglish) : sah.propheticPraiseHadithEnglish}
                  </div>

                  {sah.propheticPraiseSource && (
                    <div
                      style={{
                        marginTop: 8,
                        fontSize: 11.5,
                        color: '#92400E',
                        fontWeight: 700,
                        textAlign: isRtl ? 'left' : 'right',
                      }}
                    >
                      {isRoman ? (roman?.propheticPraiseSourceRomanUrdu || sah.propheticPraiseSource) : isRtl ? sah.propheticPraiseSource : (sah.propheticPraiseSourceEnglish || sah.propheticPraiseSource)}
                    </div>
                  )}
                </div>
              )}

              <div>
                <h4
                  style={{
                    fontSize: 16,
                    fontWeight: 800,
                    color: '#064E3B',
                    margin: '0 0 12px 0',
                    borderBottom: '2px solid #E5E7EB',
                    paddingBottom: 6,
                  }}
                >
                  {t('Exhaustive Biographical Treatise', 'سیرت و سوانح کی مفصل علمی تفصیلات', 'تفاصيل السيرة والترجمة العلمية', 'Seerat o Sawaneh Ki Mufassal Ilmi Tafseelat')}
                </h4>

                <div style={{ display: 'flex', flexDirection: 'column', gap: 14 }}>
                  {bioParagraphs.map((paragraph, idx) => (
                    <div
                      key={idx}
                      style={{
                        fontSize: 15,
                        lineHeight: 1.9,
                        color: '#1F2937',
                        textAlign: isRtl ? 'right' : 'left',
                        direction: isRtl ? 'rtl' : 'ltr',
                        padding: '10px 14px',
                        backgroundColor: idx % 2 === 0 ? '#FFFFFF' : '#FAFAFA',
                        borderRadius: 8,
                        borderLeft: !isRtl ? '3px solid #059669' : 'none',
                        borderRight: isRtl ? '3px solid #059669' : 'none',
                      }}
                    >
                      {paragraph}
                    </div>
                  ))}
                </div>
              </div>

              {/* Sourced from Classical Reference */}
              <div
                style={{
                  backgroundColor: '#F3F4F6',
                  borderRadius: 10,
                  padding: '10px 16px',
                  fontSize: 12,
                  color: '#4B5563',
                  display: 'flex',
                  justifyContent: 'space-between',
                  alignItems: 'center',
                }}
              >
                <span>
                  <strong>{t('Classical Reference:', 'ماخذ و حوالہ:', 'المصدر والمرجع:', 'Makhaz o Hawala:')}</strong> {isRoman ? (roman?.classicalCitationRomanUrdu || sah.classicalCitation) : isRtl ? sah.classicalCitation : (sah.classicalCitationEnglish || sah.classicalCitation)}
                </span>
                <span style={{ color: '#475569' }}>{t('See classical citation below — AMAL does not issue sanad certificates', 'کلاسیکی حوالہ نیچے دیکھیں — AMAL سند سرٹیفکیٹ جاری نہیں کرتا', 'انظر المرجع الكلاسيكي أدناه', 'Classical hawala neeche dekhein — AMAL sanad certificate jari nahi karta')}</span>
              </div>
            </div>
          )}

          {/* SECTION: PROPHETIC PRAISE */}
          {activeSection === 'hadith' && sah.propheticPraiseHadithArabic && (
            <div style={{ display: 'flex', flexDirection: 'column', gap: 16 }}>
              <div
                style={{
                  backgroundColor: '#FFFBEB',
                  border: '1px solid #FDE68A',
                  borderRadius: 16,
                  padding: 24,
                  boxShadow: '0 4px 12px rgba(217, 119, 6, 0.08)',
                }}
              >
                <div
                  style={{
                    fontSize: 13,
                    fontWeight: 800,
                    color: '#B45309',
                    marginBottom: 12,
                    display: 'flex',
                    alignItems: 'center',
                    gap: 6,
                  }}
                >
                  <span>👑</span>
                  <span>{t('Prophetic Hadith in Praise & Virtues', 'فرمانِ رسول اللہ ﷺ میں شان و منقبت', 'أحاديث نبوية في الفضائل والمناقب', 'Farman-e-Rasool ﷺ Mein Shan o Manqabat')}</span>
                </div>

                <div
                  style={{
                    fontSize: 20,
                    lineHeight: 2.1,
                    color: '#1E293B',
                    fontFamily: "'Amiri', 'Traditional Arabic', 'Scheherazade', serif",
                    direction: 'rtl',
                    textAlign: 'center',
                    padding: '16px 20px',
                    backgroundColor: '#FFFFFF',
                    borderRadius: 12,
                    border: '1px dashed #FCD34D',
                    marginBottom: 16,
                  }}
                >
                  {sah.propheticPraiseHadithArabic}
                </div>

                <div
                  style={{
                    fontSize: 15,
                    lineHeight: 1.8,
                    color: '#374151',
                    marginBottom: 10,
                    direction: isRtl ? 'rtl' : 'ltr',
                    textAlign: isRtl ? 'right' : 'left',
                  }}
                >
                  <strong>{t('Translation:', 'اردو ترجمہ:', 'الترجمة والمعنى:', 'Tarjuma:')} </strong>
                  {(language === 'ur' || language === 'ar') ? sah.propheticPraiseHadithUrdu : language === 'roman' ? (roman?.propheticPraiseRomanUrdu || sah.propheticPraiseHadithRomanUrdu || sah.propheticPraiseHadithEnglish || sah.propheticPraiseHadithUrdu) : (sah.propheticPraiseHadithEnglish || sah.propheticPraiseHadithUrdu)}
                </div>

                {isRtl && sah.propheticPraiseHadithEnglish && (
                  <div
                    style={{
                      fontSize: 14,
                      lineHeight: 1.7,
                      color: '#4B5563',
                      borderTop: '1px solid #FEF3C7',
                      paddingTop: 10,
                    }}
                  >
                    <strong>{t('English Translation: ', 'انگریزی ترجمہ: ', 'الترجمة الإنجليزية: ', 'English Tarjuma: ')}</strong>
                    {sah.propheticPraiseHadithEnglish}
                  </div>
                )}

                {sah.propheticPraiseSource && (
                  <div
                    style={{
                      marginTop: 12,
                      fontSize: 12,
                      color: '#92400E',
                      fontWeight: 700,
                      textAlign: 'right',
                    }}
                  >
                    {isRoman ? (roman?.propheticPraiseSourceRomanUrdu || sah.propheticPraiseSource) : isRtl ? sah.propheticPraiseSource : (sah.propheticPraiseSourceEnglish || sah.propheticPraiseSource)}
                  </div>
                )}
              </div>
            </div>
          )}

          {/* SECTION: MILESTONES */}
          {activeSection === 'milestones' && sah.majorHistoricalMilestones && (
            <div style={{ display: 'flex', flexDirection: 'column', gap: 16 }}>
              <h4
                style={{
                  fontSize: 16,
                  fontWeight: 800,
                  color: '#064E3B',
                  margin: 0,
                }}
              >
                {t('Historical Achievements & Milestones', 'تاریخی کارنامے اور اہم سنگِ میل', 'الإنجازات والمحطات التاريخية', 'Tareekhi Karnamey Aur Aham Sang-e-Meel')}
              </h4>

              <div style={{ display: 'flex', flexDirection: 'column', gap: 12 }}>
                {sah.majorHistoricalMilestones.map((ms, idx) => (
                  <div
                    key={idx}
                    style={{
                      display: 'flex',
                      gap: 14,
                      alignItems: 'flex-start',
                      backgroundColor: '#FFFFFF',
                      padding: 16,
                      borderRadius: 12,
                      border: '1px solid #E5E7EB',
                      boxShadow: '0 1px 4px rgba(0,0,0,0.03)',
                    }}
                  >
                    <div
                      style={{
                        backgroundColor: '#ECFDF5',
                        color: '#047857',
                        width: 32,
                        height: 32,
                        borderRadius: '50%',
                        display: 'flex',
                        alignItems: 'center',
                        justifyContent: 'center',
                        fontWeight: 800,
                        fontSize: 14,
                        flexShrink: 0,
                      }}
                    >
                      {idx + 1}
                    </div>

                    <div style={{ flex: 1, direction: isRtl ? 'rtl' : 'ltr', textAlign: isRtl ? 'right' : 'left' }}>
                      <div
                        style={{
                          fontSize: 15,
                          fontWeight: 700,
                          color: '#064E3B',
                          marginBottom: 4,
                        }}
                      >
                        {(language === 'ur' || language === 'ar') ? ms.eventTitleUrdu : isRoman ? (roman?.milestonesRomanUrdu?.[idx]?.eventTitleRomanUrdu || ms.eventTitleEnglish) : ms.eventTitleEnglish}
                      </div>
                      <div style={{ fontSize: 13, color: '#4B5563', lineHeight: 1.7 }}>
                        {(language === 'ur' || language === 'ar') ? ms.descriptionUrdu : isRoman ? (roman?.milestonesRomanUrdu?.[idx]?.descriptionRomanUrdu || ms.descriptionEnglish) : ms.descriptionEnglish}
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          )}

          {/* SECTION: SCHOLARLY ENDORSEMENTS */}
          {activeSection === 'scholars' && sah.classicalScholarlyEndorsements && (
            <div style={{ display: 'flex', flexDirection: 'column', gap: 16 }}>
              <h4
                style={{
                  fontSize: 16,
                  fontWeight: 800,
                  color: '#064E3B',
                  margin: 0,
                }}
              >
                {t('Classical Scholars — Summary (Khulasa / Paraphrase)', 'کبار ائمہ کے موقف کا خلاصہ', 'خلاصة مواقف كبار الأئمة', 'Kibar Aimma Ke Mauqif Ka Khulasa')}
              </h4>

              <p style={{ margin: 0, fontSize: 12.5, color: '#92400E', backgroundColor: '#FFFBEB', border: '1px solid #FDE68A', borderRadius: 8, padding: '8px 12px', lineHeight: 1.6 }}>
                {t('Note: the summaries below are paraphrase (khulasa) of the named scholar\'s position, not word-for-word quotations. No page number or Arabic original is recorded; scholar review is pending.', 'نوٹ: ذیل کے خلاصے متعلقہ عالم کے موقف کا خلاصہ ہیں، لفظ بہ لفظ اقتباس نہیں۔ صفحہ نمبر یا عربی اصل درج نہیں؛ علمی جائزہ زیرِ التوا ہے۔', 'ملاحظة: الخلاصات التالية تلخيص لموقف العالم المذكور وليست اقتباسات حرفية. لا يوجد رقم صفحة أو أصل عربي مسجل؛ المراجعة العلمية قيد الانتظار.', 'Note: neeche ke khulase mutalliqah aalim ke mauqif ka khulasa hain, lafz-ba-lafz iqtibas nahi. Safha number ya Arabi asal darj nahi; scholar review pending hai.')}
              </p>
              <div style={{ display: 'flex', flexDirection: 'column', gap: 14 }}>
                {sah.classicalScholarlyEndorsements.map((sc, idx) => (
                  <div
                    key={idx}
                    style={{
                      backgroundColor: '#F8FAFC',
                      border: '1px solid #CBD5E1',
                      borderRadius: 12,
                      padding: 18,
                    }}
                  >
                    <div
                      style={{
                        display: 'flex',
                        justifyContent: 'space-between',
                        alignItems: 'center',
                        marginBottom: 10,
                        borderBottom: '1px solid #E2E8F0',
                        paddingBottom: 6,
                      }}
                    >
                      <span style={{ fontSize: 14, fontWeight: 800, color: '#1E293B' }}>
                        {(language === 'ur' || language === 'ar') ? sc.scholarNameUrdu : isRoman ? (roman?.endorsementsRomanUrdu?.[idx]?.scholarNameRomanUrdu || sc.scholarNameEnglish) : sc.scholarNameEnglish}
                      </span>
                      <span
                        style={{
                          fontSize: 12,
                          color: '#047857',
                          backgroundColor: '#ECFDF5',
                          padding: '2px 8px',
                          borderRadius: 6,
                          fontWeight: 600,
                        }}
                      >
                        {sc.bookTitle}
                      </span>
                    </div>

                    <p
                      style={{
                        margin: 0,
                        fontSize: 14,
                        lineHeight: 1.8,
                        color: '#334155',
                        fontStyle: 'italic',
                        direction: isRtl ? 'rtl' : 'ltr',
                        textAlign: isRtl ? 'right' : 'left',
                      }}
                    >
                      <strong>{t('Khulasa: ', 'خلاصہ: ', 'الخلاصة: ', 'Khulasa: ')}</strong>{(language === 'ur' || language === 'ar') ? sc.paraphraseQuoteUrdu : isRoman ? (roman?.endorsementsRomanUrdu?.[idx]?.paraphraseQuoteRomanUrdu || sc.paraphraseQuoteEnglish) : sc.paraphraseQuoteEnglish}
                    </p>
                  </div>
                ))}
              </div>
            </div>
          )}

          {/* SECTION: SUNNAH LESSONS */}
          {activeSection === 'lessons' && (
            <div style={{ display: 'flex', flexDirection: 'column', gap: 16 }}>
              <h4
                style={{
                  fontSize: 16,
                  fontWeight: 800,
                  color: '#064E3B',
                  margin: 0,
                }}
              >
                {t(`${sah.dailySunnahLessons.length} Daily Sunnah & Moral Lessons`, `روزمرہ زندگی کے ${sah.dailySunnahLessons.length} عملی سنہری اسباق`, `${sah.dailySunnahLessons.length} دروس تربوية وسننية يومية`, `Rozmarrah Zindagi Ke ${sah.dailySunnahLessons.length} Amali Sunheri Asbaaq`)}
              </h4>

              <div style={{ display: 'flex', flexDirection: 'column', gap: 12 }}>
                {sah.dailySunnahLessons.map((lesson, idx) => (
                  <div
                    key={idx}
                    style={{
                      backgroundColor: '#F0FDF4',
                      border: '1px solid #BBF7D0',
                      borderRadius: 12,
                      padding: 16,
                      display: 'flex',
                      gap: 12,
                      alignItems: 'flex-start',
                    }}
                  >
                    <span style={{ fontSize: 20 }}>🌸</span>
                    <div style={{ flex: 1, direction: isRtl ? 'rtl' : 'ltr', textAlign: isRtl ? 'right' : 'left' }}>
                      <p style={{ margin: 0, fontSize: 14, lineHeight: 1.8, color: '#14532D', fontWeight: 600 }}>
                        {(language === 'ur' || language === 'ar') ? lesson.ur : isRoman ? (roman?.lessonsRomanUrdu?.[idx] || lesson.en) : lesson.en}
                      </p>
                    </div>
                  </div>
                ))}
              </div>

              {sah.heroicAttributes && (
                <div style={{ marginTop: 10 }}>
                  <div style={{ fontSize: 13, fontWeight: 700, color: '#4B5563', marginBottom: 8 }}>
                    {t('Heroic Attributes:', 'نمایاں ایمانی خصوصیات:', 'الصفات الإيمانية البارزة:', 'Numayan Imani Khasoosiyat:')}
                  </div>
                  <div style={{ display: 'flex', flexWrap: 'wrap', gap: 8 }}>
                    {(isRoman ? (roman?.heroicAttributesRomanUrdu || sah.heroicAttributesEnglish || sah.heroicAttributes) : isRtl ? sah.heroicAttributes : (sah.heroicAttributesEnglish || sah.heroicAttributes)).map((attr, idx) => (
                      <span
                        key={idx}
                        style={{
                          backgroundColor: '#E0E7FF',
                          color: '#3730A3',
                          fontSize: 12,
                          fontWeight: 700,
                          padding: '4px 12px',
                          borderRadius: 20,
                        }}
                      >
                        {attr}
                      </span>
                    ))}
                  </div>
                </div>
              )}
            </div>
          )}
        </div>

        {/* Modal Footer Actions */}
        <div
          style={{
            borderTop: '1px solid #E5E7EB',
            backgroundColor: '#F9FAFB',
            padding: '16px 24px',
            display: 'flex',
            justifyContent: 'space-between',
            alignItems: 'center',
            flexWrap: 'wrap',
            gap: 10,
          }}
        >
          <div style={{ display: 'flex', gap: 8 }}>
            <button
              onClick={() => onGenerateCard(sah)}
              style={{
                backgroundColor: '#FDF2F8',
                color: '#9D174D',
                border: '1px solid #FBCFE8',
                padding: '8px 14px',
                borderRadius: 8,
                fontSize: 13,
                fontWeight: 700,
                cursor: 'pointer',
                display: 'flex',
                alignItems: 'center',
                gap: 6,
              }}
            >
              <span>🎨</span>
              <span>{t('Generate Wisdom Card', 'حکمت کارڈ بنائیں', 'إنشاء بطاقة الحكمة', 'Hikmat Card Banayein')}</span>
            </button>

            <button
              onClick={() =>
                onOpenSanad(
                  sah.nameUrdu,
                  sah.titleUrdu,
                  '',
                  sah.classicalCitation,
                  sah.biographyUrdu,
                  sah.biographyEnglish,
                  t(
                    'Sources named in the classical citation below; verify in the original books',
                    'ماخذ کلاسیکی حوالے میں درج ہے؛ اصل کتابوں سے تصدیق کریں — علمی جائزہ زیرِ التوا ہے',
                    'المصدر مذكور في المرجع الكلاسيكي؛ تحقق من الكتب الأصلية — المراجعة العلمية قيد الانتظار',
                    'Makhaz classical hawale mein darj hain; asal kitabon se tasdeeq karein'
                  )
                )
              }
              style={{
                backgroundColor: '#ECFDF5',
                color: '#064E3B',
                border: '1px solid #A7F3D0',
                padding: '8px 14px',
                borderRadius: 8,
                fontSize: 13,
                fontWeight: 700,
                cursor: 'pointer',
                display: 'flex',
                alignItems: 'center',
                gap: 6,
              }}
            >
              <span>✓</span>
              <span>{t('Source Note', 'ماخذ نوٹ', 'ملاحظة المصدر', 'Makhaz Note')}</span>
            </button>
          </div>

          <button
            onClick={onClose}
            style={{
              backgroundColor: '#047857',
              color: '#FFFFFF',
              border: 'none',
              padding: '8px 20px',
              borderRadius: 8,
              fontSize: 13,
              fontWeight: 700,
              cursor: 'pointer',
            }}
          >
            {t('Done (Close)', 'مکمل پڑھ لیا (بند کریں)', 'إتمام القراءة (إغلاق)', 'Mukammal Parh Liya (Band Karein)')}
          </button>
        </div>
      </div>
    </div>
  );
}

export const SistersSahabiyyahDetailModal = memo(SistersSahabiyyahDetailModalInner);