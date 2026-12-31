# Table fără frontiere

[English](README.md) · [Română](README.ro.md) · [Français](README.fr.md) · [Italiano](README.it.md) · [Español](README.es.md) · [Português](README.pt.md) · [Deutsch](README.de.md) · [Magyar](README.hu.md) · [Українська](README.uk.md) · [Romani čhib](README.rmy.md) · [Türkçe](README.tr.md) · [Qırımtatarca](README.crh.md) · [Русский](README.ru.md) · [Српски](README.sr.md) · [Slovenčina](README.sk.md) · [Български](README.bg.md) · **Hrvatski** · [Ελληνικά](README.el.md) · [ייִדיש](README.yi.md) · [Čeština](README.cs.md) · [Polski](README.pl.md) · [Հայերեն](README.hy.md) · [Русиньскый язык](README.rue.md) · [Shqip](README.sq.md) · [Македонски](README.mk.md) · [Esperanto](README.eo.md) · [Latina](README.la.md)

**Verzija:** 2.2.3 · **Zadnje ažuriranje:** 2026-11-22

Jezici sučelja: **Română, English, Français, Italiano, Español, Português (PT), Deutsch, Magyar**

17 varijanti igara iz obitelji backgammona koje se igraju protiv lokalne umjetne inteligencije, u jednoj HTML datoteci.

**Uživo:** https://chiuta.github.io/Table-fara-frontiere/

![Snimka zaslona](screenshot.en.png)

**Novo u verziji 2.1.0:** rumunjske varijante su istaknute (ploča „Rumunjske varijante“ s gumbima za izravno igranje, zlatni rub i značka 🇷🇴 na njihovim karticama), a analiza poteza uspoređuje svaki vaš potez s izborima edukativne umjetne inteligencije. „Table mijlocite“ nije implementirana: njezina su pravila označena kao *za potvrdu* (nije pronađen provjerljiv izvor i nikakva pravila nisu izmišljena). Vidi `CHANGELOG.md`.

## Što je to

Atlas igara iz obitelji „tables“ u kojem se može igrati: zapadni backgammon, grčki Tavli (Portes, Plakoto, Fevga), turska Tavla, bugarska Tapa, ruska Narde, Gul Bara i rumunjske varijante s marț i tehničkim marț. Sve rade na istom pogonu igre, s tri obitelji pravila: s udaranjem ⚔, s blokiranjem 🔒 i utrka bez udaranja →. Protivnik je lokalna umjetna inteligencija s edukativnom ulogom, a ne turnirski pogon.

## Značajke

- 17 varijanti, uključujući: Table (rumunjska), Backgammon (međunarodni), Nackgammon, Hypergammon, Longgammon, Portes, Tavla, Acey-Deucey, Ruski backgammon, Plakoto, Tapa, Moultezim / Mahbusa, Fevga, Narde / Duga ploča, Gul Bara, Table pe duse (rumunjska, duga), Table de pierdut (Misère).
- Filtri atlasa: Sve, ★ Osnovne, Rumunjske, S udaranjem, S blokiranjem, Utrka.
- Umjetna inteligencija s četiri razine: Početnik, Srednja, Napredna, Stručnjak (funkcija procjene, uz pretraživanje expectimax dubine 1 na višim razinama, prema opisu u aplikaciji).
- Kocka udvostručenja (neobavezna, a umjetna inteligencija predlaže udvostručenja), rezultat po partiji, izračun marț za rumunjske varijante.
- **Vođenje tijekom igre:** redak s savjetima ispod „Vaš potez“ govori što slijedi (bacanje kockica, odabir pula, odabir polja, završetak poteza). **⌨ Mogući potezi** (padajući popis) prikazuje dopuštene poteze kao gumbe („Kockica 2: s 13 → 11 · udara“), pa se ploča može igrati i tipkovnicom ili čitačem zaslona.
- Gumbi: **Baci kockice**, **↶ Natrag**, **Savjet**, **✓ Završi potez**, **Nova igra**, **Pravila**.
- Tema (☾; pri prvom otvaranju prati postavku sustava), veličina teksta (A), zvuk (🔇), pomoć (?) i „O ovom atlasu“ (ⓘ).
- Aproksimacije pravila označene su na kartici varijante s „⚠ aproksimacija“.

## Korisnički vodič

1. Odaberite varijantu iz atlasa (ili filtrirajte po obitelji) i pritisnite **▶ Igraj ovu varijantu**.
2. Vi igrate bijelim pulovima (●), umjetna inteligencija crnima (○). Pritisnite **Baci kockice**; kod dubleta imate četiri poteza.
3. Dodirnite jedan od svojih pulova, zatim istaknuto ciljno polje; da biste izbacili pul, dodirnite područje „Izbačeni“.
4. **↶ Natrag** poništava zadnji potez u redu; **✓ Završi potez** završava red.
5. U „Postavkama“ birate razinu umjetne inteligencije i, ako želite, kocku udvostručenja.
6. Tipkovni prečaci: **R** baca kockice, **U** natrag, **Enter** završava potez, **H** savjet, **N** nova igra, **T** tema, **A** tekst, **Esc** natrag / zatvori.
7. **← Atlas** vas vraća na popis varijanti.

## Privatnost i mreža

- **Lokalna pohrana (localStorage):** jedan jedini ključ, `table-fara-frontiere.prefs`, s vašim postavkama: tema, veličina teksta, zvuk, razina umjetne inteligencije, opcija kocke udvostručenja i prikaz brojeva polja.
- **Mreža:** aplikacija ne šalje mrežne zahtjeve i ne učitava vanjske resurse. Poveznice Buy Me a Coffee otvaraju se samo klikom. Bez telemetrije.

## Pokretanje lokalno / izvan mreže

Preuzmite `index.html` i otvorite ga u pregledniku; radi bez interneta.

## Status

Stabilna, verzija 2.1.0 (2026-10-27). 17 varijanti koje se igraju protiv lokalne umjetne inteligencije s četiri razine; analiza bacanja kockica; analiza poteza (heuristička, ista procjena kao kod edukativne umjetne inteligencije); istaknute rumunjske varijante. Pravila za potvrdu: *Table mijlocite* (nije implementirana). Jedinstveni lokalni način za više igrača kroz sve igre planiran je, nije implementiran. Promjene: `CHANGELOG.md`.

## Izvan mreže

Jedna datoteka, `index.html`: bez CDN-a, bez vanjskih fontova ili skripti, bez praćenja, bez računa. Stroga CSP blokira mrežne veze; service worker sprema aplikaciju u predmemoriju za pokretanje izvan mreže. Jedini pohranjeni podaci su vaše postavke (`table-fara-frontiere.prefs`, u ovom pregledniku).

## Licencija

MIT — vidi datoteku `LICENSE`. Zaglavlje datoteke `index.html` i tekst sučelja navode istu licenciju (raniji spomen „CC-BY-SA 4.0“ u sučelju uklonjen je tijekom revizije, 2026-10-11, kako bi se uklonila proturječnost).

## Zaštitni znakovi

Nazivi igara trgovački su nazivi njihovih nositelja, upotrijebljeni opisno; projekt nije povezan s njima.

## Revizija

Revizija: 2026-10-10 — provjereno pomoću Playwrighta i axe-corea (WCAG 2.1 AA, obje teme); provjereno u kodu: nema `fetch`/CDN, stroga CSP (`default-src 'self'`, skripta po hashu od 6. kruga). Ispravljeno: kontrast aktivnog filtra u svijetloj temi, dekorativni potvrdni okvir koji može dobiti fokus.

## Povijest / Dnevnik promjena

### 1.2.6 — 2026-10-23
- Postavke: nepoznate vrijednosti u `localStorage` (tema, veličina, težina) se zanemaruju; prije se nepoznata težina igrala kao „Napredna“, a nijedan gumb nije bio prikazan kao odabran.

### 1.2.5 — 2026-10-23

- Ključevi lokalne pohrane sada imaju prefiks `table-fara-frontiere.` (`FFF.store.migrate` pri pokretanju, prije bilo kakvog čitanja): postojeći se podaci automatski zadržavaju, a stare `.fff.json` sigurnosne kopije i dalje se mogu uvesti.

### 1.2.3 — 2026-10-22

fff-kit 1.1.4: dodirne površine i minimalna veličina teksta.

- 1.2.2 — 2026-10-22: fff-kit 1.1.2: PBKDF2 sa 600 000 iteracija, zaštita od clickjackinga
- 1.2.1 — 2026-10-22: Čitljivost na mobitelima (tekst ≥ 12 px, veće poveznice u podnožju) i napomena u podnožju da kockice koriste Web Crypto (crypto.getRandomValues).

- 1.1.0 — 2026-10-14: Sigurnosne kopije i označavanje podataka (fff-kit).

- 1.0.0 — 2026-10-12: verzija i datum zadnjeg ažuriranja prikazuju se u aplikaciji (prva numerirana verzija; u podnožju).

Krug 7:
- **Brojevi polja na ploči:** 24 polja numerirana su na rubu ploče, istim brojevima kao u popisu „⌨ Mogući potezi“ („Kockica 6: s 13 → 7“) — prije je popis koristio brojeve koji se nigdje nisu pojavljivali na ploči. Mogu se sakriti u „Postavke → Brojevi polja“ (postavka se čuva u ključu `table-fara-frontiere.prefs`). CSP hash ponovno izračunat; axe-core = 0 kršenja na 1280 i 360 px.

Krug 6:
- **Ispravak:** kad ste počinjali nakon početnog bacanja kockice, ploča je ostajala blokirana (isticanja se nisu pojavljivala, a klikovi su se zanemarivali); sada možete odmah igrati.
- Vođenje tijekom igre (redak sa savjetima) i popis „⌨ Mogući potezi“ za tipkovnicu/čitače zaslona.
- Početna tema prati `prefers-color-scheme`; ispravljen kontrast na aktivnom gumbu „Razina umjetne inteligencije“ u svijetloj temi; naslovi „Postavke“ / „Pravila ukratko“ su h3 (ispravan redoslijed).
- CSP: skripta je sada dopuštena po hashu, bez `'unsafe-inline'` za skripte (aplikacija nema ugrađenih rukovatelja). axe-core = 0 kršenja na 1280 i 360 px, u obje teme, uključujući tijekom igre.

Krug 5:
- Nakon bacanja kockica glavni gumb više ne zadržava tekst „Baci kockice“: dok je onemogućen, prikazuje „Kockice bačene“ (ili „Potez umjetne inteligencije“); na vaš potez vraća se na „Baci kockice“.
- Pristupačnost: naslovi kartica atlasa su h2 (ispravan redoslijed ispod h1), blok za podršku je orijentir `complementary`; axe-core = 0 kršenja na 1280 i 360 px.

## Autor

Alexio — Alexandru-Ionuț Chiuță, Centrul StrING (kako je navedeno u aplikaciji). Kontakt: alexio@trom.tf

## Sažetak na engleskom

Table fără frontiere je atlas u jednoj datoteci od 17 igara iz obitelji backgammona (zapadni backgammon, grčki Tavli, turska Tavla, Narde, rumunjske varijante table i druge) koje se igraju protiv lokalne, edukativne umjetne inteligencije s četiri razine težine, na jednom jedinstvenom pogonu pravila. Osigurani su tipkovni prečaci; u localStorage se pohranjuju samo postavke i ne šalju se nikakvi mrežni zahtjevi. Sučelje je na rumunjskom. Licencirano pod MIT-om (vidi LICENSE).
