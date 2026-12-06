# Proje Kararları

Bu dosya kesinleşmiş ve gelecekteki çalışmaları etkileyecek kararları kaydeder. Geçici fikirler veya henüz onaylanmamış seçenekler buraya yazılmaz.

| Tarih | Karar | Gerekçe | Durum | Etkilediği alanlar |
|---|---|---|---|---|
| 2026-12-02 | Astro + Tailwind CSS v4 + `@astrojs/react` (React Bits adaları) mimarisi seçildi | Statik hız, SEO ve seçili alanlarda etkileşimli animasyon dengesi | aktif | Tüm web sitesi |
| 2026-12-02 | Site yalnızca tanıtım, reklam videosu ve indirme odaklı olacak; form olmayacak | Kullanıcının açık ürün kararı | aktif | Sayfa bölümleri |
| 2026-12-02 | Kök `/` rotası tarayıcı diline göre yönlendirir; yedek (fallback) dil `'en'` | 7+ dil için en geniş uluslararası kapsama | aktif | `src/pages/index.astro`, `astro.config.mjs` |
| 2026-12-02 | macOS için "Yakında" rozeti gösterilecek | Mevcut CI/CD yalnızca Windows NSIS derlemesi üretiyor | aktif | `Hero.astro`, `DownloadAndFaq.astro` |
| 2026-12-02 | Reklam videoları dil bazlı YouTube ID ile (`youtube-nocookie.com`) sunulacak; hazır olmayan dillerde "Yakında" rozeti yer alacak; `Reklam_1_TR.mp4` `.gitignore` ile `context/kaynaklar/ses-ve-video/` altında tutulacak | Statik barındırma boyut sınırları ve hızlı sayfa yüklemesi | aktif | `src/config/videos.ts`, `PromoVideo.astro`, `.gitignore` |
| 2026-12-02 | Tasarım ve UI bileşenleri `design-taste-frontend` (`taste-skill`) ve `react-bits` ilkeleriyle kuruldu | Tutarlı FinTech estetiği ve tarayıcı kalite denetimi | aktif | `.agents/skills/`, bileşenler |
| 2026-12-02 | Sitede `USER_GUIDE_EN.md` kaynaklı `14 gün ücretsiz deneme` ve `118.80 CHF / yıl` (`9.90 CHF / ay`) fiyatlandırması gösterildi | Kullanıcının şeffaf fiyat gösterme kararı | aktif | `src/config/site.ts`, `Pricing.astro`, `locales/*.json` |
| 2026-12-02 | `src/styles/global.css` özel sınıfları `@layer components` içine alındı | Tailwind v4 utility sınıflarının (`hidden sm:inline-flex` vb.) ezilmemesi için | aktif | `src/styles/global.css`, `Navbar.astro` |
| 2026-12-03 | Koyu İsviçre Obsidian hero (`LightRays` + `BorderGlow`), satır içi SVG bayraklar, asimetrik Bento modül vitrini ve yalnızca 2 indirme butonu (Hero + İndir) yapısına geçildi | İlk açılış etkisini güçlendirmek, buton tekrarını azaltmak ve İsviçre tarzını öne çıkarmak | aktif | `Navbar.astro`, `Hero.astro`, `FlagIcon.astro`, `EsmedaModuleGrid.tsx`, `Pricing.astro`, `Footer.astro` |
| 2026-12-03 | Türkçe reklam videosu (`Reklam_1_TR.mp4`) YouTube öncesinde geçici olarak `public/videos/Reklam_1_TR.mp4` üzerinden yerelden bağlandı | Kullanıcının yerelden oynatma talebi (`*.mp4` `.gitignore` kapsamında kalır) | aktif | `src/config/videos.ts`, `PromoVideo.astro`, `public/videos/` |
| 2026-12-03 | Hero'da GIF tarzı ekran döngüsü (`EsmedaScreenLoop`) ve sağında yörüngeli belge animasyonu (`DocumentOrbitCanvas`), İş Akışında Light/Dark tema geçişi, Bento kartlarda `dark/` + `themes/` görselleri ve kompakt yan yana video düzeni uygulandı | Görsel zenginlik, dinamizm ve kompakt sayfa dengesi | aktif | `Hero.astro`, `PromoVideo.astro`, `WorkflowChapters.astro`, `ModulesAndPrivacy.astro` |
| 2026-12-06 | 7 dilde `Impressum` (`UWG`), `Privacy` (`nDSG` / Cloudflare Pages / `FMG Art. 45c`) ve `Terms & Disclaimers` (`OR` / `PBV` / danışmanlık reddi) sayfaları eklendi; `Swiss Precision` ifadeleri *Swissness* (`MSchG`) riskini önlemek için "İsviçre belgeleri için hassasiyet" yönünde güncellendi; fiyat kartına KDV muafiyeti ve manuel yenileme notu eklendi | İsviçre'de yayın ve tanıtım mevzuatına uyum (operatör bilgileri yalnızca `src/config/site.ts` içinde tutulur) | aktif | `site.ts`, `Pricing.astro`, `Footer.astro`, `Navbar.astro`, `BaseLayout.astro`, `LegalPage.astro`, `pages/[lang]/`, `locales/*.json` |

## Kullanım kuralları

- Yeni kararları tarih ve kısa gerekçeyle ekleyin.
- Bir karar değiştiğinde eski kaydı sessizce silmeyin; durumunu değiştirin ve yeni kararı ayrı kayıt olarak ekleyin.
- `Durum` alanında `aktif`, `değiştirildi`, `iptal edildi` veya `tamamlandı` gibi açık ifadeler kullanın.
- Yalnızca gelecekte tekrar bilinmesi gereken kararları kaydedin.
