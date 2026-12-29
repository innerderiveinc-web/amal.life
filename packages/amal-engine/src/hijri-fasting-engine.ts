/**
 * AMAL OS — Islamic Hijri Calendar & Masnoon Fasting Engine
 * 
 * Accurately models the lunar calendar, sacred months (Al-Ashhur al-Hurum),
 * Masnoon fasting days, and prohibited fasting days with classical Fiqh adherence.
 */

export interface HijriDate {
  day: number;
  month: number; // 1 to 12
  year: number;
  monthNameArabic: string;
  monthNameEnglish: string;
  monthNameUrdu: string;
  dayOfWeekArabic: string;
  dayOfWeekEnglish: string;
  dayOfWeekUrdu: string;
  isSacredMonth: boolean; // Al-Ashhur al-Hurum
}

export type FastingCategory = 
  | 'OBLIGATORY'         // Ramadan
  | 'HIGHLY_RECOMMENDED' // Arafah, Ashura, Ayyam al-Bid
  | 'RECOMMENDED'        // Mondays, Thursdays, 6 of Shawwal, 1st 9 of Dhul Hijjah
  | 'PROHIBITED';        // Eid al-Fitr, Eid al-Adha, Days of Tashriq

export interface FastingDayEvaluation {
  isFastingDay: boolean;
  isProhibited: boolean;
  category?: FastingCategory;
  fastNameEnglish?: string;
  fastNameUrdu?: string;
  fastNameArabic?: string;
  virtueDescription?: string;
  hadithReference?: string;
}


export interface IslamicEvent {
  id: string;
  hijriMonth: number; // 1-12
  hijriDayStart: number;
  hijriDayEnd: number; // inclusive; same as start for single-day events
  nameEnglish: string;
  nameUrdu: string;
  nameArabic: string;
  nameRomanUrdu: string;
  descriptionEnglish: string;
  descriptionUrdu: string;
  descriptionRomanUrdu: string;
  /** Scholarly-difference / observance note, where observance differs. */
  observanceNote?: string;
  /** Always true: the Gregorian date depends on local moon sighting. */
  moonSightingDependent: true;
}

export class HijriFastingEngine {
  public static readonly HIJRI_MONTHS = [
    { number: 1, arabic: 'المحرّم', english: 'Muharram', urdu: 'محرم الحرام', sacred: true },
    { number: 2, arabic: 'صفر', english: 'Safar', urdu: 'صفر المظفر', sacred: false },
    { number: 3, arabic: 'ربيع الأول', english: 'Rabi al-Awwal', urdu: 'ربيع الاول', sacred: false },
    { number: 4, arabic: 'ربيع الآخر', english: 'Rabi al-Thani', urdu: 'ربيع الثاني', sacred: false },
    { number: 5, arabic: 'جمادى الأولى', english: 'Jumada al-Ula', urdu: 'جمادی الاول', sacred: false },
    { number: 6, arabic: 'جمادى الآخرة', english: 'Jumada al-Akhirah', urdu: 'جمادی الثانی', sacred: false },
    { number: 7, arabic: 'رجب', english: 'Rajab', urdu: 'رجب المرجب', sacred: true },
    { number: 8, arabic: 'شعبان', english: 'Sha\'ban', urdu: 'شعبان المعظم', sacred: false },
    { number: 9, arabic: 'رمضان', english: 'Ramadan', urdu: 'رمضان المبارک', sacred: false },
    { number: 10, arabic: 'شوّال', english: 'Shawwal', urdu: 'شوال المکرم', sacred: false },
    { number: 11, arabic: 'ذو القعدة', english: 'Dhu al-Qa\'dah', urdu: 'ذی القعدہ', sacred: true },
    { number: 12, arabic: 'ذو الحجة', english: 'Dhu al-Hijjah', urdu: 'ذی الحجہ', sacred: true },
  ];

  /** Islamic events by Hijri month/day. Gregorian dates are moon-sighting dependent. */
  public static readonly ISLAMIC_EVENTS: IslamicEvent[] = [
    {
        "id": "islamic-new-year",
        "hijriMonth": 1,
        "hijriDayStart": 1,
        "hijriDayEnd": 1,
        "nameEnglish": "Islamic New Year (1 Muharram)",
        "nameUrdu": "اسلامی نیا سال (یکم محرم)",
        "nameArabic": "رأس السنة الهجرية",
        "nameRomanUrdu": "Islami Naya Saal (1 Muharram)",
        "descriptionEnglish": "Beginning of the Hijri year and the sacred month of Muharram.",
        "descriptionUrdu": "ہجری سال اور حرمت والے مہینے محرم کا آغاز۔",
        "descriptionRomanUrdu": "Hijri saal aur hurmat wale mahine Muharram ka aaghaz.",
        "moonSightingDependent": true
    },
    {
        "id": "ashura",
        "hijriMonth": 1,
        "hijriDayStart": 9,
        "hijriDayEnd": 10,
        "nameEnglish": "Tasu'a & Ashura (9-10 Muharram)",
        "nameUrdu": "تاسوعا و عاشورا (۹-۱۰ محرم)",
        "nameArabic": "تاسوعاء وعاشوراء",
        "nameRomanUrdu": "Tasua o Ashura (9-10 Muharram)",
        "descriptionEnglish": "Fasting on 9 and 10 Muharram is recommended; Ashura is a day of gratitude and remembrance, including the martyrdom of Sayyiduna Imam Husayn (radiyallahu anhu) at Karbala.",
        "descriptionUrdu": "۹ اور ۱۰ محرم کا روزہ مستحب ہے؛ عاشورا شکر اور یاد کا دن ہے، جس میں سیدنا امام حسین رضی اللہ عنہ کی شہادتِ کربلا بھی شامل ہے۔",
        "descriptionRomanUrdu": "9 aur 10 Muharram ka roza mustahab hai; Ashura shukr aur yaad ka din hai, jis mein Sayyiduna Imam Husayn (radiyallahu anhu) ki shahadat-e-Karbala bhi shamil hai.",
        "moonSightingDependent": true
    },
    {
        "id": "mawlid",
        "hijriMonth": 3,
        "hijriDayStart": 12,
        "hijriDayEnd": 12,
        "nameEnglish": "Mawlid al-Nabi ﷺ (12 Rabi al-Awwal)",
        "nameUrdu": "میلاد النبی ﷺ (۱۲ ربیع الاول)",
        "nameArabic": "المولد النبوي الشريف",
        "nameRomanUrdu": "Milad-un-Nabi ﷺ (12 Rabi al-Awwal)",
        "descriptionEnglish": "Commonly observed date of the birth of the Prophet ﷺ.",
        "descriptionUrdu": "حضور نبی کریم ﷺ کی ولادت کی معروف تاریخ۔",
        "descriptionRomanUrdu": "Huzoor Nabi Kareem ﷺ ki wiladat ki maroof tareekh.",
        "moonSightingDependent": true,
        "observanceNote": "Scholarly difference: scholars differ on the exact birth date and on forms of Mawlid observance; this entry records the commonly observed date without settling that difference."
    },
    {
        "id": "isra-miraj",
        "hijriMonth": 7,
        "hijriDayStart": 27,
        "hijriDayEnd": 27,
        "nameEnglish": "Isra & Mi'raj (commonly 27 Rajab)",
        "nameUrdu": "اسراء و معراج (معروف ۲۷ رجب)",
        "nameArabic": "الإسراء والمعراج",
        "nameRomanUrdu": "Isra o Meraj (maroof 27 Rajab)",
        "descriptionEnglish": "Remembrance of the Night Journey and Ascension of the Prophet ﷺ.",
        "descriptionUrdu": "حضور ﷺ کے سفرِ اسراء و معراج کی یاد۔",
        "descriptionRomanUrdu": "Huzoor ﷺ ke safar-e-Isra o Meraj ki yaad.",
        "moonSightingDependent": true,
        "observanceNote": "Date/observance difference: the exact date of the Isra and Mi'raj is differed upon by scholars; 27 Rajab is the commonly observed date, and special observances on that night are also differed upon."
    },
    {
        "id": "shab-e-barat",
        "hijriMonth": 8,
        "hijriDayStart": 15,
        "hijriDayEnd": 15,
        "nameEnglish": "Shab-e-Barat (15 Sha'ban)",
        "nameUrdu": "شبِ برات (۱۵ شعبان)",
        "nameArabic": "ليلة النصف من شعبان",
        "nameRomanUrdu": "Shab-e-Barat (15 Sha'ban)",
        "descriptionEnglish": "The night of mid-Sha'ban, observed by many with worship, dua and seeking forgiveness.",
        "descriptionUrdu": "نصف شعبان کی رات، جس میں بہت سے لوگ عبادت، دعا اور طلبِ مغفرت کرتے ہیں۔",
        "descriptionRomanUrdu": "Nisf Sha'ban ki raat, jis mein bahut se log ibadat, dua aur talab-e-maghfirat karte hain.",
        "moonSightingDependent": true,
        "observanceNote": "Observance difference: scholars differ on the virtues and specific observances of this night; this entry records the commonly observed date without settling that difference."
    },
    {
        "id": "ramadan-start",
        "hijriMonth": 9,
        "hijriDayStart": 1,
        "hijriDayEnd": 1,
        "nameEnglish": "Ramadan Begins (1 Ramadan)",
        "nameUrdu": "آغازِ رمضان (یکم رمضان)",
        "nameArabic": "بداية شهر رمضان",
        "nameRomanUrdu": "Aaghaz-e-Ramadan (1 Ramadan)",
        "descriptionEnglish": "First fast of Ramadan; the month of fasting, Quran and Taraweeh begins at sunset the evening before.",
        "descriptionUrdu": "رمضان کا پہلا روزہ؛ روزے، قرآن اور تراویح کا مہینہ پچھلی شام غروبِ آفتاب سے شروع ہوتا ہے۔",
        "descriptionRomanUrdu": "Ramadan ka pehla roza; rozon, Quran aur Taraweeh ka mahina pichli sham ghuroob-e-aftab se shuru hota hai.",
        "moonSightingDependent": true
    },
    {
        "id": "laylat-al-qadr",
        "hijriMonth": 9,
        "hijriDayStart": 21,
        "hijriDayEnd": 29,
        "nameEnglish": "Laylat al-Qadr — Odd Nights of Last Ten (21, 23, 25, 27, 29 Ramadan)",
        "nameUrdu": "لیلۃ القدر — آخری عشرے کی طاق راتیں (۲۱، ۲۳، ۲۵، ۲۷، ۲۹ رمضان)",
        "nameArabic": "ليلة القدر في الليالي الوتر من العشر الأواخر",
        "nameRomanUrdu": "Laylat-ul-Qadr — aakhri ashray ki taaq raatein (21, 23, 25, 27, 29 Ramadan)",
        "descriptionEnglish": "Seek Laylat al-Qadr in the odd nights of the last ten nights of Ramadan; its exact night is not fixed to one date.",
        "descriptionUrdu": "لیلۃ القدر کو رمضان کے آخری عشرے کی طاق راتوں میں تلاش کریں؛ اس کی قطعی رات ایک تاریخ پر مقرر نہیں۔",
        "descriptionRomanUrdu": "Laylat-ul-Qadr ko Ramadan ke aakhri ashray ki taaq raaton mein talash karein; is ki qatai raat ek tareekh par muqarrar nahi.",
        "moonSightingDependent": true,
        "observanceNote": "Note: shown across 21-29 Ramadan because the odd nights (21, 23, 25, 27, 29) are sought; no single night is asserted."
    },
    {
        "id": "eid-al-fitr",
        "hijriMonth": 10,
        "hijriDayStart": 1,
        "hijriDayEnd": 1,
        "nameEnglish": "Eid al-Fitr (1 Shawwal)",
        "nameUrdu": "عید الفطر (یکم شوال)",
        "nameArabic": "عيد الفطر",
        "nameRomanUrdu": "Eid-ul-Fitr (1 Shawwal)",
        "descriptionEnglish": "Eid prayer, Sadaqat al-Fitr before the prayer, and celebration after Ramadan. Fasting on this day is prohibited.",
        "descriptionUrdu": "نمازِ عید، نماز سے پہلے صدقۂ فطر، اور رمضان کے بعد خوشی کا دن۔ اس دن روزہ ممنوع ہے۔",
        "descriptionRomanUrdu": "Namaz-e-Eid, namaz se pehle Sadaqa-e-Fitr, aur Ramadan ke baad khushi ka din. Is din roza mamnoo hai.",
        "moonSightingDependent": true
    },
    {
        "id": "shawwal-six",
        "hijriMonth": 10,
        "hijriDayStart": 2,
        "hijriDayEnd": 30,
        "nameEnglish": "Six Fasts of Shawwal (any six days after Eid)",
        "nameUrdu": "شوال کے چھ روزے (عید کے بعد کوئی سے چھ دن)",
        "nameArabic": "صيام ستة أيام من شوال",
        "nameRomanUrdu": "Shawwal ke chhe rozay (Eid ke baad koi se chhe din)",
        "descriptionEnglish": "Whoever fasts Ramadan and then six days of Shawwal, it is as if they fasted the whole year (general attribution: Sahih Muslim). The six may be kept on any days of Shawwal after Eid al-Fitr.",
        "descriptionUrdu": "جو رمضان کے روزے رکھے اور پھر شوال کے چھ روزے رکھے، گویا اس نے سارا سال روزے رکھے (ماخذ: صحیح مسلم)۔ یہ چھ روزے عید الفطر کے بعد شوال کے کسی بھی دنوں میں رکھے جا سکتے ہیں۔",
        "descriptionRomanUrdu": "Jo Ramadan ke rozay rakhe aur phir Shawwal ke chhe rozay rakhe, goya us ne saara saal rozay rakhe (maakhaz: Sahih Muslim). Yeh chhe rozay Eid-ul-Fitr ke baad Shawwal ke kisi bhi dino mein rakhe ja sakte hain.",
        "moonSightingDependent": true
    },
    {
        "id": "day-of-arafah",
        "hijriMonth": 12,
        "hijriDayStart": 9,
        "hijriDayEnd": 9,
        "nameEnglish": "Day of Arafah (9 Dhu al-Hijjah)",
        "nameUrdu": "یومِ عرفہ (۹ ذی الحجہ)",
        "nameArabic": "يوم عرفة",
        "nameRomanUrdu": "Yawm-e-Arafah (9 Dhu al-Hijjah)",
        "descriptionEnglish": "Wuquf at Arafat for pilgrims; fasting is highly recommended for those not performing Hajj.",
        "descriptionUrdu": "حجاج کے لیے وقوفِ عرفات؛ غیر حاجیوں کے لیے روزہ نہایت مستحب ہے۔",
        "descriptionRomanUrdu": "Hujjaj ke liye Wuquf-e-Arafat; ghair-hajiyon ke liye roza nihayat mustahab hai.",
        "moonSightingDependent": true
    },
    {
        "id": "eid-al-adha",
        "hijriMonth": 12,
        "hijriDayStart": 10,
        "hijriDayEnd": 10,
        "nameEnglish": "Eid al-Adha (10 Dhu al-Hijjah)",
        "nameUrdu": "عید الاضحیٰ (۱۰ ذی الحجہ)",
        "nameArabic": "عيد الأضحى",
        "nameRomanUrdu": "Eid-ul-Adha (10 Dhu al-Hijjah)",
        "descriptionEnglish": "Eid prayer and Qurbani (sacrifice). Fasting on this day is prohibited.",
        "descriptionUrdu": "نمازِ عید اور قربانی۔ اس دن روزہ ممنوع ہے۔",
        "descriptionRomanUrdu": "Namaz-e-Eid aur Qurbani. Is din roza mamnoo hai.",
        "moonSightingDependent": true
    },
    {
        "id": "tashriq",
        "hijriMonth": 12,
        "hijriDayStart": 11,
        "hijriDayEnd": 13,
        "nameEnglish": "Days of Tashriq (11-13 Dhu al-Hijjah)",
        "nameUrdu": "ایامِ تشریق (۱۱-۱۳ ذی الحجہ)",
        "nameArabic": "أيام التشريق",
        "nameRomanUrdu": "Ayyam-e-Tashriq (11-13 Dhu al-Hijjah)",
        "descriptionEnglish": "Days of eating, drinking and remembrance of Allah; fasting is prohibited.",
        "descriptionUrdu": "کھانے پینے اور ذکرِ الٰہی کے دن؛ روزہ ممنوع ہے۔",
        "descriptionRomanUrdu": "Khane peene aur zikr-e-Ilahi ke din; roza mamnoo hai.",
        "moonSightingDependent": true
    }
];

  public static readonly WEEKDAYS = [
    { english: 'Sunday', arabic: 'الأحد', urdu: 'اتوار' },
    { english: 'Monday', arabic: 'الإثنين', urdu: 'پیر' },
    { english: 'Tuesday', arabic: 'الثلاثاء', urdu: 'منگل' },
    { english: 'Wednesday', arabic: 'الأربعاء', urdu: 'بدھ' },
    { english: 'Thursday', arabic: 'الخميس', urdu: 'جمعرات' },
    { english: 'Friday', arabic: 'الجمعة', urdu: 'جمعہ' },
    { english: 'Saturday', arabic: 'السبت', urdu: 'ہفتہ' },
  ];

  /**
   * Converts Gregorian date to Hijri date with optional moon-sighting adjustment offset (-2 to +2 days)
   */
  public toHijri(gregorianDate: Date = new Date(), adjustmentDays: number = 0): HijriDate {
    const adjustedTime = new Date(gregorianDate.getTime() + adjustmentDays * 86400000);
    // Moon-sighting offset shifts only the Hijri date; the weekday always
    // comes from the actual Gregorian date (e.g. Tue 29 Dec 2026 stays Tuesday at -1).
    const weekdayIndex = gregorianDate.getDay();
    const weekdayInfo = HijriFastingEngine.WEEKDAYS[weekdayIndex] ?? HijriFastingEngine.WEEKDAYS[0]!;

    // 1. Modern Umm al-Qura calendar standard via Intl (standard across contemporary Islamic world)
    try {
      if (typeof Intl !== 'undefined' && Intl.DateTimeFormat) {
        const formatter = new Intl.DateTimeFormat('en-u-ca-islamic-umalqura-nu-latn', {
          day: 'numeric',
          month: 'numeric',
          year: 'numeric',
        });
        const parts = formatter.formatToParts(adjustedTime);
        let day = 0;
        let month = 0;
        let year = 0;
        for (const p of parts) {
          if (p.type === 'day') day = parseInt(p.value, 10);
          if (p.type === 'month') month = parseInt(p.value, 10);
          if (p.type === 'year') year = parseInt(p.value, 10);
        }
        if (day >= 1 && day <= 30 && month >= 1 && month <= 12 && year > 1000) {
          const monthInfo = HijriFastingEngine.HIJRI_MONTHS[month - 1] ?? HijriFastingEngine.HIJRI_MONTHS[0]!;
          return {
            day,
            month,
            year,
            monthNameArabic: monthInfo.arabic,
            monthNameEnglish: monthInfo.english,
            monthNameUrdu: monthInfo.urdu,
            dayOfWeekArabic: weekdayInfo.arabic,
            dayOfWeekEnglish: weekdayInfo.english,
            dayOfWeekUrdu: weekdayInfo.urdu,
            isSacredMonth: monthInfo.sacred,
          };
        }
      }
    } catch (_) {
      // Fallback to mathematical algorithm below
    }

    // 2. Astronomical Kuwaiti Algorithm approximation (offline mathematical fallback)
    let day = adjustedTime.getDate();
    let month = adjustedTime.getMonth();
    let year = adjustedTime.getFullYear();

    let m = month + 1;
    let y = year;
    if (m < 3) {
      y -= 1;
      m += 12;
    }

    let a = Math.floor(y / 100);
    let b = 2 - a + Math.floor(a / 4);
    if (y < 1583) b = 0;
    if (y === 1582) {
      if (m > 10) b = -10;
      if (m === 10) {
        b = 0;
        if (day > 4) b = -10;
      }
    }

    let jd = Math.floor(365.25 * (y + 4716)) + Math.floor(30.6001 * (m + 1)) + day + b - 1524;

    b = 0;
    if (jd > 2299160) {
      a = Math.floor((jd - 1867216.25) / 36524.25);
      b = 1 + a - Math.floor(a / 4);
    }
    let bb = jd + b + 1524;
    let cc = Math.floor((bb - 122.1) / 365.25);
    let dd = Math.floor(365.25 * cc);
    let ee = Math.floor((bb - dd) / 30.6001);
    day = bb - dd - Math.floor(30.6001 * ee);
    month = ee - 1;
    if (ee > 13) {
      cc += 1;
      month = ee - 13;
    }
    year = cc - 4716;

    let epoch = jd - 1948440 + 10632;
    let n = Math.floor((epoch - 1) / 10631);
    epoch = epoch - 10631 * n + 354;
    let j = (Math.floor((10985 - epoch) / 5316)) * (Math.floor((50 * epoch) / 17719)) +
            (Math.floor(epoch / 5670)) * (Math.floor((43 * epoch) / 15238));
    epoch = epoch - (Math.floor((30 - j) / 15)) * (Math.floor((17719 * j) / 50)) -
            (Math.floor(j / 16)) * (Math.floor((15238 * j) / 43)) + 29;
    
    let hijriMonth = Math.floor((24 * epoch) / 709);
    let hijriDay = epoch - Math.floor((709 * hijriMonth) / 24);
    let hijriYear = 30 * n + j - 30;

    // Note: In Kuwaiti algorithm, hijriMonth is already 1-indexed (1 to 12)
    if (hijriMonth < 1) hijriMonth = 1;
    if (hijriMonth > 12) hijriMonth = 12;

    const monthInfo = HijriFastingEngine.HIJRI_MONTHS[hijriMonth - 1] ?? HijriFastingEngine.HIJRI_MONTHS[0]!;

    return {
      day: hijriDay,
      month: hijriMonth,
      year: hijriYear,
      monthNameArabic: monthInfo.arabic,
      monthNameEnglish: monthInfo.english,
      monthNameUrdu: monthInfo.urdu,
      dayOfWeekArabic: weekdayInfo.arabic,
      dayOfWeekEnglish: weekdayInfo.english,
      dayOfWeekUrdu: weekdayInfo.urdu,
      isSacredMonth: monthInfo.sacred,
    };
  }

  /** All Islamic events (Hijri month/day; moon-sighting dependent). */
  public listIslamicEvents(): IslamicEvent[] {
    return HijriFastingEngine.ISLAMIC_EVENTS;
  }

  /**
   * Events falling on the Hijri date of the given Gregorian date.
   * The moon-sighting offset is applied exactly as in toHijri(), so the
   * events shown always match the Hijri date displayed to the user.
   */
  public getEventsForDate(gregorianDate: Date = new Date(), moonAdjustment: number = 0): IslamicEvent[] {
    const hijri = this.toHijri(gregorianDate, moonAdjustment);
    return HijriFastingEngine.ISLAMIC_EVENTS.filter(
      (e) => e.hijriMonth === hijri.month && hijri.day >= e.hijriDayStart && hijri.day <= e.hijriDayEnd
    );
  }

  /**
   * Evaluates if a given date corresponds to a Masnoon fast or a prohibited day
   */
  public evaluateFasting(gregorianDate: Date = new Date(), moonAdjustment: number = 0): FastingDayEvaluation {
    const hijri = this.toHijri(gregorianDate, moonAdjustment);
    const dayOfWeek = gregorianDate.getDay(); // 0 = Sun, 1 = Mon, 4 = Thu

    // 1. Prohibited Fasting Days
    // Eid al-Fitr (1st Shawwal)
    if (hijri.month === 10 && hijri.day === 1) {
      return {
        isFastingDay: false,
        isProhibited: true,
        category: 'PROHIBITED',
        fastNameEnglish: 'Eid al-Fitr (Fasting Strictly Forbidden)',
        fastNameUrdu: 'عید الفطر (روزہ رکھنا حرام و ممنوع ہے)',
        fastNameArabic: 'يوم عيد الفطر (يحرم صومه)',
        virtueDescription: 'Fasting on both Eid days is forbidden by explicit Prophetic consensus.',
        hadithReference: 'Sahih al-Bukhari #1995, Sahih Muslim #1138',
      };
    }

    // Eid al-Adha (10th Dhu al-Hijjah) & Ayyam al-Tashriq (11th, 12th, 13th Dhu al-Hijjah)
    if (hijri.month === 12 && (hijri.day >= 10 && hijri.day <= 13)) {
      return {
        isFastingDay: false,
        isProhibited: true,
        category: 'PROHIBITED',
        fastNameEnglish: hijri.day === 10 ? 'Eid al-Adha' : 'Ayyam al-Tashriq (Fasting Strictly Forbidden)',
        fastNameUrdu: hijri.day === 10 ? 'عید الاضحیٰ' : 'ایامِ تشریق (روزہ رکھنا حرام و ممنوع ہے)',
        fastNameArabic: 'أيام التشريق وعيد الأضحى',
        virtueDescription: 'The Prophet ﷺ said: "The days of Tashriq are days of eating, drinking, and remembrance of Allah."',
        hadithReference: 'Sahih Muslim #1141',
      };
    }

    // 2. Obligatory: Ramadan
    if (hijri.month === 9) {
      return {
        isFastingDay: true,
        isProhibited: false,
        category: 'OBLIGATORY',
        fastNameEnglish: `Ramadan Fast (Day ${hijri.day})`,
        fastNameUrdu: `رمضان المبارک کا فرض روزہ (دن ${hijri.day})`,
        fastNameArabic: `صيام شهر رمضان المبارك (اليوم ${hijri.day})`,
        virtueDescription: 'Whoever fasts Ramadan out of faith and seeking reward, his previous sins will be forgiven.',
        hadithReference: 'Surah al-Baqarah 2:185, Sahih al-Bukhari #38',
      };
    }

    // 2b. Six fasts of Shawwal (any six days of Shawwal after Eid al-Fitr)
    if (hijri.month === 10 && hijri.day >= 2) {
      return {
        isFastingDay: true,
        isProhibited: false,
        category: 'RECOMMENDED',
        fastNameEnglish: 'Six Fasts of Shawwal (one of the six may be kept today)',
        fastNameUrdu: 'شوال کے چھ روزے (آج ان میں سے ایک رکھا جا سکتا ہے)',
        fastNameArabic: 'صيام ستة أيام من شوال',
        virtueDescription: 'Whoever fasts Ramadan and then follows it with six days of Shawwal, it is as if they fasted the whole year. The six may be kept on any days of Shawwal after Eid al-Fitr, consecutively or separately.',
        hadithReference: 'Sahih Muslim (general attribution; exact number not cited here)',
      };
    }

    // 3. Day of Arafah (9th Dhu al-Hijjah)
    if (hijri.month === 12 && hijri.day === 9) {
      return {
        isFastingDay: true,
        isProhibited: false,
        category: 'HIGHLY_RECOMMENDED',
        fastNameEnglish: 'Day of Arafah (Yawm Arafah)',
        fastNameUrdu: 'یومِ عرفہ کا مبارک روزہ',
        fastNameArabic: 'صيام يوم عرفة',
        virtueDescription: 'The Prophet ﷺ was asked about fasting on the Day of Arafah; he said: "It expiates the sins of the past year and the coming year."',
        hadithReference: 'Sahih Muslim #1162',
      };
    }

    // 4. Ashura (9th, 10th, or 11th Muharram)
    if (hijri.month === 1 && (hijri.day === 9 || hijri.day === 10 || hijri.day === 11)) {
      return {
        isFastingDay: true,
        isProhibited: false,
        category: 'HIGHLY_RECOMMENDED',
        fastNameEnglish: hijri.day === 10 ? 'Day of Ashura (10th Muharram)' : `Ashura Companion Fast (${hijri.day}th Muharram)`,
        fastNameUrdu: hijri.day === 10 ? 'یومِ عاشوراء کا روزہ (۱۰ محرم)' : `عاشوراء کا مسنون ملحقہ روزہ (${hijri.day} محرم)`,
        fastNameArabic: 'صيام يوم عاشوراء وتاسوعاء',
        virtueDescription: 'The Prophet ﷺ said: "Fasting on the day of Ashura expiates the sins of the preceding year."',
        hadithReference: 'Sahih Muslim #1162',
      };
    }

    // 5. Ayyam al-Bid (White Days: 13th, 14th, 15th of any Hijri month)
    if (hijri.day === 13 || hijri.day === 14 || hijri.day === 15) {
      return {
        isFastingDay: true,
        isProhibited: false,
        category: 'HIGHLY_RECOMMENDED',
        fastNameEnglish: `Ayyam al-Bid (White Days - ${hijri.day}th ${hijri.monthNameEnglish})`,
        fastNameUrdu: `ایامِ بیض کا مسنون روزہ (${hijri.day}واں چاند)`,
        fastNameArabic: `صيام الأيام البيض (${hijri.day} ${hijri.monthNameArabic})`,
        virtueDescription: 'The Prophet ﷺ advised fasting three days of every lunar month, which is equivalent to fasting a lifetime.',
        hadithReference: 'Sahih al-Bukhari #1975, Sunan an-Nasa\'i #2418',
      };
    }

    // 6. First 9 Days of Dhu al-Hijjah
    if (hijri.month === 12 && hijri.day <= 9) {
      return {
        isFastingDay: true,
        isProhibited: false,
        category: 'RECOMMENDED',
        fastNameEnglish: `First Ten Days of Dhu al-Hijjah (Day ${hijri.day})`,
        fastNameUrdu: `عشرہ ذی الحجہ کا مسنون نفلی روزہ`,
        fastNameArabic: `صيام العشر الأوائل من ذي الحجة`,
        virtueDescription: 'There are no days in which righteous deeds are more beloved to Allah than these ten days.',
        hadithReference: 'Sahih al-Bukhari #969',
      };
    }

    // 7. Monday or Thursday Sunnah Fasting
    if (dayOfWeek === 1 || dayOfWeek === 4) {
      const dayName = dayOfWeek === 1 ? 'Monday (Al-Ithnayn)' : 'Thursday (Al-Khamis)';
      const dayNameUrdu = dayOfWeek === 1 ? 'پیر کا مسنون روزہ' : 'جمعرات کا مسنون روزہ';
      return {
        isFastingDay: true,
        isProhibited: false,
        category: 'RECOMMENDED',
        fastNameEnglish: `Sunnah of ${dayName}`,
        fastNameUrdu: dayNameUrdu,
        fastNameArabic: dayOfWeek === 1 ? 'صيام يوم الإثنين' : 'صيام يوم الخميس',
        virtueDescription: 'The Messenger of Allah ﷺ said: "Deeds are presented on Mondays and Thursdays, and I love that my deeds be presented while I am fasting."',
        hadithReference: 'Jami\' at-Tirmidhi #747 (Hasan)',
      };
    }

    return {
      isFastingDay: false,
      isProhibited: false,
    };
  }
}

export const hijriFastingEngine = new HijriFastingEngine();
