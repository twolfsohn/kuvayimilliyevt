# Kuvâ-yi Milliye VT resmi internet sitesi

https://kuvayimilliyevt.org

- `docs/`: yayındaki site. İçerik `docs/icerik.js` ve `docs/haberler.js` dosyalarında.
- `araclar/haber-yap.js`: haber sayfalarını ve site haritasını üretir (`node araclar/haber-yap.js`).
- `araclar/paylasim.py`: haberlerin paylaşım görsellerini üretir.
- Açıklama haberlerinin sabit görselleri: `docs/img/haber/aciklama-kulup.webp` (kulüp ve A Takım, kırmızı) ve `docs/img/haber/aciklama-doga-ata.webp` (Kuvâ-yi Milliye Doğa Ata, mavi). Haberin `foto` alanına yazılır.
- `araclar/build.py`: tek dosyalık önizleme üretir (depo klasöründe `python3 araclar/build.py`).

Logolar, fotoğraflar ve metinler Kuvâ-yi Milliye VT'ye ve hak sahiplerine aittir, izinsiz kullanılamaz.
