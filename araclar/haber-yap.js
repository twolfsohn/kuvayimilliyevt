/* Haber sayfalarını, site haritasını ve robots.txt'yi üretir. Haber ya da maç sonucu değişince yeniden çalıştırılır:
   node araclar/haber-yap.js   (docs ile araclar klasörleri yan yana durmalı) */
const fs = require('fs'), vm = require('vm'), path = require('path');
const K = path.join(__dirname, '..', 'docs') + '/', U = 'https://kuvayimilliyevt.org/', oku = f => fs.readFileSync(K + f, 'utf8');
const { HABERLER, HABER, ICERIK } = vm.runInNewContext(['icerik.js', 'haberler.js', 'ortak.js', 'haber.js'].map(oku).join('\n') + ';({ HABERLER, HABER, ICERIK })');
const e = s => String(s).replace(/[&<>"]/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' })[c]);
const AY = ['Ocak', 'Şubat', 'Mart', 'Nisan', 'Mayıs', 'Haziran', 'Temmuz', 'Ağustos', 'Eylül', 'Ekim', 'Kasım', 'Aralık'];
const iso = t => { const [g, a, y] = t.split(' '); return `${y}-${String(AY.indexOf(a) + 1).padStart(2, '0')}-${g.padStart(2, '0')}`; };
/* veri.json: Kulüp Yönetim Sistemi kadroyu, maçları ve istatistikleri buradan okur. k, maçın değişmeyen adıdır: sezon, rakip ve o rakiple kaçıncı maç olduğu */
{
  const ad = s => s.toLocaleLowerCase('tr').replace(/[çğıöşüâî]/g, c => ({ ç: 'c', ğ: 'g', ı: 'i', ö: 'o', ş: 's', ü: 'u', â: 'a', î: 'i' })[c]).replace(/[^a-z0-9]+/g, '-').replace(/^-|-$/g, ''), say = {}, C = ICERIK;
  const maclar = C.maclar.map(m => { const t = `${ad(C.sezon.ad)}-${ad(m.rakip)}`; return { k: `${t}-${say[t] = (say[t] || 0) + 1}`, gun: iso(m.tarih.split(', ')[0]), saat: m.tarih.split(', ')[1], ...m }; });
  fs.writeFileSync(K + 'veri.json', JSON.stringify({ sezon: C.sezon, salon: C.salon, veriTarihi: C.veriTarihi, maclar, puanDurumu: C.puanDurumu, oyuncular: C.oyuncular, ekip: C.dogaAtaEkip, yonetim: C.yonetim }));
}
const stil = oku('haberler.html').match(/<style>[\s\S]*?<\/style>/)[0].split('\n').filter(x => !/^(\.hl|\.syf|@media.*\.hl)/.test(x)).join('\n');
fs.rmSync(K + 'haber', { recursive: true, force: true }); fs.mkdirSync(K + 'haber');
for (const h of HABERLER) {
  if (!/^[a-z0-9-]+$/.test(h.id)) throw Error('adres hatalı: ' + h.id);
  const u = `${U}haber/${h.id}.html`, b = h.baslik.replace(/\u00a0/g, ' '), foto = `img/paylasim/${h.id}.jpg`, varMi = fs.existsSync(K + foto);
  if (!varMi) console.warn('paylaşım görseli yok:', foto);
  const ld = { '@context': 'https://schema.org', '@type': 'NewsArticle', headline: b, description: h.ozet, datePublished: iso(h.tarih), mainEntityOfPage: u, ...(varMi && { image: [U + foto] }), author: { '@type': 'Organization', name: 'Kuvâ-yi Milliye VT', url: U }, publisher: { '@type': 'Organization', name: 'Kuvâ-yi Milliye VT', url: U } };
  fs.writeFileSync(`${K}haber/${h.id}.html`, `<!DOCTYPE html>
<html lang="tr">
<head>
<meta charset="utf-8">
<base href="../">
<title>${e(b)} | Kuvâ-yi Milliye VT</title>
<meta name="description" content="${e(h.ozet)}">
<link rel="canonical" href="${u}">
<meta property="og:type" content="article">
<meta property="og:site_name" content="Kuvâ-yi Milliye VT">
<meta property="og:locale" content="tr_TR">
<meta property="og:url" content="${u}">
<meta property="og:title" content="${e(b)}">
<meta property="og:description" content="${e(h.ozet)}">
<meta property="article:published_time" content="${iso(h.tarih)}">
${varMi ? `<meta property="og:image" content="${U}${foto}">\n<meta property="og:image:width" content="1200">\n<meta property="og:image:height" content="630">\n` : ''}<meta name="twitter:card" content="summary_large_image">
<script type="application/ld+json">${JSON.stringify(ld).replace(/</g, '\\u003c')}</script>
<meta name="viewport" content="width=device-width,initial-scale=1">
<link rel="icon" type="image/png" sizes="96x96" href="img/favicon.png">
<link rel="apple-touch-icon" href="img/favicon-telefon.png">
<script src="tema.js"></script>
<link rel="stylesheet" href="ortak.css">
</head>
<body>
<header id="ust"></header>
<main class="sayfa">
${stil}
<div class="w"><article class="hbr">${HABER.detay(h)}</article></div>
</main>
<footer id="alt"></footer>
<script src="icerik.js"></script>
<script src="ortak.js"></script>
<script src="ust.js"></script>
<script src="alt.js"></script>
</body>
</html>
`);
}
const son = iso(HABERLER[0].tarih), bugun = new Date().toISOString().slice(0, 10), S = ['', 'haberler.html', 'takimlar.html', 'mac-merkezi.html', 'tarihce.html', 'kulup.html', 'taraftar.html'];
fs.writeFileSync(K + 'sitemap.xml', `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n${S.map(x => `  <url><loc>${U}${x}</loc><lastmod>${bugun}</lastmod></url>`).concat(HABERLER.map(h => `  <url><loc>${U}haber/${h.id}.html</loc><lastmod>${iso(h.tarih)}</lastmod></url>`)).join('\n')}\n</urlset>\n`);
fs.writeFileSync(K + 'robots.txt', `User-agent: *\nAllow: /\n\nSitemap: ${U}sitemap.xml\n`);
console.log(HABERLER.length, 'haber sayfası hazır');
