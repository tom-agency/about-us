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
  if (top) top.addEventListener('click', function () {
    var reduce = matchMedia('(prefers-reduced-motion: reduce)').matches;
    scrollTo({ top: 0, behavior: reduce ? 'auto' : 'smooth' });
  });

  // Căn cạnh phải nút thẳng với cạnh phải video ("Xem trên YouTube"), cả desktop và mobile
  function alignTop() {
    var wrap = document.querySelector('.art-end'), vid = document.querySelector('.ae-video');
    if (!wrap) return;
    wrap.style.marginRight = '0px';
    if (vid) wrap.style.marginRight = (wrap.getBoundingClientRect().right - vid.getBoundingClientRect().right) + 'px';
  }
  alignTop(); addEventListener('resize', alignTop); addEventListener('load', alignTop);
})();
