import React, { useState } from 'react';
import { useLanguage } from '../../context/LanguageContext';

export interface AuthRegisterTabProps {
  username: string;
  setUsername: (val: string) => void;
  name: string;
  setName: (val: string) => void;
  password: string;
  setPassword: (val: string) => void;
  madhhab: 'Hanafi' | 'Shafi\'i' | 'Maliki' | 'Hanbali';
  setMadhhab: (val: 'Hanafi' | 'Shafi\'i' | 'Maliki' | 'Hanbali') => void;
  city: string;
  setCity: (val: string) => void;
  isSubmitting: boolean;
  onSubmit: (e: React.FormEvent) => void;
}

export const AuthRegisterTab: React.FC<AuthRegisterTabProps> = ({
  username,
  setUsername,
  name,
  setName,
  password,
  setPassword,
  madhhab,
  setMadhhab,
  city,
  setCity,
  isSubmitting,
  onSubmit,
}) => {
  const { t } = useLanguage();
  const [showPassword, setShowPassword] = useState(false);
  return (
    <form onSubmit={onSubmit} style={{ display: 'flex', flexDirection: 'column', gap: 14 }}>
      <div>
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: 6 }}>
          <label htmlFor="auth-register-username" style={{ fontSize: 13, fontWeight: 700, color: '#374151' }}>
            {t('Username (Unique ID)', 'صارف کا شناختی نام (لاگ ان کے لیے)', 'اسم المستخدم (المعرف الفريد)', 'Sarif ka Naam (Username — Unique ID)')}
          </label>
        </div>
        <input
          id="auth-register-username"
          type="text"
          autoComplete="username"
          value={username}
          onChange={(e) => setUsername(e.target.value.toLowerCase().replace(/[^a-z0-9_.-]/g, ''))}
          placeholder={t('e.g. yourname (letters & numbers)', 'مثال: yourname (حروف و ہندسے)', 'مثال: yourname (أحرف وأرقام)', 'maslan: yourname (letters o numbers)')}
          required
          style={{
            width: '100%',
            padding: '10px 14px',
            borderRadius: 10,
            border: '1.5px solid #D1D5DB',
            fontSize: 14,
            boxSizing: 'border-box',
          }}
        />
      </div>

      <div>
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: 6 }}>
          <label htmlFor="auth-register-name" style={{ fontSize: 13, fontWeight: 700, color: '#374151' }}>
            {t('Full Name / Title', 'پورا نام', 'الاسم الكامل / اللقب', 'Pura Naam (Full Name)')}
          </label>
        </div>
        <input
          id="auth-register-name"
          type="text"
          autoComplete="name"
          value={name}
          onChange={(e) => setName(e.target.value)}
          placeholder={t('e.g. Your Full Name', 'مثال: آپ کا پورا نام', 'مثال: اسمك الكامل', 'maslan: Aapka Pura Naam')}
          required
          style={{
            width: '100%',
            padding: '10px 14px',
            borderRadius: 10,
            border: '1.5px solid #D1D5DB',
            fontSize: 14,
            boxSizing: 'border-box',
          }}
        />
      </div>

      <div>
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: 6 }}>
          <label htmlFor="auth-register-password" style={{ fontSize: 13, fontWeight: 700, color: '#374151' }}>
            {t('Password', 'پاسورڈ / خفیہ پن', 'كلمة المرور', 'Password (Khufia Code)')}
          </label>
        </div>
        <div style={{ position: 'relative' }}>
          <input
            id="auth-register-password"
            type={showPassword ? 'text' : 'password'}
            autoComplete="new-password"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            placeholder={t('Choose a password (minimum 4 characters)', 'پاسورڈ منتخب کریں (کم از کم ۴ حروف)', 'اختر كلمة مرور (٤ أحرف على الأقل)', 'Password chunein (kam az kam 4 characters)')}
            required
            style={{
              width: '100%',
              padding: '10px 128px 10px 14px',
              borderRadius: 10,
              border: '1.5px solid #D1D5DB',
              fontSize: 14,
              boxSizing: 'border-box',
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
      </div>

      <div>
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: 6 }}>
          <label style={{ fontSize: 13, fontWeight: 700, color: '#374151' }}>
            {t('Primary Fiqh School (Madhhab)', 'فقہی مسلک', 'المذهب الفقهي المعتمد', 'Fiqhi Maslak (Madhhab)')}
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
              {m === 'Hanafi' ? 'Hanafi · حنفی' : m === 'Shafi\'i' ? 'Shafi\'i · شافعی' : m === 'Maliki' ? 'Maliki · مالکی' : 'Hanbali · حنبلی'}
            </button>
          ))}
        </div>
      </div>

      <div>
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: 6 }}>
          <label htmlFor="auth-register-city" style={{ fontSize: 13, fontWeight: 700, color: '#374151' }}>
            {t('City & Country (Prayer Times)', 'شہر و ملک', 'المدينة والدولة (لمواقيت الصلاة)', 'Shehr wa Mulk (City & Country)')}
          </label>
        </div>
        <input
          id="auth-register-city"
          type="text"
          autoComplete="address-level2"
          value={city}
          onChange={(e) => setCity(e.target.value)}
          placeholder="Delhi / Mumbai / Lucknow / Bareilly, India"
          style={{
            width: '100%',
            padding: '10px 14px',
            borderRadius: 10,
            border: '1.5px solid #D1D5DB',
            fontSize: 14,
            boxSizing: 'border-box',
          }}
        />
      </div>

      <button
        type="submit"
        disabled={isSubmitting}
        title={isSubmitting ? t('Creating your account, please wait', 'اکاؤنٹ بن رہا ہے، براہ کرم انتظار کریں', 'جارٍ إنشاء الحساب، يرجى الانتظار', 'Account ban raha hai, baraye meharbani intezar karein') : undefined}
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
        <span>{isSubmitting ? t('Creating account...', 'اکاؤنٹ بن رہا ہے...', 'جارٍ إنشاء الحساب...', 'Account ban raha hai... (Creating account...)') : t('Create Account', 'نیا اکاؤنٹ بنائیں', 'إنشاء حساب جديد', 'Naya Account Banayein (Create Account)')}</span>
        <span>✓</span>
      </button>
    </form>
  );
};
