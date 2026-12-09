# Kurallar ve Sınırlar

Bu dosya projede her zaman dikkate alınması gereken kalıcı kuralları, sınırları ve yasakları içerir.

## Zorunlu kurallar

- Sitede hiçbir form (iletişim, bülten, erken erişim) ve hiçbir izleme çerezi bulunmamalıdır.
- Yeni bir dil eklendiğinde `src/i18n/languages.ts`, `src/i18n/locales/*.json` ve `astro.config.mjs` güncellenmeli; `npm run check:i18n` ile tam anahtar eşitliği doğrulanmalıdır.
- Renk paletinde Esmeda marka kimliği (koyu arduvaz `#080c16`, açık FinTech `#f7f9fa`, İsviçre Safir `#2563eb`, Camgöbeği `#06b6d4`/`#38bdf8`) korunmalı; mor/lavanta tonları kullanılmamalıdır.
- Büyük `.mp4` reklam videoları `.gitignore` kapsamı dışında bırakılmamalı ve `dist/` üretim paketine eklenmemelidir; canlıda YouTube (`youtube-nocookie.com`) kullanılmalıdır.
- *Swissness* (`MSchG`) şartları resmi olarak sağlanmadıkça `Swiss Precision` / `Schweizer Präzision` gibi köken-kalite iddiaları kullanılmaz; yalnızca hedeflenen belge türünü niteleyen ifadeler (`İsviçre belgeleri için hassasiyet` / `Präzision für Schweizer Dokumente`) kullanılır.
- Fiyatlandırmada KDV durumu (`ohne MWST` / muafiyet) ve lisansın otomatik abonelik olmadığı (süre bitiminde manuel uzatma) açıkça korunur; sitede ve yasal sayfalarda Esmeda’nın hukuk, vergi veya sigorta danışmanlığı vermediği uyarısı yer alır.

## Yapılmaması gerekenler

- Ürün hakkında doğrulanmamış istatistik, sahte müşteri yorumu veya uydurma ekran görüntüsü eklemek.
- macOS için aktif bir indirme bağlantısı varmış gibi göstermek (hazır olana kadar yalnızca "Yakında" etiketi gösterilir).
- Yasal sayfalardaki `Impressum` kimlik/adres/e-posta bilgilerini `context/` hafıza dosyalarına gereksiz yere kopyalamak (bu bilgiler yalnızca `src/config/site.ts` üzerinden yönetilir).

## Bütçe, süre ve kaynak sınırları

- Tamamen statik barındırma (SSG) ile sıfır sunucu maliyeti hedeflenir.

## Hukuki, güvenlik ve gizlilik sınırları

- Tanıtım sitesi hiçbir kullanıcı verisi toplamaz.
- Uygulama ekran görüntülerindeki demo veriler (`Max Muster, Zürich`) dışında gerçek kişisel veri eklenmez.

## Kullanıcı onayı gerektiren işlemler

- Özel alan adı bağlantısı, canlı sunucuya dağıtım (deploy) ve `Reklam_1_TR.mp4` gibi büyük kaynak dosyalarının silinmesi.
