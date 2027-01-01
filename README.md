# Kuvâ-yi Milliye VT resmi internet sitesi

https://kuvayimilliyevt.org

- `icerik/site.json`: sitenin bütün içeriği. Kulüp Yönetim Sistemi'nde "Yayınla" denince burası değişir, **elle düzenlenmez**.
- `docs/`: yayındaki site. `icerik.js`, `haberler.js`, `veri.json`, `sitemap.xml` ve `haber/` klasörü `site.json` dosyasından üretilir.
- `araclar/uret.mjs`: içerik dosyalarını üreten kod. Kulüp Yönetim Sistemi de aynı dosyayı kullanır; burada değişirse oraya da kopyalanır.
- `araclar/haber-yap.mjs`: aynı işi elle yapar (`node araclar/haber-yap.mjs`). `araclar/build.py`: tek dosyalık önizleme üretir.

Logolar, fotoğraflar ve metinler Kuvâ-yi Milliye VT'ye ve hak sahiplerine aittir, izinsiz kullanılamaz.
