import React, { useEffect, useState } from 'react';
import { AzaanSettings, AzaanSoundType } from '../../lib/azaan-audio';

interface PrayerAzaanBarProps {
  azaanSettings: AzaanSettings;
  isPlayingAzaan: boolean;
  handleSoundTypeChange: (type: AzaanSoundType) => void;
  handleTestPlayAzaan: () => void;
  handleToggleAzaan: () => void;
  handleRequestBrowserNotification: () => void;
  t: (en: string, ur?: string, ar?: string, roman?: string) => string;
}

export function PrayerAzaanBar({
  azaanSettings,
  isPlayingAzaan,
  handleSoundTypeChange,
  handleTestPlayAzaan,
  handleToggleAzaan,
  handleRequestBrowserNotification,
  t,
}: PrayerAzaanBarProps) {
  // Real browser-notification state. Audio being enabled in settings does
  // NOT mean alerts are active: that also needs Notification permission.
  const [notificationPermission, setNotificationPermission] = useState<
    NotificationPermission | 'unsupported' | 'unknown'
  >('unknown');

  useEffect(() => {
    const readPermission = () => {
      if (typeof window === 'undefined' || !('Notification' in window)) {
        setNotificationPermission('unsupported');
      } else {
        setNotificationPermission(Notification.permission);
      }
    };
    readPermission();
    // Re-check when the user returns to the tab (permission may have changed).
    window.addEventListener('focus', readPermission);
    const timer = setInterval(readPermission, 5000);
    return () => {
      window.removeEventListener('focus', readPermission);
      clearInterval(timer);
    };
  }, [azaanSettings.notificationsEnabled]);

  const alertsActive =
    azaanSettings.enabled &&
    azaanSettings.notificationsEnabled &&
    notificationPermission === 'granted';
  const alertsBlocked = notificationPermission === 'denied';

  return (
    <div
      style={{
        backgroundColor: '#FFFFFF',
        borderRadius: 12,
        padding: '16px 20px',
        border: '1px solid #E5E7EB',
        display: 'flex',
        justifyContent: 'space-between',
        alignItems: 'center',
        flexWrap: 'wrap',
        gap: 16,
        marginBottom: 20,
      }}
    >
      <div style={{ display: 'flex', alignItems: 'center', gap: 12 }}>
        <span style={{ fontSize: 26 }}>📢</span>
        <div>
          <div style={{ display: 'flex', alignItems: 'center', gap: 8 }}>
            <span style={{ fontWeight: 800, color: '#1B4332', fontSize: 15 }}>
              {t(
                'Azaan Audio & Prayer Alerts',
                'اذان آڈیو و الرٹس',
                'صوت الأذان وتنبيهات الصلاة',
                'Azaan Audio wa Prayer Alerts'
              )}
            </span>
            <span
              style={{
                fontSize: 10,
                fontWeight: 800,
                padding: '2px 8px',
                borderRadius: 10,
                backgroundColor: alertsActive ? '#DCFCE7' : '#F1F5F9',
                color: alertsActive ? '#166534' : '#64748B',
              }}
            >
              {alertsActive
                ? t('ALERTS ACTIVE', 'الرٹس فعال ہیں', 'التنبيهات مفعلة', 'ALERTS ACTIVE HAIN')
                : alertsBlocked
                  ? t('ALERTS BLOCKED', 'الرٹس بلاک ہیں', 'التنبيهات محظورة', 'ALERTS BLOCK HAIN')
                  : t('ALERTS OFF', 'الرٹس بند ہیں', 'التنبيهات متوقفة', 'ALERTS BAND HAIN')}
            </span>
          </div>
          <div style={{ fontSize: 12, color: '#6B7280', marginTop: 2, lineHeight: 1.5 }}>
            {alertsActive
              ? t(
                  'Browser notifications are allowed and Azaan audio is on.',
                  'براؤزر نوٹیفکیشن کی اجازت ہے اور اذان آڈیو آن ہے۔',
                  'إشعارات المتصفح مسموحة وصوت الأذان يعمل.',
                  'Browser notifications ki ijazat hai aur Azaan audio on hai.'
                )
              : alertsBlocked
                ? t(
                    'Browser notifications are blocked for this site. Allow notifications in your browser site settings to receive prayer alerts.',
                    'اس سائٹ کے لیے براؤزر نوٹیفکیشن بلاک ہیں۔ نماز الرٹس کے لیے براؤزر کی سائٹ سیٹنگز میں نوٹیفکیشن کی اجازت دیں۔',
                    'إشعارات المتصفح محظورة لهذا الموقع. اسمح بالإشعارات في إعدادات الموقع بالمتصفح لتلقي تنبيهات الصلاة.',
                    'Is site ke liye browser notifications block hain. Namaz alerts ke liye browser ki site settings mein notifications ki ijazat dein.'
                  )
                : notificationPermission === 'unsupported'
                  ? t(
                      'This browser does not support notifications, so prayer alerts cannot be sent here. Azaan audio can still be tested below.',
                      'یہ براؤزر نوٹیفکیشن سپورٹ نہیں کرتا، اس لیے یہاں نماز الرٹس نہیں بھیجے جا سکتے۔ اذان آڈیو نیچے آزمایا جا سکتا ہے۔',
                      'هذا المتصفح لا يدعم الإشعارات، لذا لا يمكن إرسال تنبيهات الصلاة هنا. يمكن تجربة صوت الأذان أدناه.',
                      'Yeh browser notifications support nahi karta, is liye yahan namaz alerts nahi bheje ja sakte. Azaan audio neeche test kiya ja sakta hai.'
                    )
                  : t(
                      'Prayer alerts are off. Tap Push Alerts and allow browser notifications to turn them on.',
                      'نماز الرٹس بند ہیں۔ انہیں آن کرنے کے لیے پش الرٹس دبائیں اور براؤزر نوٹیفکیشن کی اجازت دیں۔',
                      'تنبيهات الصلاة متوقفة. اضغط تنبيهات الإشعار واسمح بإشعارات المتصفح لتفعيلها.',
                      'Namaz alerts band hain. Inhein on karne ke liye Push Alerts dabayein aur browser notifications ki ijazat dein.'
                    )}
          </div>
        </div>
      </div>

      <div style={{ display: 'flex', alignItems: 'center', gap: 10, flexWrap: 'wrap' }}>
        <select
          value={azaanSettings.soundType}
          onChange={(e) => handleSoundTypeChange(e.target.value as AzaanSoundType)}
          style={{
            padding: '8px 12px',
            borderRadius: 8,
            border: '1px solid #D1D5DB',
            fontSize: 13,
            backgroundColor: '#F9FAFB',
            fontWeight: 600,
          }}
        >
          <option value="BAYATI_CALL">{t('Maqam Bayati Sacred Call', 'مقام بیاتی اذان', 'أذان مقام بياتي', 'Maqam Bayati Azaan')}</option>
          <option value="MECCA_TONE">{t('Haram Makkah Reverberant Tone', 'حرم مکہ کی گونج دار صدا', 'نغمة الحرم المكي الشريف', 'Haram Makkah Tone')}</option>
          <option value="TAKBEER_CHIME">{t('Gentle 3-Tone Takbeer Chime', 'دھیمی ۳ بار تکبیر کی گھنٹی', 'تنبيه تكبير لطيف ثلاثي', 'Gentle 3-Tone Takbeer Chime')}</option>
        </select>

        <button
          onClick={handleTestPlayAzaan}
          disabled={isPlayingAzaan}
          title={
            isPlayingAzaan
              ? t('Azaan preview is already playing', 'اذان کا پیش نظارہ پہلے سے چل رہا ہے', 'معاينة الأذان تعمل بالفعل', 'Azaan preview pehle se chal raha hai')
              : t('Play a short Azaan preview', 'اذان کا مختصر پیش نظارہ سنیں', 'تشغيل معاينة قصيرة للأذان', 'Azaan ka mukhtasar preview sunein')
          }
          style={{
            display: 'flex',
            alignItems: 'center',
            gap: 6,
            padding: '8px 14px',
            borderRadius: 8,
            backgroundColor: '#ECFDF5',
            color: '#047857',
            border: '1px solid #A7F3D0',
            fontWeight: 700,
            fontSize: 13,
            cursor: 'pointer',
          }}
        >
          <span>{isPlayingAzaan ? '⏳' : '▶'}</span>
          <span>
            {isPlayingAzaan
              ? t('Playing...', 'چل رہا ہے...', 'جاري التشغيل...', 'Playing...')
              : t('Test Sound', 'آواز چیک کریں', 'تجربة الصوت', 'Test Sound')}
          </span>
        </button>

        <button
          onClick={handleToggleAzaan}
          style={{
            padding: '8px 14px',
            borderRadius: 8,
            backgroundColor: azaanSettings.enabled ? '#FEF2F2' : '#F0FDF4',
            color: azaanSettings.enabled ? '#B91C1C' : '#15803D',
            border: azaanSettings.enabled ? '1px solid #FECACA' : '1px solid #BBF7D0',
            fontWeight: 700,
            fontSize: 13,
            cursor: 'pointer',
          }}
        >
          {azaanSettings.enabled
            ? t('Mute', 'خاموش کریں', 'كتم الصوت', 'Mute')
            : t('Enable Audio', 'آڈیو فعال کریں', 'تفعيل الصوت', 'Enable Audio')}
        </button>

        <button
          onClick={handleRequestBrowserNotification}
          disabled={alertsBlocked || notificationPermission === 'unsupported'}
          title={
            alertsBlocked
              ? t('Notifications are blocked — allow them in browser site settings first', 'نوٹیفکیشن بلاک ہیں — پہلے براؤزر سائٹ سیٹنگز میں اجازت دیں', 'الإشعارات محظورة — اسمح بها أولاً في إعدادات الموقع بالمتصفح', 'Notifications block hain — pehle browser site settings mein ijazat dein')
              : notificationPermission === 'unsupported'
                ? t('Notifications are not supported in this browser', 'اس براؤزر میں نوٹیفکیشن دستیاب نہیں', 'الإشعارات غير مدعومة في هذا المتصفح', 'Is browser mein notifications supported nahi hain')
                : alertsActive
                  ? t('Prayer alerts are already on', 'نماز الرٹس پہلے سے آن ہیں', 'تنبيهات الصلاة مفعلة بالفعل', 'Namaz alerts pehle se on hain')
                  : t('Allow browser notifications for prayer alerts', 'نماز الرٹس کے لیے براؤزر نوٹیفکیشن کی اجازت دیں', 'السماح بإشعارات المتصفح لتنبيهات الصلاة', 'Namaz alerts ke liye browser notifications ki ijazat dein')
          }
          style={{
            display: 'flex',
            alignItems: 'center',
            gap: 6,
            padding: '8px 14px',
            borderRadius: 8,
            backgroundColor: '#1B4332',
            color: '#FFFFFF',
            border: 'none',
            fontWeight: 700,
            fontSize: 13,
            cursor: alertsBlocked || notificationPermission === 'unsupported' ? 'not-allowed' : 'pointer',
            opacity: alertsBlocked || notificationPermission === 'unsupported' ? 0.6 : 1,
          }}
        >
          <span>🔔</span>
          <span>
            {alertsActive
              ? t('Alerts On', 'الرٹس آن ہیں', 'التنبيهات مفعلة', 'Alerts On Hain')
              : t('Push Alerts', 'نوٹیفکیشن الرٹ', 'تنبيهات الإشعار', 'Push Alerts')}
          </span>
        </button>
      </div>
    </div>
  );
}
