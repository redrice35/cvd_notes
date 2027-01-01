/* CVD 노트 shared script (see DESIGN.md).
   1. Theme toggle: one storage key for the whole site, so a reader's choice carries across fields.
   2. Section bar: when nav.scroll is sticky, park it under the site bar and mark the section in view. */
(function () {
  var btn = document.getElementById('themeToggle');
  if (!btn) return;
  var stored = null;
  try { stored = localStorage.getItem('ph-theme'); } catch (e) {}
  if (stored) document.documentElement.setAttribute('data-theme', stored);
  function isDark() {
    var t = document.documentElement.getAttribute('data-theme');
    if (t) return t === 'dark';
    return window.matchMedia('(prefers-color-scheme: dark)').matches;
  }
  function paint() { btn.textContent = isDark() ? '☀️ 라이트모드' : '🌙 다크모드'; }
  btn.addEventListener('click', function () {
    var next = isDark() ? 'light' : 'dark';
    document.documentElement.setAttribute('data-theme', next);
    try { localStorage.setItem('ph-theme', next); } catch (e) {}
    paint();
  });
  paint();
})();

(function () {
  var nv = document.querySelector('nav.scroll'), sb = document.querySelector('.sitebar'), root = document.documentElement;
  if (!nv || getComputedStyle(nv).position !== 'sticky') return;
  function sbh() { return sb && getComputedStyle(sb).position === 'sticky' ? sb.offsetHeight : 0; }
  function bars() {
    var a = sbh();
    root.style.setProperty('--sbh', a + 'px');
    root.style.scrollPaddingTop = (a + nv.offsetHeight + 8) + 'px';
  }
  if (window.ResizeObserver) { var ro = new ResizeObserver(bars); if (sb) ro.observe(sb); ro.observe(nv); }
  addEventListener('resize', bars); bars();
  var secs = Array.prototype.map.call(nv.querySelectorAll('a[href^="#"]'), function (a) {
    return [a, document.getElementById(decodeURIComponent(a.hash.slice(1)))];
  }).filter(function (x) { return x[1]; });
  var tick = 0, last = null;
  function spy() {
    tick = 0;
    var y = sbh() + nv.offsetHeight + 24, cur = null;
    secs.forEach(function (s) { if (s[1].getBoundingClientRect().top <= y) cur = s[0]; });
    if (cur === last) return;
    last = cur;
    secs.forEach(function (s) { if (s[0] === cur) s[0].setAttribute('aria-current', 'true'); else s[0].removeAttribute('aria-current'); });
    if (cur) nv.scrollTo({ left: cur.offsetLeft - nv.clientWidth / 2 + cur.offsetWidth / 2 });
  }
  addEventListener('scroll', function () { if (!tick) { tick = 1; requestAnimationFrame(spy); } }, { passive: true });
  spy();
})();
