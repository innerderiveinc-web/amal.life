import React, { useState } from 'react';
import Head from 'next/head';
import { Navigation } from '../components/Navigation';
import { offlineResilienceEngine, OfflinePilgrimageRitesPack } from '@amal/amal-engine';
import { useAudioPlayer } from '../context/AudioPlayerContext';
import { useLanguage } from '../context/LanguageContext';

// Complete Talbiyah (Sahih al-Bukhari #1549) — shown in full, never truncated.
const TALBIYAH_ARABIC = 'لَبَّيْكَ اللَّهُمَّ لَبَّيْكَ، لَبَّيْكَ لَا شَرِيكَ لَكَ لَبَّيْكَ، إِنَّ الْحَمْدَ وَالنِّعْمَةَ لَكَ وَالْمُلْكَ، لَا شَرِيكَ لَكَ';
const TALBIYAH_URDU = 'میں حاضر ہوں اے اللہ، میں حاضر ہوں؛ تیرا کوئی شریک نہیں، میں حاضر ہوں؛ بے شک تمام تعریف اور نعمت تیرے ہی لیے ہے، اور بادشاہی بھی تیری ہی ہے؛ تیرا کوئی شریک نہیں۔';
const TALBIYAH_ROMAN = 'Main hazir hun aye Allah, main hazir hun; Tera koi shareek nahi, main hazir hun; beshak tamam tareef aur nemat Tere hi liye hai, aur badshahi bhi Teri hai; Tera koi shareek nahi.';

export default function HajjUmrahOfflinePage() {
  const { t, language, isUrdu, isRtl } = useLanguage();
  const rites = offlineResilienceEngine.getPilgrimageRites();
  const [selectedStage, setSelectedStage] = useState<OfflinePilgrimageRitesPack['stage']>('IHRAM');
  const { playTrack } = useAudioPlayer();
  const [checkedItems, setCheckedItems] = useState<Record<number, boolean>>({});
  const checklistItems: Array<[string, string, string, string]> = [
    ['Passport, visa and travel documents (keep copies separately)', 'پاسپورٹ، ویزا اور سفری دستاویزات (نقلیں الگ رکھیں)', 'جواز السفر والتأشيرة ووثائق السفر (احتفظ بنسخ منفصلة)', 'Passport, visa aur safri dastavezaat (naqlein alag rakhein)'],
    ['Ihram clothing and belt/pouch for documents', 'احرام کے کپڑے اور دستاویزات کے لیے بیلٹ/تھیلی', 'ملابس الإحرام وحزام/حقيبة للوثائق', 'Ihram ke kapde aur dastavezaat ke liye belt/theli'],
    ['Unscented toiletries (soap, toothpaste) for Ihram', 'احرام کے لیے بغیر خوشبو کے صابن وغیرہ', 'أدوات نظافة بلا عطر للإحرام', 'Ihram ke liye baghair khushbu ke sabun waghera'],
    ['Regular medicines with prescription, in hand luggage', 'باقاعدہ دوائیں نسخے کے ساتھ ہینڈ بیگ میں', 'الأدوية المعتادة مع الوصفة في حقيبة اليد', 'Baqaida dawaaiyan nuskhe ke sath hand bag mein'],
    ['Comfortable sandals/shoes and a small prayer mat', 'آرام دہ چپل/جوتے اور چھوٹی جائے نماز', 'نعال/حذاء مريح وسجادة صلاة صغيرة', 'Aaram-deh chappal/joote aur chhoti jae-namaz'],
    ['Phone charger, power bank and hotel/group contact details', 'موبائل چارجر، پاور بینک اور ہوٹل/گروپ کے رابطے', 'شاحن الهاتف وبنك الطاقة وبيانات الفندق/المجموعة', 'Mobile charger, power bank aur hotel/group ke rabte'],
    ['Open this guide once while online before travelling', 'سفر سے پہلے آن لائن ہوتے ہوئے یہ گائیڈ ایک بار کھول لیں', 'افتح هذا الدليل مرة وأنت متصل قبل السفر', 'Safar se pehle online hote hue yeh guide ek baar khol lein'],
    ['Confirm school-specific rulings with a qualified scholar/guide', 'مسلک کے مطابق مسائل کسی مستند عالم/رہنما سے تصدیق کر لیں', 'تأكد من الأحكام وفق مذهبك من عالم/مرشد مؤهل', 'Maslak ke mutabiq masail kisi mustanad aalim/rehnuma se tasdeeq kar lein'],
  ];

  const activePack = rites.find((r) => r.stage === selectedStage) || rites[0]!;

  const getStageTitle = (stage: string, defaultEn: string, defaultUr: string) => {
    switch (stage) {
      case 'IHRAM':
        return t('Entering Ihram at Miqat', 'میقات سے احرام باندھنا', 'الإحرام من الميقات', 'Miqat Se Ihram Bandhna');
      case 'TAWAF':
        return t('Tawaf around Kaaba', 'خانہ کعبہ کا طواف', 'الطواف حول الكعبة المشرفة', 'Khanah Kaaba Ka Tawaf');
      case 'SAI':
        return t("Sa'i between Safa & Marwah", 'صفا اور مروہ کی سعی', 'السعي بين الصفا والمروة', "Safa o Marwah Ki Sa'i");
      case 'ARAFAT':
        return t('Wuquf at Arafat (9th Dhul Hijjah)', 'میدانِ عرفات میں وقوف (۹ ذوالحجہ)', 'الوقوف بعرفة', 'Maidan-e-Arafat Mein Wuquf');
      case 'MUZDALIFAH':
        return t('Night Stay at Muzdalifah', 'مزدلفہ میں رات گزارنا', 'المبيت بمزدلفة', 'Muzdalifah Mein Shab Guzarna');
      case 'MINA_RAMY':
        return t('Ramy Jamarat & Mina Days', 'رمیِ جمرات و ایامِ منیٰ', 'رمي الجمرات وأيام منى', 'Ramy-e-Jamarat o Ayyam-e-Mina');
      case 'UMRAH':
        return t('Umrah (Summary)', 'عمرہ (خلاصہ)', 'العمرة (ملخص)', 'Umrah (Khulasa)');
      case 'WADA':
        return t('Farewell Tawaf (Tawaf al-Wada)', 'طوافِ وداع', 'طواف الوداع', 'Tawaf-e-Wada');
      case 'MADINAH':
        return t('Madinah Ziyarat (Summary)', 'مدینہ منورہ کی زیارت (خلاصہ)', 'زيارة المدينة المنورة (ملخص)', 'Madinah Munawwarah Ki Ziyarat (Khulasa)');
      default:
        return t(defaultEn, defaultUr, defaultUr, defaultEn);
    }
  };

  return (
    <div style={{ backgroundColor: '#F8F9FA', minHeight: '100vh', paddingBottom: 80, fontFamily: 'system-ui, -apple-system, sans-serif' }}>
      <Head>
        <title>{`AMAL OS — ${t('Hajj & Umrah Travel Guide', 'حج و عمرہ رہبر', 'دليل الحج والعمرة', 'Hajj o Umrah Safar Guide')}`}</title>
        <meta name="description" content="Interactive Hajj and Umrah Step-by-Step Guide, Sacred Pilgrimage Map, and Authentic Supplications." />
      </Head>
      <Navigation />

      <main style={{ maxWidth: 900, margin: '0 auto', padding: '0 20px' }}>
        {/* Header Banner */}
        <div style={{
          backgroundColor: '#1E3A8A',
          borderRadius: 16,
          padding: '24px 28px',
          color: '#FFFFFF',
          marginBottom: 24,
        }}>
          <span style={{ fontSize: 11, fontWeight: 800, color: '#93C5FD', letterSpacing: 1.5, textTransform: 'uppercase' }}>
            {t('HAJJ & UMRAH GUIDE', 'حج و عمرہ رہنمائی', 'دليل الحج والعمرة', 'HAJJ O UMRAH REHNUMAI')}
          </span>
          <h1 style={{ fontSize: 26, fontWeight: 900, margin: '6px 0 4px' }}>
            {t('Hajj & Umrah Travel Guide', 'حج و عمرہ سفری گائیڈ', 'دليل الحج والعمرة للسفر', 'Hajj o Umrah Safar Guide')}
          </h1>
          <p style={{ margin: 0, fontSize: 14, color: '#DBEAFE', maxWidth: 640 }}>
            {t(
              'Step-by-step Sunnah rites and Masnoon Duas for Tawaf, Sa\'i, Arafat and the journey. The guide content is included in the app; whether it opens without internet depends on your device/browser cache, so open this page once while online before you travel.',
              'طواف، سعی، عرفات اور سفر کے لیے مسنون طریقے اور دعائیں۔ گائیڈ کا مواد ایپ میں موجود ہے؛ انٹرنیٹ کے بغیر کھلنا آپ کے آلے/براؤزر کیش پر منحصر ہے، اس لیے سفر سے پہلے آن لائن ہوتے ہوئے یہ صفحہ ایک بار کھول لیں۔',
              'أعمال مسنونة وأدعية مأثورة للطواف والسعي وعرفة والسفر. محتوى الدليل موجود في التطبيق؛ وفتحه دون إنترنت يعتمد على ذاكرة جهازك/متصفحك، لذا افتح هذه الصفحة مرة وأنت متصل قبل السفر.',
              'Tawaf, Sa\'i, Arafat aur safar ke liye Sunnat tareeqah aur Masnoon Dua\'ein. Guide ka content app mein maujood hai; baghair internet khulna aap ke device/browser cache par munhasir hai, is liye safar se pehle online hote hue yeh page ek baar khol lein.'
            )}
          </p>
        </div>

        {/* Offline Cache Status Card */}
        <div style={{
          backgroundColor: '#EFF6FF',
          border: '1px solid #BFDBFE',
          borderRadius: 12,
          padding: 16,
          marginBottom: 24,
          display: 'flex',
          justifyContent: 'space-between',
          alignItems: 'center',
          flexWrap: 'wrap',
          gap: 10,
        }}>
          <div>
            <div style={{ fontSize: 13, fontWeight: 800, color: '#1E40AF' }}>
              {t('Guide content is included in the app', 'گائیڈ کا مواد ایپ میں موجود ہے', 'محتوى الدليل موجود في التطبيق', 'Guide ka content app mein maujood hai')}
            </div>
            <div style={{ fontSize: 11, color: '#3B82F6', marginTop: 2, lineHeight: 1.5 }}>
              {t(
                'Offline availability depends on your device/browser cache. Open this page once while online before travelling, and do not rely on it as your only copy.',
                'آف لائن دستیابی آپ کے آلے/براؤزر کیش پر منحصر ہے۔ سفر سے پہلے آن لائن ہوتے ہوئے یہ صفحہ ایک بار کھول لیں، اور اسے اپنی واحد کاپی نہ سمجھیں۔',
                'التوفر دون إنترنت يعتمد على ذاكرة جهازك/متصفحك. افتح هذه الصفحة مرة وأنت متصل قبل السفر، ولا تعتمد عليها كنسختك الوحيدة.',
                'Offline dastiyabi aap ke device/browser cache par munhasir hai. Safar se pehle online hote hue yeh page ek baar khol lein, aur ise apni wahid copy na samjhein.'
              )}
            </div>
          </div>
          <span style={{ fontSize: 11, backgroundColor: '#DBEAFE', color: '#1E40AF', padding: '4px 10px', borderRadius: 12, fontWeight: 700 }}>
            {t('Open once while online first', 'پہلے آن لائن کھول لیں', 'افتحها مرة وأنت متصل أولاً', 'Pehle online khol lein')}
          </span>
        </div>

        {/* Pilgrimage Stages Navigation */}
        <div style={{ display: 'flex', gap: 8, marginBottom: 20, flexWrap: 'wrap' }}>
          {rites.map((r) => {
            const isSelected = selectedStage === r.stage;
            const stageLabel = getStageTitle(r.stage, r.title, r.titleUrdu);
            return (
              <button
                key={r.stage}
                onClick={() => setSelectedStage(r.stage)}
                style={{
                  padding: '10px 18px',
                  borderRadius: 8,
                  border: 'none',
                  fontWeight: 700,
                  fontSize: 13,
                  cursor: 'pointer',
                  backgroundColor: isSelected ? '#1E3A8A' : '#FFFFFF',
                  color: isSelected ? '#FFFFFF' : '#4B5563',
                  boxShadow: '0 1px 3px rgba(0,0,0,0.05)',
                  transition: 'all 0.15s ease',
                }}
              >
                {stageLabel}
              </button>
            );
          })}
        </div>

        {/* Active Stage Guide Card */}
        <div style={{
          backgroundColor: '#FFFFFF',
          borderRadius: 14,
          padding: 24,
          border: '1px solid #E5E7EB',
          marginBottom: 20,
        }}>
          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: 14 }}>
            <div>
              <h2 style={{ fontSize: 20, fontWeight: 800, color: '#1E3A8A', margin: 0 }}>
                {getStageTitle(activePack.stage, activePack.title, activePack.titleUrdu)}
              </h2>
              <div style={{ fontSize: 14, color: '#6B7280', marginTop: 2 }}>
                {t('Location: ', 'مقام: ', 'المكان: ', 'Maqam: ')}{activePack.location}
              </div>
            </div>
          </div>

          {/* Essential Sunnah Actions */}
          <div style={{ marginBottom: 18 }}>
            <div style={{ fontSize: 13, fontWeight: 800, color: '#111827', marginBottom: 8, textTransform: 'uppercase' }}>
              {t('Essential Sunnah Actions:', 'اہم مسنون اعمال:', 'السنن والواجبات الأساسية:', 'Ahem Sunnat Aamaal:')}
            </div>
            {(activePack?.essentialSunnahActions || []).map((action, i) => (
              <div key={i} style={{ display: 'flex', gap: 8, fontSize: 13, color: '#374151', marginBottom: 6 }}>
                <span style={{ color: '#2563EB', fontWeight: 800 }}>✓</span>
                <span>{action}</span>
              </div>
            ))}
          </div>

          {/* Authentic Duas */}
          <div style={{ marginBottom: 18 }}>
            <div style={{ fontSize: 13, fontWeight: 800, color: '#111827', marginBottom: 8, textTransform: 'uppercase' }}>
              {t('Authentic Duas for this Stage:', 'اس مرحلے کی مسنون دعائیں:', 'الأدعية المأثورة لهذه المرحلة:', 'Is Marhale Ki Masnoon Dua\'ein:')}
            </div>
            {(activePack?.authenticDuas || []).map((dua, i) => {
              const isTalbiyah = /talbiyah/i.test(dua.title);
              const displayArabic = isTalbiyah ? TALBIYAH_ARABIC : dua.arabic;
              const displayUrdu = isTalbiyah ? TALBIYAH_URDU : dua.urdu;
              return (
              <div key={i} style={{
                backgroundColor: '#F8FAFC',
                border: '1px solid #E2E8F0',
                borderRadius: 10,
                padding: 16,
                marginBottom: 10,
              }}>
                <div style={{ fontSize: 13, fontWeight: 700, color: '#1E3A8A', marginBottom: 6 }}>
                  {dua.title}
                </div>
                <div style={{ fontSize: 20, fontFamily: 'var(--font-arabic), serif', direction: 'rtl', textAlign: 'right', color: '#0F172A', lineHeight: 1.9, marginBottom: 8, whiteSpace: 'normal', overflowWrap: 'break-word', wordBreak: 'normal', maxWidth: '100%', overflow: 'visible', height: 'auto', maxHeight: 'none' }}>
                  {displayArabic}
                </div>
                <div style={{
                  fontSize: 13,
                  color: '#475569',
                  fontStyle: 'italic',
                  marginBottom: 4,
                  direction: isRtl ? 'rtl' : 'ltr',
                  textAlign: isRtl ? 'right' : 'left',
                  fontFamily: isUrdu ? 'var(--font-urdu), serif' : 'inherit',
                  whiteSpace: 'normal',
                  overflow: 'visible',
                  height: 'auto',
                  maxHeight: 'none',
                  overflowWrap: 'break-word',
                  wordBreak: 'normal',
                  lineHeight: 1.7,
                  maxWidth: '100%'
                }}>
                  {displayUrdu}
                </div>
                {isTalbiyah && (
                  <div style={{ fontSize: 13, color: '#475569', lineHeight: 1.7, marginBottom: 4, whiteSpace: 'normal', overflowWrap: 'break-word', maxWidth: '100%' }}>
                    {TALBIYAH_ROMAN}
                  </div>
                )}
                {dua.transliteration && (
                  <div style={{ fontSize: 13, color: '#334155', lineHeight: 1.7, marginBottom: 4, whiteSpace: 'normal', overflowWrap: 'break-word', maxWidth: '100%' }}>
                    <strong>{t('Transliteration: ', 'تلفظ: ', 'النطق: ', 'Talaffuz: ')}</strong>{dua.transliteration}
                  </div>
                )}
                {(dua.englishMeaning || dua.romanUrduMeaning) && (
                  <div style={{ fontSize: 13, color: '#475569', lineHeight: 1.7, marginBottom: 4, whiteSpace: 'normal', overflowWrap: 'break-word', maxWidth: '100%' }}>
                    <strong>{t('Meaning: ', 'معنی: ', 'المعنى: ', 'Maani: ')}</strong>
                    {language === 'roman' ? (dua.romanUrduMeaning || dua.englishMeaning) : dua.englishMeaning}
                  </div>
                )}
                <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginTop: 10 }}>
                  <div style={{ fontSize: 11, color: '#64748B' }}>
                    {t('Source: ', 'ماخذ: ', 'المصدر: ', 'Sanad: ')}{dua.reference}
                  </div>
                  {dua.audioUrl ? (
                  <button
                    onClick={() =>
                      playTrack({
                        id: `hajj-dua-${activePack.stage}-${i}`,
                        title: dua.title,
                        subtitle: `${getStageTitle(activePack.stage, activePack.title, activePack.titleUrdu)} • ${dua.reference}`,
                        audioUrl: dua.audioUrl!,
                        reciter: 'Hajj Supplication',
                        arabicSnippet: displayArabic,
                      })
                    }
                    style={{
                      display: 'flex',
                      alignItems: 'center',
                      gap: 4,
                      padding: '4px 10px',
                      borderRadius: 6,
                      backgroundColor: '#EFF6FF',
                      color: '#1E40AF',
                      border: '1px solid #BFDBFE',
                      fontSize: 11,
                      fontWeight: 700,
                      cursor: 'pointer',
                    }}
                  >
                    <span>▶</span>
                    <span>{t('Listen Dua Audio', 'دعا سنیں', 'استمع إلى الدعاء', 'Dua Audio Sunein')}</span>
                  </button>
                  ) : (
                  <button
                    disabled
                    title={t('Correct audio for this dua is not available yet, so no substitute audio is played.', 'اس دعا کی درست آڈیو ابھی دستیاب نہیں، اس لیے کوئی متبادل آڈیو نہیں چلائی جاتی۔', 'الصوت الصحيح لهذا الدعاء غير متوفر بعد، لذا لا يُشغَّل صوت بديل.', 'Is dua ki durust audio abhi dastiyab nahi, is liye koi mutabadil audio nahi chalayi jati.')}
                    style={{
                      display: 'flex',
                      alignItems: 'center',
                      gap: 4,
                      padding: '4px 10px',
                      borderRadius: 6,
                      backgroundColor: '#F3F4F6',
                      color: '#6B7280',
                      border: '1px solid #E5E7EB',
                      fontSize: 11,
                      fontWeight: 700,
                      cursor: 'not-allowed',
                    }}
                  >
                    <span>{t('Audio not available for this dua', 'اس دعا کی آڈیو دستیاب نہیں', 'الصوت غير متوفر لهذا الدعاء', 'Is dua ki audio dastiyab nahi')}</span>
                  </button>
                  )}
                </div>
              </div>
              );
            })}
          </div>

          {/* Mistakes to Avoid */}
          <div style={{ backgroundColor: '#FEF2F2', border: '1px solid #FECACA', borderRadius: 10, padding: 14, fontSize: 12, color: '#991B1B' }}>
            <div style={{ fontWeight: 800, marginBottom: 4 }}>
              ⚠️ {t('Common Errors to Avoid:', 'اہم غلطیاں جن سے بچنا ضروری ہے:', 'أخطاء شائعة ينبغي تجنبها:', 'Ahem Ghalatiyan Jin Se Bachna Zaroori Hai:')}
            </div>
            {(activePack?.commonMistakesToAvoid || []).map((err, i) => (
              <div key={i} style={{ marginTop: 2 }}>• {err}</div>
            ))}
          </div>
        </div>

        {/* Travel Checklist */}
        <div style={{ backgroundColor: '#FFFFFF', borderRadius: 14, padding: 24, border: '1px solid #E5E7EB', marginBottom: 20 }}>
          <h2 style={{ fontSize: 18, fontWeight: 800, color: '#1E3A8A', margin: '0 0 12px' }}>
            {t('Hajj / Umrah Travel Checklist', 'حج / عمرہ سفری چیک لسٹ', 'قائمة تجهيزات الحج / العمرة', 'Hajj / Umrah Safri Checklist')}
          </h2>
          {checklistItems.map((item, i) => (
            <label key={i} style={{ display: 'flex', gap: 10, alignItems: 'flex-start', fontSize: 14, color: '#374151', marginBottom: 10, cursor: 'pointer', lineHeight: 1.6 }}>
              <input
                type="checkbox"
                checked={!!checkedItems[i]}
                onChange={() => setCheckedItems((prev) => ({ ...prev, [i]: !prev[i] }))}
                style={{ marginTop: 4 }}
              />
              <span style={{ textDecoration: checkedItems[i] ? 'line-through' : 'none' }}>{t(item[0], item[1], item[2], item[3])}</span>
            </label>
          ))}
        </div>
      </main>
    </div>
  );
}
