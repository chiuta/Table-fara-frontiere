# Table fără frontiere

[English](README.md) · [Română](README.ro.md) · [Français](README.fr.md) · [Italiano](README.it.md) · [Español](README.es.md) · [Português](README.pt.md) · [Deutsch](README.de.md) · [Magyar](README.hu.md) · [Українська](README.uk.md) · **Romani čhib** · [Türkçe](README.tr.md) · [Qırımtatarca](README.crh.md) · [Русский](README.ru.md) · [Српски](README.sr.md) · [Slovenčina](README.sk.md) · [Български](README.bg.md) · [Hrvatski](README.hr.md) · [Ελληνικά](README.el.md) · [ייִדיש](README.yi.md) · [Čeština](README.cs.md) · [Polski](README.pl.md) · [Հայերեն](README.hy.md) · [Русиньскый язык](README.rue.md) · [Shqip](README.sq.md) · [Македонски](README.mk.md) · [Esperanto](README.eo.md) · [Latina](README.la.md)

**Versiya:** 2.2.3 · **Ultimo nevipe:** 2026-11-22

Čhibá le interfaceske: **Română, English, Français, Italiano, Español, Português (PT), Deutsch, Magyar**

17 variante le xelimáske familyakere le „backgammon“, so šaj xelen pe kontra jekhe local AI, ande jekh HTML file.

**Live:** https://chiuta.github.io/Table-fara-frontiere/

![Screenshot](screenshot.en.png)

**Nevo ande 2.1.0:** le romanikane variante si sikavde maj but (jekh panel „Romanikane variante“ le butonenca vaš te xelel direkt, jekh sunakune kraj thaj jekh 🇷🇴 semno pe lengere kartse) thaj jekh analiza le ljipengi sikavel sako ćiro ljipe anglal le alosarimata le sikljovne AI. „Table mijlocite“ naj kerdi: lakere regule si markime sar *te del pe pačiv* (naj arakhlo ni jekh sursa te šaj te verifikinel pe, thaj naj kerde regule iril). Dikh `CHANGELOG.md`.

## So si

Jekh xelimaskero atlas le familyakoro le xelimáte „table“: o Western backgammon, o grecko Tavli (Portes, Plakoto, Fevga), i turcitiko Tavla, i bulgarikani Tapa, i rusiko Narde, o Gul Bara thaj le romanikane variante le marț thaj le marț tehnico. Sa phiren pe jekh xelimaskero motor, le trin familyenca le regulenge: le marimasa ⚔, le phandimasa 🔒 thaj jekh cursa bi marimasko →. O protivniko si jekh local AI le sikljovne rolasa, na jekh turniroski mašina.

## Funkcie

- 17 variante, maj but: Table (romanikano), Backgammon (internacionalo), Nackgammon, Hypergammon, Longgammon, Portes, Tavla, Acey-Deucey, Russian Backgammon, Plakoto, Tapa, Moultezim / Mahbusa, Fevga, Narde / Long Table, Gul Bara, Table pe duse (romanikano, lungo), Table de pierdut (Misère).
- Filtre le atlaseske: Sa, ★ Esențiale, Romanikane, Le marimasa, Le phandimasa, Cursa.
- AI le štar nivelenca: Zurales, Maškarutno, Avansato, Expert (jekh funkcia le evaluarimaske, thaj jekh rodipe expectimax pe 1 ljipe pe le maj bare nivelurya, ando opisin ande aplikacia).
- Kubo le dujimaske (opcional, o AI proponil dujimata), skori pe xelimos, kalkulo le marțeske vaš le romanikane variante.
- **Ghidarimos ando xelimos:** jekh rind le sfaturenge tela „Ćiro ljipe“ phenel so avel pala kodoleste (shuvel le zaria, alosarel e piatra, alosarel o punkto, ikerel o ljipe). **⌨ Šajdine ljipya** (lista kaj phirel tele) sikavel le legalen ljipya sar butonya („Zar 2: katar 13 → 11 · marel“), aša kaj e tabla šaj te xelel pe thaj le tastaturasa vaj jekhe screen readersa.
- Butonya: **Shuv le zaria**, **↶ Pale**, **Sfato**, **✓ Ikerel o ljipe**, **Neva xelimos**, **Regule**.
- Tema (☾; ando prvo putardipe phirel pala e sistema), baro le lekhimaske (A), zvuko (🔇), help (?) thaj „Vaš kado atlas“ (ⓘ).
- Le aproksimacie le regulenge si markime pe e karta le variantaki le „⚠ aproksimacia“.

## Ghid le användiskere

1. Alos jekh varianta andar o atlas (vaj filtrin pala familya) thaj thab **▶ Xel kadi varianta**.
2. Tu xeles le parne piatrenca (●), o AI le kalenca (○). Thab **Shuv le zaria**; kana avel dublo, isi tut štar ljipya.
3. Thab jekh andar ćire piatre, pale o punkto kaj si sikavdo; te ikaldes jekh piatra andar e tabla, thab e zona „Ikalde“.
4. **↶ Pale** pherel palpale o ultimo ljipe ando ćiro; **✓ Ikerel o ljipe** ikerel o ćiro.
5. Andar „Setări“ alosares o nivelo le AI thaj, te manges, o kubo le dujimaske.
6. Shortcuts la tastaturake: **R** shuvel le zaria, **U** pale, **Enter** ikerel o ljipe, **H** sfato, **N** neva xelimos, **T** tema, **A** lekhimos, **Esc** pale / phandel.
7. **← Atlas** kerel te irines ko lista le varianteňge.

## Privatnost thaj rețea

- **Local storage (localStorage):** jekh ekhutno ključ, `table-fara-frontiere.prefs`, ćire preferințenca: tema, baro le lekhimaske, zvuko, nivelo le AI, opcia le kubosko le dujimaske thaj sikavipe le numerenge le punktenge.
- **Rețea:** i aplikacia na kerel ni jekh rețeaki cerinca thaj na zalil ni jekh externo resursa. Le linkura Buy Me a Coffee putaren pe numa kana thaben pe lende. Bi telemetria.

## Te phires local / offline

Telečhin `index.html` thaj putar les ande jekh browseri; kerel buti bi internetoski.

## Status

Stabilno, versiya 2.1.0 (2026-10-27). 17 variante so šaj xelen pe kontra jekhe local AI le štar nivelenca; analiza le zarengi; analiza le ljipyengi (euristiko, ekhi evaluare sar o sikljovno AI); le romanikane variante sikavde maj but. Regule so si te del pe pačiv: *Table mijlocite* (naj kerdi). Jekh unificato local multiplayer modo pe sa le xelimata si planuime, na kerdo. Barjarde: `CHANGELOG.md`.

## Offline

Jekh file, `index.html`: bi CDN, bi externe fonturya vaj scripturya, bi trackingo, bi contourya. Jekh strikto CSP phandel le rețeakere ligaturen; jekh service worker kešil i aplikacia vaš te startil offline. Le ekhe ikerde datenge si ćire preferințe (`table-fara-frontiere.prefs`, ande kadava browseri).

## Licenca

MIT — dikh o file `LICENSE`. O header le `index.html`-eskoro thaj o lekhimos le interfaceskoro phenen e ekhi licenca (jekh purani lipimasko „CC-BY-SA 4.0“ ando interface sas anglal ikaldo ando auditi, 2026-10-11, vaš te ikalel e kontradikcia).

## Marke

Le anava le xelimatengere si komercialo anava lengere stapanenge, phirade deskriptivo; o proiekto naj pashal lende.

## Audit

Audit: 2026-10-10 — verifikime le Playwright thaj axe-core (WCAG 2.1 AA, le duj teme); verifikime ando kodo: bi `fetch`/CDN, strikto CSP (`default-src 'self'`, script pala hash katar o raundo 6). Kerdo tikno: kontrasto pe o aktivo filtru ando parno tema, dekorativo checkbox so šaj te kerel focus.

## Istoria / Changelog

### 1.2.6 — 2026-10-23
- Preferințe: le nelikhe valorya ando `localStorage` (tema, baro, greutate) si ignorime; anglal jekh nelikhi greutate xelelas sar „Avansato“ sa na sas ni jekh buton sikavdo sar alosardo.

### 1.2.5 — 2026-10-23

- Le ključurya le local storage-eskere si akana le prefixosa `table-fara-frontiere.` (`FFF.store.migrate` ando start, anglal sako cititos): le datenge so isi si ikerde automatik, thaj le purane backupya `.fff.json` šaj te importin pe.

### 1.2.3 — 2026-10-22

fff-kit 1.1.4: le thabimaske targeturya thaj o minimo baro le lekhimaske.

- 1.2.2 — 2026-10-22: fff-kit 1.1.2: PBKDF2 600.000 iteracie, apsrana kontra clickjackingo
- 1.2.1 — 2026-10-22: Šaj te citines pe mobilo (lekhimos ≥ 12 px, maj bare linkura ando footer) thaj jekh nota ando footer kaj le zarya xasnaren Web Crypto (crypto.getRandomValues).

- 1.1.0 — 2026-10-14: Backup thaj marcajo le datenge (fff-kit).

- 1.0.0 — 2026-10-12: i versiya thaj i data le ultimo nevipaskiri si sikavdi ande aplikacia (i prvi numerotimi versiya; ando footer).

Raundo 7:
- **Numerya le punktengere pe e tabla:** le 24 punkta si numerotime pe o kraj la tablako, le ekhe numerenca sar ande lista „⌨ Šajdine ljipya“ („Zar 6: katar 13 → 7“) — anglal i lista xasnarelas numerya so na sas ni kothe pe e tabla. Šaj te garaven pe katar „Setări → Numerya le punktengere“ (i preferința ikerel pe ando ključ `table-fara-frontiere.prefs`). O hash le CSP-eskoro kalkulime palpale; axe-core = 0 violacie pe 1280 thaj 360 px.

Raundo 6:
- **Kerdo tikno:** kana startilas pala o prvo shuvipe le zarengo, e tabla ačhelas phandli (le sikavde mursya na sas thaj le thabimata sas ignorime); akana šaj te ljipines pe laćhe.
- Ghidarimos ando xelimos (o rind le sfaturenge) thaj i lista „⌨ Šajdine ljipya“ vaš tastatura/screen readerya.
- I tema anglunari phirel pala `prefers-color-scheme`; kerdo tikno o kontrasto pe o buton aktivo „Nivelo le AI“ ando parno tema; le titlurya „Setări“ / „Regule ando skurto“ si h3 (sasto ordino).
- CSP: o script si akana alo le hashesa, bi `'unsafe-inline'` vaš scripturya (i aplikacia naj la ni jekh inline handleri). axe-core = 0 violacie pe 1280 thaj 360 px, ande le duj teme, thaj ando xelimos.

Raundo 5:
- Pala o shuvipe le zarengo, o bari buton na ikerel maj o lekhimos „Shuv le zaria“: sikavel „Zaria shuvde“ (vaj „Ljipe le AI“) kana si phandlo; irinel ko „Shuv le zaria“ ando ćiro ljipe.
- Accesibilitate: le titlurya le kartengere le atlaseskere si h2 (sasto ordino tela h1), o blocko le suportoskoro si jekh landmark `complementary`; axe-core = 0 violacie pe 1280 thaj 360 px.

## Autoro

Alexio — Alexandru-Ionuț Chiuță, Centrul StrING (sar phenel pe ande aplikacia). Kontakto: alexio@trom.tf

## Skurto rezumato

Table fără frontiere si jekh atlas ande jekh file le 17 xelimatengo andar e familya le backgammon-eskiri (Western backgammon, grecko Tavli, turcitiko Tavla, Narde, romanikane variante le table thaj maj but) so šaj te xelen pe kontra jekhe local, sikljovne AI le štar nivelenca le zurales, pe jekh unificato motor le regulenge. Si shortcuts la tastaturake; ande localStorage ikerel pe numa preferințe thaj na keren pe ni jekh rețeaki cerinca. I UI si ando romanes (rumunsko). Licenca MIT (dikh LICENSE).
