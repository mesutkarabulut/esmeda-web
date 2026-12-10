# Hedefler

Bu dosya projenin aktif hedeflerini, önceliklerini ve başarı ölçütlerini içerir.

## Aktif hedefler

- 7 çekirdek dilde (`tr`, `de`, `en`, `fr`, `it`, `es`, `pt`) sıfır eksik anahtar ile çalışan statik tanıtım sitesini, yasal sayfalarını (`impressum`, `privacy`, `terms`) ve konu rehberlerini (`guides`) `https://esmeda.ch` (`Cloudflare Workers Static Assets`, `mesutkarabulut/esmeda-web`) üzerinde güncel tutmak.
- Canlı alan adı `https://esmeda.ch`, kök tarayıcı dili algılaması, 7 dilli YouTube tanıtım videoları, özel `1200×630` Open Graph kartı ve 4 konu rehberi (`64` statik sayfa) yayındadır (`2026-12-10`); sıradaki büyüme adımları (`5. Adım`: `esmeda-releases` `README.md`, yazılım dizinleri ve YouTube Shorts kesitleri) `lansman-ve-seo-takip.md` üzerinden takip edilir.
- Cloudflare ortamında tanımlı `PUBLIC_SITE_URL=https://esmeda.ch` ile `canonical`, `hreflang`, `robots.txt`, `llms.txt` ve `sitemap-index.xml` çıktılarının canlı alan adıyla tutarlı kalmasını sağlamak.

## Yayın öncesi ve ticari büyüme hatırlatmaları

- **Alan adı ve canlı URL (Tamamlandı — 2026-12-09):** `https://esmeda.ch` Cloudflare (`Workers Static Assets`) üzerinde canlıya alınmıştır (`PUBLIC_SITE_URL=https://esmeda.ch`).
- **Marka ve sicil kontrolü (Tamamlandı — 2026-12-08):** Kullanıcı tarafından `zefix.admin.ch` ve `swissreg.ch` üzerinde `Esmeda` sorgulaması yaptırılmış olup çakışan kayıt bulunmamıştır (not: benzer yazılış/ses benzerliği veya uluslararası tesciller için yayın sonrası marka tescili düşünülürse IGE/WIPO üzerinden ayrıca değerlendirilebilir).
- **AHV eşiği (`CHF 2'500`):** Satışlardan elde edilen yıllık net kâr (`Reingewinn`) `CHF 2'500` sınırını aşarsa kanton `Ausgleichskasse` üzerinden AHV kaydı başlatılmalıdır.
- **Ticaret Sicili ve KDV eşiği (`CHF 100'000`):** Yıllık brüt ciro (`Bruttoumsatz`) `CHF 100'000` sınırına yaklaşırsa/ulaşırsa Ticaret Sicili (`Handelsregister`) ve KDV (`MWST`, `%8.1`) kaydı yapılmalı; ardından sitedeki KDV muafiyet (`ohne MWST`) notu güncellenmelidir.

## Öncelik sırası

1. Tüm 7 dilde tutarlı, sade ve gerçek ekran görüntülerine dayalı tanıtım ve rehber deneyimi.
2. Windows sürüm indirmesinin `esmeda-releases` ile güncel kalması.
3. Site dışı otorite ve organik müşteri kazanımı (`esmeda-releases` `README.md`, yazılım dizinleri, YouTube Shorts).

## Başarı ölçütleri

- `npm run check:i18n` komutunun %100 anahtar eşitliğiyle geçmesi.
- `npm run build` komutunun `astro check` ve `astro build` aşamalarını hatasız tamamlaması.
- Masaüstü (`1440px`) ve mobil (`390px`) ekranlarda yatay taşma ve görsel bozulma olmaması.

## Zaman sınırları

- İlk sürüm (v0.1.0): Tüm 7 dil rotası, Windows indirme ve Türkçe/yabancı dil video yer tutucuları ile hazır.

## Tamamlanan veya geçerliliğini yitiren hedefler

- Erken erişim / bekleme listesi formu (2026-12-02 tarihinde kullanıcı kararıyla kapsamdan çıkarıldı).
- 7 dil YouTube reklam videosunun Marka Kanalı oynatma listeleriyle yayınlanması ve `src/config/videos.ts` entegrasyonu (2026-12-10 tamamlandı).
- Site içi SEO/GEO genişletmeleri: `9` soruluk SSS, `1200×630` Open Graph kartı, `/` kök dil algılayıcı düzeltmesi ve 7 dilli 4 konu rehberi (2026-12-10 tamamlandı).
