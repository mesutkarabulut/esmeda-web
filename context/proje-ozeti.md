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
- 7 dilde YouTube reklam videosu altyapısı (`youtube-nocookie.com`; tüm 7 dil yayında, gelecekte eklenecek yeni dillerde "Yakında" rozeti).
- 14 gün ücretsiz deneme ve 118.80 CHF/yıl (KDV muaf / manuel yenileme) şeffaf lisanslama sunumu.

## Kapsam dışında kalanlar

- İletişim, bekleme listesi veya erken erişim formları (site tamamen formsuz ve izleme çerezsizdir).
- Kullanıcı oturumu veya sunucu tarafı veritabanı.
- Ham `.mp4` reklam videolarının üretim derlemesine (`dist/`) dahil edilmesi (videolar YouTube üzerinden sunulur).

## Mevcut durum

- Astro 5 + Tailwind CSS v4 + React Bits kurulumu, 7 dilli (`tr`, `de`, `en`, `fr`, `it`, `es`, `pt`) ana tanıtım sayfaları, `21` yasal sayfa (`impressum`, `privacy`, `terms`), `35` rehber sayfası (`/[lang]/guides/` ve 4 konu rehberi) ve kök dil algılayıcı (`/`) dahil toplam `64` statik sayfa tamamlandı (`2026-12-10`).
- `npm run check:i18n` (`411` yaprak anahtar) ve `npm run build` (`astro check && astro build`) başarıyla geçti.
- Türkçe reklam videosu (`Reklam_1_TR.mp4`) `.gitignore` kapsamındaki yerel arşivde (`context/kaynaklar/ses-ve-video/`) korunmaktadır.
- Site `mesutkarabulut/esmeda-web` deposu üzerinden **Cloudflare Workers Static Assets** (`wrangler.jsonc`) ile **`https://esmeda.ch`** alan adında canlıdadır (`3e46361`); Google Search Console ve Bing Webmaster Tools bağlıdır; 7 dil YouTube reklam videosu, `1200×630` OG kartı, genişletilmiş SSS (`9` soru), `/` tarayıcı dili yönlendirmesi (`redirectToDefaultLocale: false`), 7 dilli 4 konu rehberi ve `v0.1.15` Windows sürüm linki yayındadır. `5. Adım` (site dışı otorite ve büyüme) kullanıcı kararıyla sonraya bırakılmıştır.
- `esmeda-releases` (`latest.json`) ile canlı siteyi karşılaştırıp yeni sürüm yayınlandığında Cloudflare Deploy Hook'unu otomatik tetikleyen `.github/workflows/sync-release-deploy.yml` iş akışı (`30` dk periyodik + `repository_dispatch` / `workflow_dispatch`) devreye alınmış ve canlıda doğrulanmıştır (`2026-12-10`).

## Önemli konumlar

- `src/pages/index.astro`: Tarayıcı dili algılayıcısı ve `'en'` yedekli kök yönlendirici.
- `src/pages/[lang]/index.astro`: Tüm diller için ana statik sayfa üreteci.
- `src/pages/[lang]/{impressum,privacy,terms}.astro` & `src/components/sections/LegalPage.astro`: 7 dilde yasal bilgilendirme sayfaları.
- `src/pages/[lang]/guides/{index,[slug]}.astro`, `src/components/sections/{GuideHubPage,GuideArticlePage}.astro` & `src/config/guides.ts`: 7 dilde rehber merkezi ve 4 konu rehberi.
- `src/config/site.ts`: Site sabitleri, fiyat/sürüm ayarları ve operatör künye/barındırma bilgileri.
- `src/i18n/`: Dil kaydı (`languages.ts`) ve `locales/*.json` sözlükleri.
- `src/components/sections/` & `src/components/react-bits/`: Astro sayfa bölümleri ve React Bits etkileşimli adaları.
- `src/assets/esmeda/`: Esmeda v0.1.12 logosu, ikonu, `00_Esmeda_OG.png` (`1200×630` Open Graph kartı) ve gerçek uygulama ekran görüntüleri.
- `src/config/videos.ts`: Dile göre YouTube video kimlik haritası.
- `src/lib/releases.ts`: `esmeda-releases` `latest.json` sürüm okuyucusu.
- `.github/workflows/sync-release-deploy.yml` & `.github/scripts/check-release-deploy.mjs`: `esmeda-releases` (`latest.json`) ile canlı site sürümünü karşılaştırıp Cloudflare Deploy Hook'unu otomatik tetikleyen iş akışı.
- `src/lib/structuredData.ts` & `public/{robots.txt,llms.txt,_headers}`: JSON-LD şemaları, tarayıcı/AI indeksleme ve Cloudflare başlık kuralları.
- `wrangler.jsonc` & `.node-version`: Cloudflare Workers Static Assets dağıtım yapılandırması.
- `scripts/check-i18n-parity.mjs`: Diller arası anahtar eşitliği denetleyicisi.
