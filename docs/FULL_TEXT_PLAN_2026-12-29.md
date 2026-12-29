# AMAL OS Library — Full-Text Plan (2026-12-29)

Faisla (Irfan, 2026-12-29): Library ko full text ki taraf le jana hai.
Ye plan inventory + architecture + phases par mabni hai. Koi kitab
"mukammal" nahi kahlayegi jab tak coverage aur hash verify na ho.

## 1. Aaj ki haalat (audit se, measured)
- 151 catalogue entries (130 master + 21 khawateen), full text 0/151,
  33 ke paas in-app text bilkul nahi, per-kitab median 236 Urdu alfaaz.
- 9+ kitabon ke neeche doosri kitab ka text (alias overwrites +
  substring title-matching code mein hai — structural wajah).
- Bukhari "Full Edition" PDF par DEMO watermark; "verified" links mein
  archive.org search pages; provenance hash asal text ka nahi, slug ka hai.
- Chapter data JS bundle mein hai (~1.5 MB route data) aur public/ mein
  duplicate bhi hai. PDFs public/books mein ~0.88 GB deploy ke saath jate hain.
- Ask ka asal evidence sirf 15 passages hai.

## 2. Irfan ka apna source material (inventory, measured)
- RE-INVENTORY 2026-12-29 raat (Irfan: "aur bhi books hain"): recursive
  ginati 166 files, 2.26 GB — 68 PDF, 92 JPG (Stories illustrations),
  1 DOCX, 1 TXT, 4 folders. Pehli ginati (56 files/1.284 GB) ne DI
  subfolder aur Stories production subfolders ko alag rakha tha; asal
  farq yahi hai, nayi classical kitabein zyada nahi nikleen.
- 68 PDF mein se ~23 Stories of Iman ke print/KDP variants hain (ek hi
  apni kitab ke editions), baqi ~45 asal kitab files hain jin mein
  multi-volume aur duplicates shamil hain (Tafsir Madarik 2 copies
  identical size, Jalalayn 3 files).
- Catalogue (ab 144 entries) se match: ~19-20 entries ke source PDF
  maujood hain; ~124 entries ke paas ab bhi koi source file nahi.
- DI subfolder (Dawat-e-Islami booklets, pehli ginati mein chhuta):
  Bahar-e-Shariat jild 1 + hissa 16 (catalogue match), Aulad kay
  Huqooq, Walidain/Zaujain/Asatza kay Huqooq, Faizan-e-Baba Farid,
  Faizan-e-Data Ali Hajveri, Faizan-e-Khwaja Ghareeb Nawaz,
  Tazkira-e-Imam Ahmad Raza, Tazkira Mujaddid-e-Alf-e-Sani — ye 8
  catalogue mein NAHI hain, add karne ke candidates hain.
- Catalogue mein na honay wali aur maujood kitabein (candidates):
  Anwaarul Hadees Roman Urdu (Mufti Jalaluddin Amjadi, 380 pp,
  text layer saaf, lekin "all rights reserved" — permission chahiye),
  Tuhfat al-Qari Sharh Bukhari (118 MB), Bukhari Sharif aur Aqaid-e-
  Ahl-e-Sunnat (96 MB), Tafsir-e-Madarik (Nasafi), Afzal-ul-Siddiqeen,
  Anwaar-e-Ahmadi, Ummahat al-Muminin, Darood o Salam ka Anmol
  Khazana, Nabi ﷺ ki 50 Jame Duain, Peer Kamil (Umera Ahmed novel —
  rights ki wajah se library ke liye mozoon nahi), Stories of Iman
  (apni kitab, rights saaf), Modern Muslim Handbook Workbook (apna).
- Ek benaam PDF 4_5936130297585208615.pdf (71 pp, CamScanner scan,
  text layer nahi) — pehchan baqi, Irfan se poochna hai.
- Downloads root mein loose Islamic kitabein: Aao Deen Seekhein,
  Lets Learn Our Deen (English), Noor-ul-Hidayat, Safar-e-Deen
  Workbook, Tibb-e-Nabawi (2 files) — sab candidates, catalogue mein
  nahi. EPUB koi nahi, zip islamic book mein koi nahi.
- Text-layer sample (nayi files): Anwaarul Hadees saaf text;
  DI booklets scanned (sirf dawateislami.net watermark text);
  benaam PDF CamScanner scan. Zyada tar OCR hi lagega.
- Maujood ahem: Fath al-Qadir (Arabic, mukammal, 143 MB), Sahih Muslim
  (Arabic, 1,473 pp), Bukhari sirf jild 2 (Arabic), Sunan al-Nasa'i
  Urdu 3 jild, Muwatta Malik 3 jild, Jalalayn, Baydawi, Tafsir Kabir
  Urdu tarjuma, Bahar-e-Shariat sirf jild 1 + hissa 16, Jame Ashraf
  Hadith, Hamare Huzoor, Seerat-e-Mustafa English, Madarij Vol.1 English,
  Hisn al-Muslim, Sahaba ki Misali Biwiyan, Khadijah al-Kubra.
- Sample check: 8 mein se 6 PDF scanned images hain (text layer nahi) —
  OCR + proofreading lagegi. Sirf Madarij Vol.1 (English) ka text saaf
  extract hota hai; Hisn al-Muslim ka text layer garbled encoding hai.
- Khawateen ki 21 mein se 17 ke paas source file nahi. Jannati Zewar
  maujood nahi.
- Note: app ke public/books mein pehle se ~0.88 GB PDF hain (29 PDF),
  jin mein kai isi folder se aaye hain; kuch unlinked hain, kuch
  multi-volume dawa sirf jild 1 link karta hai.

## 3. Source strategy aur legality (imaandari se)
- Classical Arabic matn: asal matn public domain hai, lekin digital
  transcription/edition ke rights alag ho sakte hain.
  - OpenITI corpus CC BY-NC-SA 4.0 hai: attribution + share-alike +
    NON-COMMERCIAL. AMAL mein paid plans hain, is liye OpenITI text
    paid app mein seedha istemal licence se takrata hai. Options:
    (a) library hissa hamesha free aur non-commercial rakha jaye aur
    paid features se alag saabit ho, (b) OpenITI se permission li jaye,
    (c) apne PDF/OCR aur public-domain editions se matn banaya jaye.
    Faisla Irfan ka hai; baghair faislay OpenITI text copy nahi hoga.
  - Shamela se seedha copy ki koi wazeh redistribution licence nahi
    mili — link karna theek hai, text utha kar host karna baghair
    permission nahi.
- Urdu tarjumay: mutarjim/publisher ke rights hote hain (aksar zinda
  ya haal ke). Apni kitabein (Stories of Iman waghera) bilkul saaf
  hain. Doosron ke tarjumay host karne se pehle rights ki tasdeeq ya
  permission zaroori hai; DEMO-watermark PDF har haal mein jayega.
- English khulasa layer maujood hai — wo "Khulasa" label ke saath
  rahega, tarjuma nahi kahlayega.
- Har kitab ke record mein rights field asal haalat likhega
  (public domain / permission / sirf link), farzi
  PUBLIC_DOMAIN_CONFIRMED nahi.

## 4. Architecture (Quran pattern ko aage barha kar)
Quran pehle se sahi model hai: per-surah JSON lazy fetch, sirf
metadata bundle mein. Library bhi waisa hoga:
- public/data/library/v1/manifest.json (<150 KB): per kitab badge,
  coverage %, layers, chapter count, alfaaz, version, textHash.
  Library page sirf manifest + metadata load karegi; chapter text
  bundle se niklega (route ~1.1 MB halka).
- Per kitab: toc.json (chapter tree) + chapter chunks JSON, har chunk
  ≤200 KB raw; kitab khulne par fetch, agla chapter prefetch,
  service worker cache; "Kitab download karein" opt-in (Quran
  CACHE_ALL_SURAHS jaisa). Offline sirf download ki hui kitabein.
- Segment model: har segment (hadith/masala/paragraph) ka stable id,
  pageRef (jild, safha), layers: arabic / urdu / english
  (kind: tarjuma ya khulasa) / roman (sirf curated, machine-filled
  kabhi khamoshi se nahi). Reader layer toggle segment alignment par.
- Badges derived, haath se nahi likhe jayenge:
  Mukammal Matn (coverage ≥98% + hash verify) · Juzwi Matn (% ke
  saath) · Muntakhab Asbaaq (maujooda excerpt) · PDF (local/external,
  edition wazeh) · Sirf Taaruf (metadata only) · Quarantine
  (ghalat-text/duplicate, chhupa hua jab tak theek na ho).
- Provenance per kitab: edition (publisher, sheher, saal, muhaqqiq,
  jildain), sourceFile (naam, asal sha256, size, safhaat), textHash
  (normalized text ka), method (manual/OCR/import), OCR confidence,
  rights, version, coverage (chapters maujood/kul, alfaaz).
- Search: in-book per-kitab search shard (normalized token → segment
  ids, text ka ~10-20%); cross-book/Ask server-side API route par
  discipline-sharded index (client par global index nahi jayega).
  Roman Urdu synonym table (sabr→صبر, namaz→صلاة/نماز) Ask ke saath
  shared.
- PDFs object storage (R2, repo mein mirror script maujood hai) par,
  range streaming ke saath; service worker /books PDF cache nahi
  karega (opt-in download ke siwa). Multi-volume har jild alag label.
- Verify script (scripts/library-verify.mjs), prebuild/CI mein fail:
  schema, chunk size, segment id uniqueness, textHash dobara ginna,
  do kitabon ka ek textHash = FAIL (wrong-book isi se pakra jayega),
  coverage vs edition TOC, alfaaz expected range se bahar = flag,
  alias/substring resolution paths par pabandi, external URL asal
  edition page ho search page nahi, bundle budget.
  Output per-kitab report card — yahi progress ka imaandar paimana hai.

## 5. Size/performance andazay (estimates, labelled)
- Text PDF se 50-200 guna chhota hai: 1,473 safhaat ki Sahih Muslim
  scan 45.8 MB hai; us ka Arabic text andazan 3-5 MB JSON, gzip par
  ~1 MB se kam (estimate). 151 kitabon ka kul matn bhi andazan
  chand sau MB se zyada nahi hoga, aur user sirf khuli kitab ke
  chunks load karega — app tez rahegi.
- Search shard text ka 10-20% izafa. Manifest <150 KB.
- 0.88 GB PDF deploy se nikal kar object storage par jayenge.

## 6. Phases
### Phase 0 — Trust fixes (pehle, naya content nahi)
Scope: wrong-book alias/substring paths delete, 9+ ghalat-text
quarantine ya imaandar "excerpt abhi nahi" state, DEMO PDF hatana,
fake verified labels/hashes hatana, excerpt ko "Muntakhab Asbaaq"
label, duplicate titles merge (151 ghat sakta hai — faisla Irfan ka),
manifest + lazy fetch + bundle cut, PDF R2 par + SW fix, verify
script. User ko dikhega: har kitab par sachha badge.
Acceptance: verify script pass, koi duplicate textHash nahi, bundle
budget pass, live check mein badges sahi.

### Phase 1 — Pilot 5-10 kitabein full text, end-to-end
Apne material se pehle, chhoti aur zyada faida wali:
1. Hisn al-Muslim (57 pp; garbled layer — saaf text dobara banana hoga)
2. Arba'in Nawawi (maujooda excerpt sab se qareeb-e-mukammal hai)
3. Hamare Huzoor ﷺ (86 pp, apni shelf ki kitab, OCR chhota)
4. Seerat-e-Tayyibah 350 Sawal o Jawab (apna source maujood)
5. Madarij an-Nubuwwat Vol.1 English (text layer saaf, foran ingest)
6. Sahaba-e-Kiram ki Misali Biwiyan (412 pp, khawateen shelf ko bhi faida)
7. Muwatta Imam Malik jild 1 (hadith core ka namuna, OCR pipeline test)
Har kitab: source scan → OCR (Arabic/Urdu) ya born-digital text →
chapter segmentation → segment layers → proofread sample (har chapter
ke pehle/aakhri safha + random 5% source se milan) → alfaaz edition
range se check → hash + badge Mukammal Matn sirf tab.
Effort drivers: OCR quality (Urdu nastaliq sab se mushkil),
proofreading, segmentation. Ye phase pipeline sabit karega aur
per-safha asal mehnat naap dega — baqi phases ka andaza isi se lagega.

### Phase 2 — Hadith/Fiqh core
Bukhari (jild 2 maujood, baqi source chahiye), Muslim (1,473 pp
maujood), Nasa'i Urdu 3 jild (maujood), Muwatta baqi jildain,
Fath al-Qadir (143 MB maujood), Bahar-e-Shariat (sirf jild 1 + hissa
16 maujood — baqi jildain source/rights faisla). Abu Dawud, Tirmidhi,
Ibn Majah, Musnad Ahmad ke source maujood nahi — source strategy
(§3) ka faisla yahan lazmi hai. Hadith numbering segment id se
bandhi hogi taake Ask hawala exact hadith par deep-link kare.

### Phase 3 — Khawateen 21
17 ke source maujood nahi; Jannati Zewar sameet rights/source pehle.
Sahabiyyat profiles pehle se mazboot hain. Har kitab 49 alfaaz median
se asal matn tak — ye sab se zyada content-mehnat wala phase hai,
is liye pilot pipeline ke baad.

### Phase 4 — Baqi catalogue + Ask corpus growth
Tafsir (Jalalayn/Baydawi/Kabir Urdu maujood), sirah, tazkiyah, baqi
shelves. Ask evidence haath ke 15 passages se nikal kar verified
full-text segments se build-time generate hoga: har result par kitab,
chapter, segment, safha, badge; Roman Urdu synonym layer ke saath
"sabr" jaisay sawal asal matn se match honge. Seerah sawalon ka
jawab sirah matn se aayega, khaali nahi.

## 7. Har phase ke acceptance checks
- Alfaaz count edition ke expected range mein; coverage % TOC se.
- Spot-check: har chapter ka aaghaz/ikhtitam + random segments source
  safha se milan; wrong-book mapping hash check se namumkin.
- Badge sirf verify script se; UI haath ka label nahi dikhayegi.
- Live check: kitab khule, search chale, bookmark segment par ruke,
  offline download kaam kare, bundle budget pass.
- Scholar review alag cheez hai — ye plan use claim nahi karta.

## 8. Irfan ke faislay (kam, wazeh)
1. Source/licence raasta: (a) library hamesha free/non-commercial +
   OpenITI attribution/share-alike, (b) permission ki koshish,
   (c) sirf apna material + public-domain editions (OCR mehnat zyada,
   licence saaf). Paid plans ke saath (a) ki hadd wazeh karni hogi.
2. Urdu tarjumon ke rights: kin kitabon ki permission/tasdeeq aap
   kar sakte hain; baqi sirf link ya khulasa rahen gi.
3. Pilot list (§6 Phase 1) manzoor hai ya tabdeeli?
4. Duplicate titles merge karne hain? (151 ka number ghat jayega,
   lekin har kitab ek baar, sahi text ke saath.)
5. Bahar-e-Shariat/Bukhari ki baqi jildain: source aap dein ge ya
   §3 raastay se aayen gi?

## 9. Jo ye plan nahi karta
- Pirated source se text nahi uthaya jayega.
- OCR text baghair proofread sample ke "mukammal" nahi kahlayega.
- Roman Urdu tarjuma machine se bhar kar curated nahi kahlayega.
- Mobile app is plan se bahar hai (alag codebase, baad mein).

## 10. Pilot status (2026-12-30)
Faisla: apna material + public domain, app/library sadaqah jariyah muft
(paid plans UI se hataye). Pilot report: docs/PILOT_REPORT_2026-12-30.md.
Madarij Vol.1 Juzwi Matn ship (105 chapters, 406 segments, 71,750 alfaaz,
verify PASS). Baqi 6 pilot kitabein scanned/garbled OCR ki wajah se
Muntakhab Asbaaq hi raheen — Urdu nastaliq OCR quality naqabil-e-qabool
thi, garbled matn ship nahi kiya. Arba'in ka PDF folder mein nahi tha.
