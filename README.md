# Muhammet Ali Civelek — Kişisel Portfolyo Sitesi

Editoryal ve kutusuz mühendis portfolyolarından (*Paco Coursey*, *Lee Robinson*, *Rauno Freiberg*) ilham alınarak tasarlanmış; çok sayfalı, çift dilli (`TR | EN`) ve açık/koyu tema destekli kişisel web sitesi.

## Sayfa Yapısı

- `index.html` — Ana Sayfa (Tanıtım, Seçilmiş Projeler, Deneyim & Teknoloji Özeti)
- `projects.html` — Tüm Projeler (Teknoloji alanlarına göre filtrelenebilir proje arşivi)
- `about.html` — Hakkımda (Mühendislik hikayesi, kullanılan araçlar ve staj/iletişim bilgileri)
- `projects/suru-iha.html` — Merkeziyetsiz Sürü İHA Arama-Kurtarma Sistemi proje detay sayfası
- `projects/teknofest-ida.html` — Otonom İnsansız Deniz Aracı (İDA) proje detay sayfası
- `css/style.css` — Editoryal tipografi ve kutusuz sayfa düzeni
- `js/site.js` — Sayfalar arası kalıcı `TR | EN` dil, `Açık | Koyu` tema ve kategori filtreleme mantığı

## Görsel ve CV Ekleme

- `assets/images/swarm-uav.jpg` eklendiğinde `projects/suru-iha.html` sayfasında otomatik olarak görünür.
- `assets/images/ida-2026.jpg` eklendiğinde `projects/teknofest-ida.html` sayfasında otomatik olarak görünür.
- `assets/cv/Muhammet_Ali_Civelek_CV.pdf` eklendiğinde tüm sayfalardaki **Özgeçmiş (PDF)** bağlantısı doğrudan çalışır.

## GitHub Pages (`muhammetalicivelek.github.io`) Yayınlama Adımları

1. GitHub hesabında **`muhammetalicivelek.github.io`** adında **Public** bir repo oluştur.
2. Bu klasörün içindeyken terminale şu komutları gir:
   ```bash
   git init
   git add .
   git commit -m "Initial portfolio website"
   git branch -M main
   git remote add origin https://github.com/muhammetalicivelek/muhammetalicivelek.github.io.git
   git push -u origin main
   ```
3. Siten `https://muhammetalicivelek.github.io` adresinde yayına girer.
