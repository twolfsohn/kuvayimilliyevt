/* Sitenin içerik dosyalarını tek kaynaktan (icerik/site.json) üretir. Aynı dosyayı Kulüp Yönetim Sistemi de kullanır:
   panelde "Yayınla" denince site.json değişir, aşağıdaki dosyalar yeniden yazılır. icerik.js ve haberler.js elle düzenlenmez. */
const U = 'https://kuvayimilliyevt.org/', AY = ['Ocak', 'Şubat', 'Mart', 'Nisan', 'Mayıs', 'Haziran', 'Temmuz', 'Ağustos', 'Eylül', 'Ekim', 'Kasım', 'Aralık'], GUN = ['Pazar', 'Pazartesi', 'Salı', 'Çarşamba', 'Perşembe', 'Cuma', 'Cumartesi'];
export const KATEGORI = { a: 'Kuvâ-yi Milliye A Takım', da: 'Kuvâ-yi Milliye Doğa Ata', k: 'Kurumsal' };
export const iso = t => { const [g, a, y] = t.split(',')[0].split(' '); return `${y}-${String(AY.indexOf(a) + 1).padStart(2, '0')}-${g.padStart(2, '0')}`; };
const e = s => String(s ?? '').replace(/[&<>"']/g, c => `&#${c.charCodeAt()};`), ea = s => String(s).replace(/[&<>"]/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' })[c]);
const js = v => JSON.stringify(v).replace(/</g, '\\u003c').replace(/\u2028|\u2029/g, '');
const haberYazi = t => e(t).replace(/(^|[^\d#&;])(\d{1,2}-\d{1,2})(?!\d)/g, '$1<span style="white-space:nowrap">$2</span>').replace(/MindUp|Tigers|Chimera/g, '<span lang="en">$&</span>');
const at = (x, ...f) => { const y = { ...x }; f.forEach(z => delete y[z]); return y; };

/* site.json -> sayfaların okuduğu ICERIK */
export const icerik = P => {
  const a = P.ayar, i = P.puan.findIndex(t => t.biz), b = P.puan[i] || {}, grup = (l, f) => l.reduce((m, x) => { (m[x[f]] ||= []).push(x); return m; }, {});
  const s = P.sabit, menu = s.menu.map(m => m.ad === 'Medya' ? { ...m, alt: m.alt.map((x, n) => n ? x : { ...x, link: a.drive }) } : m);
  return { kurulus: s.kurulus, magaza: a.magaza, instagram: a.instagram, yayin: a.yayin, eposta: a.eposta, menu, salon: { ad: a.salon, konum: a.konum, kapasite: +a.kapasite || 0 },
    sezon: { ad: a.sezon, sira: `${i + 1}.`, mac: b.o, galibiyet: b.g, maglubiyet: b.m, puan: b.p }, maclar: P.mac.map(m => at(m, 'k', 'kilit')), aTakim: s.aTakim,
    gecmisKadrolar: P.eskiKadro.map(g => ({ ...at(g, 'k', 'maclar'), ...(g.maclar?.length ? { maclar: g.maclar.map(m => !m.rakip ? [m.hafta] : [m.hafta, m.rakip, m.biz === '' ? null : +m.biz, m.onlar === '' ? null : +m.onlar, ...(m.saha === 'dep' ? ['dep'] : m.not ? [m.not] : [])]) } : {}) })),
    formaTarihi: Object.entries(grup(P.forma, 'sezon')).map(([sezon, l]) => ({ sezon, ligler: l[0].ligler, formalar: l.map(f => ({ ...at(f, 'k', 'sezon', 'ligler'), kunye: f.kunye.map(x => [x.ad, x.deger]) })), ...(s.formaTanitim[sezon] ? { tanitim: s.formaTanitim[sezon] } : {}) })),
    tribun: Object.fromEntries(P.tribun.map(t => [t.ad, [t.foto, t.metin, t.tarih, t.kredi]])), duvarKagitlari: Object.fromEntries(['telefon', 'bilgisayar'].map(t => [t, P.duvar.filter(d => d.tur === t).map(d => at(d, 'k', 'tur'))])),
    kilometreTaslari: P.kilometre.map(x => at(x, 'k')), yonetim: P.yonetim.map(x => at(x, 'k')), gecmisYonetim: P.gecmisYonetim.map(x => at(x, 'k')), dogaAtaEkip: P.ekip.map(x => at(x, 'k')),
    quiz: P.quiz.map(q => [q.soru, q.dogru, q.y1, q.y2, q.y3, q.bilgi]), veriTarihi: s.veriTarihi, ceyrekFinal: s.ceyrekFinal, puanDurumu: P.puan.map(x => at(x, 'k')), oyuncular: P.oyuncu.map(x => at(x, 'k')),
    basarilar: { foto: s.basariFoto, liste: P.basari.map(x => ({ ...at(x, 'k'), yillar: String(x.yillar).split(',').map(y => +y).filter(Boolean) })) }, destekciler: P.destekci.map(x => at(x, 'k')), tedarikciler: P.tedarikci.map(x => at(x, 'k')),
    degerler: { baslik: a.dbaslik, metin: a.dmetin, foto: a.dfoto, liste: P.deger.map(d => [d.baslik, d.metin]) }, rehber: Object.fromEntries(['metin', 'foto', 'giris', 'tuvalet', 'bufe', 'metro', 'hat', 'istasyon', 'cikis', 'yuru', 'uyari'].map(f => [f, a['r' + f]])) };
};
/* Kulüp Yönetim Sistemi'nin kullandığı kısa özet: kadro, maçlar, istatistikler */
export const kulupVeri = P => { const C = icerik(P); return { sezon: C.sezon, salon: C.salon, veriTarihi: C.veriTarihi, maclar: P.mac.map(m => ({ ...at(m, 'kilit'), gun: iso(m.tarih), saat: m.tarih.split(', ')[1] })), puanDurumu: C.puanDurumu, oyuncular: C.oyuncular, ekip: C.dogaAtaEkip, yonetim: C.yonetim }; };

const ok = d => `<svg class="ik" viewBox="0 0 24 24"><path d="${d}"/></svg>`, BIZ = 'Kuvâ-yi Milliye Doğa&nbsp;Ata';
const skor = (P, ad) => {
  const m = P.mac.find(x => x.rakip === ad); if (!m) return ''; const [t, saat] = m.tarih.split(', '), g = GUN[new Date(iso(t) + 'T12:00:00Z').getUTCDay()], set = (m.setler || '').split(' ').filter(Boolean).map(x => x.split('-'));
  const biz = `<div class="t"><img class="b" src="img/doga-ata.webp" alt="">${BIZ}</div>`, on = `<div class="t"><img src="${e(m.logo)}" alt="">${e(m.rakip)}</div>`, ev = m.evSahibi;
  return `<div class="skr">${ev ? biz : on}<div class="o">${m.durum === 'bitti' ? `<b>${ev ? m.biz : m.onlar} - ${ev ? m.onlar : m.biz}</b><span>${set.map(s => e(ev ? `${s[0]}-${s[1]}` : `${s[1]}-${s[0]}`)).join(' ')}</span>` : `<b>${e(saat)}</b><span>${e(t.split(' ').slice(0, 2).join(' '))} ${g}</span>`}</div>${ev ? on : biz}</div>`;
};
const dis = l => l.startsWith('http') ? ' target="_blank" rel="noopener"' : '';
const haberSayfa = (P, i) => {
  const L = P.haber, h = L[i], y = L[i - 1], s = L[i + 1], u = `${U}haber/${h.id}.html`, b = h.baslik.replace(/\u00a0/g, ' ');
  const bag = [h.mac && { ad: 'Maç Merkezi', link: 'mac-merkezi.html#fikstur' }, h.sayfa, h.link && { ad: 'Instagram’da gör', link: h.link }].filter(Boolean);
  const ld = { '@context': 'https://schema.org', '@type': 'NewsArticle', headline: b, description: h.ozet, datePublished: iso(h.tarih), mainEntityOfPage: u, ...(h.paylas && { image: [U + h.paylas] }), author: { '@type': 'Organization', name: 'Kuvâ-yi Milliye VT', url: U }, publisher: { '@type': 'Organization', name: 'Kuvâ-yi Milliye VT', url: U } };
  return `<!DOCTYPE html>
<html lang="tr">
<head>
<meta charset="utf-8">
<base href="../">
<title>${ea(b)} | Kuvâ-yi Milliye VT</title>
<meta name="description" content="${ea(h.ozet)}">
<link rel="canonical" href="${u}">
<meta property="og:type" content="article">
<meta property="og:site_name" content="Kuvâ-yi Milliye VT">
<meta property="og:locale" content="tr_TR">
<meta property="og:url" content="${u}">
<meta property="og:title" content="${ea(b)}">
<meta property="og:description" content="${ea(h.ozet)}">
<meta property="article:published_time" content="${iso(h.tarih)}">
${h.paylas ? `<meta property="og:image" content="${U}${h.paylas}">\n<meta property="og:image:width" content="1200">\n<meta property="og:image:height" content="630">\n` : ''}<meta name="twitter:card" content="summary_large_image">
<script type="application/ld+json">${JSON.stringify(ld).replace(/</g, '\\u003c')}</script>
<meta name="viewport" content="width=device-width,initial-scale=1">
<link rel="icon" type="image/png" sizes="96x96" href="img/favicon.png">
<link rel="apple-touch-icon" href="img/favicon-telefon.png">
<script src="tema.js"></script>
<link rel="stylesheet" href="ortak.css">
<link rel="stylesheet" href="haber.css">
</head>
<body>
<header id="ust"></header>
<main class="sayfa">
<div class="w"><article class="hbr"><a class="don" href="haberler.html#haberler${Math.floor(i / 10) ? `-${Math.floor(i / 10) + 1}` : ''}">${ok('M20 12H4M10 6l-6 6 6 6')}Tüm haberler</a><div class="etk">${h.kategori.map(k => `<span class="${k}">${e(KATEGORI[k])}</span>`).join('')}</div><h1>${haberYazi(h.baslik)}</h1><time>${e(h.tarih)}</time>
  <figure><img src="${e(h.foto)}" alt="">${h.kredi ? `<figcaption>Fotoğraf: ${e(h.kredi)}</figcaption>` : ''}</figure>${h.mac ? skor(P, h.mac) : ''}
  <div class="yaz">${h.metin.map(p => `<p>${haberYazi(p)}</p>`).join('')}${h.liste ? `<ul>${h.liste.map(x => `<li>${e(x)}</li>`).join('')}</ul>` : ''}</div>
  <div class="bgl">${bag.map(b => `<a class="btn" href="${e(b.link)}"${dis(b.link)}>${e(b.ad)}</a>`).join('')}</div>
  <nav class="dig" aria-label="Diğer haberler">${s ? `<a href="haber/${s.id}.html"><span>Önceki haber</span>${e(s.baslik)}</a>` : ''}${y ? `<a class="sn" href="haber/${y.id}.html"><span>Sonraki haber</span>${e(y.baslik)}</a>` : ''}</nav></article></div>
</main>
<footer id="alt"></footer>
<script src="icerik.js"></script>
<script src="ortak.js"></script>
<script src="ust.js"></script>
<script src="alt.js"></script>
</body>
</html>
`;
};
/* P'den bütün dosyalar. bugun: YYYY-AA-GG. eski verilirse yalnızca değişen haber sayfaları üretilir */
const iz = (P, i) => { const L = P.haber, h = L[i], k = x => x && [x.id, x.baslik]; return JSON.stringify([h, k(L[i - 1]), k(L[i + 1]), Math.floor(i / 10), h.mac && P.mac.find(m => m.rakip === h.mac)]); };
export const uret = (P, bugun, eski) => {
  const f = {}, not = '/* Bu dosya kendiliğinden üretilir, elle düzenlenmez. Kaynak: icerik/site.json, üreten: araclar/uret.js */\n';
  f['icerik/site.json'] = JSON.stringify(P).replace(/\},\{"k":/g, '},\n{"k":');
  f['docs/icerik.js'] = `${not}const ICERIK = ${js(icerik(P))};\n`;
  f['docs/haberler.js'] = `${not}const KATEGORI = ${js(KATEGORI)};
/* Skorlar satır sonunda bölünmez; yabancı adlar büyük harfe çevrilirken İ olmaz (MINDUP, TIGERS) */
const haberYazi = t => String(t ?? '').replace(/[&<>"']/g, c => \`&#\${c.charCodeAt()};\`)
  .replace(/(^|[^\\d#&;])(\\d{1,2}-\\d{1,2})(?!\\d)/g, '$1<span style="white-space:nowrap">$2</span>')
  .replace(/MindUp|Tigers|Chimera/g, '<span lang="en">$&</span>');
const HABERLER = ${js(P.haber.map(h => at(h, 'k', 'paylas')))};\n`;
  f['docs/veri.json'] = JSON.stringify(kulupVeri(P));
  const E = new Set(eski?.haber.map((_, i) => iz(eski, i)));
  P.haber.forEach((h, i) => { if (!E.has(iz(P, i))) f[`docs/haber/${h.id}.html`] = haberSayfa(P, i); });
  f['docs/sitemap.xml'] = `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n${['', 'haberler.html', 'takimlar.html', 'mac-merkezi.html', 'tarihce.html', 'kulup.html', 'taraftar.html'].map(x => `  <url><loc>${U}${x}</loc><lastmod>${bugun}</lastmod></url>`).concat(P.haber.map(h => `  <url><loc>${U}haber/${h.id}.html</loc><lastmod>${iso(h.tarih)}</lastmod></url>`)).join('\n')}\n</urlset>\n`;
  return f;
};
/* ana sayfanın arama ve paylaşım açıklaması */
export const aciklamaYaz = (html, a) => html.replace(/(<meta (?:name="description"|property="og:description") content=")[^"]*/g, (_, b) => b + ea(a));
