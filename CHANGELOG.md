# Changelog — Table fără frontiere

Format: [SemVer](https://semver.org/lang/ro/) MAJOR.MINOR.PATCH. Istoricul versiunilor 1.x se află în secțiunea „Istoric / Changelog” din `README.ro.md`.

## 2.3.2 — 2026-12-27

- Tura fără mutări nu mai blochează jocul; ordinea zarurilor și a pieselor e liberă
- fff-kit 1.8.5: bara de zoom nu mai acoperă controale; anularea importului și sincronizarea nu mai pierd date.

## 2.3.1 — 2026-12-27

- «Șterge datele aplicației» golește acum și istoricul (instantaneele locale): la ștergerea cu reîncărcare, datele șterse rămâneau în „mașina timpului” (fff-kit 1.8.4). Dacă ai șters datele înainte de această versiune, apasă butonul încă o dată.

## 2.3.0 — 2026-12-26

- Actualizare automată v2: bara „Este disponibilă o versiune nouă” apare în cele 8 limbi ale interfeței, versiunea nouă se caută la deschidere și la revenirea în filă, iar orice republicare a paginii (nu doar schimbarea numărului de versiune) e detectată; pagina se reîncarcă doar după „Actualizează”.
- Hash de integritate corectat pe eticheta `<html>`.

## 2.2.5 — 2026-12-13

Audit adversarial (13 decembrie 2026):

- **Funcțional:** CSP-ul refuza scriptul jocului (hash rămas de dinaintea relicențierii), deci pagina publică nu pornea; hash-uri recalculate.
- **SEO:** `rel=canonical`, `og:url`, `og:image` (captura din depozit), `og:site_name`, card Twitter, date structurate JSON-LD `WebApplication`, `meta referrer`, `robots.txt` și `sitemap.xml`; descrierea `meta` scurtată sub 160 de caractere.

## 2.2.4 — 2026-11-30

fff-kit 1.8.2 + fff-texturi 1.2.0: bara de distribuire strânsă implicit pe orice ecran; «Buy Me a Coffee» apare după câteva minute de utilizare activă, fără să acopere alte elemente; contrast garantat (WCAG) pentru textul de pe texturile fractale.

## 2.2.3 — 2026-11-20

- fff-kit 1.8.1: când `localStorage`/`sessionStorage` aruncă sau lipsesc (cookie-uri și date de site blocate, WebView fără stocare, `<iframe sandbox>`), kitul pune în loc o stocare în memorie, iar pagina pornește în loc să se oprească; datele nu se păstrează după închiderea paginii
- fff-kit 1.8.1: ghidajul care mărește controalele mici la 44 px măsoară acum și lățimea corpului paginii și a părintelui, deci un rând de butoane nu mai poate ieși din ecran (grupul rămâne neatins când mărirea l-ar depăși)

## 2.2.2 — 2026-11-17

- Compatibilitate cu browsere mai vechi (Chrome/Edge 55+, Firefox 52+, Safari 10.1+/iOS 10.3+): kitul 1.8.0 aduce stratul de compatibilitate (rezerve pentru API-urile care lipsesc în motoarele vechi), iar sintaxa JavaScript mai nouă decât ES2017 a fost înlocuită cu forme echivalente acolo unde exista; expresiile regulate noi și `import()` trec prin rezerve. Fără modificări de funcționalitate intenționate. Verificat cu parser ES2017 și într-un motor vechi simulat, nu pe dispozitive reale.

## 2.2.1 — 2026-11-15

- New: social-sharing buttons (vertical, on the left edge; no external scripts, plain links opened only on click); the magnifier zoom and “fit screen” bar returns to the right edge, vertically centred; fixed overlapping layout at high zoom (panels sized in vh/vw no longer overflow the screen).

## 2.2.0 — 2026-11-15

- New: accessibility on every screen — the “Aa” button (text size, high contrast, no animations, readable text, underlined links, read aloud), a “Back to top” arrow and “Skip to content”; the window always fits the screen; the magnifier zoom and “fit screen” controls now sit on the left edge (fff-kit 1.6.0).

## 2.1.8 — 2026-11-15

- Nou: texturi fractale hiper-detaliate (fff-texturi 1.1.2) — fundalul și suprafețele mari (carduri, panouri, antete, butoane; filele și dialogurile ascunse la încărcare, când se deschid) primesc un material generat local (WebGL2, fără rețea și fără imagini), care se repetă fără cusătură; culorile aplicației rămân ale ei. Se oprește din dialogul „Transparență” sau cu `?notex=1`.

## 2.1.1 — 2026-11-03

Turneu și clasament Elo local (motor comun de jocuri), rezultate notate de mână

## 2.1.0 — 2026-11-02 (reîmprospătare kit)

- Nou (kit): **Sincronizare între dispozitive** (`FFF.sync`) — în dialogul «Transparență» (clic pe versiune → Copie de siguranță): conectezi două dispozitive direct (WebRTC, cod/QR, fără server și fără cont) și își schimbă datele aplicației; cea mai recentă valoare câștigă, secretele (chei API, parole) nu se trimit, ștergerile nu se propagă. Aplicarea trece prin importul kitului (confirmare, chei permise, rollback).
- Nou (kit): **Istoric local — «mașina timpului»** (`FFF.history`) — instantanee automate ale datelor (IndexedDB, fără secrete), diferență față de starea curentă și restaurare reversibilă; «Șterge datele aplicației» șterge și istoricul.
- Module adăugate: `qr`, `p2p`, `sync`, `history` (+~140 KB). Versiunea aplicației nu se schimbă.

## 2.1.0 — 2026-10-27

### Adăugat
- **Variantele românești evidențiate:** panou „Variantele românești” deasupra listei (cu butoane directe de joc pentru *Table (românesc)* și *Table pe duse (lungi)*), card cu margine aurie și insignă 🇷🇴 pentru variantele cu eticheta `ro`. Filtrul „Românești” rămâne.
- **Table mijlocite — reguli de confirmat.** Panoul spune explicit că această variantă nu este implementată: am căutat o descriere verificabilă (articole generale și regulamente de competiție în limba română) și nu am găsit-o, deci nu am inventat reguli. Va fi adăugată doar cu o sursă.
- **Analiza mutărilor:** după fiecare tură a ta, aplicația compară poziția aleasă cu celelalte poziții posibile la aceeași aruncare, folosind aceeași evaluare ca AI-ul didactic (evaluare statică + cel mai bun răspuns al adversarului, pentru cele mai bune 8 candidate și pentru alegerea ta). Arată calificativul (cea mai bună / bună / inexactă / greșeală), pierderea în puncte ale evaluării, locul și alegerea AI-ului; la sfârșit, rezumatul și pierderea medie. Este euristică, nu un motor de turneu, iar textul din aplicație o spune. Comutator „Analiză după fiecare tură” (salvat în preferințe, cheia `an`). Turele forțate (o singură poziție finală posibilă) sunt marcate ca atare.
- Texte în cele 8 limbi (fr/it/es/pt/hu/de: traduceri automate, neverificate nativ).
- Teste noi: `tests/move-analysis.test.mjs` (variante românești, analiză determinist pe 5 variante, ture forțate, calibrare, tururi reale, comutator).

### Neschimbat
- Motorul, AI-ul, analiza zarurilor (2.0.0). Offline: un singur `index.html`, fără CDN, fără urmărire, fără conturi. Hash-urile CSP ale scripturilor inline au fost recalculate.
- „Mod multiplayer local unificat” între jocuri: **planificat**, nu implementat.
