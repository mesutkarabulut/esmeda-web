# Hedefler

Bu dosya projenin aktif hedeflerini, önceliklerini ve başarı ölçütlerini içerir.

## Aktif hedefler

- 7 çekirdek dilde (`tr`, `de`, `en`, `fr`, `it`, `es`, `pt`) sıfır eksik anahtar ile çalışan statik tanıtım sitesini yayına hazır tutmak.
- Türkçe reklam videosu (`Reklam_1_TR.mp4`) ve ardından diğer 6 dilin videoları YouTube'a yüklendikçe `src/config/videos.ts` üzerinden ilgili YouTube kimliklerini bağlamak.
- Alan adı satın alındığında `PUBLIC_SITE_URL` / `astro.config.mjs` üzerinden tek noktadan canlı alan adına geçmek.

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
