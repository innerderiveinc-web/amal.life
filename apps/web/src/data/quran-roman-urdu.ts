/**
 * AMAL OS — QURAN ROMAN TRANSLITERATION & ROMAN URDU TARJUMA
 *
 * Provides two different things, which the UI must never confuse:
 * 1. Roman transliteration of the Arabic (pronunciation / talaffuz
 *    guide). This is NOT a translation (tarjuma nahi hai). For ayahs
 *    outside the curated set below it is generated letter-by-letter
 *    from the Arabic text.
 * 2. Roman Urdu tarjuma (Kanz-ul-Iman rendered in Roman script),
 *    curated for only 84 of the 6,236 ayahs (see
 *    ROMAN_URDU_TARJUMA_AYAH_COUNT). For every other ayah there is
 *    no Roman Urdu tarjuma in the app yet, and the UI says so
 *    honestly instead of presenting transliteration as tarjuma.
 */

export interface RomanAyahData {
  transliteration: string;
  tarjumaRomanUrdu: string;
}

export const VERIFIED_ROMAN_QURAN: Record<string, RomanAyahData> = {
  // =========================================================================
  // SURAH 1: AL-FATIHAH
  // =========================================================================
  '1:1': {
    transliteration: 'Bismillāhir-Raḥmānir-Raḥīm',
    tarjumaRomanUrdu: 'Allah ke naam se shuru jo bahut meharban rehmat wala.',
  },
  '1:2': {
    transliteration: "Al-ḥamdu lillāhi Rabbil-'ālamīn",
    tarjumaRomanUrdu: 'Sab khoobiyan Allah ko jo maalik saare jahaan walon ka.',
  },
  '1:3': {
    transliteration: 'Ar-Raḥmānir-Raḥīm',
    tarjumaRomanUrdu: 'Bahut meharban rehmat wala.',
  },
  '1:4': {
    transliteration: 'Māliki Yawmid-Dīn',
    tarjumaRomanUrdu: 'Roz-e-jaza ka maalik.',
  },
  '1:5': {
    transliteration: "Iyyāka na'budu wa iyyāka nasta'īn",
    tarjumaRomanUrdu: 'Hum tujhi ko poojen aur tujhi se madad chaahein.',
  },
  '1:6': {
    transliteration: 'Ihdinaṣ-ṣirāṭal-mustaqīm',
    tarjumaRomanUrdu: 'Hum ko seedha raasta chala.',
  },
  '1:7': {
    transliteration: "Ṣirāṭalladhīna an'amta 'alayhim ghayril-maghḍūbi 'alayhim wa laḍ-ḍāllīn",
    tarjumaRomanUrdu: 'Raasta un ka jin par Tu ne ehsan kiya, na un ka jin par ghazab hua aur na behke huon ka.',
  },

  // =========================================================================
  // SURAH 2: AL-BAQARAH (KEY SELECTIONS & AYAT AL-KURSI)
  // =========================================================================
  '2:1': {
    transliteration: 'Alif-Lām-Mīm',
    tarjumaRomanUrdu: 'Alif-Lam-Meem (Haqeeqi maani Allah wa Rasool hi ko ma\'loom hain).',
  },
  '2:2': {
    transliteration: 'Dhālikal-kitābu lā rayba fīh, hudal-lil-muttaqīn',
    tarjumaRomanUrdu: 'Woh buland rutba kitaab (Quran) koi shak ki jagah nahi, is mein hidayat hai darr walon ko.',
  },
  '2:3': {
    transliteration: 'Alladhīna yu\'minūna bil-ghaybi wa yuqīmūnaṣ-ṣalāta wa mimmā razaqnāhum yunfiqūn',
    tarjumaRomanUrdu: 'Woh jo be-dekhe imaan laayein aur namaz qaim rakhein aur hamare diye hue mein se kharch karein.',
  },
  '2:255': {
    transliteration: 'Allāhu lā ilāha illā Huwal-Ḥayyul-Qayyūm, lā ta\'khudhuhū sinatuw-wa lā nawm, lahū mā fis-samāwāti wa mā fil-arḍ, man dhalladhī yashfa\'u \'indahū illā bi-idhnih, ya\'lamu mā bayna aydīhim wa mā khalfahum, wa lā yuḥīṭūna bi-shay\'im-min \'ilmihī illā bi-mā shā\', wasi\'a kursiyyuhus-samāwāti wal-arḍ, wa lā ya\'ūduhū ḥifẓuhumā, wa Huwal-\'Aliyyul-\'Aẓīm',
    tarjumaRomanUrdu: 'Allah hai jis ke siwa koi ma\'bood nahi, woh aap zinda auron ka qaaim rakhne wala. Na us ko oongh aaye na neend. Usi ka hai jo kuch aasmanon mein hai aur jo kuch zameen mein. Kaun hai jo us ke yahan sifarish kare be us ke hukm ke. Jaanta hai jo kuch un ke aage hai aur jo kuch un ke peeche, aur woh nahi paate us ke ilm mein se magar jitna woh chaahe. Us ki kursi samaye hue hai aasmanon aur zameen ko, aur us par bhari nahi un ki nigehbani, aur wahi hai buland badai wala.',
  },

  // =========================================================================
  // SURAH 97: AL-QADR
  // =========================================================================
  '97:1': {
    transliteration: "Innā anzalnāhu fī laylatil-qadr",
    tarjumaRomanUrdu: 'Beshak hum ne usey shab-e-qadr mein utaara.',
  },
  '97:2': {
    transliteration: "Wa mā adrāka mā laylatul-qadr",
    tarjumaRomanUrdu: 'Aur tum ne kya jaana kya hai shab-e-qadr.',
  },
  '97:3': {
    transliteration: "Laylatul-qadri khayrum-min alfi shahr",
    tarjumaRomanUrdu: 'Shab-e-qadr hazaar maheeno se behtar hai.',
  },
  '97:4': {
    transliteration: "Tanazzalul-malā'ikatu war-rūḥu fīhā bi-idhni Rabbihim min kulli amr",
    tarjumaRomanUrdu: 'Is mein farishte aur Jibreel utarte hain apne Rab ke hukm se har kaam ke liye.',
  },
  '97:5': {
    transliteration: "Salāmun hiya ḥattā maṭla'il-fajr",
    tarjumaRomanUrdu: 'Woh salamati hai subah chamakne tak.',
  },

  // =========================================================================
  // SURAH 103: AL-ASR
  // =========================================================================
  '103:1': {
    transliteration: "Wal-'aṣr",
    tarjumaRomanUrdu: 'Zamana-e-Mahboob ki qasam.',
  },
  '103:2': {
    transliteration: 'Innal-insāna lafī khusr',
    tarjumaRomanUrdu: 'Beshak aadmi zaroor nuqsan mein hai.',
  },
  '103:3': {
    transliteration: "Illalladhīna āmanū wa 'amiluṣ-ṣāliḥāti wa tawāṣaw bil-ḥaqqi wa tawāṣaw biṣ-ṣabr",
    tarjumaRomanUrdu: 'Magar jo imaan laaye aur achhe kaam kiye aur ek doosre ko haq ki taakeed ki aur ek doosre ko sabr ki wasiyyat ki.',
  },

  // =========================================================================
  // SURAH 107: AL-MA'UN
  // =========================================================================
  '107:1': {
    transliteration: "Ara'aytalladhī yukadhdhibu bid-dīn",
    tarjumaRomanUrdu: 'Bhala dekho to jo jaza ko jhutlata hai.',
  },
  '107:2': {
    transliteration: "Fadhālikalladhī yadu''ul-yatīm",
    tarjumaRomanUrdu: 'To yeh woh hai jo yateem ko dhakke deta hai.',
  },
  '107:3': {
    transliteration: "Wa lā yaḥuḍḍu 'alā ṭa'āmil-miskīn",
    tarjumaRomanUrdu: 'Aur miskeen ko khana dene ki raghbat nahi deta.',
  },
  '107:4': {
    transliteration: 'Fawaylul-lil-muṣallīn',
    tarjumaRomanUrdu: 'To un namaz padhne walon ki kharabi hai.',
  },
  '107:5': {
    transliteration: "Alladhīna hum 'an ṣalātihim sāhūn",
    tarjumaRomanUrdu: 'Jo apni namaz se bhoole baithe hain.',
  },
  '107:6': {
    transliteration: "Alladhīna hum yurā'ūn",
    tarjumaRomanUrdu: 'Woh jo dikhawa karte hain.',
  },
  '107:7': {
    transliteration: "Wa yamna'ūnal-mā'ūn",
    tarjumaRomanUrdu: 'Aur baratne ki cheez maange nahi dete.',
  },

  // =========================================================================
  // SURAH 108: AL-KAWTHAR
  // =========================================================================
  '108:1': {
    transliteration: "Innā a'ṭaynākal-kawthar",
    tarjumaRomanUrdu: 'Aye Mahboob beshak hum ne tumhein be-shumaar khoobiyan ata farmayein.',
  },
  '108:2': {
    transliteration: 'Faṣalli li-Rabbika wan-ḥar',
    tarjumaRomanUrdu: 'To tum apne Rab ke liye namaz padho aur qurbani karo.',
  },
  '108:3': {
    transliteration: 'Inna shāni\'aka huwal-abtar',
    tarjumaRomanUrdu: 'Beshak jo tumhara dushman hai wahi har khair se mehroom hai.',
  },

  // =========================================================================
  // SURAH 109: AL-KAFIRUN
  // =========================================================================
  '109:1': {
    transliteration: "Qul yā ayyuhal-kāfirūn",
    tarjumaRomanUrdu: 'Tum farmao aye kaafiro!',
  },
  '109:2': {
    transliteration: "Lā a'budu mā ta'budūn",
    tarjumaRomanUrdu: 'Main nahi poojta jinhein tum poojte ho.',
  },
  '109:3': {
    transliteration: "Wa lā antum 'ābidūna mā a'bud",
    tarjumaRomanUrdu: 'Aur na tum poojte ho jis ki main ibadat karta hoon.',
  },
  '109:4': {
    transliteration: "Wa lā ana 'ābidum-mā 'abattum",
    tarjumaRomanUrdu: 'Aur na main poojunga jinhein tum ne pooja.',
  },
  '109:5': {
    transliteration: "Wa lā antum 'ābidūna mā a'bud",
    tarjumaRomanUrdu: 'Aur na tum poojo ge jis ki main ibadat karta hoon.',
  },
  '109:6': {
    transliteration: 'Lakum dīnukum wa liya dīn',
    tarjumaRomanUrdu: 'Tumhare liye tumhara deen aur mere liye mera deen.',
  },

  // =========================================================================
  // SURAH 110: AN-NASR
  // =========================================================================
  '110:1': {
    transliteration: "Idhā jā'a naṣrullāhi wal-fatḥ",
    tarjumaRomanUrdu: 'Jab Allah ki madad aur fateh aaye,',
  },
  '110:2': {
    transliteration: "Wa ra'aytan-nāsa yadkhulūna fī dīnillāhi afwājā",
    tarjumaRomanUrdu: 'Aur tum logon ko dekho ke Allah ke deen mein jhoq dar jhoq daakhil hote hain,',
  },
  '110:3': {
    transliteration: 'Fasabbiḥ bi-ḥamdi Rabbika wastaghfirh, innahū kāna tawwābā',
    tarjumaRomanUrdu: 'To apne Rab ki sana karte hue us ki paaki bolo aur us se bakhshish chaaho, beshak woh bahut taubah qabool farmane wala hai.',
  },

  // =========================================================================
  // SURAH 105: AL-FIL
  // =========================================================================
  '105:1': {
    transliteration: "A-lam tara kayfa fa'ala Rabbuka bi-aṣ-ḥābil-fīl",
    tarjumaRomanUrdu: 'Kya tum ne na dekha tumhare Rab ne haathi walon ka kya haal kiya.',
  },
  '105:2': {
    transliteration: 'A-lam yaj\'al kaydahum fī taḍlīl',
    tarjumaRomanUrdu: 'Kya un ka daav tabaahi mein na daala.',
  },
  '105:3': {
    transliteration: "Wa arsala 'alayhim ṭayran abābīl",
    tarjumaRomanUrdu: 'Aur un par parindon ke jhund ke jhund bheje.',
  },
  '105:4': {
    transliteration: 'Tarmīhim bi-ḥijāratim-min sijjīl',
    tarjumaRomanUrdu: 'Ke unhein kankariyon ke pathar maarte the.',
  },
  '105:5': {
    transliteration: "Faja'alahum ka-'aṣfim-ma'kūl",
    tarjumaRomanUrdu: 'To unhein kar daala jaise khaya hua bhoosa.',
  },

  // =========================================================================
  // SURAH 106: QURAYSH
  // =========================================================================
  '106:1': {
    transliteration: 'Li-īlāfi Quraysh',
    tarjumaRomanUrdu: 'Is liye ke Quraish ko maanoos kiya.',
  },
  '106:2': {
    transliteration: 'Īlāfihim riḥlatash-shitā\'i waṣ-ṣayf',
    tarjumaRomanUrdu: 'Unhein sardi aur garmi dono ke kooch se maanoos kiya.',
  },
  '106:3': {
    transliteration: 'Falya\'budū Rabba hādhāl-bayt',
    tarjumaRomanUrdu: 'To unhein chahiye ke is ghar (Kaaba) ke Rab ki ibadat karein.',
  },
  '106:4': {
    transliteration: "Alladhī aṭ'amahum min jū'iw-wa āmanahum min khawf",
    tarjumaRomanUrdu: 'Jis ne unhein bhook mein khana diya aur ek bade khauf se aman bakhshi.',
  },

  // =========================================================================
  // SURAH 112: AL-IKHLAS
  // =========================================================================
  '112:1': {
    transliteration: 'Qul Huwallāhu Aḥad',
    tarjumaRomanUrdu: 'Tum farmao woh Allah hai woh ek hai.',
  },
  '112:2': {
    transliteration: 'Allāhuṣ-Ṣamad',
    tarjumaRomanUrdu: 'Allah be-niyaz hai.',
  },
  '112:3': {
    transliteration: 'Lam yalid wa lam yūlad',
    tarjumaRomanUrdu: 'Na us ki koi aulaad aur na woh kisi se paida hua.',
  },
  '112:4': {
    transliteration: 'Wa lam yakul-lahū kufuwan aḥad',
    tarjumaRomanUrdu: 'Aur na koi us ke jod ka.',
  },

  // =========================================================================
  // SURAH 113: AL-FALAQ
  // =========================================================================
  '113:1': {
    transliteration: "Qul a'ūdhu bi-Rabbil-falaq",
    tarjumaRomanUrdu: 'Tum farmao main us ki panah leta hoon jo subah ka paida karne wala hai.',
  },
  '113:2': {
    transliteration: 'Min sharri mā khalaq',
    tarjumaRomanUrdu: 'Us ki sab makhlooq ki badi se.',
  },
  '113:3': {
    transliteration: 'Wa min sharri ghāsiqin idhā waqab',
    tarjumaRomanUrdu: 'Aur andheri daalne wale ke shar se jab woh doobey.',
  },
  '113:4': {
    transliteration: "Wa min sharrin-naffāthāti fīl-'uqad",
    tarjumaRomanUrdu: 'Aur un auraton ke shar se jo girahon mein phoonkti hain.',
  },
  '113:5': {
    transliteration: 'Wa min sharri ḥāsidin idhā ḥasad',
    tarjumaRomanUrdu: 'Aur hasad karne wale ke shar se jab woh hasad kare.',
  },

  // =========================================================================
  // SURAH 114: AN-NAAS
  // =========================================================================
  '114:1': {
    transliteration: "Qul a'ūdhu bi-Rabbin-nās",
    tarjumaRomanUrdu: 'Tum farmao main us ki panah mein aaya jo sab logon ka Rab.',
  },
  '114:2': {
    transliteration: 'Malikin-nās',
    tarjumaRomanUrdu: 'Sab logon ka badshah.',
  },
  '114:3': {
    transliteration: 'Ilāhin-nās',
    tarjumaRomanUrdu: 'Sab logon ka ma\'bood.',
  },
  '114:4': {
    transliteration: 'Min sharril-waswāsil-khannās',
    tarjumaRomanUrdu: 'Us ke shar se jo dil mein burey khatre daale aur peechey hatey.',
  },
  '114:5': {
    transliteration: 'Alladhī yuwaswisu fī ṣudūrin-nās',
    tarjumaRomanUrdu: 'Woh jo logon ke dilon mein waswase daalta hai.',
  },
  '114:6': {
    transliteration: 'Minal-jinnati wan-nās',
    tarjumaRomanUrdu: 'Jinn aur aadmi.',
  },

  // =========================================================================
  // SURAH 94: ASH-SHARH (AL-INSHIRAH)
  // =========================================================================
  '94:1': {
    transliteration: 'A-lam nashraḥ laka ṣadrak',
    tarjumaRomanUrdu: 'Kya hum ne tumhara seena kushaada na kiya.',
  },
  '94:2': {
    transliteration: "Wa waḍa'nā 'anka wizrak",
    tarjumaRomanUrdu: 'Aur hum ne tum par se tumhara bojh utaar diya.',
  },
  '94:3': {
    transliteration: 'Alladhī anqaḍa ẓahrak',
    tarjumaRomanUrdu: 'Jis ne tumhari peeth par girani daal rakhi thi.',
  },
  '94:4': {
    transliteration: "Wa rafa'nā laka dhikrak",
    tarjumaRomanUrdu: 'Aur hum ne tumhari khaatir tumhara charcha buland kar diya.',
  },
  '94:5': {
    transliteration: "Fa-inna ma'al-'usri yusrā",
    tarjumaRomanUrdu: 'To beshak dushwari ke saath aasani hai.',
  },
  '94:6': {
    transliteration: "Inna ma'al-'usri yusrā",
    tarjumaRomanUrdu: 'Beshak dushwari ke saath aasani hai.',
  },
  '94:7': {
    transliteration: 'Fa-idhā faraghta fanṣab',
    tarjumaRomanUrdu: 'To jab tum farigh ho to mehnat karo (ibadat mein).',
  },
  '94:8': {
    transliteration: 'Wa ilā Rabbika farghab',
    tarjumaRomanUrdu: 'Aur apne Rab hi ki taraf raghbat karo.',
  },

  // =========================================================================
  // SURAH 99: AZ-ZALZALAH
  // =========================================================================
  '99:7': {
    transliteration: "Fa-may-ya'mal mithqāla dharratin khayray-yarah",
    tarjumaRomanUrdu: 'To jo ek zarrah bhar bhalaai kare usey dekhega.',
  },
  '99:8': {
    transliteration: "Wa may-ya'mal mithqāla dharratin sharray-yarah",
    tarjumaRomanUrdu: 'Aur jo ek zarrah bhar buraai kare usey dekhega.',
  },

  // =========================================================================
  // SURAH 102: AT-TAKATHUR
  // =========================================================================
  '102:1': {
    transliteration: 'Alhākumut-takāthur',
    tarjumaRomanUrdu: 'Tumhein ghaafil rakha ziyadati ki talab ne.',
  },
  '102:2': {
    transliteration: 'Ḥattā zurtumul-maqābir',
    tarjumaRomanUrdu: 'Yahan tak ke tum ne qabron ka munh dekha.',
  },
  '102:8': {
    transliteration: "Thumma latus'alunna yawma'idhin 'anin-na'īm",
    tarjumaRomanUrdu: "Phir beshak us din tum se na'ematon ki baabat zaroor poocha jayega.",
  },

  // =========================================================================
  // SURAH 78: AN-NABA
  // =========================================================================
  '78:38': {
    transliteration: "Yawma yaqūmur-rūḥu wal-malā'ikatu ṣaffā, lā yatakallamūna illā man adhina lahur-Raḥmānu wa qāla ṣawābā",
    tarjumaRomanUrdu: "Jis din rooh aur farishte saf baandh kar khade honge, koi na bolega magar jise Rehman ne izn diya aur us ne durust baat kahi.",
  },

  // =========================================================================
  // SURAH 87: AL-A'LA
  // =========================================================================
  '87:14': {
    transliteration: "Qad aflaḥa man tazakkā",
    tarjumaRomanUrdu: "Beshak muraad ko pohncha jo suthra hua.",
  },
  '87:15': {
    transliteration: "Wa dhakarasma Rabbihī faṣallā",
    tarjumaRomanUrdu: "Aur apne Rab ka naam le kar namaz padhi.",
  },

  // =========================================================================
  // SURAH 89: AL-FAJR
  // =========================================================================
  '89:27': {
    transliteration: "Yā ayyatuhan-nafsul-muṭma'innah",
    tarjumaRomanUrdu: "Aye itminan wali jaan!",
  },
  '89:28': {
    transliteration: "Irji'ī ilā Rabbiki rāḍiyatam-marḍiyyah",
    tarjumaRomanUrdu: "Apne Rab ki taraf wapas chal yun ke tu us se raazi woh tujh se raazi.",
  },

  // =========================================================================
  // SURAH 93: AD-DUHA
  // =========================================================================
  '93:3': {
    transliteration: "Mā wadda'aka Rabbuka wa mā qalā",
    tarjumaRomanUrdu: "Tumhare Rab ne tumhein na chhodha aur na na-pasand kiya.",
  },
  '93:4': {
    transliteration: "Wa lal-ākhiratu khayrul-laka minal-ūlā",
    tarjumaRomanUrdu: "Aur beshak pichli tumhare liye pehli se behtar hai.",
  },
  '93:5': {
    transliteration: "Wa lasawfa yu'ṭīka Rabbuka fatarḍā",
    tarjumaRomanUrdu: "Aur beshak qareeb hai ke tumhara Rab tumhein itna dega ke tum raazi ho jao ge.",
  },

  // =========================================================================
  // SURAH 55: AR-RAHMAN
  // =========================================================================
  '55:1': {
    transliteration: 'Ar-Raḥmānu',
    tarjumaRomanUrdu: 'Rehman.',
  },
};

/**
 * Phonetic mapper from Uthmanic Arabic letters to readable Latin Transliteration
 */
const ARABIC_TO_ROMAN_MAP: Record<string, string> = {
  'ا': 'a', 'ٱ': 'a', 'أ': 'a', 'إ': 'i', 'آ': 'ā', 'ء': "'", 'ئ': "'", 'ؤ': "'",
  'ب': 'b', 'ت': 't', 'ث': 'th', 'ج': 'j', 'ح': 'ḥ', 'خ': 'kh',
  'د': 'd', 'ذ': 'dh', 'ر': 'r', 'ز': 'z', 'س': 's', 'ش': 'sh',
  'ص': 'ṣ', 'ض': 'ḍ', 'ط': 'ṭ', 'ظ': 'ẓ', 'ع': "'", 'غ': 'gh',
  'ف': 'f', 'ق': 'q', 'ك': 'k', 'ل': 'l', 'م': 'm', 'ن': 'n',
  'ه': 'h', 'ة': 'h', 'و': 'w', 'ي': 'y', 'ى': 'ā',
  'َ': 'a', 'ُ': 'u', 'ِ': 'i', 'ً': 'an', 'ٌ': 'un', 'ٍ': 'in',
  'ّ': '', 'ْ': '', 'ٰ': 'ā',
};

/**
 * Transliterates Arabic text into readable English/Roman phonetics
 */
export function transliterateArabicToRoman(text: string): string {
  if (!text) return '';
  let out = '';
  for (let i = 0; i < text.length; i++) {
    const ch = text[i];
    if (!ch) continue;
    if (ch === 'ّ') {
      // Shadda: double the preceding consonant (e.g. فَتَرَبَّصُوا -> fatarabbaṣū,
      // not the glitched single-consonant form).
      const prev = out.slice(-1);
      if (prev && !'aeiouāīū '.includes(prev)) {
        out += prev;
      } else if ('aiu'.includes(prev)) {
        // Vowel written before the shadda (e.g. بَّ): duplicate the
        // consonant before that vowel instead.
        const cons = out.slice(-2, -1);
        if (cons && !'aeiouāīū '.includes(cons)) out = out.slice(0, -1) + cons + prev;
      }
      continue;
    }
    if (('َُِ'.includes(ch)) && out.endsWith(ARABIC_TO_ROMAN_MAP[ch] || '')) {
      continue; // vowel already carried by the letter itself (e.g. إِنَّ)
    }
    if (ch === 'ا' && out.endsWith('ū')) {
      continue; // silent alif after plural waw
    }
    if (ch === 'ٰ' && out.endsWith('a')) {
      // Dagger alif lengthens the preceding fatha (e.g. مَٰ -> mā, not maā).
      out = out.slice(0, -1) + 'ā';
      continue;
    }
    if (ch === 'و' && out.endsWith('u')) {
      out = out.slice(0, -1) + 'ū';
      continue;
    }
    if (ch === 'ي' && out.endsWith('i')) {
      out = out.slice(0, -1) + 'ī';
      continue;
    }
    if (ARABIC_TO_ROMAN_MAP[ch] !== undefined) {
      out += ARABIC_TO_ROMAN_MAP[ch];
    } else if (ch === ' ' || ch === '\n' || ch === '\t') {
      out += ' ';
    }
  }
  return out.replace(/\s+/g, ' ').trim();
}

/**
 * Common Urdu word mapping for Roman Urdu Kanz-ul-Iman
 */
const URDU_WORD_MAP: Record<string, string> = {
  'اللہ': 'Allah',
  'کے': 'ke',
  'نام': 'naam',
  'سے': 'se',
  'شروع': 'shuru',
  'جو': 'jo',
  'بہت': 'bahut',
  'مہربان': 'meharban',
  'رحمت': 'rehmat',
  'والا': 'wala',
  'والے': 'wale',
  'والی': 'wali',
  'سب': 'sab',
  'خوبیاں': 'khoobiyan',
  'کو': 'ko',
  'مالک': 'maalik',
  'سارے': 'saare',
  'جہان': 'jahaan',
  'والوں': 'walon',
  'کا': 'ka',
  'کی': 'ki',
  'ہے': 'hai',
  'ہیں': 'hain',
  'ہم': 'hum',
  'تجھی': 'tujhi',
  'پوجیں': 'poojen',
  'اور': 'aur',
  'مدد': 'madad',
  'چاہیں': 'chaahein',
  'سیدھا': 'seedha',
  'راستہ': 'raasta',
  'چلا': 'chala',
  'ان': 'un',
  'جن': 'jin',
  'پر': 'par',
  'تو': 'Tu',
  'نے': 'ne',
  'احسان': 'ehsan',
  'کیا': 'kiya',
  'نہ': 'na',
  'غضب': 'ghazab',
  'ہوا': 'hua',
  'بہکے': 'behke',
  'ہوؤں': 'huon',
  'روز': 'roz',
  'جزا': 'jaza',
  'تم': 'tum',
  'فرماؤ': 'farmao',
  'وہ': 'woh',
  'ایک': 'ek',
  'بے': 'be',
  'نیاز': 'niyaz',
  'نہین': 'nahi',
  'نہیں': 'nahi',
  'کوئی': 'koi',
  'اولاد': 'aulaad',
  'کیسی': 'kisi',
  'پیدا': 'paida',
  'جود': 'jod',
  'جیسا': 'jaisa',
  'زمانہ': 'zamana',
  'محبوب': 'mahboob',
  'قسم': 'qasam',
  'آدمی': 'aadmi',
  'ضرور': 'zaroor',
  'نقصان': 'nuqsan',
  'میں': 'mein',
  'مگر': 'magar',
  'ایمان': 'imaan',
  'لائے': 'laaye',
  'اچھے': 'achhe',
  'کام': 'kaam',
  'کیے': 'kiye',
  'ایک دوسرے': 'ek doosre',
  'حق': 'haq',
  'تاکید': 'taakeed',
  'صبر': 'sabr',
  'وصیت': 'wasiyyat',
  'دیکھو': 'dekho',
  'جھٹلاتا': 'jhutlata',
  'یتیم': 'yateem',
  'دھکے': 'dhakke',
  'دیتا': 'deta',
  'مسکین': 'miskeen',
  'کھانا': 'khana',
  'دینے': 'dene',
  'رغبت': 'raghbat',
  'نماز': 'namaz',
  'پڑھنے': 'padhne',
  'خرابی': 'kharabi',
  'اپنی': 'apni',
  'بھولے': 'bhoole',
  'بیٹھے': 'baithe',
  'دکھاوا': 'dikhawa',
  'کرتے': 'karte',
  'برتنے': 'baratne',
  'چیز': 'cheez',
  'مانگے': 'maange',
  'دیتے': 'dete',
};

/**
 * Converts Urdu Kanz-ul-Iman translation into clean Roman Urdu
 * Strict epistemic guard: Never returns partial/mixed-script corruptions.
 */
export function convertUrduToRomanUrdu(urduText: string): string {
  if (!urduText) return '';
  const words = urduText.split(/\s+/);
  const converted = words.map((w) => {
    // Strip trailing punctuation
    const cleanWord = w.replace(/[۔،؟!()\[\]]/g, '');
    if (URDU_WORD_MAP[cleanWord]) {
      return URDU_WORD_MAP[cleanWord];
    }
    return cleanWord;
  });
  const res = converted.join(' ') + '.';
  // If the result still contains Urdu script, the conversion is incomplete/broken.
  // Return empty string to prevent displaying garbled mixed script.
  if (/[\u0600-\u06FF]/.test(res)) {
    return '';
  }
  return res;
}

/**
 * Number of ayahs with a curated Roman Urdu tarjuma (84 of 6,236).
 * Transliteration (talaffuz) is separate and is not tarjuma.
 */
export const ROMAN_URDU_TARJUMA_AYAH_COUNT =
  Object.keys(VERIFIED_ROMAN_QURAN).length;

export const QURAN_TOTAL_AYAHS = 6236;

/** True only when a curated Roman Urdu tarjuma exists for this ayah. */
export function hasRomanUrduTarjuma(
  surahNumber: number,
  ayahNumber: number
): boolean {
  return Boolean(
    VERIFIED_ROMAN_QURAN[`${surahNumber}:${ayahNumber}`]?.tarjumaRomanUrdu
  );
}

/**
 * Get Roman transliteration (pronunciation only, not tarjuma) for an Ayah
 */
export function getAyahRomanTransliteration(
  surahNumber: number,
  ayahNumber: number,
  fallbackArabic?: string
): string {
  const key = `${surahNumber}:${ayahNumber}`;
  if (VERIFIED_ROMAN_QURAN[key]?.transliteration) {
    return VERIFIED_ROMAN_QURAN[key].transliteration;
  }
  if (fallbackArabic) {
    const roman = transliterateArabicToRoman(fallbackArabic);
    // If it still has Arabic characters, reject
    if (/[\u0600-\u06FF]/.test(roman)) return '';
    return roman;
  }
  return '';
}

/**
 * Get curated Roman Urdu Tarjuma (Kanz-ul-Iman in Roman script) for
 * an Ayah. Returns '' when no curated tarjuma exists for the ayah
 * (only 84 of 6,236 ayahs have one); transliteration is never
 * returned here as a substitute for tarjuma.
 */
export function getAyahRomanUrduTarjuma(
  surahNumber: number,
  ayahNumber: number,
  fallbackUrdu?: string
): string {
  const key = `${surahNumber}:${ayahNumber}`;
  if (VERIFIED_ROMAN_QURAN[key]?.tarjumaRomanUrdu) {
    return VERIFIED_ROMAN_QURAN[key].tarjumaRomanUrdu;
  }
  if (fallbackUrdu) {
    return convertUrduToRomanUrdu(fallbackUrdu);
  }
  return '';
}
