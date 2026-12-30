// Reading progress bar + a safe fallback for the video when the page is opened from a local file
(function () {
  var bar = document.getElementById('progress'), root = document.documentElement;
  function update() { var max = root.scrollHeight - root.clientHeight; bar.style.width = (max > 0 ? root.scrollTop / max * 100 : 0) + '%'; }
  addEventListener('scroll', update, { passive: true }); update();

  var v = document.getElementById('ae-video'), cfg = window.AE_VIDEO || {};
  if (v && !/^https?:$/.test(location.protocol)) { // YouTube refuses to embed from file:// (Error 153)
    var a = document.createElement('a');
    a.className = 'ae-video ae-poster'; a.href = cfg.url; a.target = '_blank'; a.rel = 'noopener noreferrer';
    a.style.backgroundImage = 'linear-gradient(rgba(10,16,32,.35),rgba(10,16,32,.6)),url(https://i.ytimg.com/vi/' + cfg.id + '/hqdefault.jpg)';
    a.innerHTML = '<i aria-hidden="true"></i><span>Watch on YouTube \u2197</span>';
    v.replaceWith(a);
  }

  var top = document.getElementById('to-top');
  var order = document.getElementById('to-order');
  var nav = document.getElementById('ch-nav'), links = nav ? nav.querySelectorAll('a') : [];
  function toggleTop() {
    var show = scrollY > 300, current = null;
    if (top) top.classList.toggle('show', show);
    if (order) order.classList.toggle('show', show);
    if (nav) nav.classList.toggle('show', show);
    links.forEach(function (l) { // highlight the chapter being read
      var sec = document.querySelector(l.getAttribute('href'));
      if (sec && sec.getBoundingClientRect().top < innerHeight / 2) current = l;
    });
    links.forEach(function (l) { l.classList.toggle('active', l === current); });
  }
  addEventListener('scroll', toggleTop, { passive: true }); toggleTop();
  if (top) top.addEventListener('click', function () {
    var reduce = matchMedia('(prefers-reduced-motion: reduce)').matches;
    scrollTo({ top: 0, behavior: reduce ? 'auto' : 'smooth' });
  });

  // hiện nhãn 5 giây khi nút xuất hiện lúc cuộn xuống
  var peekTimer, wasShown = false;
  function peekOrder() {
    if (!order) return;
    var shown = order.classList.contains('show');
    if (shown && !wasShown) {
      order.classList.add('peek');
      clearTimeout(peekTimer);
      peekTimer = setTimeout(function () { order.classList.remove('peek'); }, 5000);
    }
    if (!shown) order.classList.remove('peek');
    wasShown = shown;
  }
  addEventListener('scroll', peekOrder, { passive: true });
  peekOrder();

})();
