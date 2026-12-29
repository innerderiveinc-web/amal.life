import React, { useState, useEffect, useMemo, useRef } from 'react';
import Head from 'next/head';
import Link from 'next/link';
import { Navigation } from '../components/Navigation';
import { AmalTheme } from '@amal/ui';
import { useLanguage } from '../context/LanguageContext';
import { showAmalToast } from '../components/Toast';
import { AmalApiClient } from '../lib/api';

// -------------------------------------------------------------
// 1. DATA DEFINITIONS: HEART DISEASES & CLASSICAL REMEDIES
// -------------------------------------------------------------
interface HeartDisease {
  id: string;
  icon: string;
  titleEnglish: string;
  titleUrdu: string;
  titleArabic: string;
  titleRoman: string;
  symptomEnglish: string;
  symptomUrdu: string;
  symptomArabic: string;
  symptomRoman: string;
  classicalRoot: string;
  classicalBook: string;
  cureStep1English: string;
  cureStep1Urdu: string;
  cureStep1Roman: string;
  cureStep2English: string;
  cureStep2Urdu: string;
  cureStep2Roman: string;
  cureStep3English: string;
  cureStep3Urdu: string;
  cureStep3Roman: string;
  hadithOrAyah: string;
  hadithOrAyahRef: string;
}

const HEART_DISEASES: HeartDisease[] = [
  {
    id: 'hasad',
    icon: '🔥',
    titleEnglish: 'Destructive Envy & Comparison (Hasad)',
    titleUrdu: 'حسد اور جلن (دوسروں کی نعمتوں پر بے چینی)',
    titleArabic: 'الحسد وتمني زوال النعمة',
    titleRoman: 'Hasad aur Jalan (Comparison)',
    symptomEnglish: 'Feeling bitter, resentful, or depressed when observing colleagues, peers, or relatives enjoying wealth, status, or success.',
    symptomUrdu: 'کسی عزیز، ساتھی یا دوست کی ترقی، دولت یا خوشی دیکھ کر دل میں جلن ہونا اور یہ چاہنا کہ اس سے یہ نعمت چھن جائے۔',
    symptomArabic: 'ضيق الصدر عند رؤية نعم الله على عباده وتمني زوالها.',
    symptomRoman: 'Kisi ki kamyabi ya khushi dekh kar dil mein jalan mehsoos hona.',
    classicalRoot: 'اعتراضٌ على قسمة الله وحكمته (Objection to the Divine distribution and wisdom).',
    classicalBook: 'إحياء علوم الدين — الإمام الغزالي (كتاب ذم الحسد)',
    cureStep1English: 'Day 1: Pray in complete secrecy for Allah to bless that person with even greater abundance and protect their family.',
    cureStep1Urdu: 'پہلا دن: تنہائی میں اس شخص کا نام لے کر دعا کریں کہ یا اللہ اس کی نعمت و برکت میں مزید اضافہ فرما۔',
    cureStep1Roman: 'Pehla Din: Tanhai mein us shakhs ke liye barkat aur mazeed taraqqi ki dua karein.',
    cureStep2English: 'Day 2: Praise that individual sincerely in a conversation with mutual acquaintances where they are absent.',
    cureStep2Urdu: 'دوسرا دن: محفل میں اس کی غیر موجودگی میں اس کی کسی سچی خوبی کی تعریف کریں۔ نفس کی گردن ٹوٹ جائے گی۔',
    cureStep2Roman: 'Doosra Din: Uski ghair-maujoodgi mein kisi mehfil mein uski tareef karein.',
    cureStep3English: 'Day 3: Write down 5 unpurchasable blessings Allah has placed in your own life (e.g. faith, eyesight, peace, breath).',
    cureStep3Urdu: 'تیسرا دن: اپنی زندگی کی وہ ۵ نعمتیں لکھیں جو اربوں روپے سے بھی نہیں خریدی جا سکتیں اور سچے دل سے شکر ادا کریں۔',
    cureStep3Roman: 'Teesra Din: Apni 5 aisi nematein likhein jin par sachay dil se shukr ada karein.',
    hadithOrAyah: '«إِيَّاكُمْ وَالْحَسَدَ، فَإِنَّ الْحَسَدَ يَأْكُلُ الْحَسَنَاتِ كَمَا تَأْكُلُ النَّارُ الْحَطَبَ»',
    hadithOrAyahRef: 'سنن أبي داود: ٤٩٠٣ (حسد نیکیوں کو ایسے کھا جاتا ہے جیسے آگ لکڑی کو)',
  },
  {
    id: 'ghadab',
    icon: '⚡',
    titleEnglish: 'Uncontrolled Anger & Temper (Ghadab)',
    titleUrdu: 'شدید غصہ اور اشتعال انگیزی (غضب)',
    titleArabic: 'الغضب المذموم والحدة',
    titleRoman: 'Shadeed Ghussa aur Josh (Ghadab)',
    symptomEnglish: 'Losing emotional control, shouting, uttering harsh or abusive words, and wounding spouses, parents, or subordinates.',
    symptomUrdu: 'ذرا سی بات پر آپے سے باہر ہونا، گالیاں یا طعنے دینا، اور بعد میں شدید پچھتاوے کا شکار ہونا۔',
    symptomArabic: 'فقدان السيطرة على النفس عند الغيظ والتفوه بما لا يليق.',
    symptomRoman: 'Chhoti si baat par aape se bahar hona aur sakht alfaaz bolna.',
    classicalRoot: 'جمرةٌ يلقيها الشيطان في جوف ابن آدم (A live coal ignited by Satan inside the chest).',
    classicalBook: 'مكاشفة القلوب — الإمام الغزالي (باب آفات الغضب والحقد)',
    cureStep1English: 'Immediate Protocol: Enforce total silence (Samt). Sit down if standing, lie down if sitting, and make cold Wudu.',
    cureStep1Urdu: 'فوری نبوی نسخہ: زبان پر مکمل خاموشی کا قفل لگا لیں۔ کھڑے ہوں تو بیٹھ جائیں، بیٹھے ہوں تو لیٹ جائیں اور ٹھنڈے پانی سے وضو کریں۔',
    cureStep1Roman: 'Fori Nuskha: Mukammal khamoshi ikhtiyar karein, baith jayein aur thande pani se wudu karein.',
    cureStep2English: 'Day 1: Enact a strict 24-hour "Zero Argument Fast". Yield in every non-sinful debate even if you are right.',
    cureStep2Urdu: 'پہلا دن: ۲۴ گھنٹے کے لیے بحث و تکرار کا روزہ رکھیں۔ خواہ آپ حق پر ہوں، بحث سے خاموشی سے پیچھے ہٹ جائیں۔',
    cureStep2Roman: 'Pehla Din: 24 ghante ke liye kisi se bhi behes na karne ka irada karein.',
    cureStep3English: 'Day 2 & 3: Approach anyone you spoke harshly to in the past week and offer a humble apology with a warm smile.',
    cureStep3Urdu: 'دوسرا و تیسرا دن: جس کسی کو ماضی میں آپ نے غصے میں دکھ پہنچایا ہو، اس سے جھک کر معافی مانگیں اور کوئی چھوٹا ہدیہ دیں۔',
    cureStep3Roman: 'Doosra o Teesra Din: Jin par ghussa kiya unse jhook kar maafi mangein.',
    hadithOrAyah: '«لَيْسَ الشَّدِيدُ بِالصُّرَعَةِ، إِنَّمَا الشَّدِيدُ الَّذِي يَمْلِكُ نَفْسَهُ عِنْدَ الْغَضَبِ»',
    hadithOrAyahRef: 'صحیح البخاری: ٦١١٤ (پہلوان وہ نہیں جو پچھاڑ دے، بلکہ وہ ہے جو غصے میں قابو پائے)',
  },
  {
    id: 'riya',
    icon: '🎭',
    titleEnglish: 'Ostentation & Showing Off (Riya)',
    titleUrdu: 'ریاکاری اور دکھاوا (تعریف و داد کی طلب)',
    titleArabic: 'الرياء والسمعة في العبادة',
    titleRoman: 'Riya aur Dikhawa (Seeking Praise)',
    symptomEnglish: 'Feeling energized in worship when others are watching, but lazy and careless when entirely alone; desiring praise on social media.',
    symptomUrdu: 'لوگوں کے سامنے تلاوت، نماز اور صدقے میں جوش آنا، لیکن تنہائی میں غفلت ہونا؛ اسٹیٹس لگا کر داد طلب کرنا۔',
    symptomArabic: 'النشاط في الطاعة بين الناس والفتور والكسل في الخلوة.',
    symptomRoman: 'Logon ke samne ibaadat mein josh aana aur akele mein susti hona.',
    classicalRoot: 'الشرك الأصغر وإرادة غير الله بالعمل (The Minor Shirk: desiring creation\'s gaze alongside the Creator).',
    classicalBook: 'بداية الهداية — الإمام الغزالي (باب آفات الطاعات)',
    cureStep1English: 'Day 1: Perform one high-impact righteous deed completely in secret that no human being on earth knows about.',
    cureStep1Urdu: 'پہلا دن: ایک ایسا مخفی نیک عمل (صدقہ، تہجد، غریب کی مدد) کریں جس کا علم آپ اور اللہ کے سوا کائنات میں کسی کو نہ ہو۔',
    cureStep1Roman: 'Pehla Din: Ek aisa chhipa hua nek amal karein jiska ilm sirf Allah ko ho.',
    cureStep2English: 'Day 2: Delete one social media post or status you posted primarily to receive admiration or praise.',
    cureStep2Urdu: 'دوسرا دن: سوشل میڈیا سے وہ اسٹیٹس یا پوسٹ حذف کر دیں جو آپ نے لوگوں سے واہ واہ سمیٹنے کے لیے لگائی تھی۔',
    cureStep2Roman: 'Doosra Din: Aisi koi post ya status delete karein jo dikhawe ke liye tha.',
    cureStep3English: 'Day 3: Memorize and recite the prophetic shield against Riya: "Allahumma inni a\'udhu bika an ushrika bika wa ana a\'lam...".',
    cureStep3Urdu: 'تیسرا دن: ریاکاری سے حفاظت کی یہ مسنون نبوی دعا روزانہ مانگنے کا معمول بنائیں: «اللَّهُمَّ إِنِّي أَعُوذُ بِكَ أَنْ أُشْرِكَ بِكَ وَأَنَا أَعْلَمُ...»',
    cureStep3Roman: 'Teesra Din: Riya se hifazat ki masnoon dua yaad karein aur rozana maangein.',
    hadithOrAyah: '«إِنَّ أَخْوَفَ مَا أَخَافُ عَلَيْكُمُ الشِّرْكُ الأَصْغَرُ: الرِّيَاءُ»',
    hadithOrAyahRef: 'مسند أحمد: ٢٣٦٣٠ (مجھے تم پر سب سے زیادہ چھوٹا شرک یعنی ریاکاری کا خوف ہے)',
  },
  {
    id: 'kibr',
    icon: '👑',
    titleEnglish: 'Pride & Feeling Superior (Kibr & \'Ujb)',
    titleUrdu: 'تکبر اور خود پسندی (اپنے آپ کو بڑا سمجھنا)',
    titleArabic: 'الكبر واحتقار الناس والغرور',
    titleRoman: 'Takabbur aur Khudi (Pride & Arrogance)',
    symptomEnglish: 'Refusing to accept corrections when proven wrong, feeling morally or intellectually superior to ordinary people or sinners.',
    symptomUrdu: 'غلطی تسلیم کرنے میں انا کا رکاوٹ بننا، گنہگاروں کو حقارت کی نظر سے دیکھنا، اور اپنی عقل یا نیکی پر غرور کرنا۔',
    symptomArabic: 'بطر الحق وغمط الناس ورؤية النفس خيراً من غيرها.',
    symptomRoman: 'Ghalti tasleem na karna aur doosron ko haqeer samajhna.',
    classicalRoot: 'رداء الكبرياء الذي لا ينبغي إلا لله (Wearing the cloak of majesty that belongs solely to God).',
    classicalBook: 'كشف المحجوب — السيد علي الهجويري داتا كنج بخش (باب التواضع والفتوة)',
    cureStep1English: 'Day 1: Do household chores: sweep the floor, wash dishes, or clean the bathroom with your own hands.',
    cureStep1Urdu: 'پہلا دن: اپنے گھر میں تواضع اختیار کریں؛ اپنے ہاتھ سے جھاڑو دیں، برتن دھوئیں یا جوتے صاف کریں۔',
    cureStep1Roman: 'Pehla Din: Ghar ka koi mamooli kaam (jhadu, bartan) apne haath se karein.',
    cureStep2English: 'Day 2: Reflect on your origins and finality: born from a drop of fluid, and returning to the earth as dust and bones.',
    cureStep2Urdu: 'دوسرا دن: اپنی پیدائش اور انجام پر غور کریں: ایک ناپاک قطرے سے تخلیق اور مٹی و کیڑوں کی خوراک بننا۔ تکبر کی کیا گنجائش ہے؟',
    cureStep2Roman: 'Doosra Din: Apne anjaam aur mitti mein milne par ghaur karein.',
    cureStep3English: 'Day 3: Look at any person you considered inferior and tell your ego: "They may be closer to Allah than I will ever be."',
    cureStep3Urdu: 'تیسرا دن: جس گنہگار یا غریب کو حقیر سمجھتے ہوں، دل میں کہیں: "ہو سکتا ہے اس کا انجام مجھ سے ہزار درجہ بہتر ہو"۔',
    cureStep3Roman: 'Teesra Din: Har shakhs ko apne se behtar samajhne ki aadat daalein.',
    hadithOrAyah: '«لاَ يَدْخُلُ الْجَنَّةَ مَنْ كَانَ فِي قَلْبِهِ مِثْقَالُ ذَرَّةٍ مِنْ كِبْرٍ»',
    hadithOrAyahRef: 'صحیح مسلم: ٩١ (جس کے دل میں رائی کے دانے برابر بھی تکبر ہوگا وہ جنت میں نہ جائے گا)',
  },
  {
    id: 'qaswah',
    icon: '🪨',
    titleEnglish: 'Heart Hardness & Spiritual Emptiness (Qaswat al-Qalb)',
    titleUrdu: 'قسوتِ قلب اور باطنی ویرانی (دل کی سختی)',
    titleArabic: 'قسوة القلب وجفاف العين عن الدمع',
    titleRoman: 'Qaswat-e-Qalb aur Sukhoon ki Kami',
    symptomEnglish: 'Praying mechanically without feeling, unable to shed a tear in repentance, feeling cold or numb toward reminders of the Hereafter.',
    symptomUrdu: 'نماز میں خشوع نہ ہونا، تلاوت سن کر دل پر کوئی اثر نہ ہونا، اور گناہ پر ندامت کے آنسو نہ نکلنا۔',
    symptomArabic: 'عدم التأثر بالقرآن والمواعظ وجفاف العين والجمود في العبادة.',
    symptomRoman: 'Namaz mein dil na lagna aur tauba ke aansu na nikalna.',
    classicalRoot: 'تراكم الران على القلب بسبب المعاصي والغفلة (Rust and black spots accumulated from sins and heedlessness).',
    classicalBook: 'منهاج العابدين — الإمام الغزالي (عقبة العوائق)',
    cureStep1English: 'Day 1: Sit in total darkness late at night for 10 minutes, silently repeating: "Astaghfirullah al-Azim wa atubu ilayh".',
    cureStep1Urdu: 'پہلا دن: رات کو اندھیرے کمرے میں ۱۰ منٹ اکیلے بیٹھ کر اپنے گناہوں کو یاد کریں اور دھیمی آواز میں استغفار کریں۔',
    cureStep1Roman: 'Pehla Din: Raat ko andheray mein 10 minute akele Astaghfirullah ka wird karein.',
    cureStep2English: 'Day 2: Feed a needy person or stroke an orphan\'s head with love, as explicitly prescribed by the Prophet ﷺ for soft hearts.',
    cureStep2Urdu: 'دوسرا دن: کسی یتیم کے سر پر شفقت سے ہاتھ پھیریں یا کسی غریب بھوکے کو کھانا کھلائیں؛ یہ نبوی نسخہ دل کو نرم کر دیتا ہے۔',
    cureStep2Roman: 'Doosra Din: Kisi yateem ke sar par haath pherein ya gareeb ko khana khilayein.',
    cureStep3English: 'Day 3: Read 10 minutes of descriptions of the Day of Judgment from Surah al-Qiyamah and Surah al-Haqqah with translation.',
    cureStep3Urdu: 'تیسرا دن: ترجمہ کنز الایمان کے ساتھ سورۂ قیامہ اور سورۂ حاقہ کا مطالعہ کریں تاکہ آخرت کا خوف دل کو زندہ کرے۔',
    cureStep3Roman: 'Teesra Din: Surah Qiyamah aur Surah Haqqah ka tarjuma ghaur se parhein.',
    hadithOrAyah: '«أَلَمْ يَأْنِ لِلَّذِينَ آمَنُوا أَن تَخْشَعَ قُلُوبُهُمْ لِذِكْرِ اللَّهِ»',
    hadithOrAyahRef: 'سورۂ الحدید: ١٦ (کیا ایمان والوں کے لیے وقت نہیں آیا کہ ان کے دل ذکرِ الٰہی سے جھک جائیں)',
  },
  {
    id: 'waswas',
    icon: '🌪️',
    titleEnglish: 'Obsessive Doubts & Anxiety (Waswas & Khawf)',
    titleUrdu: 'وساوس، وہم اور بے جا خوف (طہارت و عبادات کے شکوک)',
    titleArabic: 'الوسواس القهري في الطهارة والعقيدة',
    titleRoman: 'Waswas, Weham aur Be-Ja Khauf',
    symptomEnglish: 'Repeating Wudu or prayer multiple times, fearing constant impurity, looping dread about the future, or obsessive thoughts.',
    symptomUrdu: 'وضو اور نیت بار بار توڑنا، پاکی ناپاکی کے شکوک میں گھنٹوں برباد کرنا، اور مستقبل کے بے جا خوف میں مبتلا رہنا۔',
    symptomArabic: 'تكرار الوضوء والنية والشكوك المستمرة في الطهارة والصلاة.',
    symptomRoman: 'Wudu ya namaz bar bar dohrana aur pak-napaak ke waswase aana.',
    classicalRoot: 'كَيْدُ الشَّيْطَانِ الَّذِي كَانَ ضَعِيفًا (Satanic insinuation preying on idle overthinking).',
    classicalBook: 'تنقيح الفتاوى الحامدية & رد المحتار — ابن عابدين (باب إزالة الوساوس)',
    cureStep1English: 'Immediate Fiqh Rule: "Certainty is not overruled by doubt" (Al-Yaqin la yazulu bi-sh-Shakk). If you doubt Wudu broke, it is VALID.',
    cureStep1Urdu: 'بنیادی فقہی اصول: "یقین شک سے زائل نہیں ہوتا"۔ اگر شک ہو کہ وضو ٹوٹا یا نہیں، تو قطعی طور پر آپ کا وضو قائم ہے، دوبارہ ہرگز نہ کریں۔',
    cureStep1Roman: 'Bunyadi Fiqhi Usool: Yaqeen shak se khatam nahi hota. Wudu dobara hargiz na karein.',
    cureStep2English: 'Day 1: Enforce the "One-Pass Wudu Rule": Wash each limb once or maximum three times; walk away without looking back.',
    cureStep2Urdu: 'پہلا دن: اعضاء کو ۳ بار سے زیادہ پانی لگانے کی سخت ممانعت کریں۔ ایک بار دھو کر فورا نماز کے لیے مصلے پر چلے جائیں۔',
    cureStep2Roman: 'Pehla Din: Ek bar dho kar aage badhein, peechhe mud kar na dekhein.',
    cureStep3English: 'Day 2 & 3: Whenever a theological or impurity doubt enters your mind, spit dryly to the left thrice and say: "Amantu Billahi wa Rusulih".',
    cureStep3Urdu: 'دوسرا و تیسرا دن: جب بھی وسوسہ آئے، بائیں طرف ۳ بار تھتکار دیں اور کہیں: «آمَنْتُ بِاللَّهِ وَرُسُلِهِ»۔',
    cureStep3Roman: 'Doosra o Teesra Din: "Amantu Billahi wa Rusulih" parh kar dhyan hata lein.',
    hadithOrAyah: '«فَإِذَا بَلَغَهُ فَلْيَسْتَعِذْ بِاللَّهِ، وَلْيَنْتَهِ»',
    hadithOrAyahRef: 'صحیح البخاری: ٣٢٧٦ (جب وسوسہ حد سے بڑھے تو اللہ کی پناہ مانگو اور فورا رک جاؤ)',
  },
];

export default function TazkiyahSpiritualClinicPage() {
  const { t, isUrdu, isArabic, isRomanUrdu } = useLanguage();
  const [activeTab, setActiveTab] = useState<'CLINIC' | 'MURAQABAH' | 'MUHASABAH' | 'LIBRARY'>('CLINIC');
  const [selectedDiseaseId, setSelectedDiseaseId] = useState<string>('hasad');
  const [completedSteps, setCompletedSteps] = useState<Record<string, boolean>>({});

  // -------------------------------------------------------------
  // 2. MURAQABAH TIMER STATE (5-Minute Contemplative Stillness)
  // -------------------------------------------------------------
  const [muraqabahDuration, setMuraqabahDuration] = useState<number>(300); // 5 mins in seconds
  const [timeLeft, setTimeLeft] = useState<number>(300);
  const [isMuraqabahRunning, setIsMuraqabahRunning] = useState<boolean>(false);
  const [muraqabahCompletedSessions, setMuraqabahCompletedSessions] = useState<number>(0);
  const timerRef = useRef<NodeJS.Timeout | null>(null);

  const [isCloudSynced, setIsCloudSynced] = useState<boolean>(false);

  const syncTazkiyahToCloud = async (patch: Record<string, any>) => {
    if (!AmalApiClient.getAuthToken()) return;
    try {
      const res = await AmalApiClient.pushSyncState({ tazkiyah: patch });
      if (res.success && !res.isLocalOnly) {
        setIsCloudSynced(true);
      }
    } catch {
      // Keep local persistence intact if offline
    }
  };

  // Load saved state on mount (local cache + cloud sync if authenticated)
  useEffect(() => {
    if (typeof window !== 'undefined') {
      try {
        const savedSteps = localStorage.getItem('amal_tazkiyah_steps');
        if (savedSteps) setCompletedSteps(JSON.parse(savedSteps));
        const savedSessions = localStorage.getItem('amal_muraqabah_count');
        if (savedSessions) setMuraqabahCompletedSessions(Number(savedSessions));
      } catch (err) {
        console.warn('Error loading tazkiyah local state', err);
      }

      if (AmalApiClient.getAuthToken()) {
        AmalApiClient.getSyncState().then((res) => {
          if (res.success && !res.isLocalOnly) {
            setIsCloudSynced(true);
            const cloudTazkiyah = res.data?.data?.tazkiyah;
            if (cloudTazkiyah) {
              if (cloudTazkiyah.completedSteps) {
                setCompletedSteps((prev) => {
                  const merged = { ...prev, ...cloudTazkiyah.completedSteps };
                  localStorage.setItem('amal_tazkiyah_steps', JSON.stringify(merged));
                  return merged;
                });
              }
              if (typeof cloudTazkiyah.muraqabahCompletedSessions === 'number') {
                setMuraqabahCompletedSessions((prev) => {
                  const maxCount = Math.max(prev, cloudTazkiyah.muraqabahCompletedSessions);
                  localStorage.setItem('amal_muraqabah_count', String(maxCount));
                  return maxCount;
                });
              }
            }
          }
        }).catch(() => {});
      }
    }
  }, []);

  const toggleStep = (stepKey: string) => {
    const updated = { ...completedSteps, [stepKey]: !completedSteps[stepKey] };
    setCompletedSteps(updated);
    if (typeof window !== 'undefined') {
      localStorage.setItem('amal_tazkiyah_steps', JSON.stringify(updated));
    }
    syncTazkiyahToCloud({
      completedSteps: updated,
      muraqabahCompletedSessions,
    });
    if (updated[stepKey]) {
      showAmalToast(
        t('May Allah purify your heart! Step marked as practiced.', 'ماشاء اللہ! اللہ آپ کے دل کو پاکیزگی عطا فرمائے۔ یہ عمل مکمل ہو گیا۔', 'تقبل الله طاعتكم وطهر قلوبكم!', 'MashaAllah! Yeh amal mukammal ho gaya.'),
        'success'
      );
    }
  };

  // Muraqabah Timer Logic
  useEffect(() => {
    if (isMuraqabahRunning && timeLeft > 0) {
      timerRef.current = setInterval(() => {
        setTimeLeft((prev) => prev - 1);
      }, 1000);
    } else if (timeLeft === 0 && isMuraqabahRunning) {
      setIsMuraqabahRunning(false);
      const newCount = muraqabahCompletedSessions + 1;
      setMuraqabahCompletedSessions(newCount);
      if (typeof window !== 'undefined') {
        localStorage.setItem('amal_muraqabah_count', String(newCount));
      }
      syncTazkiyahToCloud({
        completedSteps,
        muraqabahCompletedSessions: newCount,
      });
      showAmalToast(
        t('Alhamdulillah! 5-Minute Muraqabah Completed. Carry this peace into your day.', 'الحمد للہ! ۵ منٹ کا مراقبۂ حضوری مکمل ہوا۔ دل کو سکون نصیب ہوا۔', 'الحمد لله! تم إكمال جلسة المراقبة الإيمانية بنجاح.', 'Alhamdulillah! Muraqabah mukammal hua.'),
        'success'
      );
    }
    return () => {
      if (timerRef.current) clearInterval(timerRef.current);
    };
  }, [isMuraqabahRunning, timeLeft, muraqabahCompletedSessions, t]);

  const handleStartMuraqabah = () => {
    setIsMuraqabahRunning(true);
  };

  const handlePauseMuraqabah = () => {
    setIsMuraqabahRunning(false);
  };

  const handleResetMuraqabah = (durationSeconds: number) => {
    setIsMuraqabahRunning(false);
    setMuraqabahDuration(durationSeconds);
    setTimeLeft(durationSeconds);
  };

  // Format MM:SS
  const formatTime = (seconds: number) => {
    const m = Math.floor(seconds / 60);
    const s = seconds % 60;
    return `${m.toString().padStart(2, '0')}:${s.toString().padStart(2, '0')}`;
  };

  // -------------------------------------------------------------
  // 3. BEDTIME MUHASABAH 3-QUESTION AUDIT STATE
  // -------------------------------------------------------------
  const [forgiveAllClicked, setForgiveAllClicked] = useState(false);
  const [bedtimeChecks, setBedtimeChecks] = useState({
    tongueChecked: false,
    prayersAccounted: false,
    sincereTawbah: false,
  });

  const handleForgiveEveryone = async () => {
    setForgiveAllClicked(true);
    if (AmalApiClient.getAuthToken()) {
      AmalApiClient.submitReflection(
        'Bedtime Salamat al-Sadr: Forgave all believers for the sake of Allah before sleeping.',
        'DAILY_MUHASABAH'
      ).catch(() => {});
      syncTazkiyahToCloud({
        completedSteps,
        muraqabahCompletedSessions,
        lastForgivenAt: new Date().toISOString(),
      });
    }
    showAmalToast(
      t('«سلامة الصدر»: You have forgiven all for Allah\'s sake. Sleep with a clean heart!', 'ماشاء اللہ! «سلامتِ صدر»: آپ نے تمام لوگوں کو اللہ کی رضا کے لیے معاف کر دیا۔ پرسکون نیند سوئیں۔', 'عفوت عن الناس لوجه الله، جعل الله قلبك سليماً طاهراً.', 'Aapne sabko Allah ki khatir maaf kiya. Dil halka ho gaya!'),
      'success'
    );
  };

  const selectedDisease = useMemo(() => {
    return HEART_DISEASES.find((d) => d.id === selectedDiseaseId) || HEART_DISEASES[0]!;
  }, [selectedDiseaseId]);

  return (
    <div style={{ backgroundColor: '#F8FAF9', minHeight: '100vh', paddingBottom: 100, fontFamily: 'system-ui, -apple-system, sans-serif' }}>
      <Head>
        <title>{t('AMAL OS — Tazkiyah & Spiritual Heart Clinic', 'امل او ایس — تزکیۂ نفس و باطنی شفا خانہ', 'أمل — عيادة تزكية النفس وطب القلوب', 'AMAL OS — Tazkiyah & Spiritual Heart Clinic')}</title>
        <meta name="description" content="Spiritual Heart Therapeutics, Guided Muraqabah Stillness, and Bedtime Muhasabah grounded in classical Sunni Tasawwuf." />
      </Head>

      <Navigation />

      <main style={{ maxWidth: 1024, margin: '0 auto', padding: '0 20px' }}>
        {/* ========================================================= */}
        {/* HERO BANNER: SACRED PROMISE OF INNER PEACE */}
        {/* ========================================================= */}
        <section
          style={{
            background: 'linear-gradient(135deg, #064E3B 0%, #043929 55%, #022C22 100%)',
            borderRadius: 20,
            padding: '32px 30px',
            color: '#FFFFFF',
            marginTop: 20,
            marginBottom: 24,
            boxShadow: '0 10px 25px rgba(6, 78, 59, 0.15)',
            position: 'relative',
            overflow: 'hidden',
          }}
        >
          <div style={{ position: 'relative', zIndex: 2 }}>
            <div style={{ display: 'inline-flex', alignItems: 'center', gap: 8, backgroundColor: 'rgba(254, 240, 138, 0.15)', padding: '5px 12px', borderRadius: 20, border: '1px solid rgba(254, 240, 138, 0.3)', marginBottom: 12 }}>
              <span style={{ fontSize: 14 }}>🌿</span>
              <span style={{ fontSize: 12, fontWeight: 700, color: '#FEF08A', letterSpacing: 1 }}>
                {t('THE SCIENCE OF HEARTS (عِلْمُ القُلُوبِ وَالتَّزْكِيَة)', 'علم القلوب و تزکیۂ نفس', 'علم القلوب والتزكية والإحسان', 'Ilm-ul-Quloob wa Tazkiyah')}
              </span>
            </div>

            <h1 style={{ fontSize: 'clamp(24px, 4vw, 34px)', fontWeight: 900, margin: '4px 0 10px', lineHeight: 1.25 }}>
              {t('Spiritual Health & Heart Clinic', 'تزکیۂ نفس و باطنی شفا خانہ', 'عيادة تزكية النفس ومداواة القلوب', 'Tazkiyah-e-Nafs & Spiritual Clinic')}
            </h1>

            <p style={{ fontSize: 'clamp(14px, 2vw, 16px)', color: '#D1FAE5', margin: '0 0 16px', maxWidth: 720, lineHeight: 1.6 }}>
              {t(
                'Moving beyond abstract theory into practical heart therapeutics. Diagnose internal sicknesses (Envy, Anger, Pride, Ostentation), practice silent Muraqabah, and release grudges before sleep—grounded in Imam al-Ghazali and classical Sunni Tasawwuf.',
                'خشک فلسفے سے آگے بڑھ کر دل کی بیماریوں (حسد، غصہ، تکبر، ریاکاری) کا عملی نبوی علاج، ۵ منٹ کا مراقبۂ حضوری، اور رات کو دل کا بوجھ اتار کر سونے کا نظام۔',
                'مداواة أمراض القلوب الحقيقية من الحسد والكبر والغضب والرياء عبر منهج الإمام الغزالي وأئمة السلوك المعتمدين.',
                'Dil ki bimariyon ka amali ilaj, 5-minute Muraqabah aur raat ko dil saaf karke sone ka nizam.'
              )}
            </p>

            <blockquote style={{ margin: 0, padding: '10px 14px', backgroundColor: 'rgba(0, 0, 0, 0.25)', borderRadius: 10, borderLeft: '3px solid #F59E0B', fontStyle: 'italic', fontSize: 13, color: '#FEF08A' }}>
              «أَلاَ وَإِنَّ فِي الْجَسَدِ مُضْغَةً إِذَا صَلَحَتْ صَلَحَ الْجَسَدُ كُلُّهُ، وَإِذَا فَسَدَتْ فَسَدَ الْجَسَدُ كُلُّهُ، أَلاَ وَهِيَ الْقَلْبُ»
              <span style={{ display: 'block', fontSize: 11, color: '#A7F3D0', fontStyle: 'normal', marginTop: 4 }}>
                {t('— Sahih al-Bukhari #52 (Verily, in the body there is a morsel of flesh; if it is sound, the entire body is sound...)', '— صحیح بخاری: ۵۲ (خبردار! جسم میں گوشت کا ایک ٹکڑا ہے، اگر وہ سنور جائے تو پورا جسم سنور جاتا ہے، اور وہ دل ہے)', '— صحيح البخاري ٥٢', '— Sahih Bukhari: 52')}
              </span>
            </blockquote>
          </div>
        </section>

        {/* ========================================================= */}
        {/* NAVIGATION PILL TABS */}
        {/* ========================================================= */}
        <div style={{ display: 'flex', gap: 10, overflowX: 'auto', paddingBottom: 6, marginBottom: 24 }}>
          {[
            { id: 'CLINIC' as const, labelEn: '🩺 Heart Clinic (6 Remedies)', labelUr: '🩺 امراضِ قلب کا علاج (۶ نسخے)', labelAr: '🩺 عيادة مداواة القلوب', labelRoman: '🩺 Dil ki Bimariyon ka Ilaj', icon: '🩺' },
            { id: 'MURAQABAH' as const, labelEn: '🕊️ Guided Muraqabah (Stillness)', labelUr: '🕊️ مراقبۂ حضوری و خاموشی', labelAr: '🕊️ جلسة المراقبة والسكينة', labelRoman: '🕊️ Muraqabah (Silent Contemplation)', icon: '🕊️' },
            { id: 'MUHASABAH' as const, labelEn: '🌙 Bedtime Clean-Heart Checklist', labelUr: '🌙 سونے سے پہلے ۳ سوالی جائزہ', labelAr: '🌙 محاسبة النوم وسلامة الصدر', labelRoman: '🌙 Raat ka 3-Point Jaiza', icon: '🌙' },
            { id: 'LIBRARY' as const, labelEn: '📚 17 Classical Tasawwuf Canons', labelUr: '📚 تصوف و سلوک کا کتب خانہ', labelAr: '📚 أمهات كتب التصوف والسلوك', labelRoman: '📚 Tasawwuf Books Shelf', icon: '📚' },
          ].map((tab) => (
            <button
              key={tab.id}
              onClick={() => setActiveTab(tab.id)}
              style={{
                padding: '12px 18px',
                borderRadius: 12,
                border: 'none',
                fontWeight: 700,
                fontSize: 14,
                cursor: 'pointer',
                whiteSpace: 'nowrap',
                transition: 'all 0.2s ease',
                backgroundColor: activeTab === tab.id ? '#064E3B' : '#FFFFFF',
                color: activeTab === tab.id ? '#FEF08A' : '#374151',
                boxShadow: activeTab === tab.id ? '0 4px 12px rgba(6, 78, 59, 0.2)' : '0 1px 3px rgba(0,0,0,0.05)',
              }}
            >
              {isUrdu ? tab.labelUr : isArabic ? tab.labelAr : isRomanUrdu ? tab.labelRoman : tab.labelEn}
            </button>
          ))}
        </div>

        {/* ========================================================= */}
        {/* TAB 1: THE INTERACTIVE HEART CLINIC */}
        {/* ========================================================= */}
        {activeTab === 'CLINIC' && (
          <div>
            <div style={{ marginBottom: 16 }}>
              <h2 style={{ fontSize: 20, fontWeight: 800, color: '#111827', margin: '0 0 6px' }}>
                {t('Select Your Spiritual Struggle for an Immediate Remedy', 'اپنی باطنی بیماری منتخب کریں اور فوری نبوی نسخہ حاصل کریں', 'اختر العارض القلبي للحصول على التشخيص والعلاج الفوري', 'Apni Dil Ki Bimari Select Karein')}
              </h2>
              <p style={{ color: '#6B7280', fontSize: 14, margin: 0 }}>
                {t('Every internal disease has a verified spiritual root and a structured 3-day practical antidote from Imam al-Ghazali.', 'ہر باطنی بیماری کی اصل جڑ اور امام غزالیؒ کی احیاء علوم الدین سے ۳ روزہ عملی علاج۔', 'تشخيص منهجي دقيق مستند إلى إحياء علوم الدين مع خطة علاجية عملية لثلاثة أيام.', 'Har bimari ka 3-day practical ilaaj.')}
              </p>
            </div>

            {/* Disease Selector Grid */}
            <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(280px, 1fr))', gap: 12, marginBottom: 24 }}>
              {HEART_DISEASES.map((d) => {
                const isSelected = d.id === selectedDiseaseId;
                return (
                  <button
                    key={d.id}
                    onClick={() => setSelectedDiseaseId(d.id)}
                    style={{
                      textAlign: 'left',
                      padding: '16px',
                      borderRadius: 14,
                      border: isSelected ? '2px solid #064E3B' : '1px solid #E5E7EB',
                      backgroundColor: isSelected ? '#ECFDF5' : '#FFFFFF',
                      cursor: 'pointer',
                      transition: 'all 0.15s ease',
                      boxShadow: isSelected ? '0 4px 12px rgba(6, 78, 59, 0.08)' : 'none',
                    }}
                  >
                    <div style={{ display: 'flex', alignItems: 'center', gap: 10, marginBottom: 6 }}>
                      <span style={{ fontSize: 24 }}>{d.icon}</span>
                      <h3 style={{ fontSize: 15, fontWeight: 800, color: isSelected ? '#064E3B' : '#1F2937', margin: 0 }}>
                        {isUrdu ? d.titleUrdu : isArabic ? d.titleArabic : isRomanUrdu ? d.titleRoman : d.titleEnglish}
                      </h3>
                    </div>
                    <p style={{ fontSize: 12, color: '#6B7280', margin: 0, lineHeight: 1.4, display: '-webkit-box', WebkitLineClamp: 2, WebkitBoxOrient: 'vertical', overflow: 'hidden' }}>
                      {isUrdu ? d.symptomUrdu : isArabic ? d.symptomArabic : isRomanUrdu ? d.symptomRoman : d.symptomEnglish}
                    </p>
                  </button>
                );
              })}
            </div>

            {/* Active Selected Disease Prescription Card */}
            <div style={{ backgroundColor: '#FFFFFF', borderRadius: 18, padding: '24px 28px', border: '1px solid #E5E7EB', boxShadow: '0 4px 16px rgba(0, 0, 0, 0.03)' }}>
              <div style={{ display: 'flex', alignItems: 'center', gap: 12, borderBottom: '1px solid #F3F4F6', paddingBottom: 16, marginBottom: 20 }}>
                <span style={{ fontSize: 32 }}>{selectedDisease.icon}</span>
                <div>
                  <span style={{ fontSize: 11, fontWeight: 800, color: '#047857', letterSpacing: 1, textTransform: 'uppercase' }}>
                    {t('CLINICAL DIAGNOSIS & REMEDY', 'طبی و روحانی تشخیص و علاج', 'التشخيص والعلاج الفقهي والروحي', 'CLINICAL DIAGNOSIS & REMEDY')}
                  </span>
                  <h3 style={{ fontSize: 22, fontWeight: 900, color: '#111827', margin: '2px 0 0' }}>
                    {isUrdu ? selectedDisease.titleUrdu : isArabic ? selectedDisease.titleArabic : isRomanUrdu ? selectedDisease.titleRoman : selectedDisease.titleEnglish}
                  </h3>
                </div>
              </div>

              {/* Symptom & Root Cause */}
              <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(300px, 1fr))', gap: 16, marginBottom: 20 }}>
                <div style={{ backgroundColor: '#FEF2F2', padding: 14, borderRadius: 12, border: '1px solid #FEE2E2' }}>
                  <span style={{ fontSize: 11, fontWeight: 800, color: '#991B1B', textTransform: 'uppercase' }}>
                    {t('Symptom (علامت)', 'علامت و پہچان', 'الأعراض والعلامات', 'Symptom')}
                  </span>
                  <p style={{ fontSize: 13, color: '#7F1D1D', margin: '4px 0 0', lineHeight: 1.5 }}>
                    {isUrdu ? selectedDisease.symptomUrdu : isArabic ? selectedDisease.symptomArabic : isRomanUrdu ? selectedDisease.symptomRoman : selectedDisease.symptomEnglish}
                  </p>
                </div>

                <div style={{ backgroundColor: '#EFF6FF', padding: 14, borderRadius: 12, border: '1px solid #DBEAFE' }}>
                  <span style={{ fontSize: 11, fontWeight: 800, color: '#1E40AF', textTransform: 'uppercase' }}>
                    {t('Classical Root Cause (اصل جڑ)', 'بیماری کی اصل کلامی جڑ', 'الأصل الككلامي والروحي', 'Classical Root Cause')}
                  </span>
                  <p style={{ fontSize: 13, color: '#1E3A8A', margin: '4px 0 0', lineHeight: 1.5 }}>
                    {selectedDisease.classicalRoot}
                  </p>
                  <span style={{ fontSize: 11, color: '#6B7280', display: 'block', marginTop: 4 }}>
                    📖 {selectedDisease.classicalBook}
                  </span>
                </div>
              </div>

              {/* Hadith / Ayah Anchor */}
              <div style={{ backgroundColor: '#F0FDF4', padding: '14px 18px', borderRadius: 12, border: '1px solid #BBF7D0', marginBottom: 24 }}>
                <p style={{ fontSize: 15, fontWeight: 700, color: '#166534', margin: '0 0 4px', fontStyle: 'italic', direction: 'rtl', textAlign: 'right' }}>
                  {selectedDisease.hadithOrAyah}
                </p>
                <span style={{ fontSize: 12, color: '#15803D', fontWeight: 600 }}>
                  — {selectedDisease.hadithOrAyahRef}
                </span>
              </div>

              {/* 3-Day Action Plan */}
              <h4 style={{ fontSize: 16, fontWeight: 800, color: '#111827', margin: '0 0 14px' }}>
                {t('The 3-Day Practical Antidote (عملی ۳ روزہ علاج):', '۳ روزہ باقاعدہ عملی علاج:', 'الخطة العلاجية العملية (٣ أيام):', '3-Day Practical Antidote:')}
              </h4>

              <div style={{ display: 'flex', flexDirection: 'column', gap: 12 }}>
                {[
                  { step: 1, textEn: selectedDisease.cureStep1English, textUr: selectedDisease.cureStep1Urdu, textRoman: selectedDisease.cureStep1Roman },
                  { step: 2, textEn: selectedDisease.cureStep2English, textUr: selectedDisease.cureStep2Urdu, textRoman: selectedDisease.cureStep2Roman },
                  { step: 3, textEn: selectedDisease.cureStep3English, textUr: selectedDisease.cureStep3Urdu, textRoman: selectedDisease.cureStep3Roman },
                ].map((s) => {
                  const stepKey = `${selectedDisease.id}_step_${s.step}`;
                  const isDone = !!completedSteps[stepKey];
                  return (
                    <div
                      key={s.step}
                      onClick={() => toggleStep(stepKey)}
                      style={{
                        display: 'flex',
                        alignItems: 'flex-start',
                        gap: 12,
                        padding: '12px 16px',
                        borderRadius: 12,
                        border: isDone ? '1px solid #86EFAC' : '1px solid #E5E7EB',
                        backgroundColor: isDone ? '#F0FDF4' : '#F9FAFB',
                        cursor: 'pointer',
                        transition: 'background 0.15s ease',
                      }}
                    >
                      <input
                        type="checkbox"
                        checked={isDone}
                        onChange={() => {}}
                        style={{ marginTop: 3, accentColor: '#064E3B', width: 18, height: 18, cursor: 'pointer' }}
                      />
                      <div style={{ flex: 1 }}>
                        <span style={{ fontSize: 14, fontWeight: isDone ? 700 : 500, color: isDone ? '#166534' : '#374151', textDecoration: isDone ? 'line-through' : 'none' }}>
                          {isUrdu ? s.textUr : isRomanUrdu ? s.textRoman : s.textEn}
                        </span>
                      </div>
                    </div>
                  );
                })}
              </div>
            </div>
          </div>
        )}

        {/* ========================================================= */}
        {/* TAB 2: GUIDED MURAQABAH MODE (STILLNESS & MINDFULNESS) */}
        {/* ========================================================= */}
        {activeTab === 'MURAQABAH' && (
          <div style={{ backgroundColor: '#FFFFFF', borderRadius: 20, padding: '36px 30px', border: '1px solid #E5E7EB', textAlign: 'center', boxShadow: '0 4px 20px rgba(0, 0, 0, 0.04)' }}>
            <span style={{ fontSize: 11, fontWeight: 800, color: '#064E3B', letterSpacing: 1.5, textTransform: 'uppercase' }}>
              {t('SACRED STILLNESS (مُرَاقَبَةُ الحُضُورِ مَعَ اللَّهِ)', 'مراقبۂ حضوری و سکون', 'مراقبة الحضور مع الله والسكينة', 'Sacred Stillness & Presence')}
            </span>
            <h2 style={{ fontSize: 26, fontWeight: 900, color: '#111827', margin: '6px 0 10px' }}>
              {t('5-Minute Mindful Contemplation in Divine Presence', '۵ منٹ کا مراقبۂ حضوری (خاموشی اور اللہ کا دھیان)', 'جلسة المراقبة الصامتة في معية الله تعالى', '5-Minute Silent Muraqabah')}
            </h2>
            <p style={{ color: '#6B7280', fontSize: 14, maxWidth: 640, margin: '0 auto 24px', lineHeight: 1.5 }}>
              {t(
                'Sit comfortably in a quiet room, close your eyes, breathe gently, and cultivate the deep awareness: "Allah is with me, Allah sees me, Allah hears me". Escape screen distraction and rest in divine peace.',
                'پرسکون جگہ پر بیٹھیں، آنکھیں بند کریں اور دل میں یہ احساس جگائیں: "میرا رب مجھے دیکھ رہا ہے، میرا رب میرے ساتھ ہے"۔ دنیا کے تمام شور کو ۵ منٹ کے لیے خاموش کر دیں۔',
                'اجلس في سكون واستحضر معية الله التامة ورقابته اللطيفة على قلبك.',
                'Pur-sukoon baith kar dil mein yeh dhyan layein ke "Allah mere sath hai, mujhe dekh raha hai".'
              )}
            </p>

            {/* Duration Selector */}
            <div style={{ display: 'inline-flex', gap: 8, backgroundColor: '#F3F4F6', padding: 4, borderRadius: 12, marginBottom: 28 }}>
              {[
                { label: '3 Mins', seconds: 180 },
                { label: '5 Mins', seconds: 300 },
                { label: '10 Mins', seconds: 600 },
              ].map((d) => (
                <button
                  key={d.seconds}
                  onClick={() => handleResetMuraqabah(d.seconds)}
                  style={{
                    padding: '8px 18px',
                    borderRadius: 8,
                    border: 'none',
                    fontWeight: 700,
                    fontSize: 13,
                    cursor: 'pointer',
                    backgroundColor: muraqabahDuration === d.seconds ? '#064E3B' : 'transparent',
                    color: muraqabahDuration === d.seconds ? '#FFFFFF' : '#4B5563',
                  }}
                >
                  {d.label}
                </button>
              ))}
            </div>

            {/* Circular Breathing Visualizer */}
            <div style={{ margin: '0 auto 30px', width: 220, height: 220, position: 'relative', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
              <div
                style={{
                  position: 'absolute',
                  width: '100%',
                  height: '100%',
                  borderRadius: '50%',
                  border: '8px solid #E5E7EB',
                }}
              />
              <div
                style={{
                  position: 'absolute',
                  width: isMuraqabahRunning ? '85%' : '65%',
                  height: isMuraqabahRunning ? '85%' : '65%',
                  borderRadius: '50%',
                  backgroundColor: 'rgba(6, 78, 59, 0.08)',
                  transition: 'all 3s ease-in-out',
                }}
              />
              <div style={{ position: 'relative', zIndex: 2 }}>
                <span style={{ fontSize: 44, fontWeight: 900, color: '#064E3B', fontFamily: 'monospace' }}>
                  {formatTime(timeLeft)}
                </span>
                <span style={{ display: 'block', fontSize: 12, fontWeight: 700, color: '#047857', marginTop: 4 }}>
                  {isMuraqabahRunning ? t('Breathing Gently...', 'پرسکون سانس لیں...', 'تنفس بهدوء وسكينة...', 'Pur-sukoon saans lein...') : t('Ready to begin', 'آغاز کے لیے تیار', 'جاهز للبدء', 'Ready to begin')}
                </span>
              </div>
            </div>

            {/* Play/Pause Controls */}
            <div style={{ display: 'flex', justifyContent: 'center', gap: 12, marginBottom: 24 }}>
              {!isMuraqabahRunning ? (
                <button
                  onClick={handleStartMuraqabah}
                  style={{
                    backgroundColor: '#064E3B',
                    color: '#FEF08A',
                    padding: '14px 36px',
                    borderRadius: 14,
                    border: 'none',
                    fontSize: 16,
                    fontWeight: 800,
                    cursor: 'pointer',
                    boxShadow: '0 4px 14px rgba(6, 78, 59, 0.25)',
                  }}
                >
                  ▶ {t('Start Muraqabah', 'مراقبہ شروع کریں', 'بدء جلسة المراقبة', 'Start Muraqabah')}
                </button>
              ) : (
                <button
                  onClick={handlePauseMuraqabah}
                  style={{
                    backgroundColor: '#D97706',
                    color: '#FFFFFF',
                    padding: '14px 36px',
                    borderRadius: 14,
                    border: 'none',
                    fontSize: 16,
                    fontWeight: 800,
                    cursor: 'pointer',
                  }}
                >
                  ⏸ {t('Pause', 'وقفہ', 'إيقاف مؤقت', 'Pause')}
                </button>
              )}

              <button
                onClick={() => handleResetMuraqabah(muraqabahDuration)}
                style={{
                  backgroundColor: '#F3F4F6',
                  color: '#4B5563',
                  padding: '14px 24px',
                  borderRadius: 14,
                  border: '1px solid #E5E7EB',
                  fontSize: 14,
                  fontWeight: 700,
                  cursor: 'pointer',
                }}
              >
                🔄 {t('Reset', 'دوبارہ ترتیب', 'إعادة ضبط', 'Reset')}
              </button>
            </div>

            <div style={{ display: 'inline-flex', alignItems: 'center', gap: 8, backgroundColor: '#F0FDF4', padding: '6px 14px', borderRadius: 20 }}>
              <span style={{ fontSize: 13, color: '#166534', fontWeight: 600 }}>
                ✨ {t('Completed Stillness Sessions:', 'مکمل شدہ مراقبات:', 'الجلسات المكتملة:', 'Completed Sessions:')}{' '}
                <strong>{muraqabahCompletedSessions}</strong>
              </span>
            </div>
          </div>
        )}

        {/* ========================================================= */}
        {/* TAB 3: BEDTIME 3-QUESTION MUHASABAH */}
        {/* ========================================================= */}
        {activeTab === 'MUHASABAH' && (
          <div style={{ backgroundColor: '#FFFFFF', borderRadius: 20, padding: '30px 28px', border: '1px solid #E5E7EB', boxShadow: '0 4px 16px rgba(0, 0, 0, 0.03)' }}>
            <div style={{ borderBottom: '1px solid #F3F4F6', paddingBottom: 16, marginBottom: 20 }}>
              <span style={{ fontSize: 11, fontWeight: 800, color: '#047857', letterSpacing: 1, textTransform: 'uppercase' }}>
                {t('NIGHTLY INVENTORY (مُحَاسَبَةُ النَّفْسِ قَبْلَ النَّوْمِ)', 'سونے سے پہلے باطنی محاسبہ', 'محاسبة النفس وتطهير الصدر قبل النوم', 'Nightly Bedtime Inventory')}
              </span>
              <h2 style={{ fontSize: 24, fontWeight: 900, color: '#111827', margin: '4px 0 6px' }}>
                {t('Sleep with a Pure Heart: The 3-Question Bedtime Audit', 'دل کا بوجھ اتار کر سوئیں: ۳ سوالی محاسبہ', 'نقاء القلب وتفريغ الصدر من الأحقاد قبل النوم', 'Sleep with a Clean Heart')}
              </h2>
              <p style={{ color: '#6B7280', fontSize: 14, margin: 0 }}>
                {t(
                  'Before your head touches the pillow, free your subconscious from toxic resentment, repent for daily slips, and release all creation from your heart for Allah\'s sake.',
                  'تکیے پر سر رکھنے سے پہلے اپنے دماغ اور دل سے بغض و کینہ صاف کریں، دن بھر کی کوتاہیوں پر استغفار کریں اور سب کو اللہ کی خاطر معاف کر دیں۔',
                  'طهر قلبك من كل غل وحقد واستغفر لذنوب يومك لتنام سليم الصدر قرير العين.',
                  'Sone se pehle dil se bughz o keena saaf karein aur sabko maaf karein.'
                )}
              </p>
            </div>

            {/* 3 Questions Cards */}
            <div style={{ display: 'flex', flexDirection: 'column', gap: 14, marginBottom: 24 }}>
              {/* Question 1 */}
              <div
                onClick={() => setBedtimeChecks((p) => ({ ...p, tongueChecked: !p.tongueChecked }))}
                style={{
                  padding: 16,
                  borderRadius: 14,
                  backgroundColor: bedtimeChecks.tongueChecked ? '#F0FDF4' : '#F9FAFB',
                  border: bedtimeChecks.tongueChecked ? '1.5px solid #86EFAC' : '1px solid #E5E7EB',
                  cursor: 'pointer',
                  display: 'flex',
                  alignItems: 'center',
                  gap: 14,
                }}
              >
                <input
                  type="checkbox"
                  checked={bedtimeChecks.tongueChecked}
                  onChange={() => {}}
                  style={{ accentColor: '#064E3B', width: 20, height: 20, cursor: 'pointer' }}
                />
                <div>
                  <h4 style={{ margin: '0 0 2px', fontSize: 15, fontWeight: 800, color: '#111827' }}>
                    {t('1. Guarding the Tongue (زبان کی حفاظت)', '۱. کیا آج میری زبان نے کسی کو تکلیف پہنچائی؟', '١. هل آذى لساني أحداً اليوم بغيبة أو سخرية؟', '1. Did my tongue wound anyone today?')}
                  </h4>
                  <p style={{ margin: 0, fontSize: 12, color: '#6B7280' }}>
                    {t('Reflected on avoiding backbiting, sarcasm, insults, and harsh words today.', 'غیبت، طنز، بدکلامی اور جھوٹ سے حفاظت پر غور کیا اور کوتاہی پر استغفار کیا۔', 'حاسبت نفسي عن آفات اللسان وعزمت على الاستغفار.', 'Gheebah aur tanz se zuban ki hifazat ka jaiza liya.')}
                  </p>
                </div>
              </div>

              {/* Question 2 */}
              <div
                onClick={() => setBedtimeChecks((p) => ({ ...p, prayersAccounted: !p.prayersAccounted }))}
                style={{
                  padding: 16,
                  borderRadius: 14,
                  backgroundColor: bedtimeChecks.prayersAccounted ? '#F0FDF4' : '#F9FAFB',
                  border: bedtimeChecks.prayersAccounted ? '1.5px solid #86EFAC' : '1px solid #E5E7EB',
                  cursor: 'pointer',
                  display: 'flex',
                  alignItems: 'center',
                  gap: 14,
                }}
              >
                <input
                  type="checkbox"
                  checked={bedtimeChecks.prayersAccounted}
                  onChange={() => {}}
                  style={{ accentColor: '#064E3B', width: 20, height: 20, cursor: 'pointer' }}
                />
                <div>
                  <h4 style={{ margin: '0 0 2px', fontSize: 15, fontWeight: 800, color: '#111827' }}>
                    {t('2. Prayer Presence & Accountability (نماز کی ادائیگی)', '۲. کیا آج کی ۵ نمازیں حاضر قلبی کے ساتھ ادا ہوئیں؟', '٢. هل أديت الصلوات الخمس بحضور وخشوع؟', '2. Were my 5 prayers performed attentively?')}
                  </h4>
                  <p style={{ margin: 0, fontSize: 12, color: '#6B7280' }}>
                    {t('Acknowledged any missed or delayed prayers to be made up tomorrow via 1-tap Qadha.', 'اگر کوئی نماز قضا ہوئی تو کل صبح اسے ادا کرنے کی پختہ نیت کی۔', 'عقدت النية على قضاء ما فاتني من الفرائض.', 'Qadha namaz ko ada karne ki niyat ki.')}
                  </p>
                </div>
              </div>

              {/* Question 3 */}
              <div
                onClick={() => setBedtimeChecks((p) => ({ ...p, sincereTawbah: !p.sincereTawbah }))}
                style={{
                  padding: 16,
                  borderRadius: 14,
                  backgroundColor: bedtimeChecks.sincereTawbah ? '#F0FDF4' : '#F9FAFB',
                  border: bedtimeChecks.sincereTawbah ? '1.5px solid #86EFAC' : '1px solid #E5E7EB',
                  cursor: 'pointer',
                  display: 'flex',
                  alignItems: 'center',
                  gap: 14,
                }}
              >
                <input
                  type="checkbox"
                  checked={bedtimeChecks.sincereTawbah}
                  onChange={() => {}}
                  style={{ accentColor: '#064E3B', width: 20, height: 20, cursor: 'pointer' }}
                />
                <div>
                  <h4 style={{ margin: '0 0 2px', fontSize: 15, fontWeight: 800, color: '#111827' }}>
                    {t('3. Sincere Repentance (سچی توبہ و استغفار)', '۳. آج کی تمام لغزشوں پر اللہ سے سچی توبہ کی؟', '٣. استغفار صادق وتجديد النية على طاعة الله غداً؟', '3. Sincere Istighfar and renewed intention?')}
                  </h4>
                  <p style={{ margin: 0, fontSize: 12, color: '#6B7280' }}>
                    {t('Recited Astaghfirullah thrice, resolving not to repeat known sins tomorrow.', '۳ بار خلوصِ دل سے استغفار پڑھا اور کل ایک نئی نیکی کا آغاز کرنے کا عزم کیا۔', 'استغفرت الله ثلاثاً وعقدت العزم على عدم العود.', '3 bar Astaghfirullah parh kar tauba ki.')}
                  </p>
                </div>
              </div>
            </div>

            {/* BIG ACTION: FORGIVE ALL MANKIND BUTTON */}
            <div style={{ backgroundColor: '#FEF3C7', padding: '20px 24px', borderRadius: 16, border: '1px solid #FDE68A', textAlign: 'center' }}>
              <span style={{ fontSize: 24, display: 'block', marginBottom: 4 }}>🕊️</span>
              <h3 style={{ fontSize: 18, fontWeight: 900, color: '#92400E', margin: '0 0 6px' }}>
                {t('The Masterwork of the Sahabah: «سلامة الصدر»', 'صحابہ کرام کا اعلیٰ ترین عمل: «سلامتِ صدر» (سب کو معاف کرنا)', 'أفضل خصال الصحابة: سلامة الصدر ومسامحة الخلق', 'Salamat al-Sadr: Forgiving All')}
              </h3>
              <p style={{ fontSize: 13, color: '#78350F', maxWidth: 600, margin: '0 auto 16px', lineHeight: 1.5 }}>
                {t(
                  'The Prophet ﷺ pointed to a man and said: "He is from the people of Paradise." His only unique habit was: every night before sleeping, he forgave every Muslim who had backbitten or wronged him.',
                  'حضور نبی کریم ﷺ نے ایک صحابی کے بارے میں فرمایا کہ یہ جنتی ہے۔ ان کا کوئی خاص اضافی عمل نہیں تھا سوائے اس کے کہ وہ رات کو سوتے وقت ہر اس شخص کو معاف کر دیتے تھے جس نے ان کی حق تلفی کی ہو۔',
                  'قال النبي ﷺ عن رجل: «يطلع عليكم الآن رجل من أهل الجنة»، فكان سره أنه لا ينام وفي قلبه غل على أحد.',
                  'Raat ko sabko dil se maaf karke sona jannati logon ka aalam-e-khulus hai.'
                )}
              </p>

              <button
                onClick={handleForgiveEveryone}
                disabled={forgiveAllClicked}
                style={{
                  backgroundColor: forgiveAllClicked ? '#047857' : '#B45309',
                  color: '#FFFFFF',
                  padding: '12px 28px',
                  borderRadius: 12,
                  border: 'none',
                  fontSize: 15,
                  fontWeight: 800,
                  cursor: forgiveAllClicked ? 'default' : 'pointer',
                  boxShadow: '0 4px 12px rgba(180, 83, 9, 0.2)',
                  transition: 'all 0.2s ease',
                }}
              >
                {forgiveAllClicked
                  ? t('✓ I Have Forgiven All for Allah\'s Sake', '✓ الحمد للہ، میں نے سب کو اللہ کی رضا کے لیے معاف کیا', '✓ تم العفو عن جميع المسلمين لوجه الله', '✓ Sabko Allah ke liye maaf kar diya')
                  : t('Forgive All Who Hurt Me Tonight (اللہ کی خاطر سب کو معاف کیا)', 'اللہ کی خاطر آج سب کو معاف کر دیا', 'أعفو عن كل من ظلمني الليلة لوجه الله', 'Forgive Everyone Tonight')}
              </button>
            </div>

            <div style={{ marginTop: 20, textAlign: 'center' }}>
              <Link
                href="/reflections"
                style={{ fontSize: 13, color: '#064E3B', fontWeight: 700, textDecoration: 'underline' }}
              >
                {t('Open Full Private Reflections Vault & Written Journal ➔', 'مکمل نجی محاسبہ والٹ و ڈائری کھولیں ➔', 'فتح خزانة الخواطر والمحاسبة الكاملة ➔', 'Open Full Reflections Vault ➔')}
              </Link>
            </div>
          </div>
        )}

        {/* ========================================================= */}
        {/* TAB 4: THE 17 CLASSICAL TASAWWUF MASTERWORKS SHELF */}
        {/* ========================================================= */}
        {activeTab === 'LIBRARY' && (
          <div>
            <div style={{ marginBottom: 16 }}>
              <h2 style={{ fontSize: 20, fontWeight: 800, color: '#111827', margin: '0 0 6px' }}>
                {t('Canonical Tasawwuf & Ihsan Masterworks in AMAL Library', 'امل کتب خانے میں تصوف و تزکیہ کی ۱۷ مستند کتب', 'أمهات كتب التزكية والتصوف المعتمدة في مكتبة أمل', 'Classical Tasawwuf Books Shelf')}
              </h2>
              <p style={{ color: '#6B7280', fontSize: 14, margin: 0 }}>
                {t(
                  'Classical Tasawwuf canon: Access curated core chapters, root-cause diagnostics, and full digitized manuscripts via our verified Waqf library.',
                  'تصوف و احسان کی امہات الکتب: بنیادی منتخب اسباق، دل کے امراض کا باقاعدہ علاج، اور مستند اوقافی نسخہ جات تک براہِ راست رسائی۔',
                  'أمهات كتب التزكية: خلاصات دراسية معتمدة مع إمكانية تصفح المخطوطات والنسخ الوقفية الكاملة.',
                  'Classical Tasawwuf Canon: Muntakhab asbaaq, ilaj, aur Waqf manuscripts ke sath.'
                )}
              </p>
            </div>

            <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(300px, 1fr))', gap: 14 }}>
              {[
                {
                  id: 'CANON-TAZ-001',
                  titleAr: 'إحياء علوم الدين (٤ مجلدات)',
                  titleEn: 'Ihya Ulum al-Din',
                  titleUr: 'احیاء علوم الدین (۴ جلدیں مکمل)',
                  author: 'حجة الإسلام الإمام أبو حامد الغزالي (ت ٥٠٥ هـ)',
                  desc: 'دل کے مہلکات و منجیات، اخلاص و نیت، اور توبہ کا عظیم انسائیکلوپیڈیا۔',
                  href: '/library?workId=CANON-TAZ-001',
                  badge: 'TIER A CANON',
                },
                {
                  id: 'CANON-TAZ-014',
                  titleAr: 'كشف المحجوب',
                  titleEn: 'Kashf al-Mahjub',
                  titleUr: 'کشف المحجوب (سید علی ہجویری داتا گنج بخشؒ)',
                  author: 'سيد علي بن عثمان الهجويري (ت ٤٦٥ هـ)',
                  desc: 'فارسی تصوف کی سب سے پہلی اور معتبر ترین کتاب؛ شریعت و طریقت کی تطبیق۔',
                  href: '/library?workId=CANON-TAZ-014',
                  badge: 'FIRST PERSIAN SUFI CANON',
                },
                {
                  id: 'CANON-TAZ-004',
                  titleAr: 'الحكم العطائية',
                  titleEn: 'Al-Hikam al-Ata\'iyyah',
                  titleUr: 'حکم عطائیہ (ابن عطاء اللہ اسکندریؒ)',
                  author: 'الإمام أحمد بن عطاء الله السكندري (ت ٧٠٩ هـ)',
                  desc: 'حکمت و بصیرت کے مختصر مگر دل کی آنکھیں کھول دینے والے مقولے۔',
                  href: '/library?workId=CANON-TAZ-004',
                  badge: 'SPIRITUAL APHORISMS',
                },
                {
                  id: 'CANON-TAZ-002',
                  titleAr: 'الغنية لطالبي طريق الحق',
                  titleEn: 'Al-Ghunyah li-Talibi Tariq al-Haqq',
                  titleUr: 'الغنیہ لطالبی طریق الحق (غوث الاعظمؒ)',
                  author: 'الشيخ عبد القادر الجيلاني (ت ٥٦١ هـ)',
                  desc: 'سالکین کی تربیت، آدابِ شریعت، اور باطنی پاکیزگی کا شاہکار نصاب۔',
                  href: '/library?workId=CANON-TAZ-002',
                  badge: 'QADIRI MASTERWORK',
                },
                {
                  id: 'CANON-TAZ-005',
                  titleAr: 'فتوح الغيب',
                  titleEn: 'Futuh al-Ghayb',
                  titleUr: 'فتوح الغیب (۷۸ بصیرت افروز مقالات)',
                  author: 'الشيخ عبد القادر الجيلاني (ت ٥٦١ هـ)',
                  desc: 'نفس کشی، تسلیم و رضا، اور اخلاص پر غوث الاعظم کے دل دہلا دینے والے ارشادات۔',
                  href: '/library?workId=CANON-TAZ-005',
                  badge: 'DISCOURSES OF PURITY',
                },
                {
                  id: 'CANON-TAZ-013',
                  titleAr: 'كيمياء السعادة',
                  titleEn: 'Kimiya-e-Sa\'adat',
                  titleUr: 'کیمیائے سعادت (امام غزالیؒ)',
                  author: 'الإمام أبو حامد الغزالي (ت ٥٠٥ هـ)',
                  desc: 'خود شناسی، خدا شناسی، دنیا کی حقیقت اور آخرت کی سعادت کی کیمیا۔',
                  href: '/library?workId=CANON-TAZ-013',
                  badge: 'PERSIAN ETHICS',
                },
              ].map((book) => (
                <div
                  key={book.id}
                  style={{
                    backgroundColor: '#FFFFFF',
                    padding: '18px',
                    borderRadius: 14,
                    border: '1px solid #E5E7EB',
                    boxShadow: '0 2px 8px rgba(0,0,0,0.03)',
                    display: 'flex',
                    flexDirection: 'column',
                    justifyContent: 'space-between',
                  }}
                >
                  <div>
                    <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: 6 }}>
                      <span style={{ fontSize: 10, fontWeight: 800, color: '#047857', backgroundColor: '#ECFDF5', padding: '3px 8px', borderRadius: 6 }}>
                        {book.badge}
                      </span>
                      <span style={{ fontSize: 11, color: '#9CA3AF' }}>{book.id}</span>
                    </div>
                    <h3 style={{ fontSize: 16, fontWeight: 800, color: '#111827', margin: '4px 0 2px' }}>
                      {isUrdu ? book.titleUr : isArabic ? book.titleAr : book.titleEn}
                    </h3>
                    <span style={{ fontSize: 12, color: '#4B5563', fontWeight: 600, display: 'block', marginBottom: 8 }}>
                      {book.author}
                    </span>
                    <p style={{ fontSize: 12, color: '#6B7280', margin: '0 0 14px', lineHeight: 1.4 }}>
                      {book.desc}
                    </p>
                  </div>

                  <Link
                    href={book.href}
                    style={{
                      display: 'inline-flex',
                      alignItems: 'center',
                      justifyContent: 'center',
                      gap: 6,
                      backgroundColor: '#064E3B',
                      color: '#FEF08A',
                      padding: '10px 16px',
                      borderRadius: 10,
                      textDecoration: 'none',
                      fontWeight: 700,
                      fontSize: 13,
                    }}
                  >
                    📖 {t('Study in Library (Chapters & Manuscript)', 'کتب خانے میں مطالعہ و مراجع', 'مطالعة في المكتبة (الفصول والمخطوط)', 'Study in Library')}
                  </Link>
                </div>
              ))}
            </div>

            <div style={{ marginTop: 20, textAlign: 'center' }}>
              <Link
                href="/library"
                style={{ fontSize: 14, color: '#064E3B', fontWeight: 800, textDecoration: 'underline' }}
              >
                {t('View All Canonical Works in the AMAL Library ➔', 'کتب خانہ السواد الاعظم کی تمام کتب دیکھیں ➔', 'استعراض جميع كتب المكتبة الجامعة ➔', 'View All Canonical Books in the AMAL Library ➔')}
              </Link>
            </div>
          </div>
        )}
      </main>
    </div>
  );
}
