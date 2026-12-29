# AMAL Full-Text Pilot — Report (2026-12-30)

Faisla: apna material + public domain, library/app sadaqah jariyah muft.
Paid plans UI se hataye gaye (pricing page ab free/sadaqah page hai,
donation details "jald", koi fake payment nahi). Backend billing code
code mein baqi hai, UI se unpublished hai.

## Per-book natija (measured)
| Kitab | Source file | Safhaat | Method | Coverage | Segments | Badge |
|---|---|---|---|---|---|---|
| Madarij Vol.1 (English) | MADARIJUN NUBUWWAT VOLUME ONE.pdf | 333 | born-digital text | 99% (Vol.1; baqi jildain nahi) | 406, 71,750 alfaaz, 105 chapters | Juzwi Matn |
| Arba'in Nawawi | PDF folder mein nahi; maujooda excerpt 8 chapters | — | existing excerpt | muntakhab | — | Muntakhab Asbaaq |
| Hisn al-Muslim | fortress_of_the_muslim.pdf | 57 | garbled layer + OCR sample | OCR Arabic mein ghaltiyan | — | Muntakhab Asbaaq (full text nahi ship) |
| Hamare Huzoor | Hamare Huzoor...pdf | 86 | scanned, text layer 0 | Urdu OCR naqabil-e-qabool | — | Muntakhab Asbaaq |
| 350 Sawal o Jawab | Seerat 350 PDF | 55 | scanned/visual-order layer | Urdu OCR kamzor | — | Muntakhab Asbaaq |
| Sahaba ki Misali Biwiyan | Sahabah-Kiraam...pdf | 412 | scanned/visual-order | Urdu OCR kamzor | — | Muntakhab Asbaaq |
| Muwatta jild 1 | Muwatta-1 PDF | 609 | scanned | Arabic OCR darmiyana, Urdu garbled | — | Muntakhab Asbaaq |

OCR quality (Tesseract ara/urd, 300dpi sample pages): Urdu nastaliq
output mein har satar mein ghaltiyan — garbled matn ship nahi kiya gaya.
Agla qadam in kitabon ke liye behtar OCR (nastaliq model) ya manual
proofreading hai; tab tak badge imaandar rahega.

## Architecture ship hua
- public/data/library/v1/manifest.json + CANON-SIR-MADARIJ/toc.json +
  3 chunk JSON (≤180KB har ek, lazy fetch sirf khulne par).
- FullTextReader: chapter tree, in-book search, bookmark/last-read,
  font size, coverage/source/rights line, wrong-book guard.
- Badge derived: 1 Mukammal / 1 Juzwi / 98 Muntakhab / 67 Sirf Taaruf = 167.
- scripts/library-verify.mjs: Madarij data par PASS (406 segments,
  hash match, 0 failures). Duplicate-hash fixture par FAIL test bhi pass.
- Rights note: Madarij English tarjuma modern hai, manifest mein
  RIGHTS_CONFIRMATION_PENDING darj hai; library muft sadaqah hai lekin
  publisher permission ki tasdeeq baqi hai — ye Irfan ka faisla hai.

## Sadaqah wording (exact)
- Library (Roman): "Yeh library sadaqah jariyah ke tor par bilkul muft
  hai — parhne walon se dua ki darkhwast hai." (EN/Urdu/Arabic bhi)
- Pricing hero (Roman): "AMAL OS bilkul muft hai — sadaqah jariyah ke
  tor par"; donation: "Sadaqah ki tafseelat jald yahin darj ki
  jayengi, in shaa Allah. Tab tak is page par koi payment wasool nahi
  ki ja rahi — barah-e-karam AMAL OS ke naam par mangne wale kisi
  account ko raqam na bhejein."
- Homepage/footer/nav/Terms/About/Privacy paid copy free wording se badli.

## Restart + live check
Desktop AMAL-Web-Restart.command chalayein, phir localhost:3005 par:
1. /library — sadaqah note upar, counts 1/1/98/67, Madarij card Juzwi badge.
2. Madarij kholein — "Juzwi Matn parhein" button, chapter tree, search
   (maslan "Sacred Hair"), bookmark, font size.
3. /pricing — koi plan card/price/Activate nahi, sadaqah note + jald.
4. Homepage/footer — muft sadaqah note, nav mein "Sadaqah Jariyah — Bilkul Muft".

## Reader wiring fix (2026-12-30, live-check follow-up)
Live check found Madarij card button opened the old curated-lessons
modal; FullTextReader was only reachable inline from the detail panel.
Fixed: LibraryReaderModal now shows tabs for Mukammal/Juzwi books —
"Juzwi Matn Reader (Jild 1 mukammal, 99%)" default (FullTextReader:
chapter tree, in-book search, coverage/source/rights line, bookmark,
font size) and "Muntakhab Asbaaq (selected lessons)" for the curated
view. Card button/badge/metadata now say Juzwi Matn Reader + coverage
instead of generic Open Reader / lesson count. Detail panel button was
already wired and remains. Manifest/toc/chunks verified present under
apps/web/public/data/library/v1/ (Next serves /data/...; only rewrite
is /api/v1/*, no conflict); fetch is lazy on reader mount, error state
honest with retry. Badge counts on library page now read single-source
constants from lib/content-counts.ts (identical server/client) instead
of a chapter-map reduce that could hydrate stale 99 vs 98.
Files: LibraryReaderModal.tsx, LibraryBookCard.tsx, pages/library.tsx.
Bun transpile pass; read-back confirm. Restart + live check baqi.

## Reader modal UI fixes (2026-12-30, code-fixed, live check baqi)
1. Tabs unclickable after scroll: modal panel no longer scrolls as a
   whole (overflow hidden); header + tab bar stay fixed above a
   dedicated content scroll area (flex 1, min-height 0, z-index 1),
   tab bar position relative z-index 20 flex-shrink 0 — both tabs
   always visible/clickable.
2. Inner "Font bara" (A+) now shares the modal header font-size state:
   LibraryReaderModal passes fontSize/setFontSize into FullTextReader;
   inner buttons use the same 2px step and 14-32 range, indicator and
   text move together with header A-/A+. Standalone use (detail panel)
   keeps local persisted state fallback.
Files: LibraryReaderModal.tsx, FullTextReader.tsx. Bun transpile pass;
Mac read-back hash match. Restart: AMAL-Web-Restart.command, then live
check Madarij reader scroll + tab click + inner/header font sync.
