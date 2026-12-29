/**
 * AMAL OS — Roman Urdu summaries for the 21 women's books.
 *
 * Faithful Roman Urdu renderings of the existing Urdu book
 * descriptions, chapter titles, chapter summaries (khulasa) and key
 * takeaways in women-sanctuary-data.ts. These are summaries only —
 * not the books' own text — and are labelled as khulasa in the UI.
 * No book text, references or gradings have been added.
 */

export interface WomenChapterRomanUrdu {
  titleRomanUrdu: string;
  summaryRomanUrdu: string;
  keyTakeawaysRomanUrdu: string[];
}

export interface WomenBookRomanUrdu {
  titleRomanUrdu: string;
  descriptionRomanUrdu: string;
  chapters: Record<string, WomenChapterRomanUrdu>;
}

export const WOMEN_ROMAN_URDU: Record<string, WomenBookRomanUrdu> = {
  'CANON-NIS-01': {
    titleRomanUrdu: 'Jannati Zewar',
    descriptionRomanUrdu: 'Ahl-e-Sunnat wal Jama\'at mein khawateen ke liye sab se jame, mustanad aur maqbool tareen encyclopedia. Is mein sahih Islami aqaid, namaz, taharat, haiz wa nifas ke masail aur misaali Islami ghar-elu zindagi ko aasan aur dil-nasheen zaban mein bayan kiya gaya hai.',
    chapters: {
      'jz-01': { titleRomanUrdu: 'Haiz wa Nifas ke Bunyadi Fiqhi Ahkam', summaryRomanUrdu: 'Haiz ki kam az kam muddat teen din aur teen raatein aur zyada se zyada das din aur das raatein hain. Is dauran namaz muaf hai aur roza baad mein qadha rakha jaye ga.', keyTakeawaysRomanUrdu: ['Haiz ke dinon mein namaz bilkul muaf hai, is ki qadha bhi lazim nahi.', 'Rozon ki qadha baad mein rakhna farz hai.', 'Quran Majeed ki tilawat aur chhoona mana hai, albata zikr wa durood parhna mustahab hai.'] },
      'jz-02': { titleRomanUrdu: 'Khawateen ki Namaz ki Hai\'at aur Sajde ki Haya', summaryRomanUrdu: 'Khawateen ke liye Shariat ne namaz mein mukammal parda aur simat kar rehne ka hukm diya hai, sajde mein pait ranon se aur baazu pehlu se mile rahein.', keyTakeawaysRomanUrdu: ['Takbir-e-Tahrimah mein haath sirf kandhon tak uthaye jayein.', 'Sajde mein baazu zameen se milaye jayein aur pait ranon se mila rahe taake mukammal satr haasil ho.', 'Tashahhud mein dono paon daayein janib nikaal kar baitha jaye (tawarruk).'] },
      'jz-03': { titleRomanUrdu: 'Auraton ke Zewarat aur Zakat ke Shar\'i Ahkam', summaryRomanUrdu: 'Fiqh-e-Hanafi mein aurat ke milkiyati sone aur chandi ke zewarat par Zakat farz hai agar woh nisab (saadhe saat tola sona ya saadhe bawan tola chandi) ko pohnch jayein aur saal guzar jaye.', keyTakeawaysRomanUrdu: ['Istimal ke zewarat hon ya rakhe hue, Hanafi mazhab mein dono par Zakat wajib hai.', 'Sirf sona ho to saadhe saat tola (87.48 gram) nisab hai.', 'Agar sona aur chandi dono mile jule hon to chandi ke nisab (52.5 tola = 612.36 gram) ki qeemat ke aitbar se hisab kiya jaye ga.', 'Zakat ada karne ki shar\'i zimmedari zewar ki malika (aurat) par hai, shauhar apni khushi se ada kare to jaiz hai.'] },
      'jz-04': { titleRomanUrdu: 'Khawateen ke Roze: Hamal, Raza\'at aur Qadha ka Tareeqa', summaryRomanUrdu: 'Haamila ya doodh pilane wali aurat ko agar apni ya bache ki jaan ya sehat ke shadeed nuqsan ka andesha ho to roza muakhar karne ki ijazat hai, baad mein sirf qadha lazim hogi, kaffara nahi.', keyTakeawaysRomanUrdu: ['Maahir Musalman tabeeb ya zati tajurbe ki bina par agar sehat ko khatra ho to roza na rakhne ki rukhsat hai.', 'In dinon ki baad mein sehat-yabi aur faraghat ke baad ek ek roza qadha rakhna lazim hoga.', 'Haiz ke chhootne wale roze bhi zindagi mein kisi bhi waqt qadha kiye ja sakte hain, albata jald ada karna mustahab hai.', 'Agar koi aurat burhape ya daimi marz ke sabab zindagi bhar qadha rakhne par qadir na rahe to woh har roze ka fidya (ek Sadaqa-e-Fitr ki miqdar) ada kare.'] },
      'jz-05': { titleRomanUrdu: 'Nikah, Mehr ki Shar\'i Milkiyat aur Ghar-elu Huquq-e-Zaujain', summaryRomanUrdu: 'Mehr aurat ka khalis zati haq aur shar\'i milkiyat hai jis mein shauhar ya susral walon ka koi dakhal nahi, aur husn-e-muashrat dono janib se wajib hai.', keyTakeawaysRomanUrdu: ['Quran Kareem ka sareeh hukm hai: "Aur auraton ko un ke mehr khush-dili se ada karo".', 'Mehr muaf karwane ke liye aurat par kisi bhi qism ka ghar-elu dabao daalna shar\'an batil aur haram hai.', 'Naan wa nafqa, rehaish aur ilaaj mualje ka mukammal kharcha shauhar ke zimme hai khwah biwi khud sahib-e-sarwat ho.', 'Ghar ke andar bahami mashawarat, mohabbat aur darguzar se zindagi guzarna Sunnat-e-Nabawi hai.'] },
      'jz-06': { titleRomanUrdu: 'Khawateen ke Akhlaq: Gheebat, Chughli se Ijtinab aur Zaban ki Hifazat', summaryRomanUrdu: 'Ghar-elu fitnon aur muashrati bigaad ki sab se badi jad zaban ki be-ehtiyati hai; gheebat, chughli aur taana-zani se bachna aur ghar mein durood wa istighfar ki fiza banana ba\'is-e-barkat hai.', keyTakeawaysRomanUrdu: ['Rasool Allah ﷺ ne farmaya: "Musalman woh hai jis ki zaban aur haath se doosre Musalman mehfooz rahein".', 'Susral, hamsayon ya rishtedaron ki chhoti moti baton ko doosron ke samne uchhalna (chughli) sakht gunah-e-kabeera hai.', 'Ghar ke kaam kaaj karte waqt zaban par istighfar, Durood Shareef aur SubhanAllah ka wird rakhna ghar mein sakeena lata hai.', 'Ghusse ke waqt khamoshi ikhtiyar karna aur muaf kar dena Allah ki bargah mein aala maqam dilata hai.'] },
    },
  },
  'CANON-NIS-02': {
    titleRomanUrdu: 'Bahar-e-Shariat (Hissa Ahkam-e-Niswan wa Taharat)',
    descriptionRomanUrdu: 'Barr-e-Sagheer mein Fiqh-e-Hanafi ka sab se mo\'tabar aur jame tareen shahkar. Is ka har fatwa Fatawa Hindiyyah, Durr-e-Mukhtar aur Fatawa Razawiyyah se mudallal hai. Khawateen ki taharat ke intehai bareek masail is mein nihayat diyanat se darj hain.',
    chapters: {
      'bs-01': { titleRomanUrdu: 'Istihaza (Bimari ka Khoon) aur Ma\'zoor ke Ahkam', summaryRomanUrdu: 'Teen din se kam ya das din se zyada aane wala khoon istihaza hai, is mein namaz muaf nahi balke har namaz ke waqt ke liye naya wuzu kar ke namaz parhna lazim hai.', keyTakeawaysRomanUrdu: ['Istihaza bimari hai, is mein namaz aur roza chhodna jaiz nahi.', 'Har farz namaz ke waqt ke dakhil hone par naya wuzu kiya jaye.', 'Is halat mein tilawat-e-Quran aur Ka\'bah ka tawaf ba-wuzu jaiz hai.'] },
      'bs-02': { titleRomanUrdu: 'Ghusl ke Faraiz aur Mendhiyon (Chotiyon) ke Ahkam', summaryRomanUrdu: 'Ghusl mein teen faraiz hain: kulli karna, naak ki narm haddi tak paani pohnchana aur poore badan par paani bahana; gundhe baalon wali aurat ke liye chotiyan kholna wajib nahi bashartay-ke jadon tak paani pohnch jaye.', keyTakeawaysRomanUrdu: ['Agar baalon ki jadon tak paani pohnch jaye to chotiyan kholna farz nahi hai.', 'Agar baal khule hon to ek ek baal ka dhona farz hai.', 'Angoothi, nath, baaliyon aur choodiyon ko hila kar neeche paani pohnchana lazim hai.'] },
      'bs-03': { titleRomanUrdu: 'Nifas (Wiladat ke Baad ka Khoon) aur Chalees Din ki Shar\'i Hudood', summaryRomanUrdu: 'Nifas ki zyada se zyada muddat 40 din aur 40 raatein hain, kam ki koi hadd nahi. Agar khoon 40 din se pehle ruk jaye to foran ghusl kar ke namazein parhna farz hai.', keyTakeawaysRomanUrdu: ['Yeh awami wahm batil hai ke har aurat par 40 din poore karna lazim hai.', 'Khoon 10 ya 20 din mein ruk jaye to usi waqt pak shumar hogi aur ghusl kar ke namaz shuru kare.', '40 din se zyada aane wala khoon istihaza hai, is mein ghusl kar ke har namaz ke liye wuzu kare gi.'] },
      'bs-04': { titleRomanUrdu: 'Taharat ki Hatmi Alamaat: Qassa-e-Baiza aur Safedi ka Zuhoor', summaryRomanUrdu: 'Aurat us waqt pak shumar hoti hai jab pad ya rooi par khalis safed ratoobat (qassa-e-baiza) nazar aaye ya kapda bilkul sookha nikle.', keyTakeawaysRomanUrdu: ['Jab tak zardi ya khaaki rangat baqi hai haiz khatam nahi mana jaye ga.', 'Sayyidah Aisha ne farmaya: Jaldi na karo jab tak safed dhaage ki tarah safedi na dekh lo.', 'Aadat ke din poore hone par safed ratoobat aate hi ghusl kar liya jaye.'] },
    },
  },
  'CANON-NIS-03': {
    titleRomanUrdu: 'Fatawa Razawiyyah (Rasail-e-Ahkam-e-Niswan wa Parda)',
    descriptionRomanUrdu: 'Aala Hazrat ke woh nadir fiqhi rasail jin mein khawateen ke huquq-e-mehr, naan wa nafqa, iffat wa hijab ki shar\'i hudood aur wirasat mein khawateen ka tahaffuz Quran wa Hadith ke qawi dalail se sabit kiya gaya hai.',
    chapters: {
      'fr-01': { titleRomanUrdu: 'Aurat ki Maali Khud-Mukhtari aur Mehr ka Tahaffuz', summaryRomanUrdu: 'Islam ne aurat ko apni zati milkiyat, mehr aur wirasat mein mukammal maali tasarruf ka haq diya hai, shauhar ya baap ke liye is ki marzi ke baghair lena haram hai.', keyTakeawaysRomanUrdu: ['Mehr aurat ka khalis zati haq hai, is par kisi doosre ka haq nahi.', 'Shariat mein aurat ko apni halal jaidad ki khud-mukhtar malika tasleem kiya gaya hai.', 'Aurat ki wirasat ko daba lena gunah-e-kabeera aur Jahannam ki wa\'eed ka sabab hai.'] },
      'fr-02': { titleRomanUrdu: 'Khawateen ke Hijab aur Satr ki Shar\'i Hudood', summaryRomanUrdu: 'Na-mehram mardon ke samne chehre aur poore badan ka parda lazim hai; Shariat ne haya ko aurat ka fitri aur deeni zewar qarar diya hai.', keyTakeawaysRomanUrdu: ['Fitne ke daur mein na-mehram ke samne chehra chhupana wajib hai.', 'Bareek aur chust libas pehnna jis se jism ke khad-o-khaal zahir hon haram hai.', 'Khushboo laga kar ghair mehramon ke majme mein jana sakht gunah hai.'] },
      'fr-03': { titleRomanUrdu: 'Wirasat mein Behnon aur Betiyon ke Huquq ki Sakhti se Hifazat', summaryRomanUrdu: 'Behnon ya betiyon ko jaidad ke hisse se mehroom karna ya rasmi tor par "muaf" karwana shar\'an batil aur haram-e-qat\'i hai.', keyTakeawaysRomanUrdu: ['Wirasat Allah Ta\'ala ka qat\'i tay-karda fariza hai jis mein koi rishtedar kami beshi nahi kar sakta.', 'Bhaiyon ka behnon ka hissa daba lena Dozakh ki aag khana hai.', 'Dabao ke tehat karwaya gaya muafi-nama Shariat mein batil hai.'] },
    },
  },
  'CANON-NIS-04': {
    titleRomanUrdu: 'Islami Behnon ki Namaz wa Taharat',
    descriptionRomanUrdu: 'Aasan aur marhala-war guide jis mein wuzu, ghusl, makhsoos ayyam ki taharat aur paanchon namazon ka tareeqa ba-qaida fiqhi ahkam ke sath bayan kiya gaya hai.',
    chapters: {
      'ssg-01': { titleRomanUrdu: 'Ghusl-e-Haiz wa Taharat ka Mukammal Masnoon Tareeqa', summaryRomanUrdu: 'Taharat ke ghusl mein kulli karna, naak mein narm haddi tak paani daalna aur poore badan par baal barabar bhi sookha na chhodna farz hai.', keyTakeawaysRomanUrdu: ['Ghusl ke teen faraiz hain: kulli karna, naak mein paani chadhana, aur saare badan par paani bahana.', 'Agar baalon ki mendhiyan (chotiyan) khuli na hon to jadon tak paani pohnchana zaroori hai.', 'Nakhun polish agar jami ho to use hataye baghair wuzu aur ghusl nahi hoga.'] },
      'ssg-02': { titleRomanUrdu: 'Wuzu ke Chaar Faraiz aur Khawateen ki Aam Ghaltiyan', summaryRomanUrdu: 'Peshani ke baalon se thuddi tak aur ek kaan ki lo se doosre kaan ki lo tak chehra dhona, kohniyon samet haath dhona, chauthai sar ka masah aur takhnon samet paon dhona farz hai.', keyTakeawaysRomanUrdu: ['Kaan ki lo aur gale ke qareeb khushki reh jane se wuzu nahi hota.', 'Aankhon ke konon mein keechad ya kajal ki papdi ko saaf karna zaroori hai.', 'Ediyon aur ungliyon ke darmiyani khala ko achhi tarah tar kiya jaye.'] },
      'ssg-03': { titleRomanUrdu: 'Namaz mein Satr ke Ahkam aur Dupatta Odhne ka Tareeqa', summaryRomanUrdu: 'Aurat ki namaz mein chehra, dono hatheliyan aur paon ke ilawa poora badan chhupana farz hai; baalon ki ek lat ya gardan ka chauthai hissa bhi ek rukn ki miqdar khula raha to namaz fasid ho jaye gi.', keyTakeawaysRomanUrdu: ['Bareek dupatta jis se baalon ki siyahi chamke namaz ke liye na-kafi hai.', 'Thuddi ke neeche ka hissa aur kalaiyan mukammal tor par dhanpi honi chahiyein.', 'Sajde mein jate waqt agar pichhli taraf se baal ya peeth nangi ho gayi to namaz toot jaye gi.'] },
    },
  },

  'CANON-NIS-05': {
    titleRomanUrdu: 'Huquq-e-Zaujain wa Tuhfatuz Zaujain',
    descriptionRomanUrdu: 'Azdiwaji zindagi mein bahami mohabbat, shauhar aur biwi ke shar\'i huquq, saas susar ke ehtram aur ghar ko Jannat-nazeer banane ka mustanad Islami dastoor.',
    chapters: {
      'hz-01': { titleRomanUrdu: 'Ghar mein Sukoon aur Bahami Husn-e-Sulook ke Nabawi Usool', summaryRomanUrdu: 'Rasool Allah ﷺ ne farmaya: Tum mein sab se behtar woh hai jo apne ahl wa ayaal ke liye sab se behtar ho, aur main apne ghar walon ke liye tum sab se behtar hun.', keyTakeawaysRomanUrdu: ['Ghar mein ghusse aur talkhi ke bajaye muafi aur darguzar ka mizaj apnaya jaye.', 'Chhoti chhoti baton par taane dena ghar ki barkat ko khatam kar deta hai.', 'Bahami guftagu mein narmi aur pyaar Sunnat-e-Nabawi ﷺ hai.'] },
      'hz-02': { titleRomanUrdu: 'Biwi ke Wajib Huquq: Naan wa Nafqa, Ilaaj aur Izzat-dar Rehaish', summaryRomanUrdu: 'Biwi ka khana peena, libas, rehaish aur ilaaj ka mukammal kharch shauhar ke zimme shar\'an wajib hai; is mein kotahi karna sakht gunah hai.', keyTakeawaysRomanUrdu: ['Shauhar par farz hai ke woh apni istita\'at ke mutabiq biwi ko ba-izzat nafqa de.', 'Biwi ko aisa kamra dena wajib hai jis mein is ka parda aur zati sukoon mehfooz ho.', 'Biwi ki bimari mein ilaaj mualja karwana shauhar ki akhlaqi aur shar\'i zimmedari hai.'] },
      'hz-03': { titleRomanUrdu: 'Shauhar ke Huquq, Khandani Aadab aur Saas Susar ka Ehtram', summaryRomanUrdu: 'Shauhar ki jaiz umoor mein ita\'at aur is ke walidain ka ehtram aurat ke liye ba\'is-e-ajar wa sawab hai, aur susral mein sabr wa hikmat ghar ko Jannat banati hai.', keyTakeawaysRomanUrdu: ['Rasool Allah ﷺ ne farmaya: Jis aurat ne 5 waqt ki namaz parhi, Ramazan ke roze rakhe, pak-daman rahi aur shauhar ki khair-khwahi ki woh jis darwaze se chahe Jannat mein dakhil ho jaye.', 'Saas susar ki khidmat akhlaqi aur neki ka aala darja hai jo naslon ko sanwarta hai.', 'Shauhar ke raazon aur maal ki hifazat karna nek aurat ki nishani hai.'] },
    },
  },
  'CANON-NIS-06': {
    titleRomanUrdu: 'As-Sayyidah Khadijah al-Kubra Ummul Momineen',
    descriptionRomanUrdu: 'Makkah Mukarramah ke jaleel-ul-qadr muhaddith ka woh nafees shahkar jis mein Ummul Momineen Hazrat Khadijah al-Kubra (Razi Allahu Anha) ki pehli tasdeeq, Islam ke ibtidai ayyam ki qurbaniyan aur Allah Ta\'ala ki janib se salam ka paigham lane ki fazeelatein qalam-band ki gayi hain.',
    chapters: {
      'sk-01': { titleRomanUrdu: 'Nuzool-e-Wahi par Sayyidatuna Khadijah ki Tasalli aur Ilahi Salam', summaryRomanUrdu: 'Jab Ghar-e-Hira mein pehli Wahi aayi to Sayyidatuna Khadijah ne farmaya: Hargiz nahi! Allah Aap ko kabhi ruswa nahi kare ga, Aap to sila-rahmi karte hain aur be-saharon ka bojh uthate hain.', keyTakeawaysRomanUrdu: ['Sayyidatuna Khadijah ne Nubuwwat ki sab se pehle tasdeeq ki aur apna saara maal Islam ke liye pesh kar diya.', 'Hazrat Jibrail (Alaihis Salam) ne aa kar farmaya: "Ya Rasool Allah! Khadijah ko un ke Rab ka aur mera salam kahiye."', 'Jannat mein Sayyidatuna Khadijah ke liye motiyon ka ek aisa mehal tayyar hai jahan na koi shor hoga na koi mashaqqat.'] },
    },
  },
  'CANON-NIS-07': {
    titleRomanUrdu: 'Al-Ijabah feema Istadrakathu Aisha alas Sahaba',
    descriptionRomanUrdu: 'Tareekh-e-Islam ka woh be-nazeer classical shahkar jis mein sabit kiya gaya hai ke Sayyidatuna Aisha Siddiqah (Razi Allahu Anha) ne kis tarah kibar Sahaba-e-Kiram ke fatawa aur riwayat ki fiqhi aur ilmi tasheeh farmai. Yeh kitaab khawateen ki azeem fiqhi aur ijtihadi salahiyat ka roshan saboot hai.',
    chapters: {
      'ai-01': { titleRomanUrdu: 'Sayyidatuna Aisha ka Ijtihad aur Ilmi Abqariyat', summaryRomanUrdu: 'Hazrat Abu Musa Ash\'ari (Razi Allahu Anhu) farmate hain: Hum Sahaba par jab bhi koi mushkil hadith ya masla pesh aata, hum Sayyidatuna Aisha se poochte to un ke paas is ka ilm maujood paate.', keyTakeawaysRomanUrdu: ['Sayyidatuna Aisha ne 2,210 se zaid ahadith mubarakah riwayat farmayein.', 'Woh ilm-e-meeras, tibb, fiqh aur ansab wa ash\'aar ki sab se badi aalima theen.', 'Kibar Sahaba jaise Hazrat Umar aur Hazrat Uthman (Razi Allahu Anhuma) un ke fatawa ki taraf rujoo farmate thay.'] },
    },
  },
  'CANON-NIS-08': {
    titleRomanUrdu: 'Seerat-e-Sayyidatuna Aisha Siddiqah',
    descriptionRomanUrdu: 'Urdu zaban mein Sayyidatuna Aisha ki hayat-e-tayyiba ka intehai aashiqana aur mudallal tazkira. Waqia-e-Ifk mein Quran Pak ki satrah aayaat ke zariye bara\'at ka nuzool, ibadat-guzari aur Ummat ke liye ilmi faizaan ko jame\'iyat se sameta gaya hai.',
    chapters: {
      'sa-01': { titleRomanUrdu: 'Bara\'at-e-Aisha aur Surah An-Noor ki Aayaat ka Nuzool', summaryRomanUrdu: 'Munafiqeen ke bohtan ke jawab mein Allah Ta\'ala ne aasmanon se Sayyidatuna Aisha ki taharat wa pakeezagi ki gawahi ke liye Quran Pak ki 10 aayaat nazil farmayein.', keyTakeawaysRomanUrdu: ['Sayyidatuna Aisha Siddiqah ki bara\'at Quran ka hissa hai, jis par iman rakhna lazim hai.', 'Rasool Allah ﷺ ki zaujiyat-e-mutahharah duniya aur aakhirat dono mein Hazrat Aisha ke liye sabit hai.', 'Aap ki sakhaawat ka aalam yeh tha ke ek din mein ek lakh dirham sadqa kar diye aur khud roze se raheen.'] },
    },
  },
  'CANON-NIS-09': {
    titleRomanUrdu: 'Thughur al-Basim fi Manaqib Sayyidatina Fatimah az-Zahra',
    descriptionRomanUrdu: 'Imam Suyuti ka woh mustanad risala jis mein Sayyidatun Nisa-e-Ahlil Jannat Hazrat Fatimah az-Zahra (Razi Allahu Anha) ke manaqib, Buz\'atun Minni ka sharaf aur Aap ke khasa\'is ko sahih riwayat se jama kiya gaya hai.',
    chapters: {
      'tb-01': { titleRomanUrdu: 'Fatimah Mere Jigar ka Tukda Hai (Fatimah Buz\'atun Minni)', summaryRomanUrdu: 'Rasool Allah ﷺ ne irshad farmaya: "Fatimah mere jigar ka tukda hai, jis ne use naraaz kiya us ne mujhe naraaz kiya aur jis ne use khush kiya us ne mujhe khush kiya."', keyTakeawaysRomanUrdu: ['Sayyidah Fatimah Jannat ki tamam auraton ki sardar hain.', 'Jab bhi Rasool Allah ﷺ ke paas tashreef lateen, Huzoor un ke ehtram mein khade ho jate aur peshani par bosa dete.', 'Aap ki seerat zuhd, qana\'at aur raton ki taweel ibadat ka be-misaal namoona hai.'] },
    },
  },
  'CANON-NIS-10': {
    titleRomanUrdu: 'Seerat-e-Sayyidatun Nisa Fatimah az-Zahra',
    descriptionRomanUrdu: 'Sayyidah Pak ki wiladat, bachpan, Makkah mein Huzoor ﷺ ka difa, shadi, saadgi, Hasnain-e-Kareemain ki tarbiyat aur wisal-e-Nabawi par gham ki kaifiyat ka jame ihata.',
    chapters: {
      'sf-01': { titleRomanUrdu: 'Sayyidah Fatimah ka Bachpan aur Ka\'bah mein Huzoor ﷺ ki Nusrat', summaryRomanUrdu: 'Jab Quraish ke shareeron ne sajde ki halat mein Huzoor ﷺ par ojhdi daali, to Sayyidah Fatimah ne kam-sini mein aa kar use hataya aur mushrikeen ko lalkara.', keyTakeawaysRomanUrdu: ['Sayyidah Fatimah kam umri se hi deen-e-haqq aur apne walid-e-girami ki muhafizah theen.', 'Rasool Allah ﷺ ko un se itni mohabbat thi ke safar par jate waqt sab se aakhir mein un se rukhsat hote aur wapsi par sab se pehle un ke han tashreef late.'] },
    },
  },

  'CANON-NIS-11': {
    titleRomanUrdu: 'Banat-e-Mustafa ﷺ',
    descriptionRomanUrdu: 'Ahl-e-Sunnat wal Jama\'at ke aqeede ke mutabiq Rasool Allah ﷺ ki chaaron sahibzadiyon (Sayyidatuna Zainab, Sayyidatuna Ruqayyah, Sayyidatuna Umm Kulthum, aur Sayyidatuna Fatimah az-Zahra Razi Allahu Anhunna) ke mustanad halaat aur khidmat.',
    chapters: {
      'bm-01': { titleRomanUrdu: 'Sayyidatuna Zainab, Ruqayyah aur Umm Kulthum ke Fazail', summaryRomanUrdu: 'Sayyidatuna Ruqayyah aur Umm Kulthum yakay baad deegray Hazrat Uthman Ghani (Razi Allahu Anhu) ke nikah mein aayein, jis ki bina par Hazrat Uthman ko "Zun-Noorain" (do nooron wala) kaha gaya.', keyTakeawaysRomanUrdu: ['Rasool Allah ﷺ ki chaar betiyan theen aur chaaron se Huzoor ﷺ be-panah pyaar farmate thay.', 'Sayyidatuna Ruqayyah ne Habshah aur Madinah ki dono hijraton ka sawab paya.', 'Sayyidatuna Umm Kulthum ke wisal par Huzoor ﷺ ne farmaya: Agar meri teesri beti bhi hoti to main Uthman ke nikah mein de deta.'] },
    },
  },
  'CANON-NIS-12': {
    titleRomanUrdu: 'Sayyidatuna Halimah Sa\'diyyah (Razi Allahu Anha)',
    descriptionRomanUrdu: 'Huzoor Aqdas ﷺ ki raza\'i walidah Sayyidatuna Halimah Sa\'diyyah (Razi Allahu Anha) ke Qabeela-e-Banu Sa\'d mein aamad, oontni aur bakriyon ke doodh ki barkatein aur Shaqq-e-Sadr ke iman-afroz waqiat.',
    chapters: {
      'hs-01': { titleRomanUrdu: 'Banu Sa\'d mein Barkaton ka Nuzool aur Ta\'zeem-e-Nabawi', summaryRomanUrdu: 'Jab Sayyidatuna Halimah ne yateem bache (Rasool Allah ﷺ) ko god liya to un ki khushk sawari tez-raftaar ho gayi aur un ke ghar mein rizq wa barkat ki baarish ho gayi.', keyTakeawaysRomanUrdu: ['Rasool Allah ﷺ ne Fatah-e-Hunayn ke mauqe par Sayyidatuna Halimah ke aane par apni mubarak chadar bichha kar un ka isteqbal farmaya.', 'Maa ki khidmat aur doodh pilane wali ki ta\'zeem ka Nabawi namoona duniya ke samne pesh hua.'] },
    },
  },
  'CANON-NIS-13': {
    titleRomanUrdu: 'Ummahat-ul-Momineen wa Banat-un Nabi (az Madarij-un-Nubuwwah)',
    descriptionRomanUrdu: 'Madarij-un-Nubuwwah ke qism-e-panjum se Azwaj-e-Mutahharat ke fazail, khasa\'is, aur un ke wisal ke mufassal ahwal. Shaykh Abd al-Haqq ne nihayat adab aur saqahat se har zauja-e-mutahharah ka maqam wazeh kiya hai.',
    chapters: {
      'md-01': { titleRomanUrdu: 'Azwaj-e-Mutahharat ki Taadad aur Un ka Ruhani Maqam', summaryRomanUrdu: 'Quran ne elan farmaya: "Aur is ki biwiyan in ki maaen hain" (Al-Ahzab: 6). Azwaj-e-Mutahharat tamam momineen ki ruhani maaen hain jin ka ehtram wajib hai.', keyTakeawaysRomanUrdu: ['Azwaj-e-Mutahharat duniya aur aakhirat dono mein Nabi-e-Kareem ﷺ ki azwaj hain.', 'Un ke zariye aadhe se zyada parde ke aur ghar-elu masail Ummat tak pohnche.'] },
    },
  },
  'CANON-NIS-14': {
    titleRomanUrdu: 'Tazkar-e-Sahabiyyat',
    descriptionRomanUrdu: 'Ghazwah-e-Uhud, Badr, Bai\'at-e-Aqabah aur Hijrat mein shareek hone wali jaleel-ul-qadr Sahabiyyat (Hazrat Umm Umarah, Hazrat Asma bint Abi Bakr, Hazrat Umm Sulaym) ke dil-dehla dene wale aur iman-afroz waqiat.',
    chapters: {
      'ts-01': { titleRomanUrdu: 'Hazrat Umm Umarah (Nusaybah bint Ka\'b) ki Ghazwah-e-Uhud mein Jaan-nisari', summaryRomanUrdu: 'Rasool Allah ﷺ ne farmaya: Uhud ke din main daayein dekhta ya baayein, main Umm Umarah ko hi apni hifazat mein talwar chalate pata tha.', keyTakeawaysRomanUrdu: ['Umm Umarah ne teeron aur talwaron ke zakhm apne jism par khaye magar Huzoor ﷺ ka difa jari rakha.', 'Rasool Allah ﷺ ne un ke liye dua farmai: "Aye Allah! In ko Jannat mein mera rafeeq bana de."'] },
    },
  },
  'CANON-NIS-15': {
    titleRomanUrdu: 'Al-Isabah fi Tamyiz as-Sahaba (Kitab-un Nisa)',
    descriptionRomanUrdu: 'Ilm-e-Asma-ur-Rijal aur Rijal-e-Hadith ka sab se mustanad aur azeem-ush-shan dairat-ul-ma\'arif. Is ke aakhri hisse mein Hafiz Ibn Hajar ne 1500 se zaid Sahabiyyat ke mukammal naam, nasab, asanid aur fazail ko sanad ke sath qalam-band kiya hai.',
    chapters: {
      'is-01': { titleRomanUrdu: 'Hazrat Asma bint Abi Bakr (Zatun Nitaqain) ka Sabr wa Shuja\'at', summaryRomanUrdu: 'Hijrat ki raat Ghar-e-Thawr mein khana pohnchane ke liye apna kamar-band phad kar do tukde kiye, jis par Huzoor ﷺ ne unhein "Zatun Nitaqain" ka laqab diya.', keyTakeawaysRomanUrdu: ['Abu Jahl ke tamanche kha kar bhi Ghar-e-Thawr ka raaz faash na kiya.', 'Sau saal ki umr mein bhi un ki beenai aur aqal-e-saleem mukammal tor par salamat thi.', 'Hazrat Abdullah bin Zubair ki aisi bahadurana tarbiyat ki jo tareekh mein amar ho gayi.'] },
    },
  },
  'CANON-NIS-16': {
    titleRomanUrdu: 'At-Tabaqat al-Kubra (Jild Hashtum: Zikr-e-Nisa)',
    descriptionRomanUrdu: 'Islam ki awwaleen do sadiyon mein likhi gayi woh tareekhi kitaab jis ki aathveen jild khaas tor par khawateen-e-Islam ke liye waqf hai. Is mein Madinah Munawwarah aur Makkah ki Ansar aur Muhajir khawateen ke iman ke ahwal mehfooz hain.',
    chapters: {
      't8-01': { titleRomanUrdu: 'Sayyidah Sumayyah bint Khayyat — Islam ki Pehli Shaheed Khatoon', summaryRomanUrdu: 'Abu Jahl ke khooni neze ke samne kalma-e-Tauheed par qaim raheen aur Islam mein sab se pehli shahadat ka buland tareen rutba paya.', keyTakeawaysRomanUrdu: ['Rasool Allah ﷺ ne farmaya: "Sabr karo aye Aal-e-Yasir! Tumhara thikana Jannat hai."', 'Sayyidah Sumayyah ne dikhaya ke iman ki taqat ke aage duniya ke zalim tareen jabir bhi be-bas hain.'] },
    },
  },
  'CANON-NIS-17': {
    titleRomanUrdu: 'Al-Muhaddithat: Nisa Aalimah fil Hadith',
    descriptionRomanUrdu: 'Riwayat ke is azeem silsile ka bayan jis mein 8,000 se zaid jaleel-ul-qadr Muslim khawateen ne Sahih Bukhari, Sahih Muslim aur Sunan ki tadrees farmai, aur jin ke shagirdon mein Imam Bukhari, Imam Shafi\'i aur Ibn Hajar jaise aimmah shamil thay.',
    chapters: {
      'mh-01': { titleRomanUrdu: 'Karimah Marwaziyyah aur Sahih Bukhari ki Mo\'tamad Sanad', summaryRomanUrdu: 'Paanchveen sadi Hijri ki azeem aalima Karimah Marwaziyyah ke paas Sahih Bukhari ka sab se sahih aur musaddaqa nuskha tha, jis ki sanad se duniya bhar mein Bukhari parhi gayi.', keyTakeawaysRomanUrdu: ['Imam Khateeb Baghdadi ne Haram-e-Makkah mein Karimah Marwaziyyah se poori Sahih Bukhari sama\'at farmai.', 'Musalman khawateen hadith ke hifz, tehqeeq aur matn ki tanqeed mein aala tareen darje par faiz theen.'] },
    },
  },
  'CANON-NIS-18': {
    titleRomanUrdu: 'Zikr-un Niswah al-Muta\'abbidat as-Sufiyyat',
    descriptionRomanUrdu: 'Tareekh-e-Islam ki sab se pehli kitaab jo khaas tor par 84 azeem-ush-shan Sufiya wa Abidat khawateen ke tazkire par likhi gayi. Un ki shab-bedari, zikr-e-Ilahi, ma\'rifat aur Ilahi ishq ke pakeeza kalimaat is mein darj hain.',
    chapters: {
      'ns-01': { titleRomanUrdu: 'Khawateen ka Ikhlas aur Shab-bedari ki Lazzat', summaryRomanUrdu: 'Abidat-e-Islam raton ko uth kar farmateen: "Aye mere Maalik! Sitare chhup gaye aur aankhein so gayein, aur Tera darwaza mangne walon ke liye hamesha khula hai."', keyTakeawaysRomanUrdu: ['Ghar-elu zimmedariyon ke sath sath raat ke aakhri hisse mein chand rak\'at nafl Allah ke qurb ka bada zariya hai.', 'Dil ki pakeezagi aur taqwa hi asal husn hai.'] },
    },
  },
  'CANON-NIS-19': {
    titleRomanUrdu: 'Tazkira-e-Rabi\'ah Basri wa Abidat-e-Islam',
    descriptionRomanUrdu: 'Sayyidah Rabi\'ah Basri (Rahimahallah) ke be-laus ishq-e-Ilahi, munajat, sachhi tauba aur waqt ke kibar aimmah jaise Hazrat Hasan Basri wa Sufyan Thawri ke sath ilmi wa ruhani mukalmon ka dil-nasheen bayan.',
    chapters: {
      'ra-01': { titleRomanUrdu: 'Khalis Ishq-e-Ilahi aur Duniya se Be-Raghbati', summaryRomanUrdu: 'Hazrat Rabi\'ah Basri ki mashhoor munajat: "Ya Allah! Main Teri ibadat Dozakh ke khauf ya Jannat ke lalach se nahi karti, balke Tu ba-zaat-e-khud is laiq hai ke Teri ibadat ki jaye."', keyTakeawaysRomanUrdu: ['Ibadat mein lalach ya dikhawe ke bajaye Raza-e-Ilahi ki justuju honi chahiye.', 'Duniya ki zahiri chamak damak ke bajaye aakhirat ki abdi rahat ko tarjeeh di jaye.'] },
    },
  },
  'CANON-NIS-20': {
    titleRomanUrdu: 'Maa ki God aur Tarbiyat-e-Aulaad',
    descriptionRomanUrdu: 'Islam mein maa ke buland tareen rutbe (Al-Jannatu tahta aqdaamil ummahaat), nau-zaida bache ke kaan mein Azan, tahneek, halal luqme ki taseer aur bachon ko sachha aashiq-e-Rasool banane ka jame Nabawi tareeqa.',
    chapters: {
      'mg-01': { titleRomanUrdu: 'Bachon ke Huquq aur Maa ki God ki Pehli Darsgah', summaryRomanUrdu: 'Bache ke liye sab se pehla haq achha Islami naam aur halal doodh hai, maa ki god hi bache ke akhlaq aur deen-dari ki bunyad rakhti hai.', keyTakeawaysRomanUrdu: ['Maa ka doodh pilate waqt Bismillah aur Durood Shareef parhna bache ki rooh par musbat asar daalta hai.', 'Bachon ke samne jhoot aur bad-zabani se parhez karna farz hai kyunke bache wahi seekhte hain jo dekhte hain.', 'Saat saal ki umr mein namaz ka hukm diya jaye aur das saal par ba-qaida aadat daali jaye.'] },
    },
  },
  'CANON-NIS-21': {
    titleRomanUrdu: 'Sahaba-e-Kiram ki Misaali Biwiyan',
    descriptionRomanUrdu: 'Ummahat-ul-Momineen aur jaleel-ul-qadr Sahabiyyat ki muqaddas zindagi, ghar-elu akhlaq, shauharon ki khidmat aur deen ke liye la-zawal qurbaniyon ka iman-afroz aur dil-nasheen majmooa. Mukammal mustanad PDF edition ke sath dastiyab.',
    chapters: {
      'smb-01': { titleRomanUrdu: 'Sayyidah Khadijah al-Kubra — Gham-khwari, Isaar aur Rafaqat ka Misaali Namoona', summaryRomanUrdu: 'Jab Wahi ke ibtidai ayyam mein khauf aur iztirab tha to Sayyidah Khadijah ne Kalla wallahi la yukhzika Allahu abada keh kar dharas bandhai.', keyTakeawaysRomanUrdu: ['Ghar-elu zindagi mein bahami mohabbat, izzat aur ek doosre ki pareshani mein shareek hona asal Sunnat hai.', 'Deen ke liye apna tan, man, dhan qurban karna khawateen-e-Sahaba ka khaas shewa raha hai.'] },
      'smb-02': { titleRomanUrdu: 'Sayyidah Fatimah az-Zahra — Faqr wa Faqa mein Sabr, Qana\'at aur Chakki Peesne ka Sharaf', summaryRomanUrdu: 'Sayyidah Fatimah ne ghurbat ke bawajood ghar ke tamam kaam khud kiye, chakki peeste peeste mubarak haathon par chhale pad gaye magar kabhi be-sabri ka kalma nahi nikala.', keyTakeawaysRomanUrdu: ['Rasool Allah ﷺ ne farmaya: "Fatimah mere jigar ka tukda hai".', 'Ghar-elu kaam kaaj mein mashaqqat uthana Sunnat-e-Sayyidah Fatimah az-Zahra (Razi Allahu Anha) hai.'] },
    },
  },
};
