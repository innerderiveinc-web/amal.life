import React, { useState } from 'react';
import { useLanguage } from '../../context/LanguageContext';

export interface AuthSignInTabProps {
  username: string;
  setUsername: (val: string) => void;
  password: string;
  setPassword: (val: string) => void;
  isSubmitting: boolean;
  onSubmit: (e: React.FormEvent) => void;
  onContinueAsGuest: () => void;
}

export const AuthSignInTab: React.FC<AuthSignInTabProps> = ({
  username,
  setUsername,
  password,
  setPassword,
  isSubmitting,
  onSubmit,
  onContinueAsGuest,
}) => {
  const { t } = useLanguage();
  const [showPassword, setShowPassword] = useState(false);
  return (
    <form onSubmit={onSubmit} style={{ display: 'flex', flexDirection: 'column', gap: 16 }}>
      <div>
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: 6 }}>
          <label htmlFor="auth-signin-username" style={{ fontSize: 13, fontWeight: 700, color: '#374151' }}>
            {t('Username', 'صارف کا نام / شناختی نام', 'اسم المستخدم', 'Sarif ka Naam (Username)')}
          </label>
        </div>
        <input
          id="auth-signin-username"
          type="text"
          autoComplete="username"
          value={username}
          onChange={(e) => setUsername(e.target.value)}
          placeholder={t('e.g. yourname', 'مثال: yourname', 'مثال: yourname', 'maslan: yourname')}
          required
          style={{
            width: '100%',
            padding: '11px 14px',
            borderRadius: 10,
            border: '1.5px solid #D1D5DB',
            fontSize: 14,
            boxSizing: 'border-box',
            outline: 'none',
          }}
        />
      </div>

      <div>
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: 6 }}>
          <label htmlFor="auth-signin-password" style={{ fontSize: 13, fontWeight: 700, color: '#374151' }}>
            {t('Password', 'پاسورڈ / خفیہ کوڈ', 'كلمة المرور', 'Password (Khufia Code)')}
          </label>
        </div>
        <div style={{ position: 'relative' }}>
          <input
            id="auth-signin-password"
            type={showPassword ? 'text' : 'password'}
            autoComplete="current-password"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            placeholder={t('Enter your password', 'اپنا پاسورڈ درج کریں', 'أدخل كلمة المرور', 'Apna password darj karein')}
            required
            style={{
              width: '100%',
              padding: '11px 128px 11px 14px',
              borderRadius: 10,
              border: '1.5px solid #D1D5DB',
              fontSize: 14,
              boxSizing: 'border-box',
              outline: 'none',
            }}
          />
          <button
            type="button"
            onClick={() => setShowPassword((v) => !v)}
            aria-pressed={showPassword}
            aria-label={showPassword ? t('Hide password', 'پاسورڈ چھپائیں', 'إخفاء كلمة المرور', 'Password chhupayein (Hide password)') : t('Show password', 'پاسورڈ دکھائیں', 'إظهار كلمة المرور', 'Password dikhayein (Show password)')}
            style={{
              position: 'absolute',
              top: '50%',
              right: 6,
              transform: 'translateY(-50%)',
              background: 'none',
              border: 'none',
              color: '#065F46',
              fontSize: 12,
              fontWeight: 700,
              cursor: 'pointer',
              padding: '6px 8px',
              minHeight: 32,
            }}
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
        title={isSubmitting ? t('Signing in, please wait', 'سائن ان ہو رہا ہے، براہ کرم انتظار کریں', 'جارٍ تسجيل الدخول، يرجى الانتظار', 'Sign in ho raha hai, baraye meharbani intezar karein') : undefined}
        style={{
          backgroundColor: '#065F46',
          color: '#FFFFFF',
          padding: '12px 16px',
          borderRadius: 10,
          fontSize: 14,
          fontWeight: 800,
          border: 'none',
          cursor: isSubmitting ? 'wait' : 'pointer',
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'center',
          gap: 8,
          marginTop: 6,
        }}
      >
        <span>{isSubmitting ? t('Signing in...', 'تصدیق ہو رہی ہے...', 'جارٍ تسجيل الدخول...', 'Tasdeeq ho rahi hai... (Signing in...)') : t('Sign In', 'لاگ ان کریں', 'تسجيل الدخول', 'Login Karein (Sign In)')}</span>
        <span>➔</span>
      </button>

      <div style={{ borderTop: '1px solid #E5E7EB', paddingTop: 14, textAlign: 'center' }}>
        <button
          type="button"
          onClick={onContinueAsGuest}
          style={{
            background: 'none',
            border: 'none',
            color: '#065F46',
            fontSize: 12,
            fontWeight: 700,
            cursor: 'pointer',
            padding: '6px 12px',
          }}
        >
          {t('Continue as guest (no account) →', 'بغیر اکاؤنٹ کے مہمان کے طور پر جاری رکھیں ←', 'المتابعة كضيف دون حساب ←', 'Baghair account ke guest ke tor par jari rakhein →')}
        </button>
      </div>
    </form>
  );
};
