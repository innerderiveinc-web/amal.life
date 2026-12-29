import React from 'react';
import {
  DetailedZakatCalculationResult,
  shariPdfExportEngine,
  ZakatClearancePayload,
} from '@amal/amal-engine';
import { showAmalToast } from '../Toast';
import { useLanguage } from '../../context/LanguageContext';

export interface ZakatAssessmentSummaryCardProps {
  zakatResult: DetailedZakatCalculationResult;
  currency: string;
  madhhab: 'HANAFI' | 'SHAFI_I' | 'MALIKI' | 'HANBALI';
  setZakatCert: (cert: ZakatClearancePayload | null) => void;
  /** False until gold/silver rates have loaded; verdict, nisab figure
   *  and PDF stay hidden/disabled so a stale threshold is never shown. */
  ratesSettled?: boolean;
  /** Current per-gram rates + standard, so the nisab footnote is always
   *  derived from the rates actually in use (never a stale preset). */
  goldPrice?: number;
  silverPrice?: number;
  nisabStandard?: 'SILVER' | 'GOLD';
  rateSource?: 'live' | 'preset' | 'manual';
  rateSourceLabel?: string | null;
  ratesUpdatedAt?: string | null;
}

export const ZakatAssessmentSummaryCard: React.FC<ZakatAssessmentSummaryCardProps> = ({
  zakatResult,
  currency,
  madhhab,
  setZakatCert,
  ratesSettled = false,
  goldPrice,
  silverPrice,
  nisabStandard = 'SILVER',
  rateSource,
  rateSourceLabel,
  ratesUpdatedAt,
}) => {
  const { t } = useLanguage();
  const nisabGrams = nisabStandard === 'GOLD' ? 87.48 : 612.36;
  const nisabRatePerGram = nisabStandard === 'GOLD' ? goldPrice : silverPrice;
  const derivedNisabFootnote =
    ratesSettled && typeof nisabRatePerGram === 'number' && nisabRatePerGram > 0
      ? t(
          `${nisabStandard === 'GOLD' ? 'Gold' : 'Silver'} nisab: ${nisabGrams}g \u00d7 ${currency} ${nisabRatePerGram.toLocaleString(undefined, { maximumFractionDigits: 2 })}/g = ${currency} ${(nisabGrams * nisabRatePerGram).toLocaleString(undefined, { minimumFractionDigits: 2, maximumFractionDigits: 2 })}.`,
          `${nisabStandard === 'GOLD' ? 'سونے' : 'چاندی'} کا نصاب: ${nisabGrams} گرام \u00d7 ${currency} ${nisabRatePerGram.toLocaleString(undefined, { maximumFractionDigits: 2 })}/گرام = ${currency} ${(nisabGrams * nisabRatePerGram).toLocaleString(undefined, { minimumFractionDigits: 2, maximumFractionDigits: 2 })}۔`,
          `نصاب ${nisabStandard === 'GOLD' ? 'الذهب' : 'الفضة'}: ${nisabGrams} غرام \u00d7 ${currency} ${nisabRatePerGram.toLocaleString(undefined, { maximumFractionDigits: 2 })}/غرام = ${currency} ${(nisabGrams * nisabRatePerGram).toLocaleString(undefined, { minimumFractionDigits: 2, maximumFractionDigits: 2 })}.`,
          `${nisabStandard === 'GOLD' ? 'Sone' : 'Chandi'} ka nisab: ${nisabGrams}g \u00d7 ${currency} ${nisabRatePerGram.toLocaleString(undefined, { maximumFractionDigits: 2 })}/g = ${currency} ${(nisabGrams * nisabRatePerGram).toLocaleString(undefined, { minimumFractionDigits: 2, maximumFractionDigits: 2 })}.`
        )
      : null;
  // The engine's own nisab-basis note is replaced by the derived footnote
  // above; before rates settle it would cite the initial preset rate.
  const visibleMadhhabNotes = (zakatResult.madhhabNotes || []).filter(
    (note) => !/^(Silver|Gold) standard used \(/.test(note)
  );
  const hasInput = zakatResult.totalZakatableAssets > 0;
  const pdfDisabledReason = !ratesSettled
    ? t(
        'Please wait for current gold & silver rates to load before generating the summary.',
        'خلاصہ بنانے سے پہلے موجودہ سونے چاندی کے نرخ لوڈ ہونے کا انتظار کریں۔',
        'يرجى انتظار تحميل أسعار الذهب والفضة الحالية قبل إنشاء الملخص.',
        'Khulasa banane se pehle maujooda rate load hone ka intezar karein.'
      )
    : !hasInput
    ? t(
        'Enter at least one asset amount above to enable the PDF summary.',
        'پی ڈی ایف خلاصہ فعال کرنے کے لیے اوپر کم از کم ایک اثاثے کی رقم درج کریں۔',
        'أدخل مبلغ أصل واحد على الأقل أعلاه لتفعيل ملخص PDF.',
        'PDF khulasa enable karne ke liye upar kam az kam ek asset ki raqam darj karein.'
      )
    : null;

  return (
    <div
      style={{
        backgroundColor: '#FFFFFF',
        borderRadius: 12,
        padding: 24,
        border: '1px solid #E5E7EB',
      }}
    >
      <h2 style={{ fontSize: 17, fontWeight: 700, color: '#1B4332', marginBottom: 16 }}>
        {t(
          'Zakat Estimate (Educational)',
          'زکوٰۃ کا حتمی تخمینہ و وجوب',
          'التقييم الشرعي للزكاة والواجب أداؤه',
          'Zakat Assessment o Wujoob'
        )}
      </h2>

      <div
        style={{
          padding: 16,
          borderRadius: 8,
          backgroundColor: !hasInput ? '#F8FAFC' : zakatResult.isEligibleForZakat ? '#F0FDF4' : '#FEF2F2',
          border: !hasInput ? '1px solid #E2E8F0' : zakatResult.isEligibleForZakat ? '1px solid #86EFAC' : '1px solid #FECACA',
          marginBottom: 20,
        }}
      >
        <div
          style={{
            fontSize: 13,
            color: !hasInput ? '#475569' : zakatResult.isEligibleForZakat ? '#166534' : '#991B1B',
            fontWeight: 700,
          }}
        >
          {!ratesSettled
            ? t('Loading current gold & silver rates — nisab will appear in a moment','موجودہ سونے چاندی کے نرخ لوڈ ہو رہے ہیں — نصاب ابھی ظاہر ہوگا','جارٍ تحميل أسعار الذهب والفضة — سيظهر النصاب بعد لحظات','Maujooda sone chandi ke rate load ho rahe hain — nisab abhi zahir hoga')
            : !hasInput
            ? t('Enter your assets to see an estimate — no verdict yet','اپنے اثاثے درج کریں تاکہ تخمینہ نظر آئے — ابھی کوئی حتمی رائے نہیں','أدخل أصولك لعرض تقدير — لا حكم بعد','Apne asaasay darj karein taake takhmeena nazar aaye — abhi koi hatmi raaye nahi')
            : zakatResult.isEligibleForZakat
            ? t(
                '✓ NISAB EXCEEDED — ZAKAT IS WAJIB (OBLIGATORY)',
                '✓ مال نصاب سے زائد ہے — زکوٰۃ فرض و واجب ہے',
                '✓ بلغ النصاب وحال عليه الحول — الزكاة واجبة شرعاً',
                '✓ Nisab Se Zayd Hai — Zakat Wajib Hai'
              )
            : t(
                '✗ BELOW NISAB — NO ZAKAT DUE',
                '✗ مال نصاب سے کم ہے — فی الحال زکوٰۃ واجب نہیں',
                '✗ دون النصاب — لا تجب الزكاة',
                '✗ Nisab Se Kam Hai — Zakat Wajib Nahi'
              )}
        </div>
        <div style={{ fontSize: 32, fontWeight: 900, color: '#1B4332', marginTop: 8 }}>
          {ratesSettled ? `${currency} ${zakatResult.zakatDue.toLocaleString()}` : '—'}
        </div>
        <div style={{ fontSize: 12, color: '#4B5563', marginTop: 4 }}>
          {ratesSettled
            ? t(
                `2.5% (1/40th) of net wealth above the nisab threshold (${currency} ${zakatResult.nisabValue.toLocaleString()})`,
                `نصاب (${currency} ${zakatResult.nisabValue.toLocaleString()}) سے زائد خالص دولت کا ۲.۵٪ (چالیسواں حصہ)`,
                `٢.٥٪ (ربع العشر) من صافي الثروة البالغة للنصاب (${currency} ${zakatResult.nisabValue.toLocaleString()})`,
                `Nisab (${currency} ${zakatResult.nisabValue.toLocaleString()}) se zayd khalis daulat ka 2.5% (chaliswan hissa)`
              )
            : t(
                'Nisab threshold: loading…',
                'حدِ نصاب: لوڈ ہو رہی ہے…',
                'حد النصاب: جارٍ التحميل…',
                'Nisab ki hadd: load ho rahi hai…'
              )}
          {ratesSettled && rateSourceLabel ? (
            <span style={{ display: 'block', marginTop: 4, color: '#64748B' }}>
              {rateSource === 'preset'
                ? t('Indicative fallback rates — not live. ', 'تخمینی بنیادی نرخ — لائیو نہیں۔ ', 'أسعار تقديرية — ليست مباشرة. ', 'Takhmeeni rate — live nahi. ')
                : ''}
              {t('Source:', 'ماخذ:', 'المصدر:', 'Source:')} {rateSourceLabel}
              {ratesUpdatedAt
                ? ` · ${t('Updated:', 'آخری تازہ کاری:', 'آخر تحديث:', 'Updated:')} ${new Date(ratesUpdatedAt).toLocaleString()}`
                : ''}
            </span>
          ) : null}
        </div>
      </div>

      <div style={{ fontSize: 13, display: 'flex', flexDirection: 'column', gap: 10 }}>
        <div
          style={{
            display: 'flex',
            justifyContent: 'space-between',
            borderBottom: '1px solid #F3F4F6',
            paddingBottom: 6,
          }}
        >
          <span style={{ color: '#6B7280' }}>
            {t('Total Zakatable Assets:', 'کل قابلِ زکوٰۃ اثاثے:', 'إجمالي الأصول الخاضعة للزكاة:', 'Kul Zakatable Asasay:')}
          </span>
          <span style={{ fontWeight: 700 }}>
            {currency} {zakatResult.totalZakatableAssets.toLocaleString()}
          </span>
        </div>
        <div
          style={{
            display: 'flex',
            justifyContent: 'space-between',
            borderBottom: '1px solid #F3F4F6',
            paddingBottom: 6,
          }}
        >
          <span style={{ color: '#6B7280' }}>
            {t('Less Deductible Debts:', 'منہا ہونے والے واجب الادا قرضے:', 'يُخصم: الديون المستحقة:', 'Minha Honay Walay Qarzey:')}
          </span>
          <span style={{ fontWeight: 700, color: '#DC2626' }}>
            - {currency} {zakatResult.totalDeductibleLiabilities.toLocaleString()}
          </span>
        </div>
        <div
          style={{
            display: 'flex',
            justifyContent: 'space-between',
            borderBottom: '1px solid #F3F4F6',
            paddingBottom: 6,
          }}
        >
          <span style={{ color: '#6B7280' }}>
            {t('Net Zakatable Pool:', 'خالص قابلِ زکوٰۃ رقم (وعاء الزکوٰۃ):', 'صافي الوعاء الزكوي الخاضع:', 'Net Zakatable Pool:')}
          </span>
          <span style={{ fontWeight: 800, color: '#1B4332' }}>
            {currency} {zakatResult.netZakatablePool.toLocaleString()}
          </span>
        </div>
      </div>

      {(!ratesSettled || derivedNisabFootnote || visibleMadhhabNotes.length > 0) && (
        <div
          style={{
            marginTop: 20,
            padding: 12,
            borderRadius: 8,
            backgroundColor: '#F9FAFB',
            fontSize: 12,
            color: '#4B5563',
          }}
        >
          {!ratesSettled ? (
            <p style={{ margin: '4px 0' }}>
              •{' '}
              {t(
                'Nisab basis: loading current gold & silver rates\u2026',
                'حدِ نصاب: موجودہ سونے چاندی کے نرخ لوڈ ہو رہے ہیں\u2026',
                'أساس النصاب: جارٍ تحميل أسعار الذهب والفضة الحالية\u2026',
                'Nisab ki buniyad: maujooda sone chandi ke rate load ho rahe hain\u2026'
              )}
            </p>
          ) : (
            <>
              {derivedNisabFootnote ? (
                <p style={{ margin: '4px 0' }}>• {derivedNisabFootnote}</p>
              ) : null}
              {visibleMadhhabNotes.map((note, i) => (
                <p key={i} style={{ margin: '4px 0' }}>
                  • {note}
                </p>
              ))}
            </>
          )}
        </div>
      )}

      <button
        disabled={!hasInput || !ratesSettled}
        title={pdfDisabledReason || undefined}
        aria-describedby={pdfDisabledReason ? 'zakat-pdf-disabled-reason' : undefined}
        onClick={() => {
          if (!hasInput || !ratesSettled) return;
          const cert = shariPdfExportEngine.generateZakatClearance({
            name: 'Seeker of Truth (Abdullah)',
            currency,
            grossAssets: zakatResult.totalZakatableAssets,
            debts: zakatResult.totalDeductibleLiabilities,
            madhhab: madhhab === 'HANAFI' ? 'HANAFI' : 'STANDARD_JUMHUR',
          });
          setZakatCert(cert);
          showAmalToast(
            t(
              'Zakat calculation summary generated — for your records; please confirm with a qualified scholar',
              'زکوٰۃ کے حساب کا خلاصہ تیار ہو گیا — براہ کرم مستند عالم سے تصدیق کریں',
              'تم إنشاء ملخص حساب الزكاة — يرجى التأكد مع عالم مؤهل',
              'Zakat hisaab ka khulasa tayyar ho gaya — mustanad aalim se tasdeeq karein'
            ),
            'success'
          );
        }}
        style={{
          marginTop: 14,
          width: '100%',
          padding: '10px 14px',
          backgroundColor: '#1B4332',
          color: '#FFFFFF',
          border: 'none',
          borderRadius: 8,
          fontWeight: 700,
          fontSize: 13,
          cursor: hasInput && ratesSettled ? 'pointer' : 'not-allowed',
          opacity: hasInput && ratesSettled ? 1 : 0.55,
        }}
      >
        📄{' '}
        {t(
          'Download Zakat Calculation Summary (PDF)',
          'زکوٰۃ کے حساب کا خلاصہ حاصل کریں (پی ڈی ایف)',
          'تنزيل ملخص حساب الزكاة بصيغة PDF',
          'Zakat Hisaab ka Khulasa (PDF) Hasil Karein'
        )}
      </button>
      {pdfDisabledReason ? (
        <p id="zakat-pdf-disabled-reason" style={{ fontSize: 12, color: '#64748B', margin: '8px 0 0', lineHeight: 1.5 }}>
          {pdfDisabledReason}
        </p>
      ) : null}
    </div>
  );
};
