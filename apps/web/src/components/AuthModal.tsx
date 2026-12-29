import React, { useState } from 'react';
import { useAuth } from '../context/AuthContext';
import { useLanguage } from '../context/LanguageContext';
import { showAmalToast } from './Toast';
import { AuthSignInTab } from './auth/AuthSignInTab';
import { AuthRegisterTab } from './auth/AuthRegisterTab';
import { AuthProfileTab } from './auth/AuthProfileTab';

interface AuthModalProps {
  isOpen: boolean;
  onClose: () => void;
}

export const AuthModal: React.FC<AuthModalProps> = ({ isOpen, onClose }) => {
  const { t } = useLanguage();
  const { user, signIn, register, continueAsGuest, signOut, exportSovereignData } = useAuth();
  const [activeTab, setActiveTab] = useState<'SIGNIN' | 'REGISTER' | 'PROFILE'>(
    user && !user.isGuest ? 'PROFILE' : 'SIGNIN'
  );

  // Form states
  const [username, setUsername] = useState('');
  const [password, setPassword] = useState('');
  const [name, setName] = useState('');
  const [madhhab, setMadhhab] = useState<'Hanafi' | 'Shafi\'i' | 'Maliki' | 'Hanbali'>('Hanafi');
  const [city, setCity] = useState(''); // no prefilled city for a fresh user
  const [isSubmitting, setIsSubmitting] = useState(false);

  React.useEffect(() => {
    if (!isOpen) return;
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [isOpen, onClose]);

  if (!isOpen) return null;

  const handleSignInSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!username.trim()) {
      showAmalToast(t('Please enter your username', 'برائے مہربانی صارف کا نام درج کریں', 'يرجى إدخال اسم المستخدم', 'Baraye meharbani username darj karein'), 'warning');
      return;
    }
    if (!password.trim()) {
      showAmalToast(t('Please enter your password', 'برائے مہربانی پاسورڈ درج کریں', 'يرجى إدخال كلمة المرور', 'Baraye meharbani password darj karein'), 'warning');
      return;
    }
    setIsSubmitting(true);
    const success = await signIn(username, password);
    setIsSubmitting(false);
    if (success) onClose();
  };

  const handleRegisterSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!username.trim()) {
      showAmalToast(t('Please choose a username', 'برائے مہربانی شناختی نام منتخب کریں', 'يرجى اختيار اسم المستخدم', 'Baraye meharbani username chunein'), 'warning');
      return;
    }
    if (!name.trim()) {
      showAmalToast(t('Please enter your full name', 'برائے مہربانی اپنا مکمل نام درج کریں', 'يرجى إدخال الاسم الكامل', 'Baraye meharbani mukammal naam darj karein'), 'warning');
      return;
    }
    if (!password.trim() || password.length < 4) {
      showAmalToast(t('Please enter a password (min 4 characters)', 'پاسورڈ کم از کم ۴ حروف پر مشتمل ہونا چاہیے', 'يرجى إدخال كلمة مرور (٤ أحرف على الأقل)', 'Password kam az kam 4 characters ka hona chahiye'), 'warning');
      return;
    }
    setIsSubmitting(true);
    const success = await register({ username, name, password, madhhab, city });
    setIsSubmitting(false);
    if (success) onClose();
  };

  const isGuest = user?.isGuest ?? true;

  return (
    <div
      style={{
        position: 'fixed',
        top: 0,
        left: 0,
        right: 0,
        bottom: 0,
        backgroundColor: 'rgba(0, 0, 0, 0.65)',
        backdropFilter: 'blur(6px)',
        zIndex: 9999,
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'center',
        padding: 16,
        boxSizing: 'border-box',
      }}
      onClick={(e) => {
        if (e.target === e.currentTarget) onClose();
      }}
    >
      <div
        style={{
          backgroundColor: '#FFFFFF',
          borderRadius: 20,
          width: '100%',
          maxWidth: 'min(480px, calc(100vw - 32px))',
          boxSizing: 'border-box',
          minWidth: 0,
          boxShadow: '0 25px 50px -12px rgba(0, 0, 0, 0.25)',
          border: '1px solid #E5E7EB',
          overflow: 'hidden',
          display: 'flex',
          flexDirection: 'column',
          maxHeight: '90vh',
        }}
      >
        {/* Header */}
        <div
          style={{
            background: 'linear-gradient(135deg, #064E3B 0%, #0F291E 100%)',
            padding: '24px clamp(16px, 6vw, 28px)',
            boxSizing: 'border-box',
            minWidth: 0,
            color: '#FFFFFF',
            position: 'relative',
          }}
        >
          <button
            type="button"
            onClick={onClose}
            aria-label={t('Close', 'بند کریں', 'إغلاق', 'Band karein (Close)')}
            style={{
              position: 'absolute',
              top: 18,
              right: 18,
              background: 'rgba(255, 255, 255, 0.15)',
              border: 'none',
              color: '#FFFFFF',
              width: 32,
              height: 32,
              borderRadius: '50%',
              fontSize: 16,
              cursor: 'pointer',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
            }}
          >
            ✕
          </button>

          <div style={{ display: 'flex', alignItems: 'center', gap: 10, marginBottom: 6 }}>
            <span style={{ fontSize: 24 }}>◎</span>
            <div>
              <h2 style={{ fontSize: 20, fontWeight: 800, margin: 0, letterSpacing: -0.3 }}>
                {t('AMAL OS Account & Identity', 'عمل او ایس اکاؤنٹ و شناخت', 'حساب وهوية AMAL OS', 'AMAL OS Account o Shanakht')}
              </h2>
              <div style={{ fontSize: 11, color: '#A7F3D0', fontWeight: 600 }}>
                {t(
                  'Your account in this browser · Guest mode available',
                  'اس براؤزر میں آپ کا اکاؤنٹ · مہمان موڈ دستیاب',
                  'حسابك في هذا المتصفح · وضع الضيف متاح',
                  'Is browser mein aap ka account · Guest mode dastyab'
                )}
              </div>
            </div>
          </div>
          <p style={{ margin: '8px 0 0', fontSize: 11, lineHeight: 1.5, color: '#A7F3D0', fontWeight: 600 }}>
            {t(
              'Guest mode keeps your data in this browser. With an account, your profile is saved in this browser, and sync happens only if server sign-in succeeds.',
              'مہمان موڈ میں آپ کا ڈیٹا اسی براؤزر میں رہتا ہے۔ اکاؤنٹ کے ساتھ پروفائل اسی براؤزر میں محفوظ ہوتی ہے، اور سنک صرف اسی وقت ہوتا ہے جب سرور سائن ان کامیاب ہو۔',
              'في وضع الضيف تبقى بياناتك في هذا المتصفح. ومع الحساب يُحفظ ملفك في هذا المتصفح، ولا تحدث المزامنة إلا إذا نجح تسجيل الدخول إلى الخادم.',
              'Guest mode mein aap ka data isi browser mein rehta hai. Account ke saath profile isi browser mein save hoti hai, aur sync sirf usi waqt hota hai jab server sign-in kamyab ho.'
            )}
          </p>
        </div>

        {/* Tab Switcher */}
        <div
          style={{
            display: 'flex',
            borderBottom: '1px solid #E5E7EB',
            backgroundColor: '#F9FAFB',
            padding: '4px 8px',
            gap: 6,
          }}
        >
          {!isGuest ? (
            <button
              onClick={() => setActiveTab('PROFILE')}
              style={{
                flex: 1,
                minWidth: 0,
                padding: '10px 8px',
                border: 'none',
                borderRadius: 8,
                fontSize: 13,
                fontWeight: 700,
                backgroundColor: activeTab === 'PROFILE' ? '#FFFFFF' : 'transparent',
                color: activeTab === 'PROFILE' ? '#065F46' : '#6B7280',
                boxShadow: activeTab === 'PROFILE' ? '0 1px 3px rgba(0,0,0,0.1)' : 'none',
                cursor: 'pointer',
              }}
            >
              {t('My Profile', 'میری پروفائل', 'ملفي الشخصي', 'Meri Profile (My Profile)')}
            </button>
          ) : (
            <>
              <button
                onClick={() => setActiveTab('SIGNIN')}
                style={{
                  flex: 1,
                  minWidth: 0,
                  padding: '10px 8px',
                  border: 'none',
                  borderRadius: 8,
                  fontSize: 13,
                  fontWeight: 700,
                  backgroundColor: activeTab === 'SIGNIN' ? '#FFFFFF' : 'transparent',
                  color: activeTab === 'SIGNIN' ? '#065F46' : '#6B7280',
                  boxShadow: activeTab === 'SIGNIN' ? '0 1px 3px rgba(0,0,0,0.1)' : 'none',
                  cursor: 'pointer',
                }}
              >
                {t('Sign In', 'لاگ ان', 'تسجيل الدخول', 'Login (Sign In)')}
              </button>
              <button
                onClick={() => setActiveTab('REGISTER')}
                style={{
                  flex: 1,
                  minWidth: 0,
                  padding: '10px 8px',
                  border: 'none',
                  borderRadius: 8,
                  fontSize: 13,
                  fontWeight: 700,
                  backgroundColor: activeTab === 'REGISTER' ? '#FFFFFF' : 'transparent',
                  color: activeTab === 'REGISTER' ? '#065F46' : '#6B7280',
                  boxShadow: activeTab === 'REGISTER' ? '0 1px 3px rgba(0,0,0,0.1)' : 'none',
                  cursor: 'pointer',
                }}
              >
                {t('Register', 'نیا اکاؤنٹ', 'حساب جديد', 'Naya Account (Register)')}
              </button>
            </>
          )}
        </div>

        {/* Content Body */}
        <div style={{ padding: '24px clamp(16px, 6vw, 28px)', overflowY: 'auto', boxSizing: 'border-box', minWidth: 0 }}>
          {activeTab === 'SIGNIN' && (
            <AuthSignInTab
              username={username}
              setUsername={setUsername}
              password={password}
              setPassword={setPassword}
              isSubmitting={isSubmitting}
              onSubmit={handleSignInSubmit}
              onContinueAsGuest={() => {
                continueAsGuest();
                onClose();
              }}
            />
          )}

          {activeTab === 'REGISTER' && (
            <AuthRegisterTab
              username={username}
              setUsername={setUsername}
              name={name}
              setName={setName}
              password={password}
              setPassword={setPassword}
              madhhab={madhhab}
              setMadhhab={setMadhhab}
              city={city}
              setCity={setCity}
              isSubmitting={isSubmitting}
              onSubmit={handleRegisterSubmit}
            />
          )}

          {activeTab === 'PROFILE' && user && !user.isGuest && (
            <AuthProfileTab
              user={user}
              onExportSovereignData={exportSovereignData}
              onSignOut={() => {
                signOut();
                setActiveTab('SIGNIN');
              }}
            />
          )}
        </div>
      </div>
    </div>
  );
};
