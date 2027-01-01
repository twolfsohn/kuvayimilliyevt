/* Sayfaların ortak kullandığı çizimler ve maç verilerinden hesaplanan istatistikler */
const KVM = (() => {
const C = ICERIK, K = '#e4082c', L = '#0033a0', D = '#001f66';
const e = s => String(s ?? '').replace(/[&<>"']/g, c => `&#${c.charCodeAt()};`);
let uid = 0;

/* --- Çizimler --- */
const GOVDE = 'M104 62 Q150 88 196 62 L262 92 L300 196 L246 218 L232 180 L236 420 L64 420 L68 180 L54 218 L0 196 L38 92Z';
const cizgiler = (a, b) => `<rect width="300" height="420" fill="${a}"/>` + [30, 90, 150, 210, 270].map(x => `<rect x="${x - 15}" width="30" height="420" fill="${b}"/>`).join('');
const forma = (no, arka) => { const i = 'f' + uid++; return `<clipPath id="${i}"><path d="${GOVDE}"/></clipPath><g clip-path="url(#${i})">${cizgiler(L, K)}<path d="M0 190 54 218 60 200 0 172ZM300 190 246 218 240 200 300 172Z" fill="#fff"/>${no === '' ? '' : `<rect x="88" y="${arka ? 128 : 124}" width="124" height="${arka ? 150 : 104}" rx="12" fill="${L}"/>`}</g><path d="${GOVDE}" fill="none" stroke="#fff" stroke-width="5" stroke-linejoin="round"/><path d="M100 60Q150 100 200 60" fill="none" stroke="#fff" stroke-width="9"/><text x="150" y="${arka ? 252 : 209}" text-anchor="middle" font-family="KvmBaslik" font-size="${arka ? 140 : 96}" fill="#fff">${e(no)}</text>`; };
const SAC = 'M150 -74C88 -74 88 -14 92 24 94 62 84 92 74 112 102 122 122 112 128 92L172 92C178 112 198 122 226 112 216 92 206 62 208 24 212 -14 212 -74 150 -74Z';
const oyuncu = (no, kadin) => `<svg viewBox="-30 -80 360 420" preserveAspectRatio="xMidYMin slice" aria-hidden="true">${kadin ? `<path d="${SAC}" fill="${D}"/>` : ''}<path d="M8 190 L-14 350 L34 350 L50 214ZM292 190 L314 350 L266 350 L250 214Z" fill="#9fb0d6"/><path d="${kadin ? 'M128 10h44v62q-22 24-44 0Z' : 'M120 10h60v62q-30 24-60 0Z'}" fill="#8da0cb"/><ellipse cx="150" cy="-14" rx="${kadin ? 40 : 44}" ry="${kadin ? 50 : 54}" fill="#9fb0d6"/><path d="${kadin ? 'M106 6C96 -86 204 -86 194 6 192 -26 176 -44 158 -56 146 -40 112 -34 106 6Z' : 'M104 -20C98 -92 202 -92 196 -20 190 -52 176 -50 150 -52 124 -50 110 -52 104 -20Z'}" fill="${D}"/>${forma(no)}</svg>`;

/* Arkadan forma: kadro listelerinde numarayla kullanılır */
const formaArka = (no, cizgili) => { const i = 'a' + uid++, g = 'M104 14Q150 34 196 14L258 40 300 124 246 152 232 122V332H68V122L54 152 0 124 42 40Z'; return `<svg viewBox="-6 4 312 336" aria-hidden="true"><clipPath id="${i}"><path d="${g}"/></clipPath><g clip-path="url(#${i})">${cizgiler(L, K).replace(/x="(\d+)" width="30"/g, 'x="$1" width="30"')}<path d="M0 124 54 152 60 138 6 110ZM300 124 246 152 240 138 294 110Z" fill="#fff"/></g><path d="${g}" fill="none" stroke="${D}" stroke-width="3" stroke-linejoin="round"/><path d="M104 14Q150 34 196 14" fill="none" stroke="#fff" stroke-width="8"/><g font-family="KvmBaslik" font-size="118" text-anchor="middle" fill="#fff"><text x="150" y="206">${e(no)}</text>${cizgili ? '<path d="M108 220H192V230H108Z"/>' : ''}</g></svg>`; };

/* --- Maçlar ve istatistikler --- */
const BIZ = 'Kuvâ-yi Milliye Doğa&nbsp;Ata', AYLAR = ['Ocak', 'Şubat', 'Mart', 'Nisan', 'Mayıs', 'Haziran', 'Temmuz', 'Ağustos', 'Eylül', 'Ekim', 'Kasım', 'Aralık'], GUNLER = ['Pazar', 'Pazartesi', 'Salı', 'Çarşamba', 'Perşembe', 'Cuma', 'Cumartesi'];
const kisi = Object.fromEntries(C.oyuncular.map(o => [o.no, o]));
const adi = no => `${e(kisi[no].ad)} ${e(kisi[no].soyad)}`;
const maclar = C.maclar.map(m => {
  const [t, saat] = m.tarih.split(', '), [g, ay, y] = t.split(' ');
  return { ...m, saat, gun: `${g} ${ay}`, haftaGunu: GUNLER[new Date(+y, AYLAR.indexOf(ay), +g).getDay()],
    set: (m.setler || '').split(' ').filter(Boolean).map(x => x.split('-').map(Number)),
    st: (m.istat || '').split('|').filter(Boolean).map(x => { const [no, sayi, ace, blok] = x.split(' ').map(Number); return { no, sayi, ace, blok }; }),
    kd: (m.kadro || '').split(' ').filter(Boolean).map(Number),
    ku: (m.kullanim || '').split('|').filter(Boolean).map(x => { const a = x.split(' '); return { no: +a[0], set: a.slice(1, -1), sure: +a.at(-1) }; }),
    dg: (m.degisiklik || '').split('|').filter(Boolean).map(x => x.split(' ').map(Number)) };
});
const biten = maclar.filter(m => m.durum === 'bitti');

const top = Object.fromEntries(C.oyuncular.map(o => [o.no, { no: +o.no, kadro: 0, set: 0, sure: 0, sayi: 0, ace: 0, blok: 0, enIyi: 0 }]));
biten.forEach(m => {
  m.kd.forEach(no => top[no].kadro++);
  m.ku.forEach(o => { top[o.no].set += o.set.filter(x => x !== '-').length; top[o.no].sure += o.sure; });
  m.st.forEach(o => { const t = top[o.no]; t.sayi += o.sayi; t.ace += o.ace; t.blok += o.blok; t.enIyi = Math.max(t.enIyi, o.sayi); });
});
const sureYaz = d => d >= 60 ? `${Math.floor(d / 60)} sa ${d % 60} dk` : `${d} dk`;
/* Kadroda olup lig sitesinde süresi hiç tutulmayan oyuncu (liberolar): 0 yerine çizgi */
const goster = (o, k) => (k === 'set' || k === 'sure') && o.kadro && !o.sure ? '–' : k === 'sure' ? sureYaz(o.sure) : o[k];

const KUPA = '<path d="M10 3h20v13q0 10-7 13v5h5l2 7H10l2-7h5v-5q-7-3-7-13Z"/><path d="M10 7H4q-1 12 8 15M30 7h6q1 12-8 15" fill="none" stroke="#0033a0" stroke-width="3"/>';
const MADALYA = d => `<path d="M9 2h9l4 12h-8ZM31 2h-9l-4 12h8Z"/><circle cx="20" cy="28" r="14"/><text x="20" y="35.500" text-anchor="middle" font-family="KvmBaslik" font-size="21" fill="#fff">${e(d)}</text>`;
const dereceIkon = d => d === 1 ? KUPA : MADALYA(d);

const YAYIN = `<a class="yyn" href="${e(C.yayin)}" target="_blank" rel="noopener"><svg class="ik" viewBox="0 0 24 24" aria-hidden="true"><rect x="2.500" y="5" width="19" height="14" rx="4"/><path d="m10 9 5 3-5 3z" fill="currentColor"/></svg>Canlı yayın - Avrasya Voleybol Ligi YouTube</a>`;

/* --- Sıradaki maç: geri sayım ve takım karşılaştırması --- */
const zaman = m => { const [g, ay] = m.gun.split(' '), y = m.tarih.split(', ')[0].split(' ')[2]; return Date.parse(`${y}-${String(AYLAR.indexOf(ay) + 1).padStart(2, '0')}-${g.padStart(2, '0')}T${m.saat}:00+03:00`); };
const gsIc = k => { const d = +k.dataset.t - Date.now(); if (d <= 0) return `<span class="bt">${d > -3 * 36e5 ? 'Maç başladı' : 'Maç sonucu bekleniyor'}</span>`; const s = Math.floor(d / 1000); return [[Math.floor(s / 86400), 'gün'], [Math.floor(s / 3600) % 24, 'saat'], [Math.floor(s / 60) % 60, 'dakika'], ...('sn' in k.dataset ? [[s % 60, 'saniye']] : [])].map(([n, a]) => `<span><b>${n}</b>${a}</span>`).join(''); };
const geriSayim = (m, sn) => `<div class="gs" role="timer" aria-label="Maça kalan süre" data-t="${zaman(m)}"${sn ? ' data-sn' : ''}></div>`;
const gsCiz = () => document.hidden || document.querySelectorAll('.gs').forEach(k => { const y = gsIc(k); if (k.dataset.y !== y) { k.dataset.y = y; k.innerHTML = y; } });
if (typeof document === 'object') { setInterval(gsCiz, 1000); addEventListener('load', gsCiz); document.addEventListener('visibilitychange', gsCiz); } /* haber-yap.js bu dosyayı tarayıcısız da çalıştırır */
/* rakip: icerik.js içinde maçın karsi bilgisi. Setler puan durumundan, bizim sayılarımız maçlardan hesaplanır */
const vir = n => n.toFixed(1).replace('.', ',');
const karsilastir = m => {
  const b = C.puanDurumu.find(x => x.biz), r = C.puanDurumu.find(x => x.ad === m.rakip), k = m.karsi, T = f => Object.values(top).reduce((t, o) => t + o[f], 0) / biten.length;
  if (!r || !r.o || !biten.length) return '';
  const s = [...(k ? [['Oyuncuların attığı sayı', T('sayi'), k.sayi / k.mac], ['Ace', T('ace'), k.ace / k.mac], ['Blok', T('blok'), k.blok / k.mac]] : []), ['Aldığı set', b.a / b.o, r.a / r.o], ['Verdiği set', b.v / b.o, r.v / r.o, 1]];
  const ort = k ? k.maclar.split('|').map(x => { const i = x.lastIndexOf(' '), o = biten.find(y => y.rakip === x.slice(0, i)); return o && [o.rakip, `${o.biz}-${o.onlar}`, x.slice(i + 1)]; }).filter(Boolean) : [];
  const ev = m.evSahibi, cift = (x, y) => ev ? [x, y] : [y, x], ad = cift(BIZ, e(m.rakip)), rk = cift('bz', 'on');
/* her alanda en çok sayı, ace ve blok yapan oyuncular. Eşitlikte hepsi yazar */
  const lid = f => { const u = Math.max(...Object.values(top).map(o => o[f])); return u ? [Object.values(top).filter(o => o[f] === u).map(o => adi(o.no)).join(', '), u] : ['–', 0]; };
  const oy = k?.lider ? [['sayi', 'En çok sayı'], ['ace', 'En çok ace'], ['blok', 'En çok blok']].map(([f, a]) => [a, lid(f), [e(k.lider[f][0]), k.lider[f][1]]]) : [];
  return `<button class="kt2" data-kapat aria-label="Kapat"><svg class="ik" viewBox="0 0 24 24"><path d="M5 5l14 14M19 5 5 19"/></svg></button><div class="krs"><h2 id="krb">Takım karşılaştırması</h2><div class="kb">${ad.map((a, i) => `<span><i class="${rk[i]}"></i>${a}</span>`).join('')}</div><h3>Maç başına ortalamalar</h3><ul>${s.map(([a, x, y, az]) => { const u = Math.max(x, y, .01), d = cift(x, y), iyi = i => vir(x) === vir(y) || (az ? d[i] < d[1 - i] : d[i] > d[1 - i]), c = i => `<span class="c"><i class="${rk[i]}" style="width:${d[i] / u * 100}%"></i></span>`, n = i => `<b class="${iyi(i) ? 'i' : ''}">${vir(d[i])}</b>`; return `<li>${n(0)}${c(0)}<span>${a}</span>${c(1)}${n(1)}</li>`; }).join('')}</ul>${oy.length ? `<h3>Öne çıkan oyuncular</h3><ul class="oc">${oy.map(([a, x, y]) => { const d = cift(x, y), n = i => `<b class="${d[i][1] >= d[1 - i][1] ? 'i' : ''}">${d[i][1]}</b>`; return `<li>${n(0)}<span>${d[0][0]}</span><em>${a}</em><span>${d[1][0]}</span>${n(1)}</li>`; }).join('')}</ul><p>Sezon toplamı. ${e(m.rakip)} ${k.mac}, Kuvâ-yi Milliye Doğa Ata ${biten.length} maç oynadı.</p>` : ''}${ort.length ? `<h3>Ortak rakiplere karşı</h3><table><tr><th class="ad">Rakip</th>${ad.map(a => `<th>${a}</th>`).join('')}</tr>${ort.map(([a, x, y]) => `<tr><td class="ad">${e(a)}</td>${cift(x, y).map(z => `<td><b>${z}</b></td>`).join('')}</tr>`).join('')}</table>` : ''}</div>`;
};

return { geriSayim, karsilastir, YAYIN, dereceIkon, forma, oyuncu, formaArka, BIZ, kisi, adi, maclar, biten, top, goster };
})();
