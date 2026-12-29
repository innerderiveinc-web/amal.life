# AMAL OS Web — Deep Content Correctness Check (2026-12-29)

Check-only audit (no edits), web only, mobile untouched. All 144 catalogue
entries (123 master + 21 women's), all 116 chapter JSONs, 15 Sahabiyyat
profiles, women's books, introductions and description fields measured at
data level. Prior audit/fixes (`CONTENT_AUDIT_2026-12-29.md`,
`CONTENT_FIXES_2026-12-29.md`) read first; fixed items verified, not
re-reported. **No scholarly verification is claimed** — factual flags are
internal-consistency + bibliographic knowledge, confidence-labelled.

## Jawab mukhtasar: nahi, sab theek nahi hai

Structure saaf hai (koi duplicate text, koi placeholder, fields mukammal),
lekin **details/descriptions mein asal ghaltiyan hain**: ghalat ID par
introductions, mashkook Shamela links, kuch ghalat author, Sahabiyyat mein
3 high-confidence factual ghaltiyan, aur descriptions aksar generic hain.

## 1. Kitabein (144)

### Counts (measured)
- Badge asal: **1 Mukammal / 99 Muntakhab / 44 Sirf Taaruf** (claimed
  100/43 ghalat hai — CANON-FIQ-002 catalogue mein hai hi nahi, Quduri ka
  duplicate hai).
- Chapters: 271 mapped chapters / 101 files. 44 kitabon mein sirf 1
  chapter, 19 mein 2. Field completeness 100% (koi khaali field nahi).
  Median: Arabic matn 68 alfaaz, Urdu 146, English synopsis 21 (summary
  hai, tarjuma nahi), hashiya 18.
- Identical chapter text doosri kitab mein: sirf 1 jaiz pair (Fatihah).
  Galat-kitab text mapped files mein **nahi mila** — purani fix barqarar.
- Truncation/garbled: taqreeban saaf. Sirf 2 jagah: AQD-002 Arabic title
  mein Russian lafz "приобретение", NIS-01 citation mein Bengali digits.

### Worst defects
1. **Introductions sirf 8/144, un mein 4 ghalat ID par:** TAF-001 (Tabari)
   par Ibn Kathir ka taaruf, SIR-001 (Ibn Hisham) par Al-Shifa ka;
   Hidayah/Radd profiles non-catalogue IDs par unreachable. Library
   excerpts 7/144, 2 ghalat ID par (FIQ-002=Quduri, SIR-002=Shifa).
   Master catalogue mein per-book description hai hi nahi — detail page
   14 discipline boilerplate paragraphs mein se ek dikhata hai (13 Hanafi
   kitabon par ek hi text).
2. **Shamela links mashkook:** 71 links mein 36 sequential-ID runs mein
   hain (22756–22763, 21590–21596, 1324–1327 waghera ghair-mutaliqa
   kitabon par) — asal Shamela IDs aise nahi hote; aksar links ghalat
   kitab kholenge (pattern high-confidence, individual live-check nahi).
   Shamela 8461 do kitabon par (Kashshaf al-Qina' + Akhsar al-Mukhtasarat)
   — ek lazmi ghalat. 27 entries ko generic Shamela homepage fallback
   (sari 21 women's sameet — unke apne links detail page istemal nahi
   karta). Archive.org search links 16 master + 13 women's (label ab
   imaandar hai, edition link nahi).
3. **Author ghaltiyan/flags:**
   - **NIS-01 Jannati Zewar author "Abdul Mustafa Azmi" darj hai — asal
     musannif Maulana Ashraf Ali Thanvi hain (high confidence ghalat).**
   - Munajat-e-Maqbool "Classical Scholarly Compilation" (asal Thanvi),
     Ta'lim al-Islam generic (asal Mufti Kifayatullah) — death years
     asal musannifon ke hain, naam chhupa hai.
   - 4/21 women's author unnamed, NIS-17 Al-Muhaddithat = Akram Nadwi
     (link query mein naam hai, author field khaali); NIS-07 joint
     Zarkashi+Suyuti gumrah-kun (asal Zarkashi).
   - Urdu kitabon ke invented Arabic titles (NIS-01/04/05/08/10/11/12/14/
     19/20) — asal Arabic titles nahi (medium-high).
   - Library mapping NIS-04/17/19/21 ke liye author death 1400 AH farzi
     default lagata hai.
   - Baqi mashhoor kitabon ke authors overwhelmingly durust hain.
4. **Women's Arabic layer asal matn nahi:** 36/36 NIS chapters ka
   `arabicMatn` sirf citation string hai ("صحیح البخاری، حدیث رقم ۳") —
   Arabic evidence asal mein 0/36. NIS JSON `verifiedExternalName`
   inflated ("Complete Scan", "Official Research Desk") jabke URL
   archive.org search hai.
5. **Depth:** 15 women's kitabein 33–56 Urdu alfaaz; Radd al-Muhtar
   (12 jild) 134 alfaaz, Bahar-e-Shariat 92, Jalalayn 244. Badge
   imaandar hai, gehraai kitab ke size ke muqable mein intehai kam.
6. **Descriptions generic:** women's description median 22 English alfaaz,
   scholarlyConsensus 10–18 alfaaz generic tareef bina named source;
   chapter notes mein superlative house style (authentic ×29, absolute
   ×20, definitive ×15, "certified/verified" ab bhi notes ke andar).
   Exact duplicate description kahin nahi — text copy-paste nahi, lekin
   tareefi template hai.
7. Legacy `verifiedExternalUrl` fields 116 JSONs mein baqi, 26 jagah
   current links se mukhtalif, kuch ghalat kitab ki taraf. 15 orphan
   chapter files disk par (served nahi). 11 files mein inner workId stale.
8. Edition metadata templated: publisher Dar al-Kutub al-Ilmiyyah 21/123,
   Beirut 45/123 — edition-verified nahi (UI "as catalogued" kehta hai).

## 2. Personalities — Sahabiyyat 15 + others

### Theek hai
- 15/15 profiles, tamam fields maujood; duplicate paragraphs 0, shared
  sentences 0, wrong-person text nahi. Hadith numbers range se bahar
  koi nahi. Canonical 8 authors ke birth/death AH durust. Sirah sources
  7 ke death years durust, shamail reports hawalon ke saath.
- Depth: exhaustive biography Urdu median 295 alfaaz (165–402), English
  median 200 (96–297, Urdu ka ~68% compressed rewrite), Roman median 255.

### Worst defects
1. **3 high-confidence factual ghaltiyan:** Nusaybah ki Yamamah Urdu/Roman
   mein "Daur-e-Farooqi" (asal Abu Bakr ka daur, 11 AH) aur "haath kat
   gaya/severed arm" mubalgha; Sumayyah ke munh mein "Ahad, Ahad!" —
   ye Bilal (r.a.) ka qaul hai.
2. **Roman Urdu aadha wired:** behtar Roman file
   (`sahabiyyat-roman-urdu.ts`, 15/15 tamam fields) import hi nahi hoti
   — dead code. UI doosra inline Roman istemal karta hai; Roman mode mein
   title/kinship/lessons/milestones/endorsements ab bhi English, attributes
   modal mein Urdu script. Missing strings orphaned file mein maujood hain.
3. **Maryam aur Asiyah "15 Sahabiyyat" mein gini gayi hain** — Qur'ani
   misalein hain, Sahabiyyat nahi; label/count ye nahi batata.
4. **"Verbatim" quotes paraphrase hain:** 18/18 endorsements mein scholar
   + kitab hai, page 0/18, Arabic asal 0/18.
5. **Hadith numbers English/Roman mein gayab:** 19 references mein 16
   bina number; numbers sirf Urdu-script fields mein hain.
6. Citation ≠ praise-source 14/15 profiles par; Umm Kulthum/Zaynab
   izar-hadith mismatch (medium-high). Kuch suspect numbers verify
   talab: Bukhari 3679 (Umm Sulaym), Muslim 2505 (Asma, aam tor par
   2545), Mustadrak 3836. Grading bina grader ke naam ke 4 jagah.
7. Dates: death years majority reports ke mutabiq lekin variants kahin
   note nahi (Umm Salamah 59/61/62, Hafsah 41/45 waghera yaqini andaaz
   mein). Fatimah ki paidaish/umr andar hi mutazaad. Attributes Urdu 3
   vs English 4, 10/15 par mismatch; lessons 10/15 par 2 hain lekin UI
   heading "3 Lessons" hardcode hai.
8. Sirah engine: Bukhari/Shamail ko Qur'an ke saath
   "TIER_A_PRIMARY_REVELATION"; Hijrah date EXACT jabke variant record
   khud ikhtilaf batata hai; claim ledger mein "AMAL Scholarly Review
   Committee / APPROVED" bina named reviewer. Ibn Kathir "Basra" (asal
   Busra, Sham), Tahawi "grand-nephew" (asal nephew).

## 3. Descriptions/introductions baqi
- Quran wisdom 40 cards: Ibn Kathir tafseer sirf 3/40, Urdu audio 28/40,
  classification 40/40 ek hi "MUSTAHABB_SUNNAH".
- Ahkam-e-Niswan guide: Roman Urdu sirf 4/12 (kitabon wali parity nahi).
- Smart fiqh finder 14/14 items ka library link ek hi kitab (Hidayah).
- Women's tiers inconsistent (modern NIS-17 TIER_A_CANONICAL, Jannati
  Zewar TIER_C); isOfflineAvailable 21/21 jabke PDF 0/21.

## Natija
Details aur detailed descriptions **mukammal theek nahi hain**. Sab se
pehle theek karne wale: (1) ghalat-ID introductions/excerpts, (2) Shamela
links ki tasdeeq ya hatana, (3) Jannati Zewar author + unnamed authors,
(4) Sahabiyyat ki 3 factual ghaltiyan + Roman file wire karna,
(5) master descriptions boilerplate se asal per-book taaruf.
Scholar review ab bhi pending hai — ye audit uska badal nahi.
