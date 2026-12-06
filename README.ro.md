# Table fără frontiere

[English](README.md) · **Română** · [Français](README.fr.md) · [Italiano](README.it.md) · [Español](README.es.md) · [Português](README.pt.md) · [Deutsch](README.de.md) · [Magyar](README.hu.md) · [Українська](README.uk.md) · [Romani čhib](README.rmy.md) · [Türkçe](README.tr.md) · [Qırımtatarca](README.crh.md) · [Русский](README.ru.md) · [Српски](README.sr.md) · [Slovenčina](README.sk.md) · [Български](README.bg.md) · [Hrvatski](README.hr.md) · [Ελληνικά](README.el.md) · [ייִדיש](README.yi.md) · [Čeština](README.cs.md) · [Polski](README.pl.md) · [Հայերեն](README.hy.md) · [Русиньскый язык](README.rue.md) · [Shqip](README.sq.md) · [Македонски](README.mk.md) · [Esperanto](README.eo.md) · [Latina](README.la.md)

**Versiune:** 2.2.4 · **Ultima actualizare:** 2026-11-30

Limbile interfeței: **Română, English, Français, Italiano, Español, Português (PT), Deutsch, Magyar**

**Nou în 2.0.0:** *Analiza zarurilor* – după ce termini mutarea, aplicația numără exact câte dintre cele 36 de aruncări ale adversarului te lovesc (sau îți prind o piesă, în variantele cu pin), arată grila aruncărilor periculoase și îți spune dacă exista o variantă mai sigură în tura respectivă. Masa p2p, antrenorul de deschideri și statisticile nu sunt incluse (Plakoto și Fevga existau deja).

17 variante de table jucabile contra unui AI local, într-un singur fișier HTML.

**Live:** https://chiuta.github.io/Table-fara-frontiere/

![Captura de ecran](screenshot.ro.png)

**Nou în 2.1.0:** variantele românești sunt evidențiate (panou „Variantele românești” cu butoane de joc, margine aurie și insignă 🇷🇴 pe carduri) și o analiză a mutărilor compară fiecare tură a ta cu alegerile AI-ului didactic. „Table mijlocite” nu este implementată: regulile sunt marcate **de confirmat** (nu am găsit o sursă verificabilă și nu am inventat reguli). Vezi `CHANGELOG.md`.

## Ce este

Un atlas jucabil al familiei de jocuri „table”: backgammon occidental, Tavli grecesc (Portes, Plakoto, Fevga), Tavla turcească, Tapa bulgărească, Narde rusești, Gul Bara și variante românești cu marț și marț tehnic. Toate rulează pe același motor de joc, cu trei familii de reguli: cu lovire ⚔, cu legare 🔒 și cursă fără lovire →. Adversarul este un AI local, cu rol didactic, nu un motor de turneu.

## Funcții

- 17 variante, între care: Table (românesc), Backgammon (internațional), Nackgammon, Hypergammon, Longgammon, Portes, Tavla, Acey-Deucey, Backgammon rusesc, Plakoto, Tapa, Moultezim / Mahbusa, Fevga, Narde / Table lungi, Gul Bara, Table pe duse (românești, lungi), Table de pierdut (Misère).
- Filtre în atlas: Toate, ★ Esențiale, Românești, Cu lovire, Cu legare, Cursă.
- AI cu patru niveluri: Începător, Mediu, Avansat, Expert (funcție de evaluare, plus căutare expectimax de 1 ply la nivelurile superioare, după descrierea din aplicație).
- Zar de dublare (opțional, cu propunere de dublare din partea AI-ului), scor pe partide, calcul de marț pentru variantele românești.
- **Ghidare în joc:** un rând de indicații sub „Rândul tău” spune ce urmează (arunci, alegi piesa, alegi câmpul, termini tura). **⌨ Mutări posibile** (listă derulantă) arată mutările legale ca butoane („Zar 2: de pe 13 → 11 · lovește”), deci tabla se poate juca și de la tastatură sau cu un cititor de ecran.
- Butoane: **Aruncă zarurile**, **↶ Înapoi**, **Sugestie**, **✓ Termină tura**, **Joc nou**, **Reguli**.
- Temă (☾; la prima deschidere urmează preferința sistemului), mărime text (A), sunet (🔇), ajutor (?) și „Despre acest atlas” (ⓘ).
- Aproximările de reguli sunt marcate pe cartonașul variantei cu „⚠ aproximare”.

## Manual de utilizare

1. Alege o variantă din atlas (sau filtrează după familie) și apasă **▶ Joacă această variantă**.
2. Joci cu piesele albe (●), AI-ul cu cele negre (○). Apasă **Aruncă zarurile**; la o dublă ai patru mutări.
3. Atinge o piesă proprie, apoi câmpul-țintă evidențiat; pentru a scoate o piesă, atinge zona „Scoase”.
4. **↶ Înapoi** anulează ultima mutare din tură; **✓ Termină tura** încheie tura.
5. Din „Reglaje” alegi nivelul AI și, dacă vrei, zarul de dublare.
6. Scurtături de tastatură: **R** aruncă zarurile, **U** înapoi, **Enter** termină tura, **H** sugestie, **N** joc nou, **T** temă, **A** text, **Esc** înapoi / închide.
7. **← Atlas** te întoarce la lista de variante.

## Confidențialitate și rețea

- **Stocare locală (localStorage):** o singură cheie, `table-fara-frontiere.prefs`, cu preferințele tale: temă, mărime text, sunet, nivel AI, opțiunea zarului de dublare și afișarea numerelor de câmp.
- **Rețea:** aplicația nu face cereri de rețea și nu încarcă resurse externe. Linkurile Buy Me a Coffee se deschid doar la clic. Fără telemetrie.

## Rulare locală / offline

Descarcă `index.html` și deschide-l în browser; funcționează fără internet.

## Stare

Stabil, versiunea 2.1.0 (2026-10-27). 17 variante jucabile contra unui AI local cu patru niveluri; analiza zarurilor; analiza mutărilor (euristică, aceeași evaluare ca AI-ul didactic); variante românești evidențiate. Reguli de confirmat: *Table mijlocite* (neimplementată). Un mod multiplayer local unificat între jocuri este planificat, nu implementat. Modificări: `CHANGELOG.md`.

## Offline

Un singur fișier, `index.html`: fără CDN, fără fonturi sau scripturi externe, fără urmărire, fără conturi. O politică CSP strictă blochează conexiunile de rețea; un service worker memorează aplicația pentru pornire offline. Singurele date păstrate sunt preferințele tale (`table-fara-frontiere.prefs`, în acest browser).

## Licență

Apache-2.0 — vezi fișierul `LICENSE`. Antetul din `index.html` și textul din interfață indică aceeași licență (o mențiune anterioară „CC-BY-SA 4.0” din interfață a fost eliminată la audit, 2026-10-11, pentru a elimina contradicția).

## Mărci

Numele de jocuri sunt denumiri comerciale ale deținătorilor lor, folosite descriptiv; proiectul nu este afiliat cu aceștia.

## Audit

Audit: 2026-10-10 — verificat cu Playwright și axe-core (WCAG 2.1 AA, ambele teme); verificat în cod: fără `fetch`/CDN, CSP strict (`default-src 'self'`, script pe hash din runda 6). Corectate: contrast pe filtrul activ în tema luminoasă, checkbox decorativ focalizabil.

## Istoric / Changelog

### 1.2.6 — 2026-10-23
- Preferințe: valorile necunoscute din `localStorage` (temă, mărime, dificultate) sunt ignorate; înainte, o dificultate necunoscută juca drept „Avansat”, dar niciun buton nu apărea selectat.

### 1.2.5 — 2026-10-23

- Cheile din stocarea locală folosesc acum prefixul `table-fara-frontiere.` (`FFF.store.migrate` la pornire, înainte de orice citire): datele existente se păstrează automat, iar copiile `.fff.json` vechi se pot importa în continuare.

### 1.2.3 — 2026-10-22

fff-kit 1.1.4: ținte tactile și text minim.

- 1.2.2 — 2026-10-22: fff-kit 1.1.2: PBKDF2 600 000 iterații, protecție anti-clickjacking
- 1.2.1 — 2026-10-22: Lizibilitate pe mobil (text ≥ 12 px, linkuri mai late în subsol) și mențiune în subsol că zarurile folosesc Web Crypto (crypto.getRandomValues).

- 1.1.0 — 2026-10-14: Copie de rezervă și etichetare date (fff-kit).

- 1.0.0 — 2026-10-12: versiunea și data ultimei actualizări sunt afișate în aplicație (prima versiune numerotată; în subsol).

Runda 7:
- **Numere de câmp pe tablă:** cele 24 de câmpuri sunt numerotate pe marginea tablei, cu aceleași numere ca în lista „⌨ Mutări posibile” („Zar 6: de pe 13 → 7”) — înainte lista folosea numere care nu apăreau nicăieri pe tablă. Se pot ascunde din „Reglaje → Numere câmpuri” (preferința se păstrează în cheia `table-fara-frontiere.prefs`). Hash-ul CSP recalculat; axe-core = 0 violări la 1280 și 360 px.

Runda 6:
- **Corecție:** când începeai tu după zarul de start, tabla rămânea blocată (nu apăreau evidențierile și clicurile erau ignorate); acum poți muta imediat.
- Ghidare în joc (rând de indicații) și listă „⌨ Mutări posibile” pentru tastatură/cititoare de ecran.
- Tema inițială urmează `prefers-color-scheme`; contrast corectat la butonul activ „Nivel AI” în tema luminoasă; titlurile „Reglaje” / „Reguli pe scurt” sunt h3 (ordine corectă).
- CSP: scriptul este acum permis prin hash, fără `'unsafe-inline'` pentru scripturi (aplicația nu are handlere inline). axe-core = 0 violări la 1280 și 360 px, în ambele teme, inclusiv în joc.

Runda 5:
- După aruncarea zarurilor, butonul principal nu mai rămâne cu textul „Aruncă zarurile”: arată „Zaruri aruncate” (sau „Rândul AI-ului”) cât timp e dezactivat; revine la „Aruncă zarurile” la rândul tău.
- Accesibilitate: titlurile cartonașelor din atlas sunt h2 (ordine corectă sub h1), blocul de sprijin este reper `complementary`; axe-core = 0 violări la 1280 și 360 px.

## Autor

Alexio — Alexandru-Ionuț Chiuță, Centrul StrING (după cum este menționat în aplicație). Contact: alexio@trom.tf

## Rezumat

Table fără frontiere este un atlas într-un singur fișier cu 17 jocuri din familia table (table occidentale/backgammon, Tavli grecesc, Tavla turcească, Narde, variante românești de table și altele), jucabile împotriva unui AI local, educațional, cu patru niveluri de dificultate, pe un motor unificat de reguli. Sunt furnizate scurtături de tastatură; în localStorage se stochează doar preferințele și nu se fac cereri de rețea. Interfață în română. Licență Apache-2.0 (vezi LICENSE).
