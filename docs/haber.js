/* Haber sayfalarının içeriği. Her haberin sayfası (haber/<id>.html) araclar/haber-yap.js ile bu dosyadan üretilir. */
const HABER = (() => {
const e = s => String(s ?? '').replace(/[&<>"']/g, c => `&#${c.charCodeAt()};`);
const adres = h => `haber/${h.id}.html`;
const etiket = h => `<div class="etk">${h.kategori.map(k => `<span class="${k}">${e(KATEGORI[k])}</span>`).join('')}</div>`;
const ADET = 10; /* öne çıkan haber dahil, sayfa başına */
const sayfaAdres = n => 'haberler.html#haberler' + (n > 1 ? '-' + n : '');
const skor = ad => {
  const m = KVM.maclar.find(x => x.rakip === ad); if (!m) return '';
  const biz = `<div class="t"><img class="b" src="img/doga-ata.webp" alt="">${KVM.BIZ}</div>`, on = `<div class="t"><img src="${e(m.logo)}" alt="">${e(m.rakip)}</div>`, ev = m.evSahibi, b = m.durum === 'bitti';
  const orta = b ? `<b>${ev ? m.biz : m.onlar} - ${ev ? m.onlar : m.biz}</b><span>${m.set.map(s => ev ? `${s[0]}-${s[1]}` : `${s[1]}-${s[0]}`).join(' ')}</span>` : `<b>${e(m.saat)}</b><span>${e(m.gun)} ${m.haftaGunu}</span>`;
  return `<div class="skr">${ev ? biz : on}<div class="o">${orta}</div>${ev ? on : biz}</div>`;
};
const dis = l => l.startsWith('http') ? ' target="_blank" rel="noopener"' : '';
const detay = h => {
  const i = HABERLER.indexOf(h), y = HABERLER[i - 1], s = HABERLER[i + 1];
  const bag = [h.mac && { ad: 'Maç Merkezi', link: 'mac-merkezi.html#fikstur' }, h.sayfa, h.link && { ad: 'Instagram’da gör', link: h.link }].filter(Boolean);
  return `<a class="don" href="${sayfaAdres(Math.floor(i / ADET) + 1)}"><svg class="ik" viewBox="0 0 24 24"><path d="M20 12H4M10 6l-6 6 6 6"/></svg>Tüm haberler</a>${etiket(h)}<h1>${haberYazi(h.baslik)}</h1><time>${e(h.tarih)}</time>
  <figure><img src="${e(h.foto)}" alt="">${h.kredi ? `<figcaption>Fotoğraf: ${e(h.kredi)}</figcaption>` : ''}</figure>${h.mac ? skor(h.mac) : ''}
  <div class="yaz">${h.metin.map(p => `<p>${haberYazi(p)}</p>`).join('')}${h.liste ? `<ul>${h.liste.map(x => `<li>${e(x)}</li>`).join('')}</ul>` : ''}</div>
  <div class="bgl">${bag.map(b => `<a class="btn" href="${e(b.link)}"${dis(b.link)}>${e(b.ad)}</a>`).join('')}</div>
  <nav class="dig" aria-label="Diğer haberler">${s ? `<a href="${adres(s)}"><span>Önceki haber</span>${e(s.baslik)}</a>` : ''}${y ? `<a class="sn" href="${adres(y)}"><span>Sonraki haber</span>${e(y.baslik)}</a>` : ''}</nav>`;
};
return { adres, etiket, ADET, sayfaAdres, detay };
})();
