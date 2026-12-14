(function () {
  var root = document.documentElement;
  var stored = null;
  try { stored = localStorage.getItem('kernix-theme'); } catch (e) { stored = null; }
  if (stored === 'dark' || stored === 'light') {
    root.setAttribute('data-theme', stored);
  } else if (window.matchMedia && window.matchMedia('(prefers-color-scheme: dark)').matches) {
    root.setAttribute('data-theme', 'dark');
  }

  function labelTheme() {
    var button = document.getElementById('theme-toggle');
    if (!button) return;
    var dark = root.getAttribute('data-theme') === 'dark';
    button.textContent = dark ? '☀' : '☾';
    button.setAttribute('aria-label', dark ? 'Switch to light theme' : 'Switch to dark theme');
    button.setAttribute('title', dark ? 'Light theme' : 'Dark theme');
  }

  document.addEventListener('click', function (event) {
    var themeButton = event.target.closest && event.target.closest('#theme-toggle');
    if (themeButton) {
      var next = root.getAttribute('data-theme') === 'dark' ? 'light' : 'dark';
      root.setAttribute('data-theme', next);
      try { localStorage.setItem('kernix-theme', next); } catch (e) {}
      labelTheme();
      return;
    }

    var navButton = event.target.closest && event.target.closest('#nav-toggle');
    if (navButton) {
      var sidebar = document.getElementById('sidebar');
      if (sidebar) sidebar.classList.toggle('open');
      return;
    }

    var copyButton = event.target.closest && event.target.closest('.copy-btn');
    if (copyButton) {
      var block = copyButton.closest('.code');
      var pre = block && block.querySelector('pre');
      if (!pre) return;
      var text = pre.innerText;
      var done = function () {
        copyButton.textContent = 'copied';
        copyButton.classList.add('done');
        setTimeout(function () {
          copyButton.textContent = 'copy';
          copyButton.classList.remove('done');
        }, 1600);
      };
      if (navigator.clipboard && navigator.clipboard.writeText) {
        navigator.clipboard.writeText(text).then(done, function () {});
      } else {
        var area = document.createElement('textarea');
        area.value = text;
        document.body.appendChild(area);
        area.select();
        try { document.execCommand('copy'); done(); } catch (e) {}
        document.body.removeChild(area);
      }
      return;
    }

    var link = event.target.closest && event.target.closest('.sidebar a');
    if (link) {
      var sidebarEl = document.getElementById('sidebar');
      if (sidebarEl) sidebarEl.classList.remove('open');
    }
  });

  document.addEventListener('DOMContentLoaded', labelTheme);
  labelTheme();
})();
