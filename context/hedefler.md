# Hedefler

Bu dosya projenin aktif hedeflerini, önceliklerini ve başarı ölçütlerini içerir.

## Aktif hedefler

- 7 çekirdek dilde (`tr`, `de`, `en`, `fr`, `it`, `es`, `pt`) sıfır eksik anahtar ile çalışan statik tanıtım sitesini ve yasal sayfalarını (`impressum`, `privacy`, `terms`) Cloudflare Pages üzerinde yayına hazır tutmak.
- Canlı alan adı `esmeda.ch` (`https://esmeda.ch`, 2026-12-09) olarak kesinleşmiş olup `astro.config.mjs` ve `src/config/site.ts` varsayılanına işlenmiştir (`zefix.admin.ch` ve `swissreg.ch` sorgulamaları 2026-12-08 tarihinde yapılmış ve çakışan kayıt bulunmamıştır); sıradaki adımlar Cloudflare Pages yayını, YouTube Marka Kanalı açılışı (`youtube-ve-buyume-plani.md`, hazır `youtube-assets/` görselleriyle) ve `src/config/videos.ts` entegrasyonunu tamamlamaktır.
- Cloudflare Pages ortamında `PUBLIC_SITE_URL=https://esmeda.ch` tanımlayarak `canonical`, `hreflang`, `robots.txt`, `llms.txt` ve `sitemap-index.xml` çıktılarının canlı alan adına işaret etmesini sağlamak.

## Yayın öncesi ve ticari büyüme hatırlatmaları

- **Alan adı ve canlı URL:** `https://esmeda.ch` alan adı kesinleşmiştir; Cloudflare Pages ortam değişkenlerinde `PUBLIC_SITE_URL=https://esmeda.ch` olarak tanımlanmalıdır.
- **Marka ve sicil kontrolü (Tamamlandı — 2026-12-08):** Kullanıcı tarafından `zefix.admin.ch` ve `swissreg.ch` üzerinde `Esmeda` sorgulaması yaptırılmış olup çakışan kayıt bulunmamıştır (not: benzer yazılış/ses benzerliği veya uluslararası tesciller için yayın sonrası marka tescili düşünülürse IGE/WIPO üzerinden ayrıca değerlendirilebilir).
- **AHV eşiği (`CHF 2'500`):** Satışlardan elde edilen yıllık net kâr (`Reingewinn`) `CHF 2'500` sınırını aşarsa kanton `Ausgleichskasse` üzerinden AHV kaydı başlatılmalıdır.
- **Ticaret Sicili ve KDV eşiği (`CHF 100'000`):** Yıllık brüt ciro (`Bruttoumsatz`) `CHF 100'000` sınırına yaklaşırsa/ulaşırsa Ticaret Sicili (`Handelsregister`) ve KDV (`MWST`, `%8.1`) kaydı yapılmalı; ardından sitedeki KDV muafiyet (`ohne MWST`) notu güncellenmelidir.

## Öncelik sırası

1. Tüm 7 dilde tutarlı, sade ve gerçek ekran görüntülerine dayalı tanıtım deneyimi.
2. Windows sürüm indirmesinin `esmeda-releases` ile güncel kalması.
3. Dil bazlı YouTube reklam videolarının devreye alınması.

## Başarı ölçütleri

- `npm run check:i18n` komutunun %100 anahtar eşitliğiyle geçmesi.
- `npm run build` komutunun `astro check` ve `astro build` aşamalarını hatasız tamamlaması.
- Masaüstü (`1440px`) ve mobil (`390px`) ekranlarda yatay taşma ve görsel bozulma olmaması.

## Zaman sınırları

- İlk sürüm (v0.1.0): Tüm 7 dil rotası, Windows indirme ve Türkçe/yabancı dil video yer tutucuları ile hazır.

## Tamamlanan veya geçerliliğini yitiren hedefler

- Erken erişim / bekleme listesi formu (2026-12-02 tarihinde kullanıcı kararıyla kapsamdan çıkarıldı).
