/* Oyuncu kutusu: Takımlar ve İstatistikler sayfalarında oyuncunun bilgilerini ve sezon istatistiklerini açar.
   const k = OYUNCU_KUTU(sayfa, { degisti(no), kapandi() }); k.ac('10'); */
const OYUNCU_KUTU = (sayfa, { degisti = () => {}, kapandi = () => {} } = {}) => {
const C = ICERIK, { oyuncu, biten, top, goster } = KVM;
const e = s => String(s ?? '').replace(/[&<>"']/g, c => `&#${c.charCodeAt()};`);
const resim = o => o.foto ? `<img src="${e(o.foto)}" alt="">` : oyuncu(o.no, o.ikon === 'kadin');
const kutu = document.createElement('dialog'); kutu.id = 'oykutu'; kutu.setAttribute('aria-labelledby', 'oyad'); sayfa.append(kutu);
const n = C.oyuncular.length; let simdi = 0;
const doldur = i => {
  simdi = (i + n) % n;
  const o = C.oyuncular[simdi], t = top[o.no], no = +o.no;
  const son = biten.filter(m => m.kd.includes(no)).reverse(), ad = x => `${e(C.oyuncular[(x + n) % n].ad)} ${e(C.oyuncular[(x + n) % n].soyad)}`;
  kutu.innerHTML = `<button class="kt2" data-kapat aria-label="Kapat"><svg class="ik" viewBox="0 0 24 24"><path d="M5 5l14 14M19 5 5 19"/></svg></button><div class="ic"><div class="sol"><span class="no">${e(o.no)}</span>${resim(o)}</div><div class="sag2"><h2 id="oyad">${e(o.ad)} ${e(o.soyad)}</h2><p class="mv">${o.gorev ? `<b>${e(o.gorev)}</b>, ` : ''}${e(o.mevki)}, ${e(o.boy)}</p>
  <ul class="sy">${[['sayi', 'sayı'], ['ace', 'ace'], ['blok', 'blok'], ['enIyi', 'bir maçta en çok sayı'], ['kadro', 'maç kadrosu'], ['set', 'set'], ['sure', 'süre']].map(([k, a]) => `<li${k === 'sure' ? ' style="grid-column:span 2"' : ''}><b>${goster(t, k)}</b>${a}</li>`).join('')}</ul>
  ${son.length ? `<table><tr><th>Maç</th><th>Süre</th><th>Sayı</th><th>Ace</th><th>Blok</th></tr>${son.map(m => { const s = m.st.find(x => x.no === no) || { sayi: 0, ace: 0, blok: 0 }, k = m.ku.find(x => x.no === no); return `<tr><td>${e(m.rakip)}</td><td>${k ? k.sure + ' dk' : t.sure ? '0 dk' : '–'}</td><td>${s.sayi}</td><td>${s.ace}</td><td>${s.blok}</td></tr>`; }).join('')}</table>` : `<p class="mv">${e(C.sezon.ad)} sezonunda henüz maç kadrosuna girmedi.</p>`}
  ${o.mevki === 'Libero' ? '<p class="dip">Liberoların manşet ve süre istatistikleri, veri sağlayıcı tarafından sağlanmadığından bu alanda yer almamaktadır.</p>' : ''}<div class="gec"><button data-gec="-1" aria-label="Önceki oyuncu: ${ad(simdi - 1)}">Önceki</button><button data-gec="1" aria-label="Sonraki oyuncu: ${ad(simdi + 1)}">Sonraki</button></div></div></div>`;
  degisti(o.no);
};
kutu.addEventListener('click', ev => {
  const g = ev.target.closest('[data-gec]');
  if (g) { const y = g.dataset.gec; doldur(simdi + +y); kutu.querySelector(`[data-gec="${y}"]`).focus({ preventScroll: true }); }
  else if (ev.target === kutu || ev.target.closest('[data-kapat]')) kutu.close();
});
kutu.addEventListener('keydown', ev => { const y = { ArrowRight: 1, ArrowLeft: -1 }[ev.key]; if (y) doldur(simdi + y); });

kutu.addEventListener('close', () => kapandi());
return { resim, get acik() { return kutu.open; }, kapat: () => kutu.open && kutu.close(),
  ac(no) { const i = C.oyuncular.findIndex(o => String(o.no) === String(no)); if (i < 0) return false; doldur(i); if (!kutu.open) kutu.showModal(); return true; } };
};
