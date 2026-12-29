# Amal Web UI Fixes — 2026-12-26

Scope: sirf web app (`apps/web`, localhost:3005). Mobile ko haath nahi lagaya. Kuch delete nahi kiya. Secrets/env files nahi chhui.

**Build/visual test nahi hua** — Mac par shell access nahi hai, is liye dev server/build chala kar screenshot verify nahi ho saka. Har tabdeeli file dobara parh/grep karke verify ki gayi hai. Pehla qadam: `npm run build` (ya dev server) chala kar 1348px aur mobile width par dekhna.

## 1. Horizontal overflow / nav katna — THEEK
Asal wajah: nav ke teenon hisse `flexShrink:0` + `nowrap` thay aur `.desktop-only` sirf ≤768px par hide hota tha, is liye 769–1400px par right side kat-ti thi.
- `src/styles/globals.css`: `overflow-x:clip`, max-width guards, tablist/table scroll containers, ≤1400px badge hide + nav gap kam, ≤1240px pillars doosri wrap row (dropdown clip na ho is liye scroll nahi, wrap), footer grid 4→2→1, toast viewport ke andar + mobile bottom nav ke oopar.
- `Navigation.tsx`, `navigation/NavigationPillarsDesktop.tsx`, `navigation/NavigationUtilityRibbon.tsx`: flexWrap, flexShrink:1, minWidth:0, ribbon width main nav se align.
- `footer/FooterNavigationGrid.tsx`, `Footer.tsx`, `footer/FooterTrustBanner.tsx`: barabar columns, khali jagah khatam, widths align.
- `Toast.tsx`, `MobileBottomNav.tsx`, `BookmarksQuickDrawer.tsx`, `DailyMamoolBar.tsx`: max-width/wrap/ellipsis/safe-area.

## 2. Numbers inconsistent — THEEK
- Books: hardcoded 151/106/129/130 hata kar runtime `.length` laga diya (`pages/library.tsx`, `pages/vault.tsx`) — ab asal corpus count hi har jagah dikhega. Note: library MASTER+Women dikhata hai, vault sirf MASTER, is liye dono ke number apni list ke hisab se mukhtalif ho sakte hain. Sisters "20" ghalat tha, asal 21 entries hain, ab dynamic hai.
- `pages/tazkiyah.tsx` "130" → generic. `pages/index.tsx` "24 Modules" → generic "All Modules & Tools". `components/navigation/AppsLauncherPopover.tsx` "15 MODULES" → number hataya. Asal apps/modules count code se confirm nahi hota tha, is liye generic wording rakhi, jhoota number nahi.
- "4,800+ / 5,400+ pages" claims pages aur components mein scan par nahi mile (mumkin hai pehle fixes mein hat chuke hon).

## 3. Language yaksaani — THEEK (jitna code se mumkin)
- "Zohar" → "Dhuhr" har jagah (pages mein pehle se Dhuhr tha; components ki 3 jagah theek keen: MamoolPrayerAuqatStrip, MamoolIstiqamahStreak, QadhaAndContemporaryFiqhTab).
- Hardcoded English headings `t()` 4-zuban kiye: prayer, audio, tajweed pages; auth modal/page labels Roman Urdu + bracket English.

## 4. Calculator sample data — THEEK
- `pages/calculator.tsx`: saare sample amounts zero kar diye (cash, gold, silver, business, receivables, debts; Miras estate aur sons/daughters bhi zero). Note add: fields zero se shuru hotay hain, apni figures likhein. Gold/silver rates rehne diye (nisab rates hain, sample assets nahi).

## 5. Quran last position / truncation — THEEK + note
- `pages/quran.tsx`: bug theek kiya — pehli visit par Al-Fatiha Ayah 1 khud "last read" save ho jata tha; ab last position sirf asal parhne/navigate karne par save hoga. `QuranHeaderBar` pehle se sirf persisted value par button dikhata hai.
- "Last Position: Surah Ta-Ha Ayah 135" demo text code mein kahin nahi mila (~105 components + 36 pages scan) — mumkin hai purani browser localStorage state thi. Browser storage clear karke dobara check karein.
- Ayah card line-clamp nahi mila; jo truncation mili wo theek ki: sisters book card description, masnoon dua Arabic text (slice hata diya).

## 6. Prayer default location / Qibla wording — THEEK
- `pages/prayer.tsx`: "Default location: {city} — apni location set karein" banner + Set my location button, jab tak user location set na kare. Qibla note: direction calculated hai, page compass heading nahi naapta.
- `components/prayer/PrayerQiblaCard.tsx`: "Facing Kaaba directly" → "Device heading aligns with the calculated Qibla direction" (chaaron zubanen).

## 7. Side tab / toasts overlap — THEEK
- `_app.tsx` FloatingBookmarkTab par `amal-saved-duas-tab` class; globals mein ≤768px par `display:none !important` explicit guard. Toast container max-width viewport ke andar, mobile par bottom nav ke oopar.

## 8. Account modal — THEEK
- Placeholder `ashraf786` → `e.g. yourname` / `maslan: yourname` (value pehle se khali thi). Full-name placeholder bhi example bana diya.
- Show/hide password toggle (aria-label/pressed) modal + auth page dono forms mein.
- Forgot password: route/backend reset flow maujood nahi, is liye dead link nahi lagaya; wazeh note hai ke online reset abhi available nahi. Asli reset ke liye AuthContext + route banana hoga (pending, neeche).
- Modal chhoti screen overflow fix, labels language ke mutabiq.
- Note: city field mein `Delhi, India` default bhara hai — jaan-boojh kar lagta hai, nahi chhua.

## 9. Homepage hierarchy — BEHTAR (bara redesign nahi)
- `pages/index.tsx` par compact hero: "Start your day with AMAL" (4 zubanen) + 3 CTA: Prayer Times, Read Quran, Classical Library.

## 10. Footer / contrast — THEEK
- Footer columns barabar, widths align, halka text gehra (`#94A3B8`→`#CBD5E1` dark par; light par `#64748B`→`#475569`).

## UI check (Irfan ki hidayat par khaas check)
### Kya check kiya
- globals.css (breakpoints, focus, dark themes, fixed widths, chhota font), Navigation + pillars + ribbon + apps popover, Footer ke saare hisse, MobileBottomNav, homepage aur home ke 5 cards.
- Contrast hisaab: `#94A3B8` safed par 2.56:1 (fail), `#64748B` 4.76:1 borderline / halke background par fail, `#475569` 7.58:1 theek. Dark footer text ~11.7:1 theek tha.
- Focus-visible pehle se maujood tha. Dark mode ke 5 themes + high-contrast overrides maujood; naye rang un mein covered hain.
### Kya theek kiya
- Saved-duas tab guard explicit `!important` hide; muted-text variable asal mein apply honay wala selector.
- Chhota text: 10px labels har checked jagah 11px+ (nav badge, ribbon, footer badge, mobile nav, home cards).
- Touch areas: nav/pillar links 38px, dropdown 36px, ribbon tools 32px, footer links 32–36px, hamburger 44×44, mobile nav items 48px, home card buttons/pills 36–48px.
- Cards: overflow-wrap/min-width guards, padding clamp, grids `minmax(min(260px,100%),1fr)`, input+button rows wrap (mobile squeeze khatam).
- Keyboard: DailySunnahChecklist task rows ab role=checkbox + Enter/Space; `outline:none` hataya; select par aria-label.
- `prefers-reduced-motion` block add kiya (pehle nahi tha).
### UI pending
- Visual test ke baghair confirm nahi: Urdu Nastaliq line-height ke saath naye min-heights, ribbon ki barhi height, footer column spacing, dropdown right-edge 769–1240px, mobile bottom nav ke neeche content padding kaafi hai ya nahi.
- Dark mode: kuch rgba-white / halke backgrounds (SacredPillars pills, LifeOsModeBar) dark mein halke reh sakte hain — visual check chahiye, redesign-level hai.
- Bare `<table>` bina `.table-responsive` wrapper ke chhoti screen par overflow kar sakte hain — poori site ka table audit baqi hai.
- Baqi pages/components (quran, library, calculator) is UI pass mein nahi parhe — wahan 10px labels/halka text ab bhi ho sakta hai.
- Card border-radius 12/14/16/18px mukhtalif hai — ek token par lana redesign hai.

## Pending (kul)
1. Build + visual test (Mac par `npm run build`, 1348px + mobile screenshot) — sab se pehle.
2. Password reset flow (backend/AuthContext + route) — abhi note hai, link nahi.
3. Library duplicate book (Al-Bidayah do sections mein) — data level par hai, component dedupe risky tha; data records check karein.
4. External PDF asal file size — ab warning note hai; size dikhana ho to data mein size field chahiye.
5. "Last Position Ta-Ha 135" browser localStorage clear karke confirm karein ke demo state gaya.
6. Dark mode halke backgrounds, table wrapper audit, baqi pages ka UI pass (upar UI pending).

## Browser recheck ke baaki maslay — 2026-12-26 (doosra pass)
Scope wahi: sirf `apps/web`, mobile nahi, kuch delete nahi, secrets nahi. Build/visual test phir bhi nahi hua (Mac par shell nahi); har fix file dobara parh/grep karke verify ki.

1. **Book count site-wide — THEEK.** Nayi shared file `src/lib/classical-library-count.ts`: `CLASSICAL_LIBRARY_BOOK_COUNT = MASTER_CANONICAL_CORPUS.length + WOMEN_CLASSICAL_CANON.length` (wahi formula jo Library page `ALL_CANONICAL_WORKS.length` se dikhata hai, is liye 151 se match karega). Footer `components/footer/FooterNavigationGrid.tsx` ka hardcoded "130 Kitabein" / "106-Book" aur homepage `components/home/SacredPillarsMatrix.tsx` Sutoon 2 ka "106 kutub" (chaaron zabanon mein) ab isi count se aata hai. Hardcoded purana number in dono jagah nahi raha.
2. **Quran featured ayah card kata text — THEEK (code side).** `components/broadcast/BroadcastAyahTab.tsx` mein koi line-clamp/fixed-height nahi mili; teeno text blocks (Arabic, Kanz-ul-Iman Urdu, English) par `maxWidth:100%`, `boxSizing:border-box`, `height:auto`, `overflow:visible`, `whiteSpace:normal`, `overflowWrap/wordBreak:break-word` laga diya, container par `minWidth:0`. Ab text kata nahi, wrap hokar poora dikhega. Note: agar kata text data (amal-engine broadcast) mein hi adhoora hai to wo data level par check hoga — component ab kuch nahi kaat-ta.
3. **Quran tab row sideways scroll — THEEK.** `components/quran/QuranHeaderBar.tsx`: tab row se `overflowX:auto` hataya, `flexWrap:wrap` lagaya; har tab `flex:1 1 180px`, `minWidth:0`, `whiteSpace:normal`, centre text. 'Qurani Hikmat Cards' ab right edge par nahi katega, zaroorat par doosri row mein aayega.
4. **Prayer compass alignment dawa — THEEK.** Asal bug `components/prayer/PrayerQiblaCard.tsx` mein tha: heading na ho to `diffFromKaaba = 999` rakha tha aur `999 >= 356.5` ki wajah se `isAlignedWithKaaba` hamesha true ho jata tha — is liye desktop par bhi "Device heading calculated Qibla direction se align hai" dikhta tha. Ab diff `null` hai aur alignment sirf tab true hai jab asal `deviceHeading` maujood ho aur sensor active ho. Baghair heading ke sirf calculated direction (bearing/compass) dikhega.
5. **Side tab / toasts overlap — THEEK.** `src/styles/globals.css`: 'Mehfooz Duayein' tab (`amal-saved-duas-tab`) ab ≤1500px par hide hai (1348px par content column right edge tak aata hai, tab card edges/text par baithta tha); wide screen par opacity 0.88, hover/focus par 1. Cmd+B/drawer baqi hai. Toasts ab bottom-right corner mein hain (centre nahi), max-width 420px, `pointer-events:none` container aur item dono par — neeche ka text click/read block nahi hoga; mobile par bottom nav ke oopar (92px) wali rule barqarar.
6. **Last Position persisted state — THEEK (code side).** `src/pages/quran.tsx`: restore ab sirf pakki saved reading par hota hai — surah/ayah integer aur range mein, `timestamp > 0`, surah naam maujood; warna toast/position nahi aata. Persist ab sirf asal user interaction (pointerdown/keydown) ke baad hota hai, is liye page load/restore/audio-sync se demo last-read nahi banta. Purani browser storage (masalan Ta-Ha 135) hum clear nahi kar sakte; agar wo asal saved record hai to ek dafa storage clear karke confirm karein, nayi demo state ab nahi banegi.

### Is pass ke pending
- Build + visual recheck (1348px + mobile) — sab se pehle, khaas taur par tab wrap, toast corner position, side tab hide breakpoint.
- Featured ayah ka asal data text (amal-engine) agar adhoora hai to wahan poora karna hoga.
- Footer/pillars mein shared count import se bundle par asar build mein confirm karein.
