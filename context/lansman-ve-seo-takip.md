# Lansman, Google SEO ve Yapay Zekâ Arama (GEO) Takip Listesi

Bu dosya `esmeda.ch` alan adının yayına alınması, Google ve yapay zekâ arama motorlarında (Google AI Overviews, ChatGPT Search, Perplexity, Claude) görünürlüğün artırılması ve YouTube/site dışı adımların sırayla takip edilmesi için tek kontrol listesidir.

> **Son güncelleme:** 2026-12-09

---

## Tamamlananlar (Hazır Altyapı)

- [x] **7 dilli statik site ve yasal sayfalar:** `/tr/`, `/de/`, `/en/`, `/fr/`, `/it/`, `/es/`, `/pt/` ana sayfaları ve 21 yasal sayfa (`impressum`, `privacy`, `terms`) dahil toplam `28` statik sayfa hazır (`npm run build` doğrulandı).
- [x] **Marka / sicil ön kontrolü (2026-12-08):** `zefix.admin.ch` ve `swissreg.ch` üzerinde `Esmeda` sorgulaması yapıldı, çakışan kayıt bulunmadı (`hedefler.md`).
- [x] **Canlı alan adı tanımlandı (`2026-12-09`):** `https://esmeda.ch` (`astro.config.mjs`, `src/config/site.ts`, `BaseLayout.astro`, `index.astro`).
- [x] **Tarayıcı ve yapay zekâ dosyaları (`2026-12-09`):** `public/robots.txt` (`Googlebot`, `Google-Extended`, `Bingbot`, `OAI-SearchBot`, `GPTBot`, `ChatGPT-User`, `PerplexityBot`, `ClaudeBot`, `anthropic-ai` ve `Sitemap: https://esmeda.ch/sitemap-index.xml`) ile `public/llms.txt` eklendi.
- [x] **Yapısal veriler ve meta etiketleri (`2026-12-09`):** `src/lib/structuredData.ts` üzerinden ana sayfalara `Person`, `WebSite`, `WebPage`, `SoftwareApplication`, `FAQPage` (ve `youtubeId` eklendiğinde otomatik `VideoObject`) JSON-LD şemaları; yasal sayfalara `WebPage` + `BreadcrumbList` şemaları ve `og:locale` / `og:image` boyut etiketleri eklendi.
- [x] **7 dilli görsel `alt` metinleri ve Hero optimizasyonu (`2026-12-09`):** Tüm görsel `alt` metinleri `src/i18n/locales/*.json` üzerinden 7 dile çevrildi (`258` yaprak anahtar eşitliği doğrulandı); `Hero.astro` arka plan efektleri `client:idle` seviyesine alındı.

---

## Sırayla Yapılacaklar

### 1. Adım — Alan Adı ve Cloudflare Yayını (`Workers Static Assets` / `Pages`)
- [ ] Alan adı kayıt firması / Cloudflare DNS üzerinden `esmeda.ch` alan adını Cloudflare hesabına ve dağıtılan projeye bağla.
- [ ] Cloudflare proje ayarlarında (`From Git repository` → `wrangler.jsonc` üzerinden `npm run build` ve `npx wrangler deploy`) ortam değişkenini tanımla: `PUBLIC_SITE_URL=https://esmeda.ch`.
- [ ] Canlıya alındıktan sonra temel uç noktaları doğrula:
  - [ ] `https://esmeda.ch/` (tarayıcı diline göre yönlendirme ve `/en/` fallback)
  - [ ] `https://esmeda.ch/robots.txt`, `https://esmeda.ch/llms.txt`, `https://esmeda.ch/sitemap-index.xml`
  - [ ] 7 dil sayfası ve Windows indirme bağlantısı (`mesutkarabulut/esmeda-releases`, macOS için yalnızca "Yakında" etiketi)

### 2. Adım — Google ve Yapay Zekâ Arama Kayıtları (Yayın Günü)
- [ ] **Google Search Console:** `esmeda.ch` mülkünü DNS TXT ile doğrula ve `https://esmeda.ch/sitemap-index.xml` gönder; 7 dil ana URL’i için indeksleme talep et.
- [ ] **Bing Webmaster Tools (ChatGPT Search / Copilot için):** `https://esmeda.ch/sitemap-index.xml` haritasını Bing Webmaster Tools’a ekle.
- [ ] **Yapısal veri testi:** Google Rich Results Test ile `/de/`, `/en/` ve `/tr/` sayfalarında `SoftwareApplication` ve `FAQPage` çıktısını kontrol et.
- [ ] **Çerezsiz takip:** Site kuralı gereği izleme çerezi eklemeden Cloudflare Pages sunucu taraflı trafik istatistiklerini ve GitHub Releases indirme sayılarını izle.

### 3. Adım — YouTube Marka Kanalı ve 7 Video Entegrasyonu
*(Hazır başlık, açıklama, sabitlenmiş yorum ve etiket metinleri için `context/youtube-ve-buyume-plani.md` dosyasına bak.)*
- [ ] Tek Marka Kanalı (`Esmeda`) oluştur, profil ikonu (`src/assets/esmeda/00_Esmeda_Icon.png`) ve banner (`youtube-assets/`) yükleyip kanal doğrulamasını tamamla.
- [ ] 7 dil oynatma listesini kur ve yerleştirmeye (embed) açık şekilde videoları sırayla yayınla (`DE` → `EN` → `TR` → `FR` → `IT` → `PT` → `ES`, 3–4 gün arayla).
- [ ] Yayınlanan her video ID’sini `src/config/videos.ts` içine (`youtubeId`, `localSrc: null`, `produced: true`) ekle ve `npm run build` ile siteyi güncelle (`youtube-nocookie.com` oynatıcısı ve `VideoObject` JSON-LD otomatik devreye girer).

### 4. Adım — Site İçi SEO / GEO Genişletmeleri (Kod Tarafı)
- [ ] **SSS (FAQ) genişletmesi:** `src/i18n/locales/*.json` içindeki `faq.items` listesine kullanıcıların Google ve yapay zekâya sorduğu karşılaştırma ve teknik soruları ekle (bulut muhasebe farkı, desteklenen İsviçre belge/banka formatları, çevrimdışı Ollama kullanımı).
- [ ] **Konu / problem odaklı rehber sayfaları (`src/pages/[lang]/guides/...`):**
  - [ ] İsviçre resmi mektupları (`Steueramt`, `Gemeinde`) ve `DIN 5008` yanıt rehberi
  - [ ] İsviçre `QR-Bill` ve `CAMT.053` yerel banka eşleştirme rehberi
  - [ ] `KVG` (`Franchise` / `Selbstbehalt`) ve `Säule 3a` takip rehberi
  - [ ] `%100` yerel SQLite + çevrimdışı Ollama gizlilik mimarisi
- [ ] **Özel `1200×630` Open Graph görseli:** `BaseLayout.astro` içindeki sosyal paylaşım görseli için ham logo yerine özel OG kartı hazırla.

### 5. Adım — Site Dışı Otorite ve Uzun Vadeli Büyüme
- [ ] **`mesutkarabulut/esmeda-releases` GitHub `README.md`:** `https://esmeda.ch/` bağlantısı, modül özeti, 7 dil desteği ve ekran görüntüleriyle güncelle.
- [ ] **Yazılım dizinleri:** `AlternativeTo`, `SaaSHub` ve lansman döneminde `Product Hunt` kaydı ekle ("local-first" alternatif aramalarında LLM’lerin kaynak bulması için).
- [ ] **Shorts ve topluluk paylaşımları:** Her dilde `20–40` saniyelik Shorts kesitleri yayınla ve İsviçre yaşam topluluklarında (`r/askswitzerland` vb.) spam olmadan pratik rehberler paylaş.

---

## Ticari ve Mevzuat Hatırlatması (Yayın Sonrası)

- [ ] Yıllık net kâr `CHF 2'500` eşiğine yaklaşırsa/aşarsa kanton `Ausgleichskasse` üzerinden AHV kaydını başlat (`context/hedefler.md`).
- [ ] Yıllık brüt ciro `CHF 100'000` eşiğine yaklaşırsa Ticaret Sicili ve KDV (`MWST`) kaydını yap; ardından sitedeki KDV muafiyeti (`ohne MWST`) notlarını güncelle (`context/hedefler.md`).
