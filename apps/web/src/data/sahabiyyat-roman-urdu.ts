/**
 * AMAL OS — Roman Urdu body text for the 15 personality profiles
 * (13 Sahabiyyat + 2 Qur'anic exemplars: Maryam and Asiyah, peace be
 * upon them, who are not Sahabiyyat).
 *
 * Faithful Roman Urdu renderings of the existing Urdu profile text in
 * sahabiyyat-detailed-biographies.ts (title, kinship, biography,
 * lineage, prophetic praise, exhaustive biography, attributes,
 * lessons, milestones and scholar endorsements). Hadith numbers are
 * copied from the Urdu/English fields of the same profile; no new
 * references, numbers or gradings have been invented. Scholar
 * endorsements are khulasa (paraphrase), not word-for-word quotations.
 * Scholar review is pending.
 */

export interface SahabiyyahRomanUrdu {
  eraRomanUrdu: string;
  classicalCitationRomanUrdu: string;
  propheticPraiseSourceRomanUrdu: string;
  titleRomanUrdu: string;
  kinshipRomanUrdu: string;
  biographyRomanUrdu: string;
  lineageRomanUrdu: string;
  propheticPraiseRomanUrdu: string;
  exhaustiveBiographyRomanUrdu: string[];
  heroicAttributesRomanUrdu: string[];
  lessonsRomanUrdu: string[];
  milestonesRomanUrdu: { eventTitleRomanUrdu: string; descriptionRomanUrdu: string }[];
  endorsementsRomanUrdu: { scholarNameRomanUrdu: string; paraphraseQuoteRomanUrdu: string }[];
}

export const SAHABIYYAT_ROMAN_URDU: Record<string, SahabiyyahRomanUrdu> = {
  'sah-01': {
    eraRomanUrdu: 'Hijrat se 3 saal qabl Makkah mein wisal (Aam al-Huzn)',
    classicalCitationRomanUrdu: 'Sahih al-Bukhari, Hadith 3, 3431 / Sahih Muslim, Hadith 2432, 2435',
    propheticPraiseSourceRomanUrdu: 'Sahih al-Bukhari, Kitab al-Anbiya, Hadith 3431 / Sahih Muslim, Hadith 2435',
    titleRomanUrdu: 'Tahirah, Ummul Momineen, Sayyidatun Nisa-e-Quraish, Rafeeqa-e-Nubuwwat',
    kinshipRomanUrdu: 'Rasool Allah ﷺ ki pehli zauja-e-mutahharah, Sayyidah Fatimah aur chaaron Banat-e-Rasool ki walida-e-majidah',
    biographyRomanUrdu: 'Kainat mein sab se pehle Islam qubool karne wali, Rasool Allah ﷺ ki pehli rafeeqa-e-hayat aur Nubuwwat ki sab se mazboot gham-khwar. Nuzool-e-Wahi ke waqt dharas bandhai, Shi\'b-e-Abi Talib ke boycott mein apni be-panah daulat nichhawar ki aur Allah Ta\'ala ne Hazrat Jibrail ke zariye un ke liye salam bheja.',
    lineageRomanUrdu: 'Sayyidatuna Khadijah bint Khuwaylid bin Asad bin Abd al-Uzza bin Qusayy al-Qurashiyyah al-Asadiyyah. Aap ka shajra-e-nasab Rasool Allah ﷺ se chauthi pusht (Qusayy bin Kilab) par ja milta hai. Zamana-e-Jahiliyyat mein bhi Aap ki pakbazi, haya aur iffat ka yeh aalam tha ke Makkah ka har fard Aap ko "Tahirah" (nihayat pak-daman) aur "Sayyidah-e-Quraish" ke naam se yaad karta tha.',
    propheticPraiseRomanUrdu: 'Rasool Allah ﷺ ne irshad farmaya: "Is kainat ki tamam auraton mein sab se afzal Maryam bint Imran hain aur is duniya ki auraton mein sab se afzal Khadijah hain". Aur farmaya: "Beshak mujhe Khadijah ki mohabbat Allah ki taraf se rizq bana kar ata ki gayi hai". (Sahih al-Bukhari, Hadith 3431 / Sahih Muslim, Hadith 2435)',
    exhaustiveBiographyRomanUrdu: [
      'Sayyidatuna Khadijah al-Kubra (Razi Allahu Anha) Makkah ki sab se ba-izzat aur kamyab tajir khatoon theen. Jab unhon ne Huzoor Aqdas ﷺ ki amanat, raast-bazi aur pakeeza akhlaq ka mushahida farmaya, to apne khadim Maysarah ki zabani Huzoor ﷺ ke shamail sun kar khud nikah ka paigham bheja. Us waqt Rasool Allah ﷺ ki umr mubarak 25 saal aur Sayyidah Khadijah ki umr 40 saal thi. Aap ki rafaqat mein Rasool Allah ﷺ ke 25 saal aisi be-misaal mohabbat aur yakjehti ke sath guzre ke jab tak woh hayat raheen, Huzoor ﷺ ne doosra nikah nahi farmaya.',
      'Jab Ghar-e-Hira mein pehli Wahi utri aur Rasool Allah ﷺ par Jalal-e-Ilahi ki haibat tari hui aur Aap ﷺ ne farmaya: "Zammiluni, Zammiluni" (Mujhe chadar odha do), to Sayyidatuna Khadijah ne kamal-e-baseerat se woh tareekh-saaz jumla irshad farmaya jo rehti duniya tak iman ki tasalli ki bunyad hai: "Kalla wallahi la yukhzika Allahu abada, innaka la-tasilur-rahim, wa tahmilul-kall, wa taksibul-ma\'doom, wa taqrid-dayf, wa tu\'eenu ala nawa\'ibil-haqq" (Hargiz nahi! Ba-Khuda Allah Aap ko kabhi ruswa nahi farmaye ga. Aap to rishtedaron se husn-e-sulook karte hain, nadaron ka bojh uthate hain, be-saharon ko kama kar dete hain, mehman ki ziyafat karte hain aur raah-e-haqq ki museebaton mein madad farmate hain).',
      'Jab Quraish ne Banu Hashim ka maashi boycott kar ke unhein Shi\'b-e-Abi Talib ki tapti ghati mein teen saal mahsoor rakha, jahan bhook aur pyaas se patte chaba kar guzara hota tha, to Sayyidatuna Khadijah ne mehlon ki asaaishen chhod kar Huzoor ﷺ ke sath ghati mein faqr wa faqa ki sakhtiyan jheleen aur apni tamam tar daulat Islam ke tahaffuz par nichhawar kar di.',
      'Hazrat Jibrail (Alaihis Salam) ne Huzoor ﷺ ki khidmat mein hazir ho kar arz kiya: "Ya Rasool Allah! Yeh Khadijah bartan le kar aa rahi hain, jab aayein to unhein un ke Rab ka aur mera salam kahiye aur unhein Jannat mein motiyon ke ek aise mehal ki khushkhabri dijiye jahan na koi shor hoga na koi mashaqqat".',
      'Sayyidatuna Khadijah ka wisal Hijrat se 3 saal qabl hua, aur is sadme par Rasool Allah ﷺ ne is saal ko "Aam al-Huzn" (Gham ka Saal) ka naam diya. Wisal ke barson baad bhi jab Madinah mein bakri zibah hoti, to Huzoor ﷺ Khadijah ki saheliyon ke gharon mein gosht bhejte aur un ki wafa ko fart-e-mohabbat se yaad farmate thay.',
    ],
    heroicAttributesRomanUrdu: ['Be-panah isteqamat', 'Kamil maali isaar', 'Shauhar ki behtareen dharas', 'Rasool Allah ﷺ ka be-misaal difa'],
    lessonsRomanUrdu: [
      'Mushkil aur pareshani ke waqt shauhar aur ahl-e-khana ki dharas bandhana aur un ka hausla badhana.',
      'Karobar aur tijarat mein diyanat-dari, sachai aur kizb wa fareb se qat\'i parhez karna.',
      'Allah ki raah mein baghair ehsan jataye khamoshi aur ikhlas ke sath kharch karna.',
    ],
    milestonesRomanUrdu: [
      { eventTitleRomanUrdu: 'Huzoor ﷺ ki diyanat ka aitraaf aur nikah-e-mubarak', descriptionRomanUrdu: 'Sayyidah Khadijah ne Huzoor ﷺ ki amanat wa sachai se mutasir ho kar nikah ka paigham bheja.' },
      { eventTitleRomanUrdu: 'Ghar-e-Hira mein pehli Wahi aur tasalli ka tareekh-saaz kirdar', descriptionRomanUrdu: 'Wahi ke nuzool par dharas bandhai aur Islam qubool karne wali kainat ki sab se pehli hasti baneen.' },
      { eventTitleRomanUrdu: 'Shi\'b-e-Abi Talib ka teen saala boycott aur maali qurbani', descriptionRomanUrdu: 'Banu Hashim ke maashi boycott mein apni tamam daulat Islam ki baqa par nichhawar kar di.' },
      { eventTitleRomanUrdu: 'Allah Ta\'ala aur Hazrat Jibrail ka barah-e-raast salam', descriptionRomanUrdu: 'Jibrail (Alaihis Salam) ne aa kar Rabbul Aalameen ki janib se salam aur Jannat mein motiyon ke mehal ki basharat di.' },
      { eventTitleRomanUrdu: 'Wisal-e-mubarak aur Aam al-Huzn ka elan', descriptionRomanUrdu: 'Hijrat se 3 saal qabl 10 Nabawi ko Makkah mein wisal farmaya. Huzoor ﷺ ne khud tadfeen farmai.' },
    ],
    endorsementsRomanUrdu: [
      { scholarNameRomanUrdu: 'Imam Ibn Hajar Asqalani (Rahimahullah)', paraphraseQuoteRomanUrdu: 'Khadijah (Razi Allahu Anha) ne apni poori zindagi mein kabhi Huzoor ﷺ ki dil-shikni nahi ki aur na hi kisi kalme se na-gawari zahir ki. Un ki fazeelatein itni kaseer hain jin ka ihata mumkin nahi.' },
      { scholarNameRomanUrdu: 'Imam Shamsuddin az-Zahabi (Rahimahullah)', paraphraseQuoteRomanUrdu: 'Ummul Momineen Khadijah (Razi Allahu Anha) aqal, deen, murawwat, sakhaawat aur kamal mein Quraish ki tamam khawateen ki sardar theen.' },
    ],
  },
  'sah-02': {
    eraRomanUrdu: '58 Hijri mein Madinah mein wisal (Jannat al-Baqi mein tadfeen)',
    classicalCitationRomanUrdu: 'Sahih al-Bukhari, Hadith 3768, 4750 / Jami at-Tirmidhi, Hadith 3883',
    propheticPraiseSourceRomanUrdu: 'Sahih al-Bukhari, Hadith 3768 / Jami at-Tirmidhi, Hadith 3883 (darja: Imam Tirmidhi ke nazdeek sahih gharib)',
    titleRomanUrdu: 'Siddiqah, Humayrah, Faqeehatul Ummat, Ummul Momineen, Habibah-e-Habibullah',
    kinshipRomanUrdu: 'Rasool Allah ﷺ ki mehboob tareen zauja-e-mutahharah, Khalifa-e-Awwal Hazrat Abu Bakr Siddiq ki lakht-e-jigar',
    biographyRomanUrdu: 'Ummat-e-Muslimah ki sab se azeem aalima, faqeeha aur mufassirah. Rasool Allah ﷺ se 2,210 ahadith riwayat farmayein. Sahaba-e-Kiram fiqhi aur meeras ke masail mein Aap ki taraf rujoo farmate thay. Quran Majeed mein un ki bara\'at nazil hui aur un ka hujra mubarak hi Rauza-e-Athar bana.',
    lineageRomanUrdu: 'Sayyidatuna Aisha bint Abi Bakr Siddiq Abdullah bin Uthman at-Taymiyyah al-Qurashiyyah. Aap ki walida-e-majidah Umm Ruman bint Amir Kinaniyyah hain. Aap ka gharana Islam ka pehla woh mubarak gharana hai jis ke tamam afraad iman ke noor se munawwar hue. Aap ki paidaish Islam ke ibtidai daur mein hui aur Aap ne aankh kholte hi ghar mein Tauheed aur Rasool Allah ﷺ ka naam suna.',
    propheticPraiseRomanUrdu: 'Rasool Allah ﷺ ne farmaya: "Aisha ki fazeelat tamam auraton par aisi hai jaise thareed (umda tareen khane) ki fazeelat baqi tamam khanon par hai". Aur Hazrat Abu Musa Ash\'ari ne farmaya: "Hum Sahaba ko jab bhi kisi hadith ya masle mein ishkāl pesh aaya, hum ne Aisha se poocha to un ke paas is ka yaqeeni ilm maujood paya". (Sahih al-Bukhari, Hadith 3768 / Jami at-Tirmidhi, Hadith 3883)',
    exhaustiveBiographyRomanUrdu: [
      'Sayyidatuna Aisha Siddiqah (Razi Allahu Anha) Ummat-e-Muslimah ki woh maya-naaz ilmi aur ruhani abqari theen jin ke zariye Shariat-e-Islamiyah ka nisf se zyada hissa Ummat tak pohncha. Aap ka hafiza, fasahat wa balaghat aur fahm-e-deen is qadar be-misaal tha ke Imam Zuhri farmate hain: "Agar tamam mardon aur Azwaj-e-Mutahharat ka ilm ek palde mein rakha jaye aur Aisha ka ilm doosre palde mein, to Aisha ka palda bhaari rahe ga".',
      'Jab munafiqeen ne Waqia-e-Ifk mein na-pak ilzam-tarashi ki, to Sayyidatuna Aisha ne sabr ka woh aala tareen namoona pesh farmaya ke Aap ne farmaya: "Wallahi! Main sirf wahi kehti hun jo Hazrat Yusuf (Alaihis Salam) ke walid ne farmaya tha: Fasabrun jameel, wallahul-musta\'anu ala ma tasifoon". Is par Allah Ta\'ala ne Arsh-e-Bareen se Surah An-Noor ki 10 aayaat nazil farma kar Qayamat tak ke liye un ki taharat aur bara\'at par mohar laga di.',
      'Aap zuhd aur qana\'at ka paikar theen. Urwah bin Zubair farmate hain ke main ne Sayyidatuna Aisha ko dekha ke ek din mein sattar hazaar (70,000) dirham sadqa farma diye aur apne chadar mubarak mein paiwand lage hue thay. Aksar musalsal roze rakhteen aur sham ko sookhi roti aur zaitoon ke tel se iftar farmateen.',
      'Rasool Allah ﷺ ke marz-e-wisal ke aakhri ayyam Sayyidatuna Aisha ke hujra mubarak mein guzre. Sarkar-e-Do Aalam ﷺ ne Sayyidatuna Aisha ki god mein sar mubarak rakhe hue wisal farmaya aur Aap ke hujre hi mein madfoon hue, jo aaj kainat ka muqaddas tareen Rauza-e-Athar hai.',
      'Aap ne 58 Hijri mein 17 Ramazan-ul-Mubarak ko Madinah Munawwarah mein wisal farmaya. Hazrat Abu Hurairah (Razi Allahu Anhu) ne namaz-e-janaza parhai aur wasiyyat ke mutabiq raat ke waqt Jannat al-Baqi mein tadfeen amal mein aayi.',
    ],
    heroicAttributesRomanUrdu: ['Be-misaal ilmi wa ijtihadi abqariyat', 'Sakhaawat aur fayyazi ka samandar', 'Shab-bedari, zuhd aur kasrat-e-roze', 'Hadith wa fiqh ki hifazat'],
    lessonsRomanUrdu: [
      'Deen ke ilm, fiqh aur hadith ko bareeki aur tehqeeq ke sath seekhna.',
      'Ilzam-tarashi aur gheebat se apni zaban ki sakhti ke sath hifazat karna.',
      'Hajat-mandon par kasrat se sadqa karna chahe apne paas ek luqma hi kyun na ho.',
    ],
    milestonesRomanUrdu: [
      { eventTitleRomanUrdu: 'Nikah-e-mubarak aur Madinah Munawwarah ki Hijrat', descriptionRomanUrdu: 'Huzoor ﷺ ke nikah mein aayein aur Madinah Munawwarah mein hujra mubarak ko apna maskan banaya.' },
      { eventTitleRomanUrdu: 'Waqia-e-Ifk aur Surah An-Noor ki aayaat-e-bara\'at', descriptionRomanUrdu: 'Munafiqeen ke bohtan ke jawab mein Allah Ta\'ala ne aasman se 10 aayaat-e-Qurani nazil farmayein.' },
      { eventTitleRomanUrdu: 'Rasool Allah ﷺ ka wisal-e-mubarak Hujra-e-Aisha mein', descriptionRomanUrdu: 'Huzoor ﷺ ne Aap ki god mein wisal farmaya aur Hujra-e-Aisha hi Rauza-e-Rasool bana.' },
      { eventTitleRomanUrdu: 'Kibar Sahaba ki fiqhi rehnumai aur fatawa ka masnad', descriptionRomanUrdu: 'Hazrat Umar aur Uthman ke daur mein fatawa dena aur ahadith ki tadrees farmana.' },
      { eventTitleRomanUrdu: 'Wisal-e-mubarak aur Jannat al-Baqi mein tadfeen', descriptionRomanUrdu: '58 Hijri mein wisal farmaya aur Jannat al-Baqi mein Azwaj-e-Mutahharat ke sath madfoon hueen.' },
    ],
    endorsementsRomanUrdu: [
      { scholarNameRomanUrdu: 'Imam Ibn Shihab az-Zuhri (Rahimahullah)', paraphraseQuoteRomanUrdu: 'Agar tamam logon ka ilm aur tamam Azwaj ka ilm jama kiya jaye to Aisha ka ilm un sab se wasee tar nikle ga.' },
      { scholarNameRomanUrdu: 'Imam Badruddin az-Zarkashi (Rahimahullah)', paraphraseQuoteRomanUrdu: 'Sayyidatuna Aisha ne na sirf ahadith riwayat keen balke fahm, qayaas aur istidlal mein kibar Sahaba ki ilmi tasheeh farmai.' },
    ],
  },

  'sah-03': {
    eraRomanUrdu: '11 Hijri mein Madinah mein wisal, Wisal-e-Nabawi ke 6 maah baad',
    classicalCitationRomanUrdu: 'Sahih al-Bukhari, Hadith 3714, 3767 / Sahih Muslim, Hadith 2449',
    propheticPraiseSourceRomanUrdu: 'Sahih al-Bukhari, Kitab Faza’il Ashab an-Nabi, Hadith 3714, 3624 / Sahih Muslim, Hadith 2449',
    titleRomanUrdu: 'Sayyidatun Nisa-e-Ahlil Jannat, Batool, Zahra, Buz\'atun Nabi, Umm Abiha',
    kinshipRomanUrdu: 'Rasool Allah ﷺ ki sab se chaheeti sahibzadi, Hazrat Ali al-Murtaza ki zaujah, Hasnain-e-Kareemain ki walida-e-majidah',
    biographyRomanUrdu: 'Rasool Allah ﷺ ke jigar ka tukda, husn wa seerat mein ho-ba-hoo shabeeh-e-Mustafa, aur Jannat ki tamam auraton ki sardar. Bachpan mein Makkah mein Huzoor ﷺ ka difa kiya, faqr wa faqa mein chakki peeste hue sabr wa qana\'at ki tareekh raqam ki aur Hasnain-e-Kareemain jaisi pakeeza nasal parwan chadhai.',
    lineageRomanUrdu: 'Sayyidah Fatimah bint Sayyidil Awwaleena wal Aakhireen Muhammad bin Abdullah ﷺ. Aap ki walida-e-majidah Ummul Momineen Sayyidatuna Khadijah al-Kubra (Razi Allahu Anha) hain. Aap ki wiladat Makkah Mukarramah mein hui; saal-e-wiladat ki riwayaat mukhtalif hain (baaz ke nazdeek Ba\'sat ke aas paas, baaz ke nazdeek is se pehle), isi liye wisal ke waqt umr bhi riwayat ke hisab se mukhtalif bayan hoti hai. Aap ne Noor-e-Nubuwwat ke saaya-e-aatifat mein parwarish paai. Aap ka laqab "Zahra" (roshan wa chamakdar chehre wali) aur "Batool" (duniya ki aalaishon se kat kar khalis Allah ki ibadat mein magan rehne wali) tha.',
    propheticPraiseRomanUrdu: 'Rasool Allah ﷺ ne irshad farmaya: "Fatimah mere jigar ka tukda hai, jis ne use naraaz kiya us ne mujhe naraaz kiya". Aur sargoshi mein farmaya: "Aye Fatimah! Kya tum is baat par raazi nahi ho ke tum Jannat ki tamam auraton ki sardar ho?" (Sahih al-Bukhari, Hadith 3714, 3624)',
    exhaustiveBiographyRomanUrdu: [
      'Sayyidatuna Fatimah az-Zahra (Razi Allahu Anha) ka maqam wa martaba tamam kainat ki khawateen mein sab se buland hai. Sayyidatuna Aisha Siddiqah farmati hain: "Main ne shakal wa surat, guftagu, aadat wa atwar aur uthne baithne mein Rasool Allah ﷺ se zyada mushabeh Fatimah ke ilawa kisi aur ko nahi dekha. Jab bhi woh tashreef lateen, Huzoor ﷺ fart-e-mohabbat se khade ho jate, un ka haath choomte aur apni jagah par bithate thay".',
      'Bachpan hi mein jab kuffar-e-Makkah ne Ka\'bah mein halat-e-sajdah mein Huzoor ﷺ ki pusht-e-mubarak par oont ki ojhdi daali, to yeh nanhi shahzadi tan-e-tanha daudti hui aayein, apne haathon se najasat ko hataya aur Quraish ke sardaron ko jhanjhod diya. Isi jaan-nisari ki bina par Huzoor ﷺ unhein "Umm Abiha" (apne baap ki maa) ka pyara laqab dete thay.',
      'Hazrat Ali al-Murtaza (Razi Allahu Anhu) ke sath nikah-e-mubarak intehai saadgi ke sath amal mein aaya. Jahez mein sirf ek bistar, chamde ka takiya, mashkeeza aur chakki thi. Aap ghar ka tamam kaam khud karteen, chakki peeste peeste mubarak haathon mein chhale pad jate aur mashk uthate uthate seene par nishanat pad jate magar zaban par kabhi shikwa nahi aaya. Jab Huzoor ﷺ se khadim mangne gayein to Huzoor ﷺ ne khadim ke badle Tasbih-e-Fatimah ka tohfa ata farmaya.',
      'Ghazwah-e-Uhud mein jab Huzoor ﷺ ka chehra-e-anwar zakhmi hua aur khoon ruk nahi raha tha, to Sayyidah Fatimah ne chatai jala kar us ki raakh zakhm par lagayi jis se khoon tham gaya.',
      'Huzoor Aqdas ﷺ ke wisal par Aap par gham ke woh pahaad toote jinhein bayan karte hue Aap ne farmaya: "Subbat alayya masa\'ibu law annaha, subbat alal-ayyami sirna layaliya" (Mujh par aisi museebatein undel di gayein ke agar woh roshan dinon par padteen to woh siyah raaton mein badal jate). Huzoor ﷺ ke wisal ke mahaz 6 maah baad Ramazan 11 Hijri ko Madinah Munawwarah mein wisal farmaya (tareekh-e-wisal, jo aksar 3 Ramazan bayan hoti hai, ki riwayaat mein bhi ikhtilaf hai; umr bhi saal-e-wiladat ki riwayat ke hisab se mukhtalif bayan hoti hai).',
    ],
    heroicAttributesRomanUrdu: ['Aala tareen haya aur iffat', 'Be-misaal zuhd, qana\'at aur sabr', 'Huzoor ﷺ se be-panah ishq aur shabeeh-e-Nabawi', 'Ahl-e-Bait-e-Athar ki sardari'],
    lessonsRomanUrdu: [
      'Saadgi, qana\'at aur parde ko apni zeenat banana aur duniyavi numood wa numaish se bachna.',
      'Ghar ke kaam kaaj ko ibadat ki niyyat se sabr aur ikhlas ke sath anjaam dena.',
      'Tasbih-e-Fatimah (33 SubhanAllah, 33 Alhamdulillah, 34 Allahu Akbar) ko har raat sote waqt lazmi parhna.',
    ],
    milestonesRomanUrdu: [
      { eventTitleRomanUrdu: 'Ka\'bah mein Huzoor ﷺ ka kam-sini mein dilerana difa', descriptionRomanUrdu: 'Mushrikeen ke sajde mein ojhdi daalne par najasat hatayi aur kuffar ko lalkara.' },
      { eventTitleRomanUrdu: 'Hazrat Ali se nikah aur Tasbih-e-Fatimah ka atiya', descriptionRomanUrdu: 'Intehai saadgi se nikah hua aur Huzoor ﷺ ne sone se qabl tasbih ka Nabawi tohfa diya.' },
      { eventTitleRomanUrdu: 'Ghazwah-e-Uhud mein Rasool Allah ﷺ ke zakhmon ki marham patti', descriptionRomanUrdu: 'Chatai ki raakh laga kar Huzoor ﷺ ke chehra-e-anwar ka khoon band kiya.' },
      { eventTitleRomanUrdu: 'Jannat ki tamam auraton ki sardari ki basharat', descriptionRomanUrdu: 'Huzoor ﷺ ne raaz mein sargoshi farma kar Sayyidatun Nisa-e-Ahlil Jannat ki khushkhabri di.' },
      { eventTitleRomanUrdu: 'Wisal-e-mubarak aur raat ke andhere mein tadfeen', descriptionRomanUrdu: 'Wisal-e-Nabawi ke 6 maah baad wisal farmaya aur wasiyyat ke mutabiq raat ko tadfeen hui.' },
    ],
    endorsementsRomanUrdu: [
      { scholarNameRomanUrdu: 'Imam Jalaluddin as-Suyuti (Rahimahullah)', paraphraseQuoteRomanUrdu: 'Sayyidah Fatimah az-Zahra Buz\'atun Minni ka woh pakeeza noor hain jin ki ta\'zeem wa mohabbat har momin par farz hai.' },
      { scholarNameRomanUrdu: 'Shaykh Abd al-Haqq Muhaddith Dehlavi (Rahimahullah)', paraphraseQuoteRomanUrdu: 'Sayyidah Batool ka zuhd aur haya kainat ki tamam khawateen ke liye Qayamat tak ka mayaar hai.' },
    ],
  },
  'sah-04': {
    eraRomanUrdu: 'Madinah mein wisal; saal-e-wisal ki riwayaat 59, 61 ya 62 Hijri (sab se aakhir mein wisal pane wali Ummul Momineen)',
    classicalCitationRomanUrdu: 'Sahih al-Bukhari, Hadith 2731, 2732 / Sahih Muslim, Hadith 918',
    propheticPraiseSourceRomanUrdu: 'Sahih Muslim, Kitab al-Jana’iz, Hadith 918',
    titleRomanUrdu: 'Ummul Momineen, Sahibatur Ra\'yis Saa\'ib, Muhajiratul Hijratain',
    kinshipRomanUrdu: 'Rasool Allah ﷺ ki zauja-e-mutahharah, Quraish ke Makhzoom qabeelay ki muazzaz tareen khatoon',
    biographyRomanUrdu: 'Habshah aur Madinah dono taraf hijrat karne wali jaleel-ul-qadr khatoon. Sulah-e-Hudaibiyah ke mauqe par Aap ki be-misaal hikmat aur danish-mandana mashware ne Ummat ko buhran se nikala. Museebat ke waqt un ki sikhai hui dua "Allahumma ajirni fi museebati" har Musalman ke liye mash\'al-e-raah hai.',
    lineageRomanUrdu: 'Hind bint Abi Umayyah bin al-Mugheerah bin Abdullah bin Umar bin Makhzoom al-Qurashiyyah al-Makhzoomiyyah. Aap ke walid Abu Umayyah Makkah ke is qadar sakhi raees thay ke unhein "Zadur Rakb" (qafile walon ka kharch uthane wala) kaha jata tha. Aap ke pehle shauhar Abu Salamah Abdullah bin Abd al-Asad Makhzoomī thay, jo Islam ke awwaleen jaan-nisaron mein se thay.',
    propheticPraiseRomanUrdu: 'Rasool Allah ﷺ ne farmaya: "Jis Musalman ko bhi koi museebat pohnche aur woh yeh dua parhe: Inna lillahi wa inna ilayhi raji\'oon, aye Allah mujhe meri museebat mein ajar ata farma aur is ka behtareen ni\'m-ul-badal ata farma, to Allah Ta\'ala use is se behtar ni\'m-ul-badal ata farmata hai". Sayyidah Umm Salamah farmati hain ke jab Abu Salamah ka wisal hua to main ne yeh dua parhi aur Allah ne mujhe Rasool Allah ﷺ ka rishta ata farmaya. (Sahih Muslim, Hadith 918)',
    exhaustiveBiographyRomanUrdu: [
      'Sayyidatuna Umm Salamah (Razi Allahu Anha) na sirf haya aur taqwa ki paikar theen balke Islam ki tareekh mein aala tareen baseerat aur aqal wa fahm ki hamil khatoon theen. Jab Aap ne apne shauhar Abu Salamah ke sath hijrat ka irada kiya, to Banu Makhzoom ne Aap ko rok liya aur Aap ke nanhe bache Salamah ko chheen liya. Aap ek saal tak rozana Makkah se bahar aa kar roti raheen hatta ke Quraish ke dil paseej gaye aur Aap ne tan-e-tanha Makkah se Madinah ka khatarnak sehrai safar tay kar ke hijrat mukammal farmai.',
      'Jab Ghazwah-e-Uhud mein Hazrat Abu Salamah ke zakhmon ne shiddat ikhtiyar ki aur un ka wisal hua, to Rasool Allah ﷺ ne Sayyidatuna Umm Salamah ko nikah ka paigham bheja. Unhon ne aajizi se arz kiya: "Ya Rasool Allah! Mujh mein teen baatein hain: main sakht ghairat-mand hun, sahib-e-aulaad hun aur meri umr dhal chuki hai". Huzoor ﷺ ne shafqat se farmaya: "Allah tumhari ghairat door farma dega, tumhare bache mere bache hain aur umr meri bhi dhal chuki hai".',
      'Sulah-e-Hudaibiyah ke kade mauqe par jab muahida likha gaya aur Sahaba-e-Kiram sadme aur malaal ke ba\'is ihram kholne aur qurbani karne se thithak rahe thay, to Rasool Allah ﷺ maghmoom ho kar Umm Salamah ke khaime mein tashreef laye. Umm Salamah ne woh tareekhi mashwara diya jo sunehri haroof se likha gaya: "Ya Rasool Allah! Aap kisi se kuch na kahiye, bahar tashreef le jaiye aur khud apna oont zibah kar ke sar mundwa lijiye". Chunancha jab Sahaba ne Huzoor ﷺ ko dekha to sab ne foran pairwi ki aur ek bahut bada buhran tal gaya.',
      'Aap ne Rasool Allah ﷺ se 378 ahadith mubarakah riwayat farmayein. Azwaj-e-Mutahharat mein sab se aakhir mein wisal paya; saal-e-wisal ki riwayaat 59, 61 aur 62 Hijri bayan hui hain, is liye kisi ek saal ko qatai na samjha jaye.',
    ],
    heroicAttributesRomanUrdu: ['Gehri siyasi wa muashrati baseerat', 'Museebat mein Inna lillah ka kamil yaqeen', 'Fiqhi wa riwayati maharat', 'Yateem bachon ki misaali tarbiyat'],
    lessonsRomanUrdu: [
      'Kisi bhi nuqsan ya sadme par yeh masnoon dua parhna: "Allahumma ajirni fi museebati wa akhlif li khayran minha".',
      'Ghar-elu aur khandani masail mein jald-bazi ke bajaye gehri hikmat aur sabr se mashwara dena.',
    ],
    milestonesRomanUrdu: [
      { eventTitleRomanUrdu: 'Habshah aur Madinah Munawwarah ki dohri hijrat aur sabr', descriptionRomanUrdu: 'Bache se alaihdagi ke bawajood isteqamat dikhai aur sehra ka tan-e-tanha safar kiya.' },
      { eventTitleRomanUrdu: 'Abu Salamah ki shahadat aur nikah-e-Nabawi ka sharaf', descriptionRomanUrdu: 'Masnoon dua ke ni\'m-ul-badal ke tor par Rasool Allah ﷺ ke haram mein dakhil hueen.' },
      { eventTitleRomanUrdu: 'Sulah-e-Hudaibiyah ka tareekhi danish-mandana mashwara', descriptionRomanUrdu: 'Ihram kholne aur qurbani ka woh mashwara diya jis ne Lashkar-e-Islam ko muttahid kar diya.' },
      { eventTitleRomanUrdu: 'Taweel tareen hayat aur Saniha-e-Karbala par girya', descriptionRomanUrdu: 'Sab se aakhir mein wisal paya aur Imam Husain ki shahadat par zaar wa qataar royeen.' },
    ],
    endorsementsRomanUrdu: [
      { scholarNameRomanUrdu: 'Imam Ibn Kathir (Rahimahullah)', paraphraseQuoteRomanUrdu: 'Umm Salamah aqal, diyanat, pak-damani aur saa\'ib-ur-ra\'y hone mein tamam khawateen ke liye ek darakhshanda misaal theen.' },
    ],
  },

  'sah-05': {
    eraRomanUrdu: '73 Hijri mein Makkah mein wisal, takreeban 100 saal ki umr mein',
    classicalCitationRomanUrdu: 'Sahih al-Bukhari, Hadith 2979, 3116 / Sahih Muslim, Hadith 2505 (hawala tasdeeq talab — aam tor par 2545 bayan hota hai)',
    propheticPraiseSourceRomanUrdu: 'Sahih al-Bukhari, Kitab al-Jihad, Hadith 2979',
    titleRomanUrdu: 'Zatun Nitaqain (Do Kamar-Band Wali), Shuja\'atul Iman',
    kinshipRomanUrdu: 'Ummul Momineen Aisha ki badi hamsheerah, Hazrat Abu Bakr ki beti, Hawari-e-Rasool Hazrat Zubair bin Awwam ki zaujah, Abdullah bin Zubair ki walidah',
    biographyRomanUrdu: 'Hijrat-e-Nabawi ki azeem heroine jinhon ne Ghar-e-Thawr mein khana pohnchane ke liye apna kamar-band phad kar saaman bandha, jis par Huzoor ﷺ ne "Zatun Nitaqain" ka laqab ata farmaya. Abu Jahl ke zalimana thappad kha kar bhi raaz faash na kiya. Sau saal ki umr mein zalim Hajjaj bin Yusuf ke samne haqq ka kalma buland kiya.',
    lineageRomanUrdu: 'Asma bint Abi Bakr Siddiq Abdullah bin Uthman at-Taymiyyah al-Qurashiyyah. Aap Hazrat Aisha Siddiqah se 10 saal badi theen. Islam ki atharveen (18) Musalman hone ka sharaf haasil kiya. Aap ka nikah Rasool Allah ﷺ ke phuphi-zaad aur jaan-nisar Sahabi Hazrat Zubair bin Awwam (Razi Allahu Anhu) se hua.',
    propheticPraiseRomanUrdu: 'Rasool Allah ﷺ ne farmaya: "Allah Ta\'ala ne tumhare is kamar-band ke badle Jannat mein tumhein do noorani kamar-band ata farmaye hain". (Sahih al-Bukhari, Hadith 2979)',
    exhaustiveBiographyRomanUrdu: [
      'Sayyidatuna Asma (Razi Allahu Anha) isteqamat, shuja\'at aur khuddari ka woh darakhshanda meenar theen jinhon ne Hijrat ke kade lamhat mein tareekh likhi. Hijrat ki raat jab Huzoor ﷺ aur Hazrat Abu Bakr Ghar-e-Thawr mein tashreef farma thay, to Sayyidatuna Asma raat ke andhere mein khatarnak raston se khana aur paani pohnchateen. Rawangi ke waqt jab saaman bandhne ke liye koi rassi na mili to unhon ne apna kamar-band (nitaq) phad kar do tukde kiye aur mashkeeza wa khana bandh diya. Huzoor ﷺ ne unhein "Zatun Nitaqain" ka abdi laqab diya.',
      'Jab Abu Jahl talwar le kar ghar aaya aur poocha ke tera baap kahan hai, to is sher-dil khatoon ne khamoshi ikhtiyar ki, jis par Abu Jahl ne is zor ka thappad mara ke un ki baali door ja giri magar un ki zaban se raaz ka ek shosha na nikla.',
      'Madinah Munawwarah pohnch kar jab un ke han Hazrat Abdullah bin Zubair paida hue, to woh Hijrat ke baad Muhajireen ke han paida hone wale pehle bache thay, jis par tamam Musalmanon ne Allah Akbar ka na\'ra lagaya kyunke Yahoodiyon ne afwah uda rakhi thi ke Musalmanon par jaadu ho chuka hai.',
      '73 Hijri mein jab Hajjaj bin Yusuf ne Makkah par chadhai ki aur Ka\'bah par manjaneeqein barsayein, to sau saala zaeefa na-beena hone ke bawajood apne bete Abdullah bin Zubair ke samne chattan ban kar khadi hueen aur farmaya: "Aye mere bete! Agar tum haqq par ho to maut ki parwah na karo, talwar ka zakhm zillat ki zindagi se hazaar guna behtar hai". Jab bete ki lash sooli par latkai gayi to Hajjaj ko dekh kar farmaya: "Kya is shahsawar ke utarne ka waqt abhi nahi aaya?"',
    ],
    heroicAttributesRomanUrdu: ['Be-panah jur\'at aur raaz-dari', 'Mehnat, mashaqqat aur khuddari', 'Zalim ke samne kalma-e-haqq kehna', 'Aulaad mein ghairat-e-imani paida karna'],
    lessonsRomanUrdu: [
      'Khandan aur doston ke raazon ko apne seene mein hamesha mehfooz rakhna.',
      'Ghar-elu mehnat aur halal mashaqqat se kabhi aar mehsoos na karna.',
    ],
    milestonesRomanUrdu: [
      { eventTitleRomanUrdu: 'Ghar-e-Thawr ki muhim aur Zatun Nitaqain ka sharaf', descriptionRomanUrdu: 'Raton ko khana pohnchaya aur kamar-band se saaman bandh kar basharat paai.' },
      { eventTitleRomanUrdu: 'Abu Jahl ka samna aur raaz-dari ka kamal', descriptionRomanUrdu: 'Tamanche kha kar bhi Rasool Allah ﷺ ki Hijrat ka raaz faash na kiya.' },
      { eventTitleRomanUrdu: 'Madinah mein Hijrat ke pehle bache ki wiladat', descriptionRomanUrdu: 'Hazrat Abdullah bin Zubair ki paidaish se Madinah mein khushi ki lehar daud gayi.' },
      { eventTitleRomanUrdu: '100 saal ki umr mein zalim Hajjaj ke samne lalkar', descriptionRomanUrdu: 'Hajjaj ki barbariyat ke samne bete ko haqq par jaan dene ka hausla diya.' },
    ],
    endorsementsRomanUrdu: [
      { scholarNameRomanUrdu: 'Hafiz Ibn Kathir (Rahimahullah)', paraphraseQuoteRomanUrdu: 'Asma bint Abi Bakr deen, murawwat, aqal aur shuja\'at mein mardon par bhi sabqat le jane wali khatoon theen.' },
    ],
  },
  'sah-06': {
    eraRomanUrdu: 'Jang-e-Yamamah (11 Hijri, Khilafat-e-Siddiqui) ke baad Madinah mein wisal; saal-e-wisal ki riwayaat mein ikhtilaf hai',
    classicalCitationRomanUrdu: 'At-Tabaqat al-Kubra lil-Ibn Sa’d, jild 8, safha 415 / Subul al-Huda wa ar-Rashad',
    propheticPraiseSourceRomanUrdu: 'At-Tabaqat al-Kubra lil-Ibn Sa’d, jild 8, safha 415 / Dala’il an-Nubuwwah lil-Bayhaqi',
    titleRomanUrdu: 'Farisatul Islam, Mujahidah-e-Uhud, Hamiyatun Rasool',
    kinshipRomanUrdu: 'Ansar ki Bai\'at-e-Aqabah Saniyah ki awwaleen khatoon, Mujahidah-e-Islam',
    biographyRomanUrdu: 'Ghazwah-e-Uhud ki woh diler mujahidah jinhon ne is naazuk waqt mein talwar aur teer chala kar Rasool Allah ﷺ ke gird dhaal ban kar difa kiya jab bade badon ke paon ukhad rahe thay. Rasool Allah ﷺ ne dua farmai: "Aye Allah! Inhein Jannat mein mera rafeeq bana de". Khilafat-e-Siddiqui mein 11 Hijri ki Jang-e-Yamamah mein Musaylimah Kazzab ke khilaf ladte hue muta’addid zakhm khaye; baaz riwayaat mein baazu ke shadeed zakhmi hone ka zikr hai. Fatah tak dati raheen.',
    lineageRomanUrdu: 'Nusaybah bint Ka\'b bin Amr bin Auf bin Mabzul al-Ansariyyah an-Najariyyah. Aap Madinah Munawwarah ke Qabeela-e-Khazraj ki shaakh Banu Mazin se theen. Aap ne Bai\'at-e-Aqabah Saniyah mein Makkah aa kar raat ki tareeki mein Rasool Allah ﷺ ke dast-e-haqq-parast par bai\'at farmai.',
    propheticPraiseRomanUrdu: 'Rasool Allah ﷺ ne Uhud ke din irshad farmaya: "Main Uhud ke din daayein mudta ya baayein, main Nusaybah (Umm Umarah) ko hi apni hifazat mein talwar chalate pata tha". Aur un ke liye dua farmai: "Aye Allah! Nusaybah aur is ke ghar walon ko Jannat mein mera rafeeq bana de". (Ibn Sa\'d, At-Tabaqat al-Kubra, jild 8, safha 415)',
    exhaustiveBiographyRomanUrdu: [
      'Sayyidatuna Umm Umarah (Razi Allahu Anha) ne Ghazwah-e-Uhud mein mashkeeza utha kar zakhmiyon ko paani pilane ka kaam shuru kiya, lekin jab teer-andazon ki ghalti se Lashkar-e-Islam mein afra-tafri machi aur mushrikeen ne Rasool Allah ﷺ ko ghere mein le liya, to Umm Umarah ne mashkeeza phenk kar talwar soont li aur kaman utha li. Aap apne shauhar Zaid aur dono beton Habib aur Abdullah ke sath Huzoor ﷺ ke gird seesa-pilai deewar ban gayein.',
      'Jab Ibn Qami\'ah mal\'oon ne Rasool Allah ﷺ par waar karne ka irada kiya, to Umm Umarah ne aage badh kar is par talwar se kaari waar kiya, agarchay is ne dohri zirah pehn rakhi thi is liye bach gaya aur is ne Umm Umarah ke kandhe par aisa gehra zakhm lagaya jis se fawware ki tarah khoon ubal pada. Huzoor ﷺ ne un ke bete se farmaya: "Apni maa ki patti bandho! Tumhari maa ka maqam falan falan se buland hai".',
      'Us din Umm Umarah ke jism par nezon aur teeron ke 12 kaari zakhm aaye, lekin unhon ne zakhmon ki parwah kiye baghair qitaal jari rakha. Jab Huzoor ﷺ ne poocha ke kuch mango, to unhon ne sirf yeh arz kiya: "Ya Rasool Allah! Dua farmaiye ke Allah hamein Jannat mein Aap ki rafaqat naseeb farmaye". Huzoor ﷺ ne foran dua farmai, jis par unhon ne pukara: "Ab mujhe duniya ki kisi museebat ki parwah nahi!"',
      'Khilafat-e-Siddiqui mein 11 Hijri ki Jang-e-Yamamah mein jab Musaylimah Kazzab ne un ke bete Habib ko shaheed kar diya, to yeh bahadur maa Yamamah ke maidan mein pohnchi. Riwayaat ke mutabiq unhein muta\'addid zakhm aaye (baaz riwayaat mein 11 zakhm aur baazu ke shadeed zakhmi hone ka zikr hai), yahan tak ke Musaylimah Kazzab qatl hua.',
    ],
    heroicAttributesRomanUrdu: ['Be-panah harbi shuja\'at', 'Huzoor ﷺ se walehana ishq aur jaan-nisari', 'Musaylimah Kazzab ke khilaf faisla-kun jihad', 'Iman par sabit-qadmi'],
    lessonsRomanUrdu: [
      'Deen-e-haqq ke difa mein buzdili aur kamzori ko chhod kar shuja\'at aur bahaduri paida karna.',
      'Har dua mein Huzoor ﷺ ki rafaqat-e-Jannat ka sawal karna.',
    ],
    milestonesRomanUrdu: [
      { eventTitleRomanUrdu: 'Bai\'at-e-Aqabah Saniyah mein Madinah ka muahida', descriptionRomanUrdu: 'Raat ke waqt Makkah aa kar Huzoor ﷺ ke dast-e-haqq par bai\'at farmai.' },
      { eventTitleRomanUrdu: 'Ghazwah-e-Uhud mein talwar soont kar Rasool Allah ﷺ ka difa', descriptionRomanUrdu: '12 kaari zakhm kha kar Huzoor ﷺ ke gird seesa-pilai deewar ban gayein.' },
      { eventTitleRomanUrdu: 'Jannat mein rafaqat-e-Nabawi ki daimi basharat', descriptionRomanUrdu: 'Huzoor ﷺ ne un ke aur un ke khandan ke liye Jannat ki rafaqat ki dua farmai.' },
      { eventTitleRomanUrdu: 'Khilafat-e-Siddiqui mein Jang-e-Yamamah (11 Hijri) aur zakhmon ke bawajood isteqamat', descriptionRomanUrdu: 'Musaylimah ke khilaf qitaal mein muta\'addid zakhm khaye (baaz riwayaat mein baazu ke shadeed zakhm ka zikr hai) magar fatah tak dati raheen.' },
    ],
    endorsementsRomanUrdu: [
      { scholarNameRomanUrdu: 'Imam Ibn Sa\'d (Rahimahullah)', paraphraseQuoteRomanUrdu: 'Umm Umarah shuja\'at aur dileri mein kainat ki un chand hastiyon mein se hain jin ki nazeer tareekh pesh karne se qasir hai.' },
    ],
  },

  'sah-07': {
    eraRomanUrdu: 'Hijrat se takreeban 7 saal qabl Makkah mein shahadat',
    classicalCitationRomanUrdu: 'At-Tabaqat al-Kubra lil-Ibn Sa’d, jild 8, safha 264 / Al-Isabah lil-Ibn Hajar, jild 8',
    propheticPraiseSourceRomanUrdu: 'Al-Mustadrak ala as-Sahihayn, Hadith 5666 (darja: Hakim ke nazdeek sahih ala shart Muslim)',
    titleRomanUrdu: 'Awwal Shaheedah fil Islam, Shaheedatut Tauheed',
    kinshipRomanUrdu: 'Sabiqeen-e-Awwaleen, Hazrat Ammar bin Yasir ki walida-e-majidah, Aal-e-Yasir',
    biographyRomanUrdu: 'Islam ki awwaleen shaheed khatoon. Makkah ki tapti rait par jab Abu Jahl ne dehakte angaaron par lita kar kufr bakne ka mutalba kiya, to is zaeefa ne kalma-e-Tauheed ka na\'ra buland kiya. Abu Jahl ne ghusse mein aa kar neza maar kar shaheed kiya. Un ki shahadat ne sabit kiya ke iman ki taqat har duniyavi Firaun par ghalib hai.',
    lineageRomanUrdu: 'Sumayyah bint Khayyat. Aap Qabeela-e-Banu Makhzoom ke haleef Abu Huzaifah bin al-Mugheerah ki bandi theen, jinhon ne Yasir bin Amir se nikah kiya. Aap ka poora gharana (Aal-e-Yasir) Islam qubool karne wale ibtidai saat nufoos mein shamil tha.',
    propheticPraiseRomanUrdu: 'Rasool Allah ﷺ ka jab Makkah ke sehra se guzar hota aur Aal-e-Yasir ko tapti rait par jalte dekhte to farmate: "Sabr karo aye Aal-e-Yasir! Beshak tumhare liye Jannat ka qat\'i waada hai". (Al-Mustadrak lil-Hakim, Hadith 5666)',
    exhaustiveBiographyRomanUrdu: [
      'Sayyidatuna Sumayyah (Razi Allahu Anha) tareekh-e-insaniyat ki woh azeem khatoon hain jinhon ne apne khoon se Islam ki pehli shahadat ki bunyad rakhi. Jab Makkah mein Quraish ne ghareeb aur be-sahara Musalmanon par zulm ke pahaad tode, to Sayyidatuna Sumayyah, un ke shauhar Hazrat Yasir aur bete Hazrat Ammar ko lohe ki zirahein pehna kar dopehar ki chilchilati dhoop mein tapte hue angaaron aur rait par litaya jata.',
      'Abu Jahl un se kalma-e-kufr aur buton ki tareef ka mutalba karta raha, lekin is naheef aur boodhi Sahabiyyah ne kufr ka ek lafz bhi zaban se na nikala aur kalma-e-Tauheed par sabit-qadam raheen. ("Ahad, Ahad" ke alfaaz Hazrat Bilal (Razi Allahu Anhu) ke hain, Sayyidah Sumayyah ke nahi.)',
      'Jab Abu Jahl har harbe mein nakaam ho gaya aur is zaeefa ke azm ko na tod saka, to ghaiz wa ghazab mein andha ho kar is ne neza uthaya aur Sayyidatuna Sumayyah ke jism mein paiwast kar ke unhein shaheed kar diya. Woh Islam ki pehli shaheed baneen jin ke khoon ne Makkah mein kufr ke buton ko hamesha ke liye larza diya.',
      'Jab Ghazwah-e-Badr mein Abu Jahl qatl hua, to Rasool Allah ﷺ ne Hazrat Ammar se farmaya: "Allah ne tumhari walidah ke qaatil ko anjaam tak pohncha diya".',
    ],
    heroicAttributesRomanUrdu: ['Aqeeda-e-Tauheed par chattan jaisa sabaat', 'Maut ke khauf par iman ki bartari', 'Zalim ke samne be-khaufi', 'Islam ki pehli shaheedah'],
    lessonsRomanUrdu: [
      'Aqeede aur sachai par kabhi samjhota na karna, chahe halaat kitne hi na-saazgaar hon.',
      'Museebat aur zulm ke waqt Allah ki nusrat aur Jannat ke waade par yaqeen rakhna.',
    ],
    milestonesRomanUrdu: [
      { eventTitleRomanUrdu: 'Islam qubool karne wale ibtidai saat nufoos mein shamoliyat', descriptionRomanUrdu: 'Makkah mein alania kalma-e-Tauheed ka elan karne wali awwaleen khatoon.' },
      { eventTitleRomanUrdu: 'Makkah ke tapte sehra mein lohe ki zirahon mein tashaddud par sabr', descriptionRomanUrdu: 'Dehakti rait par kalma-e-Tauheed par sabit-qadam reh kar azm-e-imani sabit kiya.' },
      { eventTitleRomanUrdu: 'Islam ki sab se pehli shahadat ka la-zawal sharaf', descriptionRomanUrdu: 'Abu Jahl ke neze ke waar se jaam-e-shahadat nosh farmaya.' },
    ],
    endorsementsRomanUrdu: [
      { scholarNameRomanUrdu: 'Hafiz Ibn Hajar al-Asqalani (Rahimahullah)', paraphraseQuoteRomanUrdu: 'Sumayyah bint Khayyat Islam ki pehli shaheed hain, jinhon ne azab ki shiddat ke bawajood kufr ka ek lafz na kaha.' },
    ],
  },
  'sah-08': {
    eraRomanUrdu: 'Madinah mein wisal; saal-e-wisal qatai tor par maloom nahi, takreeban 30 Hijri bayan hota hai',
    classicalCitationRomanUrdu: 'Sahih al-Bukhari, Hadith 5049 / Sahih Muslim, Hadith 2456, 2457',
    propheticPraiseSourceRomanUrdu: 'Sahih Muslim, Kitab Faza’il as-Sahaba, Hadith 2456 / Sahih al-Bukhari, Hadith 3679 (hawala tasdeeq talab)',
    titleRomanUrdu: 'Ar-Rumaysa, Aaqilatun Nisa, Umm Anas',
    kinshipRomanUrdu: 'Khadim-e-Rasool Hazrat Anas bin Malik ki walida-e-majidah, Huzoor ﷺ ki raza\'i khala',
    biographyRomanUrdu: 'Woh azeem khatoon jin ke nikah ka mehr sona chandi nahi balke "Islam" tha. Abu Talha ke paigham-e-nikah par farmaya: Agar tum but-parasti chhod kar Musalman ho jao to yahi mera mehr hoga. Unhon ne apne das saala bete Hazrat Anas ko Huzoor ﷺ ki khidmat ke liye waqf kiya. Rasool Allah ﷺ ne khwab mein Jannat mein un ke qadmon ki aahat suni.',
    lineageRomanUrdu: 'Umm Sulaym bint Milhan bin Khalid bin Zaid bin Haram al-Ansariyyah an-Najariyyah. Aap Madinah Munawwarah ke Qabeela-e-Banu Najjar ki muazzaz khatoon theen. Aap ki hamsheerah Umm Haram bint Milhan bhi jaleel-ul-qadr Sahabiyyah aur samandari ghazwe ki shaheed theen.',
    propheticPraiseRomanUrdu: 'Rasool Allah ﷺ ne irshad farmaya: "Main Jannat mein dakhil hua to main ne aage kisi ke qadmon ki aahat suni. Main ne poocha: Yeh kaun hai? To farishton ne arz kiya: Yeh Umm Sulaym ar-Rumaysa bint Milhan hain, jo Anas bin Malik ki walidah hain". (Sahih Muslim, Hadith 2456)',
    exhaustiveBiographyRomanUrdu: [
      'Sayyidatuna Umm Sulaym (Razi Allahu Anha) Ansar ki sab se danish-mand aur azeem-ul-martabat khawateen mein shumar hoti theen. Jab un ke pehle shauhar Malik bin Nazar ne Islam ki mukhalfat ki aur Sham ja kar halak hua, to Madinah ke sab se ameer aur muazzaz sardar Abu Talha Ansari ne be-panah sone chandi aur baghaat ke ewaz nikah ka paigham bheja. Umm Sulaym ne woh tareekh-saaz jawab diya jo Qayamat tak ke liye meenara-e-noor hai: "Aye Abu Talha! Tum lakdi ke is but ko poojte ho jise zameen se ugne wale darakht se najjar ne tarasha hai, jo na nafa de sakta hai na nuqsan. Agar tum Islam qubool kar lo to main tum se nikah kar lungi aur mujhe mehr mein ek dirham bhi nahi chahiye, tumhara Islam hi mera mehr hoga!" Chunancha Abu Talha ne kalma parha aur tareekh-e-Islam ka sab se ba-izzat nikah amal mein aaya.',
      'Jab Rasool Allah ﷺ Madinah Munawwarah tashreef laye aur Ansar ne Huzoor ﷺ ki bargah mein tohfe pesh kiye, to Umm Sulaym apne das saala bete Hazrat Anas ka haath pakad kar hazir hueen aur arz kiya: "Ya Rasool Allah! Mere paas maal wa daulat to nahi hai, yeh mera jigar-gosha Anas hai, ise apni khidmat ke liye qubool farma lijiye". Hazrat Anas ne das saal Huzoor ﷺ ki khidmat ka sharaf paya.',
      'Ghazwah-e-Hunayn ke mauqe par jab kuffar ne teeron ki baarish ki, to Umm Sulaym ne apni kamar se khanjar bandh rakha tha. Huzoor ﷺ ne poocha: "Aye Umm Sulaym! Yeh khanjar kis liye hai?" To arz kiya: "Ya Rasool Allah! Agar koi mushrik Aap ke qareeb aaye ga to main is ka pait chaak kar dungi".',
      'Un ke ek nanhe bache ka inteqal hua to unhon ne shauhar ke aane par pehle un ki khidmat ki, khana khilaya aur phir kamal-e-hikmat se sabr ki talqeen farmai, jis par Huzoor ﷺ ne un ki is raat mein barkat ki dua farmai aur Allah ne unhein nau (9) aise bete ata farmaye jo sab ke sab Quran ke hafiz bane.',
    ],
    heroicAttributesRomanUrdu: ['Daulat par iman ko tarjeeh dena', 'Aulaad ki misaali Islami tarbiyat', 'Jannat mein qadmon ki chaap ki basharat', 'Rasool Allah ﷺ ki khidmat'],
    lessonsRomanUrdu: [
      'Rishton ke intekhab mein duniyavi maal wa daulat ke bajaye deen-dari aur akhlaq ko awwaliyat dena.',
      'Bachon ko ulama-e-haqq, masajid aur deen-dar sohbat se wabasta rakhna.',
    ],
    milestonesRomanUrdu: [
      { eventTitleRomanUrdu: 'Islam ko mehr bana kar Abu Talha se tareekhi nikah', descriptionRomanUrdu: 'Sone chandi ko thukra kar Abu Talha ke qubool-e-Islam ko apna mehr muqarrar kiya.' },
      { eventTitleRomanUrdu: 'Hazrat Anas bin Malik ko khidmat-e-Nabawi mein pesh karna', descriptionRomanUrdu: 'Apne lakht-e-jigar ko das saal ke liye Huzoor ﷺ ki khidmat mein waqf kiya.' },
      { eventTitleRomanUrdu: 'Ghazwah-e-Hunayn mein khanjar bandh kar Huzoor ﷺ ki nusrat', descriptionRomanUrdu: 'Maidan-e-jang mein Huzoor ﷺ ke difa ke liye kamar se khanjar bandhe rakha.' },
      { eventTitleRomanUrdu: 'Jannat mein qadmon ki chaap ki Nabawi basharat', descriptionRomanUrdu: 'Huzoor ﷺ ne khwab mein Jannat ke andar Umm Sulaym ke qadmon ki aahat suni.' },
    ],
    endorsementsRomanUrdu: [
      { scholarNameRomanUrdu: 'Imam Ibn Hajar Asqalani (Rahimahullah)', paraphraseQuoteRomanUrdu: 'Umm Sulaym jaisi danish-mand aur sabirah khatoon ki nazeer tareekh mein milna nayab hai.' },
    ],
  },

  'sah-09': {
    eraRomanUrdu: 'Madinah mein wisal; saal-e-wisal 41 ya 45 Hijri bayan hua hai (Jannat al-Baqi mein tadfeen)',
    classicalCitationRomanUrdu: 'Sahih al-Bukhari, Hadith 4987 (Jam-e-Quran) / Sunan Abi Dawud, Hadith 2283',
    propheticPraiseSourceRomanUrdu: 'Sunan Abi Dawud, Hadith 2283 / Al-Mustadrak lil-Hakim, Hadith 6753 (darja: Hakim ke nazdeek sahih ala shart Muslim)',
    titleRomanUrdu: 'Sawwamah Qawwamah (kasrat se roze rakhne aur shab-bedari karne wali), Harisatul Mushaf',
    kinshipRomanUrdu: 'Rasool Allah ﷺ ki zauja-e-mutahharah, Ameerul Momineen Umar bin al-Khattab ki lakht-e-jigar',
    biographyRomanUrdu: 'Hazrat Umar Farooq ki sahibzadi aur kasrat se roze rakhne aur raton ko ibadat karne wali jaleel-ul-qadr Ummul Momineen. Un ka sab se azeem tareekhi karnaama yeh hai ke Hazrat Abu Bakr Siddiq aur Hazrat Umar ke daur mein jama kiya gaya Quran Majeed ka awwaleen asal tehreeri nuskha (al-Mushaf al-Imam) unhi ki tahweel aur hifazat mein rakha gaya, jis se baad mein Khilafat-e-Uthmani mein tamam nuskhe naqal hue.',
    lineageRomanUrdu: 'Hafsah bint Umar bin al-Khattab bin Nufayl al-Adawiyyah al-Qurashiyyah. Aap ki walida-e-majidah Zainab bint Maz\'oon theen jo kibar Sahabi Uthman bin Maz\'oon ki hamsheerah theen. Aap ne Makkah mein Islam qubool kiya aur apne pehle shauhar Khunays bin Huzafah ke sath Madinah ki taraf hijrat farmai. Ghazwah-e-Badr mein shauhar ki shahadat ke baad Huzoor ﷺ ke hibala-e-aqd mein aayein.',
    propheticPraiseRomanUrdu: 'Rasool Allah ﷺ ne irshad farmaya: "Mere paas Hazrat Jibrail (Alaihis Salam) tashreef laye aur farmaya: Hafsah se rujoo farma lijiye, beshak woh kasrat se roze rakhne wali aur raton ko taweel qiyam karne wali hain, aur woh Jannat mein bhi Aap ki zaujah hain". (Sunan Abi Dawud, Hadith 2283; Al-Mustadrak, Hadith 6753 bhi)',
    exhaustiveBiographyRomanUrdu: [
      'Sayyidatuna Hafsah (Razi Allahu Anha) ka Islam ki tareekh mein woh munfarid maqam hai jo kisi aur ko haasil nahi hua. Jab Khalifa-e-Awwal Hazrat Abu Bakr Siddiq (Razi Allahu Anhu) ne Jang-e-Yamamah mein kibar huffaz ki shahadat ke baad Quran Majeed ko ek jild mein mudawwan farmaya, to woh asal nuskha Hazrat Abu Bakr ke paas raha, phir Hazrat Umar Farooq ke paas muntaqil hua. Hazrat Umar ne apne wisal ke waqt poori Ummat mein sab se zyada amanat-dar aur laiq hasti apni beti Sayyidatuna Hafsah ko samjha aur woh muqaddas nuskha un ke supurd farmaya.',
      'Jab Hazrat Uthman Ghani (Razi Allahu Anhu) ke daur mein qira\'aton ke ikhtilaf ke sadd-e-baab ke liye sarkari nuskhe tayyar karne ka faisla hua, to Hazrat Uthman ne Sayyidatuna Hafsah ki khidmat mein paigham bheja: "Hamein woh Mushaf inayat farmaiye taake hum is se mazeed nuskhe naqal kar ke wapas kar dein". Sayyidatuna Hafsah ne woh amanat pesh farmai jis se aaj duniya bhar mein maujood Quran ke tamam nuskhe naqal hue. Isi liye aimmah unhein "Harisatul Quran" (Quran ki muhafizah) kehte hain.',
      'Aap ne Rasool Allah ﷺ se 60 ahadith mubarakah riwayat farmayein. Saal-e-wisal 41 ya 45 Hijri bayan hua hai; Madinah Munawwarah mein wisal farmaya aur Jannat al-Baqi mein madfoon hueen.',
    ],
    heroicAttributesRomanUrdu: ['Quran Majeed ke awwaleen nuskhe ki amanat-dar', 'Kasrat-e-saum aur Tahajjud-guzari', 'Kitabat aur taleem ki maahir', 'Sachai wa raast-bazi'],
    lessonsRomanUrdu: [
      'Tilawat-e-Quran aur Kalam-e-Ilahi ki hifazat wa ta\'zeem ko apni tarjeeh banana.',
      'Kasrat se nafli roze rakhna aur raton ko Qiyam al-Layl (Tahajjud) ki aadat daalna.',
    ],
    milestonesRomanUrdu: [
      { eventTitleRomanUrdu: 'Ghazwah-e-Badr ke baad Rasool Allah ﷺ se nikah-e-mubarak', descriptionRomanUrdu: 'Shauhar ki shahadat ke baad Huzoor ﷺ ke Azwaj-e-Mutahharat mein shamil hueen.' },
      { eventTitleRomanUrdu: 'Hazrat Jibrail ki janib se Sawwamah Qawwamah ki gawahi', descriptionRomanUrdu: 'Jibrail (Alaihis Salam) ne aa kar un ke rozon, Tahajjud aur Jannat ki zaujiyat ki gawahi di.' },
      { eventTitleRomanUrdu: 'Quran Majeed ke awwaleen asal nuskhe (Mushaf-e-Hafsah) ki hifazat', descriptionRomanUrdu: 'Khilafat-e-Siddiqui wa Farooqi ka jama-shuda asal Qurani nuskha un ki tahweel mein raha.' },
      { eventTitleRomanUrdu: 'Ahd-e-Uthmani mein Mushaf ki farahmi aur aalami naqal', descriptionRomanUrdu: 'Hazrat Uthman ko nuskha diya jis se naqal ho kar poori duniya mein Quran phaila.' },
    ],
    endorsementsRomanUrdu: [
      { scholarNameRomanUrdu: 'Imam Ibn Kathir (Rahimahullah)', paraphraseQuoteRomanUrdu: 'Ummul Momineen Hafsah (Razi Allahu Anha) ne Ummat par Quran ki hifazat ki jo azeem zimmedari nibhai, woh tareekh ka roshan tareen baab hai.' },
    ],
  },
  'sah-10': {
    eraRomanUrdu: '20 Hijri mein Madinah mein wisal, Daur-e-Khilafat-e-Farooqi mein',
    classicalCitationRomanUrdu: 'Sunan Abi Dawud, Hadith 3887 / Al-Isabah lil-Ibn Hajar, jild 8, safha 201',
    propheticPraiseSourceRomanUrdu: 'Sunan Abi Dawud, Kitab at-Tibb, Hadith 3887 (darja mukhtalif-fih — makhaz note mein darja dene wale ka naam darj nahi)',
    titleRomanUrdu: 'Muallimatul Qira\'ah wal Kitabah, Nigran-e-Bazar-e-Madinah',
    kinshipRomanUrdu: 'Huzoor ﷺ ki qareebi mo\'tamad Sahabiyyah, Ummul Momineen Hafsah ki ustad',
    biographyRomanUrdu: 'Makkah Mukarramah ki un gini chuni hastiyon mein se theen jo likhna parhna aur tibb janti theen. Rasool Allah ﷺ ne un ki ilmi salahiyaton ko saraha aur Ummul Momineen Sayyidatuna Hafsah ko kitabat sikhane ka hukm diya. Khalifa-e-Dom Hazrat Umar Farooq (Razi Allahu Anhu) ne un ki diyanat, zahanat aur fahm ki bina par unhein Madinah Munawwarah ki market (bazar) ki nigrani aur maashi ihtisab ki zimmedari sonpi.',
    lineageRomanUrdu: 'Ash-Shifa bint Abdullah bin Abd Shams bin Khalaf al-Qurashiyyah al-Adawiyyah. Aap Hazrat Umar Farooq ke Qabeela-e-Banu Adi se theen. Aap ka asal naam Layla tha magar shifa-bakhsh dam aur adviyat ki maharat ki wajah se "Ash-Shifa" ke laqab se mashhoor hueen.',
    propheticPraiseRomanUrdu: 'Rasool Allah ﷺ ne Sayyidatuna ash-Shifa se irshad farmaya: "Kya tum Hafsah ko jild ki bimari ka yeh mufeed dam nahi sikhateen jaise tum ne use likhna parhna sikhaya hai?" (Sunan Abi Dawud, Hadith 3887 — darja mukhtalif-fih)',
    exhaustiveBiographyRomanUrdu: [
      'Sayyidatuna ash-Shifa bint Abdullah (Razi Allahu Anha) un awwaleen khawateen mein shamil theen jinhon ne Islam ki aamad se qabl hi Makkah ke na-khwanda muashre mein kitabat aur khush-khati ka hunr seekha. Jab woh Musalman hueen to Rasool Allah ﷺ ne un ke ilm ko na sirf barqarar rakha balke use farogh dene ka hukm farmaya aur unhein Ummul Momineen Hafsah ka ustad muqarrar farmaya.',
      'Huzoor ﷺ un ke ghar tashreef le jate aur qaylula farmate. Unhon ne Huzoor ﷺ ke liye ek chadar aur bistar khaas kar rakha tha jise baad mein un ki aulaad ne tabarruk ke tor par mehfooz rakha.',
      'Ameerul Momineen Hazrat Umar Farooq (Razi Allahu Anhu) un ki ra\'y aur tijarati bareekiyon ko be-had waq\'at dete thay. Riwayat ke mutabiq Hazrat Umar Bazar-e-Madinah mein maashi nazm wa nasq, naap tol ke tarazu ki durustgi aur dhoka-dahi ke khatme ke liye Sayyidatuna ash-Shifa ki ra\'y par amal farmate thay aur unhein market ke intizami umoor sonpte thay.',
    ],
    heroicAttributesRomanUrdu: ['Aala ilmi wa adabi qabiliyat', 'Intizami farasat aur market ka nazm wa nasq', 'Parde ke sath Ummat ki rehnumai', 'Dam wa ilaaj ki maharat'],
    lessonsRomanUrdu: [
      'Doosron ko likhna parhna, mufeed hunr aur deeni ilm sikhana sadaqa jariyah hai.',
      'Khawateen shar\'i parde aur waqar ke sath muashre ke liye mufeed khidmat anjaam de sakti hain.',
    ],
    milestonesRomanUrdu: [
      { eventTitleRomanUrdu: 'Makkah Mukarramah mein qabl az Islam kitabat wa khwandagi ki maharat', descriptionRomanUrdu: 'Na-khwanda daur mein khush-khati aur tibb ki nadir salahiyat haasil ki.' },
      { eventTitleRomanUrdu: 'Ummul Momineen Hazrat Hafsah ki ba-zabta ustad muqarrar hona', descriptionRomanUrdu: 'Huzoor ﷺ ke hukm se Hazrat Hafsah ko kitabat aur ilaaj ki taleem di.' },
      { eventTitleRomanUrdu: 'Daur-e-Farooqi mein Madinah ke bazar ka maashi ihtisab', descriptionRomanUrdu: 'Hazrat Umar ne tijarati umoor aur market ke nazm wa nasq mein un par aitmaad farmaya.' },
    ],
    endorsementsRomanUrdu: [
      { scholarNameRomanUrdu: 'Hafiz Ibn Abd al-Barr (Rahimahullah)', paraphraseQuoteRomanUrdu: 'Ash-Shifa bint Abdullah kibar uqala aur sahib-e-fazeelat khawateen mein se theen jin ki ra\'y par Hazrat Umar aitmaad farmate thay.' },
    ],
  },

  'sah-11': {
    eraRomanUrdu: 'Daur-e-Bani Isra’il, Wiladat-e-Isa (Alaihis Salam) se qabl, Bayt al-Maqdis — Qur’ani misal, Sahabiyyah nahi',
    classicalCitationRomanUrdu: 'Surah Aal-e-Imran 3:42 / Surah Maryam / Sahih al-Bukhari, Hadith 3431',
    propheticPraiseSourceRomanUrdu: 'Sahih al-Bukhari, Kitab Ahadith al-Anbiya, Hadith 3431 aur 3769 / Sahih Muslim, Hadith 2431',
    titleRomanUrdu: 'Batool, Azra, Siddiqah, Mustafaah ala Nisa-il Aalameen',
    kinshipRomanUrdu: 'Sayyiduna Isa (Alaihis Salam) ki walida-e-majidah, Quran mein jin ke naam par mukammal surah hai',
    biographyRomanUrdu: 'Kainat ki tamam auraton par barguzida aur pakbaz hasti jin ki walidah ne unhein wiladat se qabl hi Bait-ul-Maqdis ki khidmat ke liye waqf kar diya tha. Hazrat Zakariya (Alaihis Salam) ki kafalat mein mihrab-e-ibadat mein raheen. Allah Ta\'ala ne be-mausam ke Jannati phalon se un ki ziyafat farmai aur baghair baap ke Hazrat Isa (Alaihis Salam) ke mojzana hamal ki basharat di, jis par unhon ne be-misaal sabr aur taqwa ki misaal qayam ki.',
    lineageRomanUrdu: 'Maryam bint Imran bin Mathan bin Sulaiman bin Dawood (Alaihimus Salam). Aap ka taalluq Banu Israel ke muazzaz tareen ambiya ke gharane aur Aal-e-Imran se hai. Aap ki walidah ka naam Hannah tha jinhon ne nazr maani thi ke jo bacha paida hoga use Bait-ul-Maqdis ke liye aazad waqf karungi.',
    propheticPraiseRomanUrdu: 'Rasool Allah ﷺ ne farmaya: "Aasman wa zameen ki auraton mein sab se afzal Maryam bint Imran hain, aur sab se afzal Khadijah hain". Aur farmaya: "Mardon mein se bahut se kamil hue, lekin auraton mein se siwaye Maryam bint Imran aur Firaun ki biwi Asiyah ke koi kamil nahi hua". (Sahih al-Bukhari, Hadith 3431, 3769)',
    exhaustiveBiographyRomanUrdu: [
      'Sayyidatuna Maryam bint Imran (Alaihas Salam) woh wahid khatoon hain jin ka naam-e-nami Quran Majeed mein 34 baar sarahatan mazkoor hai aur Quran ki 19veen surah ka naam "Surah Maryam" rakha gaya. Quran ne khud gawahi di ke Allah Ta\'ala ne unhein tamam jahanon ki auraton par barguzida farmaya: "Wa iz qaalatil-malaa\'ikatu ya Maryamu innallaha astafaaki wa tahharaki wastafaaki ala nisaa\'il-aalameen".',
      'Jab Aap paida hueen to Hazrat Zakariya (Alaihis Salam) ne Aap ki kafalat ka sharaf haasil kiya. Bait-ul-Maqdis ke ek pakeeza hujre (mihrab) mein Aap hama-waqt masroof-e-ibadat rahtein. Jab bhi Hazrat Zakariya Aap ke paas aate to wahan taaza be-mausam phal paate; sardiyon mein garmiyon ke phal aur garmiyon mein sardiyon ke phal! Jab daryaft farmate ke Maryam yeh kahan se aaye? To arz karteen: "Huwa min indillah, innallaha yarzuqu man yashaa\'u bi-ghayri hisaab" (Yeh Allah ke paas se hai, beshak Allah jise chahe be-hisaab rizq deta hai).',
      'Phir Hazrat Jibrail (Alaihis Salam) ek khoobsurat insaan ki surat mein tashreef laye aur ek pakeeza bete (Hazrat Isa Alaihis Salam) ki khushkhabri di jo baghair baap ke Kalimatullah ke tor par paida hon ge. Jab hamal ke baad wiladat ka waqt qareeb aaya aur tanhai mein dard ki shiddat hui, to pukar utheen: "Ya laytani mittu qabla haaza wa kuntu nasyan mansiyya". Magar Allah Ta\'ala ne un ke qadmon ke neeche meethe paani ka chashma jaari farmaya aur khajoor ke tane ko hilane par tar wa taaza khajoorein nichhawar keen.',
      'Jab woh apne nau-zaida bache ko god mein utha kar apni qaum ke paas aayein aur shareeron ne tohmat lagana chahi, to Aap ne roza-e-sukoot ka ishara farmaya. Is par gahware mein nanhe Hazrat Isa (Alaihis Salam) ne kalaam farma kar apni walidah ki bara\'at ka elan kiya: "Inni abdullah, aataaniyal-kitaaba wa ja\'alani nabiyya". Allah ne Qayamat tak ke liye un ki iffat ko Quran ka la-zawal hissa bana diya.',
    ],
    heroicAttributesRomanUrdu: ['Aala tareen haya aur iffat', 'Shab wa roz ki kamil yaksooi wali ibadat', 'Ilzam-tarashi par chattan jaisa sabr', 'Quran mein buland wa barguzidah maqam'],
    lessonsRomanUrdu: [
      'Apni pak-damani aur iffat ki har qeemat par hifazat karna aur laghw majalis se door rehna.',
      'Rizq ke mamle mein sirf Allah Ta\'ala ki zaat par kamil tawakkul rakhna.',
      'Jab log be-wajah bad-gumani karein to khamoshi aur Allah ke adl par bharosa rakhna.',
    ],
    milestonesRomanUrdu: [
      { eventTitleRomanUrdu: 'Bait-ul-Maqdis ke liye wiladat se qabl nazr aur waqf', descriptionRomanUrdu: 'Hazrat Hannah ne apni beti ko ibadat aur khidmat-e-Bait-ul-Maqdis ke liye waqf kiya.' },
      { eventTitleRomanUrdu: 'Mihrab-e-ibadat mein be-mausam Jannati phalon ki karamat', descriptionRomanUrdu: 'Hazrat Zakariya (Alaihis Salam) ne sardiyon mein garmiyon ke Jannati phal dekhe.' },
      { eventTitleRomanUrdu: 'Rooh-ul-Qudus (Hazrat Jibrail) ke zariye Kalimatullah ki basharat', descriptionRomanUrdu: 'Jibrail (Alaihis Salam) ne baghair baap ke Sayyiduna Isa ki paidaish ki khushkhabri di.' },
      { eventTitleRomanUrdu: 'Gahware mein nau-molood Isa (Alaihis Salam) ki mojzana gawahi', descriptionRomanUrdu: 'Hazrat Isa ne gahware mein kalaam farma kar walidah ki iffat wa taharat sabit ki.' },
    ],
    endorsementsRomanUrdu: [
      { scholarNameRomanUrdu: 'Imam Ibn Kathir (Rahimahullah)', paraphraseQuoteRomanUrdu: 'Maryam bint Imran tamam jahanon ki auraton mein sab se afzal Siddiqah hain jin ke taqwa aur karamat par Quran shahid hai.' },
    ],
  },
  'sah-12': {
    eraRomanUrdu: 'Daur-e-Firaun-e-Misr (Bani Isra’il) — Qur’ani misal, Sahabiyyah nahi',
    classicalCitationRomanUrdu: 'Surah at-Tahrim 66:11 / Sahih al-Bukhari, Hadith 3411 / Al-Mu’jam al-Kabir',
    propheticPraiseSourceRomanUrdu: 'Surah at-Tahrim, ayat 11 / Al-Mustadrak ala as-Sahihayn lil-Hakim, Hadith 3836 (hawala tasdeeq talab; darja Hakim ke nazdeek sahih ala shart Muslim)',
    titleRomanUrdu: 'Shaheedah-e-Tauheed, Zaujah-e-Firaun, Afzal Nisa-e-Ahlil Jannat mein se ek',
    kinshipRomanUrdu: 'Sayyiduna Musa (Alaihis Salam) ki murabbi walidah, Jannat mein Huzoor ﷺ ki rafeeqah',
    biographyRomanUrdu: 'Misr ke sab se mutakabbir aur khudai ka dawa karne wale badshah Firaun ki malika jinhon ne mehlon ki shahana asaaishon ko thukra kar Allah ki Wahdaniyat ko qubool kiya. Darya-e-Neel se Hazrat Musa (Alaihis Salam) ke sandooq ko nikaal kar apne seene se lagaya aur Firaun ke samne un ki jaan bachai. Jab Firaun ko un ke iman ka pata chala to un par haulnaak tashaddud kiya gaya magar un ke paa-e-sabaat mein larzish na aayi.',
    lineageRomanUrdu: 'Asiyah bint Muzahim bin Ubaid bin ar-Rayyan. Aap ka taalluq Misr ke shahi khandan se tha. Firaun-e-Misr ne apne iqtidar aur husn ki bina par un se shadi ki thi. Woh mehlon ki malika theen magar un ka dil Jahiliyyat aur takabbur se bilkul pak tha.',
    propheticPraiseRomanUrdu: 'Quran ne farmaya: "Aur Allah ne iman walon ke liye Firaun ki biwi (Asiyah) ki misaal bayan farmai jab unhon ne arz ki: Aye mere Rab! Mere liye Apne paas Jannat mein ek ghar bana de aur mujhe Firaun aur is ke amal se nijaat de". Aur Rasool Allah ﷺ ne farmaya: "Ahl-e-Jannat ki auraton mein sab se afzal Khadijah, Fatimah, Maryam, aur Asiyah hain". (Surah at-Tahrim 66:11 / Al-Mustadrak lil-Hakim, Hadith 3836 — hawala tasdeeq talab)',
    exhaustiveBiographyRomanUrdu: [
      'Sayyidatuna Asiyah bint Muzahim (Alaihas Salam) tareekh-e-insani ki woh azeem khatoon hain jinhein Allah Tabarak wa Ta\'ala ne Qayamat tak ke tamam mardon aur auraton ke liye iman ka kamil namoona bana kar pesh farmaya hai. Woh aise waqt mein iman layein jab zameen par Firaun ki mutlaq-ul-inani thi aur woh kehta tha: "Ana rabbukumul-a\'la" (Main tumhara sab se bada Rab hun).',
      'Jab Allah ne nau-zaida Musa (Alaihis Salam) ke taboot ko Darya-e-Neel ki lehron par bahaya aur woh Firaun ke mehal ke ghaat par laga, to Sayyidatuna Asiyah ne use uthwaya. Jab sandooq khula aur nanhe bache ka noorani chehra dekha to un ke dil mein madri mohabbat ka samandar umad aaya. Firaun Banu Israel ke bachon ko zibah karwata tha aur is bache ko bhi qatl karna chaha, magar Asiyah ne seena taan kar farmaya: "Qurratu aynin li wa lak, la taqtuloohu asa an yanfa\'ana aw nattakhizahu walada" (Yeh meri aur teri aankhon ki thandak hai, ise qatl na karo, ho sakta hai yeh hamein nafa pohnchaye ya hum ise beta bana lein). Is tarah Hazrat Musa ki jaan Asiyah ke zariye bachi.',
      'Jab Musa (Alaihis Salam) ne Nubuwwat ke baad Darbar-e-Firaun mein jadugaron ko shikast di aur jadugar sajde mein gir gaye, to Sayyidatuna Asiyah ka posheeda iman khul kar samne aa gaya. Jab Firaun ko maloom hua ke is ki apni malika Rabb-e-Musa par iman la chuki hai, to woh ghazabnaak ho gaya aur is ne dhamki di ke agar Musa ke Khuda ka inkaar na kiya to badtareen maut di jaye gi. Magar malika ne mehlon, zewarat aur taaj ko thukra diya aur farmaya: "Mera Rab sirf Woh hai jo zameen wa aasman ka Khaliq hai".',
      'Firaun ke hukm par tapti dhoop mein chaaron haath paon mein meekhein gaad kar un par bhaari patthar rakh diya gaya aur sakht aziyat di gayi. Us waqt unhon ne woh tareekh-saaz dua mangi jo Quran ka hissa hai: "Rabbi ibni li indaka baytan fil-Jannah". Riwayat ke mutabiq Allah Ta\'ala ne parde hata diye aur unhon ne shahadat se pehle hi Jannat mein apna safed motiyon ka mehal dekh liya aur muskura deen. Phir Firaun ka patthar girne se pehle hi Allah ne un ki rooh ko qabz farma kar Apne jawar-e-rehmat mein le liya.',
    ],
    heroicAttributesRomanUrdu: ['Shahi asaaishon par iman ko tarjeeh dena', 'Firaun ke jabr ke samne foladi azm', 'Sayyiduna Musa ki murabbiyana hifazat', 'Ghair-mutazalzal iman'],
    lessonsRomanUrdu: [
      'Duniya ki daulat, ohde aur asaaishen iman ke muqable mein koi waq\'at nahi rakhteen.',
      'Zalim tareen mahol mein bhi apne dil mein iman ka chiragh roshan rakha ja sakta hai.',
      'Museebat ke waqt duniya ki imaraton ke bajaye Jannat mein Allah ke qurb ka mehal mangna.',
    ],
    milestonesRomanUrdu: [
      { eventTitleRomanUrdu: 'Darya-e-Neel se Sayyiduna Musa ki hifazat aur parwarish', descriptionRomanUrdu: 'Firaun ke jalladon ke samne dhaal ban kar Hazrat Musa ko god liya.' },
      { eventTitleRomanUrdu: 'Darbar-e-Firaun mein ala-alaan Tauheed ka iqrar', descriptionRomanUrdu: 'Jadugaron ke iman lane ke baad apne iman ka elan farmaya.' },
      { eventTitleRomanUrdu: 'Meekhon par haulnaak tashaddud aur shahadat ke waqt Jannat ka deedar', descriptionRomanUrdu: 'Tapti rait par meekhon mein jakde jane par Jannat mein apne mehal ka mushahida kiya.' },
    ],
    endorsementsRomanUrdu: [
      { scholarNameRomanUrdu: 'Allama Fakhruddin Razi (Rahimahullah)', paraphraseQuoteRomanUrdu: 'Asiyah ne pehle "indaka" (Tere paas) kaha phir "baytan" (ghar) manga, jis se sabit hota hai ke woh makaan se pehle Allah ke qurb ki talabgaar theen.' },
    ],
  },

  'sah-13': {
    eraRomanUrdu: '8 Hijri mein Madinah mein wisal (Jannat al-Baqi)',
    classicalCitationRomanUrdu: 'Sahih al-Bukhari, Hadith 3138 / Sunan Abi Dawud, Hadith 2692',
    propheticPraiseSourceRomanUrdu: 'Sunan Abi Dawud, Kitab al-Jihad, Hadith 2692 / Al-Isabah lil-Ibn Hajar (is riwayat ka darja mukhtalif-fih hai)',
    titleRomanUrdu: 'Kubra Banat-e-Rasool, Sabirah, Muhajirah',
    kinshipRomanUrdu: 'Rasool Allah ﷺ aur Sayyidah Khadijah ki sab se badi sahibzadi',
    biographyRomanUrdu: 'Rasool Allah ﷺ ki sab se badi lakht-e-jigar jin ke akhlaq mein Khadijah al-Kubra ka partau tha. Ibtida-e-Islam hi mein Makkah mein walidah ke sath iman layein. Hijrat ke dauran Quraish ke zalim Habbar bin al-Aswad ne neza mara jis se oont se gireen aur shadeed zakhmi hueen. Huzoor ﷺ ne un ki qurbani par farmaya: "Yeh meri sab se behtareen beti hai jo meri mohabbat mein takleefon se guzari gayi".',
    lineageRomanUrdu: 'Zainab bint Rasool Allah Muhammad bin Abdullah bin Abd al-Muttalib al-Qurashiyyah al-Hashimiyyah. Walida-e-majidah Sayyidatuna Khadijah al-Kubra hain. Huzoor ﷺ ki umr mubarak ke teeswein saal Makkah mein wiladat hui. Un ka nikah Hazrat Khadijah ki behen Halah ke bete Hazrat Abul Aas bin ar-Rabi se hua tha.',
    propheticPraiseRomanUrdu: 'Rasool Allah ﷺ ne Sayyidatuna Zainab ki fazeelat mein irshad farmaya: "Yeh meri betiyon mein sab se afzal hai jo meri wajah se itni badi aazmaish mein daali gayi". (Sunan Abi Dawud, Hadith 2692 / Al-Mustadrak, Hadith 6869 — darja mukhtalif-fih)',
    exhaustiveBiographyRomanUrdu: [
      'Sayyidatuna Zainab (Razi Allahu Anha) Aaqa-e-Do Jahan ﷺ ki sab se badi shahzadi theen. Jab Nubuwwat ka elan hua to unhon ne apni walidah Sayyidah Khadijah ke foran baad Islam qubool kiya. Un ke shauhar Abul Aas bin ar-Rabi us waqt tak mushrik thay magar akhlaq ke achhe thay. Quraish ne Abul Aas par dabao daala ke tum Muhammad (ﷺ) ki beti ko talaq de do hum jis sardar ki beti kaho tumhare nikah mein de dete hain, magar Abul Aas ne saaf inkaar kar diya ke main apni rafeeqah ko kabhi nahi chhodunga.',
      'Ghazwah-e-Badr mein jab Abul Aas qaidi ban kar Madinah aaye, to Makkah se fidya bheja gaya. Sayyidatuna Zainab ne fidye mein woh mutabarrak haar bheja jo un ki walidah Hazrat Khadijah ne rukhsati ke waqt unhein pehnaya tha. Jab Rasool Allah ﷺ ki nazar is haar par padi to Khadijah ki wafayein yaad aa gayein aur aankhon se aansu chhalak pade. Aap ﷺ ne Sahaba se farmaya: "Agar tum munasib samjho to Zainab ka qaidi riha kar do aur is ka haar lauta do". Sahaba ne sar jhuka kar haar aur qaidi dono wapas kar diye.',
      'Rasool Allah ﷺ ne Abul Aas se waada liya ke woh Zainab ko Madinah bhej dein ge. Jab Zainab hijrat kar ke Madinah aa rahi theen, to Makkah ke shareeron ne ta\'aqub kiya aur Habbar bin al-Aswad ne neza maar kar unhein oont ke kajave se chattan par gira diya jis se un ka hamal zaya ho gaya aur shadeed andarooni chotein aayein. Bil-aakhir woh Madinah Munawwarah pohncheen aur Huzoor ﷺ ne fart-e-mohabbat se un ka isteqbal farmaya.',
      'Baad mein jab Abul Aas Islam le aaye to Huzoor ﷺ ne sabiqa nikah par hi dono ko ikattha farma diya. Hijrat ke dauran lage hue gehre zakhmon ki wajah se Sayyidatuna Zainab 8 Hijri mein Madinah Munawwarah mein wisal pa gayein. Huzoor ﷺ ne khud un ke janaze ki imamat farmai aur apni chadar-e-mubarak un ke kafan ke liye ata farmai.',
    ],
    heroicAttributesRomanUrdu: ['Hijrat mein jaan-lewa zakhmon par sabr', 'Walid-e-muhtaram ﷺ par walehana fida-kari', 'Haya aur wafa-e-shauhar ka aala namoona', 'Misaali wafadari wa ibadat'],
    lessonsRomanUrdu: [
      'Deen-e-haqq ki khatir jismani wa maali takaleef ko sabr aur raza ke sath bardasht karna.',
      'Khandan aur rishton ke ikhtilafat mein adl aur pakeeza akhlaq ko na chhodna.',
    ],
    milestonesRomanUrdu: [
      { eventTitleRomanUrdu: 'Ibtida-e-Ba\'sat mein Islam ki sab se pehli beti', descriptionRomanUrdu: 'Sayyidah Khadijah ke baad bachpan hi mein deen-e-haqq ki gawahi di.' },
      { eventTitleRomanUrdu: 'Ghazwah-e-Badr mein Sayyidah Khadijah ke haar ka tareekh-saaz waqia', descriptionRomanUrdu: 'Fidye mein haar bheja jis par Huzoor ﷺ ro pade aur haar wapas karwa diya.' },
      { eventTitleRomanUrdu: 'Hijrat-e-Madinah mein kaari zakhm aur sabr-e-Ayyub', descriptionRomanUrdu: 'Habbar bin al-Aswad ke hamle mein hamal zaya hua magar Madinah pohnch kar sabr farmaya.' },
    ],
    endorsementsRomanUrdu: [
      { scholarNameRomanUrdu: 'Allama Ibn Abd al-Barr (Rahimahullah)', paraphraseQuoteRomanUrdu: 'Zainab Huzoor ﷺ ki sab se badi beti theen aur un ki wafadari aur sadmat par sabr Ummat ke liye mash\'al-e-raah hai.' },
    ],
  },
  'sah-14': {
    eraRomanUrdu: '2 Hijri mein Madinah mein wisal, Fatah-e-Badr ke din',
    classicalCitationRomanUrdu: 'Sahih al-Bukhari, Hadith 3130, 3698 / At-Tabaqat al-Kubra lil-Ibn Sa’d',
    propheticPraiseSourceRomanUrdu: 'Al-Mustadrak ala as-Sahihayn, Hadith 6878 (darja mukhtalif-fih) / Sahih al-Bukhari, Hadith 3130',
    titleRomanUrdu: 'Zatul Hijratain, Zaujah-e-Zun-Noorain, Shahzadi-e-Rasool',
    kinshipRomanUrdu: 'Rasool Allah ﷺ ki doosri sahibzadi, Sayyiduna Uthman Ghani ki zauja-e-mutahharah',
    biographyRomanUrdu: 'Rasool Allah ﷺ ki woh pakeeza beti jinhon ne Islam ki khatir do martaba hijrat farmai: pehle Habshah ki taraf aur phir Madinah Munawwarah ki taraf. Sayyiduna Uthman bin Affan (Razi Allahu Anhu) ke sath un ka nikah aasmanon par muqaddar tha. Ghazwah-e-Badr ke mauqe par shadeed beemar theen, Huzoor ﷺ ne Hazrat Uthman ko un ki teemar-dari ke liye roka aur unhein Badr ke mujahideen ke barabar ajar aur ghaneemat ka hissa ata farmaya.',
    lineageRomanUrdu: 'Ruqayyah bint Rasool Allah Muhammad ﷺ bin Abdullah. Walidah Sayyidatuna Khadijah al-Kubra hain. Ba\'sat-e-Nabawi se saat saal qabl Makkah mein paida hueen. Un ka nikah Sayyiduna Uthman bin Affan (Razi Allahu Anhu) se hua jo tareekh ke sab se ba-haya insaan thay.',
    propheticPraiseRomanUrdu: 'Rasool Allah ﷺ ne Sayyiduna Uthman aur Sayyidah Ruqayyah ke haqq mein irshad farmaya: "Beshak Ibrahim aur Loot (Alaihimus Salam) ke baad Uthman aur Ruqayyah woh pehle insaan hain jinhon ne apne ahl-e-khana samet Allah ki raah mein hijrat ki". (Al-Mustadrak lil-Hakim, Hadith 6878 — darja mukhtalif-fih)',
    exhaustiveBiographyRomanUrdu: [
      'Sayyidatuna Ruqayyah (Razi Allahu Anha) ko tareekh-e-Islam mein "Zatul Hijratain" (do hijraton wali azeem khatoon) ke laqab se jana jata hai. Jab Makkah mein Quraish ka zulm wa sitam intiha ko pohnch gaya aur Musalmanon par zameen tang kar di gayi, to Rasool Allah ﷺ ne Habshah ki taraf hijrat ka hukm diya. Sayyidatuna Ruqayyah apne shauhar Sayyiduna Uthman bin Affan ke sath samandar ka pur-khatar safar tay kar ke Habshah pohncheen aur wahan kai saal ghurbat wa jala-watani mein sabr se guzare.',
      'Jab Rasool Allah ﷺ ne Madinah ki taraf hijrat farmai, to Sayyidah Ruqayyah aur Sayyiduna Uthman Habshah se wapas Makkah aaye aur phir wahan se Madinah ki doosri mubarak hijrat farmai. Madinah Munawwarah mein un ke bete Hazrat Abdullah bin Uthman ki wiladat hui jin ki wafat par unhein gehra sadma pohncha.',
      '2 Hijri mein jab Musalman Ghazwah-e-Badr ke liye nikal rahe thay, to Sayyidatuna Ruqayyah ko shadeed chechak aur tez bukhar ne aa liya. Sayyiduna Uthman Ghani Rasool Allah ﷺ ke sath Badr ke ma\'rake mein jana chahte thay, magar Huzoor ﷺ ne hukm diya: "Tum Ruqayyah ke paas thehro, tumhein Badr mein hazir hone wale mujahid jitna ajar aur maal-e-ghaneemat ka poora hissa mile ga".',
      'Jis din Hazrat Zaid bin Harithah (Razi Allahu Anhu) Badr ki azeem-ush-shan fatah ki khushkhabri le kar Madinah Munawwarah mein dakhil hue, usi din Sayyidatuna Ruqayyah ka wisal hua aur unhein Jannat al-Baqi mein dafan kiya ja raha tha. Sayyiduna Uthman un ki judai par ro pade to Rasool Allah ﷺ ne farmaya ke Ruqayyah apne salaf-e-saliheen se ja mili hain.',
    ],
    heroicAttributesRomanUrdu: ['Habshah aur Madinah ki dohri hijrat ka sharaf', 'Maike aur susral ki misaali pakeezagi', 'Marz-e-wafat par sabr', 'Sukoon wa waqar'],
    lessonsRomanUrdu: [
      'Deen ke tahaffuz ke liye apne watan aur asaaishon ko khush-dili se chhod dena.',
      'Beemar ahl-e-khana aur shareek-e-hayat ki teemar-dari ko jihad ke barabar ibadat samajhna.',
    ],
    milestonesRomanUrdu: [
      { eventTitleRomanUrdu: 'Habshah ki taraf pehli pur-khatar samandari hijrat', descriptionRomanUrdu: 'Sayyiduna Uthman ke sath Islam ki pehli bain-ul-aqwami hijrat farmai.' },
      { eventTitleRomanUrdu: 'Madinah Munawwarah ki taraf doosri hijrat (Zatul Hijratain)', descriptionRomanUrdu: 'Habshah se wapsi ke baad Darbar-e-Risalat Madinah mein sukoonat ikhtiyar ki.' },
      { eventTitleRomanUrdu: 'Fatah-e-Badr ke din wisal aur Uthman Ghani ka Badri ajar pana', descriptionRomanUrdu: 'Huzoor ﷺ ke hukm se Sayyiduna Uthman ne teemar-dari ki aur Badri mujahid ka darja paya.' },
    ],
    endorsementsRomanUrdu: [
      { scholarNameRomanUrdu: 'Hafiz Ibn Hajar al-Asqalani (Rahimahullah)', paraphraseQuoteRomanUrdu: 'Ruqayyah bint Rasool Allah Hijratain ki fazeelat rakhne wali theen aur un ke haqq mein Huzoor ﷺ ki duayein mustajab theen.' },
    ],
  },

  'sah-15': {
    eraRomanUrdu: '9 Hijri mein Madinah mein wisal (Jannat al-Baqi)',
    classicalCitationRomanUrdu: 'Al-Mu’jam al-Kabir lit-Tabarani, jild 22 / Majma’ az-Zawa’id lil-Haythami, jild 9, safha 83 (darja mukhtalif-fih)',
    propheticPraiseSourceRomanUrdu: 'Al-Mu’jam al-Kabir lit-Tabarani, jild 22 / Majma’ az-Zawa’id lil-Haythami, jild 9, safha 83 (darja mukhtalif-fih)',
    titleRomanUrdu: 'Kareema-e-Mustafa, Rafeeqa-e-Zun-Noorain, Sabirah',
    kinshipRomanUrdu: 'Rasool Allah ﷺ ki teesri sahibzadi, Hazrat Uthman ki doosri zauja-e-mutahharah',
    biographyRomanUrdu: 'Rasool Allah ﷺ ki woh azeem-ush-shan beti jin ke aqd mein aane ke baad Hazrat Uthman ko "Zun-Noorain" (do nooron wala) ka tareekhi aur munfarid laqab mila. Jab Sayyidah Ruqayyah ke wisal ke baad Rasool Allah ﷺ ne apni teesri beti Umm Kulthum ka nikah Hazrat Uthman se farmaya, to ek riwayat mein irshad bayan hua hai: "Agar meri chaalees betiyan bhi hoti to main ek ke baad ek kar ke sab Uthman ke nikah mein de deta" (is riwayat ka darja mukhtalif-fih hai). Shi\'b-e-Abi Talib ki teen saala bhook aur boycott mein Huzoor ﷺ ki khidmat mein pesh pesh raheen.',
    lineageRomanUrdu: 'Umm Kulthum bint Rasool Allah Muhammad ﷺ bin Abdullah bin Abd al-Muttalib. Walida-e-majidah Sayyidatuna Khadijah al-Kubra hain. Apni chhoti behen Sayyidah Fatimah az-Zahra (Razi Allahu Anha) se umr mein badi theen. Ba\'sat se 6 saal qabl Makkah mein wiladat hui.',
    propheticPraiseRomanUrdu: 'Rasool Allah ﷺ ne Sayyidatuna Umm Kulthum ke wisal par Hazrat Uthman Ghani se farmaya: "Aye Uthman! Agar mere paas teesri beti bhi hoti to main is ka nikah bhi tum se kar deta!" (Al-Mu\'jam al-Kabir lit-Tabarani, jild 22 / Majma\' az-Zawa\'id, jild 9, safha 83 — darja mukhtalif-fih)',
    exhaustiveBiographyRomanUrdu: [
      'Sayyidatuna Umm Kulthum (Razi Allahu Anha) Aaqa-e-Do Jahan ﷺ ke gharane ka woh roshan chiragh hain jinhon ne Islam ki khatir bachpan hi se ghair mamooli mashaqqatein dekheen. Jab mushrikeen-e-Makkah ne Rasool Allah ﷺ aur Banu Hashim ko Shi\'b-e-Abi Talib ki ghati mein qaid kiya, to Umm Kulthum ne apni walidah Hazrat Khadijah aur behnon ke sath teen saal tak patte chaba kar aur bhook pyaas ki sakhtiyan jheel kar apne walid ka sath diya.',
      'Jab Makkah se Madinah ki taraf hijrat hui, to Huzoor ﷺ ne Hazrat Zaid bin Harithah ko Makkah bhej kar Sayyidatuna Umm Kulthum, Sayyidah Fatimah aur Ummul Momineen Sawdah (Razi Allahu Anhunna) ko ba-hifazat Madinah Munawwarah bulwaya. Madinah mein Aap ne walid-e-girami ki khidmat mein zindagi ke pur-sukoon ayyam guzare.',
      '3 Hijri mein jab Sayyidah Ruqayyah ke inteqal ke baad Hazrat Uthman Ghani gham-zada thay, to Rasool Allah ﷺ ne Umm Kulthum ka nikah Uthman Ghani se farmaya. Tareekh-e-insani mein Hazrat Uthman ke siwa kisi insaan ko yeh sharaf haasil nahi hua ke is ke nikah mein kisi Nabi ki do betiyan yakay baad deegray aayi hon! Isi liye unhein "Zun-Noorain" kaha jata hai.',
      'Sayyidatuna Umm Kulthum Hazrat Uthman ke ghar mein chhe saal tak pur-sukoon rafaqat mein raheen, ta-aan-ke 9 Hijri ke Sha\'ban mein un ka wisal hua. Rasool Allah ﷺ ne khud un ki namaz-e-janaza parhai, aur jab qabr mein utara ja raha tha to Huzoor ﷺ ki aankhon se aansu rawaan thay. Aap ne Sahaba ko talqeen farmai ke Uthman ke sath husn-e-sulook karein kyunke is ne mere do jigar ke tukdon ko panah di thi.',
    ],
    heroicAttributesRomanUrdu: ['Shi\'b-e-Abi Talib ke boycott mein baap ki khidmat', 'Sayyiduna Uthman ke ghar ko noor banane wali rafeeqah', 'Be-panah zuhd wa haya', 'Raah-e-Khuda mein sabr'],
    lessonsRomanUrdu: [
      'Aazmaish ke waqt apne walidain aur buzurgon ki dil wa jaan se khidmat karna.',
      'Nek aur ba-haya shareek-e-hayat ke sath zindagi guzar kar ghar ko zikr aur ibadat ka gahwara banana.',
    ],
    milestonesRomanUrdu: [
      { eventTitleRomanUrdu: 'Shi\'b-e-Abi Talib ke teen saala muhasire mein isteqamat', descriptionRomanUrdu: 'Bachpan mein boycott aur faqa-kashi ke ayyam walid ke sath kaate.' },
      { eventTitleRomanUrdu: 'Sayyiduna Uthman se nikah aur "Zun-Noorain" ka laqab', descriptionRomanUrdu: 'Sayyidah Ruqayyah ke baad nikah mein aayein aur Hazrat Uthman do nooron wale bane.' },
      { eventTitleRomanUrdu: '9 Hijri mein wisal aur Rauza-e-Aqdas ke paas tadfeen', descriptionRomanUrdu: 'Huzoor ﷺ ne khud namaz-e-janaza parhai aur aansuon se rukhsat farmaya.' },
    ],
    endorsementsRomanUrdu: [
      { scholarNameRomanUrdu: 'Imam Jalaluddin as-Suyuti (Rahimahullah)', paraphraseQuoteRomanUrdu: 'Hazrat Uthman ke ilawa tareekh mein kisi bashar ko yeh sharaf nahi mila ke is ke paas kisi Nabi ke do noor jama hue hon.' },
    ],
  },
};
