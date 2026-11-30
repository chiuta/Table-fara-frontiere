# Table fără frontiere

[English](README.md) · [Română](README.ro.md) · [Français](README.fr.md) · [Italiano](README.it.md) · [Español](README.es.md) · [Português](README.pt.md) · [Deutsch](README.de.md) · [Magyar](README.hu.md) · [Українська](README.uk.md) · [Romani čhib](README.rmy.md) · [Türkçe](README.tr.md) · [Qırımtatarca](README.crh.md) · [Русский](README.ru.md) · [Српски](README.sr.md) · [Slovenčina](README.sk.md) · [Български](README.bg.md) · [Hrvatski](README.hr.md) · [Ελληνικά](README.el.md) · [ייִדיש](README.yi.md) · **Čeština** · [Polski](README.pl.md) · [Հայերեն](README.hy.md) · [Русиньскый язык](README.rue.md) · [Shqip](README.sq.md) · [Македонски](README.mk.md) · [Esperanto](README.eo.md) · [Latina](README.la.md)

**Verze:** 2.2.3 · **Poslední aktualizace:** 2026-11-22

Jazyky rozhraní: **Română, English, Français, Italiano, Español, Português (PT), Deutsch, Magyar**

17 variant her z rodiny vrcholáků (backgammon) hratelných proti lokální umělé inteligenci, v jediném souboru HTML.

**Online:** https://chiuta.github.io/Table-fara-frontiere/

![Snímek obrazovky](screenshot.en.png)

**Novinky ve verzi 2.1.0:** rumunské varianty jsou zvýrazněny (panel „Rumunské varianty“ s tlačítky pro přímé hraní, zlatý okraj a odznak 🇷🇴 na jejich kartách) a analýza tahů porovnává každý váš tah s volbami výukové umělé inteligence. „Table mijlocite“ není implementována: její pravidla jsou označena jako *k potvrzení* (nebyl nalezen ověřitelný zdroj a žádná pravidla nebyla vymyšlena). Viz `CHANGELOG.md`.

## Co to je

Hratelný atlas her z rodiny „tables“: západní backgammon, řecké Tavli (Portes, Plakoto, Fevga), turecká Tavla, bulharská Tapa, ruská Narde, Gul Bara a rumunské varianty s marț a technickým marț. Všechny běží na stejném herním enginu, se třemi rodinami pravidel: s vyhazováním ⚔, s blokováním 🔒 a závod bez vyhazování →. Soupeřem je lokální umělá inteligence s výukovou rolí, nikoli turnajový engine.

## Funkce

- 17 variant, včetně: Table (rumunská), Backgammon (mezinárodní), Nackgammon, Hypergammon, Longgammon, Portes, Tavla, Acey-Deucey, Ruský backgammon, Plakoto, Tapa, Moultezim / Mahbusa, Fevga, Narde / Dlouhá tabule, Gul Bara, Table pe duse (rumunská, dlouhá), Table de pierdut (Misère).
- Filtry atlasu: Vše, ★ Základní, Rumunské, S vyhazováním, S blokováním, Závod.
- Umělá inteligence se čtyřmi úrovněmi: Začátečník, Střední, Pokročilá, Expert (vyhodnocovací funkce plus prohledávání expectimax na 1 tah na vyšších úrovních, podle popisu v aplikaci).
- Zdvojovací kostka (volitelná, umělá inteligence navrhuje zdvojení), skóre za hru, výpočet marț pro rumunské varianty.
- **Navádění během hry:** řádek s nápovědou pod „Váš tah“ říká, co následuje (hodit kostkami, vybrat kámen, vybrat pole, ukončit tah). **⌨ Možné tahy** (rozbalovací seznam) zobrazuje povolené tahy jako tlačítka („Kostka 2: z 13 → 11 · vyhazuje“), takže desku lze hrát i klávesnicí nebo čtečkou obrazovky.
- Tlačítka: **Hodit kostkami**, **↶ Zpět**, **Nápověda**, **✓ Ukončit tah**, **Nová hra**, **Pravidla**.
- Motiv (☾; při prvním otevření sleduje systémové nastavení), velikost textu (A), zvuk (🔇), nápověda (?) a „O tomto atlasu“ (ⓘ).
- Aproximace pravidel jsou na kartě varianty označeny „⚠ aproximace“.

## Uživatelská příručka

1. Vyberte variantu z atlasu (nebo filtrujte podle rodiny) a stiskněte **▶ Hrát tuto variantu**.
2. Hrajete bílými kameny (●), umělá inteligence černými (○). Stiskněte **Hodit kostkami**; při dubletu máte čtyři tahy.
3. Klepněte na jeden ze svých kamenů, poté na zvýrazněné cílové pole; chcete-li kámen vyvést, klepněte na oblast „Vyvedené“.
4. **↶ Zpět** vrátí poslední tah v daném kole; **✓ Ukončit tah** kolo ukončí.
5. V „Nastavení“ si vyberete úroveň umělé inteligence a, chcete-li, zdvojovací kostku.
6. Klávesové zkratky: **R** hodí kostkami, **U** zpět, **Enter** ukončí tah, **H** nápověda, **N** nová hra, **T** motiv, **A** text, **Esc** zpět / zavřít.
7. **← Atlas** vás vrátí na seznam variant.

## Soukromí a síť

- **Lokální úložiště (localStorage):** jediný klíč, `table-fara-frontiere.prefs`, s vašimi předvolbami: motiv, velikost textu, zvuk, úroveň umělé inteligence, volba zdvojovací kostky a zobrazení čísel polí.
- **Síť:** aplikace neprovádí žádné síťové požadavky a nenačítá žádné externí zdroje. Odkazy Buy Me a Coffee se otevřou pouze po kliknutí. Žádná telemetrie.

## Spuštění lokálně / offline

Stáhněte si `index.html` a otevřete jej v prohlížeči; funguje bez internetu.

## Stav

Stabilní, verze 2.1.0 (2026-10-27). 17 variant hratelných proti lokální umělé inteligenci se čtyřmi úrovněmi; analýza hodů kostkami; analýza tahů (heuristická, stejné vyhodnocení jako u výukové umělé inteligence); zvýrazněné rumunské varianty. Pravidla k potvrzení: *Table mijlocite* (neimplementována). Jednotný lokální režim pro více hráčů napříč hrami je plánován, není implementován. Změny: `CHANGELOG.md`.

## Offline

Jediný soubor, `index.html`: bez CDN, bez externích písem nebo skriptů, bez sledování, bez účtů. Přísná CSP blokuje síťová spojení; service worker ukládá aplikaci do mezipaměti pro spuštění offline. Jediná uložená data jsou vaše předvolby (`table-fara-frontiere.prefs`, v tomto prohlížeči).

## Licence

MIT — viz soubor `LICENSE`. Hlavička `index.html` a text rozhraní uvádějí stejnou licenci (dřívější zmínka o „CC-BY-SA 4.0“ v rozhraní byla odstraněna během auditu, 2026-10-11, aby se odstranil rozpor).

## Ochranné známky

Názvy her jsou obchodní názvy jejich držitelů, používané popisně; projekt s nimi není nijak spojen.

## Audit

Audit: 2026-10-10 — ověřeno pomocí Playwright a axe-core (WCAG 2.1 AA, oba motivy); ověřeno v kódu: žádný `fetch`/CDN, přísná CSP (`default-src 'self'`, skript podle hashe od 6. kola). Opraveno: kontrast aktivního filtru ve světlém motivu, dekorativní zaškrtávací políčko s možností fokusu.

## Historie / Seznam změn

### 1.2.6 — 2026-10-23
- Předvolby: neznámé hodnoty v `localStorage` (motiv, velikost, obtížnost) se ignorují; dříve se neznámá obtížnost hrála jako „Pokročilá“, přičemž žádné tlačítko nebylo zobrazeno jako vybrané.

### 1.2.5 — 2026-10-23

- Klíče lokálního úložiště mají nyní předponu `table-fara-frontiere.` (`FFF.store.migrate` při spuštění, před jakýmkoli čtením): stávající data se zachovají automaticky a staré zálohy `.fff.json` lze nadále importovat.

### 1.2.3 — 2026-10-22

fff-kit 1.1.4: dotykové plochy a minimální velikost textu.

- 1.2.2 — 2026-10-22: fff-kit 1.1.2: PBKDF2 se 600 000 iteracemi, ochrana proti clickjackingu
- 1.2.1 — 2026-10-22: Čitelnost na mobilech (text ≥ 12 px, větší odkazy v patičce) a poznámka v patičce, že kostky používají Web Crypto (crypto.getRandomValues).

- 1.1.0 — 2026-10-14: Zálohování a označování dat (fff-kit).

- 1.0.0 — 2026-10-12: verze a datum poslední aktualizace se zobrazují v aplikaci (první číslovaná verze; v patičce).

Kolo 7:
- **Čísla polí na desce:** 24 polí je očíslováno na okraji desky, stejnými čísly jako v seznamu „⌨ Možné tahy“ („Kostka 6: z 13 → 7“) — dříve seznam používal čísla, která se nikde na desce nezobrazovala. Lze je skrýt v „Nastavení → Čísla polí“ (předvolba se uchovává v klíči `table-fara-frontiere.prefs`). Hash CSP přepočítán; axe-core = 0 porušení při 1280 a 360 px.

Kolo 6:
- **Oprava:** když jste začínali po úvodním hodu kostkou, deska zůstala zablokovaná (zvýraznění se nezobrazovala a kliknutí se ignorovala); nyní můžete táhnout ihned.
- Navádění během hry (řádek s nápovědou) a seznam „⌨ Možné tahy“ pro klávesnici/čtečky obrazovky.
- Úvodní motiv sleduje `prefers-color-scheme`; opraven kontrast aktivního tlačítka „Úroveň umělé inteligence“ ve světlém motivu; nadpisy „Nastavení“ / „Pravidla ve zkratce“ jsou h3 (správné pořadí).
- CSP: skript je nyní povolen podle hashe, bez `'unsafe-inline'` pro skripty (aplikace nemá inline obslužné rutiny). axe-core = 0 porušení při 1280 a 360 px, v obou motivech, včetně během hry.

Kolo 5:
- Po hodu kostkami hlavní tlačítko již nezachovává text „Hodit kostkami“: když je neaktivní, zobrazuje „Kostky hozeny“ (nebo „Tah umělé inteligence“); ve vašem tahu se vrátí na „Hodit kostkami“.
- Přístupnost: nadpisy karet atlasu jsou h2 (správné pořadí pod h1), blok podpory je orientační bod `complementary`; axe-core = 0 porušení při 1280 a 360 px.

## Autor

Alexio — Alexandru-Ionuț Chiuță, Centrul StrING (jak je uvedeno v aplikaci). Kontakt: alexio@trom.tf

## Shrnutí v angličtině

Table fără frontiere je atlas v jediném souboru se 17 hrami z rodiny vrcholáků (západní backgammon, řecké Tavli, turecká Tavla, Narde, rumunské varianty table a další) hratelnými proti lokální výukové umělé inteligenci se čtyřmi úrovněmi obtížnosti, na jednom jednotném enginu pravidel. K dispozici jsou klávesové zkratky; v localStorage se ukládají pouze předvolby a neprovádějí se žádné síťové požadavky. Rozhraní je v rumunštině. Licence MIT (viz LICENSE).
