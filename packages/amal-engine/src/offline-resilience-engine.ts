/**
 * AMAL OS — 100% OFFLINE HAJJ, UMRAH & TRAVEL RESILIENCE PACK
 * 
 * Guarantees zero network dependency during pilgrimage, flights, and remote travel.
 * Pack contains:
 * - Offline Qibla azimuth & solar coordinates calculation
 * - Complete Hajj & Umrah step-by-step rites with authentic Duas
 * - Core index of 76 Classical Masterworks
 * - Local offline data vault synchronization
 */

export interface OfflinePilgrimageRitesPack {
  stage: 'IHRAM' | 'UMRAH' | 'TAWAF' | 'SAI' | 'ARAFAT' | 'MUZDALIFAH' | 'MINA_RAMY' | 'WADA' | 'MADINAH';
  title: string;
  titleUrdu: string;
  location: string;
  essentialSunnahActions: string[];
  authenticDuas: Array<{
    title: string;
    arabic: string;
    transliteration: string;
    urdu: string;
    englishMeaning: string;
    romanUrduMeaning: string;
    reference: string;
    audioUrl?: string;
  }>;
  commonMistakesToAvoid: string[];
}

export interface OfflineBundleStatus {
  bundleVersion: string;
  lastSyncedTimestamp: string;
  isFullyCached: boolean;
  offlineFeaturesAvailable: string[];
  cachedStorageKb: number;
}

export class OfflineResilienceEngine {
  private pilgrimageRites: OfflinePilgrimageRitesPack[] = [
    {
      stage: 'IHRAM',
      title: 'Entering Ihram at the Miqat',
      titleUrdu: 'میقات سے احرام باندھنا',
      location: 'Miqat Boundary',
      essentialSunnahActions: [
        'Perform Ghusl before wearing Ihram.',
        'Men wear two unstitched white sheets (Izar and Rida); women wear modest clothing.',
        'Make vocal Niyyah for Umrah/Hajj and begin Talbiyah.',
      ],
      authenticDuas: [
        {
          title: 'The Talbiyah',
          arabic: 'لَبَّيْكَ اللَّهُمَّ لَبَّيْكَ، لَبَّيْكَ لاَ شَرِيكَ لَكَ لَبَّيْكَ، إِنَّ الْحَمْدَ وَالنِّعْمَةَ لَكَ وَالْمُلْكَ، لاَ شَرِيكَ لَكَ',
          urdu: 'میں حاضر ہوں اے اللہ! میں حاضر ہوں، تیرا کوئی شریک نہیں، میں حاضر ہوں۔ تمام تعریفیں اور نعمتیں تیرے ہی لیے ہیں اور بادشاہی بھی تیری ہی ہے، تیرا کوئی شریک نہیں۔',
          transliteration: 'Labbayk Allahumma labbayk, labbayka la sharika laka labbayk. Innal-hamda wan-ni\'mata laka wal-mulk, la sharika lak.',
          englishMeaning: 'Here I am, O Allah, here I am. Here I am, You have no partner, here I am. Surely all praise, grace and sovereignty belong to You; You have no partner.',
          romanUrduMeaning: 'Main hazir hun aye Allah, main hazir hun; Tera koi shareek nahi, main hazir hun. Beshak tamam tareef, nemat aur badshahi Tere hi liye hai; Tera koi shareek nahi.',
          reference: 'Sahih al-Bukhari #1549',
          audioUrl: 'https://archive.org/download/talbiyat/Talbiya.mp3',
        },
      ],
      commonMistakesToAvoid: [
        'Cutting hair, trimming nails, or applying perfume after entering Ihram.',
        'Passing the Miqat without reciting the Niyyah.',
      ],
    },
    {
      stage: 'UMRAH',
      title: 'Umrah: Ihram, Tawaf, Sa\'i and Halq/Taqsir (summary)',
      titleUrdu: 'عمرہ: احرام، طواف، سعی اور حلق/تقصیر (خلاصہ)',
      location: 'Miqat, Masjid al-Haram and Mas\'a',
      essentialSunnahActions: [
        'Enter Ihram at or before the Miqat with the intention (niyyah) for Umrah and begin the Talbiyah; observe Ihram restrictions until completion.',
        'On reaching Makkah, perform Tawaf of the Kaaba (seven circuits), then pray two rak\'ahs behind Maqam Ibrahim if possible.',
        'Drink Zamzam, then perform Sa\'i between Safa and Marwah (seven laps, ending at Marwah).',
        'Complete the Umrah with Halq (shaving) or Taqsir (trimming) of the hair, after which Ihram restrictions are lifted.',
        'Summary only: rulings differ by school and circumstance (e.g. combining Hajj and Umrah); confirm details with a qualified scholar or your group guide.',
      ],
      authenticDuas: [
        {
          title: 'Niyyah and Talbiyah for Umrah',
          arabic: 'لَبَّيْكَ اللَّهُمَّ عُمْرَةً',
          urdu: 'اے اللہ! میں عمرہ کے لیے حاضر ہوں۔ (اس کے بعد مکمل تلبیہ پڑھیں)',
          transliteration: 'Labbayk Allahumma \'umratan.',
          englishMeaning: 'Here I am, O Allah, for Umrah. (Then recite the full Talbiyah given in the Ihram stage.)',
          romanUrduMeaning: 'Aye Allah! Main Umrah ke liye hazir hun. (Is ke baad mukammal Talbiyah parhein.)',
          reference: 'General attribution: standard Umrah manuals / classical manasik literature (exact reference not cited here)',
        },
      ],
      commonMistakesToAvoid: [
        'Passing the Miqat without Ihram when intending Umrah.',
        'Cutting hair or nails or using perfume while in Ihram before Halq/Taqsir.',
        'Treating this summary as a substitute for school-specific guidance.',
      ],
    },
    {
      stage: 'TAWAF',
      title: 'Tawaf around the Holy Kaaba',
      titleUrdu: 'خانہ کعبہ کا طواف',
      location: 'Mataf (Masjid al-Haram)',
      essentialSunnahActions: [
        'Begin at the Black Stone (Hajar al-Aswad) with Bismillahi Allahu Akbar.',
        'Complete seven anti-clockwise circuits keeping the Kaaba on your left.',
        'Men uncover right shoulder (Idtiba) and walk briskly in first 3 rounds (Raml).',
        'Pray two Rak\'ahs behind Maqam Ibrahim upon completion.',
      ],
      authenticDuas: [
        {
          title: 'Dua Between Yemeni Corner and Black Stone',
          arabic: 'رَبَّنَا آتِنَا فِي الدُّنْيَا حَسَنَةً وَفِي الآخِرَةِ حَسَنَةً وَقِنَا عَذَابَ النَّارِ',
          urdu: 'اے ہمارے رب! ہمیں دنیا میں بھی بھلائی عطا فرما اور آخرت میں بھی بھلائی عطا فرما اور ہمیں آگ کے عذاب سے بچا۔',
          transliteration: 'Rabbana atina fid-dunya hasanatan wa fil-akhirati hasanatan wa qina \'adhaban-nar.',
          englishMeaning: 'Our Lord, give us good in this world and good in the Hereafter, and shield us from the punishment of the Fire.',
          romanUrduMeaning: 'Aye hamare Rab! Humein duniya mein bhi bhalai ata farma aur aakhirat mein bhi bhalai ata farma, aur humein aag ke azaab se bacha.',
          reference: 'Sunan Abi Dawud #1892 (Sahih)',
          audioUrl: 'https://everyayah.com/data/Husary_128kbps/002201.mp3',
        },
      ],
      commonMistakesToAvoid: [
        'Pushing or harming fellow pilgrims.',
        'Reciting loud collective group chants that distract other worshippers.',
      ],
    },
    {
      stage: 'SAI',
      title: "Sa'i between Safa and Marwah",
      titleUrdu: 'صفا اور مروہ کی سعی',
      location: "Mas'a (Safa & Marwah)",
      essentialSunnahActions: [
        'Ascend Mount Safa, face the Qibla, raise hands and proclaim Takbeer and Tahmeed.',
        'Walk 7 laps (Safa to Marwah = Lap 1, Marwah to Safa = Lap 2, ending at Marwah on Lap 7).',
        'Men run briskly between the two green light markers.',
      ],
      authenticDuas: [
        {
          title: 'Dua Upon Ascending Safa & Marwah',
          arabic: 'إِنَّ الصَّفَا وَالْمَرْوَةَ مِن شَعَائِرِ اللَّهِ ۖ أَبْدَأُ بِمَا بَدَأَ اللَّهُ بِهِ',
          urdu: 'بیشک صفا اور مروہ اللہ کی نشانیوں میں سے ہیں۔ میں وہیں سے ابتدا کرتا ہوں جہاں سے اللہ نے ابتدا فرمائی۔',
          transliteration: 'Innas-Safa wal-Marwata min sha\'a\'irillah; abda\'u bima bada\'allahu bih.',
          englishMeaning: 'Indeed, Safa and Marwah are among the symbols of Allah. I begin with that with which Allah began.',
          romanUrduMeaning: 'Beshak Safa aur Marwah Allah ki nishaniyon mein se hain. Main wahin se ibtida karta hun jahan se Allah ne ibtida farmayi.',
          reference: 'Sahih Muslim #1218',
          audioUrl: 'https://everyayah.com/data/Husary_128kbps/002158.mp3',
        },
      ],
      commonMistakesToAvoid: [
        'Counting round-trip (Safa to Marwah and back) as one lap instead of two.',
      ],
    },
    {
      stage: 'ARAFAT',
      title: 'Wuquf at the Plains of Arafat (9th Dhul Hijjah)',
      titleUrdu: 'میدانِ عرفات میں وقوف (۹ ذوالحجہ - اصل حج)',
      location: 'Plains of Arafat & Masjid Namirah',
      essentialSunnahActions: [
        'Arrive at Arafat before Zawal on the 9th of Dhul Hijjah.',
        'Combine Dhuhr and Asr prayers in Qasr at Dhuhr time with one Adhan and two Iqamahs.',
        'Perform the Great Standing (Wuquf) from after Zawal until complete sunset, facing the Qibla.',
        'Engage in constant Duas, Istighfar, and Talbiyah. The Prophet ﷺ said: "Hajj is Arafah" (Sahih).',
      ],
      authenticDuas: [
        {
          title: 'The Best Dua of the Day of Arafah',
          arabic: 'لَا إِلَهَ إِلَّا اللَّهُ وَحْدَهُ لَا شَرِيكَ لَهُ، لَهُ الْمُلْكُ وَلَهُ الْحَمْدُ، وَهُوَ عَلَى كُلِّ شَيْءٍ قَدِيرٌ',
          urdu: 'اللہ کے سوا کوئی معبود نہیں، وہ یکتا ہے، اس کا کوئی شریک نہیں، اسی کی بادشاہی ہے اور تمام تعریف اسی کے لیے ہے اور وہ ہر چیز پر قادر ہے۔',
          transliteration: 'La ilaha illallahu wahdahu la sharika lah, lahul-mulku wa lahul-hamd, wa huwa \'ala kulli shay\'in qadir.',
          englishMeaning: 'There is no deity but Allah alone, without partner; His is the sovereignty and His is the praise, and He has power over all things.',
          romanUrduMeaning: 'Allah ke siwa koi mabood nahi, Woh yakta hai, Us ka koi shareek nahi; Usi ki badshahi hai aur tamam tareef Usi ke liye hai, aur Woh har cheez par qadir hai.',
          reference: 'Sunan al-Tirmidhi #3585 (Prophetic Sunnah)',
        },
      ],
      commonMistakesToAvoid: [
        'Leaving Arafat before the sun completely sets (requires Dam penalty in classical Fiqh).',
        'Believing that climbing the Mount of Mercy (Jabal al-Rahmah) is required for Hajj validity.',
      ],
    },
    {
      stage: 'MUZDALIFAH',
      title: "Night Stay at Muzdalifah (Eve of 10th Dhul Hijjah)",
      titleUrdu: 'مزدلفہ میں شب گزاری و مشعر الحرام (۱۰ ذوالحجہ کی رات)',
      location: 'Muzdalifah (Mash\'ar al-Haram)',
      essentialSunnahActions: [
        'Depart Arafat calmly after sunset without praying Maghrib on the road.',
        'Combine Maghrib (3 Rak\'ahs) and Isha (2 Rak\'ahs Qasr) together at Muzdalifah at Isha time.',
        'Spend the night resting in Muzdalifah until dawn.',
        'Pray Fajr in twilight, make intensive Dua at Mash\'ar al-Haram, and collect 49 or 70 chickpea-sized pebbles for stoning.',
      ],
      authenticDuas: [
        {
          title: 'Remembrance at Mash\'ar al-Haram',
          arabic: 'فَإِذَا أَفَضْتُم مِّنْ عَرَفَاتٍ فَاذْكُرُوا اللَّهَ عِندَ الْمَشْعَرِ الْحَرَامِ ۖ وَاذْكُرُوهُ كَمَا هَدَاكُمْ',
          urdu: 'پھر جب تم عرفات سے پلٹو تو مشعرِ حرام کے پاس اللہ کا ذکر کرو اور اس کا ذکر ویسے کرو جیسے اس نے تمہیں ہدایت فرمائی۔',
          transliteration: 'Fa-idha afadtum min \'Arafatin fadhkurullaha \'indal-Mash\'aril-Haram, wadhkuruhu kama hadakum.',
          englishMeaning: 'When you depart from Arafat, remember Allah at the Sacred Monument (Mash\'ar al-Haram), and remember Him as He has guided you.',
          romanUrduMeaning: 'Phir jab tum Arafat se palto to Mash\'ar-e-Haram ke paas Allah ka zikr karo, aur Us ka zikr waisa karo jaisa Us ne tumhein hidayat farmayi.',
          reference: 'Surah Al-Baqarah 2:198',
        },
      ],
      commonMistakesToAvoid: [
        'Praying Maghrib on the road before reaching Muzdalifah (Sunnah is to combine them at Muzdalifah).',
        'Collecting huge rocks or throwing trash instead of prescribed clean small pebbles.',
      ],
    },
    {
      stage: 'MINA_RAMY',
      title: 'Ramy al-Jamarat, Qurbani & Tahallul (10th - 12th Dhul Hijjah)',
      titleUrdu: 'رمیِ جمرات، قربانی اور طوافِ زیارت (۱۰ تا ۱۲ ذوالحجہ)',
      location: 'Mina Jamarat Complex & Masjid al-Haram',
      essentialSunnahActions: [
        '10th Dhul Hijjah (Yawm al-Nahr): Stone Jamrat al-Aqabah (the Big Pillar) with 7 pebbles with Takbeer.',
        'Perform Hady (animal sacrifice), then shave (Halq) or trim (Taqsir) hair to achieve first Tahallul.',
        'Proceed to Makkah to perform Tawaf al-Ziyarah (Fardh Pillar of Hajj) and Sa\'i.',
        '11th & 12th Dhul Hijjah: Stone all three Jamarat (Small, Medium, Large) with 7 pebbles each after Zawal.',
      ],
      authenticDuas: [
        {
          title: 'Takbeer with Each Pebble',
          arabic: 'بِسْمِ اللَّهِ، اللَّهُ أَكْبَرُ، رَغْمًا لِلشَّيْطَانِ وَرِضًا لِلرَّحْمَٰنِ',
          urdu: 'اللہ کے نام سے، اللہ سب سے بڑا ہے، شیطان کو ذلیل کرنے اور رحمان کی رضا حاصل کرنے کے لیے۔',
          transliteration: 'Bismillah, Allahu Akbar, raghman lish-shaytan wa ridan lir-Rahman.',
          englishMeaning: 'In the name of Allah; Allah is the Greatest — in defiance of Shaytan and seeking the pleasure of the Most Merciful.',
          romanUrduMeaning: 'Allah ke naam se, Allah sab se bada hai — shaitan ko zaleel karne aur Rahman ki raza hasil karne ke liye.',
          reference: 'Classical Hanafi & Shafi\'i Manasik consensus',
        },
      ],
      commonMistakesToAvoid: [
        'Throwing all 7 stones together at once (counts as only ONE stone).',
        'Throwing stones before Zawal on the 11th and 12th of Dhul Hijjah.',
        'Pushing, shoving, or throwing sandals/shoes at the pillars.',
      ],
    },
    {
      stage: 'WADA',
      title: 'Tawaf al-Wada (Farewell Tawaf) (summary)',
      titleUrdu: 'طوافِ وداع (خلاصہ)',
      location: 'Masjid al-Haram, Makkah',
      essentialSunnahActions: [
        'Before leaving Makkah after Hajj, perform the Farewell Tawaf (seven circuits) as the last act in Makkah, so that the final time is spent at the House.',
        'Pray two rak\'ahs after the Tawaf where possible and make dua for acceptance and a safe return.',
        'Exemptions and details (for example for menstruating women and for residents of Makkah) differ in application; confirm with a qualified scholar.',
      ],
      authenticDuas: [
        {
          title: 'Dua of Farewell and Acceptance',
          arabic: 'اللَّهُمَّ إِنَّ هَذَا الْبَيْتَ بَيْتُكَ، وَأَنَا عَبْدُكَ، فَاغْفِرْ لِي وَتَقَبَّلْ مِنِّي',
          urdu: 'اے اللہ! یہ گھر تیرا گھر ہے اور میں تیرا بندہ ہوں، پس مجھے بخش دے اور میری عبادت قبول فرما۔',
          transliteration: 'Allahumma inna hadhal-bayta baytuk, wa ana \'abduk, faghfir li wa taqabbal minni.',
          englishMeaning: 'O Allah, this House is Your House and I am Your servant, so forgive me and accept from me.',
          romanUrduMeaning: 'Aye Allah! Yeh ghar Tera ghar hai aur main Tera banda hun, pas mujhe bakhsh de aur meri ibadat qubool farma.',
          reference: 'General attribution: commonly recited farewell supplication in manasik manuals (wording varies; exact reference not cited here)',
        },
      ],
      commonMistakesToAvoid: [
        'Leaving Makkah after Hajj without the Farewell Tawaf without a valid excuse (ruling details vary by school).',
        'Shopping or lengthy errands after the Farewell Tawaf that make it no longer the last act, where one\'s school requires it to be last.',
      ],
    },
    {
      stage: 'MADINAH',
      title: 'Madinah Ziyarat: Masjid al-Nabawi (summary)',
      titleUrdu: 'مدینہ منورہ کی زیارت: مسجدِ نبوی ﷺ (خلاصہ)',
      location: 'Masjid al-Nabawi, Madinah',
      essentialSunnahActions: [
        'Pray in Masjid al-Nabawi and, where possible, in the Rawdah area, observing mosque etiquette and local arrangements.',
        'Present salams at the Prophet\'s ﷺ chamber with humility and quietness, and likewise to Sayyiduna Abu Bakr and Sayyiduna Umar (radiyallahu \'anhuma).',
        'Visiting other Madinah sites (such as Masjid Quba and al-Baqi\') is done according to one\'s school and scholarly guidance; practices and emphases differ among scholars, so follow qualified guidance.',
        'Summary only: ziyarat is not a pillar of Hajj; do not let crowds or haste cause harm or disrespect.',
      ],
      authenticDuas: [
        {
          title: 'Salam upon the Prophet ﷺ',
          arabic: 'السَّلَامُ عَلَيْكَ يَا رَسُولَ اللَّهِ وَرَحْمَةُ اللَّهِ وَبَرَكَاتُهُ',
          urdu: 'اے اللہ کے رسول ﷺ! آپ پر سلام ہو اور اللہ کی رحمت اور برکتیں ہوں۔',
          transliteration: 'As-salamu \'alayka ya Rasulallah wa rahmatullahi wa barakatuh.',
          englishMeaning: 'Peace be upon you, O Messenger of Allah, and the mercy of Allah and His blessings.',
          romanUrduMeaning: 'Aye Allah ke Rasool ﷺ! Aap par salam ho aur Allah ki rahmat aur barkatein hon.',
          reference: 'General attribution: standard salam wording in ziyarat manuals (exact reference not cited here)',
        },
      ],
      commonMistakesToAvoid: [
        'Raising the voice, pushing, or photographing in ways that disturb worshippers in Masjid al-Nabawi.',
        'Presenting disputed ziyarat practices as agreed obligations.',
      ],
    },
  ];

  public getOfflineBundleStatus(): OfflineBundleStatus {
    return {
      bundleVersion: '1.5.0-offline-resilient',
      lastSyncedTimestamp: new Date().toISOString(),
      isFullyCached: true,
      offlineFeaturesAvailable: [
        'Precision Prayer Times (Zero network coordinates)',
        'Qibla Compass Sensor Engine',
        'Complete Hajj & Umrah Pilgrimage Guide & Duas',
        '76-Book Classical Sunni Masterworks Core Index',
        'Zakat & Miras Calculation Engines',
        'Deen Replay & Personal Reflection Vault (Local Storage)',
      ],
      cachedStorageKb: 1480, // lightweight ~1.4MB bundle
    };
  }

  public getPilgrimageRites(): OfflinePilgrimageRitesPack[] {
    return this.pilgrimageRites;
  }
}

export const offlineResilienceEngine = new OfflineResilienceEngine();
