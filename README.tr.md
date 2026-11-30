# Table fără frontiere

[English](README.md) · [Română](README.ro.md) · [Français](README.fr.md) · [Italiano](README.it.md) · [Español](README.es.md) · [Português](README.pt.md) · [Deutsch](README.de.md) · [Magyar](README.hu.md) · [Українська](README.uk.md) · [Romani čhib](README.rmy.md) · **Türkçe** · [Qırımtatarca](README.crh.md) · [Русский](README.ru.md) · [Српски](README.sr.md) · [Slovenčina](README.sk.md) · [Български](README.bg.md) · [Hrvatski](README.hr.md) · [Ελληνικά](README.el.md) · [ייִדיש](README.yi.md) · [Čeština](README.cs.md) · [Polski](README.pl.md) · [Հայերեն](README.hy.md) · [Русиньскый язык](README.rue.md) · [Shqip](README.sq.md) · [Македонски](README.mk.md) · [Esperanto](README.eo.md) · [Latina](README.la.md)

**Sürüm:** 2.2.3 · **Son güncelleme:** 2026-11-22

Arayüz dilleri: **Română, English, Français, Italiano, Español, Português (PT), Deutsch, Magyar**

Tek bir HTML dosyasında, yerel bir yapay zekâya karşı oynanabilen 17 tavla ailesi varyantı.

**Canlı:** https://chiuta.github.io/Table-fara-frontiere/

![Screenshot](screenshot.en.png)

**2.1.0'daki yenilikler:** Rumen varyantları öne çıkarıldı ("Rumen varyantları" paneli, doğrudan oynama düğmeleri, kartlarında altın kenarlık ve 🇷🇴 rozeti) ve bir hamle analizi, her turunuzu eğitici yapay zekânın tercihleriyle karşılaştırıyor. "Table mijlocite" uygulanmadı: kuralları *doğrulanacak* olarak işaretlendi (doğrulanabilir bir kaynak bulunamadı ve kural uydurulmadı). Bkz. `CHANGELOG.md`.

## Nedir

"Table" oyunları ailesinin oynanabilir bir atlası: Batı tavlası (backgammon), Yunan Tavli (Portes, Plakoto, Fevga), Türk Tavlası, Bulgar Tapa, Rus Narde, Gul Bara ve marț ile teknik marț içeren Rumen varyantları. Hepsi aynı oyun motoru üzerinde, üç kural ailesiyle çalışır: vurmalı ⚔, kilitlemeli 🔒 ve vurmasız yarış →. Rakip, eğitici bir role sahip yerel bir yapay zekâdır; turnuva motoru değildir.

## Özellikler

- 17 varyant, bunlar arasında: Table (Rumen), Backgammon (uluslararası), Nackgammon, Hypergammon, Longgammon, Portes, Tavla, Acey-Deucey, Russian Backgammon, Plakoto, Tapa, Moultezim / Mahbusa, Fevga, Narde / Long Table, Gul Bara, Table pe duse (Rumen, uzun), Table de pierdut (Misère).
- Atlas süzgeçleri: Tümü, ★ Temel, Rumen, Vurmalı, Kilitlemeli, Yarış.
- Dört seviyeli yapay zekâ: Başlangıç, Orta, İleri, Uzman (değerlendirme işlevi; uygulamadaki açıklamaya göre üst seviyelerde buna ek olarak 1 hamlelik expectimax araması).
- Katlama zarı (isteğe bağlı, yapay zekâ katlama önerir), oyun başına skor, Rumen varyantları için marț hesabı.
- **Oyun içi yönlendirme:** "Sıra sizde" altındaki ipucu satırı sıradaki adımı söyler (zar at, pulu seç, noktayı seç, turu bitir). **⌨ Olası hamleler** (açılır liste) yasal hamleleri düğmeler olarak gösterir ("Zar 2: 13 → 11 · vurur"); böylece tahta klavyeyle veya ekran okuyucuyla da oynanabilir.
- Düğmeler: **Zar at**, **↶ Geri**, **İpucu**, **✓ Turu bitir**, **Yeni oyun**, **Kurallar**.
- Tema (☾; ilk açılışta sistem tercihini izler), yazı boyutu (A), ses (🔇), yardım (?) ve "Bu atlas hakkında" (ⓘ).
- Kural yaklaşıklıkları, varyantın kartında "⚠ yaklaşık" ile işaretlenir.

## Kullanım kılavuzu

1. Atlastan bir varyant seçin (veya aileye göre süzün) ve **▶ Bu varyantı oyna** düğmesine basın.
2. Beyaz pulları (●) siz, siyah olanları (○) yapay zekâ oynar. **Zar at** düğmesine basın; çiftte dört hamleniz olur.
3. Kendi pullarınızdan birine, sonra vurgulanan hedef noktaya dokunun; bir pulu toplamak için "Toplanan" alanına dokunun.
4. **↶ Geri** turun son hamlesini geri alır; **✓ Turu bitir** turu bitirir.
5. "Ayarlar" bölümünden yapay zekâ seviyesini ve isterseniz katlama zarını seçersiniz.
6. Klavye kısayolları: **R** zar atar, **U** geri, **Enter** turu bitirir, **H** ipucu, **N** yeni oyun, **T** tema, **A** yazı, **Esc** geri / kapat.
7. **← Atlas** sizi varyant listesine geri götürür.

## Gizlilik ve ağ

- **Yerel depolama (localStorage):** tercihlerinizi içeren tek bir anahtar, `table-fara-frontiere.prefs`: tema, yazı boyutu, ses, yapay zekâ seviyesi, katlama zarı seçeneği ve nokta numaralarının gösterimi.
- **Ağ:** uygulama hiçbir ağ isteği yapmaz ve harici kaynak yüklemez. Buy Me a Coffee bağlantıları yalnızca tıklandığında açılır. Telemetri yok.

## Yerel olarak / çevrimdışı çalıştırma

`index.html` dosyasını indirin ve bir tarayıcıda açın; internetsiz çalışır.

## Durum

Kararlı, sürüm 2.1.0 (2026-10-27). Dört seviyeli yerel bir yapay zekâya karşı oynanabilen 17 varyant; zar analizi; hamle analizi (sezgisel, eğitici yapay zekâyla aynı değerlendirme); öne çıkarılan Rumen varyantları. Doğrulanacak kurallar: *Table mijlocite* (uygulanmadı). Oyunlar genelinde birleşik bir yerel çok oyunculu mod planlanmıştır, uygulanmamıştır. Değişiklikler: `CHANGELOG.md`.

## Çevrimdışı

Tek dosya, `index.html`: CDN yok, harici yazı tipi veya betik yok, izleme yok, hesap yok. Sıkı bir CSP ağ bağlantılarını engeller; bir service worker uygulamayı çevrimdışı başlatma için önbelleğe alır. Saklanan tek veri tercihlerinizdir (`table-fara-frontiere.prefs`, bu tarayıcıda).

## Lisans

MIT — `LICENSE` dosyasına bakın. `index.html` başlığı ve arayüz metni aynı lisansı belirtir (arayüzdeki önceki bir "CC-BY-SA 4.0" ifadesi, çelişkiyi gidermek için 2026-10-11 tarihli denetim sırasında kaldırıldı).

## Ticari markalar

Oyun adları sahiplerinin ticari adlarıdır ve betimleyici olarak kullanılmıştır; proje onlarla bağlantılı değildir.

## Denetim

Denetim: 2026-10-10 — Playwright ve axe-core ile kontrol edildi (WCAG 2.1 AA, her iki tema); kodda kontrol edildi: `fetch`/CDN yok, sıkı CSP (`default-src 'self'`, 6. turdan beri betik özet (hash) ile). Düzeltilenler: açık temada etkin süzgeçteki kontrast, odaklanabilir dekoratif onay kutusu.

## Geçmiş / Değişiklik günlüğü

### 1.2.6 — 2026-10-23
- Tercihler: `localStorage` içindeki bilinmeyen değerler (tema, boyut, zorluk) yok sayılır; daha önce bilinmeyen bir zorluk "İleri" olarak oynanıyor, ancak hiçbir düğme seçili görünmüyordu.

### 1.2.5 — 2026-10-23

- Yerel depolama anahtarları artık `table-fara-frontiere.` önekini kullanıyor (`FFF.store.migrate`, açılışta, herhangi bir okumadan önce): mevcut veriler otomatik olarak korunur ve eski `.fff.json` yedekleri hâlâ içe aktarılabilir.

### 1.2.3 — 2026-10-22

fff-kit 1.1.4: dokunma hedefleri ve en küçük yazı boyutu.

- 1.2.2 — 2026-10-22: fff-kit 1.1.2: PBKDF2 600.000 yineleme, tıklama kaçırma (clickjacking) koruması
- 1.2.1 — 2026-10-22: Mobilde okunabilirlik (yazı ≥ 12 px, daha büyük alt bilgi bağlantıları) ve zarların Web Crypto (crypto.getRandomValues) kullandığına dair alt bilgide bir not.

- 1.1.0 — 2026-10-14: Yedekleme ve veri etiketleme (fff-kit).

- 1.0.0 — 2026-10-12: sürüm ve son güncelleme tarihi uygulamada gösterilir (ilk numaralı sürüm; alt bilgide).

7. tur:
- **Tahta üzerinde nokta numaraları:** 24 nokta, tahtanın kenarında "⌨ Olası hamleler" listesindeki numaralarla ("Zar 6: 13 → 7") aynı şekilde numaralandırıldı — önceden liste, tahtada hiçbir yerde görünmeyen numaralar kullanıyordu. "Ayarlar → Nokta numaraları" bölümünden gizlenebilirler (tercih `table-fara-frontiere.prefs` anahtarında saklanır). CSP özeti yeniden hesaplandı; axe-core = 1280 ve 360 px'te 0 ihlal.

6. tur:
- **Düzeltme:** başlangıç zar atışından sonra başladığınızda tahta kilitli kalıyordu (vurgular görünmüyor, tıklamalar yok sayılıyordu); artık hemen hamle yapabilirsiniz.
- Oyun içi yönlendirme (ipucu satırı) ve klavye/ekran okuyucular için "⌨ Olası hamleler" listesi.
- Başlangıç teması `prefers-color-scheme` değerini izler; açık temada etkin "Yapay zekâ seviyesi" düğmesindeki kontrast düzeltildi; "Ayarlar" / "Kurallar kısaca" başlıkları h3'tür (doğru sıra).
- CSP: betiğe artık özet (hash) ile izin veriliyor, betikler için `'unsafe-inline'` yok (uygulamada satır içi işleyici yok). axe-core = 1280 ve 360 px'te, her iki temada, oyun içi dahil 0 ihlal.

5. tur:
- Zar attıktan sonra ana düğme artık "Zar at" metnini taşımıyor: devre dışıyken "Zar atıldı" (veya "Yapay zekânın sırası") gösterir; sıra size geldiğinde yeniden "Zar at" olur.
- Erişilebilirlik: atlas kartı başlıkları h2'dir (h1 altında doğru sıra), destek bloğu bir `complementary` işaret noktasıdır; axe-core = 1280 ve 360 px'te 0 ihlal.

## Yazar

Alexio — Alexandru-Ionuț Chiuță, Centrul StrING (uygulamada belirtildiği gibi). İletişim: alexio@trom.tf

## Türkçe özet

Table fără frontiere, 17 tavla ailesi oyununun (Batı tavlası, Yunan Tavli, Türk Tavlası, Narde, Rumen table varyantları ve daha fazlası) tek dosyalık bir atlasıdır; tek bir birleşik kural motoru üzerinde, dört zorluk seviyeli yerel ve eğitici bir yapay zekâya karşı oynanabilir. Klavye kısayolları sağlanmıştır; localStorage'da yalnızca tercihler saklanır ve hiçbir ağ isteği yapılmaz. Arayüz Rumencedir. MIT lisanslıdır (bkz. LICENSE).
