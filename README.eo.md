# Table fără frontiere

[English](README.md) · [Română](README.ro.md) · [Français](README.fr.md) · [Italiano](README.it.md) · [Español](README.es.md) · [Português](README.pt.md) · [Deutsch](README.de.md) · [Magyar](README.hu.md) · [Українська](README.uk.md) · [Romani čhib](README.rmy.md) · [Türkçe](README.tr.md) · [Qırımtatarca](README.crh.md) · [Русский](README.ru.md) · [Српски](README.sr.md) · [Slovenčina](README.sk.md) · [Български](README.bg.md) · [Hrvatski](README.hr.md) · [Ελληνικά](README.el.md) · [ייִדיש](README.yi.md) · [Čeština](README.cs.md) · [Polski](README.pl.md) · [Հայերեն](README.hy.md) · [Русиньскый язык](README.rue.md) · [Shqip](README.sq.md) · [Македонски](README.mk.md) · **Esperanto** · [Latina](README.la.md)

**Versio:** 2.2.3 · **Laste ĝisdatigita:** 2026-11-22

Interfacaj lingvoj: **Română, English, Français, Italiano, Español, Português (PT), Deutsch, Magyar**

17 variantoj de la triktrak-familio ludeblaj kontraŭ loka artefarita inteligento, en unu sola HTML-dosiero.

**Rete:** https://chiuta.github.io/Table-fara-frontiere/

![Screenshot](screenshot.en.png)

**Nova en 2.1.0:** la rumanaj variantoj estas elstarigitaj (panelo «Rumanaj variantoj» kun rektaj ludaj butonoj, ora rando kaj insigno 🇷🇴 sur iliaj kartoj) kaj movanalizo komparas ĉiun vian vicon kun la elektoj de la eduka artefarita inteligento. «Table mijlocite» ne estas realigita: ĝiaj reguloj estas markitaj kiel *konfirmendaj* (neniu kontrolebla fonto troviĝis, kaj neniuj reguloj estis elpensitaj). Vidu `CHANGELOG.md`.

## Kio ĝi estas

Ludebla atlaso de la «tables»-familio de ludoj: okcidenta triktrako (backgammon), greka Tavli (Portes, Plakoto, Fevga), turka Tavla, bulgara Tapa, rusa Narde, Gul Bara kaj rumanaj variantoj kun marț kaj teknika marț. Ĉiuj funkcias sur la sama ludmotoro, kun tri regulfamilioj: kun batado ⚔, kun alpinglo 🔒 kaj kurado sen batado →. La kontraŭulo estas loka artefarita inteligento kun eduka rolo, ne turnira motoro.

## Funkcioj

- 17 variantoj, inter ili: Table (rumana), Backgammon (internacia), Nackgammon, Hypergammon, Longgammon, Portes, Tavla, Acey-Deucey, Rusa triktrako, Plakoto, Tapa, Moultezim / Mahbusa, Fevga, Narde / Long Table, Gul Bara, Table pe duse (rumana, longa), Table de pierdut (Misère).
- Filtriloj de la atlaso: Ĉiuj, ★ Esencaj, Rumanaj, Kun batado, Kun alpinglo, Kurado.
- Artefarita inteligento kun kvar niveloj: Komencanto, Meza, Altnivela, Spertulo (taksa funkcio, plus 1-ŝtupa expectimax-serĉo ĉe la pli altaj niveloj, laŭ la priskribo en la aplikaĵo).
- Duobliga kubo (nedevige, kun la artefarita inteligento proponanta duoblojn), poentaro po ludo, kalkulo de marț por la rumanaj variantoj.
- **Gvido dum la ludo:** linio de sugestoj sub «Via vico» diras kio sekvas (ĵeti la ĵetkubojn, elekti la ŝtonon, elekti la punkton, fini la vicon). **⌨ Eblaj movoj** (falmenuo) montras la laŭregulajn movojn kiel butonojn («Kubo 2: de 13 → 11 · batas»), tiel ke la tabulo ludeblas ankaŭ per klavaro aŭ ekranlegilo.
- Butonoj: **Ĵeti la ĵetkubojn**, **↶ Reen**, **Sugesto**, **✓ Fini la vicon**, **Nova ludo**, **Reguloj**.
- Etoso (☾; ĉe la unua malfermo ĝi sekvas la sisteman preferon), tekstgrando (A), sono (🔇), helpo (?) kaj «Pri ĉi tiu atlaso» (ⓘ).
- Regulaj proksimumoj estas markitaj sur la karto de la varianto per «⚠ approximation».

## Uzogvido

1. Elektu varianton el la atlaso (aŭ filtru laŭ familio) kaj premu **▶ Play this variant**.
2. Vi ludas la blankajn ŝtonojn (●), la artefarita inteligento la nigrajn (○). Premu **Ĵeti la ĵetkubojn**; ĉe duoblaĵo vi havas kvar movojn.
3. Tuŝu unu el viaj ŝtonoj, poste la elstarigitan celpunkton; por elpreni ŝtonon, tuŝu la zonon «Elprenitaj».
4. **↶ Reen** malfaras la lastan movon de la vico; **✓ Fini la vicon** finas la vicon.
5. El «Agordoj» vi elektas la nivelon de la artefarita inteligento kaj, se vi volas, la duoblan kubon.
6. Klavkombinoj: **R** ĵetas la ĵetkubojn, **U** reen, **Enter** finas la vicon, **H** sugesto, **N** nova ludo, **T** etoso, **A** teksto, **Esc** reen / fermi.
7. **← Atlas** revenigas vin al la listo de variantoj.

## Privateco kaj reto

- **Loka konservado (localStorage):** unu sola ŝlosilo, `table-fara-frontiere.prefs`, kun viaj preferoj: etoso, tekstgrando, sono, nivelo de la artefarita inteligento, la opcio de la duobliga kubo kaj la montrado de punktonumeroj.
- **Reto:** la aplikaĵo faras neniujn retajn petojn kaj ŝargas neniujn eksterajn rimedojn. La ligiloj de Buy Me a Coffee malfermiĝas nur per klako. Neniu telemetrio.

## Loka / eksterreta rulado

Elŝutu `index.html` kaj malfermu ĝin en foliumilo; ĝi funkcias sen interreto.

## Stato

Stabila, versio 2.1.0 (2026-10-27). 17 variantoj ludeblaj kontraŭ loka artefarita inteligento kun kvar niveloj; analizo de ĵetkuboj; analizo de movoj (heŭristika, sama taksado kiel la eduka artefarita inteligento); rumanaj variantoj elstarigitaj. Reguloj konfirmendaj: *Table mijlocite* (ne realigita). Unueca loka multludanta reĝimo tra la ludoj estas planata, ne realigita. Ŝanĝoj: `CHANGELOG.md`.

## Eksterreta

Unu sola dosiero, `index.html`: neniu CDN, neniuj eksteraj tiparoj aŭ skriptoj, neniu spurado, neniuj kontoj. Strikta CSP blokas retajn konektojn; service worker konservas la aplikaĵon en kaŝmemoro por eksterreta starto. La nuraj konservitaj datumoj estas viaj preferoj (`table-fara-frontiere.prefs`, en ĉi tiu foliumilo).

## Licenco

MIT — vidu la dosieron `LICENSE`. La kapo de `index.html` kaj la interfaca teksto deklaras la saman licencon (pli frua mencio de «CC-BY-SA 4.0» en la interfaco estis forigita dum la revizio, 2026-10-11, por forigi la kontraŭdiron).

## Varmarkoj

La nomoj de la ludoj estas komercaj nomoj de iliaj posedantoj, uzataj priskribe; la projekto ne estas rilata al ili.

## Revizio

Revizio: 2026-10-10 — kontrolita per Playwright kaj axe-core (WCAG 2.1 AA, ambaŭ etosoj); kontrolita en la kodo: neniu `fetch`/CDN, strikta CSP (`default-src 'self'`, skripto per hash ekde la 6-a rondo). Riparita: kontrasto ĉe la aktiva filtrilo en la hela etoso, fokusebla dekora markobutono.

## Historio / Changelog

### 1.2.6 — 2026-10-23
- Preferoj: nekonataj valoroj en `localStorage` (etoso, grando, malfacileco) estas ignorataj; antaŭe nekonata malfacileco ludis kiel «Altnivela» dum neniu butono aperis elektita.

### 1.2.5 — 2026-10-23

- La ŝlosiloj de loka konservado nun uzas la prefikson `table-fara-frontiere.` (`FFF.store.migrate` ĉe starto, antaŭ ajna legado): ekzistantaj datumoj konserviĝas aŭtomate, kaj malnovaj `.fff.json`-savkopioj ankoraŭ importeblas.

### 1.2.3 — 2026-10-22

fff-kit 1.1.4: tuŝceloj kaj minimuma tekstgrando.

- 1.2.2 — 2026-10-22: fff-kit 1.1.2: PBKDF2 kun 600 000 iteracioj, protekto kontraŭ clickjacking
- 1.2.1 — 2026-10-22: Legebleco en poŝtelefonoj (teksto ≥ 12 px, pli grandaj piedliniaj ligiloj) kaj noto en la piedlinio, ke la ĵetkuboj uzas Web Crypto (crypto.getRandomValues).

- 1.1.0 — 2026-10-14: Savkopio kaj etikedado de datumoj (fff-kit).

- 1.0.0 — 2026-10-12: la versio kaj la dato de la lasta ĝisdatigo estas montrataj en la aplikaĵo (unua numerita versio; en la piedlinio).

Rondo 7:
- **Punktonumeroj sur la tabulo:** la 24 punktoj estas numeritaj ĉe la rando de la tabulo, kun la samaj numeroj kiel en la listo «⌨ Eblaj movoj» («Kubo 6: de 13 → 7») — antaŭe la listo uzis numerojn, kiuj aperis nenie sur la tabulo. Ili povas esti kaŝitaj el «Agordoj → Punktonumeroj» (la prefero estas konservata en la ŝlosilo `table-fara-frontiere.prefs`). CSP-hash rekalkulita; axe-core = 0 malobservoj ĉe 1280 kaj 360 px.

Rondo 6:
- **Riparo:** kiam vi komencis post la malferma ĵetkuba ĵeto, la tabulo restis blokita (la elstarigoj ne aperis kaj klakoj estis ignoritaj); nun vi povas movi tuj.
- Gvido dum la ludo (sugestlinio) kaj listo «⌨ Eblaj movoj» por klavaro/ekranlegilo.
- La komenca etoso sekvas `prefers-color-scheme`; kontrasto riparita ĉe la aktiva butono «Nivelo de la artefarita inteligento» en la hela etoso; la titoloj «Agordoj» / «Reguloj mallonge» estas h3 (ĝusta ordo).
- CSP: la skripto nun estas permesata per hash, sen `'unsafe-inline'` por skriptoj (la aplikaĵo havas neniujn enliniajn traktilojn). axe-core = 0 malobservoj ĉe 1280 kaj 360 px, en ambaŭ etosoj, ankaŭ dum la ludo.

Rondo 5:
- Post la ĵeto de la ĵetkuboj, la ĉefa butono ne plu retenas la tekston «Ĵeti la ĵetkubojn»: ĝi montras «Ĵetkuboj ĵetitaj» (aŭ «Vico de la artefarita inteligento») dum ĝi estas malŝaltita; ĝi revenas al «Ĵeti la ĵetkubojn» en via vico.
- Alirebleco: la titoloj de la atlasaj kartoj estas h2 (ĝusta ordo sub h1), la subtena bloko estas orientilo `complementary`; axe-core = 0 malobservoj ĉe 1280 kaj 360 px.

## Aŭtoro

Alexio — Alexandru-Ionuț Chiuță, Centrul StrING (kiel menciite en la aplikaĵo). Kontakto: alexio@trom.tf

## English summary

Table fără frontiere estas unudosiera atlaso de 17 ludoj de la triktrak-familio (okcidenta triktrako, greka Tavli, turka Tavla, Narde, rumanaj table-variantoj kaj pli) ludeblaj kontraŭ loka, eduka artefarita inteligento kun kvar malfacilecaj niveloj, sur unu unueca regulmotoro. Klavkombinoj estas provizitaj; nur preferoj estas konservataj en localStorage kaj neniuj retaj petoj estas faritaj. Interfaco en la rumana. Licencita MIT (vidu LICENSE).
