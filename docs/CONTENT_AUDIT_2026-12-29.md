# AMAL OS Web — Content Audit (2026-12-29)

Check-only audit of content data in `~/Downloads/Amal` (web only; mobile untouched; no edits to content, no secrets read). Scholarly correctness was not judged — only counts, completeness, depth, duplication and attribution signals. Method: data files uploaded from the Mac and measured locally; all 116 chapter JSONs measured; Quran surah JSONs: 114 present, 8 parsed in full.

## Headline

The catalogue numbers are real (151 = 130 master + 21 women's; Sahabiyyat 15; journeys 9; Quran 114 surahs bundled), and field completeness is high (almost no empty fields, zero lorem/TODO/placeholder). The problem is depth and labelling: **no book has full text in-app** — everything is short excerpts/summaries; 33/151 entries have no in-app text at all; 11 duplicate file pairs mean 9+ catalogue titles show a different book's text; Ask's real quote-level evidence is 15 seed passages; and several "verified" labels (hashes, grades, search-page links) are not supported by the underlying fields.

## 1. Library catalogue (151 entries)

- Structure verified: 130 master (`packages/evidence/src/corpus/` wave1 31 + wave2 22 + wave3 24 + treasures 53) + 21 women's (`women-sanctuary-data.ts`). Sisters shelf 22 = 21 NIS + CANON-SAHABIYYAT-001 (not Quran Mushaf). Chapter files: 116 JSON, 315 chapters, 1.08 MB.
- **Full text: 0/151.** 118/151 resolve to some chapter JSON; **33/151 (22%) metadata + external link only**, including Sunan al-Nasa'i, Sunan Ibn Majah, Musnad Ahmad, Tafsir al-Tabari, Fath al-Bari, Kitab al-Umm, Hilyat al-Awliya, both Al-Bidayah wan-Nihayah entries. CANON-HAD-013 alias points to non-existent CANON-HAD-006 (broken).
- Depth: chapters/file min 1, median 2, max 10; 51 files have exactly 1 chapter. Urdu words/file min 33, median 236, max 3,984 (Arba'in Nawawi). 82/116 files <500 Urdu words; 25 <100. Examples: Sahih al-Bukhari 260 Urdu words in-app; Fatawa Razawiyyah (30 vol) 176; Ihya (10 vol) 155; Radd al-Muhtar 134.
- **Wrong-book text (hash-verified byte-identical pairs):** Nur al-Idah shows Maraqi al-Falah; Al-Mughni shows Umdat al-Fiqh; Al-Mudawwanah shows Matn Ibn Ashir; Al-Rawd al-Unuf shows Sirat-e-Mustafa; Dala'il al-Nubuwwah shows Ar-Raheeq al-Makhtum; Al-Ghuniyah shows Bidayat al-Hidayah; Al-Risalah al-Qushayriyyah shows Ayyuhal Walad; both Risalah entries show Muwatta excerpt; Sirat Ibn Hisham shows Shama'il excerpt. Title-alias misfires: Tafsir al-Qurtubi → Quran chapters; Mafatih al-Ghayb → Futuh al-Ghayb; Al-Bahr al-Ra'iq → Kanz al-Daqaiq. 10 files on disk never served (index alias-overwrite); CANON-FIQ-002 orphan. Unique chapter sources serving 151 entries = 107.
- Duplicate titles: Sahaba-e-Kiram Ki Misali Biwiyan ×2 (both on Sisters shelf), Radd al-Muhtar ×2, Zad al-Mustaqni' ×2, Al-Bidayah wan-Nihayah ×2, Madarij al-Nubuwwah ×2, Fatawa Razawiyyah ×2, Al-Ashbah wa al-Naza'ir ×2 (genuinely two works).
- Attribution: master 130/130 author/publisher/city/muhaqqiq/volumes fields present. Women's 4/21 generic authors ("Compiled by Jurists…", "Authentic Biographical Board…"); merged catalogue invents generic publisher/editor for women's entries. Hashes are labels: women's `SHA256-JANNATI-ZEWAR-AZMI-8819A` style; master `provenance_sha256` is a hash of a title slug, not of any text.
- Language (chapter words): Urdu script 61%, Arabic matn 30%, English synopsis 9% (median 21 words/chapter). No Roman Urdu field. Placeholders: zero. External URLs 115/116; 27 are archive.org **search** pages presented as verified sources; CANON-NIS-13 URL empty.

## 2. Women's books 21 + Sahabiyyat 15

- Women's total in-app text: 36 chapters, 2,259 Urdu words across 21 books. Per book min 33w, median ~49w, max 553w (Jannati Zewar). 15/21 books = 1 chapter; field named `fullTextUrdu` holds a paragraph summary. 13 books ≤50 words total (NIS-11 33w … NIS-20 50w). `arabicEvidence` 0/36. Same text stored twice (chapter JSON = women-data byte-identical). Book-level hadith grades on whole books incl. fiqh manuals: SAHIH ×10, MAQBOOL_MUTABAR ×7, HASAN ×3, MUTAWATIR ×2.
- Sahabiyyat 15: strongest section. All fields complete 15/15; Urdu biography min 236w, median 360w, max 464w; milestones 3–5, endorsements 1–2. 18 "verbatimQuoteEnglish" entries cite scholar+book with no page; 1 classicalCitation per person covers whole biography.

## 3. Adhkar / Tasbih

- Adhkar: 12 items (morning tab 10, evening tab 10). Every field 100%: Arabic, transliteration, Urdu meaning, English meaning, source with number, virtue. **Roman Urdu meaning 0/12 — field does not exist.** 0 duplicates. Set is small vs full Hisn al-Hasin; muawwidhat English meaning truncated.
- Tasbih: 7 presets, all fields 100%, numbered sources. **Roman Urdu meaning 0/7.** One intentional overlap with adhkar (Subhanallahi wa bihamdihi).

## 4. Quran data

- Bundled: 114/114 surah metadata (Makki 87 / Madani 27, ayah sum 6,236); 114 surah JSONs in `public/data/quran/surahs/`; 8 sampled in full = 100% Arabic + Kanz-ul-Iman Urdu + Saheeh International English per ayah, 0 empty (106 verified by presence/size only).
- Roman Urdu curated: **84/6,236 ayahs (1.35%)**; fallback converter almost always returns empty, so Roman Urdu tarjuma effectively absent beyond those 84. Transliteration beyond curated set is letter-map generated, not verified text.
- Fetched only on local failure: api.alquran.cloud. Audio fully streamed (everyayah, dawateislami, archive.org). Offline precache = 9/114 surahs; full offline needs on-demand cache-all; audio needs network first play.
- In-code fallback surahs 2/36/67 are partial selections (loader correctly prefers JSON).

## 5. Journeys (9)

9 journeys, 145 day-plans, 7–30 days, 0 empty days, every day has title/action/evidence+reference/reflection. 140 unique references. **Content English-only — 0 Urdu/Roman/Arabic characters in dataset.** Actions are short micro-actions (median ~110–133 chars).

## 6. Ask / evidence corpus

- Real quote-level evidence: **15 seed passages** (backend `packages/database/src/seeds/data.ts`), 5 topics, Arabic+English, no Urdu. 0 empty fields, but seed-sized.
- Local fallback: 48 catalogue snippets with **no author/reference/quote fields**; UI mapping turns title into "reference", Urdu title into "Arabic text", snippet into "quote" — generic blurbs presented as evidence. Whole-phrase substring search; `sabr`/`istiqamah` occur 0 times → Roman Urdu queries structurally fail (why "Sabr aur Istiqamah" returned nothing).
- Chapter RAG: 315 chapters, 277 unique matn (38 duplicates), median matn 69 words, English synopsis median 21 words, 38/315 matn contain `...` truncation. 36/130 metadata records have no chapters; 22 chapter-books have no author metadata.
- Wisdom cards: 40, 6 themes only (Ikhlas 16, Tawakkul 11…), honestly labelled general reflection.
- Authenticity pipeline: registry of 6 entries matching on source name alone (any "Bukhari" citation returns verified report); fallback honestly labelled not independently verified, but grading assigned from book name.

## 7. Hajj, Sirah, duas, calendar

- Hajj: 6 stages, 22 action bullets, 6 duas (1/stage), 12 mistake bullets. Transliteration 0/6, English meaning 0/6, audio 4/6 with silent fallback to Talbiyah MP3 (wrong-audio risk). No Umrah flow, no Tawaf al-Wada, no Madinah section, no checklist. Talbiyah data complete.
- Sirah: engine 10 events / 20 evidence passages, strong attribution, but English-only descriptions, 3 life periods have 0 events (early life, persecution/boycott, Madinah community), Variants tab always empty (never wired), 5 hard-coded Q&A with no references. Chapter books: 9 unique books/17 unique chapters; "350 Q&A" = 2 chapters.
- Duas: 40 structured entries across 5 silos with overlap; daily rotation only 5; Ayat al-Kursi truncated to first clause; no occasion-based library; Roman Urdu meaning only in women's set (10/40). Field completeness inside sets excellent.
- Calendar: **0 events** — no event records at all despite meta mentioning Urs etc. 12 months + fasting evaluator (8 rules, referenced). Shawwal-6 rule not implemented; virtue text English-only; 2 corrupted strings (replacement characters, mixed-script word).

## 8. Invented-looking / verification-theatre signals

No content is declared fabricated; these are labelling signals the fields do not support:
- Slug-hash `provenance_sha256` (131 records), sequential label `verificationHash` (women 21), `s3://amal-verified-corpus` pilot catalogue (23) with institutional-sounding repository names and "verified bitwise / full isnad" notes, no in-file evidence.
- "Verified" links that are archive.org search queries (chapters, women 13, classical-chapters 11); generic-homepage fallback labelled "Verified" (quran.com/sunnah.com/shamela.ws).
- Book-level SAHIH/MUTAWATIR grades; generic board/guild authorship; page citations without edition (smart-fiqh 14, quran-wisdom 83); header claims "200% AUTHENTIC", "ZERO FABRICATION".
- Placeholder hygiene is clean: lorem/TODO/coming-soon/dummy = 0 in sampled data.

## Worst gaps, ranked

1. Wrong-book text under 9+ titles (duplicate pairs + alias misfires).
2. 33/151 books with no in-app text; excerpt-scale depth everywhere under "complete book" presentation.
3. Ask evidence = 15 passages + 48 mislabelled snippets; Roman Urdu queries cannot match.
4. Verification theatre: label hashes, search-page "verified" links, book-level grades, 6-entry name-match registry.
5. Roman Urdu content near-absent: adhkar/tasbih meanings 0%, Quran tarjuma 1.35%, journeys English-only.
6. Calendar zero events; Hajj thin (6 duas, no Umrah/Wada); Sirah 10 events, empty Variants tab; duas tiny inventory.
7. Sisters shelf duplicate title; duplicate catalogue titles inflate 151.

## What fixing requires

- **Code/data fixes (no new content):** remove/replace duplicate-pair files so each title shows its own text or honest "excerpt not yet added"; fix alias misfires and broken HAD-013; dedupe catalogue titles (151 will drop); relabel excerpts as excerpts (drop "full/complete" wording); replace label hashes and book-level grades with honest fields or remove; replace search-page links with specific edition links or remove "verified"; fix Ask fallback field mapping and add Roman-Urdu keyword/synonym layer; wire Sirah variants; fix Hajj audio fallback; fix calendar corrupted strings + Shawwal rule.
- **Content writing (large):** real chapter depth per book (or accept excerpt model honestly); women's books beyond ~49 words; Roman Urdu meanings for adhkar/tasbih and Quran tarjuma beyond 84 ayahs; Urdu/Roman journey content; Ask evidence corpus beyond 15 passages with Urdu; Hajj Umrah/Wada/Madinah sections + transliteration/English; Sirah missing periods; occasion dua library; calendar events dataset.
- **Decision for Irfan:** excerpt-library model labelled honestly vs full-text ambition; duplicate merge; gold-rate-style source decisions are separate.
