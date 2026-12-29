# AMAL OS Web — Content Fixes (2026-12-29)

Fixes for the gaps in `docs/CONTENT_AUDIT_2026-12-29.md`. Web only
(`~/Downloads/Amal/apps/web`); mobile untouched; no user material deleted;
no new quotes, references or grades invented anywhere below.

## B. Ask corpus

Code-fixed, NOT live-verified (restart web, then re-check Ask live).

### 7. Catalogue snippets no longer pose as evidence; tools never Hawala

- Root cause: `pages/ask.tsx` fallback mapped the local catalogue index
  into evidence fields — book title became "reference", Urdu title became
  "Arabic text", catalogue snippet became the "quote" — so generic blurbs
  (and app tools such as the Tasbih counter) were shown under
  "Hawala / References found".
- Fix: evidence results are now quote-level API results only
  (`AmalApiClient.searchEvidence`, still filtered by
  `isDisplayableEvidence`: empty quote, generic source label,
  zero/negative score and confidence < 0.25 are still rejected — the
  prior round's empty/low-relevance filtering is unchanged and now also
  rejects `TOOL`/`CALCULATOR`/`APP` categories, `tool-*`/`calc-*` ids and
  catalogue-intro items outright).
- Catalogue results are shown in a separate, clearly labelled
  **"Kitab taaruf"** section (`AskCatalogueIntroSection`): dashed amber
  cards, "Kitab taaruf — not a quotation" badge, no quote marks, no
  Hawala/Source label, with a note in all four languages that these are
  library book descriptions, not evidence. App tool/calculator results
  (Tasbih counter, Zakat calculator, prayer/qibla, etc.) are excluded
  from Ask results entirely — a tool is never a hawala.
- If no quote-level evidence is found but classical passages / wisdom
  cards / kitab taaruf are shown above, the empty-evidence note now says
  so honestly instead of implying nothing was found; if nothing at all
  matches, the previous honest empty state remains.

### 8. Roman Urdu keyword layer over existing sourced excerpts

- New pure module `apps/web/src/lib/ask-search.ts`:
  `ROMAN_URDU_KEYWORDS` maps ~90 Roman Urdu terms (sabr, istiqamah,
  namaz/salah, wudu, ghusl, roza/sawm, zakat, hajj, hijrat, seerat/sirah,
  iman, taqwa, shukr, dua, quran, hadith, walidain, rizq, maut, akhirah,
  jannat, jahannam, gunah, tauba, khushu, taharah, niyyah, ikhlas,
  tawakkul, huqooq, sadqa, masjid, jummah, ramzan, nikah, miras, riba,
  qarz, yateem, gheebat, ghussa, hasad, shirk, tawheed, sunnah, sahaba,
  zikr/tasbih, durood, barkat, ghazwat, miraj, wiladat, wafat, qabar,
  qayamat, etc.) to the English / transliteration / Urdu-Arabic script
  terms that actually occur in the in-app corpus. Roman Urdu question
  words (kab, hui, kaise, kahan, batao, …) are stop words.
- Applied in all three Ask matchers, over existing attributed material
  only — **no seed passages, quotes, references or grades were added**;
  the 15 backend seed passages remain the quote-level evidence set, and
  the classical chapter excerpts (315 chapters) + wisdom cards are now
  reachable from Roman Urdu questions:
  - `lib/classical-rag-engine.ts`: each query token matches through its
    expanded variants in chapter titles (EN/UR/AR), English synopsis,
    Urdu translation and Arabic matn; discipline match counts
    (seerat → SIRAH, hadith → HADITH); book-title/author match remains a
    boost only and cannot surface a chapter by itself; matched-token and
    score thresholds kept (score ≥ 20). Duplicate chapter text stored
    under two catalogue titles (audit: Al-Mughni/Umdat etc.) is now
    deduplicated — shown once, under the higher-ranked title, never as
    two separate references. The underlying duplicate data files are
    unchanged (library-side fix is a separate item).
  - Wisdom-card matcher in `pages/ask.tsx`: expanded variants + theme
    synonyms extended (istiqamah/steadfastness → TAWAKKUL theme). Cards
    remain labelled general reflection, not evidence.
  - Catalogue ("Kitab taaruf") search: Roman tokens search the
    whole-phrase catalogue index through their expansions.
  - Seed-evidence API: if a Roman Urdu query returns no displayable
    evidence, it is retried once with its English expansion
    (e.g. "Sabr aur Istiqamah" → "patience steadfastness").
- Seerah/hijrat: genuine in-app sirah content exists and now matches —
  "Hijrat e Madina kab hui" finds *Seerat-e-Tayyibah Par 350 Sawal o
  Jawab*, Part 2 (Hijrah to Madinah chapter, Urdu Q&A text with Ghar-e-Thawr
  etc.). Note honestly: the Ar-Raheeq al-Makhtum excerpt in-app is only
  the birth/childhood chapter and Madarij-un-Nubuwwah excerpts contain no
  hijrat chapter, so hijrat answers rest on the 350 Q&A excerpt until
  more sirah text is added (content writing, not code).

### Files changed (web only)

- `apps/web/src/lib/ask-search.ts` (new)
- `apps/web/src/lib/classical-rag-engine.ts`
- `apps/web/src/components/ask/AskEvidenceResultsSection.tsx`
  (`isDisplayableEvidence` moved to `ask-search.ts` and re-exported;
  new `AskCatalogueIntroSection`)
- `apps/web/src/pages/ask.tsx`
- `docs/CONTENT_FIXES_2026-12-29.md` (this section)

Shared packages (`@amal/amal-engine` universal search, backend seeds)
and mobile were not edited; tool exclusion and labelling happen in the
web Ask page.

### Tests (VM, extracted logic + real in-app sample data)

Ran the edited `classical-rag-engine.ts` + `ask-search.ts` +
`UniversalSearchEngine` against real chapter JSONs from the Mac
(Ar-Raheeq, Madarij, 350 Q&A, Arba'in Nawawi, Mukhtasar al-Quduri),
the real wisdom-card data and the real catalogue index — 17/17 checks
passed:

- "Sabr aur Istiqamah" → 2 classical passages (Arba'in Nawawi Parts 4–5,
  steadfastness/صبر in the actual text) + wisdom-card hit.
- "Hijrat e Madina kab hui" → top match 350 Q&A Part 2 (Hijrah chapter).
- "Wudu aur Taharah" → Quduri Chapter 1 Kitab al-Taharah; kitab taaruf
  shows Quduri/Nur al-Idah introductions, labelled as taaruf.
- "Seerat e Tayyibah" → sirah chapters via discipline + title match.
- Obscure/tool queries ("tasbih counter xyzqq", "zakat calculator") →
  no tool/calculator in taaruf, and the old Tasbih-as-evidence mapping
  is rejected by `isDisplayableEvidence`; catalogue snippets, empty
  quotes, generic sources, low confidence and zero score also rejected;
  a genuine quote-level item is accepted.
- Duplicate chapter text under two titles → shown once.
- Bun transpile pass on all 4 edited/created source files; edits read
  back from the Mac byte-identical. No full `tsc`/Next build and no live
  (localhost:3005) verification — restart web and re-check Ask live:
  sabr, hijrat, wudu, an obscure query, and that no Tasbih/tool card
  appears as Hawala.

## C2. Hajj/Sirah/Duas/Calendar

### 11. Hajj (`packages/amal-engine/src/offline-resilience-engine.ts`, `apps/web/src/pages/hajj.tsx`)
- Stages 6 → 9: added UMRAH, WADA (Tawaf al-Wada) and MADINAH (ziyarat)
  summary sections with actions, mistakes-to-avoid and school-difference
  notes; honest generic attribution, no invented hadith numbers.
- All 9 stage duas now carry transliteration + English meaning + Roman
  Urdu meaning (was 0/6 transliteration, 0/6 English); the Hajj page
  displays transliteration and meaning (Roman Urdu meaning in Roman mode).
- Audio fallback fixed: the silent Talbiyah-MP3 fallback is removed; a
  play button renders only when that dua's own audioUrl exists, otherwise
  a disabled "Audio not available for this dua" button. The Arafah dua's
  wrong audio (Ayat al-Kursi MP3, 002255) was removed. Correct audio
  remains for 3/9 duas (Talbiyah, Tawaf Rabbana, Sa'i Safa verse).
- Added an 8-item Hajj/Umrah travel checklist (checkboxes), fully in
  English/Urdu/Arabic/Roman Urdu, so Roman mode shows Roman Urdu.

### 12. Sirah (`packages/amal-engine/src/sirah-shamail-engine.ts`, `apps/web/src/pages/sirah.tsx`, `apps/web/src/pages/library.tsx`)
- Variants tab wired to real data: new `listReportVariants()` on the
  engine; the page no longer hard-codes `setVariants([])`. The corpus
  holds 1 variant record (Hijrah arrival-date difference).
- Events 10 → 16: the 3 empty eras filled with 2 summary events each —
  Pre-Prophetic (Birth/Nursing; Hilf al-Fudul, trade & marriage to
  Khadijah), Persecution & Boycott (Abyssinia migration; Boycott in
  Shi'b Abi Talib), Madinah Early Community (Masjid al-Nabawi & Adhan;
  Muwakhat & Charter of Madinah). General attribution to Sirat Ibn
  Hisham / Ar-Raheeq al-Makhtum, no invented exact references, dates
  marked approximate, review_status SCHOLAR_REVIEW (not claimed verified).
- "350 Q&A" relabelled to actual content on the surfaces touched: Sirah
  page now reads "Sirah Questions & Answers — Excerpt (in-app: 2
  chapters, 5 sample questions)"; library display title for
  CANON-SIRAH-350-QA overridden to the same honest label; chapter JSON
  external name (src + public copies) relabelled likewise. The linked
  PDF is no longer claimed "Full".

### 13. Duas (`apps/web/src/data/duas-data.ts` new, `packages/amal-engine/src/daily-knowledge-engine.ts`, `apps/web/src/components/sisters/SistersDuasTab.tsx`)
- One consolidated source: `ALL_DUAS` in `data/duas-data.ts` maps the 5
  silos (adhkar 12, family 10, daily 12, Hajj 9, tasbih 7 = 50 entries)
  into one shape and de-duplicates by Arabic text → 40 unique duas
  (verified by bundling the real data). SistersDuasTab now imports its
  family duas through this source and renders a collapsible "All Duas
  in AMAL (40)" list from `ALL_DUAS`.
- Ayat al-Kursi completed in the daily corpus: full Arabic (2:255) with
  the existing Kanz-ul-Iman Urdu and English translation layers (was
  truncated to the first clause). The adhkar copy was already complete.
- Daily rotation 5 → 12 duas, expanded using existing AMAL duas
  (Sayyid al-Istighfar, Bismillahilladhi, Subhan-Allah adada khalqih,
  Audhu bi-kalimatillah, Raditu billahi, and 2 family Quranic duas);
  selection now rotates by day within each time slot instead of always
  returning the first match (morning pool: 4 distinct over 60 days).

### 14. Calendar (`packages/amal-engine/src/hijri-fasting-engine.ts`, `apps/web/src/pages/calendar.tsx`)
- Islamic events data added: 12 events (Islamic New Year; Tasu'a/Ashura
  9-10 Muharram; Mawlid 12 Rabi al-Awwal with scholarly-difference note;
  Isra & Mi'raj 27 Rajab and Shab-e-Barat 15 Sha'ban with
  date/observance-difference notes; Ramadan start; Laylat al-Qadr odd
  nights 21/23/25/27/29 note; Eid al-Fitr; Six Fasts of Shawwal; Day of
  Arafah; Eid al-Adha; Days of Tashriq). All labelled moon-sighting
  dependent; `getEventsForDate()` applies the same Ru'yat-e-Hilal offset
  as the displayed Hijri date.
- Calendar UI shows events for the selected date plus an all-events
  list with Hijri dates, moon-sighting labels and difference notes.
- Shawwal-6 rule implemented in `evaluateFasting()` (any day of Shawwal
  after Eid al-Fitr; general Sahih Muslim attribution, no invented
  number). Verified: 3 Shawwal evaluates as a Shawwal-six fast day.
- 2 corrupted strings fixed: replacement characters in the Eid al-Fitr
  Arabic name, and mixed-script "مسnoon" in Monday/Thursday Urdu names.
  Calendar meta description no longer claims Urs content.

### Verification (C2)
- esbuild transpile pass on all 9 edited/created source files; runtime
  checks on the transpiled engines: Hajj 9 stages/9 duas all with
  transliteration+meaning, audio only on the 3 correct duas; calendar
  12 events, Shawwal rule and Laylat al-Qadr event firing, offset
  applied; daily corpus 12 duas with full Ayat al-Kursi; ALL_DUAS = 40
  unique (12 adhkar + 10 family + 4 daily-only + 8 Hajj-only + 6
  tasbih-only after de-duplication). Sirah period counts: every era
  now has 1-3 events (16 total). Edits read back from the Mac.
- Engine `dist/*.js` for the 4 edited engines regenerated (esbuild CJS)
  and matching `dist/*.d.ts` declarations updated, since the web app
  consumes `@amal/amal-engine` from dist and the restart script does
  not rebuild packages. A proper package build (`tsc`) would overwrite
  these with equivalent output.
- Not done / still open: no live localhost:3005 visual check (restart
  web first); correct audio still missing for 6/9 Hajj duas (disabled
  honestly); Sirah new events are summary-level and pending scholar
  review; the linked Sirah Q&A PDF contents were not verified; Mawlid/
  Isra/Shab-e-Barat notes record the difference without settling it.

## C1. Adhkar/Journeys/Sahabiyyat/Quran labels

Roman Urdu tarjumay maujooda Urdu/English matn ke wafadar renderings hain;
koi nayi hadith number, hawala ya grading nahi jodi gayi, aur kisi kitab
ka asal matn nahi banaya gaya. Tarjumay alag overlay data files mein hain
(`apps/web/src/data/*-roman-urdu.ts`) aur asal data files unhein merge
karti hain, taake har maujooda consumer ko naye fields mil jayein.

### 9. Adhkar + Tasbih

- Adhkar Roman Urdu mafhoom + fazilat + unwaan: **12/12**
  (`adhkar-roman-urdu.ts`, merge in `adhkar-data.ts`). Roman mode mein
  card ab "Tarjuma wa Mafhoom (Roman Urdu)" box dikhata hai; purana
  "Roman Urdu tarjuma dastiyab nahi" label hata diya gaya
  (`AdhkarCard.tsx`).
- Tasbih Roman Urdu mafhoom + fazilat: **7/7**
  (`packages/amal-engine/src/masnoon-tasbih-engine.ts`; `dist/` JS +
  d.ts haath se mirror kiye gaye kyunke web `@amal/amal-engine` ke dist
  se import karta hai — package rebuild par source maps bhi tajdeed ho
  jayenge). Roman mode mein `pages/tasbih.tsx` ab Roman mafhoom/fazilat
  dikhata hai.
- Adhkar set 12 par hi rakha gaya, barhaya nahi gaya: app data mein
  pehle se hawala-shuda koi izafi mashhoor set nahi mila jisay baghair
  naya hawala gharay joda ja sakay.
- Note: sham ke adhkar ki Urdu fazilat mein source data mein kharab
  (replacement) characters thay; Roman rendering mein "pur-sukoon
  neend" likha gaya hai. Source Urdu ki islah baqi hai.

### 10. Journeys

- Roman Urdu unwaan + tafseel: **9/9 journeys**; rozana unwaan, amal,
  reflection aur phase naam/focus: **145/145 din**
  (`journey-roman-urdu.ts`, merge in `journey-templates-data.ts`).
  Roman mode mein `JourneyDailyActionCard.tsx` Roman matn dikhata hai.
- Dalail (evidence) ke iqtebasat aur hawalay bilkul waisay hi rakhe
  gaye jaisay source mein thay (English); koi naya hawala/grading nahi.
- Note: Salah journey din 19 ka unwaan 33-33-34 kehta hai jabke source
  amal mein Allahu Akbar 33 martaba hai; tarjumay mein source ki 33 hi
  rakhi gayi — is ikhtilaf ka faisla scholar review par hai.

### 15. Sahabiyyat + khawateen ki kitabein

- Sahabiyyat Roman Urdu body: **15/15 profiles** — unwaan, nisbat,
  mukhtasar + mufassal sawanih ke tamam paragraph, nasab, farman-e-
  Rasool ﷺ ka tarjuma, numayan sifaat, rozana asbaaq, tamam milestones
  aur ulama ke aqwal (`sahabiyyat-roman-urdu.ts`, merge in
  `sahabiyyat-detailed-biographies.ts`). Hawalay/citations nahi badlay.
  Roman mode: `SistersSahabiyyatTab.tsx` aur
  `SistersSahabiyyahDetailModal.tsx` tamam hisson mein Roman dikhatay
  hain.
- Khawateen ki kitabein: **21/21 kitabon** ke unwaan/tafseel aur
  **36/36 abwaab** ke unwaan, khulasa aur key takeaways Roman Urdu mein
  (`women-roman-urdu.ts`, merge in `women-sanctuary-data.ts`) —
  maujooda Urdu khulason ka tarjuma hai, kitab ka matn nahi banaya gaya.
- Khulasa labelling: chapter reader mein Roman/English box ab saaf
  "Khulasa … kitab ka asal matn nahi / not the book's own text" kehta
  hai, Urdu matn ke oopar "Urdu Khulasa (mukammal kitab ka matn nahi)"
  label hai, aur book index mein har chapter ke khulasay se pehle
  "Khulasa:" prefix hai (`SistersChapterReaderView.tsx`,
  `SistersBookIndexView.tsx`). Roman mode mein index/reader Roman
  unwaan, tafseel, khulasa aur takeaways dikhatay hain (pehle Roman
  mode mein English summary aata tha).
- Note: CANON-NIS-08 ki tafseel Surah An-Noor ki 17 aayaat kehti hai
  jabke usi ke chapter khulasay mein 10 aayaat hain; dono waisay hi
  tarjuma kiye gaye — islah ka faisla baqi hai.
- In-app matn ab bhi khulasa satah ka hai; mukammal kitab ka matn
  FULL_TEXT_PLAN ke tehat alag kaam hai (is task mein woh file nahi
  chheri gayi, `content-counts.ts` bhi nahi).

### 16. Quran Roman Urdu — imandari labels

- Koi mukammal Roman tarjuma nahi banaya gaya. Curated Roman Urdu
  tarjuma (Kanz-ul-Iman) ab bhi sirf **84/6,236 aayaat** ka hai;
  `quran-roman-urdu.ts` mein header wazahat aur
  `ROMAN_URDU_TARJUMA_AYAH_COUNT` / `QURAN_TOTAL_AYAHS` /
  `hasRomanUrduTarjuma()` joday gaye.
- Transliteration har jagah "Talaffuz (Transliteration — tarjuma
  nahi)" labelled hai; tarjuma box "Roman Urdu Tarjuma (Kanz-ul-Iman)"
  hai (`AyahScrollView.tsx`, `AyahFocusModeView.tsx`).
- Jis aayat ka Roman tarjuma maujood nahi, Roman display on honay par
  wazeh note aata hai: tarjuma abhi dastiyab nahi (84/6,236), oopar
  wala Roman matn sirf talaffuz hai. Reader header ke Roman toggle par
  bhi yehi wazahat title/aria-label mein hai
  (`SurahReaderHeader.tsx`).

### Verification (C1)

- Tamam nayi/badli hui TS/TSX files transpile-check pass (bun build
  --no-bundle), dist JS `node --check` pass.
- Runtime coverage check (merged data): adhkar 12/12, tasbih 7/7,
  journeys 9/9 aur din 145/145, Sahabiyyat 15/15, khawateen 21/21
  kitabein aur 36/36 abwaab, Quran curated Roman tarjuma 84.
- Mac se read-back: overlay + UI files byte-identical mili; AdhkarCard
  mein "dastiyab nahi" label 0 martaba.
- Not done / still open: live localhost Roman-mode visual check baqi
  hai (web restart/reload ke baad); Quran Roman tarjuma 84/6,236 hi hai
  (jaali mukammal tarjuma jaan boojh kar nahi banaya); journeys ke
  dalail iqtebasat English mein hain; tasbih dist source maps package
  rebuild par tajdeed hongay; oopar note kiye gaye teen source
  ikhtilaf/kharabi scholar/owner faislay ke muntazir hain.

## A. Trust fixes

Web library only (`apps/web`, `packages/evidence`); mobile untouched.
No material files deleted: wrong/duplicate in-app mappings and links were
removed/unpublished, files remain on disk. No full text imported.

### 1. Wrong-book texts — done
- Unmapped 9 wrong-book chapter mappings so no book displays another's
  text: Nur al-Idah (was Maraqi al-Falah), Al-Mughni (Umdat al-Fiqh),
  Al-Mudawwanah (Matn Ibn Ashir), Al-Rawd al-Unuf (Sirat-e-Mustafa),
  Dala'il al-Nubuwwah (Ar-Raheeq al-Makhtum), Al-Ghuniyah (Bidayat
  al-Hidayah), Al-Risalah al-Qushayriyyah (Ayyuhal Walad), Sirat Ibn
  Hisham (Shama'il), Risalah al-Qayrawaniyyah (Muwatta excerpt). Genuine
  owners keep their text. These 9 now show "Sirf Taaruf — muntakhab
  asbaaq jald" with correct metadata.
- Removed the alias-overwrite block in `data/chapters/index.ts` and the
  title-substring alias matching in `getBookChapters()` (exact work_id
  only), which caused Tafsir al-Qurtubi→Quran chapters, Mafatih
  al-Ghayb→Futuh al-Ghayb, Al-Bahr al-Ra'iq→Kanz al-Daqaiq. Chapter
  index keys 116 → 101.
- `fetchBookChapters()` gated to bundled IDs with workId match; the 15
  public `public/data/chapters/<ID>.json` copies (9 wrong-book + 6
  merged duplicates) overwritten with honest empty stubs so direct URLs
  no longer serve wrong text. Src chapter JSON material files not deleted.
- Ask RAG (`lib/classical-rag-engine.ts`) skips entries with no catalogue
  metadata, so unmapped/merged texts cannot surface as references.

### 2. DEMO / stub PDFs — done (unpublished, not deleted)
- Sahih al-Bukhari entry no longer links/embeds the 113 MB
  `tuhfat-al-qari-sharh-bukhari.pdf` (DEMO-watermarked per audit). File
  remains on disk in `public/books/`, unlinked.
- Unlinked 8 stub placeholder PDFs (27–106 bytes) that were presented as
  complete scans with MB sizes: seerate-mustafa-english,
  madarij-un-nubuwwat-vol1, sahaba-ki-misali-biwiyan,
  hamare-huzoor-sallallahu-alayhi-wasallam, seerat-350-sawal-jawab,
  mawlid-ibn-kathir, sahihayn-muntakhab-ahadith-hifz, jame-ashraf-hadith
  (incl. women's NIS-13/NIS-21 pdfUrl). Real larger files with similar
  names remain on disk unlinked pending owner rights/DEMO check — not
  remapped.
- Removed wrong cross-book PDF aliases in `getLocalPdfForWork()` (exact
  ID only). 12 real bundled PDFs remain mapped with disk-verified sizes;
  Sunan al-Nasa'i and Muwatta relabelled "Jild 1" with correct sizes
  (were claimed complete multi-volume).
- Reader no longer auto-embeds Archive.org title-search results (could
  be a wrong/DEMO edition); Sisters book view no longer iframes external
  archive/search URLs. External links open in a new tab, labelled
  not AMAL-verified.

### 3. Verification theatre — done, with noted partials
- Removed label-hashes shown as hashes: corpus `provenance_sha256`
  (title-slug hash) field + all values (src + dist + d.ts), women's
  `verificationHash` ×21, Sahabiyyat `sanadVerificationHash` ×15,
  Copy-SHA button, reader SHA line, Evidence Passport SHA line,
  deterministic label-hash generator. (`verificationHash: ''` remains as
  an empty type field in the authenticity report for compatibility;
  never displayed.)
- Archive.org search pages relabelled "Archive.org par talash (external
  search — kisi makhsoos edition ka link nahi)"; `getVerifiedSourceUrl`
  → `getExternalSourceUrl` with honest fallback; wrong-book external
  links replaced with labelled searches for the actual title.
- Whole-book SAHIH/MUTAWATIR/HASAN grades removed (women's `sanadGrade`
  ×21, grade badge, fabricated sisters report `grading:'SAHIH',
  isVerifiedAuthentic:true`). Sanad modal is now "Source Attribution
  Note", no certificate/guarantee wording.
- 6-entry name-only registry: now matches only exact key phrase or
  book-name + specific hadith number; fallback honestly not verified.
- Pilot catalogue: all `s3://amal-verified-corpus` URIs, fabricated
  `expectedSha256`, PUBLISHED/TEXT_VERIFIED statuses, invented coverage
  percents and fake merkle root removed → PLANNED / ACQUISITION_PENDING
  planning catalogue (src + dist).
- "200% AUTHENTIC" not found in library surfaces searched;
  "ZERO FABRICATION/ZERO FABRICATED" headers removed where found.
- Invented generic authorship/publisher/muhaqqiq/rights in women's
  mapping and corpus → "Not recorded in catalogue".
- Partial: Shamela/external book IDs in the external-link map were not
  individually verified (map relabelled not AMAL-verified); chapter JSON
  files still contain legacy `verifiedExternalUrl/Name` field names in
  data (not displayed; type marks them deprecated); corpus
  `rights_status: 'PUBLIC_DOMAIN_CONFIRMED'` values remain in data
  (not displayed) pending a rights review.

### 4. Honest labelling — done
- Per-book badge by actual state on cards/detail/sidebar:
  Mukammal Matn (1: Quran, 114 Surahs) / Muntakhab Asbaaq (100) /
  Sirf Taaruf (43). Total 144.
- "151 Kitabein" → truthful catalogue wording via
  `lib/content-counts.ts` single source (123 + 21 = 144 catalogue
  entries, not complete books) on home, footer, About, Library,
  Sisters and menu/navigation surfaces.
- Women's summaries renamed `fullTextUrdu` → `khulasaUrdu` and labelled
  khulasa in the reader; women's books labelled muntakhab asbaaq /
  khulasa, not complete texts.

### 5. Duplicate titles merged — done; new total 144
- Merged 7 duplicate entries into one entry each (master 130 → 123,
  women 21, total 151 → **144**, Sisters shelf 22 → 21): Radd al-Muhtar,
  Zad al-Mustaqni', Risalah al-Qayrawaniyyah, Madarij al-Nubuwwah,
  Sahaba-e-Kiram Ki Misali Biwiyan (→ NIS-21), Fatawa Razawiyyah
  (→ NIS-03, still on Hanafi + Sisters shelves), Al-Bidayah wan-Nihayah
  (one entry, `also_on_shelves: ['ISLAMIC_HISTORY']` + catalogue note;
  discipline filter honours extra shelves).
- Al-Ashbah wa al-Naza'ir Hanafi/Shafi'i kept as two distinct works.
  Bahar-e-Shariat master vs women's selection and Sirat-e-Mustafa vs
  English edition not merged (distinct selections/editions).
- Category-overlap note corrected: shelf counts exceed total because
  entries sit on multiple shelves; Sisters shelf is 21.

### 6. Library search — done
- Relevance scoring: exact/prefix title > title-contains (shorter title
  wins, so "Bukhari" returns Sahih al-Bukhari before Fath al-Bari /
  Nuzhat-ul-Qari) > title tokens > author > publisher/editor/id >
  chapter-content-only last. Deduped by work_id and normalized
  title+author. Verified by simulation on catalogue titles.

### Files changed (web + evidence package only)
- Pages: `apps/web/src/pages/library.tsx`, `sisters.tsx`
- Library UI: `components/library/LibraryBookCard.tsx`,
  `LibraryClassicalBookReaderView.tsx`, `LibraryReaderModal.tsx`,
  `LibrarySidebar.tsx`, `LibraryWorkDetail.tsx`
- Sisters UI: `components/sisters/SistersBookCardGrid.tsx`,
  `SistersBookIndexView.tsx`, `SistersChapterReaderView.tsx`,
  `SistersHeader.tsx`, `SistersSahabiyyahDetailModal.tsx`,
  `SistersSahabiyyatTab.tsx`; `components/authenticity/SanadVerificationModal.tsx`
- Counts surfaces: `lib/content-counts.ts`, `lib/classical-library-count.ts`,
  `components/navigation/navigation-items.ts`,
  `components/footer/FooterNavigationGrid.tsx`, `FooterTrustBanner.tsx`,
  `components/home/SacredPillarsMatrix.tsx`, `EvidencePassportModal.tsx`,
  `components/about/AboutHeroBanner.tsx`, `AboutSovereignPillars.tsx`
- Data/lib: `data/chapters/index.ts`, `data/classical-chapters-data.ts`,
  `data/classical-chapters-types.ts`, `data/women-sanctuary-data.ts`,
  `data/sahabiyyat-detailed-biographies.ts`,
  `lib/authenticity-pipeline.ts`, `lib/classical-rag-engine.ts`
- Evidence: `packages/evidence/src/corpus/wave1|wave2|wave3|treasures-*.ts`,
  `src/catalogue/pilot-source-catalogue.ts`, and matching `dist/` JS +
  wave1 `.d.ts` (runtime uses dist)
- Public stubs: 15 files under `apps/web/public/data/chapters/`
- This section in `docs/CONTENT_FIXES_2026-12-29.md`
  (`docs/FULL_TEXT_PLAN_2026-12-29.md` not edited)

### Verification
- All edited TS/TSX transpile-checked locally (bun), dist JS checked;
  assertions: master 123 (31+22+23+47), women 21, total 144, chapter
  keys 101, no provenance/sanadGrade/fullTextUrdu/s3/ZERO FABRICATION/
  tuhfat/stub-PDF links in edited files; search simulation ranks
  Sahih al-Bukhari first for "Bukhari".
- NOT live-verified: restart is Irfan's one-click
  `~/Desktop/AMAL-Web-Restart.command` (or
  `bash ~/Downloads/Amal/AMAL-Web-Restart.command`), then check
  localhost:3005 library/sisters/search. Scholar review still pending;
  external edition links and PDF rights need owner/scholar check.

## Leftover fix (2026-12-29 late) — library search spam + Sahabiyyat Roman body

Live check ke baad do cheezein baqi theen, dono code mein theek:

1. **Library search "Bukhari" spam:** Wajah do theen — (a) chapter-content-only matches (score 100) ghair-mutaliqa kitabein la rahe thay jin ke chapter mein Bukhari ka hawala tha (Sirat-e-Khadijah, Tafsir al-Qurtubi waghera); (b) shelf view mein ek kitab kai shelves par dobara aa rahi thi. Fix: jab query title/author/publisher se match kare (score >= 300) to content-only matches drop; search mein dedupe sirf normalized title par (ek kitab, ek result); shelf view search ke dauran har kitab sirf pehli shelf par, saaray results visible (3-wali limit search mein nahi). Search placeholder imaandar aur har language mein: "Kitab ke naam ya musannif se talash karein" — verified/mustanad dawa nahi.
2. **Sahabiyyat Roman body:** Asal wajah — Roman biography data mein tha hi nahi (sirf Urdu/English fields thay), modal Roman mode mein English par gir raha tha. Ab 15/15 profiles ke liye `biographyRomanUrdu`, `lineageAndBackgroundRomanUrdu`, `propheticPraiseHadithRomanUrdu`, `exhaustiveBiographyRomanUrdu` asal Roman Urdu tarjumay ke saath data mein hain (paragraph counts English se match, verify kiya), interface mein fields jode, modal Roman mode mein Roman, EN mein English, Urdu/Arabic mein Urdu dikhata hai.

Files: `apps/web/src/pages/library.tsx`, `components/library/LibraryBookshelfView.tsx`, `components/sisters/SistersSahabiyyahDetailModal.tsx`, `data/women-sanctuary-data.ts`, `data/sahabiyyat-detailed-biographies.ts`. Bun transpile pass, Mac se read-back confirm. Live verify restart ke baad: Desktop `AMAL-Web-Restart.command`, phir library mein "Bukhari" search aur Roman mode mein koi Sahabiyyah profile.

## Leftover fix 2 (2026-12-29 late) — Sahabiyyat listing cards Roman Urdu

Detail modal Roman Urdu ho gaya tha lekin Sisters listing cards par body text Roman mode mein abhi bhi English tha ("She was a wealthy and respected merchant of Makkah...") — card `biographyEnglish` par gir raha tha. Fix `components/sisters/SistersSahabiyyatTab.tsx` mein: card biography ab Roman mode mein `biographyRomanUrdu` (15/15 profiles mein maujood, data verify kiya), EN mein English, Urdu/Arabic mein Urdu; card par hadith tarjuma bhi Roman mode mein `propheticPraiseHadithRomanUrdu` se; search bhi Roman biography match karta hai. Bun transpile pass, Mac se read-back confirm. Live verify restart ke baad: Desktop `AMAL-Web-Restart.command`, phir Roman mode mein Sisters → Sahabiyyat cards.

## Deep-check round (2026-12-29 late) — books + personalities details

Source: `CONTENT_DEEP_CHECK_2026-12-29.md`. Web only; scholar review still pending.

### Books
- Per-book introductions for all 144 entries (`data/book-introductions.ts`,
  `descriptionEnglish`/`descriptionRomanUrdu`, `getBookIntroduction`);
  wrong-ID introductions/excerpts remapped (Tabari/Ibn Kathir, Ibn Hisham/Shifa,
  Hidayah, Radd, Quduri). Ibn Kathir Busra, Tahawi nephew corrected.
  Detail page prefers per-book description; discipline boilerplate is labelled
  generic fallback only.
- Shamela: 0 verified, all 71 unverified deep links replaced with honest
  external-search links; 144/144 external-link coverage, no homepage fallback.
  Legacy `verifiedExternal*` stripped at data layer (`data/chapter-sanitize.ts`);
  raw keys remain inert in ~112 chapter JSONs on disk (mass raw cleanup pending).
- Authors: Jannati Zewar/Munajat-e-Maqbool = Thanvi (derived-khulasa labelled),
  Ta'lim al-Islam = Mufti Kifayatullah, Al-Muhaddithat = Akram Nadwi,
  NIS-07 = Zarkashi only, unknown authors honest, invented Arabic titles for
  Urdu books removed, farzi 1400 AH removed (`authorDeathHijri: number|null`,
  library mapping uses it; 0 = living/not recorded).
- Women's citation-string "Arabic matn" relabelled Hawala (citation);
  Bengali digits fixed; AQD-002 Russian word removed; script scan clean.
- Bahar-e-Shariat/Jannati Zewar chapter titles distinct; non-book body text
  labelled muntakhab hawala / derived khulasa.
- Badge truth derived: **1 Mukammal Matn / 99 Muntakhab Asbaaq / 44 Sirf Taaruf**
  (total 144) on home/footer/library/About/menu; cards/detail show chapter count.

### Personalities (13 Sahabiyyat + 2 Qur'ani Misalein)
- Nusaybah Yamamah = Khilafat-e-Siddiqui 11 AH, severed-arm exaggeration removed;
  Sumayyah "Ahad, Ahad" misattribution removed (Bilal r.a.); Asiyah title fixed.
- `sahabiyyat-roman-urdu.ts` wired live (was dead code): Roman mode 15/15
  title/kinship/bio/lessons/milestones/endorsements/attributes Roman Urdu.
- Maryam/Asiyah labelled Qur'ani misalein everywhere: "13 Sahabiyyat + 2
  Qur'ani Misalein"; `profileCategory` in data.
- Verbatim claims removed: 18 endorsements labelled khulasa/paraphrase;
  hadith numbers present in English/Roman fields.
- Death-year variants noted (Umm Salamah 59/61/62, Hafsah 41/45, Fatimah
  birth/age); attributes aligned 4/4/4; lessons heading dynamic.
- Weak citations: Umm Kulthum Bukhari 1285 replaced (Tabarani/Majma, darja
  mukhtalif-fih); Zaynab/Ruqayyah grading notes; suspect numbers labelled
  "hawala tasdeeq talab"; graders named where known.
- Sirah engine: Bukhari/Shamail tiers honest (not primary revelation),
  Hijrah date DISPUTED, claim ledger PENDING scholar review.

### Remaining
- Restart/rebuild + live visual check (Desktop AMAL-Web-Restart.command).
- Scholar review pending; full-text plan separate; introductions Urdu-script/
  Arabic translation pending; raw legacy keys in chapter JSONs inert;
  depth unchanged (44 Sirf Taaruf) but now visibly labelled.

## Candidate additions (2026-12-29 late) — 23 books added to catalogue

User: "Candidates catalogue mein shamil karo". Source: inventory in
`FULL_TEXT_PLAN_2026-12-29.md`, re-verified against actual files in
`~/Downloads/islamic book` (+ DI subfolder) and Downloads root.
Web only; mobile untouched; nothing deleted; NO text copied from
source PDFs (metadata + honest introduction only, Sirf Taaruf badge).

### Added (23, CANON-ADD-001..023, new file
`packages/evidence/src/corpus/candidate-additions-corpus.ts` + dist JS/d.ts,
wired into corpus index src+dist)
- DI booklets (7 entries): Aulad kay Huqooq; Walidain, Zaujain aur
  Asatza kay Huqooq (ONE combined source PDF, so one entry, not three);
  Faizan-e-Baba Farid Ganj-e-Shakar; Faizan-e-Data Ali Hajveri;
  Faizan-e-Khwaja Ghareeb Nawaz; Tazkira-e-Imam Ahmad Raza;
  Tazkira Mujaddid-e-Alf-e-Sani. Author shown as Dawat-e-Islami
  booklet, musannif ki tasdeeq baqi.
- Anwaarul Hadees Roman Urdu (Mufti Jalaluddin Amjadi) — taaruf only,
  rights-reserved note in data, no text hosted.
- Tuhfat al-Qari Sharh Bukhari (Mufti Saeed Ahmad Palanpuri);
  Bukhari Sharif aur Aqaid-e-Ahl-e-Sunnat (author tasdeeq baqi);
  Tafsir-e-Madarik / Madarik al-Tanzil (Imam al-Nasafi);
  Afzal-ul-Siddiqeen, Anwaar-e-Ahmadi, Ummahat al-Muminin (standalone,
  distinct from Sisters Madarij excerpt), Darood o Salam ka Anmol
  Khazana, Nabi ﷺ ki 50 Jame Duain (authors tasdeeq baqi).
- Own books: Stories of Iman (Dr. Irfan Ashraf, one entry, print
  variants excluded), The Modern Muslim Handbook Workbook (his DOCX).
- Downloads loose: Aao Deen Seekhein, Lets Learn Our Deen (English),
  Noor-ul-Hidayat, Safar-e-Deen Workbook, Tibb-e-Nabawi (2 files, one
  entry, doctor-advice note). Authors tasdeeq baqi.
- Each entry: specific introduction EN + Roman Urdu
  (`data/book-introductions.ts`, now 167), Archive.org SEARCH link
  labelled as search (no fake Shamela links), no grades,
  rights_status METADATA_ONLY, real Urdu/Arabic title script only.

### Counts
- Master corpus 123 -> 146; total catalogue 144 -> **167**
  (146 + 21 women's, women's count unchanged).
- Badges: **1 Mukammal Matn / 99 Muntakhab Asbaaq / 67 Sirf Taaruf**
  (44 + 23 candidates; badge derived from chapter map, candidates
  have no chapters so Sirf Taaruf automatically).
- Single source `lib/content-counts.ts` updated; home/footer/menu/
  About/library all read constants or derive from data (verified by
  grep: no hardcoded 144 on those surfaces).

### Skipped
- Peer Kamil (novel/rights), benaam PDF 4_5936130297585208615.pdf
  (unidentified), Stories print/KDP variants (one entry only),
  Bahar-e-Shariat DI files (already in catalogue).

### Verification
- Candidate files verified present on Mac before adding; duplicate
  title check against 123 master + introductions: none.
- Bun transpile pass: candidate corpus, book-introductions,
  classical-chapters-data, content-counts (146/167, badge label
  "1 Mukammal Matn · 99 Muntakhab Asbaaq · 67 Sirf Taaruf").
- Read-back from Mac: corpus index + content-counts.
- NOT live-verified: restart Desktop `AMAL-Web-Restart.command`,
  then check localhost:3005 library count 167, search new titles
  (e.g. "Aulad", "Anwaarul", "Stories of Iman"), Sirf Taaruf badges.
  Scholar review still pending; author tasdeeq for unknown-author
  entries pending.

## Tier label discipline fix (2026-12-29 late)
- Audit of all 146 master catalogue entries: 30 discipline-mismatched tier labels found (Tafsir al-Tabari showed "TIER B — EARLY SIRAH"; hadith collections showed "TIER A PRIMARY REVELATION").
- Data: no catalogue entry is a genuine early-sirah source, so all TIER_B_EARLY_SIRAH values remapped to neutral TIER_B_EARLY_CLASSICAL (author d. <=500 AH) or TIER_C_LATER_CLASSICAL; hadith collections remapped to TIER_A_PRIMARY_HADITH, Arba'in Nawawi/Shama'il/Sahihayn selection to TIER_B_CLASSICAL_HADITH. TIER_A_PRIMARY_REVELATION now only on Quran entries. New TIER_B_EARLY_CLASSICAL added to SirahSourceTier type. Src + dist corpus files updated.
- Display: LibraryWorkDetail Sanad modal now maps tiers to neutral honest labels and guards against discipline-specific labels on other-discipline works.
- Women's 21 tiers (CANONICAL/CLASSICAL_AUTHORITATIVE/AUTHENTIC_SUNNI) audited — neutral, unchanged.
- Verification: recount 146 entries, 0 mismatches; bun transpile pass on edited files; Mac read-back confirmed Tabari = TIER_B_EARLY_CLASSICAL. Live check after restart pending.

## Candidate addition 024 — Hazrat Fatima (r.a.) book identified (2026-12-30)

- The formerly unnamed scanned PDF `4_5936130297585208615.pdf`
  (71 pp, CamScanner) in `~/Downloads/islamic book` was identified by
  Irfan as a book about Hazrat Fatima (r.a.) and verified from its
  title page: **Our Liege Lady Fatimah the Resplendent (Peace be upon
  her)** — a talk by al-Habib Muhammad ibn Abd ar-Rahman as-Saqqaf
  al-Husayni, translated by Muhammad Jawad Bagha, Ramadhan 1433 AH /
  July 2012. English text; opening chapter presents Sayyidah Fatimah
  (r.a.) as a model for believing women.
- Added as `CANON-ADD-024` following the candidate pattern: metadata +
  specific introduction (EN + Roman Urdu), badge Sirf Taaruf, no text
  copied, Archive.org external **search** link labelled as search.
  Master catalogue (not Sisters corpus), so women's count stays 21.
- Counts single-source updated: master 146 → 147, total 167 → 168,
  badges 1 Mukammal / 1 Juzwi / 98 Muntakhab / 68 Sirf Taaruf.
- Files: `packages/evidence/src/corpus/candidate-additions-corpus.ts`
  + dist JS, `apps/web/src/data/book-introductions.ts` (168 intros),
  `apps/web/src/data/classical-chapters-data.ts` (search link),
  `apps/web/src/lib/content-counts.ts`. Transpile pass; live check
  after restart: library count 168, search "Fatimah Resplendent".
