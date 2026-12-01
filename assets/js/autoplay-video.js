/* Looping demo videos (<video data-autoplay ...>): play only while on screen.
   With "reduce motion" set in the system, they do not start by themselves; they get controls instead. */
(function () {
  var videos = document.querySelectorAll("video[data-autoplay]");
  if (!videos.length) return;
  var reduce = window.matchMedia && window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  if (reduce || !("IntersectionObserver" in window)) {
    videos.forEach(function (v) { v.controls = true; if (!reduce) v.play().catch(function () {}); });
    return;
  }
  var seen = new IntersectionObserver(function (entries) {
    entries.forEach(function (e) {
      var v = e.target;
      if (e.isIntersecting) { v.preload = "auto"; v.play().catch(function () { v.controls = true; }); }
      else if (!v.paused) v.pause();
    });
  }, { threshold: 0.25 });
  videos.forEach(function (v) { seen.observe(v); });
})();
