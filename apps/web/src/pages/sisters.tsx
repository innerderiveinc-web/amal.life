import React, { useState, useEffect } from 'react';
import Head from 'next/head';
import { useLanguage } from '../context/LanguageContext';
import {
  SanctuaryBook,
  SanctuaryBookChapter,
  SahabiyyatProfile,
  FiqhRulingItem,
  MasnoonFamilyDua,
  WOMEN_CLASSICAL_CANON,
  SAHABIYYAT_PROFILES,
} from '../lib/women-sanctuary-data';
import { SanadVerificationModal } from '../components/authenticity/SanadVerificationModal';
import { SanadVerificationReport } from '../lib/authenticity-pipeline';
import {
  UniversalContentShareModal,
  UniversalCardPayload,
} from '../components/cards/UniversalContentShareModal';
import { SistersHeader, SanctuaryTab } from '../components/sisters/SistersHeader';
import { SistersLibraryTab } from '../components/sisters/SistersLibraryTab';
import { SistersSahabiyyatTab } from '../components/sisters/SistersSahabiyyatTab';
import { SistersFiqhTab } from '../components/sisters/SistersFiqhTab';
import { SistersDuasTab } from '../components/sisters/SistersDuasTab';
import { SistersVaultTab } from '../components/sisters/SistersVaultTab';
import { showAmalToast } from '../components/Toast';

export default function SistersSanctuaryPage() {
  const { language, isUrdu, isArabic, isRomanUrdu, t } = useLanguage();
  const [activeTab, setActiveTab] = useState<SanctuaryTab>('library');

  // Share Card Generator Modal State
  const [shareCardPayload, setShareCardPayload] = useState<UniversalCardPayload | null>(null);

  // Sanad Modal State
  const [selectedSanadReport, setSelectedSanadReport] = useState<SanadVerificationReport | null>(null);
  const [isSanadModalOpen, setIsSanadModalOpen] = useState(false);

  // Private PIN Vault State
  const [isPinLocked, setIsPinLocked] = useState(false);
  const [hasPinConfigured, setHasPinConfigured] = useState(false);
  const [isSettingUpPin, setIsSettingUpPin] = useState(false);

  // PWA Install Prompt State
  const [deferredPrompt, setDeferredPrompt] = useState<any>(null);
  const [installSuccessMessage, setInstallSuccessMessage] = useState(false);

  // Initialize PIN & PWA listeners
  useEffect(() => {
    if (typeof window !== 'undefined') {
      const storedPin = localStorage.getItem('amal_nisa_pin');
      if (storedPin) {
        setHasPinConfigured(true);
        setIsPinLocked(true);
      }

      const handleBeforeInstall = (e: any) => {
        e.preventDefault();
        setDeferredPrompt(e);
      };
      window.addEventListener('beforeinstallprompt', handleBeforeInstall);
      return () => window.removeEventListener('beforeinstallprompt', handleBeforeInstall);
    }
  }, []);

  const handleInstallPWA = async () => {
    if (deferredPrompt) {
      deferredPrompt.prompt();
      const choiceResult = await deferredPrompt.userChoice;
      if (choiceResult.outcome === 'accepted') {
        setInstallSuccessMessage(true);
        setTimeout(() => setInstallSuccessMessage(false), 5000);
      }
      setDeferredPrompt(null);
    } else {
      showAmalToast(
        t(
          'Tap your browser share/menu icon and select "Add to Home Screen" to install Amal Nisa as a standalone app.',
          'اپنے موبائل براؤزر کے مینیو (تین نقطوں یا شیئر بٹن) پر کلک کر کے "Add to Home Screen" یا "Install App" منتخب کریں۔',
          'انقر على أيقونة المشاركة أو القائمة في متصفحك واختر "إضافة إلى الشاشة الرئيسية".',
          'Apne mobile browser menu par click karke "Add to Home Screen" ya "Install App" select karein.'
        ),
        'info'
      );
    }
  };

  const handleOpenSanad = (
    title: string,
    author: string,
    _hash: string,
    citation: string,
    notesUrdu: string,
    notesEnglish: string,
    consensusUrdu: string
  ) => {
    const report: SanadVerificationReport = {
      id: 'source-note',
      source: 'CATALOGUE_SOURCE_NOTE' as any,
      sourceNameArabic: title,
      sourceNameUrdu: title,
      sourceNameEnglish: title,
      citationReference: citation,
      primaryNarrator: author,
      grading: 'MAQBOOL_MUTABAR' as any,
      gradingUrdu: 'درجہ متعین نہیں — ماخذ درج ہے، اصل کتاب سے تصدیق کریں',
      gradingEnglish: 'No grade assigned by AMAL — source named; verify in the original book',
      isVerifiedAuthentic: false,
      verificationTimestamp: new Date().toISOString(),
      verificationAuditNotes: {
        ur: notesUrdu,
        en: notesEnglish,
      },
      scholarlyConsensus: {
        ur: consensusUrdu,
        en: 'Source attribution as catalogued; AMAL has not audited every narration or edition.',
      },
      verificationHash: '',
    };
    setSelectedSanadReport(report);
    setIsSanadModalOpen(true);
  };

  const handleGenerateSahabiyyahCard = (sah: SahabiyyatProfile) => {
    const payload: UniversalCardPayload = {
      category: 'SAHABIYYAT',
      categoryLabelUrdu: sah.profileCategory === 'quranic_exemplar' ? 'قرآنی مثال (صحابیہ نہیں)' : 'اسوۂ صحابیات و امہات المؤمنین',
      categoryLabelEnglish: sah.profileCategory === 'quranic_exemplar' ? "Qur'anic Exemplar (not a Sahabiyyah)" : "13 Sahabiyyat + 2 Qur'ani Misalein",
      titleUrdu: sah.nameUrdu,
      titleEnglish: sah.nameEnglish,
      titleArabic: sah.nameArabic,
      arabicText: 'رَضِيَ اللَّهُ عَنْهَا',
      primaryTextUrdu: `${sah.titleUrdu} — ${sah.biographyUrdu}\n\nاسوہ و اسباق:\n${sah.dailySunnahLessons.map((l, i) => `${i + 1}. ${l.ur}`).join('\n')}`,
      secondaryTextEnglish: `${sah.titleEnglish} — ${sah.biographyEnglish}\n\nDaily Sunnah Lessons:\n${sah.dailySunnahLessons.map((l, i) => `${i + 1}. ${l.en}`).join('\n')}`,
      sourceCitation: sah.classicalCitation,
      badgeContext: sah.era,
    };
    setShareCardPayload(payload);
  };

  const handleGenerateDuaCard = (dua: MasnoonFamilyDua) => {
    const payload: UniversalCardPayload = {
      category: 'DUA',
      categoryLabelUrdu: 'مائیں و مسنون دعائیں',
      categoryLabelEnglish: 'Motherhood & Family Supplications',
      titleUrdu: dua.titleUrdu,
      titleEnglish: dua.titleEnglish,
      arabicText: dua.arabicText,
      primaryTextUrdu: `ترجمہ: ${dua.translationUrdu}\n\nفضیلت: ${dua.spiritualVirtueUrdu}`,
      secondaryTextEnglish: `Translation: ${dua.translationEnglish}\n\nVirtue: ${dua.spiritualVirtueEnglish || dua.spiritualVirtueUrdu}`,
      sourceCitation: dua.reference,
      badgeContext: t('Masnoon Supplication', 'مسنون دعا', 'دعاء مسنون', 'Masnoon Dua'),
    };
    setShareCardPayload(payload);
  };

  const handleGenerateFiqhCard = (item: FiqhRulingItem) => {
    const payload: UniversalCardPayload = {
      category: 'FIQH',
      categoryLabelUrdu: 'احکامِ نسواں و طہارت',
      categoryLabelEnglish: 'Fiqh & Purity for Women',
      titleUrdu: item.titleUrdu,
      titleEnglish: item.titleEnglish,
      arabicText: 'أَحْكَامُ الشَّرِيعَةِ وَالطَّهَارَةِ',
      primaryTextUrdu: `${item.summaryUrdu}\n\n${item.detailedRulingUrdu}\n\nعملی ہدایات:\n${item.practicalGuidelines.map((g) => `• ${g}`).join('\n')}`,
      secondaryTextEnglish: `${item.summaryEnglish}\n\n${item.detailedRulingEnglish || item.detailedRulingUrdu}\n\nGuidelines:\n${(item.practicalGuidelinesEnglish || item.practicalGuidelines).map((g) => `• ${g}`).join('\n')}`,
      sourceCitation: item.hanafiReference,
      badgeContext: t('Hanafi Jurisprudence', 'فقہ حنفی', 'الفقه الحنفي', 'Fiqh Hanafi'),
    };
    setShareCardPayload(payload);
  };

  const handleGenerateChapterCard = (book: SanctuaryBook, ch: SanctuaryBookChapter) => {
    const payload: UniversalCardPayload = {
      category: 'HADITH',
      categoryLabelUrdu: book.titleUrdu,
      categoryLabelEnglish: book.titleEnglish,
      titleUrdu: ch.titleUrdu,
      titleEnglish: ch.titleEnglish,
      arabicText: ch.arabicEvidence || 'مِنْ كُتُبِ أَهْلِ السُّنَّةِ وَالْجَمَاعَةِ',
      primaryTextUrdu: `${ch.summaryUrdu}\n\nاہم نکات:\n${ch.keyTakeaways.map((p) => `• ${p}`).join('\n')}`,
      secondaryTextEnglish: ch.summaryEnglish,
      sourceCitation: `${book.titleUrdu} (${book.authorUrdu}) • ${ch.hadithOrFiqhReference}`,
      badgeContext: book.authorEra,
    };
    setShareCardPayload(payload);
  };

  return (
    <>
      <Head>
        <title>{t('The Sacred Sisters Sanctuary — Amal OS', 'گوشۂ خواتین و صحابیات — امل آپریٹنگ سسٹم', 'روضة النساء والصحابيات — نظام أمل', 'Gosha-e-Khawateen wa Sahabiyyat — Amal OS')}</title>
        <meta
          name="description"
          content={`Sisters Sanctuary for Muslim Women: ${WOMEN_CLASSICAL_CANON.length} women's books (muntakhab asbaaq / khulasa) with named sources, 13 Sahabiyyat + 2 Qur'ani Misalein profiles, Taharah & Fiqh guide, and a private vault.`}
        />
      </Head>

      <div
        style={{
          minHeight: '100vh',
          backgroundColor: '#FCFAF7',
          color: '#1F2937',
          fontFamily: (isUrdu || isArabic)
            ? (isArabic ? "'Amiri', 'Traditional Arabic', serif" : "'Noto Nastaliq Urdu', 'Jameel Noori Nastaleeq', serif")
            : 'system-ui, -apple-system, sans-serif',
          direction: (isUrdu || isArabic) ? 'rtl' : 'ltr',
          paddingBottom: 90,
        }}
      >
        {/* Top Header & Sticky Navigation */}
        <SistersHeader
          activeTab={activeTab}
          onSelectTab={(tab) => setActiveTab(tab)}
          hasPinConfigured={hasPinConfigured}
          onInstallPWA={handleInstallPWA}
          onOpenVault={() => {
            setActiveTab('vault');
            if (!hasPinConfigured) setIsSettingUpPin(true);
          }}
          isUrdu={isUrdu}
          installSuccessMessage={installSuccessMessage}
        />

        {/* Dynamic Pillar Tab Content */}
        <div style={{ maxWidth: 1200, margin: '24px auto', padding: '0 16px' }}>
          {activeTab === 'library' && (
            <SistersLibraryTab
              isUrdu={isUrdu}
              onOpenSanad={handleOpenSanad}
              onGenerateChapterCard={handleGenerateChapterCard}
            />
          )}

          {activeTab === 'sahabiyyat' && (
            <SistersSahabiyyatTab
              isUrdu={isUrdu}
              onOpenSanad={handleOpenSanad}
              onGenerateSahabiyyahCard={handleGenerateSahabiyyahCard}
            />
          )}

          {activeTab === 'fiqh' && (
            <SistersFiqhTab
              isUrdu={isUrdu}
              onGenerateFiqhCard={handleGenerateFiqhCard}
            />
          )}

          {activeTab === 'duas' && (
            <SistersDuasTab
              isUrdu={isUrdu}
              onGenerateDuaCard={handleGenerateDuaCard}
            />
          )}

          {activeTab === 'vault' && (
            <SistersVaultTab
              isUrdu={isUrdu}
              hasPinConfigured={hasPinConfigured}
              setHasPinConfigured={setHasPinConfigured}
              isPinLocked={isPinLocked}
              setIsPinLocked={setIsPinLocked}
              isSettingUpPin={isSettingUpPin}
              setIsSettingUpPin={setIsSettingUpPin}
            />
          )}
        </div>

        {/* Source attribution note modal */}
        <SanadVerificationModal
          isOpen={isSanadModalOpen}
          report={selectedSanadReport}
          onClose={() => setIsSanadModalOpen(false)}
        />

        {/* Global High-Res Universal Share Card Generator Modal */}
        <UniversalContentShareModal
          isOpen={!!shareCardPayload}
          payload={shareCardPayload}
          onClose={() => setShareCardPayload(null)}
        />
      </div>
    </>
  );
}
