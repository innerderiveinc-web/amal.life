import React from 'react';
import { LifeOsMode, LifeOsModeProfile } from '@amal/amal-engine';
import { useLanguage } from '../../context/LanguageContext';

export interface LifeOsModeBarProps {
  currentMode: LifeOsMode;
  modeProfile: LifeOsModeProfile;
  onSwitchMode: (mode: LifeOsMode) => void;
}

export const LifeOsModeBar: React.FC<LifeOsModeBarProps> = ({
  currentMode,
  modeProfile,
  onSwitchMode,
}) => {
  const { t } = useLanguage();

  const getModeLabel = (m: LifeOsMode) => {
    switch (m) {
      case 'STANDARD':
        return t('Daily Routine', 'معمولِ حیات', 'الروتين اليومي', 'Rozmarrah Ma\'mool');
      case 'TRAVEL':
        return t('✈️ Travel', '✈️ حالتِ سفر', '✈️ وضع السفر', '✈️ Safar Mode');
      case 'EXAMS_WORK_CRUNCH':
        return t('📚 Focus & Study', '📚 امتحان و توجہ', '📚 الامتحانات والتركيز', '📚 Imtehan o Focus');
      case 'NEW_PARENT':
        return t('👶 Parenthood', '👶 والدینیت و اولاد', '👶 رعاية الأبناء', '👶 Waldainiyat');
      default:
        return m;
    }
  };
  return (
    <>
      <div
        style={{
          backgroundColor: '#FFFFFF',
          borderRadius: 14,
          padding: '12px 18px',
          border: '1px solid #E2E8F0',
          marginBottom: 24,
          display: 'flex',
          justifyContent: 'space-between',
          alignItems: 'center',
          flexWrap: 'wrap',
          gap: 12,
          boxShadow: '0 2px 6px rgba(0, 0, 0, 0.02)',
        }}
      >
        <div style={{ display: 'flex', alignItems: 'center', gap: 12, flexWrap: 'wrap', minWidth: 0, maxWidth: '100%' }}>
          <span style={{ fontSize: 13, fontWeight: 700, color: '#475569' }}>
            {t('Life Context:', 'حالتِ زندگی:', 'سياق الحياة:', 'Halat-e-Zindagi:')}
          </span>
          <div
            style={{
              display: 'flex',
              flexWrap: 'wrap',
              maxWidth: '100%',
              gap: 4,
              backgroundColor: '#F1F5F9',
              padding: 3,
              borderRadius: 10,
              border: '1px solid #E2E8F0',
            }}
          >
            {(['STANDARD', 'TRAVEL', 'EXAMS_WORK_CRUNCH', 'NEW_PARENT'] as const).map((m) => (
              <button
                key={m}
                onClick={() => onSwitchMode(m)}
                aria-label={t(`Switch to ${getModeLabel(m).replace(/^[\u{1F300}-\u{1FAFF}\u{2600}-\u{27BF}]\s*/u, '')} mode`, `${getModeLabel(m)} پر جائیں`, `التبديل إلى ${getModeLabel(m)}`, `${getModeLabel(m)} par jayein`)}
                aria-pressed={currentMode === m}
                style={{
                  padding: '6px 14px',
                  minHeight: 36,
                  borderRadius: 8,
                  fontSize: 12,
                  fontWeight: currentMode === m ? 700 : 500,
                  cursor: 'pointer',
                  border: 'none',
                  backgroundColor: currentMode === m ? '#FFFFFF' : 'transparent',
                  color: currentMode === m ? '#064E3B' : '#475569',
                  boxShadow: currentMode === m ? '0 2px 4px rgba(0, 0, 0, 0.06)' : 'none',
                  transition: 'all 0.15s ease',
                }}
              >
                {getModeLabel(m)}
              </button>
            ))}
          </div>
        </div>

        <div
          style={{
            display: 'flex',
            alignItems: 'center',
            gap: 6,
            fontSize: 12,
            color: '#047857',
            fontWeight: 700,
            backgroundColor: '#ECFDF5',
            padding: '5px 14px',
            borderRadius: 20,
            border: '1px solid #A7F3D0',
          }}
        >
          <span
            style={{
              width: 7,
              height: 7,
              borderRadius: '50%',
              backgroundColor: '#10B981',
              display: 'inline-block',
            }}
          />
          <span>
            {t(modeProfile.modeDisplayName, modeProfile.modeDisplayNameUrdu, modeProfile.modeDisplayNameUrdu, modeProfile.modeDisplayName)}
          </span>
        </div>
      </div>

      {/* Mode Guidance Alert (If non-standard) */}
      {currentMode !== 'STANDARD' && (
        <div
          style={{
            backgroundColor: '#F0FDF4',
            borderRadius: 12,
            padding: 16,
            border: '1px solid #86EFAC',
            marginBottom: 24,
          }}
        >
          <div style={{ fontWeight: 700, fontSize: 14, color: '#166534', marginBottom: 4 }}>
            {t(`Active Life Dispensations & Focus (${modeProfile.modeDisplayName})`, `فعال سہولتیں و توجہ (${modeProfile.modeDisplayNameUrdu})`, `التيسيرات والتركيز (${modeProfile.modeDisplayNameUrdu})`, `Fa'al sahulatain o tawajjoh (${modeProfile.modeDisplayName})`)}
          </div>
          <p style={{ margin: '0 0 8px', fontSize: 13, color: '#14532D' }}>
            {modeProfile.activeGuidanceNote}
          </p>
          <ul style={{ margin: 0, paddingLeft: 18, fontSize: 12, color: '#166534', lineHeight: 1.5 }}>
            {modeProfile.rukhasDispensations.map((r, i) => (
              <li key={i}>{r}</li>
            ))}
          </ul>
        </div>
      )}
    </>
  );
};
