# Proje Özeti

Bu dosya projenin ne olduğunu, neden var olduğunu, kapsamını ve mevcut durumunu açıklar.

## Projenin adı

Esmeda Web

## Kısa tanım

Esmeda Web, `D:\AIPROJELERI\Esmeda` konumunda geliştirilen yerel öncelikli (*local-first*) masaüstü uygulaması **Esmeda (Document & Finance OS)** için hazırlanmış çok dilli (7+ dil) statik tanıtım, reklam videosu, fiyatlandırma ve indirme web sitesidir.

## Ana amaç

- Esmeda masaüstü uygulamasının değer önerisini (İsviçre resmi evrak analizi, DIN 5008 mektup stüdyosu, İsviçre QR-Bill takibi, `CAMT.053` finans, KVG sağlık ve `Säule 3a` vergi modülleri, `%100 yerel SQLite`) sade ve güven veren biçimde sunmak.
- Ziyaretçileri tarayıcı diline göre ilgili dil rotasına (`/tr/`, `/de/`, `/en/`, `/fr/`, `/it/`, `/es/`, `/pt/`) otomatik yönlendirmek.
- `mesutkarabulut/esmeda-releases` üzerinden Windows kurulum paketine doğrudan indirme sağlamak ve macOS sürümünü "Yakında" olarak bildirmek.

## Kapsama dahil olanlar

- Astro + Tailwind CSS v4 + React Bits (`@astrojs/react` adaları) tabanlı tam statik web sitesi.
- 7 çekirdek dil (`tr`, `de`, `en`, `fr`, `it`, `es`, `pt`) ve gelecekte RTL dahil yeni dillere genişleyebilen `src/i18n/languages.ts` mimarisi.
- 7 dilde İsviçre mevzuatına uyumlu `Impressum` (`UWG`), `Privacy` (`nDSG` / `FMG Art. 45c`) ve `Terms & Disclaimers` (`OR` / `PBV`) sayfaları.
- Dile göre YouTube reklam videosu altyapısı (hazır olmayan dillerde "Yakında" rozeti).
- 14 gün ücretsiz deneme ve 118.80 CHF/yıl (KDV muaf / manuel yenileme) şeffaf lisanslama sunumu.

## Kapsam dışında kalanlar

- İletişim, bekleme listesi veya erken erişim formları (site tamamen formsuz ve izleme çerezsizdir).
- Kullanıcı oturumu veya sunucu tarafı veritabanı.
- Ham `.mp4` reklam videolarının üretim derlemesine (`dist/`) dahil edilmesi (videolar YouTube üzerinden sunulur).

## Mevcut durum

- Astro 5 + Tailwind CSS v4 + React Bits kurulumu, 7 dilli (`tr`, `de`, `en`, `fr`, `it`, `es`, `pt`) ana tanıtım sayfaları, `21` yasal sayfa (`impressum`, `privacy`, `terms`), `35` rehber sayfası (`/[lang]/guides/` ve 4 konu rehberi) ve kök dil algılayıcı (`/`) dahil toplam `64` statik sayfa tamamlandı.
- `npm run check:i18n` (`258` yaprak anahtar) ve `npm run build` (`astro check && astro build`) başarıyla geçti.
- Türkçe reklam videosu (`Reklam_1_TR.mp4`) YouTube yüklemesi öncesinde `context/kaynaklar/ses-ve-video/` altında arşivlendi ve `.gitignore` kapsamına alındı.
- Site `mesutkarabulut/esmeda-web` deposu üzerinden **Cloudflare Workers Static Assets** (`wrangler.jsonc`) ile **`https://esmeda.ch`** alan adında canlıya alındı (`2026-12-09`); Google Search Console ve Bing Webmaster Tools bağlandı; 7 dil YouTube reklam videosu yayınlanıp `src/config/videos.ts` ile siteye bağlandı (`2026-12-10`).

## Önemli konumlar

- `src/pages/index.astro`: Tarayıcı dili algılayıcısı ve `'en'` yedekli kök yönlendirici.
- `src/pages/[lang]/index.astro`: Tüm diller için ana statik sayfa üreteci.
- `src/pages/[lang]/{impressum,privacy,terms}.astro` & `src/components/sections/LegalPage.astro`: 7 dilde yasal bilgilendirme sayfaları.
- `src/config/site.ts`: Site sabitleri, fiyat/sürüm ayarları ve operatör künye/barındırma bilgileri.
- `src/i18n/`: Dil kaydı (`languages.ts`) ve `locales/*.json` sözlükleri.
- `src/components/sections/` & `src/components/react-bits/`: Astro sayfa bölümleri ve React Bits etkileşimli adaları.
- `src/assets/esmeda/`: Esmeda v0.1.12 logosu, ikonu ve gerçek uygulama ekran görüntüleri.
- `src/config/videos.ts`: Dile göre YouTube video kimlik haritası.
- `src/lib/releases.ts`: `esmeda-releases` `latest.json` sürüm okuyucusu.
- `src/lib/structuredData.ts` & `public/{robots.txt,llms.txt,_headers}`: JSON-LD şemaları, tarayıcı/AI indeksleme ve Cloudflare başlık kuralları.
- `wrangler.jsonc` & `.node-version`: Cloudflare Workers Static Assets dağıtım yapılandırması.
- `scripts/check-i18n-parity.mjs`: Diller arası anahtar eşitliği denetleyicisi.
