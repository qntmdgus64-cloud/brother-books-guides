/* Bori & Pine Books — shared guide protections & lazy-load helper.
   Include once at the end of every guide page:
     book page: <script src="../_assets/guide.js" defer></script>
     hub page:  <script src="_assets/guide.js" defer></script>
   Optional: set window.GUIDE_NOTICE = "..." in a small inline script before this file to change the toast text. */
(function () {
  'use strict';
  var NOTICE = window.GUIDE_NOTICE || 'Saving, printing, and screenshots are not supported.';
  var root = document.documentElement;

  // 1) Block context menu, drag, select, copy and cut.
  ['contextmenu', 'dragstart', 'selectstart', 'copy', 'cut'].forEach(function (t) {
    document.addEventListener(t, function (e) { e.preventDefault(); }, false);
  });

  // 2) Short toast used when a protected shortcut is pressed.
  var toast, toastTimer;
  function flash(msg) {
    if (!msg || !document.body) return;
    if (!toast) {
      toast = document.createElement('div');
      toast.id = 'guide-toast';
      toast.setAttribute('role', 'status');
      toast.setAttribute('aria-live', 'polite');
      document.body.appendChild(toast);
    }
    toast.textContent = msg;
    toast.classList.add('show');
    clearTimeout(toastTimer);
    toastTimer = setTimeout(function () { toast.classList.remove('show'); }, 1900);
  }

  // 3) Block save / print / view-source / devtools shortcuts.
  document.addEventListener('keydown', function (e) {
    var k = (e.key || '').toLowerCase();
    if (k === 'f12') { e.preventDefault(); flash(NOTICE); return; }
    if (e.ctrlKey || e.metaKey) {
      if (e.shiftKey && (k === 'i' || k === 'j' || k === 'c')) { e.preventDefault(); flash(NOTICE); return; }
      if (!e.shiftKey && (k === 's' || k === 'p' || k === 'u' || k === 'c')) {
        e.preventDefault(); flash(NOTICE);
      }
    }
  }, false);

  // 4) PrintScreen: browsers cannot cancel the key, so blur the page for a moment,
  //    show the notice, and clear the clipboard when the browser allows it.
  document.addEventListener('keyup', function (e) {
    if (e.key !== 'PrintScreen') return;
    root.classList.add('peek');
    flash(NOTICE);
    setTimeout(function () { root.classList.remove('peek'); }, 600);
    try {
      if (navigator.clipboard && navigator.clipboard.writeText) {
        navigator.clipboard.writeText('').catch(function () {});
      }
    } catch (err) {}
  }, false);

  // 5) Blur the page while the tab is in the background (recent-apps thumbnails).
  document.addEventListener('visibilitychange', function () {
    root.classList.toggle('peek', document.hidden);
  });
  window.addEventListener('pageshow', function () { root.classList.remove('peek'); });

  // 6) Lazy-loading assist: every <img> on the page defaults to loading="lazy" + decoding="async"
  //    (opt out per image with data-eager), drag disabled, and gets an overlay shield inside .img-wrap.
  function prepareImages() {
    var imgs = document.querySelectorAll('img');
    for (var i = 0; i < imgs.length; i++) {
      var img = imgs[i];
      img.setAttribute('draggable', 'false');
      if (!img.hasAttribute('loading') && !img.hasAttribute('data-eager')) img.setAttribute('loading', 'lazy');
      if (!img.hasAttribute('decoding')) img.setAttribute('decoding', 'async');
      var wrap = img.closest ? img.closest('.img-wrap') : null;
      if (wrap && !wrap.querySelector('.img-shield')) {
        var sh = document.createElement('div');
        sh.className = 'img-shield';
        sh.setAttribute('aria-hidden', 'true');
        wrap.appendChild(sh);
      }
    }
  }
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', prepareImages);
  else prepareImages();
})();
