import React, { useState, useEffect } from 'react';
import Head from 'next/head';
import Link from 'next/link';
import { Navigation } from '../components/Navigation';
import { useLanguage } from '../context/LanguageContext';
import { ClientOnly } from '../components/ClientOnly';
import { DailyMamoolBar } from '../components/DailyMamoolBar';
import { DailyKnowledgeBroadcastCard } from '../components/DailyKnowledgeBroadcastCard';
import { DailySunnahChecklistCard } from '../components/home/DailySunnahChecklistCard';
import { SpiritualCoachHub } from '../components/coach/SpiritualCoachHub';
import {
  signatureCapabilitiesEngine,
  CompiledAmalPlan,
  EvidencePassport,
  PropheticContextResult,
  LifeOsMode,
  LifeOsModeProfile,
  WhyRecommendationExplanation,
  AmalTrustLayer,
} from '@amal/amal-engine';
import { LifeOsModeBar } from '../components/home/LifeOsModeBar';
import { SacredPillarsMatrix } from '../components/home/SacredPillarsMatrix';
import { NiyyahCompilerCard } from '../components/home/NiyyahCompilerCard';
import { PropheticContextCard } from '../components/home/PropheticContextCard';
import { EvidencePassportModal } from '../components/home/EvidencePassportModal';
import { ShimmerCardSkeleton } from '../components/ui/ShimmerSkeleton';

export default function Home() {
  // 1. Niyyah Compiler State
  // Empty by default: the example belongs in the placeholder, not as a
  // prefilled personal intention for a fresh user.
  const [niyyahInput, setNiyyahInput] = useState('');
  const [compiledPlan, setCompiledPlan] = useState<CompiledAmalPlan | null>(null);
  const [showWhyRec, setShowWhyRec] = useState(false);
  const [recExplanation, setRecExplanation] = useState<WhyRecommendationExplanation | null>(null);
  const [trustLayer, setTrustLayer] = useState<AmalTrustLayer | null>(null);

  // 2. Evidence Passport Modal State
  const [activePassport, setActivePassport] = useState<EvidencePassport | null>(null);

  // 3. Prophetic Context State
  const [struggleQuery, setStruggleQuery] = useState('');
  const [propheticContext, setPropheticContext] = useState<PropheticContextResult | null>(null);

  // 4. Life OS Mode State
  const [currentMode, setCurrentMode] = useState<LifeOsMode>('STANDARD');
  const [modeProfile, setModeProfile] = useState<LifeOsModeProfile>(
    signatureCapabilitiesEngine.getLifeOsProfile('STANDARD')
  );

  // 5. Sakinah Focus Mode State (Tranquility vs Full Suite) - Defaults to Full Suite (false) so all modules & signature engines are open
  const [isFocusMode, setIsFocusMode] = useState<boolean>(false);
  const { t, isUrdu } = useLanguage();
  const [isNight, setIsNight] = useState(false);
  useEffect(() => { const h = new Date().getHours(); setIsNight(h >= 19 || h < 5); }, []);

  React.useEffect(() => {
    try {
      if (typeof window !== 'undefined') {
        const saved = localStorage.getItem('amal_focus_mode');
        if (saved === 'true') setIsFocusMode(true);
        else setIsFocusMode(false);
      }
    } catch (e) {
      console.warn('LocalStorage access issue in focus mode init:', e);
      setIsFocusMode(false);
    }
  }, []);

  const toggleFocusMode = (focus: boolean) => {
    setIsFocusMode(focus);
    try {
      if (typeof window !== 'undefined') {
        localStorage.setItem('amal_focus_mode', focus ? 'true' : 'false');
      }
    } catch (e) {
      console.warn('LocalStorage access issue in toggleFocusMode:', e);
    }
  };

  const handleCompileNiyyah = (overrideInput?: string) => {
    const textToUse = (overrideInput || niyyahInput).trim();
    if (!textToUse) return;
    if (overrideInput) setNiyyahInput(overrideInput);
    const plan = signatureCapabilitiesEngine.compileNiyyahToAmal({
      userId: 'usr_seeker_1',
      intentionText: textToUse,
    });
    setCompiledPlan(plan);
    const explanation = signatureCapabilitiesEngine.explainWhyRecommendation(
      plan.microAmal.concreteAction,
      textToUse,
      currentMode
    );
    setRecExplanation(explanation);
    const trust = signatureCapabilitiesEngine.generateAmalTrustLayer(
      plan.spiritualDomain,
      plan.microAmal.concreteAction
    );
    setTrustLayer(trust);
  };

  const handleOpenPassport = (topic: string, synthesis: string) => {
    const passport = signatureCapabilitiesEngine.generateEvidencePassport(topic, synthesis);
    setActivePassport(passport);
  };

  const handlePropheticContext = () => {
    if (!struggleQuery.trim()) return;
    const res = signatureCapabilitiesEngine.getPropheticContext(struggleQuery);
    setPropheticContext(res);
  };

  const handleSwitchMode = (mode: LifeOsMode) => {
    setCurrentMode(mode);
    setModeProfile(signatureCapabilitiesEngine.getLifeOsProfile(mode));
  };

  return (
    <div style={{ backgroundColor: '#FDFBF7', minHeight: '100vh', paddingBottom: 120 }}>
      <Head>
        <title>{t('AMAL OS by Qsura India Pvt Ltd — From Niyyah to Amal', 'امل آپریٹنگ سسٹم — نیت سے عمل تک', 'نظام أمل — من النية إلى العمل', 'Amal OS — Niyyah se Amal tak')}</title>
        <meta name="author" content="Qsura India Pvt Ltd" />
        <meta name="description" content="AMAL OS by Qsura India Pvt Ltd: Prayer times, Quran, adhkar and a classical library with named sources. The whole app and library are completely free as sadaqah jariyah, with no paid plans and no paywall. Educational only — not a fatwa service." />
      </Head>
      <Navigation />

      <main style={{ maxWidth: 960, margin: '0 auto', padding: '0 20px' }}>
        {/* Hero: clear starting path */}
        <section style={{ padding: '10px 4px 14px', marginBottom: 4 }}>
          <h1 style={{ margin: '0 0 6px', fontSize: 28, fontWeight: 900, color: '#1B4332', lineHeight: 1.2 }}>
            {t('Start your day with AMAL', 'اپنے دن کا آغاز عمل کے ساتھ کریں', 'ابدأ يومك مع أمل', 'Apne din ka aaghaz AMAL ke sath karein')}
          </h1>
          <p style={{ margin: '0 0 12px', fontSize: 15, color: '#475569', lineHeight: 1.6, maxWidth: 640 }}>
            {t(
              'Begin with prayer times, read the Quran, or explore the classical library — one step at a time.',
              'نماز کے اوقات سے آغاز کریں، قرآن پڑھیں، یا کلاسیکی کتب خانہ دیکھیں — ایک قدم بہ قدم۔',
              'ابدأ بمواقيت الصلاة، أو اقرأ القرآن، أو استكشف المكتبة التراثية — خطوة بخطوة.',
              'Namaz ke auqat se aaghaz karein, Quran parhein, ya classical library dekhein — ek qadam ba qadam.'
            )}
          </p>
          <div style={{ display: 'flex', gap: 10, flexWrap: 'wrap' }}>
            <Link href="/prayer" style={{ textDecoration: 'none', padding: '10px 18px', borderRadius: 10, backgroundColor: '#065F46', color: '#FFFFFF', fontWeight: 800, fontSize: 14 }}>
              {t('Prayer Times ➔', 'نماز کے اوقات ➔', 'مواقيت الصلاة ➔', 'Namaz ke Auqat ➔')}
            </Link>
            <Link href="/quran" style={{ textDecoration: 'none', padding: '10px 18px', borderRadius: 10, backgroundColor: '#FFFFFF', color: '#065F46', border: '1px solid #065F46', fontWeight: 800, fontSize: 14 }}>
              {t('Read Quran', 'قرآن پڑھیں', 'اقرأ القرآن', 'Quran Parhein')}
            </Link>
            <Link href="/library" style={{ textDecoration: 'none', padding: '10px 18px', borderRadius: 10, backgroundColor: '#FFFFFF', color: '#065F46', border: '1px solid #065F46', fontWeight: 800, fontSize: 14 }}>
              {t('Classical Library', 'کلاسیکی کتب خانہ', 'المكتبة التراثية', 'Classical Kutub Khana')}
            </Link>
          </div>
          <p style={{ margin: '14px 0 0', fontSize: 13.5, color: '#065F46', fontWeight: 700, lineHeight: 1.6 }}>
            {t(
              'AMAL OS and its library are completely free as sadaqah jariyah — no paid plans, no paywall. Readers are requested to remember it in their duas.',
              'امل او ایس اور اس کا کتب خانہ صدقہ جاریہ کے طور پر بالکل مفت ہے — کوئی ادا شدہ پلان نہیں، کوئی پے وال نہیں۔ پڑھنے والوں سے دعا کی درخواست ہے۔',
              'أمل ومكتبته مجانيان بالكامل صدقةً جارية — لا خطط مدفوعة ولا حاجز دفع. نرجو من القرّاء الدعاء.',
              'AMAL OS aur is ki library sadaqah jariyah ke tor par bilkul muft hai — koi paid plan nahi, koi paywall nahi. Parhne walon se dua ki darkhwast hai.'
            )}{' '}
            <Link href="/pricing" style={{ color: '#065F46', textDecoration: 'underline' }}>
              {t('Learn more', 'مزید جانیں', 'اعرف المزيد', 'Mazeed janein')}
            </Link>
          </p>
        </section>

        {isNight && (
          <Link href="/prayer" style={{ display: 'block', textDecoration: 'none', marginBottom: 16, padding: '16px 18px', borderRadius: 14, background: 'linear-gradient(135deg,#064E3B,#022C22)', color: '#FFFFFF' }}>
            <div style={{ fontSize: 17, fontWeight: 900 }}>☾ {t('Tahajjud — Last Third of the Night','تہجد — رات کا آخری تہائی حصہ','التهجد — الثلث الأخير من الليل','Tahajjud — Raat ka Aakhri Tehai Hissa')}</div>
            <div style={{ fontSize: 13, opacity: 0.9, marginTop: 4 }}>{t('See tonight’s Tahajjud countdown and qiyam time ➔','آج رات تہجد کا کاؤنٹ ڈاؤن اور قیام کا وقت دیکھیں ➔','عرض العد التنازلي لتهجد الليلة ووقت القيام ➔','Aaj raat Tahajjud countdown aur qiyam ka waqt dekhein ➔')}</div>
          </Link>
        )}

        {/* Sakinah / Focus Mode Toggle Bar */}
        <div
          style={{
            display: 'flex',
            justifyContent: 'space-between',
            alignItems: 'center',
            marginBottom: 16,
            padding: '8px 14px',
            backgroundColor: '#FFFFFF',
            borderRadius: 12,
            border: '1px solid #E2E8F0',
            flexWrap: 'wrap',
            gap: 10,
          }}
        >
          <div style={{ display: 'flex', alignItems: 'center', gap: 8 }}>
            <span style={{ fontSize: 16 }}>{isFocusMode ? '❧' : '◎'}</span>
            <span style={{ fontSize: 13, fontWeight: 700, color: '#1B4332' }}>
              {isFocusMode
                ? t('Sakinah Focus Mode', 'سکینہ موڈ', 'وضع السكينة والتركيز', 'Sakinah Focus Mode')
                : t('Full AMAL OS Suite', 'مکمل دینی نظام', 'منظومة أمل الكاملة', 'Mukammal Deeni Nizam')}
            </span>
            <span style={{ fontSize: 11.5, color: '#475569' }}>
              {isFocusMode
                ? t('— Calm Daily Essentials', '— پرسکون روزمرہ معمول', '— الأساسيات اليومية الهادئة', '— Pur-sukoon rozmarrah ma\'mool')
                : t('— All Modules & Tools', '— تمام ماڈیولز و احکام', '— جميع الأدوات والوحدات', '— Tamam modules wa ahkam')}
            </span>
          </div>

          <div
            style={{
              display: 'flex',
              gap: 4,
              backgroundColor: '#F1F5F9',
              padding: 3,
              borderRadius: 8,
              border: '1px solid #E2E8F0',
            }}
          >
            <button
              onClick={() => toggleFocusMode(true)}
              style={{
                padding: '5px 12px',
                minHeight: 36,
                borderRadius: 6,
                fontSize: 12,
                fontWeight: isFocusMode ? 800 : 600,
                backgroundColor: isFocusMode ? '#065F46' : 'transparent',
                color: isFocusMode ? '#FFFFFF' : '#475569',
                border: 'none',
                cursor: 'pointer',
                transition: 'all 0.15s ease',
              }}
            >
              ❧ {t('Sakinah', 'سکینہ', 'السكينة', 'Sakinah')}
            </button>
            <button
              onClick={() => toggleFocusMode(false)}
              style={{
                padding: '5px 12px',
                minHeight: 36,
                borderRadius: 6,
                fontSize: 12,
                fontWeight: !isFocusMode ? 800 : 600,
                backgroundColor: !isFocusMode ? '#065F46' : 'transparent',
                color: !isFocusMode ? '#FFFFFF' : '#475569',
                border: 'none',
                cursor: 'pointer',
                transition: 'all 0.15s ease',
              }}
            >
              ◎ {t('Full Suite', 'مکمل نظام', 'المنظومة الكاملة', 'Mukammal Nizam')}
            </button>
          </div>
        </div>

        {/* 1-Tap Daily Essentials Bar */}
        <ClientOnly fallback={<div style={{ minHeight: 180, backgroundColor: '#FFFFFF', borderRadius: 18, marginBottom: 24, border: '1px solid #E2E8F0' }} />}>
          <DailyMamoolBar />
        </ClientOnly>

        {/* Daily checklist + knowledge broadcast: one collapsible block so
            the homepage does not repeat several daily cards at full height */}
        <details style={{ marginTop: 16, marginBottom: 4 }}>
          <summary style={{ cursor: 'pointer', fontSize: 14, fontWeight: 800, color: '#1B4332', padding: '10px 4px' }}>
            {t('Daily Sunnah Checklist & Knowledge', 'روزمرہ سنت چیک لسٹ و علمی نکات', 'قائمة السنن اليومية والمعرفة', 'Rozmarrah Sunnah Checklist & Ilmi Nukaat')}
          </summary>
          <div style={{ marginTop: 8 }}>
            <ClientOnly fallback={<ShimmerCardSkeleton rows={3} />}>
              <DailySunnahChecklistCard />
            </ClientOnly>
          </div>
          <ClientOnly fallback={<ShimmerCardSkeleton rows={2} />}>
            <DailyKnowledgeBroadcastCard />
          </ClientOnly>
        </details>

        {/* 4 SACRED PILLARS MATRIX - EXECUTIVE ARCHITECTURAL GATEWAY */}
        <div style={{ marginTop: 16, marginBottom: 20 }}>
          <SacredPillarsMatrix />
        </div>

        {/* Spiritual Coach: collapsible, kept available without adding
            another full-height block above the signature tools */}
        <details style={{ marginBottom: 20 }}>
          <summary style={{ cursor: 'pointer', fontSize: 14, fontWeight: 800, color: '#1B4332', padding: '10px 4px' }}>
            {t('Spiritual Coach & Muhasabah', 'روحانی رہنمائی و محاسبہ', 'المرشد الروحي والمحاسبة', 'Ruhani Rahnumai & Muhasabah')}
          </summary>
          <div style={{ marginTop: 8 }}>
            <ClientOnly fallback={<ShimmerCardSkeleton rows={3} />}>
              <SpiritualCoachHub />
            </ClientOnly>
          </div>
        </details>

        {/* SIGNATURE CAPABILITIES: LIFE OS MODES, NIYYAH COMPILER & PROPHETIC CONTEXT */}
        {!isFocusMode ? (
          <div
            className="amal-ambient-card"
            style={{
              padding: 'clamp(16px, 5vw, 26px)',
              marginBottom: 32,
            }}
          >
            <div
              style={{
                display: 'flex',
                justifyContent: 'space-between',
                alignItems: 'center',
                flexWrap: 'wrap',
                gap: 12,
                paddingBottom: 18,
                borderBottom: '1px solid #F1F5F9',
                marginBottom: 20,
              }}
            >
              <div>
                <div style={{ display: 'flex', alignItems: 'center', gap: 8, marginBottom: 4 }}>
                  <span
                    style={{
                      backgroundColor: '#ECFDF5',
                      color: '#065F46',
                      fontSize: 11,
                      fontWeight: 800,
                      padding: '2px 8px',
                      borderRadius: 6,
                      letterSpacing: 0.5,
                    }}
                  >
                    {t('DAILY GUIDANCE', 'روزمرہ رہنمائی', 'الإرشاد اليومي', 'Rozmarrah Rahnumai')}
                  </span>
                  <span style={{ fontSize: 12, color: '#475569', fontWeight: 600 }}>
                    {t(
                      'Intention, Life Context & Prophetic Guidance',
                      'نیت، طرزِ زندگی اور نبوی حکمت',
                      'النية وظروف الحياة والهداية النبوية',
                      'Niyyah, tarz-e-zindagi aur nabawi hikmat'
                    )}
                  </span>
                </div>
                <h2 style={{ margin: 0, fontSize: 18, fontWeight: 800, color: '#0F172A' }}>
                  {t(
                    'From Intention to Action & Prophetic Guidance',
                    'نیت سے عمل تک اور اسوۂ رسول ﷺ',
                    'من النية إلى العمل وأسوة الرسول ﷺ',
                    'Niyyah se amal tak aur uswah-e-Rasool ﷺ'
                  )}
                </h2>
              </div>

              <Link
                href="/decision-room"
                style={{
                  textDecoration: 'none',
                  padding: '8px 16px',
                  minHeight: 40,
                  boxSizing: 'border-box',
                  borderRadius: 8,
                  backgroundColor: '#065F46',
                  color: '#FFFFFF',
                  fontWeight: 700,
                  fontSize: 12,
                  display: 'inline-flex',
                  alignItems: 'center',
                  gap: 6,
                  boxShadow: '0 2px 4px rgba(6, 95, 70, 0.2)',
                }}
              >
                <span>⚖</span>
                <span>{t('Open Decision Room ➔', 'فیصلہ روم کھولیں ➔', 'فتح غرفة القرارات الشرعية ➔', 'Decision Room Kholein ➔')}</span>
              </Link>
            </div>

            {/* Daily mode switcher: secondary, collapsed by default so the
                intention and guidance cards stay the focus of this section */}
            <details style={{ marginBottom: 20 }}>
              <summary style={{ cursor: 'pointer', fontSize: 13, fontWeight: 800, color: '#1B4332', padding: '8px 4px' }}>
                {t('Daily mode (optional)', 'روزمرہ موڈ (اختیاری)', 'الوضع اليومي (اختياري)', 'Rozmarrah mode (ikhtiyari)')}
              </summary>
              <div style={{ marginTop: 8 }}>
                <LifeOsModeBar
                  currentMode={currentMode}
                  modeProfile={modeProfile}
                  onSwitchMode={handleSwitchMode}
                />
              </div>
            </details>

            {/* FEATURE 1: NIYYAH → AMAL COMPILER */}
            <NiyyahCompilerCard
              niyyahInput={niyyahInput}
              setNiyyahInput={setNiyyahInput}
              compiledPlan={compiledPlan}
              showWhyRec={showWhyRec}
              setShowWhyRec={setShowWhyRec}
              recExplanation={recExplanation}
              trustLayer={trustLayer}
              onCompileNiyyah={handleCompileNiyyah}
              onOpenPassport={handleOpenPassport}
            />

            {/* FEATURE 4: PROPHETIC CONTEXT ENGINE */}
            <div style={{ marginTop: 20 }}>
              <PropheticContextCard
                struggleQuery={struggleQuery}
                setStruggleQuery={setStruggleQuery}
                propheticContext={propheticContext}
                onSearchPropheticContext={(override) => {
                  if (override) setStruggleQuery(override);
                  const query = (override || struggleQuery).trim();
                  if (!query) return;
                  const res = signatureCapabilitiesEngine.getPropheticContext(query);
                  setPropheticContext(res);
                }}
              />
            </div>
          </div>
        ) : (
          <div
            style={{
              backgroundColor: '#FFFFFF',
              borderRadius: 14,
              border: '1px dashed #CBD5E1',
              padding: '16px 20px',
              marginBottom: 32,
              display: 'flex',
              justifyContent: 'space-between',
              alignItems: 'center',
              flexWrap: 'wrap',
              gap: 12,
            }}
          >
            <div style={{ display: 'flex', alignItems: 'center', gap: 10 }}>
              <span style={{ fontSize: 20 }}>✦</span>
              <div>
                <div style={{ fontSize: 13, fontWeight: 700, color: '#334155' }}>
                  {t(
                    'More guidance tools available',
                    'مزید رہنمائی کے اوزار دستیاب ہیں',
                    'تتوفر أدوات إرشاد إضافية',
                    'Mazeed rahnumai ke auzaar dastyab hain'
                  )}
                </div>
                <div style={{ fontSize: 12, color: '#475569' }}>
                  {t(
                    'Switch to Full Suite for intention-to-action planning and Prophetic guidance.',
                    'مکمل نظام موڈ فعال کر کے نیت سے عمل کی منصوبہ بندی اور نبوی رہنمائی حاصل کریں۔',
                    'انتقل إلى المنظومة الكاملة لتخطيط العمل من النية والإرشاد النبوي.',
                    'Mukammal nizam mode fa\'al karke niyyah se amal ki mansooba-bandi aur nabawi rahnumai hasil karein.'
                  )}
                </div>
              </div>
            </div>

            <button
              onClick={() => toggleFocusMode(false)}
              style={{
                padding: '7px 14px',
                minHeight: 40,
                borderRadius: 8,
                backgroundColor: '#065F46',
                color: '#FFFFFF',
                border: 'none',
                fontWeight: 700,
                fontSize: 12,
                cursor: 'pointer',
              }}
            >
              {t('Show Full Suite ➔', 'مکمل نظام دکھائیں ➔', 'عرض المنظومة الكاملة ➔', 'Mukammal Nizam Dikhayein ➔')}
            </button>
          </div>
        )}
      </main>

      {/* FEATURE 2: EVIDENCE PASSPORT ("SHOW ME WHY") MODAL */}
      <EvidencePassportModal
        activePassport={activePassport}
        onClose={() => setActivePassport(null)}
      />
    </div>
  );
}