# Zeta Coach

League of Legends için ücretsiz, hafif bir Windows koç uygulaması. Arayüz Türkçe ve İngilizce.

**[⬇ En güncel sürümü indir (ZetaCoach.exe)](https://github.com/karya48/zeta-coach-releases/raw/main/yayin/ZetaCoach.exe)** · Web sitesi: **[zetacoach.app](https://zetacoach.app)**

> Zeta Coach, Riot Games'in onayladığı ya da desteklediği bir ürün değildir. Ayrıntı için en alttaki nota bak.

---

## Ne yapar?

**Şampiyon seçiminde**
- Rünleri, sihirdar büyülerini ve item setini (build) otomatik aktarır. Hepsi ayrı ayrı açılıp kapatılabilir. Sayfalar `ZetaCoach-Şampiyon` adıyla kaydedilir, diğer sayfalarına dokunulmaz.
- Önerileri koridor rakibine göre uyarlar. Bunu yaparken metadan sapmaz, sadece metadaki seçenekler arasından seçer.
- Rakibi yanlış tahmin ederse, rakibini tek tıkla kendin seçebilirsin.
- Counter önerileri, ban önerileri, iki takımın fiziksel/büyü hasarı dengesi ve yetenek sırasını gösterir.
- İsteğe bağlı otomatik sıra kabulü var. Kabul anını bir çubukla ayarlayabilirsin, anında ya da sürenin sonuna doğru.
- Tam Gaz (Swiftplay) modunda da çalışır.

**Yükleme ekranında**
- Maç brifingi verir: takım planı, takım arkadaşlarınla kombolar, rakip takımın tehlikeleri, koridor rakibin ve rakiplerin dereceleri.

**Oyunda** (overlay; varsayılan olarak <kbd>Tab</kbd> basılıyken görünür)
- Item seçeneklerini **nedenleriyle** gösterir. Koridor rakibine ve rakip takımın çoğunluğuna göre öne çıkanlar listelenir; karar her zaman senin.
- CS hedefini Master+ ortalamasıyla karşılaştırır.
- Ölünce ölüm sebebine göre strateji önerir, şampiyonunun kombo ve inceliklerini gösterir.
- Ejder, Baron ve inhibitörlerin yeniden doğma sayaçları isteğe bağlıdır. Sadece oyunun herkese duyurduğu olaylardan hesaplanır.
- Overlay kartlarını oyun içinde sürükleyip istediğin yere taşıyabilir ya da sabitleyebilirsin (<kbd>Ctrl</kbd>+<kbd>Shift</kbd>+<kbd>O</kbd>).

**Maç Analizi sayfası:** Oyundaki 10 oyuncunun rankını, kazanma oranını, şampiyon ustalığını, skorunu, CS'sini, seviyesini ve itemlerini canlı olarak gösterir.

**Maçtan sonra**
- 10 oyuncuyu puanlayan bir maç sonu raporu hazırlar ve her ölümünün yaklaşık altın bedelini hesaplar.
- **Gelişim** sayfasında yetenek radarı, ölüm haritası, haftalık karşılaştırma, ölçülebilir hedefler ve tilt uyarısı var.
- **Geçmiş Maçlar** sayfası maçlarını Türkçe analiz eder: hatalarını, iyi yaptıklarını ve hedeflerini yazar.

**Klipler** (isteğe bağlı)
- Oyun içi kayıt motoru ölüm, kill, çoklu kill ve objektif anlarını oyun sesiyle birlikte kendiliğinden klip yapar. <kbd>Ctrl</kbd>+<kbd>Shift</kbd>+<kbd>K</kbd> son 30 saniyeyi kaydeder.
- Kayıt öncesi bilgisayarını ölçer ve kaliteyi ona göre seçer; zayıf sistemlerde kaydın kapalı kalması önerilir.

**Ayrıca**
- **Şampiyonlar** sayfasında her şampiyonun yetenekleri, kombolar ve ipuçları var.
- **Meta** sayfasında lig gruplarına göre (Demir–Gümüş, Altın–Elmas, Master+) tier listesi, build'ler ve eşleşmeler var.
- **Rehber** sayfasında yeni, normal ve profesyonel oyuncu bölümleri, önerilen ayarlar, terim sözlüğü ve bilgi testi var.
- Uygulama kendini otomatik günceller. Yeni yama, şampiyon ve meta verisi de kendiliğinden gelir.

## Kurulum

1. Yukarıdaki bağlantıdan `ZetaCoach.exe`'yi indir ve kendine bir klasör aç (ör. `Masaüstü\Zeta Coach`). Exe'yi o klasöre koy.
2. Çift tıkla. Kurulum gerekmez.
   - Windows "bilgisayarınızı korudu" uyarısı verirse **Ek bilgi → Yine de çalıştır**'a bas. Bu uyarı uygulama dijital olarak imzalanmadığı için çıkar.
3. League of Legends'ı aç. Zeta Coach istemciyi kendisi bulur.
4. Overlay için oyunda **Ayarlar → Video → Pencere Modu: Kenarlıksız** seç. Tam ekran modunda overlay görünmez.

**Sistem gereksinimi:** Windows 10 veya 11 (64 bit). Uygulama kendi penceresinde açılır; bunun için Windows'un yerleşik WebView2 bileşeni kullanılır.

**Hesap ya da anahtar gerekmez.** İstersen Ayarlar'dan kendi ücretsiz yapay zeka anahtarını (Google Gemini veya Anthropic Claude) ekleyebilirsin. Bu durumda analizler daha serbest yazılır. Anahtar sadece senin bilgisayarında saklanır.

## Güvenli mi?

- **Oyuna dokunmaz.** Oyunun belleğini okumaz, oyuna kod enjekte etmez, oyunu senin yerine oynamaz.
- **Sadece resmi yollarla veri alır.** Riot'un istemciye ve oyuna yerleştirdiği yerel arayüzleri (LCU, Live Client Data API) ve Riot'un resmi verilerini (Data Dragon) kullanır. Benzer uygulamalar da aynı yöntemleri kullanır.
- **Overlay oyunun içine çizilmez.** Oyunun üstünde duran ayrı, tıklamaları geçiren küçük bir penceredir.
- **Riot'un yasakladığı özellikler bilerek yoktur:**
  - rakip büyü ve ulti sayaçları
  - rakip orman kampı sayaçları
  - oyunda görünmeyen bilgiler
  - "şimdi şunu yap" diyen bildirimler
  - şampiyon seçiminde oyuncu bilgileri (isimler gizliyken)

> Hiçbir üçüncü parti uygulama için %100 garanti verilemez; Riot'un kuralları değişebilir. Bir kural değişirse ilgili özellik uzaktan kapatılabilir.

## Gizlilik

- Ayarların, maç geçmişin ve istatistiklerin **sadece senin bilgisayarında** durur. Konumu: exe'nin yanındaki `ZetaCoach Veri` klasörü (yazılamazsa `%APPDATA%\ZetaCoach`).
- Uygulamanın arayüzü yalnızca bilgisayarının içinden erişilebilen bir yerel adreste (`127.0.0.1`) çalışır ve her açılışta değişen rastgele bir anahtarla korunur. Ağdaki başka bir cihaz ona bağlanamaz.
- Uygulamanın bağlandığı yerler:
  - Riot'un resmi veri sunucusu (Data Dragon): şampiyon, item ve rün bilgileri
  - bu GitHub deposu: meta verisi, güncellemeler ve kurallar
  - Google veya Anthropic, sadece kendi yapay zeka anahtarını eklediysen
- Hiçbir kişisel veri toplanmaz, bir sunucuya gönderilmez, reklam ya da izleme yoktur.
- Meta istatistikleri (tier listesi, build, eşleşmeler) yüksek elo dereceli maçlardan **anonim toplamlar** olarak hesaplanır. Oyuncu kimliği içermez.

## Güvenlik ipuçları

- Zeta Coach'u **sadece bu sayfadaki resmi bağlantıdan** indir. Başka sitelerden ya da birinin gönderdiği dosyalardan indirme.
- `ZetaCoach Veri` klasörünü **kimseyle paylaşma**. Kendi yapay zeka anahtarını eklediysen o klasörde durur.
- Bir sorun bildirirken **Ayarlar → Sorun raporu hazırla** butonunu kullan. Hazırlanan dosyada anahtarlar maskelenir.
- İsteyen indirdiği dosyayı doğrulayabilir. PowerShell'de `Get-FileHash .\ZetaCoach.exe` komutunun verdiği değer, depodaki [`surum.json`](surum.json) dosyasındaki `sha256` ile aynı olmalı. Uygulama da güncellemeleri kurmadan önce bu kontrolü kendisi yapar.

Bir güvenlik açığı bulduysan lütfen herkese açık bir konu (issue) açma; [SECURITY.md](SECURITY.md) dosyasındaki adımları izle.

## Sık sorulanlar

**Oyunda FPS düşer mi?** Fark edilmeyecek kadar az. Uygulama düşük öncelikte çalışır ve overlay sadece görünürken çizilir.

**Pencereyi kapatınca ne olur?** Uygulama tamamen kapanır. Aktarımların ve overlay'in çalışması için pencereyi küçültmen yeterli.

**Overlay çıkmıyor.** Oyunun **Kenarlıksız** modda olduğundan emin ol. Ayarlar'da overlay'in açık olup olmadığına bak. Overlay tuşunu Tab yerine başka bir tuşa da alabilirsin.

**İstemciyi bulamıyor.** Ayarlar'da League klasörünü elle gir (ör. `C:\Riot Games\League of Legends`).

**Hangi sunucularda çalışır?** Sunucun istemciden otomatik algılanır. Meta istatistikleri şu anda Türkiye, Avrupa (Batı ve Kuzeydoğu), Kuzey Amerika ve Kore sunucularının dereceli maçlarından hesaplanıyor; diğer sunucular için destek ilerleyen sürümlerde gelecek. Çin sunucuları desteklenmiyor: oradaki istemci ve veriler Riot Games değil Tencent tarafından işletildiği için bazı işlevler çalışmaz.

---

## English

**Zeta Coach** is a free, lightweight League of Legends companion for Windows, with a Turkish and English interface.

- It imports runes, summoner spells and item sets, adapted to your lane opponent within meta options.
- It shows a loading-screen briefing.
- An in-game overlay, shown while you hold Tab, lists item options with reasons. You always make the decision.
- It also has a post-game report, progress tracking and a live 10-player match overview.
- It never reads game memory or injects code. It only uses Riot's official local client APIs and Data Dragon.
- Your data stays on your PC. No account or API key is needed.
- Download only from the link at the top of this page.

---

Zeta Coach isn't endorsed by Riot Games and doesn't reflect the views or opinions of Riot Games or anyone officially involved in producing or managing Riot Games properties. Riot Games, and all associated properties are trademarks or registered trademarks of Riot Games, Inc.
