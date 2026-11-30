# Table fără frontiere

[English](README.md) · [Română](README.ro.md) · [Français](README.fr.md) · [Italiano](README.it.md) · [Español](README.es.md) · [Português](README.pt.md) · [Deutsch](README.de.md) · [Magyar](README.hu.md) · [Українська](README.uk.md) · [Romani čhib](README.rmy.md) · [Türkçe](README.tr.md) · [Qırımtatarca](README.crh.md) · [Русский](README.ru.md) · [Српски](README.sr.md) · **Slovenčina** · [Български](README.bg.md) · [Hrvatski](README.hr.md) · [Ελληνικά](README.el.md) · [ייִדיש](README.yi.md) · [Čeština](README.cs.md) · [Polski](README.pl.md) · [Հայերեն](README.hy.md) · [Русиньскый язык](README.rue.md) · [Shqip](README.sq.md) · [Македонски](README.mk.md) · [Esperanto](README.eo.md) · [Latina](README.la.md)

**Verzia:** 2.2.3 · **Posledná aktualizácia:** 2026-11-22

Jazyky rozhrania: **Română, English, Français, Italiano, Español, Português (PT), Deutsch, Magyar**

17 variantov hier z rodiny backgammonu hrateľných proti lokálnej umelej inteligencii, v jedinom súbore HTML.

**Naživo:** https://chiuta.github.io/Table-fara-frontiere/

![Snímka obrazovky](screenshot.en.png)

**Novinky vo verzii 2.1.0:** rumunské varianty sú zvýraznené (panel „Rumunské varianty“ s tlačidlami na priame hranie, zlatý okraj a odznak 🇷🇴 na ich kartách) a analýza ťahov porovnáva každý váš ťah s voľbami výukovej umelej inteligencie. „Table mijlocite“ nie je implementovaná: jej pravidlá sú označené ako *na potvrdenie* (nenašiel sa overiteľný zdroj a nijaké pravidlá sa nevymysleli). Pozri `CHANGELOG.md`.

## Čo to je

Hrateľný atlas hier z rodiny „tables“: západný backgammon, grécke Tavli (Portes, Plakoto, Fevga), turecká Tavla, bulharská Tapa, ruská Narde, Gul Bara a rumunské varianty s marț a technickým marț. Všetky bežia na rovnakom hernom engine, s tromi rodinami pravidiel: s vyhadzovaním ⚔, s blokovaním 🔒 a pretek bez vyhadzovania →. Súperom je lokálna umelá inteligencia s výukovou úlohou, nie turnajový engine.

## Funkcie

- 17 variantov, vrátane: Table (rumunská), Backgammon (medzinárodný), Nackgammon, Hypergammon, Longgammon, Portes, Tavla, Acey-Deucey, Ruský backgammon, Plakoto, Tapa, Moultezim / Mahbusa, Fevga, Narde / Dlhá tabuľa, Gul Bara, Table pe duse (rumunská, dlhá), Table de pierdut (Misère).
- Filtre atlasu: Všetky, ★ Základné, Rumunské, S vyhadzovaním, S blokovaním, Preteky.
- Umelá inteligencia so štyrmi úrovňami: Začiatočník, Stredná, Pokročilá, Expert (vyhodnocovacia funkcia plus 1-ťahové prehľadávanie expectimax na vyšších úrovniach, podľa popisu v aplikácii).
- Zdvojovacia kocka (voliteľná, umelá inteligencia navrhuje zdvojenia), skóre za hru, výpočet marț pre rumunské varianty.
- **Navádzanie počas hry:** riadok s nápovedou pod „Váš ťah“ hovorí, čo nasleduje (hodiť kockami, vybrať kameň, vybrať pole, ukončiť ťah). **⌨ Možné ťahy** (rozbaľovací zoznam) zobrazuje povolené ťahy ako tlačidlá („Kocka 2: z 13 → 11 · vyhadzuje“), takže dosku možno hrať aj klávesnicou alebo čítačkou obrazovky.
- Tlačidlá: **Hodiť kockami**, **↶ Späť**, **Nápoveda**, **✓ Ukončiť ťah**, **Nová hra**, **Pravidlá**.
- Téma (☾; pri prvom otvorení sleduje systémové nastavenie), veľkosť textu (A), zvuk (🔇), pomocník (?) a „O tomto atlase“ (ⓘ).
- Aproximácie pravidiel sú na karte variantu označené „⚠ aproximácia“.

## Používateľská príručka

1. Vyberte variant z atlasu (alebo filtrujte podľa rodiny) a stlačte **▶ Hrať tento variant**.
2. Hráte bielymi kameňmi (●), umelá inteligencia čiernymi (○). Stlačte **Hodiť kockami**; pri dubléte máte štyri ťahy.
3. Ťuknite na jeden zo svojich kameňov, potom na zvýraznené cieľové pole; ak chcete kameň vyradiť, ťuknite na oblasť „Vyradené“.
4. **↶ Späť** zruší posledný ťah v danom kole; **✓ Ukončiť ťah** ukončí kolo.
5. V „Nastaveniach“ si vyberiete úroveň umelej inteligencie a, ak chcete, zdvojovaciu kocku.
6. Klávesové skratky: **R** hodí kockami, **U** späť, **Enter** ukončí ťah, **H** nápoveda, **N** nová hra, **T** téma, **A** text, **Esc** späť / zavrieť.
7. **← Atlas** vás vráti na zoznam variantov.

## Súkromie a sieť

- **Lokálne úložisko (localStorage):** jediný kľúč, `table-fara-frontiere.prefs`, s vašimi predvoľbami: téma, veľkosť textu, zvuk, úroveň umelej inteligencie, možnosť zdvojovacej kocky a zobrazenie čísel polí.
- **Sieť:** aplikácia nevykonáva žiadne sieťové požiadavky a nenačítava žiadne externé zdroje. Odkazy Buy Me a Coffee sa otvoria len po kliknutí. Žiadna telemetria.

## Spustenie lokálne / offline

Stiahnite si `index.html` a otvorte ho v prehliadači; funguje bez internetu.

## Stav

Stabilná, verzia 2.1.0 (2026-10-27). 17 variantov hrateľných proti lokálnej umelej inteligencii so štyrmi úrovňami; analýza hodov kockami; analýza ťahov (heuristická, rovnaké vyhodnotenie ako výuková umelá inteligencia); zvýraznené rumunské varianty. Pravidlá na potvrdenie: *Table mijlocite* (neimplementovaná). Jednotný lokálny režim pre viacerých hráčov naprieč hrami je plánovaný, nie implementovaný. Zmeny: `CHANGELOG.md`.

## Offline

Jediný súbor, `index.html`: bez CDN, bez externých písiem alebo skriptov, bez sledovania, bez účtov. Prísna CSP blokuje sieťové spojenia; service worker ukladá aplikáciu do vyrovnávacej pamäte na spustenie offline. Jediné uložené údaje sú vaše predvoľby (`table-fara-frontiere.prefs`, v tomto prehliadači).

## Licencia

MIT — pozri súbor `LICENSE`. Hlavička `index.html` a text rozhrania uvádzajú tú istú licenciu (skoršia zmienka o „CC-BY-SA 4.0“ v rozhraní bola odstránená počas auditu, 2026-10-11, aby sa odstránil rozpor).

## Ochranné známky

Názvy hier sú obchodné názvy ich držiteľov, používané opisne; projekt s nimi nie je nijako spojený.

## Audit

Audit: 2026-10-10 — overené pomocou Playwright a axe-core (WCAG 2.1 AA, obe témy); overené v kóde: žiadny `fetch`/CDN, prísna CSP (`default-src 'self'`, skript podľa hashu od 6. kola). Opravené: kontrast aktívneho filtra vo svetlej téme, dekoratívne zaškrtávacie políčko s možnosťou fokusu.

## História / Zoznam zmien

### 1.2.6 — 2026-10-23
- Predvoľby: neznáme hodnoty v `localStorage` (téma, veľkosť, obtiažnosť) sa ignorujú; predtým sa neznáma obtiažnosť hrala ako „Pokročilá“, pričom žiadne tlačidlo nebolo zobrazené ako vybrané.

### 1.2.5 — 2026-10-23

- Kľúče lokálneho úložiska majú teraz predponu `table-fara-frontiere.` (`FFF.store.migrate` pri spustení, pred akýmkoľvek čítaním): existujúce údaje sa zachovajú automaticky a staré zálohy `.fff.json` sa dajú naďalej importovať.

### 1.2.3 — 2026-10-22

fff-kit 1.1.4: dotykové plochy a minimálna veľkosť textu.

- 1.2.2 — 2026-10-22: fff-kit 1.1.2: PBKDF2 so 600 000 iteráciami, ochrana proti clickjackingu
- 1.2.1 — 2026-10-22: Čitateľnosť na mobiloch (text ≥ 12 px, väčšie odkazy v pätičke) a poznámka v pätičke, že kocky používajú Web Crypto (crypto.getRandomValues).

- 1.1.0 — 2026-10-14: Zálohovanie a označovanie údajov (fff-kit).

- 1.0.0 — 2026-10-12: verzia a dátum poslednej aktualizácie sa zobrazujú v aplikácii (prvá číslovaná verzia; v pätičke).

Kolo 7:
- **Čísla polí na doske:** 24 polí je očíslovaných na okraji dosky, rovnakými číslami ako v zozname „⌨ Možné ťahy“ („Kocka 6: z 13 → 7“) — predtým zoznam používal čísla, ktoré sa nikde na doske nezobrazovali. Možno ich skryť v „Nastavenia → Čísla polí“ (predvoľba sa uchováva v kľúči `table-fara-frontiere.prefs`). Hash CSP prepočítaný; axe-core = 0 porušení pri 1280 a 360 px.

Kolo 6:
- **Oprava:** keď ste začínali po úvodnom hode kockou, doska zostala zablokovaná (zvýraznenia sa nezobrazovali a kliknutia sa ignorovali); teraz môžete ťahať hneď.
- Navádzanie počas hry (riadok s nápovedou) a zoznam „⌨ Možné ťahy“ pre klávesnicu/čítačky obrazovky.
- Úvodná téma sleduje `prefers-color-scheme`; opravený kontrast aktívneho tlačidla „Úroveň umelej inteligencie“ vo svetlej téme; nadpisy „Nastavenia“ / „Pravidlá v skratke“ sú h3 (správne poradie).
- CSP: skript je teraz povolený podľa hashu, bez `'unsafe-inline'` pre skripty (aplikácia nemá inline obsluhy udalostí). axe-core = 0 porušení pri 1280 a 360 px, v oboch témach, vrátane počas hry.

Kolo 5:
- Po hode kockami hlavné tlačidlo už nezachováva text „Hodiť kockami“: počas neaktívneho stavu zobrazuje „Kocky hodené“ (alebo „Ťah umelej inteligencie“); vo vašom ťahu sa vráti na „Hodiť kockami“.
- Prístupnosť: nadpisy kariet atlasu sú h2 (správne poradie pod h1), blok podpory je orientačný bod `complementary`; axe-core = 0 porušení pri 1280 a 360 px.

## Autor

Alexio — Alexandru-Ionuț Chiuță, Centrul StrING (ako je uvedené v aplikácii). Kontakt: alexio@trom.tf

## Zhrnutie v angličtine

Table fără frontiere je atlas v jedinom súbore s 17 hrami z rodiny backgammonu (západný backgammon, grécke Tavli, turecká Tavla, Narde, rumunské varianty table a ďalšie) hrateľnými proti lokálnej výukovej umelej inteligencii so štyrmi úrovňami obtiažnosti, na jednom jednotnom engine pravidiel. K dispozícii sú klávesové skratky; v localStorage sa ukladajú iba predvoľby a nevykonávajú sa žiadne sieťové požiadavky. Rozhranie je v rumunčine. Licencia MIT (pozri LICENSE).
