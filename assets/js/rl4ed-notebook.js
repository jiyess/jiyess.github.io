/* RL4ED 教程：章节页的语言切换（由 tools/build_site.py 生成，请勿手工编辑）
   网站的语言按钮只切换 <html data-lang>；章节页每种语言是单独的页面，
   所以检测到语言和本页不同时，跳到另一种语言的同一页。 */
(function () {
  var page = window.RL4ED_PAGE;
  if (!page || page.alt === window.location.pathname) return;
  var root = document.documentElement;
  function check() {
    var cur = root.getAttribute('data-lang');
    if (cur && cur !== page.lang) window.location.replace(page.alt);
  }
  check();
  new MutationObserver(check).observe(root, {attributes: true, attributeFilter: ['data-lang']});
})();
