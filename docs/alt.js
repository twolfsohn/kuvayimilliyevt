/* Her sayfanın altındaki logo alanı ve footer.
   Ana sayfa:   <footer id="alt" data-baslik></footer>   başlıklı
   Alt sayfalar: <footer id="alt"></footer>              başlıksız
   Ardından icerik.js ve alt.js eklenir. */
{
const C = ICERIK, yer = document.getElementById('alt'), anaSayfa = 'baslik' in yer.dataset;
const e = s => String(s ?? '').replace(/[&<>"']/g, c => `&#${c.charCodeAt()};`);
const ana = anaSayfa ? '#ana' : 'index.html';
const baslik = t => anaSayfa ? `<h2>${t}</h2>` : '';
const logo = s => {
  const g = `<img src="${e(s.logo)}" alt="${e(s.ad)}" width="720" height="320">`;
  return `<li>${s.link ? `<a class="lg" href="${e(s.link)}" target="_blank" rel="noopener">${g}</a>` : `<span class="lg">${g}</span>`}</li>`;
};
yer.innerHTML = `<section class="spo w" aria-label="Destekçilerimiz ve tedarikçilerimiz">${baslik('Destekçilerimiz')}<ul id="destekci" aria-label="Destekçilerimiz" tabindex="0">${C.destekciler.map(logo).join('')}</ul>${baslik('Tedarikçilerimiz')}<ul id="tedarikci" aria-label="Tedarikçilerimiz">${C.tedarikciler.map(logo).join('')}</ul></section>
  <div class="son"><div class="w"><div class="k"><a href="${ana}" aria-label="Ana sayfa"><img src="img/arma.webp" alt=""></a><div><a href="${ana}">Kuvâ-yi Milliye VT</a><p>Kuvâ-yi Milliye VT, hobi amaçlı kurulmuş amatör bir voleybol takımıdır ve resmi bir tüzel kişilik niteliği taşımaz.</p></div></div>
  <div class="b"><a class="btn" href="${e(C.instagram)}" target="_blank" rel="noopener"><svg class="ik" viewBox="0 0 24 24"><rect x="3" y="3" width="18" height="18" rx="5"/><circle cx="12" cy="12" r="4"/><path d="M17.3 6.7v.01"/></svg>@kuvayimilliyevt</a>
  ${C.eposta ? `<a class="btn" href="mailto:${e(C.eposta)}"><svg class="ik" viewBox="0 0 24 24"><rect x="3" y="5" width="18" height="14" rx="2"/><path d="m4 7 8 6 8-6"/></svg>${e(C.eposta)}</a>` : ''}</div></div></div>`;
}
