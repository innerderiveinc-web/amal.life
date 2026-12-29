import React from 'react';
import { useLanguage } from '../../context/LanguageContext';
import { SanctuaryBook } from '../../lib/women-sanctuary-data';
import { WOMEN_BOOK_COUNT } from '../../lib/content-counts';

export interface SistersBookCardGridProps {
  isUrdu: boolean;
  filteredBooks: SanctuaryBook[];
  selectedBookCategory: string;
  searchQuery: string;
  setSelectedBookCategory: (cat: string) => void;
  setSearchQuery: (query: string) => void;
  onSelectBook: (book: SanctuaryBook) => void;
  onOpenSanad: (
    title: string,
    author: string,
    hash: string,
    era: string,
    descUrdu: string,
    descEnglish: string,
    consensusUrdu: string
  ) => void;
}

export const SistersBookCardGrid: React.FC<SistersBookCardGridProps> = ({
  isUrdu: propIsUrdu,
  filteredBooks,
  selectedBookCategory,
  searchQuery,
  setSelectedBookCategory,
  setSearchQuery,
  onSelectBook,
  onOpenSanad,
}) => {
  const { t, isUrdu, isArabic, isRomanUrdu } = useLanguage();

  const getCategoryLabel = (book: SanctuaryBook) => {
    if (isArabic) {
      if (book.category === 'fiqh_taharah') return 'الفقه والطهارة';
      if (book.category === 'ummahat_banat') return 'أمهات وبنات الرسول';
      if (book.category === 'sahabiyyat_muhaddithat') return 'الصحابيات والمحدثات';
      if (book.category === 'salihat_tarbiyat') return 'الصالحات والتربية';
    }
    if (isRomanUrdu) {
      if (book.category === 'fiqh_taharah') return 'Ahkam wa Fiqh-e-Niswan';
      if (book.category === 'ummahat_banat') return 'Ummahat wa Banat-e-Rasool';
      if (book.category === 'sahabiyyat_muhaddithat') return 'Uswah-e-Sahabiyyat';
      if (book.category === 'salihat_tarbiyat') return 'Salihat wa Tarbiyat';
    }
    if (isUrdu) return book.categoryLabelUrdu;
    return book.categoryLabelEnglish;
  };

  const getBookTitle = (book: SanctuaryBook) => {
    if (isArabic) return book.titleArabic || book.titleUrdu;
    if (isUrdu) return book.titleUrdu;
    return book.titleEnglish;
  };

  const getBookSubTitle = (book: SanctuaryBook) => {
    if (isArabic || isUrdu) return book.titleEnglish;
    if (isRomanUrdu) return book.titleEnglish;
    return book.titleUrdu;
  };

  const getBookAuthor = (book: SanctuaryBook) => {
    if (isUrdu || isArabic) return book.authorUrdu;
    return book.authorEnglish;
  };

  // Human-readable label for raw data codes (e.g. MAQBOOL_MUTABAR)
  const getSanadGradeLabel = (grade: string) => {
    const known: Record<string, string> = {
      MAQBOOL_MUTABAR: t("Accepted & Trusted (Maqbool o Mu'tabar)", 'مقبول و معتبر', 'مقبول ومعتبر', "Maqbool o Mu'tabar"),
      SAHIH: t('Sahih (Authentic)', 'صحیح و مستند', 'صحيح ومعتمد', 'Sahih o Mustanad'),
      CANONICAL: t('Classical Reference', 'کلاسیکی ماخذ', 'مرجع تراثي', 'Classical Makhaz'),
      SOVEREIGN: t('Trusted Reference', 'معتبر ماخذ', 'مرجع معتبر', "Mu'tabar Makhaz"),
    };
    if (known[grade]) return known[grade];
    return grade
      .toLowerCase()
      .split('_')
      .map((w) => w.charAt(0).toUpperCase() + w.slice(1))
      .join(' ');
  };

  const getBookDesc = (book: SanctuaryBook) => {
    if (isUrdu || isArabic) return book.descriptionUrdu;
    return book.descriptionEnglish;
  };
  return (
    <div>
      {/* Search & Category Filter */}
      <div
        style={{
          backgroundColor: '#FFFFFF',
          borderRadius: 14,
          padding: 16,
          border: '1px solid #E5E7EB',
          marginBottom: 20,
          display: 'flex',
          flexWrap: 'wrap',
          gap: 12,
          justifyContent: 'space-between',
          alignItems: 'center',
        }}
      >
        {/* Category Filter Pills */}
        <div style={{ display: 'flex', flexWrap: 'wrap', gap: 6 }}>
          {[
            {
              id: 'all',
              label: t(`All ${WOMEN_BOOK_COUNT} Books`, `تمام کتب (${WOMEN_BOOK_COUNT})`, `جميع الكتب (${WOMEN_BOOK_COUNT})`, `Tamam Kutub (${WOMEN_BOOK_COUNT})`),
            },
            {
              id: 'fiqh_taharah',
              label: t('Fiqh & Purity (5)', 'احکام و فقہِ نسواں (۵)', 'الفقه والطهارة (٥)', 'Ahkam wa Fiqh-e-Niswan (5)'),
            },
            {
              id: 'ummahat_banat',
              label: t('Mothers & Daughters (8)', 'امہات و بناتِ رسول (۸)', 'أمهات وبنات الرسول (٨)', 'Ummahat wa Banat-e-Rasool (8)'),
            },
            {
              id: 'sahabiyyat_muhaddithat',
              label: t('Sahabiyyat & Scholars (5)', 'اسوۂ صحابیات (۵)', 'الصحابيات والمحدثات (٥)', 'Uswah-e-Sahabiyyat (5)'),
            },
            {
              id: 'salihat_tarbiyat',
              label: t('Ascetics & Motherhood (3)', 'صالحات و تربیت (۳)', 'الصالحات والتربية (٣)', 'Salihat wa Tarbiyat (3)'),
            },
          ].map((cat) => (
            <button
              key={cat.id}
              onClick={() => setSelectedBookCategory(cat.id)}
              style={{
                padding: '6px 12px',
                borderRadius: 20,
                border:
                  selectedBookCategory === cat.id
                    ? '1px solid #064E3B'
                    : '1px solid #E5E7EB',
                backgroundColor:
                  selectedBookCategory === cat.id ? '#064E3B' : '#F9FAFB',
                color: selectedBookCategory === cat.id ? '#FFFFFF' : '#374151',
                fontSize: 12,
                fontWeight: 600,
                cursor: 'pointer',
              }}
            >
              {cat.label}
            </button>
          ))}
        </div>

        {/* Search Input */}
        <input
          type="text"
          aria-label={t('Search books or authors', 'کتاب یا مصنف تلاش کریں', 'ابحث عن الكتب أو المؤلفين', 'Kitab ya musannif talash karein')}
          placeholder={t(
            'Search books or authors…',
            'کتاب یا مصنف تلاش کریں…',
            'ابحث عن كتاب أو مؤلف…',
            'Kitab ya musannif talash karein…'
          )}
          value={searchQuery}
          onChange={(e) => setSearchQuery(e.target.value)}
          style={{
            padding: '8px 14px',
            borderRadius: 10,
            border: '1px solid #D1D5DB',
            fontSize: 13,
            flex: '1 1 260px',
            minWidth: 0,
            maxWidth: 440,
            width: '100%',
            boxSizing: 'border-box',
          }}
        />
      </div>

      {/* Books Cards Grid */}
      <div
        style={{
          display: 'grid',
          gridTemplateColumns: 'repeat(auto-fill, minmax(340px, 1fr))',
          gap: 16,
        }}
      >
        {filteredBooks.map((book) => (
          <div
            key={book.id}
            style={{
              backgroundColor: '#FFFFFF',
              borderRadius: 14,
              padding: 20,
              border: '1px solid #E5E7EB',
              boxShadow: '0 2px 6px rgba(0,0,0,0.03)',
              display: 'flex',
              flexDirection: 'column',
              justifyContent: 'space-between',
              transition: 'transform 0.15s ease, box-shadow 0.15s ease',
            }}
          >
            <div>
              <div
                style={{
                  display: 'flex',
                  justifyContent: 'space-between',
                  alignItems: 'flex-start',
                  marginBottom: 8,
                }}
              >
                <span
                  style={{
                    backgroundColor: '#FEF3C7',
                    color: '#92400E',
                    padding: '3px 10px',
                    borderRadius: 6,
                    fontSize: 12,
                    fontWeight: 700,
                  }}
                >
                  {getCategoryLabel(book)}
                </span>
                <span
                  style={{
                    backgroundColor: '#ECFDF5',
                    color: '#064E3B',
                    padding: '3px 10px',
                    borderRadius: 6,
                    fontSize: 12,
                    fontWeight: 700,
                  }}
                >
                  {getSanadGradeLabel(book.sanadGrade)}
                </span>
              </div>

              <h3
                style={{
                  margin: '6px 0 2px',
                  fontSize: 20.5,
                  fontWeight: 800,
                  color: '#064E3B',
                  lineHeight: 1.3,
                }}
              >
                {getBookTitle(book)}
              </h3>
              <div
                style={{
                  fontSize: 14,
                  color: '#059669',
                  fontWeight: 700,
                  marginBottom: 6,
                }}
              >
                {getBookSubTitle(book)}
              </div>
              <div
                style={{
                  fontSize: 14,
                  color: '#334155',
                  fontWeight: 600,
                  marginBottom: 10,
                }}
              >
                {getBookAuthor(book)} ({book.authorEra})
              </div>
              <p
                style={{
                  fontSize: 14,
                  color: '#475569',
                  lineHeight: 1.65,
                  marginBottom: 16,
                }}
              >
                {getBookDesc(book)}
              </p>
            </div>

            <div
              style={{
                display: 'flex',
                justifyContent: 'space-between',
                alignItems: 'center',
                borderTop: '1px solid #F3F4F6',
                paddingTop: 12,
              }}
            >
              <button
                onClick={() =>
                  onOpenSanad(
                    book.titleUrdu,
                    book.authorUrdu,
                    book.verificationHash,
                    book.authorEra,
                    book.descriptionUrdu,
                    book.descriptionEnglish,
                    book.scholarlyConsensusUrdu
                  )
                }
                style={{
                  backgroundColor: 'transparent',
                  border: 'none',
                  color: '#059669',
                  fontSize: 12,
                  fontWeight: 700,
                  cursor: 'pointer',
                  display: 'flex',
                  alignItems: 'center',
                  gap: 4,
                }}
              >
                <span>✓</span>
                <span>{t('Sanad', 'مستند سند', 'السند المعتمد', 'Mustanad Sanad')}</span>
              </button>

              <div style={{ display: 'flex', alignItems: 'center', gap: 6 }}>
                {book.pdfUrl && (
                  <a
                    href={book.pdfUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    onClick={(e) => e.stopPropagation()}
                    style={{
                      backgroundColor: '#FEF3C7',
                      color: '#92400E',
                      border: '1px solid #FDE68A',
                      padding: '6px 10px',
                      borderRadius: 8,
                      fontSize: 12,
                      fontWeight: 700,
                      textDecoration: 'none',
                      display: 'flex',
                      alignItems: 'center',
                      gap: 4,
                    }}
                    title={t(
                      'Download Complete PDF',
                      'مکمل پی ڈی ایف ڈاؤن لوڈ کریں',
                      'تحميل الكتاب بصيغة PDF',
                      'Mukammal PDF Download Karein'
                    )}
                  >
                    <span>📥</span>
                    <span>PDF</span>
                  </a>
                )}

                <button
                  onClick={() => onSelectBook(book)}
                  style={{
                    backgroundColor: '#064E3B',
                    color: '#FFFFFF',
                    border: 'none',
                    padding: '6px 14px',
                    borderRadius: 8,
                    fontSize: 13,
                    fontWeight: 700,
                    cursor: 'pointer',
                  }}
                >
                  {t('Study Chapters & Synopsis', 'مطالعۂ ابواب و خلاصہ', 'مطالعة الفصول والخلاصة', 'Abwab o Khulasa ka Mutala')}
                </button>
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};
