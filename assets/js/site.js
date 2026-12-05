(function () {
  // Light / dark switch
  var btn = document.querySelector('.theme-toggle');
  if (btn) {
    btn.addEventListener('click', function () {
      var root = document.documentElement;
      var current = root.getAttribute('data-theme') ||
        (window.matchMedia('(prefers-color-scheme: dark)').matches ? 'dark' : 'light');
      var next = current === 'dark' ? 'light' : 'dark';
      root.setAttribute('data-theme', next);
      try { localStorage.setItem('theme', next); } catch (e) {}
    });
  }

  // Menu button on narrow screens
  var menu = document.querySelector('.menu-toggle');
  var header = document.querySelector('.site-header');
  if (menu && header) {
    menu.addEventListener('click', function () {
      var open = header.classList.toggle('nav-open');
      menu.setAttribute('aria-expanded', open ? 'true' : 'false');
    });
    document.addEventListener('keydown', function (e) {
      if (e.key === 'Escape' && header.classList.contains('nav-open')) {
        header.classList.remove('nav-open');
        menu.setAttribute('aria-expanded', 'false');
        menu.focus();
      }
    });
  }
})();

// Share buttons at the end of each post
(function () {
  var box = document.querySelector('.share');
  if (!box) return;
  var status = box.querySelector('.share-status');
  function say(msg) {
    if (!status) return;
    status.textContent = msg;
    clearTimeout(say.t);
    say.t = setTimeout(function () { status.textContent = ''; }, 3000);
  }

  // Phones and some browsers: the system share sheet (Messages, Zalo, WhatsApp, etc.)
  var nativeBtn = box.querySelector('.share-native');
  if (nativeBtn && navigator.share) {
    nativeBtn.parentNode.hidden = false;
    nativeBtn.addEventListener('click', function () {
      navigator.share({ title: nativeBtn.dataset.title, url: nativeBtn.dataset.url }).catch(function () {});
    });
  }

  var copyBtn = box.querySelector('.share-copy');
  if (copyBtn) {
    copyBtn.addEventListener('click', function () {
      var url = copyBtn.dataset.url;
      var label = copyBtn.querySelector('.share-copy-label');
      function done() {
        if (label) { label.textContent = 'Copied!'; setTimeout(function () { label.textContent = 'Copy link'; }, 2000); }
        say('Link copied to the clipboard.');
      }
      function askToCopy() { window.prompt('Copy this link:', url); }
      // Copy right away, while the click still counts as the reader's own action
      var ta = document.createElement('textarea');
      ta.value = url;
      ta.setAttribute('readonly', '');
      ta.style.position = 'fixed';
      ta.style.opacity = '0';
      document.body.appendChild(ta);
      ta.select();
      var ok = false;
      try { ok = document.execCommand('copy'); } catch (e) {}
      document.body.removeChild(ta);
      if (ok) { done(); return; }
      // Otherwise try the newer clipboard API, then show the link to copy by hand
      if (navigator.clipboard && navigator.clipboard.writeText) {
        navigator.clipboard.writeText(url).then(done, askToCopy);
      } else {
        askToCopy();
      }
    });
  }
})();
