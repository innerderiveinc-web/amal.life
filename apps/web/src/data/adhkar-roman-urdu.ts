/**
 * AMAL OS — Roman Urdu meanings for the Morning & Evening Adhkar.
 *
 * Faithful Roman Urdu renderings of the existing Urdu meanings in
 * adhkar-data.ts (title, meaning and virtue). No new text, references
 * or gradings have been added; sources remain those recorded on each
 * item in adhkar-data.ts.
 */

export interface DhikrRomanUrdu {
  titleRomanUrdu: string;
  translationRomanUrdu: string;
  virtueRomanUrdu: string;
}

export const ADHKAR_ROMAN_URDU: Record<string, DhikrRomanUrdu> = {
  'sayyidul-istighfar': {
    titleRomanUrdu: 'Sayyidul Istighfar (Tauba ki sab se afzal dua)',
    translationRomanUrdu:
      'Aye Allah! Tu hi mera Rab hai, Tere siwa koi ma\'bood nahi, Tu ne hi mujhe paida kiya aur main Tera banda hun, aur main apni istita\'at ke mutabiq Tere ahd aur waade par qaim hun. Main apne kiye ke shar se Teri panah mangta hun, apne upar Teri nematon ka aitraaf karta hun aur apne gunahon ka iqrar karta hun, pas mujhe bakhsh de kyunke Tere siwa gunahon ko koi nahi bakhsh sakta.',
    virtueRomanUrdu:
      'Rasool Allah ﷺ ne farmaya: Jis ne yaqeen-e-kamil ke sath din ke waqt yeh dua parhi aur sham hone se pehle wafat pa gaya to woh ahl-e-jannat mein se hai, aur jis ne raat ke waqt parhi aur subah hone se pehle wafat pa gaya to woh ahl-e-jannat mein se hai.',
  },
  'bismillahilladhi-la-yadurru': {
    titleRomanUrdu: 'Har qism ke zarar wa zehar se hifazat ki dua',
    translationRomanUrdu:
      'Allah ke naam se, jis ke naam ki barkat se zameen aur aasman mein koi cheez nuqsan nahi pohncha sakti, aur Wahi sab kuch sunne wala, sab kuch janne wala hai.',
    virtueRomanUrdu:
      'Jo banda har subah aur sham teen martaba yeh kalimaat kahe ga, use koi cheez nuqsan nahi pohncha sake gi (Hisn-e-Hasin wa Bahar-e-Shariat).',
  },
  'raditu-billahi-rabba': {
    titleRomanUrdu: 'Iman par raazi rehne aur Raza-e-Ilahi ki zamanat',
    translationRomanUrdu:
      'Main raazi hua Allah ke Rab hone par, aur Islam ke deen hone par, aur Hazrat Muhammad ﷺ ke Nabi hone par.',
    virtueRomanUrdu:
      'Rasool Allah ﷺ ne irshad farmaya: Allah Ta\'ala ke zimma-e-karam par hai ke jo Musalman subah wa sham 3 baar yeh kahe, Qayamat ke din Allah use zaroor raazi farmaye ga.',
  },
  'dua-al-afiyah': {
    titleRomanUrdu: 'Deen, duniya, jaan wa maal mein kamil aafiyat wa parda-poshi ki dua',
    translationRomanUrdu:
      'Aye Allah! Main Tujh se duniya aur aakhirat mein afw aur aafiyat ka talabgaar hun. Aye Allah! Main Tujh se apne deen, meri duniya, mere ahl wa ayaal aur mere maal mein afw aur aafiyat mangta hun. Aye Allah! Mere aibon par parda daal de aur mere khauf ko aman mein badal de. Aye Allah! Mere aage se, mere peeche se, mere daayein se, mere baayein se aur mere upar se meri hifazat farma, aur main Teri azmat ki panah leta hun is baat se ke achanak apne neeche se halak kar diya jaun.',
    virtueRomanUrdu:
      'Hazrat Abdullah bin Umar (Razi Allahu Anhuma) farmate hain ke Rasool Allah ﷺ subah aur sham ke waqt in mubarak kalimaat ko kabhi tark nahi farmate thay (Hisn-e-Hasin).',
  },
  'morning-asbahna-wa-asbaha': {
    titleRomanUrdu: 'Subah ki bedari, Hamd-e-Ilahi aur yom-e-nau ki khair ki dua',
    translationRomanUrdu:
      'Hum ne subah ki aur tamam badshahi ne Allah ke liye subah ki, aur tamam tareefain Allah ke liye hain. Allah ke siwa koi ma\'bood nahi, Woh akela hai, Us ka koi shareek nahi, Usi ki badshahi hai aur Usi ke liye hamd hai, aur Woh har cheez par qadir hai. Aye mere Rab! Main Tujh se is din ki khair mangta hun aur is ke baad ki khair, aur main Teri panah mangta hun is din ke shar se aur is ke baad ke shar se. Aye mere Rab! Main susti aur burhape ki burai se Teri panah leta hun, aur qabr wa dozakh ke azab se Teri panah mangta hun.',
    virtueRomanUrdu:
      'Subah sawere susti, waswason aur bure anjaam se panah aur din bhar khair wa barkat ki zamanat.',
  },
  'evening-amsayna-wa-amsal-mulk': {
    titleRomanUrdu: 'Sham ke waqt Badshahi-e-Ilahi ka iqrar aur shab ki aafiyat',
    translationRomanUrdu:
      'Hum ne sham ki aur tamam badshahi ne Allah ke liye sham ki, aur tamam tareefain Allah ke liye hain. Allah ke siwa koi ma\'bood nahi, Woh akela hai, Us ka koi shareek nahi, Usi ki badshahi hai aur Usi ke liye hamd hai, aur Woh har cheez par qadir hai. Aye mere Rab! Main Tujh se is raat ki khair mangta hun aur is ke baad ki khair, aur main Teri panah mangta hun is raat ke shar se aur is ke baad ke shar se. Aye mere Rab! Main susti aur burhape ki burai se Teri panah leta hun, aur dozakh wa qabr ke azab se Teri panah mangta hun.',
    virtueRomanUrdu:
      'Sham ke waqt raat ke shuroor wa fitnon se mukammal tahaffuz aur pur-sukoon neend ki barkat.',
  },
  'evening-audhu-bikalimatillah': {
    titleRomanUrdu: 'Sham ke waqt zehreele keeray makoron aur makhlooq ke shar se panah',
    translationRomanUrdu:
      'Main Allah ke mukammal kalimaat ke waseele se Us ki tamam paida karda makhlooq ke shar se panah mangta hun.',
    virtueRomanUrdu:
      'Jo shakhs sham ke waqt teen martaba yeh kalimaat keh le, us raat use bichhu ya kisi zehreeli cheez ka dank nuqsan nahi pohncha sakta (Bahar-e-Shariat wa Muslim Shareef).',
  },
  'subhanallahi-wa-bihamdihi-adada-khalqih': {
    titleRomanUrdu: 'Kaseer nekiyon aur sa\'aat-e-ibadat ke barabar azeem tasbih',
    translationRomanUrdu:
      'Allah Pak hai apni hamd ke sath, Us ki makhlooq ki taadad ke barabar, Us ki apni raza ke mutabiq, Us ke Arsh ke wazan ke barabar, aur Us ke kalimaat ki siyahi ke barabar.',
    virtueRomanUrdu:
      'Ummul Momineen Hazrat Juwairiyah (Razi Allahu Anha) subah ki namaz ke baad zikr kar rahi theen, Rasool Allah ﷺ ne farmaya: Main ne tumhare baad chaar kalimaat teen martaba kahe hain, agar un ka wazan tumhare poore din ke zikr ke sath kiya jaye to yahi bhaari hon ge! (Sahih Muslim).',
  },
  'ayat-al-kursi': {
    titleRomanUrdu: 'Ayat al-Kursi (Shaitan se hifazat ka qila)',
    translationRomanUrdu:
      'Allah hai jis ke siwa koi ma\'bood nahi, Woh aap zinda aur auron ka qaim rakhne wala, na Use oongh aaye na neend, Usi ka hai jo kuch aasmanon mein hai aur jo kuch zameen mein. Kaun hai jo Us ke yahan sifarish kare be Us ke hukm ke. Janta hai jo kuch un ke aage hai aur jo kuch un ke peeche, aur woh nahi paate Us ke ilm mein se magar jitna Woh chahe. Us ki Kursi mein samaye hue hain aasman aur zameen, aur Use bhaari nahi un ki nigehbani, aur Wahi hai buland badai wala. (Kanz-ul-Iman)',
    virtueRomanUrdu:
      'Jo shakhs subah ke waqt parhe ga woh sham tak jinnat wa shayateen ke shar se Allah ki panah mein rahe ga, aur jo sham ke waqt parhe ga woh subah tak mehfooz rahe ga.',
  },
  muawwidhat: {
    titleRomanUrdu: 'Teenon Qul Mubarak (hasad, jaadu aur har waswase ki hatmi shifa)',
    translationRomanUrdu:
      'Tum farmayo: Woh Allah hai ek, Allah be-niyaz hai, na Us ki koi aulaad aur na Woh kisi se paida hua, aur na koi Us ka hamsar hai.\nTum farmayo: Main subah ke Rab ki panah mangta hun, Us ki tamam makhlooq ke shar se, aur andheri raat ke shar se jab woh chha jaye, aur girahon mein phoonkne waliyon ke shar se, aur hasad karne wale ke shar se jab woh hasad kare.\nTum farmayo: Main sab insaanon ke Parwardigaar ki panah mein aaya, sab insaanon ke Badshah, sab insaanon ke Ma\'bood ki, us ke shar se jo dil mein bure khatre daale aur dabak rahe, woh jo logon ke dilon mein waswase daalta hai, jinnon aur insaanon mein se. (Kanz-ul-Iman)',
    virtueRomanUrdu:
      'Rasool Allah ﷺ ne Hazrat Abdullah bin Khubaib (Razi Allahu Anhu) se farmaya: Tum subah aur sham teen teen martaba Qul Huwallahu Ahad aur dono Mu\'awwizatain parh liya karo, yeh tumhein har cheez se kaafi ho jayen gi! (Hisn-e-Hasin)',
  },
  'subhanallahi-wa-bihamdihi-100': {
    titleRomanUrdu: 'Sau (100) martaba tasbih wa tahmeed (gunahon ki bakhshish)',
    translationRomanUrdu: 'Allah Pak hai apni hamd aur tareef ke sath.',
    virtueRomanUrdu:
      'Rasool Allah ﷺ ne farmaya: Jis ne din mein 100 baar "Subhanallahi wa bihamdihi" kaha, us ke gunah mita diye jate hain agarchay samandar ke jhaag ke barabar hon! Aur Qayamat ke din is se afzal amal kisi ka na ho ga siwaye us ke jis ne is jitna ya is se zyada parha ho.',
  },
  'durood-sharif-10': {
    titleRomanUrdu: 'Huzoor Nabi-e-Kareem ﷺ par durood wa salam (shafa\'at ki zamanat)',
    translationRomanUrdu:
      'Aye Allah! Hamare Aaqa wa Maula Hazrat Muhammad ﷺ par aur Un ki Aal par rahmatein, barkatein aur salam nazil farma.',
    virtueRomanUrdu:
      'Rasool Allah ﷺ ne farmaya: Jis ne subah ke waqt Mujh par das martaba aur sham ke waqt Mujh par das martaba durood bheja, Qayamat ke din use Meri shafa\'at haasil ho kar rahe gi. (Fazail-e-Durood Shareef wa Bahar-e-Shariat)',
  },
};
