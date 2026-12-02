/* SentinelX – script.js
   Light UI behaviour only (navigation, filters, exam demo).
   All data on the page is static sample data. */

(function () {
  'use strict';

  document.documentElement.classList.add('js');

  var titles = {
    overview:  ['Assessment Overview', 'Integrity signals across all active assessments'],
    live:      ['Live Sessions', 'Real-time view of students currently in an exam (simulated)'],
    details:   ['Session Details', 'Timeline and signals for a single student session'],
    analytics: ['Analytics', 'Trends and patterns across assessments'],
    exam:      ['Exam Interface', 'Learner view with integrity status panel'],
    reports:   ['Reports', 'Post-assessment integrity summaries']
  };

  var views = document.querySelectorAll('.view');
  var links = document.querySelectorAll('.nav-link');
  var sidebar = document.getElementById('sidebar');
  var menuBtn = document.getElementById('menuBtn');
  var pageTitle = document.getElementById('pageTitle');
  var pageSub = document.getElementById('pageSub');

  function show(id) {
    if (!titles[id]) id = 'overview';
    views.forEach(function (v) { v.classList.toggle('active', v.id === id); });
    links.forEach(function (l) {
      if (l.dataset.section === id) l.setAttribute('aria-current', 'page');
      else l.removeAttribute('aria-current');
    });
    pageTitle.textContent = titles[id][0];
    pageSub.textContent = titles[id][1];
    document.title = titles[id][0] + ' – SentinelX';
    closeMenu();
    window.scrollTo(0, 0);
  }

  function route() { show(location.hash.replace('#', '') || 'overview'); }
  window.addEventListener('hashchange', route);
  route();

  /* ----- Mobile menu ----- */
  function closeMenu() {
    sidebar.classList.remove('open');
    menuBtn.setAttribute('aria-expanded', 'false');
  }
  menuBtn.addEventListener('click', function () {
    var open = sidebar.classList.toggle('open');
    menuBtn.setAttribute('aria-expanded', String(open));
  });
  document.addEventListener('keydown', function (e) { if (e.key === 'Escape') closeMenu(); });
  document.addEventListener('click', function (e) {
    if (sidebar.classList.contains('open') && !sidebar.contains(e.target) && e.target !== menuBtn) closeMenu();
  });

  /* ----- Live-session filters ----- */
  var filters = document.querySelectorAll('.filter');
  var cards = document.querySelectorAll('.session');
  filters.forEach(function (btn) {
    btn.addEventListener('click', function () {
      filters.forEach(function (b) { b.classList.remove('active'); });
      btn.classList.add('active');
      var label = btn.textContent.trim().split(' ')[0].toLowerCase();
      cards.forEach(function (c) {
        var pill = c.querySelector('.pill').textContent.trim().toLowerCase();
        c.style.display = (label === 'all' || pill === label) ? '' : 'none';
      });
    });
  });

  /* ----- Clock ----- */
  var clock = document.getElementById('clock');
  function tick() {
    var d = new Date();
    clock.textContent = d.toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' });
  }
  tick();
  setInterval(tick, 30000);

  /* ----- Exam demo: palette, timer, mark-for-review ----- */
  var palette = document.getElementById('palette');
  var current = 14;
  var states = {};
  for (var i = 1; i <= 30; i++) states[i] = i < 14 ? (i === 6 || i === 11 ? 'review' : 'answered') : '';
  var flagBtn = document.getElementById('flagBtn');

  function renderPalette() {
    palette.innerHTML = '';
    for (var n = 1; n <= 30; n++) {
      var b = document.createElement('button');
      b.type = 'button';
      b.textContent = n;
      b.setAttribute('aria-label', 'Question ' + n + (n === current ? ', current' : states[n] ? ', ' + states[n] : ''));
      if (n === current) b.className = 'current';
      else if (states[n]) b.className = states[n];
      palette.appendChild(b);
    }
  }
  renderPalette();

  var q14 = document.querySelectorAll('input[name="q14"]');
  q14.forEach(function (r) {
    r.addEventListener('change', function () {
      if (states[current] !== 'review') states[current] = 'answered';
      renderPalette();
    });
  });

  flagBtn.addEventListener('click', function () {
    var on = flagBtn.getAttribute('aria-pressed') !== 'true';
    flagBtn.setAttribute('aria-pressed', String(on));
    states[current] = on ? 'review' : (document.querySelector('input[name="q14"]:checked') ? 'answered' : '');
    renderPalette();
  });

  var timerEl = document.getElementById('timer');
  var remaining = 47 * 60 + 58;
  setInterval(function () {
    if (remaining <= 0) return;
    remaining--;
    var m = String(Math.floor(remaining / 60)).padStart(2, '0');
    var s = String(remaining % 60).padStart(2, '0');
    timerEl.textContent = m + ':' + s;
  }, 1000);
})();
