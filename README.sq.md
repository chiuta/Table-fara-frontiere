# Table fără frontiere

[English](README.md) · [Română](README.ro.md) · [Français](README.fr.md) · [Italiano](README.it.md) · [Español](README.es.md) · [Português](README.pt.md) · [Deutsch](README.de.md) · [Magyar](README.hu.md) · [Українська](README.uk.md) · [Romani čhib](README.rmy.md) · [Türkçe](README.tr.md) · [Qırımtatarca](README.crh.md) · [Русский](README.ru.md) · [Српски](README.sr.md) · [Slovenčina](README.sk.md) · [Български](README.bg.md) · [Hrvatski](README.hr.md) · [Ελληνικά](README.el.md) · [ייִדיש](README.yi.md) · [Čeština](README.cs.md) · [Polski](README.pl.md) · [Հայերեն](README.hy.md) · [Русиньскый язык](README.rue.md) · **Shqip** · [Македонски](README.mk.md) · [Esperanto](README.eo.md) · [Latina](README.la.md)

**Versioni:** 2.2.3 · **Përditësuar së fundi:** 2026-11-22

Gjuhët e ndërfaqes: **Română, English, Français, Italiano, Español, Português (PT), Deutsch, Magyar**

17 variante të familjes së tavllës që luhen kundër një inteligjence artificiale lokale, në një skedar të vetëm HTML.

**Drejtpërdrejt:** https://chiuta.github.io/Table-fara-frontiere/

![Screenshot](screenshot.en.png)

**E re në 2.1.0:** variantet rumune janë të theksuara (një panel «Variantet rumune» me butona për luajtje të drejtpërdrejtë, një skaj i artë dhe një distinktiv 🇷🇴 në kartat e tyre) dhe një analizë e lëvizjeve krahason çdo radhë tëndja me zgjedhjet e inteligjencës artificiale arsimore. «Table mijlocite» nuk është zbatuar: rregullat e saj janë shënuar si *për t'u konfirmuar* (nuk u gjet asnjë burim i verifikueshëm dhe nuk u shpikën rregulla). Shihni `CHANGELOG.md`.

## Çfarë është

Një atlas i luajtshëm i lojërave të familjes «table»: tavlla perëndimore (backgammon), Tavli greke (Portes, Plakoto, Fevga), Tavla turke, Tapa bullgare, Narde ruse, Gul Bara dhe variante rumune me marț dhe marț teknik. Të gjitha funksionojnë mbi të njëjtin motor loje, me tri familje rregullash: me goditje ⚔, me bllokim 🔒 dhe garë pa goditje →. Kundërshtari është një inteligjencë artificiale lokale me rol arsimor, jo një motor turneu.

## Veçoritë

- 17 variante, ndër të cilat: Table (rumune), Backgammon (ndërkombëtare), Nackgammon, Hypergammon, Longgammon, Portes, Tavla, Acey-Deucey, Tavlla ruse, Plakoto, Tapa, Moultezim / Mahbusa, Fevga, Narde / Long Table, Gul Bara, Table pe duse (rumune, e gjatë), Table de pierdut (Misère).
- Filtrat e atlasit: Të gjitha, ★ Thelbësoret, Rumune, Me goditje, Me bllokim, Garë.
- IA me katër nivele: Fillestar, Mesatar, I avancuar, Ekspert (funksion vlerësimi, plus kërkim expectimax 1-hapësh në nivelet më të larta, sipas përshkrimit në aplikacion).
- Kubi i dyfishimit (opsional, me IA që propozon dyfishime), pikët për lojë, llogaritja e marț për variantet rumune.
- **Udhëzim gjatë lojës:** një rresht këshillash nën «Radha jote» tregon çfarë vjen më pas (hidh zaret, zgjidh gurin, zgjidh pozicionin, mbyll radhën). **⌨ Lëvizjet e mundshme** (listë zbritëse) tregon lëvizjet e ligjshme si butona («Zari 2: nga 13 → 11 · godet»), kështu që tabela mund të luhet edhe me tastierë ose me lexues ekrani.
- Butonat: **Hidh zaret**, **↶ Kthehu**, **Sugjerim**, **✓ Mbyll radhën**, **Lojë e re**, **Rregullat**.
- Tema (☾; në hapjen e parë ndjek preferencën e sistemit), madhësia e tekstit (A), zëri (🔇), ndihma (?) dhe «Rreth këtij atlasi» (ⓘ).
- Përafrimet e rregullave shënohen në kartën e variantit me «⚠ approximation».

## Udhëzues përdorimi

1. Zgjidh një variant nga atlasi (ose filtro sipas familjes) dhe shtyp **▶ Play this variant**.
2. Ti luan me gurët e bardhë (●), IA me të zinjtë (○). Shtyp **Hidh zaret**; me zare të dyfishta ke katër lëvizje.
3. Preku një nga gurët e tu, pastaj pozicionin e theksuar të destinacionit; për të nxjerrë një gur, preku zonën «Të nxjerrë».
4. **↶ Kthehu** zhbën lëvizjen e fundit të radhës; **✓ Mbyll radhën** e mbyll radhën.
5. Nga «Cilësimet» zgjedh nivelin e IA-së dhe, nëse dëshiron, kubin e dyfishimit.
6. Shkurtoret e tastierës: **R** hedh zaret, **U** kthehu, **Enter** mbyll radhën, **H** sugjerim, **N** lojë e re, **T** temë, **A** tekst, **Esc** kthehu / mbyll.
7. **← Atlas** të kthen te lista e varianteve.

## Privatësia dhe rrjeti

- **Ruajtja lokale (localStorage):** një çelës i vetëm, `table-fara-frontiere.prefs`, me preferencat e tua: tema, madhësia e tekstit, zëri, niveli i IA-së, opsioni i kubit të dyfishimit dhe shfaqja e numrave të pozicioneve.
- **Rrjeti:** aplikacioni nuk bën asnjë kërkesë rrjeti dhe nuk ngarkon burime të jashtme. Lidhjet Buy Me a Coffee hapen vetëm me klikim. Pa telemetri.

## Ekzekutimi lokal / jashtë linje

Shkarko `index.html` dhe hape në një shfletues; funksionon pa internet.

## Gjendja

E qëndrueshme, versioni 2.1.0 (2026-10-27). 17 variante që luhen kundër një IA lokale me katër nivele; analizë e zareve; analizë e lëvizjeve (heuristike, i njëjti vlerësim si IA arsimore); variante rumune të theksuara. Rregulla për t'u konfirmuar: *Table mijlocite* (e pazbatuar). Një mënyrë e unifikuar lokale me shumë lojtarë për të gjitha lojërat është e planifikuar, por e pazbatuar. Ndryshimet: `CHANGELOG.md`.

## Jashtë linje

Një skedar i vetëm, `index.html`: pa CDN, pa shkronja ose skripte të jashtme, pa gjurmim, pa llogari. Një CSP e rreptë bllokon lidhjet e rrjetit; një service worker e ruan aplikacionin në memorie për nisje jashtë linje. Të vetmet të dhëna të ruajtura janë preferencat e tua (`table-fara-frontiere.prefs`, në këtë shfletues).

## Licenca

MIT — shihni skedarin `LICENSE`. Koka e `index.html` dhe teksti i ndërfaqes thonë të njëjtën licencë (një përmendje e mëparshme e «CC-BY-SA 4.0» në ndërfaqe u hoq gjatë auditimit, 2026-10-11, për të eliminuar kontradiktën).

## Markat tregtare

Emrat e lojërave janë emra tregtarë të mbajtësve të tyre, të përdorur përshkrueshëm; projekti nuk është i lidhur me ta.

## Auditimi

Auditimi: 2026-10-10 — kontrolluar me Playwright dhe axe-core (WCAG 2.1 AA, të dyja temat); kontrolluar në kod: pa `fetch`/CDN, CSP e rreptë (`default-src 'self'`, skripti me hash që nga raundi 6). Rregulluar: kontrasti te filtri aktiv në temën e çelët, kutia e zgjedhjes dekorative që merrte fokus.

## Historiku / Changelog

### 1.2.6 — 2026-10-23
- Preferencat: vlerat e panjohura në `localStorage` (tema, madhësia, vështirësia) injorohen; më parë një vështirësi e panjohur luhej si «I avancuar» ndërsa asnjë buton nuk shfaqej i zgjedhur.

### 1.2.5 — 2026-10-23

- Çelësat e ruajtjes lokale tani përdorin parashtesën `table-fara-frontiere.` (`FFF.store.migrate` në nisje, para çdo leximi): të dhënat ekzistuese ruhen automatikisht, dhe kopjet rezervë të vjetra `.fff.json` mund të importohen ende.

### 1.2.3 — 2026-10-22

fff-kit 1.1.4: objektivat e prekjes dhe madhësia minimale e tekstit.

- 1.2.2 — 2026-10-22: fff-kit 1.1.2: PBKDF2 me 600 000 përsëritje, mbrojtje kundër clickjacking
- 1.2.1 — 2026-10-22: Lexueshmëri në celular (tekst ≥ 12 px, lidhje më të mëdha në fund) dhe një shënim në fund se zaret përdorin Web Crypto (crypto.getRandomValues).

- 1.1.0 — 2026-10-14: Kopje rezervë dhe etiketim i të dhënave (fff-kit).

- 1.0.0 — 2026-10-12: versioni dhe data e përditësimit të fundit shfaqen në aplikacion (versioni i parë i numëruar; në fund).

Raundi 7:
- **Numrat e pozicioneve në tabelë:** 24 pozicionet janë të numëruara në skajin e tabelës, me të njëjtat numra si në listën «⌨ Lëvizjet e mundshme» («Zari 6: nga 13 → 7») — më parë lista përdorte numra që nuk shfaqeshin askund në tabelë. Mund të fshihen nga «Cilësimet → Numrat e pozicioneve» (preferenca ruhet në çelësin `table-fara-frontiere.prefs`). Hash-i i CSP u rillogarit; axe-core = 0 shkelje në 1280 dhe 360 px.

Raundi 6:
- **Korrigjim:** kur fillonte pas hedhjes së zarit të hapjes, tabela mbetej e bllokuar (theksimet nuk shfaqeshin dhe klikimet injoroheshin); tani mund të lëvizësh menjëherë.
- Udhëzim gjatë lojës (rreshti i këshillave) dhe lista «⌨ Lëvizjet e mundshme» për tastierë/lexues ekrani.
- Tema fillestare ndjek `prefers-color-scheme`; kontrasti u rregullua te butoni aktiv «Niveli i IA-së» në temën e çelët; titujt «Cilësimet» / «Rregullat shkurt» janë h3 (renditje e saktë).
- CSP: skripti tani lejohet me hash, pa `'unsafe-inline'` për skripte (aplikacioni nuk ka mbajtës inline). axe-core = 0 shkelje në 1280 dhe 360 px, në të dyja temat, përfshirë gjatë lojës.

Raundi 5:
- Pas hedhjes së zareve, butoni kryesor nuk e mban më tekstin «Hidh zaret»: shfaq «Zaret u hodhën» (ose «Radha e IA-së») kur është i çaktivizuar; kthehet te «Hidh zaret» në radhën tënde.
- Qasshmëria: titujt e kartave të atlasit janë h2 (renditje e saktë nën h1), blloku i mbështetjes është një pikë referimi `complementary`; axe-core = 0 shkelje në 1280 dhe 360 px.

## Autori

Alexio — Alexandru-Ionuț Chiuță, Centrul StrING (siç përmendet në aplikacion). Kontakt: alexio@trom.tf

## English summary

Table fără frontiere është një atlas me një skedar të vetëm me 17 lojëra të familjes së tavllës (tavlla perëndimore, Tavli greke, Tavla turke, Narde, variante rumune të table dhe të tjera) që luhen kundër një IA lokale, arsimore, me katër nivele vështirësie, mbi një motor të unifikuar rregullash. Ofrohen shkurtore tastiere; vetëm preferencat ruhen në localStorage dhe nuk bëhen kërkesa rrjeti. Ndërfaqja në rumanisht. Licencuar MIT (shihni LICENSE).
