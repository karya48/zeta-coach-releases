# Güvenlik politikası / Security policy

## Bir açık bildirmek / Reporting a vulnerability

Zeta Coach'ta bir güvenlik açığı bulduysan **lütfen herkese açık bir konu (issue) açma**. Bunun yerine GitHub'ın gizli bildirim özelliğini kullan: bu deponun **Security** sekmesinde **Report a vulnerability**.

Bildirimde şunlar olsun:
- açığın kısa açıklaması
- nasıl tekrarlanacağı
- etkilenen sürüm (Ayarlar sayfasında yazar)

Kişisel bilgilerini, API anahtarlarını ya da `ZetaCoach Veri` klasörünü bildirime **ekleme**.

If you find a security issue, please **do not open a public issue**. Use GitHub's private reporting instead (**Security → Report a vulnerability**) and do not include personal data or API keys.

## Desteklenen sürüm / Supported version

Sadece en güncel sürüm desteklenir. Uygulama kendini otomatik günceller.
Only the latest release is supported; the app updates itself.

## Resmi dağıtım / Official distribution

Resmi dosya yalnızca bu depodaki `yayin/ZetaCoach.exe` dosyasıdır. Dosyanın SHA-256 değeri `surum.json` içinde yayınlanır ve uygulama güncellemeleri kurmadan önce bu değeri doğrular. Başka bir yerden dağıtılan kopyalara güvenme.

The only official binary is `yayin/ZetaCoach.exe` in this repository; its SHA-256 is published in `surum.json`.
