# Table fără frontiere

[English](README.md) · [Română](README.ro.md) · [Français](README.fr.md) · [Italiano](README.it.md) · [Español](README.es.md) · [Português](README.pt.md) · [Deutsch](README.de.md) · [Magyar](README.hu.md) · [Українська](README.uk.md) · [Romani čhib](README.rmy.md) · [Türkçe](README.tr.md) · **Qırımtatarca** · [Русский](README.ru.md) · [Српски](README.sr.md) · [Slovenčina](README.sk.md) · [Български](README.bg.md) · [Hrvatski](README.hr.md) · [Ελληνικά](README.el.md) · [ייִדיש](README.yi.md) · [Čeština](README.cs.md) · [Polski](README.pl.md) · [Հայերեն](README.hy.md) · [Русиньскый язык](README.rue.md) · [Shqip](README.sq.md) · [Македонски](README.mk.md) · [Esperanto](README.eo.md) · [Latina](README.la.md)

**Versiya:** 2.2.3 · **Soñki yañılama:** 2026-11-22

Arayüz tilleri: **Română, English, Français, Italiano, Español, Português (PT), Deutsch, Magyar**

Bir tek HTML dosyasında, yerli yapay zekâğa qarşı oynalğan 17 tavla ailesi varianti.

**Canlı:** https://chiuta.github.io/Table-fara-frontiere/

![Ekran körüntüsi](screenshot.en.png)

**2.1.0 sürümindeki yañılıqlar:** Romen variantları ögüne çıqarıldı (oyun kartlarında doğrudan oynama tüymeleri olğan "Romen variantları" panelı, altın çerçeve ve 🇷🇴 nişanı) ve ceryan tahlili sizniñ er bir ceryanıñıznı oquv yapay zekâsınıñ saylavları ile qıyaslay. "Table mijlocite" tatbiq etilmegen: onıñ qaideleri *tasdıqlanmaq kerek* dep işaretlengen (tekşerilebilir bir menba tapılmadı ve hiç bir qaide uydurılmadı). `CHANGELOG.md` dosyasına baqıñız.

## Bu nedir

"Tablalar" ailesi oyunlarınıñ oynalıp baqılabilecek atlası: Batı tavlası (backgammon), Yunan Tavlisi (Portes, Plakoto, Fevga), Türk Tavlası, Bulğar Tapası, Rus Nardesi, Gul Bara ve marț ile tehnik marț olğan Romen variantları. Olarnıñ episi aynı oyun motorında çalışa, üç qaide ailesi ile: urma ile ⚔, tutıp qoyma ile 🔒 ve urmasız yarış →. Raqip, turnir motorı degil, oquv vazifeli yerli yapay zekâdır.

## İmkânlar

- 17 variant, şularnı da ketirip: Table (Romen), Backgammon (halqara), Nackgammon, Hypergammon, Longgammon, Portes, Tavla, Acey-Deucey, Rus tavlası, Plakoto, Tapa, Moultezim / Mahbusa, Fevga, Narde / Uzun tabla, Gul Bara, Table pe duse (Romen, uzun), Table de pierdut (Misère).
- Atlas süzgeçleri: Episi, ★ Esaslar, Romen, Urma ile, Tutıp qoyma ile, Yarış.
- Dört daracalı yapay zekâ: Yañı başlağan, Orta, İlerlegen, Usta (qıymetlendirme funktsiyası, ve yüksek daracalarda 1-adımlı expectimax qıdıruvı, ilovadaki tarife köre).
- Eki ketirme küpü (ihtiyariy, yapay zekâ eki ketirme teklif etip), er oyun içün hesap, Romen variantları içün marț hesabı.
- **Oyun içinde yardım:** "Sizniñ ceryanıñız" altındaki ipucı satırı ne olacağını aytır (zar atmaq, taşnı saylamaq, noqtanı saylamaq, ceryanı bitirmek). **⌨ Mümkün oynavlar** (açılğan liste) cevaz berilgen oynavlarnı tüymeler olaraq kösterir ("Zar 2: 13 → 11 · ura"), şunıñ içün taxta klaviatura ya da ekran oquvcısı ile de oynalabilir.
- Tüymeler: **Zarnı at**, **↶ Keri**, **İpucı**, **✓ Ceryanı bitir**, **Yañı oyun**, **Qaideler**.
- Tema (☾; birinci açılışta sistema tercihini ardından kete), yazı büyüklügi (A), ses (🔇), yardım (?) ve "Bu atlas aqqında" (ⓘ).
- Qaide yaqınlaştırmaları variantnıñ kartında "⚠ yaqınlaştırma" ile işaretlenir.

## Qullanıcı qılavuzı

1. Atlastan bir variant saylañız (ya da aile boyunca süzıñız) ve **▶ Bu varianttı oyna** tüymesine basıñız.
2. Siz beyaz taşlarnı (●) oynaysıñız, yapay zekâ qara olarnı (○). **Zarnı at** tüymesine basıñız; çift zar atılsa, dört oynavıñız olur.
3. Öz taşlarıñızdan birine, soñra işaretlengen maqsat noqtağa basıñız; taşnı çıqarmaq içün "Çıqarılğan" sahasına basıñız.
4. **↶ Keri** ceryannıñ soñki oynavını keri ala; **✓ Ceryanı bitir** ceryanı bitire.
5. "Ayarlar" bölügünden yapay zekâ daracasını ve, isteseñiz, eki ketirme küpünü saylaysıñız.
6. Klaviatura qısqa yolları: **R** zar ata, **U** keri, **Enter** ceryanı bitire, **H** ipucı, **N** yañı oyun, **T** tema, **A** yazı, **Esc** keri / qapat.
7. **← Atlas** sizni variantlar listesine qaytara.

## Hususiylik ve ağ

- **Yerli saqlav (localStorage):** tek bir açar, `table-fara-frontiere.prefs`, tercihleriñiz ile: tema, yazı büyüklügi, ses, yapay zekâ daracası, eki ketirme küpü ihtiyarı ve noqta nomeralarınıñ kösterilmesi.
- **Ağ:** ilova hiç bir ağ soraması yapmay ve hiç bir tış menba yüklemey. Buy Me a Coffee bağlantıları faqat basılğanda açıla. Telemetriya yoq.

## Yerinde / internetsiz çalıştırmaq

`index.html` dosyasını endiriñiz ve brauzerde açıñız; internetsiz çalışa.

## Vaziyet

Sabit, 2.1.0 sürümi (2026-10-27). Dört daracalı yerli yapay zekâğa qarşı oynalğan 17 variant; zar tahlili; ceryan tahlili (evristik, oquv yapay zekâsı ile aynı qıymetlendirme); ögüne çıqarılğan Romen variantları. Tasdıqlanmaq kerek qaideler: *Table mijlocite* (tatbiq etilmegen). Oyunlar arasında birleşik yerli çoq oyunçı rejimi planlaştırılğan, tatbiq etilmegen. Deñişiklikler: `CHANGELOG.md`.

## Internetsiz

Bir tek dosya, `index.html`: CDN yoq, tış şriftler ya da skriptler yoq, izlemek yoq, hesaplar yoq. Qatı CSP ağ bağlantılarını bloklay; service worker ilovanı internetsiz başlamaq içün keşte saqlay. Saqlanğan yekâne malümat tercihleriñizdir (`table-fara-frontiere.prefs`, bu brauzerde).

## Lisenziya

MIT — `LICENSE` dosyasına baqıñız. `index.html` başlığı ve arayüz metni aynı lisenziyanı bildire (arayüzdeki evelki "CC-BY-SA 4.0" zikri, qarşılıqnı ortadan qaldırmaq içün, audit sırasında, 2026-10-11 tarihinde, çıqarıldı).

## Marqalar

Oyun adları olarnıñ saiplerinıñ ticaret adlarıdır, tarif maqsadı ile qullanılalar; proyekt olarnen bağlı degil.

## Audit

Audit: 2026-10-10 — Playwright ve axe-core ile tekşerildi (WCAG 2.1 AA, eki tema); kodda tekşerildi: `fetch`/CDN yoq, qatı CSP (`default-src 'self'`, 6-ncı turdan berli skript hash boyunca). Tüzetildi: açıq temada faal süzgeçtegi kontrast, fokuslanabilir tezyiniy checkbox.

## Tarih / Deñişiklikler jurnalı

### 1.2.6 — 2026-10-23
- Tercihler: `localStorage` içindeki nameçlüm qıymetler (tema, ölçü, qıyınlıq) nazarğa alınmay; evel nameçlüm qıyınlıq "İlerlegen" olaraq oynalıp, hiç bir tüyme saylanğan olaraq kösterilmey edi.

### 1.2.5 — 2026-10-23

- Yerli saqlav açarları endi `table-fara-frontiere.` ögeki ile başlay (`FFF.store.migrate` başlanğanda, er oquvdan evel): mevcut malümat avtomatik saqlana, ve eski `.fff.json` nusqaları evelgisi kibi içe aktarılabile.

### 1.2.3 — 2026-10-22

fff-kit 1.1.4: tuqunuv maqsatları ve eñ kiçik yazı ölçüsi.

- 1.2.2 — 2026-10-22: fff-kit 1.1.2: PBKDF2 600 000 tekrarlama, clickjacking'ge qarşı qorçalav
- 1.2.1 — 2026-10-22: Telefonda oquvlıq (yazı ≥ 12 px, büyükrek alt bağlantılar) ve alt qısımda zarlarnıñ Web Crypto (crypto.getRandomValues) qullanğanı aqqında añlatma.

- 1.1.0 — 2026-10-14: Nusqa ve malümatnı etiketlemek (fff-kit).

- 1.0.0 — 2026-10-12: sürüm ve soñki yañılama tarihı ilovada kösterile (ilk nomeralı sürüm; alt qısımda).

7-nci tur:
- **Taxtada noqta nomeraları:** 24 noqta taxtanıñ kenarında nomeralandı, "⌨ Mümkün oynavlar" listesindeki ile aynı nomeralar ("Zar 6: 13 → 7") — evel listede taxtada hiç yerde körünmegen nomeralar qullanıla edi. Olar "Ayarlar → Noqta nomeraları" bölügünden gizlenebile (tercih `table-fara-frontiere.prefs` açarında saqlana). CSP hash'i qaytadan hesaplandı; axe-core = 1280 ve 360 px'te 0 bozuqlıq.

6-ncı tur:
- **Tüzetme:** açılış zar atuvından soñ başlağanda, taxta bloklı qala edi (işaretlemeler çıqmay ve basuvlar nazarğa alınmay edi); endi derhal oynamaq mümkün.
- Oyun içinde yardım (ipucı satırı) ve klaviatura/ekran oquvcıları içün "⌨ Mümkün oynavlar" listesi.
- Başlanğıç tema `prefers-color-scheme`ni ardından kete; açıq temada faal "Yapay zekâ daracası" tüymesindeki kontrast tüzetildi; "Ayarlar" / "Qısqaça qaideler" başlıqları h3 (doğru tertip).
- CSP: skript endi hash boyunca ruhsat etile, skriptler içün `'unsafe-inline'` olmadan (ilovada satır içi işleyiciler yoq). axe-core = er eki temada, oyun içinde de, 1280 ve 360 px'te 0 bozuqlıq.

5-nci tur:
- Zar atılğandan soñ, baş tüyme endi "Zarnı at" yazısını saqlamay: o aktiv olmağanda "Zar atıldı" (ya da "Yapay zekâ ceryanı") kösterile; sizniñ ceryanıñızda "Zarnı at"qa qayta.
- Erişilebilirlik: atlas kartı başlıqları h2 (h1 altında doğru tertip), destek bloku `complementary` landmark; axe-core = 1280 ve 360 px'te 0 bozuqlıq.

## Müellif

Alexio — Alexandru-Ionuț Chiuță, Centrul StrING (ilovada zikr etilgeni kibi). Bağlantı: alexio@trom.tf

## Inglizce qısqa mazmun

Table fără frontiere — 17 tavla ailesi oyunınıñ (Batı tavlası, Yunan Tavlisi, Türk Tavlası, Narde, Romen table variantları ve daa çoqusı) bir tek dosyalı atlasıdır; bir birleşik qaide motorında, dört qıyınlıq daracalı yerli, oquv yapay zekâğa qarşı oynala. Klaviatura qısqa yolları bar; localStorage'da faqat tercihler saqlana ve hiç bir ağ soraması yapılmay. Arayüz Romen tilinde. MIT lisenziyası ile (LICENSE'ge baqıñız).
