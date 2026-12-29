import React, { useState } from 'react';
import Head from 'next/head';
import Link from 'next/link';
import { Navigation } from '../components/Navigation';
import { AmalApiClient } from '../lib/api';
import { AmalTheme } from '@amal/ui';
import { useLanguage } from '../context/LanguageContext';
import { biometricVaultGuardEngine, VaultSecurityMode } from '@amal/amal-engine';
import { showAmalToast } from '../components/Toast';

export default function PrivacyPage() {
  const { t } = useLanguage();
  const [activeTab, setActiveTab] = useState<'POLICY' | 'VAULT' | 'ACTIONS'>('POLICY');
  const [exportData, setExportData] = useState<any | null>(null);
  const [loadingExport, setLoadingExport] = useState(false);
  const [deleted, setDeleted] = useState(false);
  const [loadingDelete, setLoadingDelete] = useState(false);

  // Biometric Vault Guard State
  const [securityMode, setSecurityMode] = useState<VaultSecurityMode>('FOUR_DIGIT_PIN');
  const [pin, setPin] = useState('');
  const [vaultSaveMsg, setVaultSaveMsg] = useState<string | null>(null);

  const handleSaveVaultSecurity = async () => {
    if (securityMode === 'FOUR_DIGIT_PIN' && !/^\d{4}$/.test(pin)) {
      showAmalToast(t('Please choose a 4-digit PIN first', 'براہ کرم پہلے ۴ ہندسی پن منتخب کریں', 'يرجى اختيار رمز PIN من ٤ أرقام أولاً', 'Barah-e-karam pehle 4-digit PIN choose karein'), 'warning');
      return;
    }
    await biometricVaultGuardEngine.setSecurityMode('usr_default', securityMode, pin);
    setVaultSaveMsg('Vault lock preferences saved successfully!');
    showAmalToast(t('App lock settings saved', 'والٹ لاک کی ترتیبات محفوظ ہو گئیں', 'تم تحديث إعدادات قفل الخزنة', 'Vault settings update ho gayi'), 'success');
    setTimeout(() => setVaultSaveMsg(null), 3000);
  };

  const handleExport = async () => {
    setLoadingExport(true);
    const res = await AmalApiClient.exportData();
    setLoadingExport(false);
    if (res.success && res.data) {
      setExportData(res.data);
      showAmalToast(t('Data Snapshot exported (.json)', 'ڈیٹا بیک اپ برآمد ہو گیا (.json)', 'تم تصدير نسخة البيانات (.json)', 'Data Snapshot export ho gaya (.json)'), 'success');
      if (typeof window !== 'undefined') {
        const blob = new Blob([JSON.stringify(res.data, null, 2)], { type: 'application/json' });
        const url = URL.createObjectURL(blob);
        const a = document.createElement('a');
        a.href = url;
        a.download = `amal_os_data_export_${new Date().toISOString().split('T')[0]}.json`;
        a.click();
        URL.revokeObjectURL(url);
      }
    }
  };

  const handleDelete = async () => {
    if (!confirm(t(
      'Are you sure? This deletes AMAL OS data stored in this browser (profile, goals, journeys and reflections) and, if signed in with a connected backend, requests account deletion. This cannot be undone.',
      'کیا آپ کو مکمل یقین ہے؟ یہ عمل آپ کے پروفائل، اہداف، اور تمام ذاتی ریکارڈز کو مستقل طور پر صاف کر دے گا۔',
      'هل أنت متأكد تماماً؟ سيؤدي هذا الإجراء إلى مسح كافة سجلاتك وبياناتك نهائياً.',
      'Kya aap ko mukammal yaqeen hai? Yeh amal aapke profile aur records ko permanently delete kar dega.'
    ))) {
      return;
    }
    setLoadingDelete(true);
    const res = await AmalApiClient.deleteAccount();
    setLoadingDelete(false);
    if (res.success) {
      setDeleted(true);
      showAmalToast(t('AMAL OS data deleted from this browser', 'اس براؤزر سے عمل او ایس کا ڈیٹا حذف ہو گیا', 'تم حذف بيانات نظام عمل من هذا المتصفح', 'Is browser se AMAL OS data delete ho gaya'), 'info');
    }
  };

  return (
    <div style={{ backgroundColor: '#F8F9FA', minHeight: '100vh', fontFamily: 'system-ui, -apple-system, sans-serif' }}>
      <Head>
        <title>Privacy Policy | AMAL OS</title>
        <meta name="description" content="AMAL OS Privacy Policy: what stays on your device, what contacts a server (live Zakat rates, Surah downloads, account and billing), and how to export or delete your data." />
      </Head>

      <Navigation />

      <main style={{ maxWidth: 960, margin: '0 auto', padding: '0 24px 80px' }}>
        {/* Header */}
        <header style={{ marginBottom: 28 }}>
          <div style={{ display: 'flex', alignItems: 'center', gap: 8, marginBottom: 8 }}>
            <span style={{ fontSize: 11, fontWeight: 800, color: '#1B4332', letterSpacing: 1, textTransform: 'uppercase' }}>
              {t(
                'PRIVACY & THE SACRED TRUST (AMANAH)',
                'رازداری اور امانت',
                'الخصوصية والأمانة',
                'PRIVACY & AMANAH'
              )}
            </span>
            <span style={{ fontSize: 11, backgroundColor: '#D1FAE5', color: '#065F46', padding: '2px 8px', borderRadius: 12, fontWeight: 700 }}>
              {t('Last updated: 29 December 2026', 'آخری تازہ کاری: 29 دسمبر 2026', 'آخر تحديث: 29 ديسمبر 2026', 'Last updated: 29 December 2026')}
            </span>
          </div>
          <h1 style={{ fontSize: 32, fontWeight: 800, margin: '0 0 10px', color: '#1B4332' }}>
            {t('Privacy Policy', 'رازداری کی پالیسی', 'سياسة الخصوصية', 'Privacy Policy')}
          </h1>
          <p style={{ color: '#4B5563', fontSize: 15, margin: 0, lineHeight: 1.6 }}>
            {t(
              'In Islam, privacy is a trust (Amanah): "Indeed, Allah commands you to render trusts to whom they are due" (Surah An-Nisa 4:58). AMAL OS is provided by Qsura India Pvt Ltd. This page explains plainly what stays on your device, what contacts a server, and how you can export or delete your data. AMAL OS carries no advertising and does not sell personal data.',
              'اسلام میں رازداری ایک امانت ہے (سورۃ النساء ۴:۵۸)۔ عمل او ایس قصورہ انڈیا پرائیویٹ لمیٹڈ فراہم کرتا ہے۔ اس صفحے پر واضح لکھا ہے کہ کیا آپ کے آلے پر رہتا ہے، کیا سرور سے رابطہ کرتا ہے، اور آپ اپنا ڈیٹا کیسے برآمد یا حذف کر سکتے ہیں۔ اشتہارات نہیں ہیں اور ذاتی ڈیٹا فروخت نہیں ہوتا۔',
              'في الإسلام، الخصوصية أمانة (سورة النساء: ٥٨). نظام عمل مقدم من شركة قصورة إنديا. توضح هذه الصفحة ما يبقى على جهازك، وما يتصل بخادم، وكيف تصدّر بياناتك أو تحذفها. لا إعلانات ولا بيع للبيانات الشخصية.',
              'Islam mein privacy ek amanat hai (Surah An-Nisa 4:58). AMAL OS Qsura India Pvt Ltd faraham karta hai. Is page par wazeh likha hai ke kya aapke device par rehta hai, kya server se rabta karta hai, aur aap apna data kaise export ya delete kar sakte hain. Ads nahi hain aur zaati data becha nahi jata.'
            )}
          </p>
        </header>

        {/* Tab Switcher */}
        <div style={{
          display: 'flex',
          gap: 12,
          marginBottom: 28,
          borderBottom: '2px solid #E5E7EB',
          paddingBottom: 10,
        }}>
          <button
            onClick={() => setActiveTab('POLICY')}
            style={{
              padding: '10px 20px',
              borderRadius: 8,
              fontWeight: 700,
              fontSize: 14,
              cursor: 'pointer',
              border: 'none',
              backgroundColor: activeTab === 'POLICY' ? '#1B4332' : '#E5E7EB',
              color: activeTab === 'POLICY' ? '#FFFFFF' : '#374151',
              transition: 'all 0.2s',
            }}
          >
            {t('Privacy Policy', 'رازداری کی پالیسی', 'سياسة الخصوصية', 'Privacy Policy')}
          </button>
          <button
            onClick={() => setActiveTab('VAULT')}
            style={{
              padding: '10px 20px',
              borderRadius: 8,
              fontWeight: 700,
              fontSize: 14,
              cursor: 'pointer',
              border: 'none',
              backgroundColor: activeTab === 'VAULT' ? '#1B4332' : '#E5E7EB',
              color: activeTab === 'VAULT' ? '#FFFFFF' : '#374151',
              transition: 'all 0.2s',
            }}
          >
            {t('App Lock (PIN)', 'ایپ لاک (پن)', 'قفل التطبيق (PIN)', 'App Lock (PIN)')}
          </button>
          <button
            onClick={() => setActiveTab('ACTIONS')}
            style={{
              padding: '10px 20px',
              borderRadius: 8,
              fontWeight: 700,
              fontSize: 14,
              cursor: 'pointer',
              border: 'none',
              backgroundColor: activeTab === 'ACTIONS' ? '#1B4332' : '#E5E7EB',
              color: activeTab === 'ACTIONS' ? '#FFFFFF' : '#374151',
              transition: 'all 0.2s',
            }}
          >
            {t('Export & Delete My Data', 'میرا ڈیٹا برآمد و حذف کریں', 'تصدير بياناتي وحذفها', 'Export & Delete My Data')}
          </button>
        </div>

        {/* TAB 1: PRIVACY POLICY */}
        {activeTab === 'POLICY' && (
          <div style={{ backgroundColor: '#FFFFFF', borderRadius: 16, border: '1px solid #E5E7EB', padding: 32, display: 'flex', flexDirection: 'column', gap: 28, fontSize: 14, color: '#374151', lineHeight: 1.75 }}>
            <section>
              <h2 style={{ fontSize: 18, fontWeight: 800, color: '#1B4332', margin: '0 0 8px' }}>
                1. What stays on your device
              </h2>
              <p style={{ margin: 0 }}>
                Most personal data in AMAL OS web is stored only in your browser on this
                device (localStorage) and is not sent to us: your reflections and
                muhasabah notes, goals, journeys, bookmarks, prayer settings (madhhab,
                calculation method, offsets, saved location if you set one), language and
                reader preferences, your last-read position in the Library, Zakat
                calculator rates you edited, and your app-lock PIN (stored only as a
                salted hash, never as the PIN itself). Prayer times, Hijri dates and
                Qibla direction are calculated on the device. If you sign in, an
                authentication token is also kept in localStorage and in a
                SameSite=Strict cookie so you stay signed in.
              </p>
              <p style={{ margin: '8px 0 0' }}>
                Local data stays on the device until you delete it (see section 5),
                clear your browser storage, or uninstall the app. Anyone who can use
                your unlocked browser profile can read localStorage, so use the app
                lock and your device lock on shared devices.
              </p>
            </section>

            <section>
              <h2 style={{ fontSize: 18, fontWeight: 800, color: '#1B4332', margin: '0 0 8px' }}>
                2. What contacts a server or a third party
              </h2>
              <p style={{ margin: '0 0 8px' }}>
                It would not be honest to say that everything happens on your device.
                These features use the internet:
              </p>
              <ul style={{ margin: 0, paddingLeft: 20, display: 'flex', flexDirection: 'column', gap: 8 }}>
                <li>
                  <strong>Live gold &amp; silver rates (Zakat calculator).</strong> Your
                  browser asks the AMAL OS server (<code>/api/nisab-rates</code>), which
                  fetches spot prices from Gold-API (api.gold-api.com) and currency
                  rates from ExchangeRate-API (open.er-api.com). No personal data or
                  asset figures are sent; the amounts you type stay in the browser.
                  If the live feed is unreachable, clearly labelled indicative fallback
                  rates built into AMAL OS are used instead.
                </li>
                <li>
                  <strong>Downloading a Surah.</strong> Surahs that are not already
                  bundled are fetched from the AlQuran Cloud API (api.alquran.cloud).
                  Only the Surah number and edition are requested.
                </li>
                <li>
                  <strong>Ask AMAL (evidence search).</strong> If an AMAL OS backend is
                  configured and reachable, your question text is sent to that backend
                  (<code>/api/v1/evidence/search</code>) to find matching references.
                  If no backend is reachable, the search runs locally in your browser
                  against the bundled texts. Either way, please do not type passwords
                  or highly sensitive personal details into a search box.
                </li>
                <li>
                  <strong>Account, sync, billing and workspaces (only if you sign in).</strong>{' '}
                  Registration and sign-in send your name, email and password to the
                  AMAL OS backend; sync, subscription, invoice and workspace features
                  send the related records to the same backend. Paid checkout, when
                  enabled, redirects you to the payment provider shown at checkout
                  (the current code supports Stripe); card details are entered with
                  that provider, not stored in AMAL OS web.
                </li>
                <li>
                  <strong>Sharing.</strong> If you tap a share button, the text is
                  handed to your device share sheet or to WhatsApp, as you choose.
                </li>
                <li>
                  <strong>Website hosting.</strong> Like any website, the server that
                  hosts AMAL OS and the services above will see your IP address and
                  browser details when your browser connects, and may keep standard
                  technical logs. We do not use advertising trackers and we do not
                  sell personal data.
                </li>
              </ul>
            </section>

            <section>
              <h2 style={{ fontSize: 18, fontWeight: 800, color: '#1B4332', margin: '0 0 8px' }}>
                3. What we do not do
              </h2>
              <p style={{ margin: 0 }}>
                AMAL OS carries no advertising, does not sell personal data to data
                brokers, and does not build advertising profiles. There are no points
                or public leaderboards; a simple private day counter (streak) only
                reminds you of consistency. Your reflections are not shown to family
                members through family features.
              </p>
            </section>

            <section>
              <h2 style={{ fontSize: 18, fontWeight: 800, color: '#1B4332', margin: '0 0 8px' }}>
                4. How long data is kept
              </h2>
              <p style={{ margin: 0 }}>
                Data stored on your device is kept until you delete it or clear
                browser storage — there is no automatic expiry. If you create an
                account, account and billing records are kept while the account is
                active and as needed for invoices and legal obligations. Exported
                files and anything you share outside AMAL OS are under your control
                and cannot be deleted by us.
              </p>
            </section>

            <section>
              <h2 style={{ fontSize: 18, fontWeight: 800, color: '#1B4332', margin: '0 0 8px' }}>
                5. Your controls: export and delete
              </h2>
              <ul style={{ margin: 0, paddingLeft: 20, display: 'flex', flexDirection: 'column', gap: 8 }}>
                <li>
                  <strong>Export.</strong> Use the “Export &amp; Delete My Data” tab on
                  this page, or Settings, to download a JSON file of your stored data
                  (goals, journeys, reflections, bookmarks and settings).
                </li>
                <li>
                  <strong>Delete on this device.</strong> The delete button on the
                  “Export &amp; Delete My Data” tab clears AMAL OS data stored in this
                  browser. Settings also has a reset that clears local preferences and
                  cache. This cannot be undone, so export first if you want a copy.
                </li>
                <li>
                  <strong>Account data.</strong> If you are signed in and a backend is
                  connected, the same delete action also sends an account-deletion
                  request to the backend. If you cannot sign in, contact us through
                  the Contact page and we will help verify and delete the account.
                </li>
              </ul>
            </section>

            <section>
              <h2 style={{ fontSize: 18, fontWeight: 800, color: '#1B4332', margin: '0 0 8px' }}>
                6. Who is responsible, and changes to this policy
              </h2>
              <p style={{ margin: 0 }}>
                AMAL OS is provided by Qsura India Pvt Ltd, founded by Dr. Irfan
                Ashraf. Questions about privacy can be sent through the{' '}
                <Link href="/contact" style={{ color: '#1B4332', fontWeight: 700 }}>
                  Contact page
                </Link>
                . If this policy changes in a way that affects what data leaves your
                device, the “Last updated” date at the top will change and the new
                text will be shown here before the change takes effect.
              </p>
            </section>
          </div>
        )}

        {/* TAB 2: BIOMETRIC VAULT GUARD */}
        {activeTab === 'VAULT' && (
          <div style={{
            backgroundColor: '#FFFFFF',
            borderRadius: 16,
            padding: 32,
            border: '1px solid #E5E7EB',
          }}>
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: 14 }}>
              <div>
                <span style={{ fontSize: 11, fontWeight: 800, color: '#047857', letterSpacing: 1, textTransform: 'uppercase' }}>
                  {t('APP LOCK', 'ایپ لاک', 'قفل التطبيق', 'APP LOCK')}
                </span>
                <h2 style={{ fontSize: 22, fontWeight: 800, color: '#1B4332', margin: '4px 0 0' }}>
                  {t('App Lock for Private Notes (PIN)', 'نجی نوٹس کے لیے ایپ لاک (پن)', 'قفل التطبيق للملاحظات الخاصة (PIN)', 'App Lock for Private Notes (PIN)')}
                </h2>
              </div>
              <span style={{ fontSize: 11, backgroundColor: '#ECFDF5', color: '#065F46', padding: '4px 10px', borderRadius: 12, fontWeight: 700 }}>
                {t('PIN lock', 'پن لاک', 'قفل PIN', 'PIN lock')}
              </span>
            </div>

            <p style={{ fontSize: 14, color: '#4B5563', margin: '0 0 20px', lineHeight: 1.6 }}>
              {t(
                'On a shared device, a 4-digit PIN can lock your private notes. The PIN is stored only as a salted hash on this device. Face/fingerprint unlock is not implemented in the web app yet, so please choose the PIN option; the lock is a privacy screen, not encryption of the stored data.',
                'مشترکہ آلے پر ۴ ہندسی پن آپ کے نجی نوٹس کو لاک کر سکتا ہے۔ پن صرف نمکین ہیش کی صورت میں اسی آلے پر محفوظ ہوتا ہے۔ ویب ایپ میں چہرہ/فنگر پرنٹ لاک ابھی فعال نہیں، اس لیے پن کا انتخاب کریں؛ یہ لاک رازداری کی اسکرین ہے، ڈیٹا کی انکرپشن نہیں۔',
                'على جهاز مشترك، يمكن لرمز PIN من ٤ أرقام قفل ملاحظاتك الخاصة. يُحفظ الرمز كتجزئة مملحة على هذا الجهاز فقط. فتح الوجه/البصمة غير مفعّل في تطبيق الويب بعد، فاختر PIN؛ القفل شاشة خصوصية وليس تشفيراً للبيانات.',
                'Shared device par 4-digit PIN aapke private notes lock kar sakta hai. PIN sirf salted hash ki surat mein isi device par rehta hai. Web app mein face/fingerprint unlock abhi active nahi, is liye PIN choose karein; yeh lock privacy screen hai, data encryption nahi.'
              )}
            </p>

            {vaultSaveMsg && (
              <div style={{ padding: '12px 16px', backgroundColor: '#ECFDF5', color: '#065F46', borderRadius: 8, fontSize: 13, fontWeight: 700, marginBottom: 18 }}>
                ✓ {vaultSaveMsg}
              </div>
            )}

            <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(220px, 1fr))', gap: 16, marginBottom: 24 }}>
              <div style={{ padding: 16, backgroundColor: '#F9FAFB', borderRadius: 12, border: '1px solid #E5E7EB' }}>
                <div style={{ fontSize: 13, fontWeight: 700, color: '#111827', marginBottom: 8 }}>
                  {t('Lock Mode', 'لاک موڈ', 'وضع القفل', 'Lock Mode')}
                </div>
                <select
                  value={securityMode}
                  onChange={(e) => setSecurityMode(e.target.value as VaultSecurityMode)}
                  style={{ width: '100%', padding: '8px 10px', borderRadius: 6, border: '1px solid #D1D5DB', fontSize: 13 }}
                >
                  <option value="BIOMETRIC_FACE_ID" disabled>{t('Face unlock (not available on web yet)', 'چہرہ لاک (ویب پر ابھی دستیاب نہیں)', 'فتح الوجه (غير متاح على الويب بعد)', 'Face unlock (web par abhi available nahi)')}</option>
                  <option value="BIOMETRIC_FINGERPRINT" disabled>{t('Fingerprint (not available on web yet)', 'فنگر پرنٹ (ویب پر ابھی دستیاب نہیں)', 'البصمة (غير متاحة على الويب بعد)', 'Fingerprint (web par abhi available nahi)')}</option>
                  <option value="FOUR_DIGIT_PIN">{t('4-Digit PIN Code', '۴ ہندسی پن کوڈ', 'رمز PIN من ٤ أرقام', '4-Digit PIN Code')}</option>
                  <option value="DISABLED">{t('Unlocked (No Lock)', 'غیر مقفل (بغیر لاک)', 'غير مقفل', 'Unlocked (No Lock)')}</option>
                </select>
              </div>

              {securityMode === 'FOUR_DIGIT_PIN' && (
                <div style={{ padding: 16, backgroundColor: '#F9FAFB', borderRadius: 12, border: '1px solid #E5E7EB' }}>
                  <div style={{ fontSize: 13, fontWeight: 700, color: '#111827', marginBottom: 8 }}>
                    {t('Set 4-Digit PIN', '۴ ہندسی پن مقرر کریں', 'تعيين رمز PIN من ٤ أرقام', '4-Digit PIN Muqarrar Karein')}
                  </div>
                  <input
                    type="password"
                    maxLength={4}
                    value={pin}
                    onChange={(e) => setPin(e.target.value)}
                    placeholder={t('Choose a 4-digit PIN', '۴ ہندسی پن منتخب کریں', 'اختر رمز PIN من ٤ أرقام', '4-digit PIN choose karein')}
                    style={{ width: '100%', padding: '8px 10px', borderRadius: 6, border: '1px solid #D1D5DB', fontSize: 15, letterSpacing: 4 }}
                  />
                </div>
              )}

              <div style={{ padding: 16, backgroundColor: '#F9FAFB', borderRadius: 12, border: '1px solid #E5E7EB' }}>
                <div style={{ fontSize: 13, fontWeight: 700, color: '#111827' }}>
                  {t('Auto-Lock Policy', 'خودکار لاک کی پالیسی', 'سياسة القفل التلقائي', 'Auto-Lock Policy')}
                </div>
                <div style={{ fontSize: 12, color: '#4B5563', marginTop: 6, lineHeight: 1.5 }}>
                  {t('Immediate upon minimizing app or switching tabs', 'ایپ منیمائز کرنے یا ٹیب بدلنے پر فوری', 'فوراً عند تصغير التطبيق أو تبديل علامات التبويب', 'App minimize karne ya tab badalne par fori')}
                </div>
              </div>

              <div style={{ padding: 16, backgroundColor: '#F9FAFB', borderRadius: 12, border: '1px solid #E5E7EB' }}>
                <div style={{ fontSize: 13, fontWeight: 700, color: '#111827' }}>
                  {t('Shielded Sections', 'محفوظ شعبہ جات', 'الأقسام المحمية', 'Mahfooz Sections')}
                </div>
                <div style={{ fontSize: 12, color: '#4B5563', marginTop: 6, lineHeight: 1.5 }}>
                  {t('Tawbah, Reflections, Scholar Dossiers, Family Notes', 'توبہ، محاسبہ و فکر، علمی کیسز، خاندانی نوٹس', 'التوبة والتأملات وملفات العلماء وملاحظات العائلة', 'Tawbah, Fikr, Scholar Dossiers, Family Notes')}
                </div>
              </div>
            </div>

            <button
              onClick={handleSaveVaultSecurity}
              style={{
                padding: '10px 22px',
                borderRadius: 8,
                backgroundColor: '#1B4332',
                color: '#FFFFFF',
                border: 'none',
                fontWeight: 700,
                fontSize: 14,
                cursor: 'pointer',
              }}
            >
              {t('Save Vault Preferences', 'والٹ ترجیحات محفوظ کریں', 'حفظ تفضيلات الخزنة', 'Vault Preferences Mehfooz Karein')}
            </button>
          </div>
        )}

        {/* TAB 3: DATA ACTIONS & PURGE */}
        {activeTab === 'ACTIONS' && (
          <div style={{
            backgroundColor: '#FFFFFF',
            borderRadius: 16,
            padding: 32,
            border: '1px solid #E5E7EB',
          }}>
            <h2 style={{ fontSize: 20, fontWeight: 800, margin: '0 0 10px', color: '#111827' }}>
              {t('Data Portability & Irreversible Deletion', 'ڈیٹا کی منتقلی اور حتمی صفائی', 'نقل البيانات والحذف النهائي', 'Data Portability & Irreversible Deletion')}
            </h2>
            <p style={{ fontSize: 14, color: '#4B5563', margin: '0 0 24px', lineHeight: 1.6 }}>
              {t(
                'Download a JSON copy of the data stored for you, or delete AMAL OS data from this browser. If you are signed in and a backend is connected, deletion also sends an account-deletion request. Export first if you want to keep a copy — deletion cannot be undone.',
                'اپنے ڈیٹا کی JSON نقل ڈاؤن لوڈ کریں، یا اس براؤزر سے عمل او ایس کا ڈیٹا حذف کریں۔ اگر آپ سائن ان ہیں اور بیک اینڈ منسلک ہے تو اکاؤنٹ حذف کرنے کی درخواست بھی بھیجی جائے گی۔ نقل رکھنی ہو تو پہلے برآمد کریں — حذف واپس نہیں ہو سکتا۔',
                'نزّل نسخة JSON من بياناتك، أو احذف بيانات نظام عمل من هذا المتصفح. إذا كنت مسجلاً ومتصلاً بالخادم، يُرسل أيضاً طلب حذف الحساب. صدّر أولاً إن أردت نسخة — الحذف لا يمكن التراجع عنه.',
                'Apne data ki JSON copy download karein, ya is browser se AMAL OS data delete karein. Sign-in aur backend connected ho to account deletion request bhi jayegi. Copy rakhni ho to pehle export karein — deletion wapas nahi ho sakta.'
              )}
            </p>

            <div style={{ display: 'flex', gap: 16, marginBottom: 24, flexWrap: 'wrap' }}>
              <button
                disabled={loadingExport}
                onClick={handleExport}
                style={{
                  backgroundColor: '#1B4332',
                  color: '#FFF',
                  border: 'none',
                  borderRadius: 8,
                  padding: '12px 22px',
                  fontWeight: 700,
                  fontSize: 14,
                  cursor: 'pointer',
                }}
              >
                {loadingExport ? t('Generating Export...', 'ایکسپورٹ تیار ہو رہی ہے...', 'جاري التصدير...', 'Export ban raha hai...') : t('📥 Download Full Data Export (JSON)', '📥 مکمل ڈیٹا ایکسپورٹ ڈاؤن لوڈ کریں (JSON)', '📥 تحميل تصدير البيانات الكامل (JSON)', '📥 Download Full Data Export (JSON)')}
              </button>

              <button
                disabled={loadingDelete || deleted}
                onClick={handleDelete}
                style={{
                  backgroundColor: '#DC2626',
                  color: '#FFF',
                  border: 'none',
                  borderRadius: 8,
                  padding: '12px 22px',
                  fontWeight: 700,
                  fontSize: 14,
                  cursor: 'pointer',
                }}
              >
                {loadingDelete ? t('Purging...', 'ڈیٹا صاف ہو رہا ہے...', 'جاري الحذف...', 'Purge ho raha hai...') : t('🗑️ Delete My Account Permanently', '🗑️ میرا اکاؤنٹ مستقل طور پر حذف کریں', '🗑️ حذف حسابي نهائياً', '🗑️ Delete My Account Permanently')}
              </button>
            </div>

            {deleted && (
              <div style={{ padding: 16, backgroundColor: '#FEF2F2', color: '#991B1B', borderRadius: 12, fontSize: 14, marginBottom: 20, border: '1px solid #FCA5A5' }}>
                ✓ {t('Done. AMAL OS data stored in this browser has been deleted. If you were signed in with a connected backend, an account-deletion request was also sent.', 'مکمل۔ اس براؤزر میں محفوظ عمل او ایس کا ڈیٹا حذف ہو گیا ہے۔ اگر آپ سائن ان تھے اور بیک اینڈ منسلک تھا تو اکاؤنٹ حذف کرنے کی درخواست بھی بھیج دی گئی ہے۔', 'تم. حُذفت بيانات نظام عمل من هذا المتصفح. وإذا كنت مسجلاً ومتصلاً بالخادم، أُرسل أيضاً طلب حذف الحساب.', 'Mukammal. Is browser mein AMAL OS data delete ho gaya hai. Sign-in aur backend connected tha to account deletion request bhi bhej di gayi hai.')}
              </div>
            )}

            {exportData && (
              <div style={{
                backgroundColor: '#F8FAFC',
                padding: 20,
                borderRadius: 12,
                fontFamily: 'monospace',
                fontSize: 12,
                maxHeight: 280,
                overflowY: 'auto',
                border: '1px solid #E2E8F0',
              }}>
                <pre style={{ margin: 0 }}>{JSON.stringify(exportData, null, 2)}</pre>
              </div>
            )}
          </div>
        )}

        {/* Footer Navigation Links */}
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginTop: 36, flexWrap: 'wrap', gap: 16 }}>
          <div style={{ display: 'flex', gap: 16 }}>
            <Link href="/terms" style={{ color: '#1B4332', fontWeight: 700, fontSize: 14, textDecoration: 'none' }}>
              {t('← Terms of Service & Shar\'i Adab', 'شرائطِ استعمال و شرعی ادب نامہ ←', '← شروط الخدمة والآداب الشرعية', 'Terms of Service & Shar\'i Adab ←')}
            </Link>
            <Link href="/copyright" style={{ color: '#1B4332', fontWeight: 700, fontSize: 14, textDecoration: 'none' }}>
              {t('Copyright & Waqf Charter →', 'کاپی رائٹ اور وقف چارٹر ←', 'ميثاق حقوق النشر والوقف ←', 'Copyright & Waqf Charter →')}
            </Link>
          </div>
          <span style={{ fontSize: 12, color: '#6B7280' }}>
            {t('No advertising cookies. A sign-in cookie is used only if you sign in.', 'اشتہاری کوکیز نہیں ہیں۔ سائن ان کوکی صرف سائن ان کرنے پر استعمال ہوتی ہے۔', 'لا ملفات تعريف إعلانية. تُستخدم ملف تسجيل الدخول فقط عند تسجيل الدخول.', 'Advertising cookies nahi hain. Sign-in cookie sirf sign-in karne par istemal hoti hai.')}
          </span>
        </div>
      </main>
    </div>
  );
}
