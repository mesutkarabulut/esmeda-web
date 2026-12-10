# Lansman, Google SEO ve Yapay Zekâ Arama (GEO) Takip Listesi

Bu dosya `esmeda.ch` alan adının yayına alınması, Google ve yapay zekâ arama motorlarında (Google AI Overviews, ChatGPT Search, Perplexity, Claude) görünürlüğün artırılması ve YouTube/site dışı adımların sırayla takip edilmesi için tek kontrol listesidir.

> **Son güncelleme:** 2026-12-10

---

## Tamamlananlar (Hazır Altyapı)

- [x] **7 dilli statik site, yasal sayfalar ve rehberler (`2026-12-10`):** `/tr/`, `/de/`, `/en/`, `/fr/`, `/it/`, `/es/`, `/pt/` ana sayfaları (`7`), yasal sayfalar (`21`: `impressum`, `privacy`, `terms`), rehber merkezi + 4 konu rehberi (`35`: `/[lang]/guides/...`) ve tarayıcı dili algılayıcılı kök sayfa (`1`, `redirectToDefaultLocale: false`) dahil toplam `64` statik sayfa hazır ve canlıda (`npm run build`, `411` yaprak anahtar eşitliği doğrulandı).
- [x] **Marka / sicil ön kontrolü (2026-12-08):** `zefix.admin.ch` ve `swissreg.ch` üzerinde `Esmeda` sorgulaması yapıldı, çakışan kayıt bulunmadı (`hedefler.md`).
- [x] **Canlı alan adı tanımlandı (`2026-12-09`):** `https://esmeda.ch` (`astro.config.mjs`, `src/config/site.ts`, `BaseLayout.astro`, `index.astro`).
- [x] **Tarayıcı ve yapay zekâ dosyaları (`2026-12-09`, güncellendi `2026-12-10`):** `public/robots.txt` (`Googlebot`, `Google-Extended`, `Bingbot`, `OAI-SearchBot`, `GPTBot`, `ChatGPT-User`, `PerplexityBot`, `ClaudeBot`, `anthropic-ai` ve `Sitemap: https://esmeda.ch/sitemap-index.xml`) ile `public/llms.txt` (rehber bağlantıları dahil) eklendi.
- [x] **Yapısal veriler, OG kartı ve meta etiketleri (`2026-12-09`, güncellendi `2026-12-10`):** `src/lib/structuredData.ts` üzerinden ana sayfalara `Person`, `WebSite`, `WebPage`, `SoftwareApplication`, `FAQPage` ve `VideoObject`; yasal sayfalara `WebPage` + `BreadcrumbList`; rehberlere `CollectionPage` / `TechArticle` + `BreadcrumbList` + `FAQPage` JSON-LD şemaları ile `src/assets/esmeda/00_Esmeda_OG.png` (`1200×630`) sosyal paylaşım kartı eklendi.
- [x] **7 dilli görsel `alt` metinleri, üst menü ve Hero optimizasyonu (`2026-12-10`):** Tüm görsel `alt` metinleri 7 dile çevrildi; `Navbar.astro` (masaüstü + mobil) ve `Footer.astro` üzerine `Rehberler` bağlantısı eklendi; `Hero.astro` arka plan efektleri `client:idle` seviyesine alındı.
- [x] **Otomatik sürüm senkronizasyonu (`2026-12-10`):** `.github/workflows/sync-release-deploy.yml` ve `.github/scripts/check-release-deploy.mjs` ile `esmeda-releases` (`latest.json`) sürümü her `30` dakikada bir (ve `repository_dispatch` / `workflow_dispatch` ile) canlı `esmeda.ch` ile karşılaştırılır ve yeni sürüm çıktığında Cloudflare Deploy Hook (`CLOUDFLARE_DEPLOY_HOOK_URL`) üzerinden otomatik yeniden derleme tetiklenir hale getirildi (`3e46361`, `v0.1.15` canlıda doğrulandı).

---

## Sırayla Yapılacaklar

### 1. Adım — Alan Adı ve Cloudflare Yayını (`Workers Static Assets`)
- [x] GitHub deposu (`mesutkarabulut/esmeda-web`) Cloudflare `From Git repository` akışına bağlandı ve ilk üretim derlemesi hatasız tamamlandı (`https://esmeda-web.mesutkarabulut64100.workers.dev`, `28` sayfa, `robots.txt`, `llms.txt`, `sitemap-index.xml` yüklendi).
- [x] `esmeda.ch` Cloudflare’e eklendi, Infomaniak ad sunucuları (`maleah.ns.cloudflare.com`, `tom.ns.cloudflare.com`) devreye alındı (`DNSSEC` kapalı).
- [x] `esmeda-web` → Custom domain olarak `esmeda.ch` bağlandı (`188.114.96.12` / `188.114.97.12` çözümleniyor).
- [x] Canlı tarayıcı testi yapıldı (`esmeda.ch` sorunsuz açılıyor).
- [ ] *(Önerilen)* `www.esmeda.ch` yönlendirmesi ve kopya indekslemeyi önlemek için Cloudflare `Domains` sekmesinden `workers.dev` URL’lerinin kapatılması (ve sonraki kod güncellemesinde `wrangler.jsonc` içine `"workers_dev": false` eklenmesi).

### 2. Adım — Google ve Yapay Zekâ Arama Kayıtları (Yayın Günü)
- [x] **Google Search Console:** `esmeda.ch` mülkü doğrulandı ve `https://esmeda.ch/sitemap-index.xml` gönderildi (`Durum: Başarılı`, 2026-12-09). *(İsteğe bağlı: `/de/`, `/en/`, `/tr/` için URL Denetimi → Dizine eklenmesini iste.)*
- [x] **Yapısal veri testi:** Google Rich Results Test çalıştırıldı; `SoftwareApplication` geçerli (`priceSpecification` uyarısı `src/lib/structuredData.ts` içinde temizlendi ve `67c37c8` ile yayına alındı).
- [x] **Bing Webmaster Tools (ChatGPT Search / Copilot için):** `esmeda.ch` içe aktarıldı (`2026-12-09`). *(Son dokunuş: sol menüden `Site Haritaları` → `https://esmeda.ch/sitemap-index.xml` gönder.)*
- [ ] **Çerezsiz takip:** Site kuralı gereği izleme çerezi eklemeden Cloudflare sunucu taraflı trafik/analitik istatistiklerini ve GitHub Releases indirme sayılarını izle.

### 3. Adım — YouTube Marka Kanalı ve 7 Video Entegrasyonu *(Tamamlandı — 2026-12-10)*
*(Hazır başlık, açıklama, sabitlenmiş yorum ve etiket metinleri için `context/youtube-ve-buyume-plani.md` dosyasına bak.)*
- [x] Tek Marka Kanalı açıldı, ülke (`İsviçre`) ve kanal anahtar kelimeleri ayarlandı; doğrulama ve özelleştirme adımları başlatıldı.
- [x] 7 dil oynatma listesi oluşturuldu ve 7 reklam videosu **Herkese Açık (Public)** olarak yayınlandı (`de: _zoHVg0kiEQ`, `en: F37Sb_LTzEE`, `tr: I-4bkbGx4D4`, `fr: fERU-OiWMv4`, `it: BFpDhTS3FiA`, `es: _etqQr2LF74`, `pt: NxN_nF-Urgo`, `2026-12-10`).
- [x] 7 video ID’si `src/config/videos.ts` içine (`youtubeId`, `localSrc: null`, `produced: true`) eklendi, `src/i18n/locales/*.json` içindeki `video.readyNote` metinleri güncellendi ve `02f5e4a` ile canlıya alındı (`https://esmeda.ch` üzerinde videolar sorunsuz doğrulandı, `2026-12-10`).

### 4. Adım — Site İçi SEO / GEO Genişletmeleri (Kod Tarafı) *(Tamamlandı — 2026-12-10)*
- [x] **SSS (FAQ) genişletmesi:** `src/i18n/locales/*.json` içindeki `faq.items` listesi 7 dilde `5` sorudan `9` soruya çıkarıldı (`2026-12-10`: bulut muhasebe farkı, desteklenen İsviçre belge/banka formatları, çevrimdışı Ollama & PDF araçları, otomatik aboneliksiz lisans & ZIP yedekleme).
- [x] **Konu / problem odaklı rehber sayfaları (`src/pages/[lang]/guides/...`):** 7 dilde rehber merkezi (`/[lang]/guides/`) ve 4 rehber sayfası (`28` makale + `7` merkez = `35` yeni statik sayfa, `TechArticle` + `BreadcrumbList` + `FAQPage` JSON-LD ve `public/llms.txt` bağlantılarıyla) tamamlandı (`2026-12-10`):
  - [x] İsviçre resmi mektupları (`Steueramt`, `Gemeinde`) ve `DIN 5008` yanıt rehberi (`swiss-letters-din-5008`)
  - [x] İsviçre `QR-Bill` ve `CAMT.053` yerel banka eşleştirme rehberi (`swiss-qr-bill-camt053`)
  - [x] `KVG` (`Franchise` / `Selbstbehalt`) ve `Säule 3a` takip rehberi (`kvg-franchise-pillar-3a`)
  - [x] `%100` yerel SQLite + çevrimdışı Ollama gizlilik mimarisi (`local-sqlite-ollama-privacy`)
- [x] **Özel `1200×630` Open Graph görseli:** `src/assets/esmeda/00_Esmeda_OG.png` (`1200×630`) üretildi ve `BaseLayout.astro` sosyal paylaşım meta etiketlerine bağlandı (`2026-12-10`).

### 5. Adım — Site Dışı Otorite ve Uzun Vadeli Büyüme *(Sonraki Aşama — Kullanıcı talebiyle sonraya bırakıldı, 2026-12-10)*
- [ ] **`mesutkarabulut/esmeda-releases` GitHub `README.md`:** `https://esmeda.ch/` bağlantısı, modül özeti, 7 dil desteği ve ekran görüntüleriyle güncelle.
- [ ] **Yazılım dizinleri:** `AlternativeTo`, `SaaSHub` ve lansman döneminde `Product Hunt` kaydı ekle ("local-first" alternatif aramalarında LLM’lerin kaynak bulması için).
- [ ] **Shorts ve topluluk paylaşımları:** Her dilde `20–40` saniyelik Shorts kesitleri yayınla ve İsviçre yaşam topluluklarında (`r/askswitzerland` vb.) spam olmadan pratik rehberler paylaş.

---

## Ticari ve Mevzuat Hatırlatması (Yayın Sonrası)

- [ ] Yıllık net kâr `CHF 2'500` eşiğine yaklaşırsa/aşarsa kanton `Ausgleichskasse` üzerinden AHV kaydını başlat (`context/hedefler.md`).
- [ ] Yıllık brüt ciro `CHF 100'000` eşiğine yaklaşırsa Ticaret Sicili ve KDV (`MWST`) kaydını yap; ardından sitedeki KDV muafiyeti (`ohne MWST`) notlarını güncelle (`context/hedefler.md`).
