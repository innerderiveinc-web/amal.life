import React, { useEffect, useState } from 'react';
import { CanonicalEditionRecord } from '@amal/evidence';
import { AmalTheme } from '@amal/ui';
import { getBookChapters, getExternalSourceUrl, getLocalPdfForWork, getBookContentState, BOOK_CONTENT_STATE_LABEL } from '../../lib/classical-chapters-data';
import { getCanonicalBookProfile } from '../../data/canonical-book-introductions';
import { getBookIntroduction } from '../../data/book-introductions';
import { useLanguage } from '../../context/LanguageContext';
import { externalLinkLabels } from '../../lib/external-link-label';
import { getFullTextBook } from '../../lib/fulltext-manifest';
import { FullTextReader } from './FullTextReader';

interface LibraryWorkDetailProps {
  selectedWork: CanonicalEditionRecord | null;
  onOpenReader: () => void;
}

const TIER_LABELS: Record<string, string> = {
  TIER_A_PRIMARY_REVELATION: 'TIER A — PRIMARY REVELATION (QURAN)',
  TIER_A_PRIMARY_HADITH: 'TIER A — PRIMARY HADITH COLLECTION',
  TIER_B_CLASSICAL_HADITH: 'TIER B — CLASSICAL HADITH COLLECTION',
  TIER_B_EARLY_SIRAH: 'TIER B — EARLY SIRAH SOURCE',
  TIER_B_EARLY_CLASSICAL: 'TIER B — EARLY CLASSICAL SOURCE',
  TIER_C_LATER_CLASSICAL: 'TIER C — LATER CLASSICAL SOURCE',
  TIER_D_MODERN_ACADEMIC: 'TIER D — MODERN ACADEMIC',
  TIER_E_POPULAR_EDUCATIONAL: 'TIER E — POPULAR / EDUCATIONAL',
};
function tierLabel(level: string, discipline?: string): string {
  // Never show a discipline-specific tier for a work of another discipline.
  if (level === 'TIER_B_EARLY_SIRAH' && discipline !== 'SIRAH') return TIER_LABELS.TIER_B_EARLY_CLASSICAL!;
  if (level === 'TIER_A_PRIMARY_REVELATION' && discipline !== 'QURAN') return TIER_LABELS.TIER_A_PRIMARY_HADITH!;
  return TIER_LABELS[level] ?? level.replace(/_/g, ' ');
}

export function LibraryWorkDetail({
  selectedWork,
  onOpenReader,
}: LibraryWorkDetailProps) {
  const { t, isUrdu, isArabic, language } = useLanguage();
  const [showFullText, setShowFullText] = useState(false);
  useEffect(() => {
    setShowFullText(false);
  }, [selectedWork?.work_id]);

  if (!selectedWork) {
    return (
      <div style={{ textAlign: 'center', padding: 60, color: '#888' }}>
        {t(
          'Select a work from the canonical library to view manuscript credentials and read chapters.',
          'کتب خانے سے کسی کتاب کا انتخاب فرمائیں تاکہ اس کے علمی کوائف اور اسباق ملاحظہ فرما سکیں۔',
          'اختر مصنفاً من المكتبة الجامعة لمعاينة بيانات المخطوطة وقراءة الفصول الدراسية.',
          'Library se kisi kitab ka intekhab karein taake uske ilmi kowaif aur asbaaq mulahiza farma sakein.'
        )}
      </div>
    );
  }

  const isQuran =
    selectedWork.discipline === 'QURAN' || selectedWork.work_id === 'CANON-QUR-001';
  const selectedBookChapters = isQuran ? null : getBookChapters(selectedWork.work_id);
  const chapterCount = selectedBookChapters?.chapters?.length ?? 0;
  const hasSelectedInAppChapters = isQuran || !!selectedBookChapters;
  const externalLabels = externalLinkLabels(
    getExternalSourceUrl(selectedWork.work_id) as any
  );
  // Per-book description if the data carries one (defensive field names;
  // the books data may add/rename these). Only when absent do we fall
  // back to the generic discipline paragraph, labelled as generic.
  const workAny = selectedWork as any;
  // Per-book taaruf for all 144 catalogue entries (data/book-introductions.ts:
  // descriptionEnglish / descriptionRomanUrdu). Roman Urdu also serves
  // Urdu/Arabic modes until script translations are reviewed.
  const bookIntroduction = getBookIntroduction(selectedWork.work_id);
  const perBookDescription: string =
    (language === 'roman' || isUrdu || isArabic
      ? bookIntroduction?.descriptionRomanUrdu ||
        workAny.description_urdu ||
        workAny.descriptionUrdu ||
        workAny.description
      : bookIntroduction?.descriptionEnglish ||
        workAny.description ||
        workAny.description_english ||
        workAny.descriptionEnglish ||
        workAny.description_urdu ||
        workAny.descriptionUrdu) || '';
  const hasPerBookDescription = perBookDescription.trim().length >= 40;
  const externalSource = getExternalSourceUrl(selectedWork.work_id);
  const localPdf = getLocalPdfForWork(selectedWork.work_id);
  const contentState = getBookContentState(selectedWork.work_id);
  const fullTextBook = getFullTextBook(selectedWork.work_id);
  const bookProfile = getCanonicalBookProfile(selectedWork.work_id);

  return (
    <div
      id="library-detail-panel"
      style={{
        backgroundColor: '#FFFFFF',
        borderRadius: 16,
        padding: 26,
        border: `1px solid ${AmalTheme.colors.surface.borderLight}`,
        display: 'flex',
        flexDirection: 'column',
        gap: 20,
      }}
    >
      <div>
        <span
          style={{
            fontSize: 11,
            fontWeight: 700,
            padding: '3px 10px',
            borderRadius: 12,
            backgroundColor: isQuran
              ? '#E8F5E9'
              : hasSelectedInAppChapters
              ? '#FEF3C7'
              : '#E0F2FE',
            color: isQuran
              ? '#2E7D32'
              : hasSelectedInAppChapters
              ? '#92400E'
              : '#0369A1',
          }}
        >
          {BOOK_CONTENT_STATE_LABEL[contentState]}{isQuran ? ' · 114 Surahs' : chapterCount > 0 ? ` · ${chapterCount} asbaaq in-app · ${selectedWork.volume_count} catalogued volume(s)` : ` · no in-app text · ${selectedWork.volume_count} catalogued volume(s)`}
        </span>
        <h2
          style={{
            fontFamily: 'var(--font-arabic), serif',
            fontSize: 26,
            fontWeight: 800,
            margin: '12px 0 4px',
            direction: 'rtl',
            textAlign: 'right',
            color: AmalTheme.colors.primary,
          }}
        >
          {selectedWork.title_arabic}
        </h2>
        <h3 style={{ fontSize: 18, fontWeight: 700, margin: '0 0 6px', color: '#0F172A' }}>
          {selectedWork.title_transliterated}
        </h3>
        <div style={{ fontSize: 14, color: '#475569' }}>
          {t('Author: ', 'مصنف: ', 'المؤلف: ', 'Musannif: ')}<strong>{selectedWork.author_name}</strong> (
          {selectedWork.author_death_hijri > 0
            ? (isUrdu || isArabic ? `${selectedWork.author_death_hijri}ھ` : `d. ${selectedWork.author_death_hijri} AH`)
            : t('Revelation', 'وحیِ الٰہی', 'وحي إلهي', 'Wahi-e-Ilahi')}
          )
        </div>
      </div>

      {/* PRIMARY ACTION BUTTONS: READ IN-APP */}
      <div style={{ display: 'flex', flexDirection: 'column', gap: 10 }}>
        {fullTextBook && (
          <>
            <button
              onClick={() => setShowFullText((v) => !v)}
              style={{
                width: '100%',
                padding: '14px 20px',
                borderRadius: 10,
                backgroundColor: '#0F766E',
                color: '#FFFFFF',
                border: 'none',
                fontWeight: 700,
                fontSize: 15,
                cursor: 'pointer',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                gap: 10,
                boxShadow: '0 4px 6px -1px rgba(15, 118, 110, 0.25)',
              }}
            >
              <span>📚</span>
              <span>
                {fullTextBook.badge === 'MUKAMMAL_MATN'
                  ? t(`Read Mukammal Matn — ${selectedWork.title_transliterated}`, `مکمل متن پڑھیں — ${selectedWork.title_arabic}`, `اقرأ النص الكامل — ${selectedWork.title_arabic}`, `Mukammal Matn parhein — ${selectedWork.title_transliterated}`)
                  : t(`Read Juzwi Matn (${fullTextBook.coverageLabel}, ${fullTextBook.coveragePct}%) — ${selectedWork.title_transliterated}`, `جزوی متن پڑھیں (جلد ۱ مکمل) — ${selectedWork.title_arabic}`, `اقرأ النص الجزئي (المجلد الأول كامل) — ${selectedWork.title_arabic}`, `Juzwi Matn parhein (${fullTextBook.coverageLabel}, ${fullTextBook.coveragePct}%) — ${selectedWork.title_transliterated}`)}
              </span>
            </button>
            {showFullText && (
              <FullTextReader
                workId={selectedWork.work_id}
                title={selectedWork.title_transliterated}
                onClose={() => setShowFullText(false)}
              />
            )}
          </>
        )}
        <button
          onClick={onOpenReader}
          style={{
            width: '100%',
            padding: '14px 20px',
            borderRadius: 10,
            backgroundColor: '#1B4332',
            color: '#FFFFFF',
            border: 'none',
            fontWeight: 700,
            fontSize: 15,
            cursor: 'pointer',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            gap: 10,
            boxShadow: '0 4px 6px -1px rgba(27, 67, 50, 0.2)',
          }}
        >
          <span>📖</span>
          <span>
            {isQuran
              ? t('Read All 114 Surahs In-App', 'قرآنِ مجید کی مکمل ۱۱۴ سورتیں پڑھیں', 'قراءة المصحف الشريف كاملاً (١١٤ سورة)', 'Quran Majeed ki mukammal 114 Suratein parhein')
              : localPdf
              ? t(`Read Muntakhab Asbaaq & Bundled PDF — ${selectedWork.title_transliterated}`, `مطالعہ شروع کریں: منتخب اسباق و شامل PDF — ${selectedWork.title_arabic}`, `بدء القراءة: دروس مختارة ونسخة PDF مرفقة — ${selectedWork.title_arabic}`, `Mutala shuru karein: Muntakhab asbaaq o bundled PDF — ${selectedWork.title_transliterated}`)
              : hasSelectedInAppChapters
              ? t(`Read Muntakhab Asbaaq (selected lessons) — ${selectedWork.title_transliterated}`, `مطالعہ شروع کریں: منتخب اسباق و ماخذ — ${selectedWork.title_arabic}`, `قراءة الفصول المختارة — ${selectedWork.title_arabic}`, `Mutala shuru karein: Muntakhab asbaaq — ${selectedWork.title_transliterated}`)
              : t(`Sirf Taaruf — muntakhab asbaaq jald — ${selectedWork.title_transliterated}`, `صرف تعارف — منتخب اسباق جلد — ${selectedWork.title_arabic}`, `تعريف فقط — دروس مختارة قريباً — ${selectedWork.title_arabic}`, `Sirf Taaruf — muntakhab asbaaq jald — ${selectedWork.title_transliterated}`)}
          </span>
        </button>

        {localPdf && (
          <a
            href={localPdf.pdfUrl}
            target="_blank"
            rel="noopener noreferrer"
            style={{
              width: '100%',
              padding: '12px 18px',
              borderRadius: 10,
              backgroundColor: '#FEF3C7',
              color: '#92400E',
              border: '1px solid #FDE68A',
              fontWeight: 700,
              fontSize: 14,
              textDecoration: 'none',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              gap: 8,
              boxShadow: '0 2px 4px rgba(180, 83, 9, 0.08)',
              transition: 'background-color 0.15s ease',
              boxSizing: 'border-box',
            }}
          >
            <span>📥</span>
            <span>
              {t(
                `Download Bundled PDF (${localPdf.fileSizeBytes})`,
                `شامل PDF ڈاؤن لوڈ کریں (${localPdf.fileSizeBytes})`,
                `تحميل نسخة PDF المرفقة (${localPdf.fileSizeBytes})`,
                `Bundled PDF download karein (${localPdf.fileSizeBytes})`
              )}
            </span>
          </a>
        )}

        <div style={{ display: 'grid', gridTemplateColumns: '1fr', gap: 10 }}>
          {isQuran ? (
            <a
              href="https://quran.com"
              target="_blank"
              rel="noopener noreferrer"
              style={{
                padding: '10px 14px',
                borderRadius: 8,
                backgroundColor: '#F8FAFC',
                color: '#1E293B',
                border: '1px solid #CBD5E1',
                fontSize: 12,
                fontWeight: 600,
                textAlign: 'center',
                textDecoration: 'none',
              }}
            >
              Quran.com Audio & Reciters ↗
            </a>
          ) : (
            <a
              href={externalSource.url}
              target="_blank"
              rel="noopener noreferrer"
              style={{
                padding: '10px 14px',
                borderRadius: 8,
                backgroundColor: '#F0FDF4',
                color: '#166534',
                border: '1px solid #86EFAC',
                fontSize: 12,
                fontWeight: 700,
                textAlign: 'center',
                textDecoration: 'none',
                overflow: 'hidden',
                textOverflow: 'ellipsis',
                whiteSpace: 'nowrap',
              }}
              title={externalSource.name}
            >
              🏛️ {t(externalLabels.en, externalLabels.urdu, externalLabels.arabic, externalLabels.roman)} ↗
            </a>
          )}

        </div>
        <div style={{ fontSize: 11, color: '#92400E', backgroundColor: '#FFFBEB', border: '1px solid #FDE68A', borderRadius: 8, padding: '8px 12px', lineHeight: 1.5 }}>
          {t(
            'Note: External source links open outside AMAL. Their file size and data use depend on the external site and are not shown here; where a bundled PDF is available, its size is shown on the download button above.',
            'نوٹ: بیرونی ماخذ کے لنک AMAL سے باہر کھلتے ہیں۔ ان کا فائل سائز اور ڈیٹا استعمال بیرونی ویب سائٹ پر منحصر ہے اور یہاں ظاہر نہیں ہوتا؛ جہاں شامل PDF دستیاب ہو، اس کا سائز اوپر ڈاؤن لوڈ بٹن پر درج ہے۔',
            'ملاحظة: روابط المصادر الخارجية تفتح خارج AMAL. يعتمد حجم الملف واستهلاك البيانات على الموقع الخارجي ولا يظهر هنا؛ وعند توفر نسخة PDF مدمجة يظهر حجمها على زر التنزيل أعلاه.',
            'Note: External source links AMAL se bahar khulte hain. Unka file size aur data use external site par munhasir hai aur yahan show nahi hota; jahan bundled PDF available ho, uska size upar download button par likha hai.'
          )}
        </div>
      </div>

      {selectedWork.catalogue_note && (
        <div style={{ padding: '10px 14px', borderRadius: 10, backgroundColor: '#FFFBEB', border: '1px solid #FDE68A', fontSize: 12.5, color: '#92400E', lineHeight: 1.6 }}>
          {selectedWork.catalogue_note}
        </div>
      )}
      {/* Catalogue Metadata Table */}
      <div
        style={{
          display: 'grid',
          gridTemplateColumns: '1fr 1fr',
          gap: 12,
          backgroundColor: '#F8FAFC',
          padding: 16,
          borderRadius: 10,
          fontSize: 13,
          border: '1px solid #E2E8F0',
        }}
      >
        <div>
          <span style={{ color: '#64748B', display: 'block', fontSize: 11 }}>
            {t('EDITION PUBLISHER (AS CATALOGUED)', 'ناشر (کیٹلاگ کے مطابق)', 'الناشر (حسب الفهرس)', 'EDITION PUBLISHER (AS CATALOGUED)')}
          </span>
          <span style={{ fontWeight: 600, color: '#0F172A' }}>{selectedWork.edition_publisher}</span>
        </div>
        <div>
          <span style={{ color: '#64748B', display: 'block', fontSize: 11 }}>
            {t('VOLUMES / EXTENT', 'مجلدات و ضخامت', 'عدد المجلدات', 'VOLUMES / EXTENT')}
          </span>
          <span style={{ fontWeight: 600, color: '#0F172A' }}>
            {BOOK_CONTENT_STATE_LABEL[contentState]}{isQuran ? '' : chapterCount > 0 ? ` · ${chapterCount} asbaaq in-app` : ' · no in-app text'} · {selectedWork.volume_count} {t('catalogued volume(s)', 'درج جلدیں', 'مجلدات مدرجة', 'catalogued jildein')}
          </span>
        </div>
        <div>
          <span style={{ color: '#64748B', display: 'block', fontSize: 11 }}>
            {t('CRITICAL EDITOR (MUHAQQIQ)', 'محقق / تصحیح کنندہ', 'المحقق والمعتني به', 'CRITICAL EDITOR (MUHAQQIQ)')}
          </span>
          <span style={{ fontWeight: 600, color: '#0F172A' }}>{selectedWork.critical_editor_muhaqqiq}</span>
        </div>
        <div>
          <span style={{ color: '#64748B', display: 'block', fontSize: 11 }}>
            {t('CATALOGUE TIER (NOT A HADITH GRADE)', 'کیٹلاگ درجہ (حدیث کا درجہ نہیں)', 'درجة الفهرس (ليست درجة حديث)', 'CATALOGUE TIER (NOT A HADITH GRADE)')}
          </span>
          <span style={{ fontWeight: 600, color: '#059669' }}>{tierLabel(selectedWork.scholarly_authority_level, (selectedWork as any).discipline)}</span>
        </div>
      </div>

      {/* SCHOLARLY METHODOLOGY & DISCIPLINE HERMENEUTIC CONTEXT */}
      <div
        style={{
          padding: '14px 18px',
          borderRadius: 10,
          backgroundColor: '#F0FDF4',
          border: '1px solid #BBF7D0',
          fontSize: 13,
          lineHeight: 1.7,
        }}
      >
        <div style={{ fontWeight: 800, color: '#166534', marginBottom: 4, display: 'flex', alignItems: 'center', gap: 6 }}>
          <span>⚖️</span>
          <span>{t('Classical Status & Scholarly Role:', 'علمی مقام و فقہی منہج:', 'المكانة العلمية والمنهج:', 'Ilmi Maqaam o Manhaj:')}</span>
        </div>
        {hasPerBookDescription ? (
          <div style={{ color: '#1E293B', textAlign: isUrdu || isArabic ? 'right' : 'left', direction: isUrdu || isArabic ? 'rtl' : 'ltr', marginBottom: 6 }}>
            <div style={{ fontSize: 11, fontWeight: 800, color: '#166534', marginBottom: 4 }}>
              {t('About this book:', 'اس کتاب کے بارے میں:', 'عن هذا الكتاب:', 'Is kitab ke baare mein:')}
            </div>
            {perBookDescription}
          </div>
        ) : (
        <div style={{ color: '#1E293B', textAlign: isUrdu || isArabic ? 'right' : 'left', direction: isUrdu || isArabic ? 'rtl' : 'ltr', marginBottom: 6 }}>
          <div style={{ fontSize: 11, fontWeight: 800, color: '#92400E', marginBottom: 4 }}>
            {t(
              'Generic discipline note (per-book introduction not yet recorded — this paragraph is about the discipline, not this specific book):',
              'عمومی فنی نوٹ (اس کتاب کا مخصوص تعارف ابھی درج نہیں — یہ پیرا فن کے بارے میں ہے، اس مخصوص کتاب کے بارے میں نہیں):',
              'ملاحظة عامة عن العلم (مقدمة هذا الكتاب غير مسجلة بعد — هذه الفقرة عن العلم لا عن هذا الكتاب تحديداً):',
              'Generic discipline note (is kitab ka makhsoos taaruf abhi darj nahi — yeh paragraph discipline ke baare mein hai, is makhsoos kitab ke baare mein nahi):'
            )}
          </div>
          {selectedWork.discipline === 'QURAN' &&
            (isUrdu || isArabic
              ? 'علومِ قرآن و وحی الٰہی — کلام اللہ کا متنِ متواتر، نزول، کتابتِ عثمانی، تجوید اور تفسیر۔ قرآن مجید تمام احکامِ شریعت کی اصلِ الاصول ہے۔'
              : 'Quranic Sciences & Divine Revelation — The mass-transmitted primordial Word of Allah, Uthmanic codex, Tajweed, and Tafsir; foundational source of all Shari\'ah rulings.')}
          {selectedWork.discipline === 'HADITH' &&
            (isUrdu || isArabic
              ? 'حدیث و سننِ نبویہ ﷺ — رسول اللہ ﷺ کے اقوال، افعال، تقریرات اور شمائل۔ ائمۂ حدیث کی اسانید کے ساتھ مروی متون۔'
              : 'Prophetic Hadith & Sunnah — Statements, actions, and tacit approvals of the Messenger of Allah ﷺ with connected chains of transmission.')}
          {selectedWork.discipline === 'TAFSIR' &&
            (isUrdu || isArabic
              ? 'علمِ تفسیر و تاویل — آیاتِ قرآنیہ کی مراد، شانِ نزول، ناسخ و منسوخ اور کبار صحابہ و تابعین کے اقوال کی روشنی میں فہمِ کلامِ الٰہی۔'
              : 'Quranic Exegesis (Tafsir) — Exegesis unveiling divine intent, occasions of revelation, abrogations, and classical interpretive consensus.')}
          {selectedWork.discipline === 'HANAFI_FIQH' &&
            (isUrdu || isArabic
              ? 'فقہِ حنفی (السواد الاعظم) — امام اعظم ابو حنیفہ، امام ابو یوسف اور امام محمد شیبانی کا مدوّن کردہ فقہی نظام، جو ظاہر الروایہ، متونِ اربعہ اور کتبِ فتاویٰ پر مبنی ہے۔'
              : 'Hanafi Jurisprudence (Sawad al-A\'zam) — The legal framework formulated by Imam Abu Hanifah, Abu Yusuf, and Muhammad al-Shaybani.')}
          {selectedWork.discipline === 'MALIKI_FIQH' &&
            (isUrdu || isArabic
              ? 'فقہِ مالکی — امام دار الہجرۃ مالک بن انس کا مکتبۂ فقہ، جو عملِ اہلِ مدینہ اور موطا پر استوار ہے۔'
              : 'Maliki Jurisprudence — Grounded in the legal practice of Medina (Amal Ahl al-Madinah) and Imam Malik\'s Muwatta.')}
          {selectedWork.discipline === 'SHAFII_FIQH' &&
            (isUrdu || isArabic
              ? 'فقہِ شافعی — امام محمد بن ادریس الشافعی کا فقہی و اصولی منہج، جس نے اصولِ فقہ کی تدوین فرمائی (کتاب الام، الرسالہ)۔'
              : 'Shafi\'i Jurisprudence — Methodological legal structure codified by Imam Muhammad ibn Idris al-Shafi\'i (Kitab al-Umm, al-Risalah).')}
          {selectedWork.discipline === 'HANBALI_FIQH' &&
            (isUrdu || isArabic
              ? 'فقہِ حنبلی — امام اہل السنہ احمد بن حنبل کا فقہی منہج، جو کثرتِ آثار اور نصوص پر قائم ہے۔'
              : 'Hanbali Jurisprudence — Reliance on textual evidence and traditions codified under Imam Ahmad ibn Hanbal.')}
          {selectedWork.discipline === 'AQEEDAH' &&
            (isUrdu || isArabic
              ? 'عقائدِ اہل السنت والجماعت — ما انا علیہ واصحابی کا منہج، صفاتِ الٰہیہ میں تنزیہ، ختمِ نبوت، عصمتِ انبیاء، اور تعظیمِ صحابہ و اہلِ بیت۔'
              : 'Orthodox Sunni Creed (Aqeedah) — Absolute divine transcendence, the Finality of Prophethood, and reverence for the Sahabah and Ahl al-Bayt.')}
          {selectedWork.discipline === 'SIRAH' &&
            (isUrdu || isArabic
              ? 'سیرتِ مصطفیٰ ﷺ — تاریخِ انسانی کی مقدس ترین زندگی، ولادت، مکی دور، ہجرت، مدنی ریاست اور فتحِ مبین کی روایات۔'
              : 'Prophetic Biography (Sirah) — Historical chronicle of the sacred life of the Messenger of Allah ﷺ.')}
          {selectedWork.discipline === 'SHAMAIL' &&
            (isUrdu || isArabic
              ? 'شمائل و خصائصِ نبویہ ﷺ — آقائے دو جہاں ﷺ کے حسن و جمال، عاداتِ مبارکہ، عبادات اور رحمتِ عامہ کے خصائص۔'
              : 'Prophetic Attributes & Shama\'il — Descriptions of the physical beauty, noble character, and sublime virtues of the Prophet ﷺ.')}
          {(selectedWork.discipline === 'TAZKIYAH' || selectedWork.discipline === 'SPIRITUAL_HERITAGE') &&
            (isUrdu || isArabic
              ? 'تزکیۂ نفس و احسان — دل کو کبر، حسد اور ریاکاری سے پاک کر کے اخلاص، شکر، صبر اور محبتِ الٰہی سے آراستہ کرنے کا قرآنی منہج۔'
              : 'Spiritual Purification (Tazkiyah) & Ihsan — The Quranic methodology of heart purification, cultivating sincere devotion and inner God-consciousness.')}
          {selectedWork.discipline === 'USUL_AL_FIQH' &&
            (isUrdu || isArabic
              ? 'اصولِ فقہ — قرآن و سنت سے شرعی احکام مستنبط کرنے کے فقہی قوانین (عام، خاص، مطلق، مقید، اجماع اور قیاس)۔'
              : 'Principles of Jurisprudence (Usul al-Fiqh) — Hermeneutical rules for deriving legal rulings from sacred texts.')}
          {selectedWork.discipline === 'MUSTALAH_AL_HADITH' &&
            (isUrdu || isArabic
              ? 'اصولِ حدیث — صحیح، حسن، ضعیف، متواتر اور آحاد احادیث کی پرکھ، جرح و تعدیل اور راویوں کے ضبط و عدالت کی جانچ کے اصول۔'
              : 'Hadith Methodology (Mustalah al-Hadith) — Rigorous criteria for evaluating transmission chains and narrator reliability.')}
          {selectedWork.discipline === 'ISLAMIC_HISTORY' &&
            (isUrdu || isArabic
              ? 'تاریخِ اسلام — خلافتِ راشدہ، قرونِ اولیٰ اور مجاہدین و ائمۂ اسلام کی دینی خدمات کا ریکارڈ۔'
              : 'Islamic History & Biographical Annals — documentation of the Rightly-Guided Caliphate, early generations, and luminaries.')}
        </div>
        )}
        <div style={{ fontSize: 12, color: '#475569' }}>
          <strong>{t('Academic Methodology: ', 'علمی منہج و اسناد: ', 'المنهجية العلمية المعتمدة: ', 'Ilmi Manhaj o Asnaad: ')}</strong>
          {t(
            'Disciplined study adheres to canonical Ahl al-Sunnah consensus (Sawad al-A\'zam). Each entry names its source; AMAL does not claim to have verified every edition or chain — check the original book for research and fatwa.',
            'یہ مطالعہ اہل السنت والجماعت (السواد الاعظم) کے مسلّم اجماع پر مبنی ہے۔ ہر اندراج میں ماخذ درج ہے؛ AMAL ہر نسخے یا سند کی تصدیق کا دعویٰ نہیں کرتا — تحقیق و فتویٰ کے لیے اصل کتاب دیکھیں۔',
            'تلتزم هذه الدراسة بإجماع أهل السنة والجماعة (السواد الأعظم) مع ذكر المصدر لكل إدراج؛ ولا يدّعي التطبيق التحقق من كل طبعة أو إسناد — راجع الأصل للبحث والفتوى.',
            'Yeh mutala Ahl al-Sunnah wal-Jama\'ah ke ijma par mabni hai. Har entry mein makhaz darj hai; AMAL har nuskhe ya sanad ki tasdeeq ka dawa nahi karta — tehqeeq o fatwa ke liye asal kitab dekhein.'
          )}
        </div>
      </div>

      {/* CANONICAL EXEGESIS, AUTHOR BIO & TOPICAL INDEX (IF ENRICHED PROFILE EXISTS) */}
      {bookProfile && (
        <div
          style={{
            backgroundColor: '#FFFFFF',
            borderRadius: 12,
            border: '1px solid #CBD5E1',
            padding: '18px 20px',
            display: 'flex',
            flexDirection: 'column',
            gap: 14,
            boxShadow: '0 2px 8px rgba(0,0,0,0.03)',
          }}
        >
          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', borderBottom: '1px solid #E2E8F0', paddingBottom: 8 }}>
            <span style={{ fontSize: 14, fontWeight: 800, color: '#0F172A', display: 'flex', alignItems: 'center', gap: 6 }}>
              <span>🏛️</span>
              <span>{t('Book Introduction, Biography & Topical Index', 'مقدمۂ کتاب، سوانحِ مصنف و تفصیلی اشاریہ', 'مقدمة الكتاب وترجمة المؤلف والفهرس', 'Muqaddama-e-Kitab, Sawaneh o Fehrist')}</span>
            </span>
            <span style={{ fontSize: 11, backgroundColor: '#E0F2FE', color: '#0369A1', padding: '2px 8px', borderRadius: 4, fontWeight: 700 }}>
              {bookProfile.madhhabOrOrientation}
            </span>
          </div>

          {/* Significance */}
          <div>
            <div style={{ fontSize: 12, fontWeight: 800, color: '#166534', marginBottom: 4 }}>
              {t('Scholarly Significance:', 'علمی حیثیت و مقام:', 'المكانة العلمية:', 'Ilmi Haisiyat o Maqaam:')}
            </div>
            <p style={{ margin: '0 0 6px', fontSize: 13, lineHeight: 1.8, color: '#1E293B', textAlign: isUrdu || isArabic ? 'right' : 'left', direction: isUrdu || isArabic ? 'rtl' : 'ltr' }}>
              {isUrdu || isArabic ? bookProfile.significanceUrdu : bookProfile.significanceEnglish}
            </p>
          </div>

          {/* Author Bio */}
          <div style={{ backgroundColor: '#F8FAFC', padding: 12, borderRadius: 8, border: '1px solid #E2E8F0' }}>
            <div style={{ fontSize: 11, fontWeight: 800, color: '#0F172A', marginBottom: 4 }}>
              {t('Author Biography: ', 'سوانحِ مصنف: ', 'ترجمة المؤلف: ', 'Sawaneh-e-Musannif: ')}{(isUrdu || isArabic) ? bookProfile.authorNameUrdu : bookProfile.authorNameEnglish} ({bookProfile.authorEra})
            </div>
            <p style={{ margin: 0, fontSize: 12.5, lineHeight: 1.7, color: '#334155', textAlign: isUrdu || isArabic ? 'right' : 'left', direction: isUrdu || isArabic ? 'rtl' : 'ltr' }}>
              {isUrdu || isArabic ? bookProfile.authorBioUrdu : bookProfile.authorBioEnglish}
            </p>
          </div>

          {/* Methodology */}
          <div style={{ fontSize: 12, color: '#475569', lineHeight: 1.6 }}>
            <strong>{t('Pedagogical Methodology: ', 'منہجِ تدریس و استدلال: ', 'المنهج الدراسي والاستدلالي: ', 'Manhaj-e-Tadrees o Istedlal: ')}</strong>
            <span>{isUrdu || isArabic ? bookProfile.studyMethodologyUrdu : bookProfile.studyMethodologyEnglish}</span>
          </div>

          {/* Topical Index / Sections */}
          {bookProfile.topicalIndex && bookProfile.topicalIndex.length > 0 && (
            <div>
              <div style={{ fontSize: 12, fontWeight: 800, color: '#0F172A', marginBottom: 8, display: 'flex', alignItems: 'center', gap: 6 }}>
                <span>📑</span>
                <span>{t('Canonical Sections & Core Themes:', 'فہرستِ ابواب و کتبِ ثلاثہ:', 'فهرس الأبواب والموضوعات الرئيسية:', 'Fehrist-e-Abwaab o Mazameen:')}</span>
              </div>
              <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(240px, 1fr))', gap: 8 }}>
                {bookProfile.topicalIndex.map((sec) => (
                  <div
                    key={sec.sectionNumber}
                    style={{
                      padding: 10,
                      borderRadius: 8,
                      backgroundColor: '#FAFAFA',
                      border: '1px solid #E5E7EB',
                      display: 'flex',
                      flexDirection: 'column',
                      gap: 2,
                    }}
                  >
                    <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                      <span style={{ fontSize: 11, fontWeight: 800, color: '#065F46' }}>
                        {sec.titleArabic}
                      </span>
                      <span style={{ fontSize: 10, color: '#64748B', fontWeight: 600 }}>#{sec.sectionNumber}</span>
                    </div>
                    <div style={{ fontSize: 11, fontWeight: 700, color: '#1E293B' }}>
                      {(isUrdu || isArabic) ? sec.titleUrdu : sec.titleEnglish}
                    </div>
                    <div style={{ fontSize: 10, color: '#6B7280', marginTop: 2 }}>
                      {(isUrdu || isArabic) ? 'مضامین: ' : (language === 'roman' ? 'Mazameen: ' : 'Themes: ')}{sec.coreThemes}
                    </div>
                  </div>
                ))}
              </div>
            </div>
          )}
        </div>
      )}

      {/* Scope & Authenticity Explanation */}
      <div
        style={{
          padding: 14,
          borderRadius: 10,
          backgroundColor: '#FEF3C7',
          border: '1px solid #FDE68A',
          fontSize: 12,
          lineHeight: 1.6,
          color: '#92400E',
        }}
      >
        <div style={{ fontWeight: 700, marginBottom: 4 }}>
          {t('Content State & Source Note:', 'مواد کی حیثیت و ماخذ:', 'حالة المحتوى والمصدر:', 'Content State o Makhaz:')}
        </div>
        {isQuran ? (
          <span>
            {t(
              'The complete Uthmanic Mushaf text (all 114 Surahs) with authentic Urdu and English translations is directly accessible in-app without omission or alteration.',
              'قرآن پاک کے تمام ۱۱۴ سورتوں کا عثمانی متن، اردو اور انگریزی ترجمہ بغیر کسی حذف و اضافے کے ایپ میں براہِ راست پڑھا جا سکتا ہے۔',
              'النص القرآني الكامل لجميع سور القرآن الكريم (١١٤ سورة) بالرسم العثماني متاح مباشرة في التطبيق بدقة وأمانة تامة.',
              'Quran Paak ki tamam 114 Suraton ka Uthmani matn, tarjuma baghair kisi hazf o azafe ke app mein barah-e-raast parha ja sakta hai.'
            )}
          </span>
        ) : (
          <span>
            {t(
              'Content state: Muntakhab Asbaaq means selected lessons/summaries are in-app (not the complete book); Sirf Taaruf means introduction/metadata only, selected lessons coming. For the complete edition, use the external source link above and verify the edition yourself.',
              'مواد کی حیثیت: منتخب اسباق کا مطلب ہے چنے ہوئے اسباق/خلاصہ ایپ میں ہے (مکمل کتاب نہیں)؛ صرف تعارف کا مطلب ہے فی الحال تعارف و معلومات ہیں، منتخب اسباق جلد آئیں گے۔ مکمل نسخے کے لیے اوپر بیرونی لنک دیکھیں اور نسخے کی خود تصدیق کریں۔',
              'حالة المحتوى: الدروس المختارة تعني دروساً/خلاصات مختارة في التطبيق (ليست الكتاب الكامل)؛ والتعريف فقط يعني مقدمة ومعلومات حالياً. للنسخة الكاملة استخدم الرابط الخارجي أعلاه وتحقق من الطبعة بنفسك.',
              'Content state: Muntakhab Asbaaq matlab chune hue asbaaq/khulasa app mein hai (mukammal kitab nahi); Sirf Taaruf matlab filhaal taaruf o maloomat hain, muntakhab asbaaq jald. Mukammal nuskhe ke liye ooper external link dekhein aur nuskhe ki khud tasdeeq karein.'
            )}
          </span>
        )}
      </div>
    </div>
  );
}
