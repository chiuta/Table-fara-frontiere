# Table fără frontiere

[English](README.md) · [Română](README.ro.md) · [Français](README.fr.md) · [Italiano](README.it.md) · [Español](README.es.md) · [Português](README.pt.md) · [Deutsch](README.de.md) · [Magyar](README.hu.md) · [Українська](README.uk.md) · [Romani čhib](README.rmy.md) · [Türkçe](README.tr.md) · [Qırımtatarca](README.crh.md) · [Русский](README.ru.md) · [Српски](README.sr.md) · [Slovenčina](README.sk.md) · [Български](README.bg.md) · [Hrvatski](README.hr.md) · [Ελληνικά](README.el.md) · [ייִדיש](README.yi.md) · [Čeština](README.cs.md) · **Polski** · [Հայերեն](README.hy.md) · [Русиньскый язык](README.rue.md) · [Shqip](README.sq.md) · [Македонски](README.mk.md) · [Esperanto](README.eo.md) · [Latina](README.la.md)

**Wersja:** 2.2.3 · **Ostatnia aktualizacja:** 2026-11-22

Języki interfejsu: **Română, English, Français, Italiano, Español, Português (PT), Deutsch, Magyar**

17 wariantów gier z rodziny tryktraka (backgammon), w które można grać przeciwko lokalnej sztucznej inteligencji, w jednym pliku HTML.

**Na żywo:** https://chiuta.github.io/Table-fara-frontiere/

![Zrzut ekranu](screenshot.en.png)

**Nowości w wersji 2.1.0:** warianty rumuńskie zostały wyróżnione (panel „Warianty rumuńskie” z przyciskami bezpośredniej gry, złota obwódka i odznaka 🇷🇴 na ich kartach), a analiza ruchów porównuje każdy Twój ruch z wyborami edukacyjnej sztucznej inteligencji. „Table mijlocite” nie jest zaimplementowana: jej zasady oznaczono jako *do potwierdzenia* (nie znaleziono weryfikowalnego źródła i nie wymyślono żadnych zasad). Zob. `CHANGELOG.md`.

## Czym to jest

Grywalny atlas gier z rodziny „tables”: zachodni backgammon, grecki Tavli (Portes, Plakoto, Fevga), turecka Tavla, bułgarska Tapa, rosyjska Narde, Gul Bara oraz warianty rumuńskie z marț i technicznym marț. Wszystkie działają na tym samym silniku gry, z trzema rodzinami zasad: z biciem ⚔, z blokowaniem 🔒 i wyścig bez bicia →. Przeciwnikiem jest lokalna sztuczna inteligencja o roli edukacyjnej, a nie silnik turniejowy.

## Funkcje

- 17 wariantów, w tym: Table (rumuński), Backgammon (międzynarodowy), Nackgammon, Hypergammon, Longgammon, Portes, Tavla, Acey-Deucey, Rosyjski backgammon, Plakoto, Tapa, Moultezim / Mahbusa, Fevga, Narde / Długa tabla, Gul Bara, Table pe duse (rumuński, długi), Table de pierdut (Misère).
- Filtry atlasu: Wszystkie, ★ Podstawowe, Rumuńskie, Z biciem, Z blokowaniem, Wyścig.
- Sztuczna inteligencja z czterema poziomami: Początkujący, Średni, Zaawansowany, Ekspert (funkcja oceny, a na wyższych poziomach dodatkowo przeszukiwanie expectimax na 1 ruch, zgodnie z opisem w aplikacji).
- Kostka podwajająca (opcjonalna, sztuczna inteligencja proponuje podwojenia), wynik za partię, obliczanie marț dla wariantów rumuńskich.
- **Wskazówki w trakcie gry:** wiersz podpowiedzi pod napisem „Twój ruch” mówi, co dalej (rzuć kośćmi, wybierz pionek, wybierz pole, zakończ ruch). **⌨ Możliwe ruchy** (lista rozwijana) pokazuje dozwolone ruchy jako przyciski („Kość 2: z 13 → 11 · bije”), dzięki czemu można grać na planszy także z klawiatury lub za pomocą czytnika ekranu.
- Przyciski: **Rzuć kośćmi**, **↶ Cofnij**, **Podpowiedź**, **✓ Zakończ ruch**, **Nowa gra**, **Zasady**.
- Motyw (☾; przy pierwszym otwarciu zgodny z ustawieniem systemu), rozmiar tekstu (A), dźwięk (🔇), pomoc (?) i „O tym atlasie” (ⓘ).
- Przybliżenia zasad są oznaczone na karcie wariantu napisem „⚠ przybliżenie”.

## Instrukcja użytkownika

1. Wybierz wariant z atlasu (lub przefiltruj według rodziny) i naciśnij **▶ Graj w ten wariant**.
2. Grasz białymi pionkami (●), sztuczna inteligencja czarnymi (○). Naciśnij **Rzuć kośćmi**; przy dublecie masz cztery ruchy.
3. Dotknij jednego ze swoich pionków, a następnie podświetlonego pola docelowego; aby zdjąć pionek z planszy, dotknij obszaru „Zdjęte”.
4. **↶ Cofnij** cofa ostatni ruch w danej turze; **✓ Zakończ ruch** kończy turę.
5. W „Ustawieniach” wybierasz poziom sztucznej inteligencji i, jeśli chcesz, kostkę podwajającą.
6. Skróty klawiszowe: **R** rzuca kośćmi, **U** cofa, **Enter** kończy ruch, **H** podpowiedź, **N** nowa gra, **T** motyw, **A** tekst, **Esc** wstecz / zamknij.
7. **← Atlas** wraca do listy wariantów.

## Prywatność i sieć

- **Pamięć lokalna (localStorage):** jeden klucz, `table-fara-frontiere.prefs`, z Twoimi preferencjami: motyw, rozmiar tekstu, dźwięk, poziom sztucznej inteligencji, opcja kostki podwajającej i wyświetlanie numerów pól.
- **Sieć:** aplikacja nie wykonuje żadnych żądań sieciowych i nie ładuje żadnych zasobów zewnętrznych. Linki Buy Me a Coffee otwierają się tylko po kliknięciu. Brak telemetrii.

## Uruchamianie lokalnie / offline

Pobierz `index.html` i otwórz go w przeglądarce; działa bez internetu.

## Status

Stabilna, wersja 2.1.0 (2026-10-27). 17 wariantów, w które można grać przeciwko lokalnej sztucznej inteligencji z czterema poziomami; analiza rzutów kośćmi; analiza ruchów (heurystyczna, ta sama ocena co w edukacyjnej sztucznej inteligencji); wyróżnione warianty rumuńskie. Zasady do potwierdzenia: *Table mijlocite* (niezaimplementowana). Ujednolicony lokalny tryb wieloosobowy dla wszystkich gier jest planowany, niezaimplementowany. Zmiany: `CHANGELOG.md`.

## Offline

Jeden plik, `index.html`: bez CDN, bez zewnętrznych czcionek ani skryptów, bez śledzenia, bez kont. Ścisła CSP blokuje połączenia sieciowe; service worker zapisuje aplikację w pamięci podręcznej na potrzeby uruchamiania offline. Jedyne przechowywane dane to Twoje preferencje (`table-fara-frontiere.prefs`, w tej przeglądarce).

## Licencja

MIT — zob. plik `LICENSE`. Nagłówek `index.html` i tekst interfejsu podają tę samą licencję (wcześniejsza wzmianka o „CC-BY-SA 4.0” w interfejsie została usunięta podczas audytu, 2026-10-11, aby usunąć sprzeczność).

## Znaki towarowe

Nazwy gier są nazwami handlowymi ich właścicieli, używanymi opisowo; projekt nie jest z nimi powiązany.

## Audyt

Audyt: 2026-10-10 — sprawdzono za pomocą Playwright i axe-core (WCAG 2.1 AA, oba motywy); sprawdzono w kodzie: brak `fetch`/CDN, ścisła CSP (`default-src 'self'`, skrypt według skrótu od rundy 6). Naprawiono: kontrast aktywnego filtra w jasnym motywie, dekoracyjne pole wyboru, które mogło otrzymać fokus.

## Historia / Dziennik zmian

### 1.2.6 — 2026-10-23
- Preferencje: nieznane wartości w `localStorage` (motyw, rozmiar, trudność) są ignorowane; wcześniej nieznana trudność była grana jako „Zaawansowany”, a żaden przycisk nie był pokazany jako wybrany.

### 1.2.5 — 2026-10-23

- Klucze pamięci lokalnej mają teraz prefiks `table-fara-frontiere.` (`FFF.store.migrate` przy uruchomieniu, przed jakimkolwiek odczytem): istniejące dane są zachowywane automatycznie, a stare kopie zapasowe `.fff.json` nadal można importować.

### 1.2.3 — 2026-10-22

fff-kit 1.1.4: obszary dotykowe i minimalny rozmiar tekstu.

- 1.2.2 — 2026-10-22: fff-kit 1.1.2: PBKDF2 z 600 000 iteracji, ochrona przed clickjackingiem
- 1.2.1 — 2026-10-22: Czytelność na urządzeniach mobilnych (tekst ≥ 12 px, większe linki w stopce) oraz notatka w stopce, że kości używają Web Crypto (crypto.getRandomValues).

- 1.1.0 — 2026-10-14: Kopie zapasowe i etykietowanie danych (fff-kit).

- 1.0.0 — 2026-10-12: wersja i data ostatniej aktualizacji są wyświetlane w aplikacji (pierwsza numerowana wersja; w stopce).

Runda 7:
- **Numery pól na planszy:** 24 pola są ponumerowane na krawędzi planszy, tymi samymi numerami co na liście „⌨ Możliwe ruchy” („Kość 6: z 13 → 7”) — wcześniej lista używała numerów, które nigdzie nie pojawiały się na planszy. Można je ukryć w „Ustawienia → Numery pól” (preferencja jest zapisywana w kluczu `table-fara-frontiere.prefs`). Skrót CSP przeliczony ponownie; axe-core = 0 naruszeń przy 1280 i 360 px.

Runda 6:
- **Poprawka:** gdy zaczynałeś po początkowym rzucie kością, plansza pozostawała zablokowana (podświetlenia się nie pojawiały, a kliknięcia były ignorowane); teraz możesz ruszać od razu.
- Wskazówki w trakcie gry (wiersz podpowiedzi) i lista „⌨ Możliwe ruchy” dla klawiatury/czytników ekranu.
- Początkowy motyw jest zgodny z `prefers-color-scheme`; poprawiono kontrast aktywnego przycisku „Poziom sztucznej inteligencji” w jasnym motywie; nagłówki „Ustawienia” / „Zasady w skrócie” to h3 (poprawna kolejność).
- CSP: skrypt jest teraz dozwolony według skrótu, bez `'unsafe-inline'` dla skryptów (aplikacja nie ma wbudowanych procedur obsługi). axe-core = 0 naruszeń przy 1280 i 360 px, w obu motywach, także w trakcie gry.

Runda 5:
- Po rzucie kośćmi główny przycisk nie zachowuje już tekstu „Rzuć kośćmi”: gdy jest nieaktywny, pokazuje „Kości rzucone” (lub „Ruch sztucznej inteligencji”); w Twoim ruchu wraca do „Rzuć kośćmi”.
- Dostępność: tytuły kart atlasu to h2 (poprawna kolejność pod h1), blok wsparcia jest punktem orientacyjnym `complementary`; axe-core = 0 naruszeń przy 1280 i 360 px.

## Autor

Alexio — Alexandru-Ionuț Chiuță, Centrul StrING (jak podano w aplikacji). Kontakt: alexio@trom.tf

## Streszczenie angielskie

Table fără frontiere to atlas w jednym pliku zawierający 17 gier z rodziny tryktraka (zachodni backgammon, grecki Tavli, turecka Tavla, Narde, rumuńskie warianty table i inne), w które można grać przeciwko lokalnej, edukacyjnej sztucznej inteligencji z czterema poziomami trudności, na jednym ujednoliconym silniku zasad. Dostępne są skróty klawiszowe; w localStorage przechowywane są tylko preferencje i nie wykonuje się żadnych żądań sieciowych. Interfejs po rumuńsku. Licencja MIT (zob. LICENSE).
