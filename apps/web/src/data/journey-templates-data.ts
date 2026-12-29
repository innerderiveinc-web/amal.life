/**
 * Journey Templates Data & Day-by-Day Micro-Actions
 *
 * Implements evidence-based, compassionate prophetic roadmaps for spiritual progression.
 * Each template contains handcrafted day-by-day actions, authentic Hadith/Quran references,
 * phase breakdowns, and muhasabah prompts.
 */

export interface JourneyDayPlan {
  day: number;
  phase: number;
  phaseName: string;
  phaseNameRomanUrdu?: string;
  title: string;
  titleRomanUrdu?: string;
  action: string;
  actionRomanUrdu?: string;
  evidence: {
    text: string;
    reference: string;
  };
  reflectionPrompt: string;
  reflectionPromptRomanUrdu?: string;
}

export interface JourneyTemplateDetails {
  id: string;
  title: string;
  titleRomanUrdu?: string;
  durationDays: number;
  phaseCount: number;
  phases: {
    phase: number;
    name: string;
    nameRomanUrdu?: string;
    daysRange: string;
    focus: string;
    focusRomanUrdu?: string;
  }[];
  description: string;
  descriptionRomanUrdu?: string;
  days: JourneyDayPlan[];
}

export const JOURNEY_TEMPLATES: Record<string, JourneyTemplateDetails> = {
  // 1. FAJR RECOVERY (14 Days)
  'tmpl-fajr-14d': {
    id: 'tmpl-fajr-14d',
    title: '14-Day Fajr Recovery',
    durationDays: 14,
    phaseCount: 3,
    phases: [
      { phase: 1, name: 'Foundation', daysRange: 'Days 1–4', focus: 'Sleep sanctuary, reducing friction, establishing sincere Niyyah' },
      { phase: 2, name: 'Anchoring', daysRange: 'Days 5–9', focus: 'Consistent circadian rhythm, untying morning knots, immediate Wudhu' },
      { phase: 3, name: 'Sustainability', daysRange: 'Days 10–14', focus: 'Post-Fajr remembrance, Jama’ah anchor, long-term steadfastness' },
    ],
    description: 'A compassionate, evidence-backed progression to establish consistent Fajr prayer without spiritual burnout or shame.',
    days: [
      {
        day: 1,
        phase: 1,
        phaseName: 'Foundation',
        title: 'Sincere Niyyah & Sleep Sanctuary',
        action: 'Turn off all social media screens 45 minutes before sleep. Make a clear, conscious intention (Niyyah) in your heart: "I intend to wake for Fajr solely for the pleasure of Allah."',
        evidence: {
          text: 'Actions are judged by intentions, and every person will get what they intended.',
          reference: 'Sahih al-Bukhari 1',
        },
        reflectionPrompt: 'What distraction in your evening routine usually delays your sleep, and how can you gently replace it?',
      },
      {
        day: 2,
        phase: 1,
        phaseName: 'Foundation',
        title: 'Physical Alarm Displacement',
        action: 'Place your phone or alarm clock across the room so that turning it off requires you to stand up out of bed. Never leave it within arm reach.',
        evidence: {
          text: 'During sleep, Satan ties three knots at the back of one’s head. When one wakes and remembers Allah, one knot is untied.',
          reference: 'Sahih al-Bukhari 1142',
        },
        reflectionPrompt: 'Notice the physical momentum: once your feet touch the floor, the battle is already half won.',
      },
      {
        day: 3,
        phase: 1,
        phaseName: 'Foundation',
        title: 'Immediate Wudhu & First Sunnah Dua',
        action: 'The moment your eyes open, recite: "Alhamdulillahilladhi ahyana ba’da ma amatana wa ilayhin-nushur" and proceed directly to wash your face with cool water.',
        evidence: {
          text: 'If he makes wudhu, the second knot is untied; if he prays, all knots are untied and he begins his morning energetic and cheerful.',
          reference: 'Sahih al-Bukhari 1142',
        },
        reflectionPrompt: 'How did refreshing your face and limbs change your morning mental clarity?',
      },
      {
        day: 4,
        phase: 1,
        phaseName: 'Foundation',
        title: 'Gentle Minimum: 2 Sunnah Rakat',
        action: 'Perform the two Sunnah rak’ahs before the Fajr obligatory prayer with unhurried recitation and calm pauses.',
        evidence: {
          text: 'The two rak’ahs before dawn are better than this world and everything in it.',
          reference: 'Sahih Muslim 725',
        },
        reflectionPrompt: 'Appreciate the immense dignity Allah has granted in just two light rak’ahs.',
      },
      {
        day: 5,
        phase: 2,
        phaseName: 'Anchoring',
        title: 'Prophetic Evening Routine (Post-Isha Discipline)',
        action: 'Conclude evening meals and work soon after Isha. Avoid lengthy conversations or midnight entertainment that steals sleep.',
        evidence: {
          text: 'The Messenger of Allah ﷺ disliked sleeping before Isha and engaging in conversation after it.',
          reference: 'Sahih al-Bukhari 568',
        },
        reflectionPrompt: 'How does sleeping 30 minutes earlier affect your morning alertness?',
      },
      {
        day: 6,
        phase: 2,
        phaseName: 'Anchoring',
        title: 'Wudhu Before Sleep & Right-Side Sunnah',
        action: 'Sleep in a state of Wudhu on your right side. Recite Ayat al-Kursi and the three Quls into your palms, wiping over your body.',
        evidence: {
          text: 'When you go to bed, perform ablution as you do for prayer, then lie down on your right side.',
          reference: 'Sahih al-Bukhari 247',
        },
        reflectionPrompt: 'Feel the peace of surrendering your soul to Allah before entering sleep.',
      },
      {
        day: 7,
        phase: 2,
        phaseName: 'Anchoring',
        title: 'Adhan Response & Du’a of Waseelah',
        action: 'Wake up with the Adhan. Repeat the words of the Mu’adhin with focus, then recite the Sunnah Du’a after the Adhan asking for al-Waseelah for the Prophet ﷺ.',
        evidence: {
          text: 'When you hear the caller, repeat what he says, then send blessings upon me.',
          reference: 'Sahih Muslim 384',
        },
        reflectionPrompt: 'Did responding to the call make you feel invited by the Creator?',
      },
      {
        day: 8,
        phase: 2,
        phaseName: 'Anchoring',
        title: 'Overcoming Friction: Zero Guilt Reset',
        action: 'If you ever wake up late or miss the congregation, pray immediately upon waking without self-blame, despair, or giving up the entire day.',
        evidence: {
          text: 'Whoever forgets a prayer or sleeps through it, its expiation is to pray it when he remembers.',
          reference: 'Sahih Muslim 684',
        },
        reflectionPrompt: 'Remember that repentance and immediate resumption are beloved to Allah; despair is the whisper of Shaytan.',
      },
      {
        day: 9,
        phase: 2,
        phaseName: 'Anchoring',
        title: 'Morning Post-Prayer Adhkar',
        action: 'Remain seated after your Fajr prayer for 5 minutes. Recite Astaghfirullah (3x), Ayat al-Kursi, and the morning protection Adhkar.',
        evidence: {
          text: 'Whoever reads Ayat al-Kursi after every obligatory prayer, nothing prevents him from entering Paradise except death.',
          reference: 'Sunan an-Nasa’i (as-Sunan al-Kubra 9848)',
        },
        reflectionPrompt: 'Notice the serenity of starting your day with Allah’s remembrance instead of morning anxiety.',
      },
      {
        day: 10,
        phase: 3,
        phaseName: 'Sustainability',
        title: 'Community & Household Anchor',
        action: 'If you are able, pray Fajr in congregation at the masjid; if at home, invite your spouse, sibling, or family member to pray together.',
        evidence: {
          text: 'Whoever prays the dawn prayer in congregation is under the protection and guarantee of Allah.',
          reference: 'Sahih Muslim 657',
        },
        reflectionPrompt: 'How does collective worship uplift your personal steadfastness?',
      },
      {
        day: 11,
        phase: 3,
        phaseName: 'Sustainability',
        title: 'Light Evening Nourishment',
        action: 'Practice moderation at dinner. Eat a lighter meal at least 2 to 3 hours before sleep to prevent heaviness and lethargy in the morning.',
        evidence: {
          text: 'A human fills no vessel worse than his stomach. A few bites to keep his back upright are sufficient.',
          reference: 'Jami` at-Tirmidhi 2380',
        },
        reflectionPrompt: 'Notice how your body feels lighter and waking is effortless when you avoid heavy late meals.',
      },
      {
        day: 12,
        phase: 3,
        phaseName: 'Sustainability',
        title: 'The Witnessed Recitation of Dawn',
        action: 'Recite at least 5 to 10 verses of the Noble Quran during or right after Fajr, pondering over their meanings.',
        evidence: {
          text: 'Establish prayer at the decline of the sun until the darkness of the night and recite the Quran at dawn. Indeed, the recitation of dawn is ever witnessed.',
          reference: 'Surah Al-Isra 17:78',
        },
        reflectionPrompt: 'The angels of night and day meet at dawn. How does this verse inspire your presence in prayer?',
      },
      {
        day: 13,
        phase: 3,
        phaseName: 'Sustainability',
        title: 'Support Network & Brotherhood',
        action: 'Agree with a friend, sibling, or companion to give each other a gentle Fajr wake-up call or check-in message.',
        evidence: {
          text: 'The believers are like a single structure, each part strengthening the other.',
          reference: 'Sahih al-Bukhari 481',
        },
        reflectionPrompt: 'Who in your circle can you uplift while they also keep you accountable?',
      },
      {
        day: 14,
        phase: 3,
        phaseName: 'Sustainability',
        title: 'Milestone Muhasabah & Du’a of Istiqamah',
        action: 'Complete your 14th day. Sit in gratitude, give charity (even a small amount), and make sincere Du’a for continuous lifelong steadfastness (Istiqamah).',
        evidence: {
          text: 'O Turner of the hearts, keep my heart firm upon Your religion (Ya Muqallib al-qulub, thabbit qalbi \'ala deenik).',
          reference: 'Jami` at-Tirmidhi 2140',
        },
        reflectionPrompt: 'Look back at Day 1 versus today. Celebrate the grace of Allah that allowed you to show up for 14 days.',
      },
    ],
  },

  // 2. SALAH CONSISTENCY & KHUSHU (21 Days)
  'tmpl-salah-consistency': {
    id: 'tmpl-salah-consistency',
    title: 'Salah Consistency & Presence',
    durationDays: 21,
    phaseCount: 3,
    phases: [
      { phase: 1, name: 'Timeliness', daysRange: 'Days 1–7', focus: 'Praying on time and eliminating procrastination across the five daily prayers' },
      { phase: 2, name: 'Khushu (Presence)', daysRange: 'Days 8–14', focus: 'Physical stillness, contemplating recitations, and unrushed bowing and prostration' },
      { phase: 3, name: 'Retention & Sunan', daysRange: 'Days 15–21', focus: 'Anchoring rawatib Sunnahs, post-prayer dhikr, and long-term habit protection' },
    ],
    description: 'Anchor the five daily prayers into your daily schedule with gentle friction adaptation.',
    days: [
      {
        day: 1,
        phase: 1,
        phaseName: 'Timeliness',
        title: 'Day 1: The Adhan Stop Rule',
        action: 'The moment you hear or see the Adhan notification today, drop non-urgent tasks within 5 minutes and prepare for prayer.',
        evidence: {
          text: 'The most beloved deed to Allah is the prayer offered at its proper time.',
          reference: 'Sahih al-Bukhari 527',
        },
        reflectionPrompt: 'How does prioritizing Allah’s call over worldly notifications shift your inner calm?',
      },
      {
        day: 2,
        phase: 1,
        phaseName: 'Timeliness',
        title: 'Day 2: Conscious Ablution (Wudhu of Light)',
        action: 'Perform your Wudhu today slowly and mindfully. Recite Bismillah before starting, and the post-Wudhu Shahadah upon finishing.',
        evidence: {
          text: 'Whoever performs wudhu well, his sins come out from his body, even from under his nails.',
          reference: 'Sahih Muslim 245',
        },
        reflectionPrompt: 'Feel the water washing away not just physical dirt, but the fatigue and stress of the dunya.',
      },
      {
        day: 3,
        phase: 1,
        phaseName: 'Timeliness',
        title: 'Day 3: Midday Dhuhr Calendar Block',
        action: 'Schedule a protected 15-minute slot in your calendar or workday for Dhuhr prayer before midday meetings begin.',
        evidence: {
          text: 'Establish prayer, give zakah, and bow with those who bow.',
          reference: 'Surah Al-Baqarah 2:43',
        },
        reflectionPrompt: 'Notice how stepping away from work in the middle of the day restores your clarity and reduces burnout.',
      },
      {
        day: 4,
        phase: 1,
        phaseName: 'Timeliness',
        title: 'Day 4: Guarding Asr (The Middle Prayer)',
        action: 'Guard your Asr prayer strictly today. Complete it well before the yellowing of the sun towards sunset.',
        evidence: {
          text: 'Whoever misses the Asr prayer, it is as if he lost his family and property.',
          reference: 'Sahih al-Bukhari 552',
        },
        reflectionPrompt: 'Asr occurs during the peak afternoon rush. How did guarding this prayer anchor your discipline?',
      },
      {
        day: 5,
        phase: 1,
        phaseName: 'Timeliness',
        title: 'Day 5: Prompt Maghrib at Dusk',
        action: 'Pray Maghrib right at sunset without letting evening errands delay it into the twilight darkness.',
        evidence: {
          text: 'My Ummah will continue to be upon good as long as they do not delay Maghrib until the stars intertwine.',
          reference: 'Sunan Abi Dawud 418',
        },
        reflectionPrompt: 'Reflect upon the transition of day into night as a reminder of the swift passage of time.',
      },
      {
        day: 6,
        phase: 1,
        phaseName: 'Timeliness',
        title: 'Day 6: Isha Before Slumber',
        action: 'Offer Isha in the earlier part of the evening. Avoid postponing it until you are half asleep.',
        evidence: {
          text: 'Were it not that I would burden my Ummah, I would order them to delay Isha prayer to a third of the night.',
          reference: 'Sahih al-Bukhari 572',
        },
        reflectionPrompt: 'Going to bed having prayed Isha with a clear mind brings peace to your sleep.',
      },
      {
        day: 7,
        phase: 1,
        phaseName: 'Timeliness',
        title: 'Day 7: Weekly Salah Audit & Renewal',
        action: 'Review your 5 prayers across the week. Acknowledge any missed or delayed prayers with Istighfar, and renew your commitment.',
        evidence: {
          text: 'Indeed, prayer prohibits immorality and wrongdoing, and the remembrance of Allah is greater.',
          reference: 'Surah Al-Ankabut 29:45',
        },
        reflectionPrompt: 'What single trigger most frequently causes you to delay prayer, and how can you remove it?',
      },
      {
        day: 8,
        phase: 2,
        phaseName: 'Khushu (Presence)',
        title: 'Day 8: The 3-Second Pre-Takbir Stillness',
        action: 'Before raising your hands for Takbir al-Ihram, stand motionless facing Qiblah for 3 seconds. Disconnect your mind from worldly thoughts.',
        evidence: {
          text: 'Successful indeed are the believers: those who are humble and submissive in their prayers.',
          reference: 'Surah Al-Mu’minun 23:1-2',
        },
        reflectionPrompt: 'Notice how a 3-second pause prevents reciting prayer on pure autopilot.',
      },
      {
        day: 9,
        phase: 2,
        phaseName: 'Khushu (Presence)',
        title: 'Day 9: The Dialogue of Surah Al-Fatihah',
        action: 'In every rak’ah today, pause after each verse of Al-Fatihah, remembering that Allah responds to you after every single line.',
        evidence: {
          text: 'Allah said: I have divided the prayer between Myself and My servant into two halves, and My servant shall have what he asked for.',
          reference: 'Sahih Muslim 395',
        },
        reflectionPrompt: 'How does realizing you are in an active, two-way conversation with the Lord of the worlds transform your focus?',
      },
      {
        day: 10,
        phase: 2,
        phaseName: 'Khushu (Presence)',
        title: 'Day 10: Unrushed Ruku (Bowing with Stillness)',
        action: 'Keep your back straight and still in Ruku until your joints settle. Say "Subhana Rabbiyal Azeem" 3 times with contemplation.',
        evidence: {
          text: 'The worst thief is the one who steals from his prayer... by not completing its bowing and prostration.',
          reference: 'Musnad Ahmad 11532',
        },
        reflectionPrompt: 'Bowing physical body acknowledges your complete servitude to the Almighty.',
      },
      {
        day: 11,
        phase: 2,
        phaseName: 'Khushu (Presence)',
        title: 'Day 11: The Dignity of I\'tidal (Standing Upright)',
        action: 'Stand completely erect after rising from Ruku. Pause peacefully and say: "Rabbana wa lakal hamd, hamdan katheeran tayyiban mubarakan feeh".',
        evidence: {
          text: 'Allah does not look at the prayer of a servant who does not straighten his back between bowing and prostrating.',
          reference: 'Musnad Ahmad 8640',
        },
        reflectionPrompt: 'Do not rush like a bird pecking seeds. Value the calm dignity of standing before Allah.',
      },
      {
        day: 12,
        phase: 2,
        phaseName: 'Khushu (Presence)',
        title: 'Day 12: The Intimacy of Sujud (Nearest to Allah)',
        action: 'Extend your prostration by 10 extra seconds today. Pour out a heartfelt personal du’a in your native language or Arabic while your forehead touches the ground.',
        evidence: {
          text: 'The closest that a servant comes to his Lord is when he is prostrating, so supplicate much in it.',
          reference: 'Sahih Muslim 482',
        },
        reflectionPrompt: 'There is no distance between your humble forehead on the dust and the Throne of the Most Merciful.',
      },
      {
        day: 13,
        phase: 2,
        phaseName: 'Khushu (Presence)',
        title: 'Day 13: Gaze Anchoring (Fixing Your Eyes)',
        action: 'Throughout your prayer today, keep your gaze fixed firmly on the place of your prostration without looking around.',
        evidence: {
          text: 'The Messenger of Allah ﷺ forbade glancing about during the prayer, saying: It is a snatch that Satan steals from a servant’s prayer.',
          reference: 'Sahih al-Bukhari 751',
        },
        reflectionPrompt: 'Physical stillness of the eyes creates quietness and focus in the heart.',
      },
      {
        day: 14,
        phase: 2,
        phaseName: 'Khushu (Presence)',
        title: 'Day 14: Heartfelt Tashahhud & Durood',
        action: 'During the final sitting, send salutations upon the Prophet ﷺ with deep love and reverence, feeling his sacrifice for this Ummah.',
        evidence: {
          text: 'Whoever sends blessings upon me once, Allah will send blessings upon him tenfold.',
          reference: 'Sahih Muslim 408',
        },
        reflectionPrompt: 'Contemplate how the gift of Salah was brought to us directly through our beloved Prophet ﷺ.',
      },
      {
        day: 15,
        phase: 3,
        phaseName: 'Retention & Sunan',
        title: 'Day 15: Protecting the 2 Sunnah of Fajr',
        action: 'Never miss the two Sunnah rak’ahs before Fajr today, reciting Surah Al-Kafirun and Surah Al-Ikhlas.',
        evidence: {
          text: 'The two rak’ahs before dawn are dearer to me than the entire world.',
          reference: 'Sahih Muslim 725',
        },
        reflectionPrompt: 'Notice how starting the morning with Sunnah establishes spiritual momentum for the entire day.',
      },
      {
        day: 16,
        phase: 3,
        phaseName: 'Retention & Sunan',
        title: 'Day 16: Adding the Dhuhr Rawatib Sunnah',
        action: 'Offer 2 or 4 rak’ahs of Sunnah before Dhuhr prayer and 2 rak’ahs after it.',
        evidence: {
          text: 'Whoever perseveres in praying twelve rak’ahs of Sunnah daily, Allah will build for him a house in Paradise.',
          reference: 'Sahih Muslim 728',
        },
        reflectionPrompt: 'Extra Sunnah prayers act as an impenetrable shield protecting your obligatory fard.',
      },
      {
        day: 17,
        phase: 3,
        phaseName: 'Retention & Sunan',
        title: 'Day 17: Post-Maghrib Sunnah at Home',
        action: 'Pray the 2 Sunnah rak’ahs of Maghrib in your home or quiet room to bring barakah into your living space.',
        evidence: {
          text: 'Perform some of your prayers in your houses, and do not make them graves.',
          reference: 'Sahih al-Bukhari 432',
        },
        reflectionPrompt: 'Does praying in your living room bring tranquility and angels into your household?',
      },
      {
        day: 18,
        phase: 3,
        phaseName: 'Retention & Sunan',
        title: 'Day 18: The Witr Night Seal',
        action: 'Seal your night with the Witr prayer (at least 1 or 3 rak’ahs) before sleeping, making Du’a Qunoot with humility.',
        evidence: {
          text: 'Make Witr the last of your prayers at night.',
          reference: 'Sahih al-Bukhari 998',
        },
        reflectionPrompt: 'Ending the day in prayer ensures your last conscious deed of the day was worship of your Creator.',
      },
      {
        day: 19,
        phase: 3,
        phaseName: 'Retention & Sunan',
        title: 'Day 19: The 33-33-34 Tasbih Routine',
        action: 'After completing Fard prayer, sit for 2 minutes reciting SubhanAllah (33x), Alhamdulillah (33x), Allahu Akbar (33x), and La ilaha illallah (1x).',
        evidence: {
          text: 'Whoever says it after every prayer, his sins will be forgiven even if they are like the foam of the sea.',
          reference: 'Sahih Muslim 597',
        },
        reflectionPrompt: 'Do not rush off immediately after Salam. Savor the post-prayer peace.',
      },
      {
        day: 20,
        phase: 3,
        phaseName: 'Retention & Sunan',
        title: 'Day 20: Congregational Step (Jama’ah)',
        action: 'Attend at least one prayer in congregation at the local masjid today, feeling the unity of believers standing shoulder to shoulder.',
        evidence: {
          text: 'Prayer in congregation is twenty-seven degrees superior to individual prayer.',
          reference: 'Sahih al-Bukhari 645',
        },
        reflectionPrompt: 'Standing in ranks of equal standing with all believers breaks pride and fosters deep brotherhood.',
      },
      {
        day: 21,
        phase: 3,
        phaseName: 'Retention & Sunan',
        title: 'Day 21: The 21-Day Habit Seal (Istiqamah)',
        action: 'You have prayed consistently for 21 days. Make sincere gratitude to Allah who guided your limbs to bow before Him, and resolve to keep this light lifelong.',
        evidence: {
          text: 'Indeed, I am Allah. There is no deity except Me, so worship Me and establish prayer for My remembrance.',
          reference: 'Surah Ta-Ha 20:14',
        },
        reflectionPrompt: 'Compare your inner peace and daily rhythm today to 21 days ago. Thank Allah for the transformation.',
      },
    ],
  },

  // 3. QURAN DAILY RESTART (30 Days)
  'tmpl-quran-restart': {
    id: 'tmpl-quran-restart',
    title: 'Quran Daily Restart (1 Page / Day)',
    durationDays: 30,
    phaseCount: 2,
    phases: [
      { phase: 1, name: 'Recitation Rhythm', daysRange: 'Days 1–15', focus: 'Establishing an unbroken daily recitation habit with clear translation' },
      { phase: 2, name: 'Contemplation (Tadabbur)', daysRange: 'Days 16–30', focus: 'Extracting life lessons, heartfelt supplication, and living the Quranic character' },
    ],
    description: 'Build an unbroken daily Quran relationship starting with just a single page each morning.',
    days: [
      {
        day: 1,
        phase: 1,
        phaseName: 'Recitation Rhythm',
        title: 'Day 1: Surah Al-Fatihah (The Opening)',
        action: 'Recite Surah Al-Fatihah with deep attention to its 7 verses. Contemplate the phrase: "Guide us to the Straight Path" (Ihdinas-Siratal-Mustaqeem).',
        evidence: {
          text: 'The best among you are those who learn the Quran and teach it.',
          reference: 'Sahih al-Bukhari 5027',
        },
        reflectionPrompt: 'Why do we ask Allah for guidance at least 17 times every single day?',
      },
      {
        day: 2,
        phase: 1,
        phaseName: 'Recitation Rhythm',
        title: 'Day 2: Al-Baqarah (The Book of No Doubt)',
        action: 'Read the opening 5 verses of Surah Al-Baqarah. Note the description of the God-conscious (Muttaqin) who believe in the unseen.',
        evidence: {
          text: 'This is the Book about which there is no doubt, a guidance for those conscious of Allah.',
          reference: 'Surah Al-Baqarah 2:2',
        },
        reflectionPrompt: 'What does believing in the Unseen (Ghayb) mean for how you live today?',
      },
      {
        day: 3,
        phase: 1,
        phaseName: 'Recitation Rhythm',
        title: 'Day 3: Ayat al-Kursi (The Throne Verse)',
        action: 'Recite Ayat al-Kursi (2:255) slowly, meditating upon Allah’s eternal life, power, and ceaseless care over all existence.',
        evidence: {
          text: 'Ayat al-Kursi is the greatest verse in the Book of Allah.',
          reference: 'Sahih Muslim 810',
        },
        reflectionPrompt: 'When you remember that Allah never slumbers nor sleeps, what anxiety can you hand over to Him?',
      },
      {
        day: 4,
        phase: 1,
        phaseName: 'Recitation Rhythm',
        title: 'Day 4: Ali \'Imran (Dua for Steadfast Hearts)',
        action: 'Recite verse 3:8: "Rabbana la tuzigh qulubana ba\'da idh hadaytana" (Our Lord, let not our hearts deviate after You have guided us).',
        evidence: {
          text: 'The hearts of all the children of Adam are between two fingers of the Most Merciful; He turns them wherever He wills.',
          reference: 'Sahih Muslim 2654',
        },
        reflectionPrompt: 'Guidance is a gift, not a permanent entitlement. How often do you ask for steadfastness?',
      },
      {
        day: 5,
        phase: 1,
        phaseName: 'Recitation Rhythm',
        title: 'Day 5: An-Nisa (Upholding Absolute Justice)',
        action: 'Read Surah An-Nisa 4:135 on standing firmly for justice, even against yourself or wealthy relatives.',
        evidence: {
          text: 'O you who have believed, be persistently standing firm in justice, witnesses for Allah.',
          reference: 'Surah An-Nisa 4:135',
        },
        reflectionPrompt: 'Is there any personal bias or unfairness in your dealings that you need to rectify?',
      },
      {
        day: 6,
        phase: 1,
        phaseName: 'Recitation Rhythm',
        title: 'Day 6: Al-Ma\'idah (Cooperation in Goodness)',
        action: 'Reflect upon 5:2: "And cooperate in righteousness and piety, but do not cooperate in sin and aggression."',
        evidence: {
          text: 'Whoever guides someone to goodness will have a reward like one who did it.',
          reference: 'Sahih Muslim 1893',
        },
        reflectionPrompt: 'How can you actively support a righteous initiative or family member today?',
      },
      {
        day: 7,
        phase: 1,
        phaseName: 'Recitation Rhythm',
        title: 'Day 7: Al-An\'am (Contemplating Creation)',
        action: 'Read 6:95-99 about the grains sprouting, dates hanging, and the stars guiding travelers across darkness.',
        evidence: {
          text: 'Indeed, in that are signs for a people who believe.',
          reference: 'Surah Al-An’am 6:99',
        },
        reflectionPrompt: 'Look at the sky or a green leaf today and praise the Creator with genuine awe.',
      },
      {
        day: 8,
        phase: 1,
        phaseName: 'Recitation Rhythm',
        title: 'Day 8: Al-A\'raf (Humility vs. Arrogance)',
        action: 'Read the story of Iblees refusing to prostrate due to pride (7:11-13). Beware of the inner whisper of "I am better than him".',
        evidence: {
          text: 'No one who has an atom’s weight of arrogance in his heart will enter Paradise.',
          reference: 'Sahih Muslim 91',
        },
        reflectionPrompt: 'Humility elevates a servant before Allah. Where can you practice humility today?',
      },
      {
        day: 9,
        phase: 1,
        phaseName: 'Recitation Rhythm',
        title: 'Day 9: Al-Anfal (The Softening of the Heart)',
        action: 'Read 8:2: "The believers are only those who, when Allah is mentioned, their hearts feel fear, and when His verses are recited, it increases their faith."',
        evidence: {
          text: 'Faith wears out in the heart of one of you just as a garment wears out, so ask Allah to renew faith in your hearts.',
          reference: 'Al-Mustadrak \'ala al-Sahihayn 5',
        },
        reflectionPrompt: 'Did listening to or reciting Quran today bring a moment of emotional softening to your heart?',
      },
      {
        day: 10,
        phase: 1,
        phaseName: 'Recitation Rhythm',
        title: 'Day 10: At-Tawbah (The Expansive Repentance)',
        action: 'Read 9:118 about the three companions who remained behind until the earth, despite its vastness, felt tight, and they realized there is no refuge from Allah except to Him.',
        evidence: {
          text: 'Indeed, Allah is the Accepting of repentance, the Merciful.',
          reference: 'Surah At-Tawbah 9:118',
        },
        reflectionPrompt: 'No matter how deep the shortcoming, Allah’s mercy is infinitely more expansive.',
      },
      {
        day: 11,
        phase: 1,
        phaseName: 'Recitation Rhythm',
        title: 'Day 11: Surah Yunus (Healing for the Breasts)',
        action: 'Read 10:57: "O mankind, there has come to you instruction from your Lord and healing for what is in the breasts."',
        evidence: {
          text: 'Recite the Quran, for it will come as an intercessor for its companions on the Day of Resurrection.',
          reference: 'Sahih Muslim 804',
        },
        reflectionPrompt: 'The Quran is a cure for loneliness, sorrow, and spiritual disease. Allow it to heal you today.',
      },
      {
        day: 12,
        phase: 1,
        phaseName: 'Recitation Rhythm',
        title: 'Day 12: Surah Hud (Steadfastness Commanded)',
        action: 'Read 11:112: "So remain steadfast as you have been commanded" (Fastaqim kama umirta).',
        evidence: {
          text: 'Surah Hud and its sisters (Al-Waqi\'ah, Al-Mursalat, An-Naba) made my hair white.',
          reference: 'Jami` at-Tirmidhi 3297',
        },
        reflectionPrompt: 'Consistency in small deeds is true istiqamah. Praise Allah for reaching Day 12.',
      },
      {
        day: 13,
        phase: 1,
        phaseName: 'Recitation Rhythm',
        title: 'Day 13: Surah Yusuf (Sabrun Jameel - Beautiful Patience)',
        action: 'Read the response of Ya\'qub (AS) in 12:18: "So patience is most fitting, and Allah is the one sought for help against that which you describe."',
        evidence: {
          text: 'Whoever remains patient, Allah will make him patient. Nobody can be given a blessing better and greater than patience.',
          reference: 'Sahih al-Bukhari 1469',
        },
        reflectionPrompt: 'Beautiful patience (Sabrun Jameel) has zero complaining to creation, only turning to Allah.',
      },
      {
        day: 14,
        phase: 1,
        phaseName: 'Recitation Rhythm',
        title: 'Day 14: Ar-Ra\'d (Tranquility Through Remembrance)',
        action: 'Read 13:28: "Unquestionably, by the remembrance of Allah hearts are assured" (Ala bi-dhikrillahi tatma\'innul-qulub).',
        evidence: {
          text: 'The likeness of the one who remembers his Lord and the one who does not is like the living and the dead.',
          reference: 'Sahih al-Bukhari 6407',
        },
        reflectionPrompt: 'When your heart feels agitated, repeat "SubhanAllah wa bihamdihi" until tranquility descends.',
      },
      {
        day: 15,
        phase: 1,
        phaseName: 'Recitation Rhythm',
        title: 'Day 15: Surah Ibrahim (Gratitude Multiplies Favor)',
        action: 'Read 14:7: "If you are grateful, I will surely increase you" (La\'in shakartum la-azidannakum).',
        evidence: {
          text: 'Praise be to Allah, with whose blessing all good things are perfected.',
          reference: 'Sunan Ibn Majah 3803',
        },
        reflectionPrompt: 'List 3 specific blessings from today and say Alhamdulillah from the depths of your chest.',
      },
      {
        day: 16,
        phase: 2,
        phaseName: 'Contemplation (Tadabbur)',
        title: 'Day 16: An-Nahl (Counting Uncountable Blessings)',
        action: 'Read 16:18: "And if you should count the favors of Allah, you could not enumerate them. Indeed, Allah is Forgiving and Merciful."',
        evidence: {
          text: 'Whoever wakes up feeling secure in his home, healthy in his body, having his food for the day, it is as if the whole world was gathered for him.',
          reference: 'Jami` at-Tirmidhi 2346',
        },
        reflectionPrompt: 'How many involuntary miracles (breathing, blood circulation, sight) happened for you today without you asking?',
      },
      {
        day: 17,
        phase: 2,
        phaseName: 'Contemplation (Tadabbur)',
        title: 'Day 17: Al-Isra (Honoring Mother and Father)',
        action: 'Read 17:23-24: "And lower to them the wing of humility out of mercy and say: My Lord, have mercy upon them as they brought me up when I was small."',
        evidence: {
          text: 'The pleasure of the Lord lies in the pleasure of the parents, and the displeasure of the Lord lies in the displeasure of the parents.',
          reference: 'Jami` at-Tirmidhi 1899',
        },
        reflectionPrompt: 'Call, visit, or make sincere Du’a for your parents right after reading this verse.',
      },
      {
        day: 18,
        phase: 2,
        phaseName: 'Contemplation (Tadabbur)',
        title: 'Day 18: Al-Kahf (Seeking Refuge from Trials)',
        action: 'Read the first 10 verses of Surah Al-Kahf (18:1-10) for protection against tribulation and spiritual delusion.',
        evidence: {
          text: 'Whoever memorizes ten verses from the beginning of Surah Al-Kahf will be protected from the Dajjal.',
          reference: 'Sahih Muslim 809',
        },
        reflectionPrompt: 'True shelter is found with Allah, just like the youths found in the cave.',
      },
      {
        day: 19,
        phase: 2,
        phaseName: 'Contemplation (Tadabbur)',
        title: 'Day 19: Surah Maryam (The Private Supplication)',
        action: 'Read 19:3: "When he called to his Lord a private supplication" (Idh nada rabbahu nida\'an khafiyya).',
        evidence: {
          text: 'Supplication (Du’a) is the very essence of worship.',
          reference: 'Jami` at-Tirmidhi 3371',
        },
        reflectionPrompt: 'Speak to Allah in secret without raising your voice. He hears the quietest whisper of your soul.',
      },
      {
        day: 20,
        phase: 2,
        phaseName: 'Contemplation (Tadabbur)',
        title: 'Day 20: Surah Ta-Ha (The Quran as Consolation)',
        action: 'Read 20:2: "We have not sent down to you the Quran that you be distressed" (Ma anzalna \'alaykal-qur\'ana li-tashqa).',
        evidence: {
          text: 'Make the Quran the spring of my heart, the light of my chest, and the banisher of my grief and anxiety.',
          reference: 'Musnad Ahmad 3712',
        },
        reflectionPrompt: 'The Quran came to lift sorrow, not to burden. Let its words comfort you today.',
      },
      {
        day: 21,
        phase: 2,
        phaseName: 'Contemplation (Tadabbur)',
        title: 'Day 21: Al-Anbiya (The Cry in the Depths)',
        action: 'Recite the du’a of Prophet Yunus (AS) in 21:87: "La ilaha illa Anta, Subhanaka, inni kuntu minaz-zalimin".',
        evidence: {
          text: 'No Muslim supplicates with this du’a for anything, but Allah will answer his prayer.',
          reference: 'Jami` at-Tirmidhi 3505',
        },
        reflectionPrompt: 'Admitting our helplessness and acknowledging Allah’s perfection opens every locked door.',
      },
      {
        day: 22,
        phase: 2,
        phaseName: 'Contemplation (Tadabbur)',
        title: 'Day 22: Al-Hajj (The Revering of Sacred Rites)',
        action: 'Read 22:32: "And whoever honors the symbols of Allah—indeed, it is from the piety of hearts."',
        evidence: {
          text: 'Taqwa is right here (and the Prophet ﷺ pointed to his chest three times).',
          reference: 'Sahih Muslim 2564',
        },
        reflectionPrompt: 'How you treat the Quran, the prayer rug, and the Masjid reflects the reverence inside your chest.',
      },
      {
        day: 23,
        phase: 2,
        phaseName: 'Contemplation (Tadabbur)',
        title: 'Day 23: Al-Mu\'minun (Marks of the Successful)',
        action: 'Read 23:1-11 on the qualities of the believers who will inherit Al-Firdaus: humble prayer, avoiding idle chatter, guarding trusts.',
        evidence: {
          text: 'Ask Allah for Al-Firdaus, for it is the highest and middle part of Paradise.',
          reference: 'Sahih al-Bukhari 2790',
        },
        reflectionPrompt: 'Which of the first 5 traits in Surah Al-Mu’minun can you improve upon this week?',
      },
      {
        day: 24,
        phase: 2,
        phaseName: 'Contemplation (Tadabbur)',
        title: 'Day 24: Surah An-Nur (The Light of Heavens and Earth)',
        action: 'Read the Parable of Light in 24:35: "Allah is the Light of the heavens and the earth. The example of His light is like a niche within which is a lamp..."',
        evidence: {
          text: 'O Allah, place light in my heart, light in my tongue, light in my hearing, and light in my sight.',
          reference: 'Sahih Muslim 763',
        },
        reflectionPrompt: 'Pure acts of worship light up the lamp of iman inside the heart.',
      },
      {
        day: 25,
        phase: 2,
        phaseName: 'Contemplation (Tadabbur)',
        title: 'Day 25: Al-Furqan (Walking Gently on Earth)',
        action: 'Read 25:63: "And the servants of the Most Merciful are those who walk upon the earth easily, and when the ignorant address them harshly, they say: Peace (Salama)."',
        evidence: {
          text: 'Whoever is gentle, easy-going, and close to people, Allah makes him forbidden for the Fire.',
          reference: 'Al-Mu\'jam al-Awsat 5786',
        },
        reflectionPrompt: 'Practice peaceful responses when provoked or insulted today.',
      },
      {
        day: 26,
        phase: 2,
        phaseName: 'Contemplation (Tadabbur)',
        title: 'Day 26: An-Naml (Sulayman’s Gratitude Du’a)',
        action: 'Recite 27:19: "My Lord, enable me to be grateful for Your favor which You have bestowed upon me and upon my parents and to do righteousness of which You approve."',
        evidence: {
          text: 'Say at the end of every prayer: O Allah, help me to remember You, give thanks to You, and worship You well.',
          reference: 'Sunan Abi Dawud 1522',
        },
        reflectionPrompt: 'Ask Allah to enable you to do deeds that specifically earn His pleasure.',
      },
      {
        day: 27,
        phase: 2,
        phaseName: 'Contemplation (Tadabbur)',
        title: 'Day 27: Al-Qasas (The Cry of Absolute Need)',
        action: 'Recite the du’a of Musa (AS) in 28:24: "Rabbi inni lima anzalta ilayya min khayrin faqir" (My Lord, indeed I am in desperate need of whatever good You would send down to me).',
        evidence: {
          text: 'Allah is shy and generous: when a man raises his hands to Him, He is shy to return them empty.',
          reference: 'Jami` at-Tirmidhi 3556',
        },
        reflectionPrompt: 'Stand before Allah as a beggar in need of His endless goodness and provision.',
      },
      {
        day: 28,
        phase: 2,
        phaseName: 'Contemplation (Tadabbur)',
        title: 'Day 28: Luqman (The Sage’s Advice to His Son)',
        action: 'Read 31:17-19: "Do not turn your cheek in contempt toward people and do not walk through the earth exultantly. Indeed, Allah does not like everyone self-deluded and boastful."',
        evidence: {
          text: 'There is nothing heavier on the scale of a believer on the Day of Resurrection than good manners.',
          reference: 'Jami` at-Tirmidhi 2002',
        },
        reflectionPrompt: 'Speak softly and treat every human being with dignity and respect.',
      },
      {
        day: 29,
        phase: 2,
        phaseName: 'Contemplation (Tadabbur)',
        title: 'Day 29: Surah Yasin (The Pondering of Resurrection)',
        action: 'Read the closing verses of Surah Yasin (36:78-83) on the miraculous creation and resurrection of bones into living beings.',
        evidence: {
          text: 'Surah Yasin is the heart of the Quran.',
          reference: 'Sunan ad-Darimi 3416',
        },
        reflectionPrompt: 'Reflect upon the certainty of standing before your Maker with an open scroll.',
      },
      {
        day: 30,
        phase: 2,
        phaseName: 'Contemplation (Tadabbur)',
        title: 'Day 30: The Three Quls & Khatm of Gratitude',
        action: 'Recite Surah Al-Ikhlas, Al-Falaq, and An-Nas. Thank Allah for blessing you to complete 30 unbroken days with His Holy Book.',
        evidence: {
          text: 'Surah Al-Ikhlas is equivalent to one third of the Quran.',
          reference: 'Sahih al-Bukhari 5013',
        },
        reflectionPrompt: 'You have formed an unbroken 30-day covenant with the Quran. Ask Allah to keep it your companion until your last breath.',
      },
    ],
  },

  // 4. ANGER MANAGEMENT & PROPHETIC SABR (10 Days)
  'tmpl-anger-patience': {
    id: 'tmpl-anger-patience',
    title: 'Anger Management & Prophetic Sabr',
    durationDays: 10,
    phaseCount: 2,
    phases: [
      { phase: 1, name: 'Trigger Awareness & Pauses', daysRange: 'Days 1–5', focus: 'Recognizing physiological anger cues, delaying speech, and seeking immediate refuge' },
      { phase: 2, name: 'Prophetic Remedies & Forgiveness', daysRange: 'Days 6–10', focus: 'Physical posture changes, cold water ablution, swallowing rage, and unconditional pardon' },
    ],
    description: 'Practical prophetic behavioral exercises when confronting anger and frustration.',
    days: [
      {
        day: 1,
        phase: 1,
        phaseName: 'Trigger Awareness & Pauses',
        title: 'Day 1: The 5-Second Silence Pause',
        action: 'Whenever you feel irritated or challenged today, enforce a mandatory 5-second silence before saying any word.',
        evidence: {
          text: 'Whoever believes in Allah and the Last Day, let him speak good or remain silent.',
          reference: 'Sahih al-Bukhari 6018',
        },
        reflectionPrompt: 'Notice how almost all regrettable words are blurted out in the first 3 seconds of irritation.',
      },
      {
        day: 2,
        phase: 1,
        phaseName: 'Trigger Awareness & Pauses',
        title: 'Day 2: Ta’awwudh at Heart Rate Spike',
        action: 'The instant you feel heat in your chest or cheeks, whisper: "A\'udhu billahi minash-shaytanir-rajeem" (I seek refuge in Allah from Satan the outcast).',
        evidence: {
          text: 'When two men insulted each other and one became red with anger, the Prophet ﷺ said: I know a word which, if he said it, his anger would leave: A\'udhu billahi minash-shaytan.',
          reference: 'Sahih al-Bukhari 6115',
        },
        reflectionPrompt: 'Anger is a spark ignited by Shaytan. Seeking refuge douses the spark before it burns your relationships.',
      },
      {
        day: 3,
        phase: 1,
        phaseName: 'Trigger Awareness & Pauses',
        title: 'Day 3: Physical Posture Shift',
        action: 'If you feel angry while standing today, sit down immediately. If you are sitting, recline or step into another room.',
        evidence: {
          text: 'When one of you becomes angry while standing, let him sit down. If his anger departs, well and good; otherwise let him lie down.',
          reference: 'Sunan Abi Dawud 4782',
        },
        reflectionPrompt: 'Lowering your physical height deflates the arrogant adrenaline that fuels retaliation.',
      },
      {
        day: 4,
        phase: 1,
        phaseName: 'Trigger Awareness & Pauses',
        title: 'Day 4: Cooling the Flame with Cold Wudhu',
        action: 'If provoked today, walk immediately to the sink and wash your face, hands, and arms with cold water.',
        evidence: {
          text: 'Anger comes from Satan, Satan was created of fire, and fire is extinguished only with water; so when one of you is angry, he should perform ablution.',
          reference: 'Sunan Abi Dawud 4784',
        },
        reflectionPrompt: 'Cold water instantly resets the autonomic nervous system and breaks the rage loop.',
      },
      {
        day: 5,
        phase: 1,
        phaseName: 'Trigger Awareness & Pauses',
        title: 'Day 5: Ego vs. Haqq (Examining the Motive)',
        action: 'Whenever offended today, pause and ask yourself: "Am I angry for the sake of Allah and justice, or is it my personal ego and pride that felt insulted?"',
        evidence: {
          text: 'The Messenger of Allah ﷺ never took revenge for his own self, unless the sacred boundaries of Allah were transgressed.',
          reference: 'Sahih al-Bukhari 6853',
        },
        reflectionPrompt: 'Most daily conflicts stem from hurt ego, not genuine injustice. Deflating the ego brings instant peace.',
      },
      {
        day: 6,
        phase: 2,
        phaseName: 'Prophetic Remedies & Forgiveness',
        title: 'Day 6: Swallowing Rage (Kadhmin al-Ghaydh)',
        action: 'Consciously swallow an angry retort today even when you are 100% in the right and have the power to humiliate the other person.',
        evidence: {
          text: 'Those who restrain anger and pardon people—Allah loves the doers of good.',
          reference: 'Surah Ali \'Imran 3:134',
        },
        reflectionPrompt: 'Whoever restrains his rage when able to execute it, Allah will fill his heart with contentment on the Day of Judgment.',
      },
      {
        day: 7,
        phase: 2,
        phaseName: 'Prophetic Remedies & Forgiveness',
        title: 'Day 7: True Strength (The Real Wrestler)',
        action: 'Remind yourself today: screaming, slamming doors, or harsh typing is weakness, not power. True strength is commanding your own tongue.',
        evidence: {
          text: 'The strong person is not the one who overcomes people in wrestling; rather, the strong person is the one who controls himself when angry.',
          reference: 'Sahih al-Bukhari 6114',
        },
        reflectionPrompt: 'Reflect upon a moment you restrained your anger: did you later regret your silence or your outbursts?',
      },
      {
        day: 8,
        phase: 2,
        phaseName: 'Prophetic Remedies & Forgiveness',
        title: 'Day 8: Pardoning Before Sleep',
        action: 'Tonight, before closing your eyes, mentally release every person who annoyed, backbit, or mistreated you today. Say: "O Allah, I pardon them for Your sake."',
        evidence: {
          text: 'Let them pardon and overlook. Would you not like that Allah should forgive you?',
          reference: 'Surah An-Nur 24:22',
        },
        reflectionPrompt: 'Clearing your heart of resentment brings the sweetest, deepest sleep.',
      },
      {
        day: 9,
        phase: 2,
        phaseName: 'Prophetic Remedies & Forgiveness',
        title: 'Day 9: The Secret Supplication for the Provoker',
        action: 'Make a secret du’a asking Allah to bless and guide the person who triggered or frustrated you today.',
        evidence: {
          text: 'Repel evil by that which is better; and then the one between whom and you was enmity will become as though he was a devoted friend.',
          reference: 'Surah Fussilat 41:34',
        },
        reflectionPrompt: 'Praying for an adversary melts hatred and invites the angels to say: "Ameen, and for you the same."',
      },
      {
        day: 10,
        phase: 2,
        phaseName: 'Prophetic Remedies & Forgiveness',
        title: 'Day 10: The Adornment of Gentleness (Rifq)',
        action: 'Celebrate 10 days of emotional self-mastery. Make a conscious commitment to adopt gentleness (Rifq) as your baseline demeanor.',
        evidence: {
          text: 'Whenever gentleness is in something, it adorns it; and whenever it is removed from something, it blemishes it.',
          reference: 'Sahih Muslim 2594',
        },
        reflectionPrompt: 'How has your family and workplace environment improved over these 10 days of practicing prophetic patience?',
      },
    ],
  },

  // 5. TAHAJJUD & NIGHT VIGIL AWAKENING (7 Days)
  'tmpl-tahajjud-7d': {
    id: 'tmpl-tahajjud-7d',
    title: '7-Day Tahajjud & Night Vigil Awakening',
    durationDays: 7,
    phaseCount: 2,
    phases: [
      { phase: 1, name: 'Ignition & Sleep Prep', daysRange: 'Days 1–3', focus: 'Early sleeping, conscious intention, and waking 15 minutes before dawn' },
      { phase: 2, name: 'Intimacy with the Divine', daysRange: 'Days 4–7', focus: 'Prolonged prostration in darkness, weeping before Allah, and secret requests' },
    ],
    description: 'A gentle 7-day gateway to experience the peace and immense blessings of the night prayer (Qiyam al-Layl).',
    days: [
      {
        day: 1,
        phase: 1,
        phaseName: 'Ignition & Sleep Prep',
        title: 'Day 1: The Tahajjud Niyyah & Sleep Wudhu',
        action: 'Go to bed with Wudhu tonight. Place an alarm for 20 minutes before Fajr with the sincere intention to stand before Allah for 2 light rak’ahs.',
        evidence: {
          text: 'Whoever goes to bed intending to stand for prayer at night, but sleep overcomes him, his intention will be written for him.',
          reference: 'Sunan an-Nasa’i 1784',
        },
        reflectionPrompt: 'Allah rewards the sincere intention even before the physical action takes place.',
      },
      {
        day: 2,
        phase: 1,
        phaseName: 'Ignition & Sleep Prep',
        title: 'Day 2: Waking in the Last Third of the Night',
        action: 'Wake up 15 minutes before Fajr. Drink a sip of water, perform a peaceful wudhu, and offer 2 light rak’ahs in a quiet, dark room.',
        evidence: {
          text: 'Our Lord descends every night to the lowest heaven during the last third of the night, saying: Who is calling upon Me that I may answer him?',
          reference: 'Sahih al-Bukhari 1145',
        },
        reflectionPrompt: 'The King of Kings is asking specifically for your call. What will you ask Him?',
      },
      {
        day: 3,
        phase: 1,
        phaseName: 'Ignition & Sleep Prep',
        title: 'Day 3: Untying the Three Knots',
        action: 'Wake up immediately without lingering in bed. Recite the waking du’a, wash, and stand on the prayer mat before fatigue whispers.',
        evidence: {
          text: 'When one wakes and remembers Allah, a knot is untied; with wudhu, the second is untied; with prayer, all are untied and he begins his day vibrant.',
          reference: 'Sahih al-Bukhari 1142',
        },
        reflectionPrompt: 'Notice the astonishing energy and light in your chest after standing in the pre-dawn stillness.',
      },
      {
        day: 4,
        phase: 2,
        phaseName: 'Intimacy with the Divine',
        title: 'Day 4: Prolonged Prostration in the Dark',
        action: 'In your Tahajjud prayer today, remain in Sujud for 3 minutes. Whisper all your hidden pains, hopes, and anxieties to Allah alone.',
        evidence: {
          text: 'The best prayer after the obligatory prayers is the night prayer.',
          reference: 'Sahih Muslim 1163',
        },
        reflectionPrompt: 'The tears shed alone in the dark are shielded from all hypocrisy and riya.',
      },
      {
        day: 5,
        phase: 2,
        phaseName: 'Intimacy with the Divine',
        title: 'Day 5: Slow Recitation with Pondering',
        action: 'Recite verses slowly in your night prayer. If you pass an ayah of mercy, pause and ask for mercy; if an ayah of warning, seek refuge.',
        evidence: {
          text: 'And from [part of] the night, pray with it as additional [worship] for you; it is expected that your Lord will resurrect you to a praised station.',
          reference: 'Surah Al-Isra 17:79',
        },
        reflectionPrompt: 'Night recitation penetrates directly into the soul when the world around you is completely asleep.',
      },
      {
        day: 6,
        phase: 2,
        phaseName: 'Intimacy with the Divine',
        title: 'Day 6: Sahur Hour Istighfar (Seeking Forgiveness at Dawn)',
        action: 'Spend the final 10 minutes before Fajr asking for forgiveness: "Astaghfirullah wa atoobu ilayh" with genuine humility.',
        evidence: {
          text: 'And in the hours before dawn they were seeking forgiveness (wa bil-ashari hum yastaghfirun).',
          reference: 'Surah Adh-Dhariyat 51:18',
        },
        reflectionPrompt: 'The pre-dawn hours are when divine gifts and unconditional pardons are distributed.',
      },
      {
        day: 7,
        phase: 2,
        phaseName: 'Intimacy with the Divine',
        title: 'Day 7: The Lifelong Night Anchor',
        action: 'Reflect upon 7 days of Tahajjud. Commit to maintaining at least 2 rak’ahs of Tahajjud once or twice every week as a perpetual lifeline.',
        evidence: {
          text: 'You should pray Qiyam al-Layl, for it was the habit of the righteous before you, it brings you close to your Lord, and expiates sins.',
          reference: 'Jami` at-Tirmidhi 3549',
        },
        reflectionPrompt: 'Tahajjud is an invitation from Allah; He invites those whom He wishes to converse with in private.',
      },
    ],
  },

  // 6. TAWBAH & SAYYID AL-ISTIGHFAR (21 Days)
  'tmpl-istighfar-21d': {
    id: 'tmpl-istighfar-21d',
    title: '21-Day Heart Cleansing & Istighfar',
    durationDays: 21,
    phaseCount: 3,
    phases: [
      { phase: 1, name: 'Unburdening the Heart', daysRange: 'Days 1–7', focus: 'Admitting vulnerability, identifying hidden faults, and 100 daily Istighfar' },
      { phase: 2, name: 'Sayyid al-Istighfar & Habit', daysRange: 'Days 8–14', focus: 'Morning and evening master supplications, rectifying wrongs against people' },
      { phase: 3, name: 'Spiritual Light & Renewal', daysRange: 'Days 15–21', focus: 'Replacing past missteps with generous charity, good deeds, and pure intention' },
    ],
    description: 'Cleanse the spiritual rust from the heart through authentic prophetic repentance and daily istighfar.',
    days: [
      {
        day: 1,
        phase: 1,
        phaseName: 'Unburdening the Heart',
        title: 'Day 1: The 100x Daily Istighfar Baseline',
        action: 'Recite "Astaghfirullah wa atoobu ilayh" 100 times today with presence of heart, keeping count on your fingers.',
        evidence: {
          text: 'By Allah, I seek forgiveness of Allah and turn to Him in repentance more than seventy times a day.',
          reference: 'Sahih al-Bukhari 6307',
        },
        reflectionPrompt: 'If the sinless Prophet ﷺ asked forgiveness 70–100 times daily, how much more do we need it?',
      },
      {
        day: 2,
        phase: 1,
        phaseName: 'Unburdening the Heart',
        title: 'Day 2: Acknowledging the Black Spot',
        action: 'Whenever you commit an error or heedless act today, immediately follow it with sincere repentance to wipe the mark off your heart.',
        evidence: {
          text: 'When a servant commits a sin, a black spot appears on his heart. If he repents and seeks forgiveness, his heart is polished.',
          reference: 'Jami` at-Tirmidhi 3334',
        },
        reflectionPrompt: 'Repentance is a cleanser. Do not let dust accumulate until it hardens into rust.',
      },
      {
        day: 3,
        phase: 1,
        phaseName: 'Unburdening the Heart',
        title: 'Day 3: Identifying the Recurring Habit',
        action: 'Identify the one bad habit or lapse that keeps recurring in your life. Write it down privately, and ask Allah specifically to grant you strength over it.',
        evidence: {
          text: 'Every son of Adam commits sins, and the best of sinners are those who repent often.',
          reference: 'Sunan Ibn Majah 4251',
        },
        reflectionPrompt: 'Honesty with Allah is the beginning of true spiritual healing.',
      },
      {
        day: 4,
        phase: 1,
        phaseName: 'Unburdening the Heart',
        title: 'Day 4: Two Rak’ahs of Tawbah (Salat at-Tawbah)',
        action: 'Perform a dedicated 2 rak’ah Salat at-Tawbah in private today. Regret past errors and resolve not to return to them.',
        evidence: {
          text: 'There is no servant who commits a sin, then makes wudhu well, stands and prays two rak’ahs, and asks Allah for forgiveness, except that Allah forgives him.',
          reference: 'Sunan Abi Dawud 1521',
        },
        reflectionPrompt: 'Bowing in Salat at-Tawbah removes the heaviest burden from the chest.',
      },
      {
        day: 5,
        phase: 1,
        phaseName: 'Unburdening the Heart',
        title: 'Day 5: Turning from the Gaze of People to Allah',
        action: 'Notice how much we worry about people finding out our flaws, yet forget that Allah sees every private second. Direct your shame to Allah.',
        evidence: {
          text: 'He knows the deceitful eyes and what the chests conceal.',
          reference: 'Surah Ghafir 40:19',
        },
        reflectionPrompt: 'Being modest before the All-Seeing Creator is true Hayah.',
      },
      {
        day: 6,
        phase: 1,
        phaseName: 'Unburdening the Heart',
        title: 'Day 6: Istighfar as a Provider of Rain & Provision',
        action: 'Recite Istighfar today with the firm conviction that it unlocks financial relief, children, and divine ease.',
        evidence: {
          text: 'Ask forgiveness of your Lord. Indeed, He is ever a Perpetual Forgiver. He will send [rain from] the sky upon you in showers and give you increase in wealth and children.',
          reference: 'Surah Nuh 71:10-12',
        },
        reflectionPrompt: 'When doors seem closed in life, make Istighfar your key.',
      },
      {
        day: 7,
        phase: 1,
        phaseName: 'Unburdening the Heart',
        title: 'Day 7: The Breadth of Divine Mercy',
        action: 'Read Hadith Qudsi of the open gate: Even if your sins reached the clouds of the sky, Allah forgives when you turn to Him without despair.',
        evidence: {
          text: 'O son of Adam, so long as you call upon Me and ask of Me, I shall forgive you for what you have done, and I shall not mind.',
          reference: 'Jami` at-Tirmidhi 3540',
        },
        reflectionPrompt: 'Never doubt the mercy of Allah. Despair is from the deceiver.',
      },
      {
        day: 8,
        phase: 2,
        phaseName: 'Sayyid al-Istighfar & Habit',
        title: 'Day 8: Memorizing Sayyid al-Istighfar (Part 1)',
        action: 'Learn the first phrase of the Master of Forgiveness: "Allahumma Anta Rabbi la ilaha illa Anta, khalaqtani wa ana ‘abduka...".',
        evidence: {
          text: 'Whoever recites Sayyid al-Istighfar during the day with conviction and dies before evening, he will be from the people of Paradise.',
          reference: 'Sahih al-Bukhari 6306',
        },
        reflectionPrompt: 'Acknowledging that He is our Lord and we are His servants is the highest honor.',
      },
      {
        day: 9,
        phase: 2,
        phaseName: 'Sayyid al-Istighfar & Habit',
        title: 'Day 9: Sayyid al-Istighfar (Part 2: Confessing Sins)',
        action: 'Recite: "Abu’u laka bi-ni’matika ‘alayya wa abu’u bi-dhambi faghfirli fa-innahu la yaghfirudh-dhunuba illa Anta".',
        evidence: {
          text: 'I acknowledge Your favor upon me, and I acknowledge my sin, so forgive me, for none forgives sins except You.',
          reference: 'Sahih al-Bukhari 6306',
        },
        reflectionPrompt: 'Notice the perfect balance: admitting Allah’s immense blessings, while confessing our human shortcomings.',
      },
      {
        day: 10,
        phase: 2,
        phaseName: 'Sayyid al-Istighfar & Habit',
        title: 'Day 10: Morning and Evening Routine Anchor',
        action: 'Recite Sayyid al-Istighfar once right after Fajr and once right after Maghrib/Asr today.',
        evidence: {
          text: 'And whoever recites it at night with conviction and dies before morning, he will be from the people of Paradise.',
          reference: 'Sahih al-Bukhari 6306',
        },
        reflectionPrompt: 'Protecting your soul with this du’a twice daily guarantees safety in the Akhirah.',
      },
      {
        day: 11,
        phase: 2,
        phaseName: 'Sayyid al-Istighfar & Habit',
        title: 'Day 11: Rectifying Injustices (Huquq al-Ibad)',
        action: 'True Tawbah requires returning rights to people. If you borrowed money, return it; if you insulted someone, apologize today.',
        evidence: {
          text: 'Whoever has wronged his brother concerning his honor or anything, let him settle it with him today before the Day when there is neither dinar nor dirham.',
          reference: 'Sahih al-Bukhari 2449',
        },
        reflectionPrompt: 'Swallowing pride to apologize to a fellow human is among the highest deeds of bravery.',
      },
      {
        day: 12,
        phase: 2,
        phaseName: 'Sayyid al-Istighfar & Habit',
        title: 'Day 12: Purifying Wealth & Possessions',
        action: 'Give charity (Sadaqah) today specifically with the intention of expiating doubtful matters or sins in your financial transactions.',
        evidence: {
          text: 'Charity extinguishes sin just as water extinguishes fire.',
          reference: 'Jami` at-Tirmidhi 614',
        },
        reflectionPrompt: 'Giving away a portion of your money cleanses the rest of your wealth.',
      },
      {
        day: 13,
        phase: 2,
        phaseName: 'Sayyid al-Istighfar & Habit',
        title: 'Day 13: Istighfar Between the Two Prostrations',
        action: 'In every rak’ah of your prayer today, pause calmly between the two Sujuds and recite: "Rabbighfirli, Rabbighfirli" (Lord, forgive me).',
        evidence: {
          text: 'The Prophet ﷺ used to say between the two prostrations: Rabbighfirli, Rabbighfirli.',
          reference: 'Sunan an-Nasa’i 1145',
        },
        reflectionPrompt: 'Do not rush the sitting between prostrations. Savor asking for your Master’s forgiveness.',
      },
      {
        day: 14,
        phase: 2,
        phaseName: 'Sayyid al-Istighfar & Habit',
        title: 'Day 14: Supplicating for the Entire Ummah',
        action: 'Broaden your Istighfar today to include all believing men and women, both living and deceased.',
        evidence: {
          text: 'Whoever seeks forgiveness for the believing men and believing women, Allah writes for him a good deed for every believing man and woman.',
          reference: 'Al-Mu\'jam al-Kabir 2118',
        },
        reflectionPrompt: 'Imagine having billions of good deeds recorded simply by making a generous prayer for the Ummah.',
      },
      {
        day: 15,
        phase: 3,
        phaseName: 'Spiritual Light & Renewal',
        title: 'Day 15: Erasing Bad Deeds with Good Deeds',
        action: 'Whenever a misstep occurs today, counter it immediately with a good deed: smile, give a coin, or recite Quran.',
        evidence: {
          text: 'Have taqwa of Allah wherever you are, and follow a bad deed with a good deed to wipe it out, and treat people with good character.',
          reference: 'Jami` at-Tirmidhi 1987',
        },
        reflectionPrompt: 'Do not remain paralyzed by guilt; convert regret into proactive good actions.',
      },
      {
        day: 16,
        phase: 3,
        phaseName: 'Spiritual Light & Renewal',
        title: 'Day 16: Guarding the Senses from Sins of the Past',
        action: 'Delete or remove any digital triggers (unwholesome apps, bookmarks, chats) that previously led you into temptation.',
        evidence: {
          text: 'Whoever leaves something for the sake of Allah, Allah will replace it with something better for him.',
          reference: 'Musnad Ahmad 20739',
        },
        reflectionPrompt: 'Removing the fuel stops the fire from reigniting.',
      },
      {
        day: 17,
        phase: 3,
        phaseName: 'Spiritual Light & Renewal',
        title: 'Day 17: Istighfar at the End of Every Gathering',
        action: 'Whenever leaving a meeting, call, or social gathering today, recite the Kaffarat al-Majlis: "Subhanakallahumma wa bihamdika, ash-hadu alla ilaha illa Anta, astaghfiruka wa atoobu ilayk".',
        evidence: {
          text: 'Whoever sits in a gathering where there was idle talk, and says it before rising, whatever happened in that gathering will be forgiven.',
          reference: 'Jami` at-Tirmidhi 3433',
        },
        reflectionPrompt: 'Never leave a conversation without wiping away any careless words spoken.',
      },
      {
        day: 18,
        phase: 3,
        phaseName: 'Spiritual Light & Renewal',
        title: 'Day 18: Transforming Sins into Good Deeds (Tabdeel)',
        action: 'Contemplate Surah Al-Furqan 25:70: For those who repent, believe, and do righteous deeds, Allah replaces their past sins with good deeds.',
        evidence: {
          text: 'Except for those who repent, believe, and do righteous work. For them Allah will replace their evil deeds with good.',
          reference: 'Surah Al-Furqan 25:70',
        },
        reflectionPrompt: 'Can you fathom the generosity of a Lord who turns your past mistakes into mountains of rewards when you sincerely turn back?',
      },
      {
        day: 19,
        phase: 3,
        phaseName: 'Spiritual Light & Renewal',
        title: 'Day 19: The Peace of a Clean Conscience',
        action: 'Notice the lightness in your chest compared to Day 1. Savor the tranquility of living without hidden hypocrisy or guilt.',
        evidence: {
          text: 'Righteousness is good character, and sin is that which wavers in your heart and which you would hate for people to know.',
          reference: 'Sahih Muslim 2553',
        },
        reflectionPrompt: 'A peaceful heart that has nothing to hide is the richest treasure on earth.',
      },
      {
        day: 20,
        phase: 3,
        phaseName: 'Spiritual Light & Renewal',
        title: 'Day 20: Gratitude for the Gift of Tawbah',
        action: 'Thank Allah for allowing you to recognize your shortcomings and giving you the opportunity to return while your breath remains.',
        evidence: {
          text: 'Indeed, Allah loves those who are constantly repentant and loves those who purify themselves.',
          reference: 'Surah Al-Baqarah 2:222',
        },
        reflectionPrompt: 'You are loved by the King of the Universe because of your continuous return to Him.',
      },
      {
        day: 21,
        phase: 3,
        phaseName: 'Spiritual Light & Renewal',
        title: 'Day 21: The 21-Day Heart Cleansing Seal',
        action: 'Complete your 21st day. Make a permanent vow to never let a single day pass without at least 70–100 Istighfar.',
        evidence: {
          text: 'O people, repent to Allah, for I repent to Him one hundred times a day.',
          reference: 'Sahih Muslim 2702',
        },
        reflectionPrompt: 'The heart is now polished. Guard its cleanliness like the most precious pearl.',
      },
    ],
  },

  // 7. GUARDING THE TONGUE (14 Days)
  'tmpl-tongue-discipline-14d': {
    id: 'tmpl-tongue-discipline-14d',
    title: '14-Day Guarding the Tongue (Hifz al-Lisan)',
    durationDays: 14,
    phaseCount: 2,
    phases: [
      { phase: 1, name: 'Awareness & Silence', daysRange: 'Days 1–7', focus: 'The no-gossip filter, leaving non-beneficial chatter, and counting words' },
      { phase: 2, name: 'Noble Speech & Defense', daysRange: 'Days 8–14', focus: 'Defending the honor of others, speaking truth, and replacing idle talk with dhikr' },
    ],
    description: 'Transform your speech by eliminating backbiting (gheebah), sarcasm, and careless gossip through prophetic vigilance.',
    days: [
      {
        day: 1,
        phase: 1,
        phaseName: 'Awareness & Silence',
        title: 'Day 1: The Triple Speech Filter',
        action: 'Before speaking any sentence today, run it through 3 filters: Is it true? Is it necessary? Is it kind?',
        evidence: {
          text: 'Whoever guarantees for me what is between his two jaws and what is between his two legs, I guarantee for him Paradise.',
          reference: 'Sahih al-Bukhari 6474',
        },
        reflectionPrompt: 'How many things do we say merely to fill silence, rather than out of benefit?',
      },
      {
        day: 2,
        phase: 1,
        phaseName: 'Awareness & Silence',
        title: 'Day 2: Zero Backbiting (The Flesh of Your Brother)',
        action: 'Strictly avoid mentioning anyone absent in a manner they would dislike today—even if it is true.',
        evidence: {
          text: 'Do not backbite one another. Would one of you like to eat the flesh of his dead brother? You would despise it.',
          reference: 'Surah Al-Hujurat 49:12',
        },
        reflectionPrompt: 'Notice how conversations often turn to discussing absent people. Be the one who steers it away.',
      },
      {
        day: 3,
        phase: 1,
        phaseName: 'Awareness & Silence',
        title: 'Day 3: Leaving What Does Not Concern You',
        action: 'Do not pry into other people’s private affairs, salaries, or drama. Practice the Sunnah of "Tark ma la ya\'neeh".',
        evidence: {
          text: 'Part of the perfection of one’s Islam is his leaving that which does not concern him.',
          reference: 'Jami` at-Tirmidhi 2317',
        },
        reflectionPrompt: 'Leaving useless information frees tremendous mental space for remembrance of Allah.',
      },
      {
        day: 4,
        phase: 1,
        phaseName: 'Awareness & Silence',
        title: 'Day 4: Digital Tongue (WhatsApp & Social Comments)',
        action: 'Apply the same rules of speech to your typing today: no sarcastic group-chat jabs, gossip forwards, or unverified news.',
        evidence: {
          text: 'It is enough of a lie for a person to narrate everything he hears.',
          reference: 'Sahih Muslim 5',
        },
        reflectionPrompt: 'Every keystroke and comment is recorded by the two noble scribes (Raqeeb and \'Ateed).',
      },
      {
        day: 5,
        phase: 1,
        phaseName: 'Awareness & Silence',
        title: 'Day 5: Stopping the Habit of Complaining',
        action: 'Go the entire day without voicing a single complaint about weather, traffic, or food. Replace complaints with Alhamdulillah.',
        evidence: {
          text: 'I only complain of my suffering and my grief to Allah.',
          reference: 'Surah Yusuf 12:86',
        },
        reflectionPrompt: 'Notice how complaining brings fatigue, while gratitude energizes the spirit.',
      },
      {
        day: 6,
        phase: 1,
        phaseName: 'Awareness & Silence',
        title: 'Day 6: Guarding Against Sarcasm & Mockery',
        action: 'Do not make jokes that belittle someone’s appearance, intellect, or accent—even in jest.',
        evidence: {
          text: 'Let not a people ridicule another people; perhaps they may be better than them.',
          reference: 'Surah Al-Hujurat 49:11',
        },
        reflectionPrompt: 'Humor that hurts another heart carries a heavy debt on the Day of Judgment.',
      },
      {
        day: 7,
        phase: 1,
        phaseName: 'Awareness & Silence',
        title: 'Day 7: The Scribe Awareness (Raqeeb & \'Ateed)',
        action: 'Whenever speaking today, visualize the angels on your shoulders writing down your words in an open book.',
        evidence: {
          text: 'Man does not utter any word except that with him is an observer prepared to write.',
          reference: 'Surah Qaf 50:18',
        },
        reflectionPrompt: 'Would you be pleased to read today’s transcript of your speech before Allah on the Last Day?',
      },
      {
        day: 8,
        phase: 2,
        phaseName: 'Noble Speech & Defense',
        title: 'Day 8: Defending the Absent Believer',
        action: 'If anyone starts backbiting in your presence today, defend the absent brother or sister, or politely change the subject.',
        evidence: {
          text: 'Whoever defends the honor of his brother, Allah will protect his face from the Fire on the Day of Resurrection.',
          reference: 'Jami` at-Tirmidhi 1931',
        },
        reflectionPrompt: 'Standing up for someone in their absence is true loyalty and chivalry (Futuwwah).',
      },
      {
        day: 9,
        phase: 2,
        phaseName: 'Noble Speech & Defense',
        title: 'Day 9: Speaking the Truth in Love',
        action: 'Speak with uncompromising honesty today. Avoid white lies, exaggeration, or misleading statements.',
        evidence: {
          text: 'Truthfulness leads to righteousness, and righteousness leads to Paradise.',
          reference: 'Sahih al-Bukhari 6094',
        },
        reflectionPrompt: 'Truthfulness creates an aura of trust and dignity that money cannot buy.',
      },
      {
        day: 10,
        phase: 2,
        phaseName: 'Noble Speech & Defense',
        title: 'Day 10: The Beauty of Gentle Speech (Qawlan Layyina)',
        action: 'Speak gently to your spouse, children, parents, and subordinates today without harsh tones or raised voices.',
        evidence: {
          text: 'And speak to him with gentle speech that perhaps he may be reminded or fear Allah.',
          reference: 'Surah Ta-Ha 20:44',
        },
        reflectionPrompt: 'If Allah ordered Musa to speak gently to the tyrant Pharaoh, how gently should you speak to your family?',
      },
      {
        day: 11,
        phase: 2,
        phaseName: 'Noble Speech & Defense',
        title: 'Day 11: Replacing Idle Chatter with Tasbih',
        action: 'Whenever waiting in a line, traffic, or transit today, keep your tongue moist with SubhanAllah, Alhamdulillah, Allahu Akbar.',
        evidence: {
          text: 'Let your tongue remain moist with the remembrance of Allah.',
          reference: 'Jami` at-Tirmidhi 3375',
        },
        reflectionPrompt: 'The tongue is never completely idle; if you don’t occupy it with dhikr, it will occupy you with heedlessness.',
      },
      {
        day: 12,
        phase: 2,
        phaseName: 'Noble Speech & Defense',
        title: 'Day 12: Reconciling People (Islah Dhat al-Bayn)',
        action: 'Use your words today to mend a broken relationship, bridge a misunderstanding, or speak well of two parties in dispute.',
        evidence: {
          text: 'Shall I not inform you of something better than fasting, prayer, and charity? Reconciling between people.',
          reference: 'Sunan Abi Dawud 4919',
        },
        reflectionPrompt: 'Words that bring two hearts together are immensely beloved to the Most Merciful.',
      },
      {
        day: 13,
        phase: 2,
        phaseName: 'Noble Speech & Defense',
        title: 'Day 13: Sincere Compliments and Encouragement',
        action: 'Offer at least three heartfelt, sincere words of appreciation to people who serve or support you today.',
        evidence: {
          text: 'A good word is a form of charity (al-kalimatu at-tayyibatu sadaqah).',
          reference: 'Sahih al-Bukhari 2989',
        },
        reflectionPrompt: 'A single genuine word of appreciation can lift a burdened heart out of despair.',
      },
      {
        day: 14,
        phase: 2,
        phaseName: 'Noble Speech & Defense',
        title: 'Day 14: The Covenant of Restraint',
        action: 'Reflect upon 14 days of guarded speech. Vow to maintain this shield of silence and noble words for the rest of your life.',
        evidence: {
          text: 'A Muslim is the one from whose tongue and hands other Muslims are safe.',
          reference: 'Sahih al-Bukhari 10',
        },
        reflectionPrompt: 'You have mastered your tongue. Celebrate this immense spiritual milestone.',
      },
    ],
  },

  // 8. PROPHETIC GRATITUDE & CONTENTMENT (14 Days)
  'tmpl-gratitude-14d': {
    id: 'tmpl-gratitude-14d',
    title: '14-Day Prophetic Shukr & Contentment',
    durationDays: 14,
    phaseCount: 2,
    phases: [
      { phase: 1, name: 'Noticing Hidden Favors', daysRange: 'Days 1–7', focus: 'Awakening awareness of unseen blessings: health, safety, food, senses, and faith' },
      { phase: 2, name: 'Gratitude in Action (Qana’ah)', daysRange: 'Days 8–14', focus: 'Looking at those with less, eliminating envy, thanking people, and generosity' },
    ],
    description: 'Break free from consumerist anxiety and cultivate deep, joyful contentment (Qana\'ah) with what Allah has decreed.',
    days: [
      {
        day: 1,
        phase: 1,
        phaseName: 'Noticing Hidden Favors',
        title: 'Day 1: The Blessing of Breathing & Awakening',
        action: 'The moment you open your eyes today, thank Allah for giving you another day of life to earn Paradise.',
        evidence: {
          text: 'Praise be to Allah who returned to me my soul, made my body healthy, and permitted me to remember Him.',
          reference: 'Jami` at-Tirmidhi 3401',
        },
        reflectionPrompt: 'Waking up alive is an unearned gift of grace. How will you honor it today?',
      },
      {
        day: 2,
        phase: 1,
        phaseName: 'Noticing Hidden Favors',
        title: 'Day 2: The Three Trillion Dollar Body',
        action: 'Contemplate your eyesight, hearing, kidneys, and heartbeat. Thank Allah for the organs that function without your instruction.',
        evidence: {
          text: 'It is He who produced for you hearing and vision and hearts; little are you grateful.',
          reference: 'Surah Al-Mu’minun 23:78',
        },
        reflectionPrompt: 'Would you sell your eyes for a billion dollars? If not, realize how wealthy you already are.',
      },
      {
        day: 3,
        phase: 1,
        phaseName: 'Noticing Hidden Favors',
        title: 'Day 3: Clean Water and Nourishment',
        action: 'When you drink a glass of fresh water today, pause and say: "Alhamdulillah" with deep appreciation for clean running water.',
        evidence: {
          text: 'Have you seen the water that you drink? Is it you who brought it down from the clouds, or are We the bringer?',
          reference: 'Surah Al-Waqi\'ah 56:68-69',
        },
        reflectionPrompt: 'Millions walk miles daily for muddy water. Cherish your effortless tap.',
      },
      {
        day: 4,
        phase: 1,
        phaseName: 'Noticing Hidden Favors',
        title: 'Day 4: Safety & A Roof Overhead',
        action: 'Reflect upon having a safe room, shelter from cold and heat, and the absence of bombing or war around your bed.',
        evidence: {
          text: 'Let them worship the Lord of this House, who has fed them against hunger and secured them from fear.',
          reference: 'Surah Quraysh 106:3-4',
        },
        reflectionPrompt: 'Security and food for the day is equivalent to owning the entire dunya.',
      },
      {
        day: 5,
        phase: 1,
        phaseName: 'Noticing Hidden Favors',
        title: 'Day 5: The Unmatched Gift of Iman',
        action: 'Thank Allah that He made you among those who know La ilaha illallah and bow to the Creator, not idols or whims.',
        evidence: {
          text: 'Rather, Allah has conferred favor upon you that He has guided you to the faith, if you should be truthful.',
          reference: 'Surah Al-Hujurat 49:17',
        },
        reflectionPrompt: 'Iman is the only asset that transcends the grave and grants eternal bliss.',
      },
      {
        day: 6,
        phase: 1,
        phaseName: 'Noticing Hidden Favors',
        title: 'Day 6: The Blessings Concealed in Hardship',
        action: 'Think of a difficulty you faced recently. Look for the hidden blessings, character growth, or sins expiated through it.',
        evidence: {
          text: 'No fatigue, illness, sorrow, sadness, hurt, or distress befalls a Muslim, even a thorn pricking him, except that Allah expiates sins thereby.',
          reference: 'Sahih al-Bukhari 5641',
        },
        reflectionPrompt: 'Even pain is turned into divine compensation for the patient believer.',
      },
      {
        day: 7,
        phase: 1,
        phaseName: 'Noticing Hidden Favors',
        title: 'Day 7: The Gratitude Inventory',
        action: 'Write down 10 specific blessings you enjoyed this past week that you did not pay for or design.',
        evidence: {
          text: 'And whatever you have of favor is from Allah.',
          reference: 'Surah An-Nahl 16:53',
        },
        reflectionPrompt: 'Seeing blessings written down transforms an ungrateful mindset into abundant joy.',
      },
      {
        day: 8,
        phase: 2,
        phaseName: 'Gratitude in Action (Qana’ah)',
        title: 'Day 8: Looking at Those with Less in Dunya',
        action: 'Whenever comparison or jealousy tempts you today, consciously look at those who have less wealth and fewer conveniences than you.',
        evidence: {
          text: 'Look at those who are beneath you and do not look at those who are above you, for that is more suitable so you do not underestimate Allah’s blessings.',
          reference: 'Sahih Muslim 2963',
        },
        reflectionPrompt: 'Comparing upward breeds resentment; comparing downward breeds overflowing gratitude.',
      },
      {
        day: 9,
        phase: 2,
        phaseName: 'Gratitude in Action (Qana’ah)',
        title: 'Day 9: Thanking the People (Man Lam Yashkur an-Nas)',
        action: 'Thank at least 3 people personally today: your spouse, a parent, a delivery worker, or a colleague who helped you.',
        evidence: {
          text: 'Whoever does not thank people does not thank Allah.',
          reference: 'Sunan Abi Dawud 4811',
        },
        reflectionPrompt: 'Expressing gratitude to creation is an integral condition of thanking the Creator.',
      },
      {
        day: 10,
        phase: 2,
        phaseName: 'Gratitude in Action (Qana’ah)',
        title: 'Day 10: Eliminating Hasad (Envy)',
        action: 'Whenever you see someone with a new car, house, or promotion today, say: "Barakallahu lakum" (May Allah bless it for you) from the heart.',
        evidence: {
          text: 'Beware of envy, for envy consumes good deeds just as fire consumes wood.',
          reference: 'Sunan Abi Dawud 4903',
        },
        reflectionPrompt: 'Rejoicing in another believer’s blessings invites Allah to bestow blessings upon you.',
      },
      {
        day: 11,
        phase: 2,
        phaseName: 'Gratitude in Action (Qana’ah)',
        title: 'Day 11: Gratitude Through Sharing (Zakah of the Blessing)',
        action: 'Share something you love today: share food with a neighbor, donate clothes, or gift a book to someone.',
        evidence: {
          text: 'You will never attain righteousness until you spend from that which you love.',
          reference: 'Surah Ali \'Imran 3:92',
        },
        reflectionPrompt: 'The true gratitude for abundance is sharing it with those in need.',
      },
      {
        day: 12,
        phase: 2,
        phaseName: 'Gratitude in Action (Qana’ah)',
        title: 'Day 12: Contentment with Little (Qana’ah)',
        action: 'Eat simply today and reflect upon the Prophet’s ﷺ household where months passed without lighting a fire for cooking.',
        evidence: {
          text: 'Richness is not having an abundance of worldly goods; true richness is the contentment of the soul.',
          reference: 'Sahih al-Bukhari 6446',
        },
        reflectionPrompt: 'Freedom from needing more is the highest form of wealth.',
      },
      {
        day: 13,
        phase: 2,
        phaseName: 'Gratitude in Action (Qana’ah)',
        title: 'Day 13: Sujud ash-Shukr (The Prostration of Thanks)',
        action: 'Perform a single Sujud ash-Shukr on your prayer mat solely to thank Allah for your life, family, and faith.',
        evidence: {
          text: 'When a matter came to the Prophet ﷺ which pleased him, he would fall down prostrating in gratitude to Allah.',
          reference: 'Sunan Abi Dawud 2774',
        },
        reflectionPrompt: 'Feeling your forehead on the ground in pure thankfulness melts worldly ego.',
      },
      {
        day: 14,
        phase: 2,
        phaseName: 'Gratitude in Action (Qana’ah)',
        title: 'Day 14: The Lifelong State of Shakir',
        action: 'Conclude 14 days of gratitude. Adopt the identity of a grateful servant (Abdan Shakura) who finds beauty in every decree of Allah.',
        evidence: {
          text: 'Should I not be a grateful servant? (Afala akunu \'abdan shakura?)',
          reference: 'Sahih al-Bukhari 4837',
        },
        reflectionPrompt: 'You have rewired your mind to perceive Allah’s continuous generosity. Walk in this light forever.',
      },
    ],
  },

  // 9. WALKING WITH THE SAHABIYYAT (14 Days)
  'tmpl-sahabiyyat-14d': {
    id: 'tmpl-sahabiyyat-14d',
    title: '14-Day Walking with the Sahabiyyat',
    durationDays: 14,
    phaseCount: 3,
    phases: [
      { phase: 1, name: 'Empathy, Solace & Pure Conviction', daysRange: 'Days 1–4', focus: 'Inner fortitude, solace in trial, loyalty to truth' },
      { phase: 2, name: 'Intellect, Modesty & Contentment', daysRange: 'Days 5–9', focus: 'Sacred scholarship, contentment with simplicity, guarding speech' },
      { phase: 3, name: 'Public Benefit & Perpetual Legacy', daysRange: 'Days 10–14', focus: 'Healing, compassionate welfare, teaching, and pure love of Allah' },
    ],
    description: 'A transformative 14-day spiritual journey walking in the footsteps of the Mothers of the Believers and heroic female companions.',
    days: [
      {
        day: 1,
        phase: 1,
        phaseName: 'Empathy, Solace & Pure Conviction',
        title: 'Day 1: Sayyidatuna Khadijah — Providing Solace in Crises',
        action: 'Identify a family member or peer under stress today. Offer them calm, faith-filled reassurance without anxious critique.',
        evidence: {
          text: 'Never! By Allah, Allah will never disgrace you. You uphold ties of kinship, bear the burdens of the weak, and help those stricken by calamity.',
          reference: 'Sahih al-Bukhari 3',
        },
        reflectionPrompt: 'Are you a tranquil source of emotional shelter for your family when times get difficult?',
      },
      {
        day: 2,
        phase: 1,
        phaseName: 'Empathy, Solace & Pure Conviction',
        title: 'Day 2: Sayyidatuna Sumayyah — Uncompromising Moral Integrity',
        action: 'Stand firm upon truth in a small matter today where convenience tempts you to compromise your Islamic principles.',
        evidence: {
          text: 'Be patient, O family of Yasir! Indeed, your promised destination is Paradise.',
          reference: 'Al-Mustadrak 5666 / Tabaqat Ibn Sa\'d 8',
        },
        reflectionPrompt: 'Sumayyah was physically fragile but spiritually an iron tower. Where can you display steadfastness today?',
      },
      {
        day: 3,
        phase: 1,
        phaseName: 'Empathy, Solace & Pure Conviction',
        title: 'Day 3: Sayyidatuna Asma bint Abi Bakr — Silent Fortitude and Reliability',
        action: 'Guard a personal confidence or family trust completely today. Refuse to engage in casual gossip or speculation.',
        evidence: {
          text: 'The Prophet ﷺ named her Dhat an-Nitaqayn (Possessor of the Two Belts) for her resilient assistance during the secret Hijrah.',
          reference: 'Sahih al-Bukhari 2979',
        },
        reflectionPrompt: 'Can your loved ones rely on your discretion and ironclad loyalty?',
      },
      {
        day: 4,
        phase: 1,
        phaseName: 'Empathy, Solace & Pure Conviction',
        title: 'Day 4: Sayyidatuna Umm Sulaym — Prioritizing Faith in Family Decisions',
        action: 'Make a household or financial choice today where religious character is prioritized over worldly ostentation.',
        evidence: {
          text: 'No dowry in history was nobler than that of Umm Sulaym: her dowry was Islam itself.',
          reference: 'Sunan an-Nasa\'i 3340',
        },
        reflectionPrompt: 'Does worldly materialism subtly dictate your domestic priorities, or does the pleasure of Allah?',
      },
      {
        day: 5,
        phase: 2,
        phaseName: 'Intellect, Modesty & Contentment',
        title: 'Day 5: Sayyidatuna Aisha Siddiqah — Critical Knowledge & Verifying Truth',
        action: 'Before forwarding any message or voicing a harsh judgment today, verify its accuracy and ensure it contains zero backbiting.',
        evidence: {
          text: 'Whenever a Hadith or complex ruling perplexed the companions, they consulted Aisha and found profound knowledge with her.',
          reference: 'Jami` at-Tirmidhi 3883',
        },
        reflectionPrompt: 'How can dedicating 15 minutes to verified Islamic books protect your intellect from modern falsehoods?',
      },
      {
        day: 6,
        phase: 2,
        phaseName: 'Intellect, Modesty & Contentment',
        title: 'Day 6: Sayyidatuna Fatimah az-Zahra — The Nightly Tasbih-e-Fatimah',
        action: 'Recite 33 SubhanAllah, 33 Alhamdulillah, and 34 Allahu Akbar slowly before sleep, seeking spiritual contentment over physical fatigue.',
        evidence: {
          text: 'Shall I not guide you both to something that is better for you than a servant? Recite Tasbih 33 times, Tahmid 33 times, and Takbir 34 times when going to bed.',
          reference: 'Sahih al-Bukhari 3705',
        },
        reflectionPrompt: 'Tasbih-e-Fatimah anchors the soul in divine satisfaction when worldly exhaustion sets in.',
      },
      {
        day: 7,
        phase: 2,
        phaseName: 'Intellect, Modesty & Contentment',
        title: 'Day 7: Sayyidatuna Fatimah az-Zahra — Sincerity in Domestic Service',
        action: 'Carry out daily domestic chores today with the conscious Niyyah of pleasing Allah and serving your household as an act of worship.',
        evidence: {
          text: 'Fatimah is a part of me; whoever pleases her pleases me, and whoever angers her angers me.',
          reference: 'Sahih al-Bukhari 3714',
        },
        reflectionPrompt: 'When domestic duty is done with sincere Niyyah, the kitchen and nursery become a sanctuary of reward.',
      },
      {
        day: 8,
        phase: 2,
        phaseName: 'Intellect, Modesty & Contentment',
        title: 'Day 8: Sayyidatuna Umm Salamah — Wisdom in Counsel and Resolving Impasse',
        action: 'When friction arises today, offer a gentle, practical proposal that de-escalates tension without pride or ego.',
        evidence: {
          text: 'At the Treaty of Hudaybiyyah, her decisive, compassionate advice resolved the crisis among the companions.',
          reference: 'Sahih al-Bukhari 2731',
        },
        reflectionPrompt: 'Do your words bring healing to tense situations, or do they inflame arguments?',
      },
      {
        day: 9,
        phase: 2,
        phaseName: 'Intellect, Modesty & Contentment',
        title: 'Day 9: Sayyidatuna Nusaybah (Umm \'Umarah) — Moral Courage for the Sacred',
        action: 'Defend an absent Muslim or speak up gently for Islamic values when peer pressure pushes in the opposite direction.',
        evidence: {
          text: 'The Prophet ﷺ stated regarding Uhud: Whenever I looked right or left, I saw Umm \'Umarah defending me.',
          reference: 'Tabaqat Ibn Sa\'d 8',
        },
        reflectionPrompt: 'Courage is not the absence of fear, but standing firm upon truth when others hesitate.',
      },
      {
        day: 10,
        phase: 3,
        phaseName: 'Public Benefit & Perpetual Legacy',
        title: 'Day 10: Sayyidatuna Rufaydah al-Aslamiyyah — Selfless Healing and Care',
        action: 'Check in on a sick, elderly, or grieving relative or neighbor. Send them a supportive message or a nourishing meal.',
        evidence: {
          text: 'She established the first field clinic in the Prophet\'s Mosque to tend to the wounded and vulnerable.',
          reference: 'Al-Adab al-Mufrad 1129',
        },
        reflectionPrompt: 'Who in your family or circle needs your compassion and healing touch today?',
      },
      {
        day: 11,
        phase: 3,
        phaseName: 'Public Benefit & Perpetual Legacy',
        title: 'Day 11: Sayyidatuna Shifa bint Abdullah — Teaching Beneficial Skills',
        action: 'Teach a child, sibling, or sister a beneficial skill, a masnoon prayer, or proper Quran tajweed rule today.',
        evidence: {
          text: 'The Prophet ﷺ requested Ash-Shifa to instruct Mother of the Believers Hafsah in writing.',
          reference: 'Sunan Abi Dawud 3887',
        },
        reflectionPrompt: 'Every beneficial skill you pass on to others becomes an eternal stream of Sadaqah Jariyah.',
      },
      {
        day: 12,
        phase: 3,
        phaseName: 'Public Benefit & Perpetual Legacy',
        title: 'Day 12: Sayyidatuna Halimah al-Sa\'diyyah — Contemplating Prophetic Mercy',
        action: 'Send 100 Salawat upon the Holy Prophet ﷺ while contemplating how his message brought dignity and honor to womankind.',
        evidence: {
          text: 'When Halimah arrived, the Prophet ﷺ spread his cloak for her in immense reverence, saying: Welcome, O my mother!',
          reference: 'Madarij-un-Nubuwwah, Qism 5',
        },
        reflectionPrompt: 'How deeply do you feel gratitude for the Prophet ﷺ who elevated the status of daughters, wives, and mothers?',
      },
      {
        day: 13,
        phase: 3,
        phaseName: 'Public Benefit & Perpetual Legacy',
        title: 'Day 13: Sayyidatuna Rabi\'ah al-Adawiyyah — Pure Love of the Divine',
        action: 'Spend 10 minutes in quiet solitude (Khalwah) after Maghrib or Isha solely praising Allah without asking for any worldly gain.',
        evidence: {
          text: 'O Allah! I worship You not out of fear of Hell nor desire for Paradise, but because You are worthy of worship in Your Majesty.',
          reference: 'Dhikr an-Niswa al-Muta\'abbidat (Imam al-Sulami)',
        },
        reflectionPrompt: 'Does your worship come from pure love and adoration of Allah, or only transactional requests?',
      },
      {
        day: 14,
        phase: 3,
        phaseName: 'Public Benefit & Perpetual Legacy',
        title: 'Day 14: The Continuous Covenant — Living the Legacy of the Sahabiyyat',
        action: 'Write down 3 specific character commitments inspired by the Sahabiyyat that you will preserve for the rest of your life.',
        evidence: {
          text: 'Those are the ones whom Allah guided, so follow their exemplary guidance.',
          reference: 'Surah Al-An\'am 6:90',
        },
        reflectionPrompt: 'You have walked with the greatest women in history for 14 days. Carry their sacred torch forward.',
      },
    ],
  },
};

export function getJourneyTemplateDetails(templateId: string): JourneyTemplateDetails | null {
  return JOURNEY_TEMPLATES[templateId] || null;
}

import { JOURNEY_ROMAN_URDU } from './journey-roman-urdu';

// Roman Urdu titles, descriptions, phase names/focus and daily
// amal + reflection text for all 9 journeys / 145 days; see
// journey-roman-urdu.ts. Evidence text and references are unchanged.
for (const journey of Object.values(JOURNEY_TEMPLATES)) {
  const roman = JOURNEY_ROMAN_URDU[journey.id];
  if (!roman) continue;
  journey.titleRomanUrdu = roman.titleRomanUrdu;
  journey.descriptionRomanUrdu = roman.descriptionRomanUrdu;
  journey.phases.forEach((phase, i) => {
    const rp = roman.phases[i];
    if (rp) {
      phase.nameRomanUrdu = rp.nameRomanUrdu;
      phase.focusRomanUrdu = rp.focusRomanUrdu;
    }
  });
  for (const day of journey.days) {
    const rd = roman.days[day.day];
    const rp = roman.phases[day.phase - 1];
    if (rp) day.phaseNameRomanUrdu = rp.nameRomanUrdu;
    if (rd) {
      day.titleRomanUrdu = rd.titleRomanUrdu;
      day.actionRomanUrdu = rd.actionRomanUrdu;
      day.reflectionPromptRomanUrdu = rd.reflectionPromptRomanUrdu;
    }
  }
}
