# YouTube ve Müşteri Büyüme Planı

Bu dosya Esmeda’nın 7 dilde hazırlanan reklam videolarının YouTube’a yüklenmesi, kanal mimarisi, büyüme stratejisi ve **YouTube Studio’da hangi alana ne yazılacağını** adım adım gösteren hazır yayın rehberini içerir.

> **Mevcut Durum (2026-12-10):** `https://esmeda.ch` canlıda. YouTube Marka Kanalı açıldı, 7 dil oynatma listesi oluşturuldu, 7 reklam videosu **Herkese Açık (Public)** olarak yayınlandı (`de: _zoHVg0kiEQ`, `en: F37Sb_LTzEE`, `tr: I-4bkbGx4D4`, `fr: fERU-OiWMv4`, `it: BFpDhTS3FiA`, `es: _etqQr2LF74`, `pt: NxN_nF-Urgo`) ve `src/config/videos.ts` içine bağlandı. Sıradaki adım: canlı sitede oynatıcı + sabitlenmiş yorum kontrollerini yapıp 4. Adım (SEO/GEO genişletmeleri) aşamasına geçmek.

---

## 1. Kapsam ve Sınır (Neden `Esmeda-Web` İçinde?)

- İlk lansman ve 7 reklam videosunun (`tr`, `de`, `en`, `fr`, `it`, `es`, `pt`) yayına alınıp `src/config/videos.ts` ile siteye bağlanması bu proje içinde yürütülür; böylece 7 dil terminolojisi (`src/i18n/locales/*.json`) ve İsviçre mevzuatı/marka sınırları (`context/kurallar-ve-sinirlar.md`) tek merkezden korunur.
- **Depo sınırı:** Ham `.mp4` dosyaları, proje dosyaları ve büyük kapak görselleri git geçmişine eklenmez (`.gitignore` kapsamındaki `youtube-assets/` ve `context/kaynaklar/ses-ve-video/` içinde yerel tutulur).
- **Ayrı projeye ayırma eşiği:** Haftalık düzenli Shorts üretimi, eğitim serileri, Google Ads raporlama tabloları ve YouTube dışı sosyal kanallar (LinkedIn, Reddit vb.) sürekli operasyona dönüştüğünde ayrı bir `Esmeda-Marketing` çalışma alanına ayrılır.

---

## 2. Kanal Kurulumu ve YouTube Studio Alan Rehberi (Karışıklığı Önleyen Özet)

YouTube Studio’da 3 farklı yer doldurulur: **Kanal Ayarları** (1 kez), **Oynatma Listeleri** (7 kez) ve **Video Yükleme** (7 kez).

### A) Kanal Genel Ayarları (Tek Seferlik)

- **Kanal adı:** `Esmeda` (veya `Esmeda — Document & Finance OS`), tek Marka Hesabı (Brand Account).
- **Handle:** `@esmeda-os` (müsaitse `@esmeda` veya `@esmedach`).
- **Profil Resmi:** `src/assets/esmeda/00_Esmeda_Icon.png` (`512×512`)
- **Banner Görseli:** `youtube-assets/esmeda-youtube-banner-2560x1440.png` (`2560×1440`)
- **Ülke:** İsviçre
- **Kanal Açıklaması (About — İngilizce ana metin):**
  ```text
  Esmeda (Document & Finance OS) is a local-first desktop workspace built for Swiss everyday paperwork and finances. Understand official letters from Steueramt, Gemeinde, or insurers in your own language, draft DIN 5008 replies, and track Swiss QR-Bills, CAMT.053 statements, KVG health costs, and Pillar 3a checklists in 100% local SQLite—with no central Esmeda cloud storage.

  • Platforms: Windows 10 & 11 (64-bit) available now · macOS coming soon
  • Licensing: 14-day free trial (no credit card) · 118.80 CHF/year (VAT-exempt, manual renewal, no auto-subscription)
  • Languages: Deutsch · English · Türkçe · Français · Italiano · Español · Português

  Disclaimer: Esmeda is a technical productivity tool and does not provide legal, tax, or insurance advice.
  ```

### B) Oynatma Listesi Oluştururken Hangi Alana Ne Yazılır?

YouTube Studio → **İçerik** → **Oynatma Listeleri** → **Yeni Oynatma Listesi** ekranında yalnızca 3 alan vardır:

| YouTube Studio Alanı | Ne Yapılacak? |
|---|---|
| **Başlık (Title)** | Aşağıdaki Bölüm 5’te ilgili dilin `Oynatma Listesi → Başlık` satırını kopyalayın. |
| **Açıklama (Description)** | Aşağıdaki Bölüm 5’te ilgili dilin `Oynatma Listesi → Açıklama` kutusunu kopyalayın. |
| **Görünürlük (Visibility)** | **`Herkese Açık` (Public)** seçin. *(Liste herkese açık olabilir; içine koyacağınız videoyu isterseniz önce Liste Dışı tutabilirsiniz.)* |

### C) Video Yüklerken Hangi Alana Ne Yazılır?

YouTube Studio → **Oluştur** → **Video Yükle** ekranında sırayla şu alanları doldurun:

| Ekran / Alan Adı | Ne Seçilecek / Ne Yazılacak? |
|---|---|
| **1. Ayrıntılar → Başlık** | İlgili dilin `Video Yükleme → Başlık` metnini yapıştırın. |
| **1. Ayrıntılar → Açıklama** | İlgili dilin `Video Yükleme → Açıklama` kutusunu yapıştırın. *(Video içindeki saniyeler farklıysa `00:00` bölüm saatlerini kontrol edin.)* |
| **1. Ayrıntılar → Küçük Resim (Thumbnail)** | `youtube-assets/thumbnails/esmeda-thumb-<dil>-1280x720.png` dosyasını yükleyin. |
| **1. Ayrıntılar → Oynatma Listeleri** | O dil için az önce oluşturduğunuz oynatma listesini işaretleyin. |
| **1. Ayrıntılar → Kitle** | **`Hayır, çocuklara özel değil`** seçin. |
| **1. Ayrıntılar → Daha Fazlasını Göster → Etiketler** | İlgili dilin `Etiketler` satırını kopyalayıp yapıştırın. |
| **1. Ayrıntılar → Daha Fazlasını Göster → Dil** | **Video dili** olarak videonun dilini seçin (`Deutsch`, `English`, `Türkçe`, `Français`, `Italiano`, `Español`, `Português`). |
| **1. Ayrıntılar → Daha Fazlasını Göster → Kategori** | **`Bilim ve Teknoloji`** (*Science & Technology*) seçin. |
| **1. Ayrıntılar → Daha Fazlasını Göster → Yerleştirme** | **`Yerleştirmeye izin ver` (Allow embedding)** kutusu **MUTLAKA İŞARETLİ** olmalı! *(Kapalı olursa `esmeda.ch` sitesinde video oynamaz.)* |
| **2. Video Öğeleri** | İsteğe bağlıdır (doğrulama tamamlandıktan sonra aynı dilin oynatma listesini bitiş ekranına ekleyebilirsiniz). |
| **3. Kontroller** | Telif/uygunluk kontrolünün bitmesini bekleyin. |
| **4. Görünürlük** | Siteyi hemen test etmek için **`Liste Dışı` (Unlisted)**; müşterilere yayınlarken **`Herkese Açık` (Public)** seçin. *(Önerilen sıra: `DE` → `EN` → `TR` → `FR` → `IT` → `PT` → `ES`, 3–4 gün arayla.)* |
| **5. Yayınladıktan Hemen Sonra (Video Sayfası)** | Videoyu açıp yorumlar kısmına ilgili dilin **`Sabitlenmiş Yorum`** metnini yazın ve sağındaki 3 noktadan **Sabitle** deyin. |

### Yükleme Öncesi Zorunlu Uyum Kontrol Listesi

- [x] **Marka ve sicil kontrolü:** `zefix.admin.ch` ve `swissreg.ch` kontrolleri yapıldı, çakışan kayıt bulunmadı (`2026-12-08`, `context/hedefler.md`).
- [x] **Canlı alan adı (`esmeda.ch`):** `https://esmeda.ch` canlıda ve aşağıdaki tüm bağlantılar güncel.
- [ ] **YouTube Kanal Doğrulaması:** Özel küçük resim (thumbnail) ve tıklanabilir dış linkler için YouTube Studio orta/gelişmiş doğrulamalar tamamlanmış olmalı.
- [ ] **Yerleştirme (Embed) izni:** Her videoda *"Yerleştirmeye izin ver"* işaretli olmalı (`youtube-nocookie.com` oynatıcısı için şart).
- [ ] **Swissness (`MSchG`) uyumu:** *"Swiss Precision / Schweizer Präzision"* gibi köken-kalite iddiaları yerine *"İsviçre belgeleri için"* odağı korunmalı.
- [ ] **Platform ve fiyat doğruluğu:** Windows 10/11 (64-bit) indirilebilir, macOS *"Yakında"*, `14` gün ücretsiz deneme, `118.80 CHF/yıl` (`ohne MWST` / KDV muaf, manuel yenileme, otomatik abonelik yok).
- [ ] **Danışmanlık reddi:** Her video açıklamasında hukuk, vergi veya sigorta danışmanlığı verilmediği yer almalı.

---

## 3. Müşteri Kazanım Motoru (Reklam Videosu + Organik + Shorts)

Reklam videosu marka adını bilen kullanıcıyı ikna eder ve web sitesinde dönüşümü artırır; ancak YouTube’da soğuk müşteri genellikle **yaşadığı sorunla** arama yapar. Bu yüzden 3 katmanlı akış uygulanır:

1. **YouTube Arama & Keşif (7 Dil SEO):**
   - Başlıklarda ürün adı sona, kullanıcının aradığı İsviçre bürokrasi/fatura problemi başa konur (`Steueramt`, `QR-Rechnung`, `DIN 5008`, `KVG/LAMal`, `Säule 3a`, `CAMT.053`, `local SQLite`).
   - Her videonun ilk 2 satırında o dilin doğrudan URL’i yer alır (`https://esmeda.ch/<lang>/`).
2. **YouTube Shorts (Hızlı Organik Dağıtım):**
   - Mevcut reklam videolarından veya kısa ekran kayıtlarından her dilde **20–40 saniyelik 9:16 dikey Shorts** kesitleri çıkarılır.
   - Her Short’un **İlgili Video (Related Video)** alanı ilgili dildeki tam tanıtım videosuna bağlanır.
3. **2–3 Dakikalık "Nasıl Yapılır" Ekran Demoları & İsteğe Bağlı Google Ads Testi:**
   - Ayda 1–2 adet gerçek ürün demosu (`CAMT.053`, `KVG`, `Säule 3a`, çevrimdışı `Ollama`).
   - Google Ads testinde coğrafya = İsviçre (`CH`), dil = tek tek hedef diller; ölçüm YouTube CTR (%4+ hedefi) ve GitHub Releases indirme artışıyla yapılır (sitede izleme çerezi yoktur).

---

## 4. Site Entegrasyonu (`src/config/videos.ts`)

Her video YouTube’a yüklendiğinde:
1. Video linkindeki ID’yi alın (ör. `https://www.youtube.com/watch?v=ABC123xyz` → `ABC123xyz`).
2. Bu ID’yi `src/config/videos.ts` içindeki ilgili dile ekleyin (`youtubeId: 'ABC123xyz'`, `localSrc: null`, `produced: true`).
3. `npm run build` (`check:i18n && astro check && astro build`) çalıştırın ve GitHub’a push edin; site otomatik olarak `youtube-nocookie.com` oynatıcısını ve `VideoObject` yapısal verisini aktif eder.

---

## 5. 7 Dil İçin Birebir Kopyalanacak Paketler (Oynatma Listesi + Video)

> [!TIP]
> Önce **1. Kısım (Oynatma Listesi)** ile YouTube Studio’da 7 listeyi oluşturun. Sonra her videoyu yüklerken **2. Kısım (Video Yükleme)** içindeki kutuları sırayla kopyalayıp yapıştırın.

---

### 1) 🇩🇪 Almanca (`de`) — Önerilen Yayın Sırası: 1.

#### Oynatma Listesi Alanları
- **Başlık:** `Esmeda Deutsch — Schweizer Dokumente & Finanzen`
- **Görünürlük:** `Herkese Açık` (`Öffentlich`)
- **Açıklama:**
  ```text
  Offizielle Einführungsvideos und Anleitungen zu Esmeda (Document & Finance OS) auf Deutsch: Schweizer Behördenbriefe verstehen, DIN-5008-Antworten erstellen sowie QR-Rechnungen, CAMT.053, KVG (Franchise & Selbstbehalt) und Säule 3a zu 100 % lokal in SQLite verwalten.
  14 Tage kostenlos testen (Windows 10/11): https://esmeda.ch/de/
  ```

#### Video Yükleme Alanları
- **Video Dosyası:** Almanca reklam videosu (`.mp4`)
- **Küçük Resim (Thumbnail):** `youtube-assets/thumbnails/esmeda-thumb-de-1280x720.png`
- **Oynatma Listesi:** `Esmeda Deutsch — Schweizer Dokumente & Finanzen`
- **Kitle:** `Hayır, çocuklara özel değil` | **Video Dili:** `Deutsch` | **Kategori:** `Bilim ve Teknoloji` | **Yerleştirmeye izin ver:** `Açık`
- **Başlık:**
  ```text
  Schweizer Behördenbriefe, QR-Rechnungen & KVG lokal | Esmeda
  ```
- **Açıklama:**
  ```text
  Verstehen Sie Schweizer Behördenbriefe in Sekunden, erstellen Sie normgerechte DIN-5008-Antworten und verfolgen Sie QR-Rechnungen zu 100 % lokal in SQLite.
  14 Tage kostenlos testen (Windows 10/11): https://esmeda.ch/de/

  Esmeda (Document & Finance OS) ist eine lokale Desktop-Anwendung für Ihre Schweizer Dokumente und Finanzen. Es gibt keinen zentralen Cloud-Speicher – Ihre PDFs, Rechnungen und Kontoauszüge bleiben auf Ihrem eigenen PC.

  Wichtige Funktionen:
  • Dokumente & OCR: Schreiben von Steueramt, Gemeinde oder Kasse mit Fristen und Schritten erfassen
  • Brief-Studio (DIN 5008): Formelle Schreiben mit A4-Faltmarken, Fensterkuvert-Ausrichtung und 3 Tonlagen
  • Schweizer QR-Rechnungen & CAMT.053: IBAN, Referenznummer, Duplikatwarnung (60 Tage) & Kontoabgleich
  • Gesundheit (KVG) & Steuern (Säule 3a): Franchise, Selbstbehalt und kantonale Steuerbelege im Blick
  • Freie KI-Wahl: Eigener API-Schlüssel (Gemini, OpenAI, Claude, Groq, DeepSeek) oder Offline-Ollama

  Lizenz & Plattform:
  • Windows 10 & 11 (64-Bit) — 14 Tage kostenlos testen (keine Kreditkarte nötig)
  • Jahreslizenz Desktop: 118.80 CHF/Jahr (Endpreis ohne MWST, kein automatisches Abo – nur manuelle Verlängerung)
  • macOS-Version: Demnächst

  Kapitel:
  00:00 Schweizer Bürokratie lokal gelöst
  00:20 Behördenbriefe & DIN-5008-Brief-Studio
  00:40 QR-Rechnungen, CAMT.053, KVG & Säule 3a
  01:00 100 % lokales SQLite & 14 Tage kostenlos testen

  Rechtlicher Hinweis: Esmeda ist ausschliesslich ein lokales technisches Hilfsmittel und bietet keine Rechts-, Steuer- oder Versicherungsberatung. Bitte prüfen Sie Fristen, Beträge und IBANs vor Versand oder Zahlung stets selbst.
  ```
- **Etiketler:**
  ```text
  Esmeda, Schweizer Behördenbriefe, QR Rechnung verwalten, DIN 5008 Brief Vorlage, KVG Franchise Rechner, Säule 3a Steuern, CAMT 053 Abgleich, lokale Dokumentenverwaltung, SQLite Desktop App, Schweiz
  ```
- **Sabitlenmiş Yorum (Yayın sonrası):**
  ```text
  Testen Sie Esmeda 14 Tage kostenlos auf Windows (ohne Kreditkarte, 100 % lokal in SQLite): https://esmeda.ch/de/
  ```

---

### 2) 🇬🇧 İngilizce (`en`) — Önerilen Yayın Sırası: 2.

#### Oynatma Listesi Alanları
- **Başlık:** `Esmeda English — Swiss Paperwork & Finances`
- **Görünürlük:** `Herkese Açık` (`Public`)
- **Açıklama:**
  ```text
  Official overview and tutorials for Esmeda (Document & Finance OS) in English: read Swiss letters in German, French, or Italian, draft DIN 5008 replies, and track QR-Bills, CAMT.053, KVG health costs, and Pillar 3a in 100% local SQLite.
  Try free for 14 days (Windows 10/11): https://esmeda.ch/en/
  ```

#### Video Yükleme Alanları
- **Video Dosyası:** İngilizce reklam videosu (`.mp4`)
- **Küçük Resim (Thumbnail):** `youtube-assets/thumbnails/esmeda-thumb-en-1280x720.png`
- **Oynatma Listesi:** `Esmeda English — Swiss Paperwork & Finances`
- **Kitle:** `Hayır, çocuklara özel değil` | **Video Dili:** `English` | **Kategori:** `Bilim ve Teknoloji` | **Yerleştirmeye izin ver:** `Açık`
- **Başlık:**
  ```text
  Swiss Letters, QR-Bills & KVG Solved 100% Locally | Esmeda
  ```
- **Açıklama:**
  ```text
  Read official Swiss letters in German, French, or Italian in your own language, draft DIN 5008 replies in one click, and track Swiss QR-Bills in local SQLite.
  Try free for 14 days (Windows 10/11): https://esmeda.ch/en/

  Esmeda (Document & Finance OS) is a local-first desktop workspace built for Swiss everyday paperwork. Your documents are never uploaded to an Esmeda cloud server—everything stays on your computer.

  Key modules:
  • Documents & OCR: Summarize Steueramt, Gemeinde, or insurer letters with deadlines and action steps
  • Letter Studio (DIN 5008): Millimeter-accurate A4 fold marks, window-envelope alignment, 3 legal tones
  • Swiss QR-Bills & CAMT.053: Extract IBAN & references, 60-day duplicate warnings, bank reconciliation
  • Health (KVG) & Tax (Pillar 3a): Track Franchise, 700 CHF copay cap, and cantonal tax checklists
  • Your AI choice: Bring your own API key (Gemini, OpenAI, Claude, Groq, DeepSeek) or run Ollama offline

  Pricing & Availability:
  • Windows 10 & 11 (64-bit) — 14-day free trial (no credit card required)
  • Annual desktop license: 118.80 CHF/year (VAT-exempt final price, manual renewal only, no auto-subscription)
  • macOS build: Coming soon

  Chapters:
  00:00 Swiss paperwork solved locally
  00:20 OCR letter analysis & DIN 5008 replies
  00:40 QR-Bills, CAMT.053, KVG & Pillar 3a
  01:00 100% local SQLite privacy & 14-day free trial

  Disclaimer: Esmeda is a local technical productivity tool and does not provide legal, tax, or insurance advice. Always verify deadlines, amounts, and IBAN details before sending mail or executing payments.
  ```
- **Etiketler:**
  ```text
  Esmeda, Swiss official letters, Swiss QR bill tracker, DIN 5008 letter Switzerland, KVG franchise tracker, Pillar 3a Switzerland, CAMT 053 parser, expat Switzerland paperwork, local SQLite document manager
  ```
- **Sabitlenmiş Yorum (Yayın sonrası):**
  ```text
  Start your 14-day free trial on Windows (no credit card, 100% local SQLite storage): https://esmeda.ch/en/
  ```

---

### 3) 🇹🇷 Türkçe (`tr`) — Önerilen Yayın Sırası: 3. *(Dosya Hazır)*

#### Oynatma Listesi Alanları
- **Başlık:** `Esmeda Türkçe — İsviçre Evrak & Finans Yönetimi`
- **Görünürlük:** `Herkese Açık`
- **Açıklama:**
  ```text
  Esmeda (Document & Finance OS) Türkçe tanıtım ve kullanım videoları: İsviçre resmi mektuplarını kendi dilinizde anlayın, DIN 5008 yanıt taslağı oluşturun; QR fatura, CAMT.053, KVG ve Säule 3a süreçlerini %100 yerel SQLite veritabanında takip edin.
  14 gün ücretsiz indirin (Windows 10/11): https://esmeda.ch/tr/
  ```

#### Video Yükleme Alanları
- **Video Dosyası:** `context/kaynaklar/ses-ve-video/Reklam_1_TR.mp4`
- **Küçük Resim (Thumbnail):** `youtube-assets/thumbnails/esmeda-thumb-tr-1280x720.png`
- **Oynatma Listesi:** `Esmeda Türkçe — İsviçre Evrak & Finans Yönetimi`
- **Kitle:** `Hayır, çocuklara özel değil` | **Video Dili:** `Türkçe` | **Kategori:** `Bilim ve Teknoloji` | **Yerleştirmeye izin ver:** `Açık`
- **Başlık:**
  ```text
  İsviçre Resmi Mektupları ve QR Faturalar Tek Yerde | Esmeda
  ```
- **Açıklama:**
  ```text
  İsviçre resmi mektuplarını kendi dilinizde anlayın, DIN 5008 yanıt taslağı oluşturun ve QR faturaları %100 yerel SQLite veritabanında takip edin.
  14 gün ücretsiz indirin (Windows 10/11): https://esmeda.ch/tr/

  Esmeda (Document & Finance OS), İsviçre belgeleri için tasarlanmış yerel öncelikli bir masaüstü çalışma alanıdır. Evraklarınız merkezi bir bulut sunucusuna yüklenmez; kendi cihazınızda saklanır.

  Öne çıkan özellikler:
  • Belgeler & OCR: Steueramt, Gemeinde veya sigorta mektuplarını özetleyin, son tarihleri yakalayın
  • Mektup Stüdyosu (DIN 5008): Milimetrik A4 katlama çizgili Almanca resmi yanıt taslakları
  • İsviçre QR-Bill & CAMT.053: QR fatura okuma, 60 günlük mükerrer ödeme uyarısı ve banka ekstresi eşleştirme
  • Sağlık (KVG) & Vergi (Säule 3a): Franchise, Selbstbehalt ve vergi belgeleri takibi
  • Esnek AI seçimi: Kendi API anahtarınız (Gemini, OpenAI, Claude, Groq, DeepSeek) veya çevrimdışı Ollama

  Lisans ve Platform:
  • Windows 10 & 11 (64-bit) — 14 gün ücretsiz deneme (kredi kartı gerekmez)
  • Yıllık masaüstü lisansı: 118.80 CHF/yıl (KDV muaf / otomatik abonelik yok, manuel yenileme)
  • macOS sürümü: Yakında

  Bölümler:
  00:00 İsviçre bürokrasisi ve yerel çözüm
  00:20 Resmi mektup analizi & DIN 5008 mektup taslağı
  00:40 QR-Bill, CAMT.053, KVG ve Säule 3a modülleri
  01:00 %100 yerel SQLite gizliliği ve 14 gün ücretsiz deneme

  Yasal Uyarı: Esmeda yalnızca yerel çalışan teknik bir üretkenlik aracıdır; hukuk, vergi veya sigorta danışmanlığı vermez. Resmi işlemler ve ödemeler öncesinde tüm tarih ve tutarları bizzat kontrol ediniz.
  ```
- **Etiketler:**
  ```text
  Esmeda, İsviçre resmi mektup, İsviçre QR fatura, DIN 5008 mektup, KVG Franchise takip, Säule 3a vergi, CAMT 053, İsviçre yaşam, yerel SQLite, belge yönetimi
  ```
- **Sabitlenmiş Yorum (Yayın sonrası):**
  ```text
  İsviçre resmi mektupları, QR faturalar ve KVG / Säule 3a takibi için Esmeda’yı 14 gün ücretsiz deneyin (kredi kartı gerekmez, Windows): https://esmeda.ch/tr/
  ```

---

### 4) 🇫🇷 Fransızca (`fr`) — Önerilen Yayın Sırası: 4.

#### Oynatma Listesi Alanları
- **Başlık:** `Esmeda Français — Documents & Finances Suisses`
- **Görünürlük:** `Herkese Açık` (`Public`)
- **Açıklama:**
  ```text
  Vidéos officielles d’Esmeda (Document & Finance OS) en français : comprenez les courriers officiels suisses, rédigez vos réponses DIN 5008 et gérez QR-factures, CAMT.053, LAMal et 3e pilier en local dans SQLite.
  Essai gratuit de 14 jours (Windows 10/11) : https://esmeda.ch/fr/
  ```

#### Video Yükleme Alanları
- **Video Dosyası:** Fransızca reklam videosu (`.mp4`)
- **Küçük Resim (Thumbnail):** `youtube-assets/thumbnails/esmeda-thumb-fr-1280x720.png`
- **Oynatma Listesi:** `Esmeda Français — Documents & Finances Suisses`
- **Kitle:** `Hayır, çocuklara özel değil` | **Video Dili:** `Français` | **Kategori:** `Bilim ve Teknoloji` | **Yerleştirmeye izin ver:** `Açık`
- **Başlık:**
  ```text
  Courriers suisses, QR-factures et LAMal en local | Esmeda
  ```
- **Açıklama:**
  ```text
  Comprenez chaque courrier officiel suisse dans votre langue, rédigez vos réponses DIN 5008 en un clic et suivez vos QR-factures en local dans SQLite.
  Essai gratuit de 14 jours (Windows 10/11) : https://esmeda.ch/fr/

  Esmeda (Document & Finance OS) est un espace de travail local conçu pour les documents et finances suisses. Aucun document n’est stocké sur un serveur cloud Esmeda : tout reste sur votre ordinateur.

  Fonctionnalités clés :
  • Documents & OCR : Résumez les courriers fiscaux, communaux ou d’assurance avec délais et risques
  • Studio Lettre (DIN 5008) : Repères de pliage A4, alignement enveloppe à fenêtre et 3 tons juridiques
  • QR-factures suisses & CAMT.053 : Lecture IBAN/référence, alerte doublon à 60 jours et rapprochement bancaire
  • Santé (LAMal) & Impôts (3e pilier) : Suivi de franchise, quote-part et justificatifs fiscaux par canton
  • Moteur IA au choix : Votre clé API (Gemini, OpenAI, Claude, Groq, DeepSeek) ou Ollama hors ligne

  Licence et Plateforme :
  • Windows 10 & 11 (64 bits) — Essai gratuit 14 jours (sans carte bancaire)
  • Licence annuelle bureau : 118.80 CHF/an (sans TVA, renouvellement manuel, sans reconduction automatique)
  • Version macOS : Bientôt disponible

  Chapitres :
  00:00 Démarches suisses gérées en local
  00:20 Analyse OCR et lettres DIN 5008
  00:40 QR-factures, CAMT.053, LAMal et 3e pilier
  01:00 Confidentialité SQLite 100 % locale et essai gratuit

  Mentions légales : Esmeda est un outil technique de productivité locale et ne fournit aucun conseil juridique, fiscal ou d’assurance. Vérifiez toujours les délais, montants et IBAN avant tout envoi ou paiement.
  ```
- **Etiketler:**
  ```text
  Esmeda, courrier officiel suisse, QR facture suisse, lettre DIN 5008, suivi LAMal franchise, pilier 3a impôts Suisse, CAMT 053, gestion documents local SQLite, vivre en Suisse
  ```
- **Sabitlenmiş Yorum (Yayın sonrası):**
  ```text
  Essayez Esmeda gratuitement pendant 14 jours sur Windows (sans carte bancaire, base SQLite 100 % locale) : https://esmeda.ch/fr/
  ```

---

### 5) 🇮🇹 İtalyanca (`it`) — Önerilen Yayın Sırası: 5.

#### Oynatma Listesi Alanları
- **Başlık:** `Esmeda Italiano — Documenti e Finanze Svizzere`
- **Görünürlük:** `Herkese Açık` (`Pubblico`)
- **Açıklama:**
  ```text
  Video ufficiali di Esmeda (Document & Finance OS) in italiano: comprendi le lettere ufficiali svizzere, prepara risposte DIN 5008 e gestisci fatture QR, CAMT.053, LAMal e Pilastro 3a in locale con SQLite.
  Prova gratuita di 14 giorni (Windows 10/11): https://esmeda.ch/it/
  ```

#### Video Yükleme Alanları
- **Video Dosyası:** İtalyanca reklam videosu (`.mp4`)
- **Küçük Resim (Thumbnail):** `youtube-assets/thumbnails/esmeda-thumb-it-1280x720.png`
- **Oynatma Listesi:** `Esmeda Italiano — Documenti e Finanze Svizzere`
- **Kitle:** `Hayır, çocuklara özel değil` | **Video Dili:** `Italiano` | **Kategori:** `Bilim ve Teknoloji` | **Yerleştirmeye izin ver:** `Açık`
- **Başlık:**
  ```text
  Lettere svizzere, fatture QR e LAMal in locale | Esmeda
  ```
- **Açıklama:**
  ```text
  Comprendi le lettere ufficiali svizzere nella tua lingua, prepara risposte DIN 5008 con un clic e gestisci le fatture QR svizzere in locale con SQLite.
  Prova gratuita di 14 giorni (Windows 10/11): https://esmeda.ch/it/

  Esmeda (Document & Finance OS) è uno spazio desktop locale progettato per i documenti e le finanze svizzere. Esmeda non utilizza archivi cloud centralizzati: tutti i file restano sul tuo PC.

  Funzioni principali:
  • Documenti e OCR: Riepilogo di lettere fiscali, comunali o assicurative con scadenze e passaggi chiari
  • Studio Lettera (DIN 5008): Segni di piegatura A4 precisi, buste con finestra e 3 toni formali
  • Fatture QR svizzere e CAMT.053: Lettura IBAN/riferimento, avviso duplicati 60 giorni e riconciliazione
  • Salute (LAMal) e Imposte (Pilastro 3a): Franchigia, aliquota percentuale e documenti per cantone
  • IA a tua scelta: La tua chiave API (Gemini, OpenAI, Claude, Groq, DeepSeek) oppure Ollama offline

  Licenza e Disponibilità:
  • Windows 10 e 11 (64 bit) — Prova gratuita 14 giorni (nessuna carta richiesta)
  • Licenza annuale desktop: 118.80 CHF/anno (IVA esclusa, rinnovo manuale, nessun abbonamento automatico)
  • Versione macOS: Prossimamente

  Capitoli:
  00:00 Burocrazia svizzera gestita in locale
  00:20 Analisi OCR e risposte DIN 5008
  00:40 Fatture QR, CAMT.053, LAMal e Pilastro 3a
  01:00 Database SQLite locale e prova gratuita 14 giorni

  Avviso legale: Esmeda è uno strumento tecnico di produttività locale e non fornisce consulenza legale, fiscale o assicurativa. Verifica sempre scadenze, importi e IBAN prima di inviare lettere o effettuare pagamenti.
  ```
- **Etiketler:**
  ```text
  Esmeda, lettere ufficiali svizzere, fattura QR svizzera, lettera DIN 5008, franchigia LAMal, Pilastro 3a Svizzera, CAMT 053, gestione documenti locale SQLite, vivere in Svizzera
  ```
- **Sabitlenmiş Yorum (Yayın sonrası):**
  ```text
  Prova Esmeda gratis per 14 giorni su Windows (senza carta di credito, database SQLite 100% locale): https://esmeda.ch/it/
  ```

---

### 6) 🇵🇹 Portekizce (`pt`) — Önerilen Yayın Sırası: 6.

#### Oynatma Listesi Alanları
- **Başlık:** `Esmeda Português — Documentos e Finanças na Suíça`
- **Görünürlük:** `Herkese Açık` (`Público`)
- **Açıklama:**
  ```text
  Vídeos oficiais do Esmeda (Document & Finance OS) em português: entenda cartas oficiais suíças no seu idioma, crie respostas DIN 5008 e acompanhe faturas QR, CAMT.053, KVG e Pilar 3a localmente em SQLite.
  Teste grátis por 14 dias (Windows 10/11): https://esmeda.ch/pt/
  ```

#### Video Yükleme Alanları
- **Video Dosyası:** Portekizce reklam videosu (`.mp4`)
- **Küçük Resim (Thumbnail):** `youtube-assets/thumbnails/esmeda-thumb-pt-1280x720.png`
- **Oynatma Listesi:** `Esmeda Português — Documentos e Finanças na Suíça`
- **Kitle:** `Hayır, çocuklara özel değil` | **Video Dili:** `Português` | **Kategori:** `Bilim ve Teknoloji` | **Yerleştirmeye izin ver:** `Açık`
- **Başlık:**
  ```text
  Cartas oficiais suíças e faturas QR no seu PC | Esmeda
  ```
- **Açıklama:**
  ```text
  Leia cartas oficiais suíças em alemão, francês ou italiano no seu idioma, crie respostas DIN 5008 com um clique e gerencie faturas QR localmente em SQLite.
  Teste grátis por 14 dias (Windows 10/11): https://esmeda.ch/pt/

  O Esmeda (Document & Finance OS) é um aplicativo de desktop local criado para documentos e finanças na Suíça. O Esmeda não possui armazenamento central na nuvem: tudo fica no seu computador.

  Principais recursos:
  • Documentos e OCR: Resuma cartas de impostos, comuna ou seguro de saúde com prazos e etapas
  • Estúdio Carta (DIN 5008): Marcas de dobra A4 precisas, envelope com janela e 3 tons formais
  • Faturas QR suíças e CAMT.053: Leitura de IBAN e referência, alerta de duplicidade (60 dias) e conciliação
  • Saúde (KVG) e Impostos (Pilar 3a): Acompanhe franquia, coparticipação e comprovantes por cantão
  • IA à sua escolha: Sua própria chave API (Gemini, OpenAI, Claude, Groq, DeepSeek) ou Ollama offline

  Licença e Disponibilidade:
  • Windows 10 e 11 (64 bits) — Teste grátis de 14 dias (sem cartão de crédito)
  • Licença anual para desktop: 118.80 CHF/ano (isento de IVA, renovação manual sem assinatura automática)
  • Versão macOS: Em breve

  Capítulos:
  00:00 Burocracia suíça resolvida localmente
  00:20 Análise OCR e respostas DIN 5008
  00:40 Faturas QR, CAMT.053, KVG e Pilar 3a
  01:00 Banco SQLite 100% local e teste grátis de 14 dias

  Aviso legal: O Esmeda é uma ferramenta técnica de produtividade local e não oferece aconselhamento jurídico, tributário ou de seguros. Confira sempre prazos, valores e IBAN antes de enviar cartas ou efetuar pagamentos.
  ```
- **Etiketler:**
  ```text
  Esmeda, cartas oficiais suíças, fatura QR Suíça, carta DIN 5008, franquia KVG Suíça, Pilar 3a Suíça, CAMT 053, morar na Suíça documentos, organizador local SQLite
  ```
- **Sabitlenmiş Yorum (Yayın sonrası):**
  ```text
  Teste o Esmeda gratuitamente por 14 dias no Windows (sem cartão de crédito e com banco SQLite 100% local): https://esmeda.ch/pt/
  ```

---

### 7) 🇪🇸 İspanyolca (`es`) — Önerilen Yayın Sırası: 7.

#### Oynatma Listesi Alanları
- **Başlık:** `Esmeda Español — Documentos y Finanzas en Suiza`
- **Görünürlük:** `Herkese Açık` (`Público`)
- **Açıklama:**
  ```text
  Vídeos oficiales de Esmeda (Document & Finance OS) en español: entiende cartas oficiales suizas en tu idioma, redacta respuestas DIN 5008 y controla facturas QR, CAMT.053, KVG y Pilar 3a en local con SQLite.
  Prueba gratis de 14 días (Windows 10/11): https://esmeda.ch/es/
  ```

#### Video Yükleme Alanları
- **Video Dosyası:** İspanyolca reklam videosu (`.mp4`)
- **Küçük Resim (Thumbnail):** `youtube-assets/thumbnails/esmeda-thumb-es-1280x720.png`
- **Oynatma Listesi:** `Esmeda Español — Documentos y Finanzas en Suiza`
- **Kitle:** `Hayır, çocuklara özel değil` | **Video Dili:** `Español` | **Kategori:** `Bilim ve Teknoloji` | **Yerleştirmeye izin ver:** `Açık`
- **Başlık:**
  ```text
  Cartas oficiales suizas y facturas QR en local | Esmeda
  ```
- **Açıklama:**
  ```text
  Entiende cartas oficiales suizas en alemán, francés o italiano en tu idioma, redacta respuestas DIN 5008 con un clic y controla tus facturas QR en local con SQLite.
  Prueba gratis de 14 días (Windows 10/11): https://esmeda.ch/es/

  Esmeda (Document & Finance OS) es una aplicación de escritorio local creada para gestionar documentos y finanzas en Suiza. Esmeda no tiene nube central: tus archivos permanecen en tu propio ordenador.

  Módulos incluidos:
  • Documentos y OCR: Resume cartas de impuestos, municipio o seguro médico con plazos clave
  • Estudio Carta (DIN 5008): Marcas de plegado A4 exactas, sobre con ventana y 3 tonos formales
  • Facturas QR suizas y CAMT.053: Lectura de IBAN y referencia, alerta de duplicados (60 días) y conciliación
  • Salud (KVG) e Impuestos (Pilar 3a): Control de franquicia, copago y documentos fiscales por cantón
  • Elige tu motor de IA: Tu propia clave API (Gemini, OpenAI, Claude, Groq, DeepSeek) u Ollama sin conexión

  Licencia y Plataforma:
  • Windows 10 y 11 (64 bits) — Prueba gratuita de 14 días (sin tarjeta de crédito)
  • Licencia anual de escritorio: 118.80 CHF/año (exento de IVA, renovación manual sin suscripción automática)
  • Versión macOS: Próximamente

  Capítulos:
  00:00 Trámites suizos resueltos en local
  00:20 Lectura OCR y cartas DIN 5008
  00:40 Facturas QR, CAMT.053, KVG y Pilar 3a
  01:00 Privacidad SQLite local y prueba gratis de 14 días

  Aviso legal: Esmeda es una herramienta técnica de productividad local y no ofrece asesoramiento legal, fiscal ni de seguros. Verifica siempre los plazos, importes e IBAN antes de enviar cartas o realizar pagos.
  ```
- **Etiketler:**
  ```text
  Esmeda, cartas oficiales suizas, factura QR Suiza, carta DIN 5008, seguro médico KVG Suiza, Pilar 3a Suiza, CAMT 053, vivir en Suiza trámites, gestor documentos local SQLite
  ```
- **Sabitlenmiş Yorum (Yayın sonrası):**
  ```text
  Prueba Esmeda gratis durante 14 días en Windows (sin tarjeta de crédito y con base SQLite 100 % local): https://esmeda.ch/es/
  ```
