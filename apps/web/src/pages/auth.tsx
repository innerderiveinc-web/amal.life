import React, { useState } from 'react';
import Head from 'next/head';
import Link from 'next/link';
import { Navigation } from '../components/Navigation';
import { useAuth } from '../context/AuthContext';
import { showAmalToast } from '../components/Toast';
import { useLanguage } from '../context/LanguageContext';

export default function AuthPage() {
  const { user, signIn, register, continueAsGuest, signOut, exportSovereignData } = useAuth();
  const { t, isUrdu, language } = useLanguage();
  const [mode, setMode] = useState<'SIGNIN' | 'REGISTER'>('SIGNIN');

  const [username, setUsername] = useState('');
  const [password, setPassword] = useState('');
  const [name, setName] = useState('');
  const [madhhab, setMadhhab] = useState<'Hanafi' | 'Shafi\'i' | 'Maliki' | 'Hanbali'>('Hanafi');
  const [city, setCity] = useState(''); // no prefilled city for a fresh user
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [showPassword, setShowPassword] = useState(false);

  const handleSignIn = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!username.trim() || !password.trim()) {
      showAmalToast(t('Please enter your username and password', 'برائے مہربانی اپنا صارف نام اور پاسورڈ درج کریں', 'يرجى إدخال اسم المستخدم وكلمة المرور', 'Baraye meharbani username aur password darj karein'), 'warning');
      return;
    }
    setIsSubmitting(true);
    await signIn(username, password);
    setIsSubmitting(false);
  };

  const handleRegister = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!username.trim() || !name.trim() || !password.trim()) {
      showAmalToast(t('Please enter username, full name, and password', 'برائے مہربانی نام، صارف نام اور پاسورڈ درج کریں', 'يرجى إدخال اسم المستخدم والاسم الكامل وكلمة المرور', 'Baraye meharbani naam, username aur password darj karein'), 'warning');
      return;
    }
    setIsSubmitting(true);
    await register({ username, name, password, madhhab, city });
    setIsSubmitting(false);
  };

  const isGuest = user?.isGuest ?? true;

  return (
    <div style={{ minHeight: '100vh', backgroundColor: '#F8F9FA' }}>
      <Head>
        <title>Account &amp; Sign In | AMAL OS</title>
        <meta name="description" content="Sign in to AMAL OS or continue as guest. Guest data stays in this browser; server sync happens only when server sign-in succeeds." />
      </Head>

      <Navigation />

      <main style={{ width: '100%', maxWidth: 540, margin: '40px auto', padding: '0 clamp(12px, 4vw, 20px)', boxSizing: 'border-box', minWidth: 0 }}>
        <div
          style={{
            backgroundColor: '#FFFFFF',
            borderRadius: 20,
            border: '1px solid #E5E7EB',
            boxShadow: '0 10px 25px -5px rgba(0, 0, 0, 0.05), 0 8px 10px -6px rgba(0, 0, 0, 0.01)',
            overflow: 'hidden',
          }}
        >
          {/* Header */}
          <div
            style={{
              background: 'linear-gradient(135deg, #064E3B 0%, #0F291E 100%)',
              padding: '28px clamp(16px, 6vw, 32px)',
              boxSizing: 'border-box',
              minWidth: 0,
              color: '#FFFFFF',
              textAlign: 'center',
            }}
          >
            <span style={{ fontSize: 36, display: 'block', marginBottom: 8 }}>◎</span>
            <h1 style={{ fontSize: 24, fontWeight: 900, margin: 0, letterSpacing: -0.3 }}>
              {t('AMAL OS Account', 'AMAL OS اکاؤنٹ', 'حساب نظام عمل', 'AMAL OS Account')}
            </h1>
            <p style={{ margin: '8px 0 0', fontSize: 13, color: '#A7F3D0' }}>
              {t(
                'Guest mode keeps your data in this browser. With an account, your profile is saved in this browser, and sync happens only if server sign-in succeeds.',
                'مہمان موڈ میں آپ کا ڈیٹا اسی براؤزر میں رہتا ہے۔ اکاؤنٹ کے ساتھ پروفائل اسی براؤزر میں محفوظ ہوتی ہے، اور سنک صرف اسی وقت ہوتا ہے جب سرور سائن ان کامیاب ہو۔',
                'في وضع الضيف تبقى بياناتك في هذا المتصفح. ومع الحساب يُحفظ ملفك في هذا المتصفح، ولا تحدث المزامنة إلا إذا نجح تسجيل الدخول إلى الخادم.',
                'Guest mode mein aap ka data isi browser mein rehta hai. Account ke saath profile isi browser mein save hoti hai, aur sync sirf usi waqt hota hai jab server sign-in kamyab ho.'
              )}
            </p>
          </div>

          <div style={{ padding: '28px clamp(16px, 6vw, 32px)', boxSizing: 'border-box', minWidth: 0 }}>
            {!isGuest && user ? (
              /* Already Signed In View */
              <div style={{ display: 'flex', flexDirection: 'column', gap: 20 }}>
                <div
                  style={{
                    backgroundColor: '#F0FDF4',
                    border: '1px solid #BBF7D0',
                    borderRadius: 14,
                    padding: 20,
                    textAlign: 'center',
                  }}
                >
                  <div
                    style={{
                      width: 56,
                      height: 56,
                      borderRadius: '50%',
                      backgroundColor: '#065F46',
                      color: '#FFF',
                      fontSize: 24,
                      fontWeight: 800,
                      margin: '0 auto 12px',
                      display: 'flex',
                      alignItems: 'center',
                      justifyContent: 'center',
                    }}
                  >
                    {user.name.charAt(0).toUpperCase()}
                  </div>
                  <h3 style={{ margin: 0, fontSize: 18, fontWeight: 800, color: '#064E3B' }}>{user.name}</h3>
                  <div style={{ fontSize: 13, color: '#047857', marginTop: 4, fontWeight: 600 }}>@{user.username || 'seeker'}</div>
                  <div style={{ display: 'flex', justifyContent: 'center', gap: 8, marginTop: 10 }}>
                    <span style={{ fontSize: 11, fontWeight: 700, backgroundColor: '#D1FAE5', color: '#065F46', padding: '2px 8px', borderRadius: 12 }}>
                      {user.madhhab} Fiqh
                    </span>
                    <span style={{ fontSize: 11, fontWeight: 700, backgroundColor: '#D1FAE5', color: '#065F46', padding: '2px 8px', borderRadius: 12 }}>
                      {user.city}
                    </span>
                  </div>
                </div>

                <div style={{ display: 'flex', flexDirection: 'column', gap: 10 }}>
                  <button
                    onClick={exportSovereignData}
                    style={{
                      padding: '12px',
                      borderRadius: 10,
                      border: '1px solid #D1D5DB',
                      backgroundColor: '#FFFFFF',
                      fontSize: 14,
                      fontWeight: 700,
                      cursor: 'pointer',
                    }}
                  >
                    {t('Export my data (.json)', 'میرا ڈیٹا ایکسپورٹ کریں (.json)', 'تصدير بياناتي (.json)', 'Mera data export karein (.json)')}
                  </button>

                  <button
                    onClick={signOut}
                    style={{
                      padding: '12px',
                      borderRadius: 10,
                      border: '1px solid #FCA5A5',
                      backgroundColor: '#FEF2F2',
                      color: '#B91C1C',
                      fontSize: 14,
                      fontWeight: 700,
                      cursor: 'pointer',
                    }}
                  >
                    {t('Sign Out', 'سائن آؤٹ کریں', 'تسجيل الخروج', 'Sign Out Karein')}
                  </button>

                  <Link
                    href="/"
                    style={{
                      textAlign: 'center',
                      padding: '12px',
                      borderRadius: 10,
                      backgroundColor: '#065F46',
                      color: '#FFFFFF',
                      textDecoration: 'none',
                      fontSize: 14,
                      fontWeight: 800,
                    }}
                  >
                    {t('Back to Home', 'ہوم پیج پر واپس جائیں', 'العودة إلى الصفحة الرئيسية', 'Home Page Par Wapis Jayein')}
                  </Link>
                </div>
              </div>
            ) : (
              /* Auth Form (Sign In / Register) */
              <div>
                <div style={{ display: 'flex', gap: 10, marginBottom: 24, borderBottom: '1px solid #E5E7EB', paddingBottom: 8 }}>
                  <button
                    onClick={() => setMode('SIGNIN')}
                    style={{
                      flex: 1,
                      padding: '10px',
                      border: 'none',
                      borderRadius: 8,
                      fontSize: 14,
                      fontWeight: 800,
                      backgroundColor: mode === 'SIGNIN' ? '#ECFDF5' : 'transparent',
                      color: mode === 'SIGNIN' ? '#065F46' : '#6B7280',
                      cursor: 'pointer',
                    }}
                  >
                    {t('Sign In', 'لاگ ان', 'تسجيل الدخول', 'Login (Sign In)')}
                  </button>
                  <button
                    onClick={() => setMode('REGISTER')}
                    style={{
                      flex: 1,
                      padding: '10px',
                      border: 'none',
                      borderRadius: 8,
                      fontSize: 14,
                      fontWeight: 800,
                      backgroundColor: mode === 'REGISTER' ? '#ECFDF5' : 'transparent',
                      color: mode === 'REGISTER' ? '#065F46' : '#6B7280',
                      cursor: 'pointer',
                    }}
                  >
                    {t('Register', 'نیا اکاؤنٹ', 'حساب جديد', 'Naya Account (Register)')}
                  </button>
                </div>

                {mode === 'SIGNIN' ? (
                  <form onSubmit={handleSignIn} style={{ display: 'flex', flexDirection: 'column', gap: 16 }}>
                    <div>
                      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: 6 }}>
                        <label htmlFor="auth-page-signin-username" style={{ fontSize: 13, fontWeight: 700, color: '#374151' }}>
                          {t('Username', 'صارف کا نام', 'اسم المستخدم', 'Sarif ka Naam (Username)')}
                        </label>
                      </div>
                      <input
                        id="auth-page-signin-username"
                        type="text"
                        autoComplete="username"
                        value={username}
                        onChange={(e) => setUsername(e.target.value)}
                        placeholder={t('e.g. yourname', 'مثال: yourname', 'مثال: yourname', 'maslan: yourname')}
                        required
                        style={{ width: '100%', padding: '12px 14px', borderRadius: 10, border: '1.5px solid #D1D5DB', fontSize: 14, boxSizing: 'border-box' }}
                      />
                    </div>
                    <div>
                      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: 6 }}>
                        <label htmlFor="auth-page-signin-password" style={{ fontSize: 13, fontWeight: 700, color: '#374151' }}>
                          {t('Password', 'پاسورڈ', 'كلمة المرور', 'Password (Khufia Code)')}
                        </label>
                      </div>
                      <div style={{ position: 'relative' }}>
                        <input
                          id="auth-page-signin-password"
                          type={showPassword ? 'text' : 'password'}
                          autoComplete="current-password"
                          value={password}
                          onChange={(e) => setPassword(e.target.value)}
                          placeholder={t('Enter your password', 'اپنا پاسورڈ درج کریں', 'أدخل كلمة المرور', 'Apna password darj karein')}
                          required
                          style={{ width: '100%', padding: '12px 128px 12px 14px', borderRadius: 10, border: '1.5px solid #D1D5DB', fontSize: 14, boxSizing: 'border-box' }}
                        />
                        <button
                          type="button"
                          onClick={() => setShowPassword((v) => !v)}
                          aria-pressed={showPassword}
                          aria-label={showPassword ? t('Hide password', 'پاسورڈ چھپائیں', 'إخفاء كلمة المرور', 'Password chhupayein (Hide password)') : t('Show password', 'پاسورڈ دکھائیں', 'إظهار كلمة المرور', 'Password dikhayein (Show password)')}
                          style={{ position: 'absolute', top: '50%', right: 6, transform: 'translateY(-50%)', background: 'none', border: 'none', color: '#065F46', fontSize: 12, fontWeight: 700, cursor: 'pointer', padding: '6px 8px', minHeight: 32 }}
                        >
                          {showPassword ? t('Hide', 'چھپائیں', 'إخفاء', 'Chhupayein (Hide)') : t('Show', 'دکھائیں', 'إظهار', 'Dikhayein (Show)')}
                        </button>
                      </div>
                      <p style={{ margin: '8px 0 0', fontSize: 12, lineHeight: 1.5, color: '#6B7280' }}>
                        {t(
                          'Forgot your password? Online password reset is not available yet. Please double-check your password, or continue as guest below.',
                          'پاسورڈ بھول گئے؟ آن لائن پاسورڈ ری سیٹ ابھی دستیاب نہیں ہے۔ براہ کرم پاسورڈ دوبارہ چیک کریں، یا نیچے مہمان کے طور پر جاری رکھیں۔',
                          'نسيت كلمة المرور؟ إعادة تعيين كلمة المرور عبر الإنترنت غير متاحة بعد. يرجى التحقق من كلمة المرور، أو المتابعة كضيف أدناه.',
                          'Password bhool gaye? (Forgot password?) Online password reset abhi available nahi hai. Baraye meharbani password dobara check karein, ya neeche guest ke tor par jari rakhein.'
                        )}
                      </p>
                    </div>

                    <button
                      type="submit"
                      disabled={isSubmitting}
                      title={isSubmitting ? t('Please wait', 'براہ کرم انتظار کریں', 'يرجى الانتظار', 'Baraye meharbani intezar karein') : undefined}
                      style={{
                        backgroundColor: '#065F46',
                        color: '#FFFFFF',
                        padding: '13px 18px',
                        borderRadius: 10,
                        fontSize: 15,
                        fontWeight: 800,
                        border: 'none',
                        cursor: 'pointer',
                      }}
                    >
                      {isSubmitting
                        ? t('Signing In...', 'تصدیق ہو رہی ہے...', 'جارٍ تسجيل الدخول...', 'Signing In...')
                        : t('Sign In', 'لاگ ان کریں', 'تسجيل الدخول', 'Login Karein (Sign In)')}
                    </button>
                  </form>
                ) : (
                  <form onSubmit={handleRegister} style={{ display: 'flex', flexDirection: 'column', gap: 16 }}>
                    <div>
                      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: 6 }}>
                        <label htmlFor="auth-page-register-username" style={{ fontSize: 13, fontWeight: 700, color: '#374151' }}>
                          {t(
                            'Username (Unique ID)',
                            'صارف کا شناختی نام',
                            'اسم المستخدم (المعرف الفريد)',
                            'Sarif ka Naam (Username — Unique ID)'
                          )}
                        </label>
                        {isUrdu && (
                          <span style={{ fontSize: 12, color: '#6B7280' }}>
                            صارف کا شناختی نام (لاگ ان کے لیے)
                          </span>
                        )}
                      </div>
                      <input
                        id="auth-page-register-username"
                        type="text"
                        autoComplete="username"
                        value={username}
                        onChange={(e) => setUsername(e.target.value.toLowerCase().replace(/[^a-z0-9_.-]/g, ''))}
                        placeholder={t(
                          'e.g. yourname (letters & numbers)',
                          'مثال: yourname (حروف و ہندسے)',
                          'مثال: yourname (أحرف وأرقام)',
                          'maslan: yourname (letters o numbers)'
                        )}
                        required
                        style={{ width: '100%', padding: '12px 14px', borderRadius: 10, border: '1.5px solid #D1D5DB', fontSize: 14, boxSizing: 'border-box' }}
                      />
                    </div>
                    <div>
                      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: 6 }}>
                        <label htmlFor="auth-page-register-name" style={{ fontSize: 13, fontWeight: 700, color: '#374151' }}>
                          {t('Full Name / Title', 'پورا نام', 'الاسم الكامل / اللقب', 'Pura Naam (Full Name)')}
                        </label>
                      </div>
                      <input
                        id="auth-page-register-name"
                        type="text"
                        autoComplete="name"
                        value={name}
                        onChange={(e) => setName(e.target.value)}
                        placeholder={t('e.g. Your Full Name', 'مثال: آپ کا پورا نام', 'مثال: اسمك الكامل', 'maslan: Aapka Pura Naam')}
                        required
                        style={{ width: '100%', padding: '12px 14px', borderRadius: 10, border: '1.5px solid #D1D5DB', fontSize: 14, boxSizing: 'border-box' }}
                      />
                    </div>
                    <div>
                      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: 6 }}>
                        <label htmlFor="auth-page-register-password" style={{ fontSize: 13, fontWeight: 700, color: '#374151' }}>
                          {t('Password', 'پاسورڈ', 'كلمة المرور', 'Password (Khufia Code)')}
                        </label>
                        {isUrdu && (
                          <span style={{ fontSize: 12, color: '#6B7280' }}>
                            پاسورڈ / خفیہ پن
                          </span>
                        )}
                      </div>
                      <div style={{ position: 'relative' }}>
                        <input
                          id="auth-page-register-password"
                          type={showPassword ? 'text' : 'password'}
                          autoComplete="new-password"
                          value={password}
                          onChange={(e) => setPassword(e.target.value)}
                          placeholder={t(
                            'Choose a password (minimum 4 characters)',
                            'پاسورڈ منتخب کریں (کم از کم ۴ حروف)',
                            'اختر كلمة مرور (٤ أحرف على الأقل)',
                            'Password chunein (kam az kam 4 characters)'
                          )}
                          required
                          style={{ width: '100%', padding: '12px 128px 12px 14px', borderRadius: 10, border: '1.5px solid #D1D5DB', fontSize: 14, boxSizing: 'border-box' }}
                        />
                        <button
                          type="button"
                          onClick={() => setShowPassword((v) => !v)}
                          aria-pressed={showPassword}
                          aria-label={showPassword ? t('Hide password', 'پاسورڈ چھپائیں', 'إخفاء كلمة المرور', 'Password chhupayein (Hide password)') : t('Show password', 'پاسورڈ دکھائیں', 'إظهار كلمة المرور', 'Password dikhayein (Show password)')}
                          style={{ position: 'absolute', top: '50%', right: 6, transform: 'translateY(-50%)', background: 'none', border: 'none', color: '#065F46', fontSize: 12, fontWeight: 700, cursor: 'pointer', padding: '6px 8px', minHeight: 32 }}
                        >
                          {showPassword ? t('Hide', 'چھپائیں', 'إخفاء', 'Chhupayein (Hide)') : t('Show', 'دکھائیں', 'إظهار', 'Dikhayein (Show)')}
                        </button>
                      </div>
                    </div>

                    <div>
                      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: 6 }}>
                        <label style={{ fontSize: 13, fontWeight: 700, color: '#374151' }}>
                          {t(
                            'Primary Fiqh School (Madhhab)',
                            'فقہی مسلک',
                            'المذهب الفقهي المعتمد',
                            'Fiqhi Maslak (Madhhab)'
                          )}
                        </label>
                      </div>
                      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(2, 1fr)', gap: 8 }}>
                        {(['Hanafi', 'Shafi\'i', 'Maliki', 'Hanbali'] as const).map((m) => (
                          <button
                            key={m}
                            type="button"
                            onClick={() => setMadhhab(m)}
                            style={{
                              padding: '8px 10px',
                              borderRadius: 8,
                              border: madhhab === m ? '2px solid #065F46' : '1px solid #D1D5DB',
                              backgroundColor: madhhab === m ? '#ECFDF5' : '#FFFFFF',
                              color: madhhab === m ? '#065F46' : '#374151',
                              fontSize: 12,
                              fontWeight: 700,
                              cursor: 'pointer',
                            }}
                          >
                            {language === 'ur'
                              ? (m === 'Hanafi' ? 'حنفی' : m === 'Shafi\'i' ? 'شافعی' : m === 'Maliki' ? 'مالکی' : 'حنبلی')
                              : language === 'ar'
                              ? (m === 'Hanafi' ? 'الحنفي' : m === 'Shafi\'i' ? 'الشافعي' : m === 'Maliki' ? 'المالكي' : 'الحنبلي')
                              : m}
                          </button>
                        ))}
                      </div>
                    </div>

                    <div>
                      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: 6 }}>
                        <label style={{ fontSize: 13, fontWeight: 700, color: '#374151' }}>
                          {t(
                            'City & Country (Prayer Times)',
                            'شہر و ملک',
                            'المدينة والدولة (لمواقيت الصلاة)',
                            'Shehr wa Mulk (Namaz ke Auqat)'
                          )}
                        </label>
                      </div>
                      <input
                        type="text"
                        value={city}
                        onChange={(e) => setCity(e.target.value)}
                        placeholder="Delhi / Mumbai / Lucknow / Bareilly, India"
                        style={{ width: '100%', padding: '12px 14px', borderRadius: 10, border: '1.5px solid #D1D5DB', fontSize: 14, boxSizing: 'border-box' }}
                      />
                    </div>

                    <button
                      type="submit"
                      disabled={isSubmitting}
                      title={isSubmitting ? t('Please wait', 'براہ کرم انتظار کریں', 'يرجى الانتظار', 'Baraye meharbani intezar karein') : undefined}
                      style={{
                        backgroundColor: '#065F46',
                        color: '#FFFFFF',
                        padding: '13px 18px',
                        borderRadius: 10,
                        fontSize: 15,
                        fontWeight: 800,
                        border: 'none',
                        cursor: 'pointer',
                      }}
                    >
                      {isSubmitting
                        ? t('Creating account...', 'اکاؤنٹ بن رہا ہے...', 'جارٍ إنشاء الحساب...', 'Account ban raha hai...')
                        : t('Create Account', 'نیا اکاؤنٹ بنائیں', 'إنشاء حساب جديد', 'Naya Account Banayein (Create Account)')}
                    </button>
                  </form>
                )}

                <div style={{ marginTop: 20, textAlign: 'center', borderTop: '1px solid #E5E7EB', paddingTop: 14 }}>
                  <button
                    type="button"
                    onClick={continueAsGuest}
                    style={{
                      background: 'none',
                      border: 'none',
                      color: '#6B7280',
                      fontSize: 12,
                      fontWeight: 600,
                      cursor: 'pointer',
                      textDecoration: 'underline',
                    }}
                  >
                    {t('Continue as Guest (Offline Mode)', 'بغیر اکاؤنٹ کے آف لائن موڈ میں جاری رکھیں', 'المتابعة كضيف دون حساب (وضع غير متصل)', 'Baghair account ke offline mode mein jari rakhein')}
                  </button>
                </div>
              </div>
            )}
          </div>
        </div>
      </main>
    </div>
  );
}
