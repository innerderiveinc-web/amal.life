import { WOMEN_BOOK_COUNT, SAHABIYYAT_COUNT_LABEL_EN, SAHABIYYAT_COUNT_LABEL_URDU, SAHABIYYAT_COUNT_LABEL_ARABIC, JOURNEY_COUNT, JOURNEY_MIN_DAYS, JOURNEY_MAX_DAYS, LIBRARY_ENTRY_COUNT, LIBRARY_BADGE_BREAKDOWN_LABEL } from '../../lib/content-counts';

export interface NavigationItem {
  title: string;
  titleUrdu: string;
  titleArabic?: string;
  titleRoman?: string;
  href: string;
  icon: string;
}

// Pillar 1: Ibadah & Daily Rhythm (عبادت و معمولات)
export const ibadatItems: NavigationItem[] = [
  { title: 'Auqat-e-Namaz & Qibla', titleUrdu: 'نماز کے اوقات و قبلہ', titleArabic: 'مواقيت الصلاة والقبلة', titleRoman: 'Namaz ke Auqaat & Qibla', href: '/prayer', icon: '☾' },
  { title: 'Morning & Evening Adhkar', titleUrdu: 'صبح و شام کے اذکار', titleArabic: 'أذكار الصباح والمساء', titleRoman: 'Subah aur Shaam ke Adhkar', href: '/adhkar', icon: '☀' },
  { title: 'Digital Masnoon Tasbih', titleUrdu: 'مسنون تسبیح کاؤنٹر', titleArabic: 'المسبحة الإلكترونية المسنونة', titleRoman: 'Masnoon Tasbih Counter', href: '/tasbih', icon: '○' },
  { title: 'Hijri Calendar & Fasting', titleUrdu: 'ہجری کیلنڈر و روزے', titleArabic: 'التقويم الهجري وأيام الصيام', titleRoman: 'Hijri Calendar aur Rozey', href: '/calendar', icon: '☾' },
  { title: 'Hajj & Umrah Pilgrimage Guide', titleUrdu: 'حج و عمرہ رہنمائی', titleArabic: 'دليل الحج والعمرة المعتمد', titleRoman: 'Hajj & Umrah Guide', href: '/hajj', icon: '✦' },
];

// Pillar 2: Quran & Sacred Knowledge (قرآن و علومِ سلف)
export const ilmItems: NavigationItem[] = [
  { title: 'Al-Quran Al-Kareem (114 Surahs)', titleUrdu: 'قرآن کریم (کنز الایمان)', titleArabic: 'القرآن الكريم (١١٤ سورة)', titleRoman: 'Quran Kareem (Kanz-ul-Iman)', href: '/quran', icon: '❦' },
  { title: 'Quran Audio Hub (4 Master Qurra)', titleUrdu: 'تلاوت قرآن (۴ قراء)', titleArabic: 'تلاوات القرآن (٤ قراء)', titleRoman: 'Quran Audio (4 Mashhoor Qurra)', href: '/quran?tab=audio', icon: '♪' },
  { title: 'Word-by-Word Tajweed & Makharij', titleUrdu: 'تجوید و مخارج آڈیو', titleArabic: 'أحكام التجويد والمخارج', titleRoman: 'Tajweed & Makharij Audio', href: '/quran?tab=tajweed', icon: '♫' },
  { title: 'Ayah Wisdom & Sunnah Cards Studio', titleUrdu: 'قرآنی حکمت و تدبر کارڈز', titleArabic: 'بطاقات الحكمة والتدبر', titleRoman: 'Quranic Wisdom Cards', href: '/wisdom', icon: '✦' },
  { title: `Classical Library (${LIBRARY_ENTRY_COUNT} entries: ${LIBRARY_BADGE_BREAKDOWN_LABEL})`, titleUrdu: `کتب خانہ (${LIBRARY_ENTRY_COUNT} اندراجات: ${LIBRARY_BADGE_BREAKDOWN_LABEL})`, titleArabic: `المكتبة التراثية (${LIBRARY_ENTRY_COUNT} إدراجاً: ${LIBRARY_BADGE_BREAKDOWN_LABEL})`, titleRoman: `Classical Library (${LIBRARY_ENTRY_COUNT} catalogue entries: ${LIBRARY_BADGE_BREAKDOWN_LABEL})`, href: '/library', icon: '▦' },
  { title: 'Living Sirah & Shama\'il Audiobooks', titleUrdu: 'سیرت النبی ﷺ و شمائل آڈیو بکس', titleArabic: 'السيرة العطرة والشمائل المحمدية', titleRoman: 'Sirat-un-Nabi ﷺ & Shamail Audiobooks', href: '/audio?tab=SIRAH', icon: '✿' },
  { title: 'Classical Dars & Knowledge Vault', titleUrdu: 'خطبات و درس کا خزانہ', titleArabic: 'خزانة الدروس والخطب', titleRoman: 'Dars & Bayan Vault', href: '/vault', icon: '⌂' },
];

// Pillar 3: Family & Sisters Sanctuary (خاندان و گوشۂ نسواں)
export const familySistersItems: NavigationItem[] = [
  { title: 'The Sisters Sanctuary (Amal Nisa)', titleUrdu: 'گوشۂ خواتین و صحابیات', titleArabic: 'واحة المرأة المسلمة والصحابيات', titleRoman: 'Sisters Sanctuary (Khawateen & Sahabiyyat)', href: '/sisters', icon: '✿' },
  { title: `${WOMEN_BOOK_COUNT} Women's Books (muntakhab asbaaq / khulasa)`, titleUrdu: `${WOMEN_BOOK_COUNT} کتبِ نسواں (جنتی زیور وغیرہ)`, titleArabic: `${WOMEN_BOOK_COUNT} كتاباً في فقه المرأة`, titleRoman: `Khawateen ki ${WOMEN_BOOK_COUNT} kitabein — muntakhab asbaaq/khulasa (Jannati Zewar)`, href: '/sisters?tab=library', icon: '❦' },
  { title: SAHABIYYAT_COUNT_LABEL_EN, titleUrdu: SAHABIYYAT_COUNT_LABEL_URDU, titleArabic: SAHABIYYAT_COUNT_LABEL_ARABIC, titleRoman: SAHABIYYAT_COUNT_LABEL_EN, href: '/sisters?tab=sahabiyyat', icon: '✿' },
  { title: 'Taharah & Hanafi Fiqh Guide', titleUrdu: 'احکامِ طہارت و حیض', titleArabic: 'أحكام الطهارة والحيض والنفاس', titleRoman: 'Taharah & Khawateen ke Ahkaam', href: '/sisters?tab=fiqh', icon: '⚖' },
  { title: 'Motherhood & Family Duas', titleUrdu: 'ماؤں کی دعائیں و برکت', titleArabic: 'أدعية الأمهات والبركة الأسرية', titleRoman: 'Maaon aur Family ki Duayein', href: '/sisters?tab=duas', icon: '♡' },
  { title: 'Family Deen OS & Child Tarbiyah', titleUrdu: 'فیملی سرکل و معمولات', titleArabic: 'نظام الأسرة وتربية الأبناء', titleRoman: 'Family Deen Hub & Tarbiyah', href: '/family', icon: '⌂' },
];

// Pillar 4: Fiqh, Miras & Suluk Journeys (احکام، میراث و سلوک)
export const ahkamItems: NavigationItem[] = [
  { title: 'Zakat & Gold Jewelry Calculator', titleUrdu: 'زکوٰۃ و نصاب کیلکولیٹر', titleArabic: 'حاسبة الزكاة والذهب والنصاب', titleRoman: 'Zakat & Gold Calculator', href: '/calculator?tab=zakat', icon: '◉' },
  { title: 'Miras (Fara\'id) Shares & PDF', titleUrdu: 'میراث و فرائض تقسیم', titleArabic: 'قسمة المواريث والفرائض الشرعية', titleRoman: 'Miras & Property Share Calculator', href: '/calculator?tab=miras', icon: '❦' },
  { title: 'Qadha-e-Umri & Contemporary Fiqh', titleUrdu: 'قضائے عمری و جدید فقہی مسائل', titleArabic: 'قضاء الفوائت والفقه المعاصر', titleRoman: 'Qadha-e-Umri & Naye Fiqhi Masail', href: '/calculator?tab=qadha', icon: '◐' },
  { title: 'Deen Decision Room (Mufti Packet)', titleUrdu: 'ڈیسیژن روم (مفتی پیکٹ)', titleArabic: 'غرفة القرارات الشرعية', titleRoman: 'Decision Room (Mufti Packet)', href: '/decision-room', icon: '⚖' },
  { title: 'Tazkiyah & Spiritual Clinic', titleUrdu: 'تزکیۂ نفس و باطنی شفا خانہ', titleArabic: 'تزكية النفس والعيادة الروحية', titleRoman: 'Tazkiyah & Spiritual Clinic', href: '/tazkiyah', icon: '❧' },
  { title: `${JOURNEY_COUNT} Structured Journeys (Suluk, ${JOURNEY_MIN_DAYS}–${JOURNEY_MAX_DAYS} Days)`, titleUrdu: `${JOURNEY_COUNT} منظم دینی سفر (سلوک، ${JOURNEY_MIN_DAYS}–${JOURNEY_MAX_DAYS} روزہ)`, titleArabic: `${JOURNEY_COUNT} رحلات إيمانية منظمة (السلوك، ${JOURNEY_MIN_DAYS}–${JOURNEY_MAX_DAYS} يوماً)`, titleRoman: `${JOURNEY_COUNT} Deeni Journeys (${JOURNEY_MIN_DAYS}–${JOURNEY_MAX_DAYS} Din)`, href: '/journeys', icon: '➔' },
  { title: 'Niyyah Goals & Spiritual Baselines', titleUrdu: 'دینی اہداف و نیت', titleArabic: 'الأهداف الإيمانية والنيات', titleRoman: 'Deeni Goals & Niyyah Tracker', href: '/goals', icon: '◎' },
  { title: 'Private Muhasabah Vault', titleUrdu: 'شام کا محاسبہ', titleArabic: 'المحاسبة المسائية الخاصة', titleRoman: 'Daily Reflection (Aaj ka Jaiza)', href: '/reflections', icon: '✎' },
  { title: 'Deen Replay Annual Review', titleUrdu: 'دین ری پلے (سالانہ جائزہ)', titleArabic: 'المراجعة السنوية للحياة الإيمانية', titleRoman: 'Deen Replay (Salana Review)', href: '/replay', icon: '↻' },
];

export const allApps: NavigationItem[] = [
  ...ibadatItems,
  ...ilmItems,
  ...familySistersItems,
  ...ahkamItems,
  { title: 'Canonical Evidence Explorer', titleUrdu: 'کتبِ معتبرہ سے تلاش و رہنمائی', titleArabic: 'البحث في الأدلة المعتمدة', titleRoman: 'Ask Scholar / Kitabon se Khoj', href: '/ask', icon: '✎' },
  { title: 'Security & Trust Vault', titleUrdu: 'پرائیویسی و امانت سینٹر', titleArabic: 'خزانة الأمان والخصوصية', titleRoman: 'Privacy & Security Center', href: '/privacy', icon: '⬡' },
  { title: 'Plans, Billing & Workspaces', titleUrdu: 'پلانز، بلنگ اور ورک اسپیس', titleArabic: 'الباقات والفوترة ومساحات العمل', titleRoman: 'Plans, Billing & Workspaces', href: '/pricing', icon: '▭' },
  { title: 'System Settings Control Center', titleUrdu: 'مرکزی ترتیبات', titleArabic: 'مركز الإعدادات الشامل', titleRoman: 'Settings & Preferences', href: '/settings', icon: '⚙' },
  { title: 'About & Methodology', titleUrdu: 'تعارف و منہج عمل', titleArabic: 'عن المنظومة والمنهج الشرعي', titleRoman: 'About AMAL OS (Hamara Maqsad)', href: '/about', icon: '☾' },
];

/** Total menu links shown in the All Apps launcher (derived, never hardcode). */
export const ALL_APPS_COUNT = allApps.length;
