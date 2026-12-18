// Section tracking for Vercel Web Analytics: each part of the invitation is counted as its own page.
(function () {
  var seen = {};
  function hit(path) { if (seen[path]) return; seen[path] = 1; try { window.va && window.va('pageview', { route: path, path: path }); } catch (e) {} }
  var intro = document.getElementById('intro');
  if (intro) intro.addEventListener('click', function () { hit('/opened'); setTimeout(function () { hit('/1-names'); }, 2000); });
  var secs = document.querySelectorAll('.scroller section');
  var names = ['/1-names', '/2-countdown', '/3-invitation', '/4-verse', '/5-date', '/6-location', '/7-end'];
  var root = document.getElementById('scroller');
  var io = new IntersectionObserver(function (es) {
    es.forEach(function (e) { if (e.isIntersecting && e.target.__r !== '/1-names') hit(e.target.__r); });
  }, { root: root, threshold: 0.5 });
  secs.forEach(function (s, i) { if (names[i]) { s.__r = names[i]; io.observe(s); } });
  document.querySelectorAll('a.btn, a.link').forEach(function (a) {
    a.addEventListener('click', function () { hit(/calendar\.google/.test(a.href) ? '/click/calendar' : '/click/directions'); });
  });
  var sc = document.getElementById('scratch');
  if (sc) sc.addEventListener('pointerdown', function () { hit('/click/scratch'); });
  var mu = document.getElementById('music');
  if (mu) mu.addEventListener('click', function () { hit('/click/music-toggle'); });
})();
