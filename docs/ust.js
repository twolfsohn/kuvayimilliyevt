/* Her sayfanın header'ı ve menüsü. Ana sayfada <header id="ust" data-ana>, alt sayfalarda <header id="ust">. */
{
const C = ICERIK, $ = s => document.getElementById(s);
const e = s => String(s ?? '').replace(/[&<>"']/g, c => `&#${c.charCodeAt()};`);
$('ust').innerHTML = `<div class="w">
  <a class="logo" href="${'ana' in $('ust').dataset ? '#ana' : 'index.html'}" aria-label="Kuvâ-yi Milliye VT ana sayfa"><img src="img/arma.webp" alt="Kuvâ-yi Milliye VT arması" width="77" height="104"></a>
  <nav id="nav" aria-label="Ana menü"><ul id="menu"></ul></nav>
  <div class="sag">
    <button class="tm2" id="tema"></button>
    <a class="btn mag" href="https://qurella.com/kvm" target="_blank" rel="noopener">Resmi mağaza</a>
    <button class="ham" id="ham" aria-label="Menü" aria-expanded="false" aria-controls="nav"><svg class="ik" viewBox="0 0 24 24"><path d="M3 6h18M3 12h18M3 18h18"/></svg></button>
  </div>
</div>`;
document.body.insertAdjacentHTML('beforeend', '<div id="uyari" role="status"></div>');

/* --- Koyu görünüm düğmesi --- */
const temaCiz = () => { $('tema').setAttribute('aria-label', TEMA.koyu ? 'Açık görünüme geç' : 'Koyu görünüme geç'); $('tema').title = $('tema').getAttribute('aria-label'); $('tema').innerHTML = `<svg class="ik" viewBox="0 0 24 24" aria-hidden="true">${TEMA.koyu ? '<circle cx="12" cy="12" r="4"/><path d="M12 2v2M12 20v2M2 12h2M20 12h2M5 5l1.500 1.500M17.500 17.500 19 19M5 19l1.500-1.500M17.500 6.500 19 5"/>' : '<path d="M20 14.500A8.500 8.500 0 0 1 9.500 4a8.500 8.500 0 1 0 10.500 10.500Z"/>'}</svg>`; };
temaCiz(); addEventListener('tema', temaCiz); $('tema').onclick = () => TEMA.degis();

/* --- Menü --- */
const bag = a => typeof a === 'object' ? `<a href="${e(a.link)}"${a.link.startsWith('http') ? ' target="_blank" rel="noopener"' : ''}>${e(a.ad)}</a>` : `<button data-yakinda="${e(a)}">${e(a)}</button>`;
$('menu').innerHTML = C.menu.map(m => m.link ? `<li><a class="ana" href="${e(m.link)}">${e(m.ad)}</a></li>` : `<li><button class="ana" ${m.alt ? 'aria-expanded="false"' : `data-yakinda="${e(m.ad)}"`}>${e(m.ad)}${m.alt ? '<svg class="ik" viewBox="0 0 24 24"><path d="m5 9 7 7 7-7"/></svg>' : ''}</button>${m.alt ? `<div class="alt">${m.alt.map(bag).join('')}</div>` : ''}</li>`).join('');
const kapat = x => document.querySelectorAll('.ana[aria-expanded=true]').forEach(b => b !== x && b.setAttribute('aria-expanded', false));
let zaman;
document.addEventListener('click', ev => {
  const a = ev.target.closest('.ana[aria-expanded]'), y = ev.target.closest('[data-yakinda]');
  kapat(a); if (a) a.setAttribute('aria-expanded', a.getAttribute('aria-expanded') !== 'true');
  if (ev.target.closest('.alt a, a.ana')) menuAc(false);
  if (y) { $('uyari').textContent = `${y.dataset.yakinda} sayfası sonraki aşamada eklenecek.`; $('uyari').classList.add('v'); clearTimeout(zaman); zaman = setTimeout(() => $('uyari').classList.remove('v'), 2600); }
});
document.addEventListener('keydown', ev => { if (ev.key === 'Escape') { kapat(); menuAc(false); } });
const menuAc = v => { $('nav').classList.toggle('acik', v); $('ham').setAttribute('aria-expanded', v); };
$('ham').onclick = () => menuAc(!$('nav').classList.contains('acik'));

/* Menü sığmıyorsa üst üste binmek yerine açılır menüye geçer */
const ust = $('ust');
const sigdir = () => {
  const l = [...$('menu').children], sigmiyor = () => l.reduce((t, x) => t + x.offsetWidth, 0) + 12 * (l.length - 1) > $('nav').clientWidth;
  ust.classList.remove('dar', 'sik');
  if (sigmiyor()) ust.classList.add('sik'); /* önce sıkıştır, yetmezse açılır menü */
  const dar = innerWidth < 900 || sigmiyor();
  if (dar) ust.classList.remove('sik');
  ust.classList.toggle('dar', dar); if (!dar) menuAc(false);
};
sigdir(); addEventListener('resize', sigdir); document.fonts.ready.then(sigdir); document.fonts.addEventListener('loadingdone', sigdir);
}
