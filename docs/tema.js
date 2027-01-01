/* Açık ve koyu görünüm. Sayfa çizilmeden önce çalışsın diye <head> içinde durur.
   Seçim yapılmadıysa cihazın ayarı geçerlidir. Seçim yalnızca ziyaretçinin kendi tarayıcısında tutulur. */
const TEMA = (() => {
const m = matchMedia('(prefers-color-scheme:dark)'), kok = document.documentElement, cihaz = () => m.matches ? 'koyu' : 'acik';
let secim = null; try { secim = localStorage.getItem('kvm-tema'); } catch {}
const uygula = () => { kok.dataset.tema = secim || cihaz(); dispatchEvent(new Event('tema')); };
uygula(); m.addEventListener('change', uygula);
return { get koyu() { return kok.dataset.tema === 'koyu'; }, degis() {
  const y = this.koyu ? 'acik' : 'koyu'; secim = y === cihaz() ? null : y; /* cihazla aynıysa yine cihazı izler */
  try { secim ? localStorage.setItem('kvm-tema', secim) : localStorage.removeItem('kvm-tema'); } catch {}
  uygula();
} };
})();
