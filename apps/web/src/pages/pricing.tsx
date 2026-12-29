import React, { useEffect, useState } from 'react';
import Head from 'next/head';
import Link from 'next/link';
import { Navigation } from '../components/Navigation';
import { useLanguage } from '../context/LanguageContext';
import { AmalApiClient } from '../lib/api';
import { showAmalToast } from '../components/Toast';

interface BillingPlan {
  id: string;
  planCode: string;
  name: string;
  description: string;
  tier: string;
  currency: string;
  priceCents: number;
  interval: string;
}

interface SubscriptionInfo {
  id: string;
  planId: string;
  status: string;
  currentPeriodStartsAt: string;
  currentPeriodEndsAt: string;
  cancelAtPeriodEnd: boolean;
  providerSubscriptionId?: string;
}

interface InvoiceRecord {
  id: string;
  amountCents: number;
  taxAmountCents: number;
  currency: string;
  status: string;
  billingDate: string;
}

interface WorkspaceRecord {
  tenantId: string;
  name: string;
  type: 'FAMILY' | 'MOSQUE' | 'SCHOOL' | 'ORGANIZATION';
  ownerUserId: string;
  memberCount: number;
  createdAt: string;
}

export default function SaasPricingAndWorkspacesPage() {
  const { t } = useLanguage();
  const [plans, setPlans] = useState<BillingPlan[]>([]);
  const [subscription, setSubscription] = useState<SubscriptionInfo | null>(null);
  const [invoices, setInvoices] = useState<InvoiceRecord[]>([]);
  const [workspaces, setWorkspaces] = useState<WorkspaceRecord[]>([]);
  const [isAuthenticated, setIsAuthenticated] = useState(false);
  const [loading, setLoading] = useState(true);
  const [actionBusy, setActionBusy] = useState<string | null>(null);

  // New Workspace Form
  const [wsName, setWsName] = useState('');
  const [wsType, setWsType] = useState<'FAMILY' | 'MOSQUE' | 'SCHOOL' | 'ORGANIZATION'>('MOSQUE');

  const loadSaasData = async () => {
    setLoading(true);
    const hasToken = !!AmalApiClient.getAuthToken();
    setIsAuthenticated(hasToken);

    try {
      const plansRes = await AmalApiClient.getBillingPlans();
      if (plansRes.success && Array.isArray(plansRes.data)) {
        setPlans(plansRes.data);
      }

      if (hasToken) {
        const [subRes, invRes, wsRes] = await Promise.all([
          AmalApiClient.getSubscription(),
          AmalApiClient.getInvoices(),
          AmalApiClient.getWorkspaces(),
        ]);
        if (subRes.success && subRes.data) setSubscription(subRes.data);
        if (invRes.success && Array.isArray(invRes.data)) setInvoices(invRes.data);
        if (wsRes.success && Array.isArray(wsRes.data)) setWorkspaces(wsRes.data);
      }
    } catch {
      // Handled gracefully
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    loadSaasData();
  }, []);

  const handleSubscribe = async (planCode: string) => {
    if (!AmalApiClient.getAuthToken()) {
      showAmalToast(
        t('Please sign in first to subscribe or manage your plan.', 'منصوبہ فعال کرنے کے لیے پہلے لاگ ان کریں۔', 'يرجى تسجيل الدخول أولاً للاشتراك.', 'Plan lene ke liye pehle Sign In karein.'),
        'info'
      );
      return;
    }

    setActionBusy(planCode);
    try {
      const checkoutRes = await AmalApiClient.createCheckout(planCode);
      if (!checkoutRes.success || !checkoutRes.data) {
        throw new Error(checkoutRes.error?.message || 'Checkout failed');
      }

      if (checkoutRes.data.mode === 'stripe' && checkoutRes.data.checkoutUrl) {
        window.location.href = checkoutRes.data.checkoutUrl;
        return;
      }

      if (checkoutRes.data.mode === 'unconfigured') {
        showAmalToast(
          checkoutRes.data.message ||
            t(
              'Live payment gateway is not configured yet (STRIPE_SECRET_KEY required).',
              'لائیو ادائیگی گیٹ وے ابھی فعال نہیں ہے (STRIPE_SECRET_KEY درکار ہے)۔',
              'بوابة الدفع المباشر غير مفعلة بعد.',
              'Live payment gateway abhi configure nahi hai.'
            ),
          'warning'
        );
        return;
      }

      const activateRes = await AmalApiClient.activateSubscription(planCode, checkoutRes.data.sessionId);
      if (activateRes.success) {
        showAmalToast(
          t(`Plan ${planCode} activated!`, `${planCode} پلان فعال ہو گیا۔`, `تم تفعيل باقة ${planCode} بنجاح.`, `Plan ${planCode} activate ho gaya!`),
          'success'
        );
        await loadSaasData();
      } else {
        throw new Error(activateRes.error?.message || 'Activation failed');
      }
    } catch (err: any) {
      showAmalToast(err?.message || 'Subscription error', 'warning');
    } finally {
      setActionBusy(null);
    }
  };

  const handleCancelSubscription = async () => {
    setActionBusy('CANCEL');
    try {
      const res = await AmalApiClient.cancelSubscription('User requested via SaaS portal');
      if (res.success) {
        showAmalToast(
          t('Subscription set to cancel at period end.', 'مدت ختم ہونے پر سبسکرپشن منسوخ ہو جائے گی۔', 'تم جدولة إلغاء الاشتراك.', 'Period khatam hone par cancel ho jayega.'),
          'info'
        );
        await loadSaasData();
      }
    } finally {
      setActionBusy(null);
    }
  };

  const handleCreateWorkspace = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!wsName.trim()) return;
    if (!AmalApiClient.getAuthToken()) {
      showAmalToast(t('Sign in required to create an organization workspace.', 'ورک اسپیس بنانے کے لیے لاگ ان کریں۔', 'يرجى تسجيل الدخول لإنشاء مساحة عمل.', 'Workspace banane ke liye sign in karein.'), 'info');
      return;
    }

    setActionBusy('CREATE_WS');
    try {
      const res = await AmalApiClient.createWorkspace(wsName.trim(), wsType);
      if (res.success) {
        setWsName('');
        showAmalToast(
          t('Multi-tenant workspace created & persisted!', 'نیا ورک اسپیس کامیابی سے بن گیا!', 'تم إنشاء مساحة العمل بنجاح!', 'Workspace ban gaya!'),
          'success'
        );
        await loadSaasData();
      } else {
        showAmalToast(res.error?.message || 'Failed to create workspace', 'warning');
      }
    } finally {
      setActionBusy(null);
    }
  };

  // Plan descriptions arrive from the billing API in English only. For the
  // known plan codes, show a faithful translation of that same text in the
  // selected language; unknown plans keep the API text unchanged.
  const localizePlanDescription = (plan: BillingPlan) => {
    switch (plan.planCode) {
      case 'FREE':
        return t(
          plan.description,
          'بنیادی اسلامی لائف انٹیلی جنس، مکمل پرائیویسی کے ساتھ — قرآن، نماز اور بنیادی اسفار۔',
          'ذكاء حياتي إسلامي أساسي مع خصوصية كاملة — القرآن والصلاة ورحلات أساسية.',
          'Bunyadi Islami life intelligence, mukammal privacy ke saath — Quran, Namaz aur basic journeys.'
        );
      case 'PLUS_MONTHLY':
        return t(
          plan.description,
          'زیادہ گہری پرسنلائزیشن، لامحدود اسفار، ایڈوانسڈ انسائٹس اور وائس کنٹینیوٹی۔',
          'تخصيص أعمق، ورحلات غير محدودة، ورؤى متقدمة، واستمرارية صوتية.',
          'Zyada gehri personalization, unlimited journeys, advanced insights aur voice continuity.'
        );
      case 'FAMILY_MONTHLY':
        return t(
          plan.description,
          '5 خاندانی افراد تک کے لیے مکمل پلس فوائد، مشترکہ اسفار اور نجی غور و فکر کی الگ حفاظت کے ساتھ۔',
          'مزايا بلس الكاملة لما يصل إلى 5 من أفراد العائلة، مع رحلات مشتركة وعزل خاص للتأملات.',
          '5 family members tak ke liye mukammal Plus faide, shared journeys aur private reflection ki alag hifazat ke saath.'
        );
      case 'INSTITUTION_MOSQUE':
        return t(
          plan.description,
          'پوری کمیونٹی کے لیے اسفار، مجموعی شرکت کے اینالیٹکس اور تصدیق شدہ علماء سے رابطہ کاری۔',
          'رحلات على مستوى المجتمع، وتحليلات إجمالية للمشاركة، وتنسيق مع علماء موثوقين.',
          'Poori community ke liye journeys, majmooi shirkat ke analytics aur verified scholar coordination.'
        );
      default:
        return plan.description;
    }
  };

  const formatPrice = (cents: number, currency: string) => {
    if (cents === 0) return t('Free', 'مفت', 'مجاني', 'Free');
    const amount = (cents / 100).toLocaleString();
    return currency === 'INR' ? `₹${amount}` : `${currency} ${amount}`;
  };

  return (
    <div style={{ backgroundColor: '#F8FAF9', minHeight: '100vh', paddingBottom: 90, fontFamily: 'system-ui, -apple-system, sans-serif' }}>
      <Head>
        <title>{t('AMAL OS — SaaS Plans, Billing & Workspaces', 'امل او ایس — پلانز، بلنگ اور ادارہ جاتی ورک اسپیس', 'أمل — الخطط والاشتراكات ومساحات العمل', 'AMAL OS — SaaS Plans & Workspaces')}</title>
      </Head>

      <Navigation />

      <main style={{ maxWidth: 1120, margin: '0 auto', padding: '24px 20px' }}>
        {/* HERO */}
        <section style={{ background: 'linear-gradient(135deg, #064E3B 0%, #043929 60%, #022C22 100%)', borderRadius: 20, padding: '32px 28px', color: '#FFFFFF', marginBottom: 28 }}>
          <div style={{ display: 'inline-block', backgroundColor: 'rgba(254, 240, 138, 0.15)', color: '#FEF08A', padding: '4px 12px', borderRadius: 20, fontSize: 12, fontWeight: 700, marginBottom: 10 }}>
            {t('AMAL PLATFORM · CORE FEATURES FREE', 'امل پلیٹ فارم · بنیادی خدمات مفت', 'منصة أمل · الأساسيات مجانية', 'AMAL Platform · Bunyadi Sahulatein Free')}
          </div>
          <h1 style={{ fontSize: 'clamp(24px, 4vw, 34px)', fontWeight: 900, margin: '0 0 10px' }}>
            {t('Plans, Billing & Multi-Tenant Workspaces', 'سبسکرپشن پلانز، بلنگ اور ادارہ جاتی ورک اسپیس', 'الباقات والفوترة ومساحات العمل المؤسسية', 'Plans, Billing & Workspaces')}
          </h1>
          <p style={{ color: '#D1FAE5', maxWidth: 740, margin: 0, lineHeight: 1.6, fontSize: 15 }}>
            {t(
              'Core Quran, Prayer Times, Qibla, Tasbih, and Evidence are free to use. Optional paid plans add Suluk Journeys, Cloud Sync, Family Circles, and Mosque/Madrasah workspaces.',
              'قرآن، نماز کے اوقات، قبلہ اور تسبیح مفت دستیاب ہیں۔ اختیاری ادا شدہ پلانز میں روحانی اسفار، کلاؤڈ سنک، فیملی سرکل اور مسجد/مدرسہ ورک اسپیس شامل ہیں۔',
              'القرآن والصلاة والقبلة والأدلة مجانية. الخطط المدفوعة الاختيارية تضيف مساحات عمل للعائلات والمساجد والمدارس.',
              'Quran, Namaz aur Tasbih free dastiyab hain. Optional paid plans mein cloud sync, family aur mosque workspaces shamil hain.'
            )}
          </p>
        </section>

        {/* AUTH STATUS BANNER */}
        {!isAuthenticated && (
          <div style={{ backgroundColor: '#FEF3C7', border: '1px solid #FDE68A', borderRadius: 12, padding: '14px 18px', marginBottom: 24, display: 'flex', justifyContent: 'space-between', alignItems: 'center', flexWrap: 'wrap', gap: 12 }}>
            <div style={{ color: '#92400E', fontSize: 14, fontWeight: 600 }}>
              🔐 {t('Sign in to activate a subscription, view invoices, or create isolated Mosque/Family workspaces.', 'سبسکرپشن فعال کرنے، رسیدیں دیکھنے یا ورک اسپیس بنانے کے لیے سائن ان کریں۔', 'سجل الدخول لتفعيل الاشتراك أو إنشاء مساحة عمل.', 'Subscribe karne ya workspace banane ke liye sign in karein.')}
            </div>
            <Link href="/auth" style={{ backgroundColor: '#064E3B', color: '#FEF08A', padding: '8px 16px', borderRadius: 8, textDecoration: 'none', fontWeight: 700, fontSize: 13 }}>
              {t('Sign In / Register ➔', 'سائن ان / رجسٹر ➔', 'تسجيل الدخول ➔', 'Sign In / Register ➔')}
            </Link>
          </div>
        )}

        {/* CURRENT SUBSCRIPTION STATUS */}
        {isAuthenticated && subscription && (
          <section style={{ backgroundColor: '#FFFFFF', borderRadius: 16, padding: 20, border: '1px solid #E5E7EB', marginBottom: 24, display: 'flex', justifyContent: 'space-between', alignItems: 'center', flexWrap: 'wrap', gap: 16 }}>
            <div>
              <div style={{ fontSize: 12, fontWeight: 700, color: '#059669', textTransform: 'uppercase' }}>
                {t('Active Subscription', 'موجودہ سبسکرپشن', 'الاشتراك الحالي', 'Active Subscription')}
              </div>
              <div style={{ fontSize: 20, fontWeight: 800, color: '#111827', marginTop: 2 }}>
                {plans.find((p) => p.id === subscription.planId)?.name || subscription.planId}
              </div>
              <div style={{ fontSize: 13, color: '#6B7280', marginTop: 4 }}>
                Status: <strong>{subscription.status}</strong> · Renews/Ends: {new Date(subscription.currentPeriodEndsAt).toLocaleDateString()}
                {subscription.cancelAtPeriodEnd && <span style={{ color: '#DC2626', marginLeft: 8 }}>(Cancels at period end)</span>}
              </div>
            </div>
            {subscription.planId !== 'plan_free' && !subscription.cancelAtPeriodEnd && (
              <button
                type="button"
                onClick={handleCancelSubscription}
                disabled={actionBusy === 'CANCEL'}
                style={{ padding: '8px 14px', borderRadius: 8, border: '1px solid #FCA5A5', backgroundColor: '#FEF2F2', color: '#B91C1C', fontWeight: 700, fontSize: 13, cursor: 'pointer' }}
              >
                {actionBusy === 'CANCEL' ? 'Updating...' : t('Cancel at Period End', 'مدت ختم ہونے پر منسوخ کریں', 'إلغاء في نهاية الفترة', 'Cancel Plan')}
              </button>
            )}
          </section>
        )}

        {/* PRICING PLANS GRID */}
        <h2 style={{ fontSize: 20, fontWeight: 800, color: '#111827', marginBottom: 14 }}>
          {t('SaaS Membership Tiers', 'سبسکرپشن پلانز', 'باقات الاشتراك', 'Membership Plans')}
        </h2>

        {loading && plans.length === 0 ? (
          <div style={{ padding: 32, textAlign: 'center', color: '#6B7280' }}>Loading live billing plans from API...</div>
        ) : (
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(240px, 1fr))', gap: 16, marginBottom: 32 }}>
            {plans.map((plan) => {
              const isCurrent = subscription?.planId === plan.id;
              return (
                <div
                  key={plan.id}
                  style={{
                    backgroundColor: '#FFFFFF',
                    borderRadius: 16,
                    padding: 22,
                    border: isCurrent ? '2px solid #064E3B' : '1px solid #E5E7EB',
                    display: 'flex',
                    flexDirection: 'column',
                    justifyContent: 'space-between',
                    boxShadow: '0 2px 8px rgba(0,0,0,0.04)',
                  }}
                >
                  <div>
                    <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: 8 }}>
                      <span style={{ fontSize: 11, fontWeight: 800, color: '#065F46', backgroundColor: '#ECFDF5', padding: '3px 8px', borderRadius: 6 }}>
                        {plan.tier}
                      </span>
                      {isCurrent && (
                        <span style={{ fontSize: 11, fontWeight: 800, color: '#FFFFFF', backgroundColor: '#064E3B', padding: '3px 8px', borderRadius: 6 }}>
                          CURRENT
                        </span>
                      )}
                    </div>
                    <h3 style={{ fontSize: 17, fontWeight: 800, color: '#111827', margin: '6px 0' }}>{plan.name}</h3>
                    <div style={{ fontSize: 26, fontWeight: 900, color: '#064E3B', margin: '8px 0' }}>
                      {formatPrice(plan.priceCents, plan.currency)}
                      {plan.priceCents > 0 && <span style={{ fontSize: 13, fontWeight: 600, color: '#6B7280' }}> / {plan.interval.toLowerCase()}</span>}
                    </div>
                    <p style={{ fontSize: 13, color: '#4B5563', lineHeight: 1.5, margin: '8px 0 16px' }}>{localizePlanDescription(plan)}</p>
                  </div>

                  <button
                    type="button"
                    disabled={!isAuthenticated || isCurrent || actionBusy === plan.planCode}
                    onClick={() => handleSubscribe(plan.planCode)}
                    title={
                      !isAuthenticated
                        ? t('Sign in first to activate a plan', 'پلان فعال کرنے کے لیے پہلے سائن ان کریں', 'سجل الدخول أولاً لتفعيل الباقة', 'Plan activate karne ke liye pehle sign in karein')
                        : undefined
                    }
                    style={{
                      width: '100%',
                      padding: '10px 14px',
                      borderRadius: 10,
                      border: 'none',
                      fontWeight: 700,
                      fontSize: 13.5,
                      cursor: !isAuthenticated ? 'not-allowed' : isCurrent ? 'default' : 'pointer',
                      backgroundColor: !isAuthenticated || isCurrent ? '#E5E7EB' : '#064E3B',
                      color: !isAuthenticated || isCurrent ? '#6B7280' : '#FEF08A',
                    }}
                  >
                    {!isAuthenticated
                      ? t('Sign in first', 'پہلے سائن ان کریں', 'سجل الدخول أولاً', 'Pehle sign in karein')
                      : isCurrent
                      ? t('Active Plan', 'فعال پلان', 'الباقة الحالية', 'Active Plan')
                      : actionBusy === plan.planCode
                      ? t('Activating...', 'فعال ہو رہا ہے...', 'جاري التفعيل...', 'Activating...')
                      : t('Activate Plan', 'یہ پلان منتخب کریں', 'تفعيل الباقة', 'Activate Plan')}
                  </button>
                  {!isAuthenticated && (
                    <p style={{ fontSize: 12, color: '#92400E', margin: '8px 0 0', textAlign: 'center' }}>
                      {t(
                        'Sign in to activate this plan.',
                        'یہ پلان فعال کرنے کے لیے سائن ان کریں۔',
                        'سجل الدخول لتفعيل هذه الباقة.',
                        'Is plan ko activate karne ke liye pehle sign in karein.'
                      )}
                    </p>
                  )}
                </div>
              );
            })}
          </div>
        )}

        {/* MULTI-TENANT WORKSPACES & INVOICES */}
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(320px, 1fr))', gap: 20 }}>
          {/* WORKSPACES */}
          <section style={{ backgroundColor: '#FFFFFF', borderRadius: 16, padding: 22, border: '1px solid #E5E7EB' }}>
            <h3 style={{ fontSize: 17, fontWeight: 800, color: '#111827', margin: '0 0 8px' }}>
              🏛️ {t('Multi-Tenant Workspaces (Tenants)', 'ملٹی ٹیننٹ ورک اسپیس (مسجد / خاندان / مدرسہ)', 'مساحات العمل المعزولة', 'Multi-Tenant Workspaces')}
            </h3>
            <p style={{ fontSize: 13, color: '#6B7280', margin: '0 0 14px' }}>
              {t('Create isolated organization tenants for your Family, Mosque, or Islamic School.', 'اپنے خاندان، مسجد یا مدرسے کے لیے الگ اور محفوظ ورک اسپیس بنائیں۔', 'أنشئ مساحة عمل مستقلة لعائلتك أو مسجدك أو مدرستك.', 'Family, Mosque ya School ke liye workspace banayein.')}
            </p>

            <form onSubmit={handleCreateWorkspace} style={{ display: 'flex', gap: 8, marginBottom: 16, flexWrap: 'wrap' }}>
              <input
                type="text"
                value={wsName}
                onChange={(e) => setWsName(e.target.value)}
                placeholder={t('e.g. Masjid Al-Noor Circle', 'مثلاً: مسجد النور کمیونٹی', 'مثال: مسجد النور', 'Maslan: Masjid Al-Noor')}
                style={{ flex: 1, minWidth: 160, padding: '8px 12px', borderRadius: 8, border: '1px solid #D1D5DB', fontSize: 13 }}
              />
              <select
                value={wsType}
                onChange={(e) => setWsType(e.target.value as any)}
                style={{ padding: '8px 10px', borderRadius: 8, border: '1px solid #D1D5DB', fontSize: 13 }}
              >
                <option value="MOSQUE">MOSQUE</option>
                <option value="FAMILY">FAMILY</option>
                <option value="SCHOOL">SCHOOL</option>
                <option value="ORGANIZATION">ORGANIZATION</option>
              </select>
              <button
                type="submit"
                disabled={actionBusy === 'CREATE_WS'}
                style={{ padding: '8px 14px', borderRadius: 8, border: 'none', backgroundColor: '#064E3B', color: '#FFFFFF', fontWeight: 700, fontSize: 13, cursor: 'pointer' }}
              >
                {actionBusy === 'CREATE_WS' ? '...' : t('Create', 'بنائیں', 'إنشاء', 'Create')}
              </button>
            </form>

            {workspaces.length === 0 ? (
              <div style={{ fontSize: 13, color: '#9CA3AF', padding: '12px 0' }}>
                {isAuthenticated ? t('No custom workspaces yet.', 'ابھی کوئی ورک اسپیس نہیں بنایا گیا۔', 'لا توجد مساحات عمل بعد.', 'Abhi koi workspace nahi hai.') : t('Sign in to view your workspaces.', 'ورک اسپیس دیکھنے کے لیے لاگ ان کریں۔', 'سجل الدخول لعرض مساحات العمل.', 'Sign in karein.')}
              </div>
            ) : (
              <div style={{ display: 'flex', flexDirection: 'column', gap: 8 }}>
                {workspaces.map((ws) => (
                  <div key={ws.tenantId} style={{ padding: '10px 12px', borderRadius: 10, backgroundColor: '#F9FAFB', border: '1px solid #E5E7EB', display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                    <div>
                      <div style={{ fontWeight: 700, fontSize: 14, color: '#111827' }}>{ws.name}</div>
                      <div style={{ fontSize: 11.5, color: '#6B7280' }}>{ws.type} · ID: {ws.tenantId}</div>
                    </div>
                    <span style={{ fontSize: 11, fontWeight: 700, color: '#065F46', backgroundColor: '#ECFDF5', padding: '3px 8px', borderRadius: 6 }}>
                      {ws.memberCount} {t('member(s)', 'ممبر', 'عضو', 'member(s)')}
                    </span>
                  </div>
                ))}
              </div>
            )}
          </section>

          {/* INVOICES */}
          <section style={{ backgroundColor: '#FFFFFF', borderRadius: 16, padding: 22, border: '1px solid #E5E7EB' }}>
            <h3 style={{ fontSize: 17, fontWeight: 800, color: '#111827', margin: '0 0 8px' }}>
              🧾 {t('Billing Invoices & Ledger', 'بلنگ کی رسیدیں', 'الفواتير والسجل المالي', 'Billing Invoices')}
            </h3>
            <p style={{ fontSize: 13, color: '#6B7280', margin: '0 0 14px' }}>
              {t('Every subscription activation records an immutable double-entry ledger entry and invoice.', 'ہر ادائیگی کا مکمل ریکارڈ اور رسید محفوظ کی جاتی ہے۔', 'يتم تسجيل كل عملية اشتراك في السجل المالي.', 'Har payment ki raseed yahan mahfooz hoti hai.')}
            </p>

            {invoices.length === 0 ? (
              <div style={{ fontSize: 13, color: '#9CA3AF', padding: '12px 0' }}>
                {isAuthenticated ? t('No paid invoices yet.', 'ابھی کوئی رسید موجود نہیں۔', 'لا توجد فواتير بعد.', 'Abhi koi invoice nahi hai.') : t('Sign in to view your invoices.', 'رسیدیں دیکھنے کے لیے لاگ ان کریں۔', 'سجل الدخول لعرض الفواتير.', 'Sign in karein.')}
              </div>
            ) : (
              <div style={{ display: 'flex', flexDirection: 'column', gap: 8 }}>
                {invoices.map((inv) => (
                  <div key={inv.id} style={{ padding: '10px 12px', borderRadius: 10, backgroundColor: '#F9FAFB', border: '1px solid #E5E7EB', display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                    <div>
                      <div style={{ fontWeight: 700, fontSize: 13.5, color: '#111827' }}>
                        {formatPrice(inv.amountCents, inv.currency)} <span style={{ fontSize: 11, color: '#6B7280' }}>(+GST {formatPrice(inv.taxAmountCents, inv.currency)})</span>
                      </div>
                      <div style={{ fontSize: 11.5, color: '#6B7280' }}>{inv.id} · {new Date(inv.billingDate).toLocaleDateString()}</div>
                    </div>
                    <span style={{ fontSize: 11, fontWeight: 800, color: '#065F46', backgroundColor: '#D1FAE5', padding: '3px 8px', borderRadius: 6 }}>
                      {inv.status}
                    </span>
                  </div>
                ))}
              </div>
            )}
          </section>
        </div>
      </main>
    </div>
  );
}
