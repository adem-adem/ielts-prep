/* ==========================================================================
   IELTS PREP — app.js
   Bootstrap, theme, router, dashboard, and all educational section views.
   ========================================================================== */
(function (global) {
  'use strict';

  var doc = global.document;
  var DATA = global.IELTS_DATA || {
    listening: [], reading: [],
    writing: { task1: [], task2: [] },
    speaking: { part1: [], part2: [], part3: [] },
    mock: [],
    resources: { tips: [], vocabulary: [], grammar: [],
                 studyPlans: [], commonMistakes: [], practice: [] }
  };

  /* =====================================================================
     1. Icons
     ===================================================================== */
  var ICONS = {
    menu: '<path d="M4 7h16M4 12h16M4 17h16"/>',
    sun: '<circle cx="12" cy="12" r="4"/><path d="M12 2v2M12 20v2M4.9 4.9l1.4 1.4M17.7 17.7l1.4 1.4M2 12h2M20 12h2M4.9 19.1l1.4-1.4M17.7 6.3l1.4-1.4"/>',
    moon: '<path d="M20 14.5A8.5 8.5 0 0 1 9.5 4a8.5 8.5 0 1 0 10.5 10.5z"/>',
    dashboard: '<rect x="3" y="3" width="7.5" height="7.5" rx="2"/><rect x="13.5" y="3" width="7.5" height="7.5" rx="2"/><rect x="3" y="13.5" width="7.5" height="7.5" rx="2"/><rect x="13.5" y="13.5" width="7.5" height="7.5" rx="2"/>',
    listening: '<path d="M4 14v-2a8 8 0 0 1 16 0v2"/><rect x="2.5" y="14" width="5" height="7" rx="2.2"/><rect x="16.5" y="14" width="5" height="7" rx="2.2"/>',
    reading: '<path d="M4 5.5A2.5 2.5 0 0 1 6.5 3H12v18H6.5A2.5 2.5 0 0 1 4 18.5z"/><path d="M20 5.5A2.5 2.5 0 0 0 17.5 3H12v18h5.5A2.5 2.5 0 0 0 20 18.5z"/>',
    writing: '<path d="M16.5 3.5l4 4L8 20l-5 1 1-5z"/><path d="M14.5 5.5l4 4"/>',
    speaking: '<rect x="9" y="2.5" width="6" height="11" rx="3"/><path d="M5.5 11.5a6.5 6.5 0 0 0 13 0"/><path d="M12 18v3.5"/>',
    mock: '<rect x="4" y="4" width="16" height="17" rx="2.5"/><path d="M9 3h6v3H9z"/><path d="M8.5 12h7M8.5 16h4.5"/>',
    resources: '<path d="M4 5h4v14H4z"/><path d="M10 5h4v14h-4z"/><path d="M16 5.6l3.4 13.4"/>',
    progress: '<path d="M3 20h18"/><rect x="5" y="12" width="3.5" height="6" rx="1"/><rect x="10.25" y="8" width="3.5" height="10" rx="1"/><rect x="15.5" y="4.5" width="3.5" height="13.5" rx="1"/>',
    check: '<path d="M4 12.5l5 5L20 6.5"/>',
    clock: '<circle cx="12" cy="12" r="9"/><path d="M12 7.5V12l3 2"/>',
    target: '<circle cx="12" cy="12" r="9"/><circle cx="12" cy="12" r="5"/><circle cx="12" cy="12" r="1.2"/>',
    trophy: '<path d="M7 4h10v5a5 5 0 0 1-10 0z"/><path d="M7 6H4v1.5A3 3 0 0 0 7 10.4"/><path d="M17 6h3v1.5A3 3 0 0 1 17 10.4"/><path d="M12 14v4"/><path d="M8.5 20.5h7"/>',
    list: '<path d="M8 6h12M8 12h12M8 18h12"/><circle cx="4" cy="6" r="1"/><circle cx="4" cy="12" r="1"/><circle cx="4" cy="18" r="1"/>',
    sparkles: '<path d="M12 3l1.8 4.7L18.5 9.5 13.8 11.3 12 16l-1.8-4.7L5.5 9.5l4.7-1.8z"/><path d="M18 15.5l.9 2.1 2.1.9-2.1.9-.9 2.1-.9-2.1-2.1-.9 2.1-.9z"/>',
    info: '<circle cx="12" cy="12" r="9"/><path d="M12 11v5"/><circle cx="12" cy="7.8" r="1"/>',
    play: '<path d="M7 4.5l12 7.5-12 7.5z"/>',
    stop: '<rect x="6" y="6" width="12" height="12" rx="2"/>',
    mic: '<rect x="9" y="3" width="6" height="11" rx="3"/><path d="M5.5 11.5a6.5 6.5 0 0 0 13 0"/><path d="M12 18v3.5"/>',
    eye: '<path d="M2 12s3.5-7 10-7 10 7 10 7-3.5 7-10 7S2 12 2 12z"/><circle cx="12" cy="12" r="3"/>',
    back: '<path d="M15 6l-6 6 6 6"/>'
  };

  function icon(name, extraClass) {
    var body = ICONS[name] || ICONS.info;
    return '<svg class="icon' + (extraClass ? ' ' + extraClass : '') + '" viewBox="0 0 24 24" ' +
      'fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" ' +
      'stroke-linejoin="round" aria-hidden="true" focusable="false">' + body + '</svg>';
  }

  /* =====================================================================
     2. Helpers
     ===================================================================== */
  function el(id) { return doc.getElementById(id); }
  function each(list, fn) { Array.prototype.forEach.call(list, fn); }
  function pad2(n) { return n < 10 ? '0' + n : '' + n; }
  function localDayKey(d) { return d.getFullYear() + '-' + pad2(d.getMonth() + 1) + '-' + pad2(d.getDate()); }
  function T(k, v) { return global.Language.t(k, v); }
  function esc(s) { return global.TestEngine ? global.TestEngine.esc(s) : String(s); }
  function formatTime(s) { return global.TestEngine.formatTime(s); }

  function formatDuration(seconds) {
    var s = Math.round(seconds || 0);
    if (s < 60) return s + ' ' + T('unit.sec');
    var m = Math.round(s / 60);
    if (m < 60) return m + ' ' + T('unit.min');
    var h = Math.floor(m / 60);
    var rem = m % 60;
    return h + ' ' + T('unit.hour') + (rem ? ' ' + rem + ' ' + T('unit.min') : '');
  }

  function formatDate(iso) {
    var d = new Date(iso);
    if (isNaN(d.getTime())) return '';
    var locale = global.Language.getLanguage() === 'ar' ? 'ar' : 'en-GB';
    try { return d.toLocaleDateString(locale, { day: 'numeric', month: 'short', year: 'numeric' }); }
    catch (err) { return d.toDateString(); }
  }

  function weekdayShort(date) {
    var locale = global.Language.getLanguage() === 'ar' ? 'ar' : 'en-GB';
    try { return date.toLocaleDateString(locale, { weekday: 'short' }); }
    catch (err) { return ['Sun','Mon','Tue','Wed','Thu','Fri','Sat'][date.getDay()]; }
  }

  /* =====================================================================
     3. View listener management
     ===================================================================== */
  var _activeViewListeners = [];

  function addViewListener(target, type, handler, opts) {
    if (opts) target.addEventListener(type, handler, opts);
    else target.addEventListener(type, handler);
    _activeViewListeners.push({ target: target, type: type, handler: handler, opts: opts || false });
  }

  function clearViewListeners() {
    _activeViewListeners.forEach(function (entry) {
      try { entry.target.removeEventListener(entry.type, entry.handler, entry.opts); }
      catch (e) {}
    });
    _activeViewListeners.length = 0;
  }

  /* =====================================================================
     4. Toast
     ===================================================================== */
  function toast(message, type) {
    var host = el('toastHost');
    if (!host) return;
    var node = doc.createElement('div');
    node.className = 'toast' + (type ? ' toast-' + type : '');
    node.textContent = message;
    host.appendChild(node);
    global.requestAnimationFrame(function () { node.classList.add('is-visible'); });
    global.setTimeout(function () {
      node.classList.remove('is-visible');
      global.setTimeout(function () {
        if (node.parentNode) node.parentNode.removeChild(node);
      }, 260);
    }, 2600);
  }

  /* =====================================================================
     5. Theme
     ===================================================================== */
  function applyTheme(theme) {
    var value = theme === 'dark' ? 'dark' : 'light';
    doc.documentElement.setAttribute('data-theme', value);
    var meta = doc.querySelector('meta[name="theme-color"]');
    if (meta) meta.setAttribute('content', value === 'dark' ? '#060f1c' : '#0b1f3a');
    var btn = el('themeBtn');
    if (btn) {
      btn.innerHTML = icon(value === 'dark' ? 'sun' : 'moon');
      btn.setAttribute('title', T('a11y.toggleTheme'));
    }
  }

  function toggleTheme() {
    var current = doc.documentElement.getAttribute('data-theme');
    var next = current === 'dark' ? 'light' : 'dark';
    global.Storage.updateSettings({ theme: next });
    applyTheme(next);
    toast(T(next === 'dark' ? 'toast.theme.dark' : 'toast.theme.light'));
  }

  /* =====================================================================
     6. Language
     ===================================================================== */
  function updateLanguageButton() {
    var label = el('langLabel');
    if (!label) return;
    label.textContent = global.Language.getLanguage() === 'ar' ? 'EN' : 'ع';
  }

  function toggleLanguage() {
    var next = global.Language.getLanguage() === 'ar' ? 'en' : 'ar';
    global.Language.setLanguage(next);
    toast(T(next === 'ar' ? 'toast.lang.ar' : 'toast.lang.en'));
  }

  /* =====================================================================
     7. Sidebar
     ===================================================================== */
  function openSidebar() {
    var sidebar = el('sidebar'), backdrop = el('sidebarBackdrop'), menuBtn = el('menuBtn');
    if (!sidebar) return;
    sidebar.classList.add('is-open');
    if (backdrop) backdrop.classList.add('is-visible');
    if (menuBtn) menuBtn.setAttribute('aria-expanded', 'true');
    doc.body.classList.add('no-scroll');
  }
  function closeSidebar() {
    var sidebar = el('sidebar'), backdrop = el('sidebarBackdrop'), menuBtn = el('menuBtn');
    if (!sidebar) return;
    sidebar.classList.remove('is-open');
    if (backdrop) backdrop.classList.remove('is-visible');
    if (menuBtn) menuBtn.setAttribute('aria-expanded', 'false');
    doc.body.classList.remove('no-scroll');
  }

  /* =====================================================================
     8. Statistics
     ===================================================================== */
  function lastSevenDays(activities) {
    var out = [], map = {}, now = new Date();
    (activities || []).forEach(function (a) {
      if (!a || !a.at) return;
      var d = new Date(a.at);
      if (isNaN(d.getTime())) return;
      var key = localDayKey(d);
      map[key] = (map[key] || 0) + (a.durationSec || 60);
    });
    for (var i = 6; i >= 0; i--) {
      var day = new Date(now.getFullYear(), now.getMonth(), now.getDate() - i);
      out.push({ date: day, seconds: map[localDayKey(day)] || 0 });
    }
    return out;
  }

  function computeStats() {
    var progress = global.Storage.getProgress();
    var activities = Array.isArray(progress.activities) ? progress.activities : [];
    var scored = activities.filter(function (a) {
      return a && typeof a.percent === 'number' && !isNaN(a.percent);
    });
    var totalSeconds = activities.reduce(function (s, a) {
      return s + (a && a.durationSec ? a.durationSec : 0);
    }, 0);
    var average = scored.length
      ? Math.round(scored.reduce(function (s, a) { return s + a.percent; }, 0) / scored.length)
      : 0;
    var best = scored.length ? scored.reduce(function (m, a) { return Math.max(m, a.percent); }, 0) : 0;

    return {
      exercises: activities.length,
      tests: (progress.tests || []).length,
      average: average, best: best,
      totalSeconds: totalSeconds,
      week: lastSevenDays(activities),
      recent: activities.slice(-5).reverse()
    };
  }

  /* =====================================================================
     9. Shared UI fragments
     ===================================================================== */
  function progressRing(percent, label) {
    var value = Math.max(0, Math.min(100, Math.round(percent || 0)));
    var radius = 54, c = 2 * Math.PI * radius;
    var offset = c * (1 - value / 100);
    return '<div class="ring">' +
      '<svg viewBox="0 0 130 130" role="img" aria-label="' + value + '%">' +
        '<circle class="ring-track" cx="65" cy="65" r="' + radius + '" fill="none" stroke-width="10"/>' +
        '<circle class="ring-value" cx="65" cy="65" r="' + radius + '" fill="none" stroke-width="10" ' +
                'stroke-dasharray="' + c.toFixed(2) + '" stroke-dashoffset="' + offset.toFixed(2) + '" ' +
                'transform="rotate(-90 65 65)"/>' +
      '</svg>' +
      '<div class="ring-center"><strong>' + value + '%</strong>' +
        '<small>' + (label || T('stat.average')) + '</small></div>' +
    '</div>';
  }

  function statCard(iconName, value, label) {
    return '<div class="stat-card">' +
             '<span class="stat-icon">' + icon(iconName) + '</span>' +
             '<div class="stat-body">' +
               '<div class="stat-value">' + value + '</div>' +
               '<div class="stat-label">' + label + '</div>' +
             '</div>' +
           '</div>';
  }

  function emptyState(iconName, title, text) {
    return '<div class="empty-state">' +
             '<span class="empty-icon">' + icon(iconName) + '</span>' +
             '<p class="empty-title">' + title + '</p>' +
             '<p class="empty-text">' + text + '</p>' +
           '</div>';
  }

  /* =====================================================================
     10. Dashboard
     ===================================================================== */
  function weeklyChart(week) {
    var max = week.reduce(function (m, d) { return Math.max(m, d.seconds); }, 0);
    if (max === 0) return emptyState('clock', T('dash.chart.title'), T('dash.chart.empty'));
    var bars = week.map(function (d) {
      var h = max > 0 ? Math.round((d.seconds / max) * 100) : 0;
      var isZero = d.seconds === 0;
      var style = 'height:' + (isZero ? 3 : Math.max(8, h)) + '%';
      var tip = T('dash.chart.tooltip', { day: weekdayShort(d.date), value: formatDuration(d.seconds) });
      return '<div class="chart-col" title="' + tip + '">' +
               '<div class="chart-bar' + (isZero ? ' is-empty' : '') + '" style="' + style + '"></div>' +
               '<span class="chart-label">' + weekdayShort(d.date) + '</span>' +
             '</div>';
    }).join('');
    return '<div class="chart"><div class="chart-bars">' + bars + '</div></div>';
  }

  function recentResultsList(stats) {
    if (!stats.recent.length) return emptyState('list', T('dash.recent.title'), T('dash.recent.empty'));
    var items = stats.recent.map(function (a) {
      var iconName = (a && a.section && ICONS[a.section]) ? a.section : 'mock';
      var score = (a && typeof a.percent === 'number') ? a.percent + '%' : '—';
      var meta = formatDate(a.at);
      if (a.durationSec) meta += ' · ' + formatDuration(a.durationSec);
      return '<li class="result-item">' +
               '<span class="result-icon">' + icon(iconName) + '</span>' +
               '<div class="result-main">' +
                 '<div class="result-title">' + esc(a.title || T('nav.dashboard')) + '</div>' +
                 '<div class="result-meta">' + meta + '</div>' +
               '</div>' +
               '<span class="result-score">' + score + '</span>' +
             '</li>';
    }).join('');
    return '<ul class="result-list">' + items + '</ul>';
  }

  function viewDashboard() {
    var stats = computeStats();
    var skills = [
      { key: 'listening', iconName: 'listening' },
      { key: 'reading', iconName: 'reading' },
      { key: 'writing', iconName: 'writing' },
      { key: 'speaking', iconName: 'speaking' }
    ];
    var skillCards = skills.map(function (s) {
      return '<article class="skill-card">' +
               '<div class="skill-head">' +
                 '<span class="skill-icon">' + icon(s.iconName) + '</span>' +
                 '<span class="skill-name">' + T('nav.' + s.key) + '</span>' +
               '</div>' +
               '<p class="skill-meta">' + T('dash.skill.' + s.key + '.meta') + '</p>' +
             '</article>';
    }).join('');

    var quick = [
      { route: 'listening', iconName: 'listening' },
      { route: 'reading', iconName: 'reading' },
      { route: 'writing', iconName: 'writing' },
      { route: 'speaking', iconName: 'speaking' },
      { route: 'mock', iconName: 'mock' },
      { route: 'resources', iconName: 'resources' }
    ];
    var quickCards = quick.map(function (q) {
      return '<a class="quick-card" href="#/' + q.route + '">' +
               '<span class="quick-icon">' + icon(q.iconName) + '</span>' +
               '<span class="quick-body">' +
                 '<span class="quick-title">' + T('quick.' + q.route) + '</span>' +
                 '<p class="quick-desc">' + T('quick.' + q.route + '.desc') + '</p>' +
               '</span>' +
             '</a>';
    }).join('');

    return '<section class="hero">' +
      '<div class="hero-content">' +
        '<span class="hero-eyebrow">IELTS PREP</span>' +
        '<h1 class="hero-title">' + T('dash.welcome') + '</h1>' +
        '<p class="hero-subtitle">' + T('dash.welcomeSub') + '</p>' +
        '<div class="hero-actions">' +
          '<a class="btn btn-accent" href="#/listening">' + icon('sparkles') + ' ' + T('dash.cta.start') + '</a>' +
          '<a class="btn btn-ghost" href="#/progress">' + T('dash.cta.progress') + '</a>' +
        '</div>' +
      '</div>' +
      '<div class="hero-ring">' + progressRing(stats.average) + '</div>' +
    '</section>' +
    '<section class="grid grid-4">' +
      statCard('check', String(stats.exercises), T('stat.exercises')) +
      statCard('target', stats.average + '%', T('stat.average')) +
      statCard('clock', formatDuration(stats.totalSeconds), T('stat.time')) +
      statCard('trophy', stats.best + '%', T('stat.best')) +
    '</section>' +
    '<section class="card">' +
      '<div class="card-head"><div><h2>' + T('dash.overview.title') + '</h2>' +
      '<p class="card-sub">' + T('dash.overview.sub') + '</p></div></div>' +
      '<div class="grid grid-4">' + skillCards + '</div>' +
    '</section>' +
    '<section class="card">' +
      '<div class="card-head"><div><h2>' + T('dash.quick.title') + '</h2>' +
      '<p class="card-sub">' + T('dash.quick.sub') + '</p></div></div>' +
      '<div class="grid grid-3">' + quickCards + '</div>' +
    '</section>' +
    '<section class="grid grid-2">' +
      '<div class="card"><div class="card-head"><h2>' + T('dash.chart.title') + '</h2></div>' +
        weeklyChart(stats.week) + '</div>' +
      '<div class="card"><div class="card-head"><h2>' + T('dash.recent.title') + '</h2></div>' +
        recentResultsList(stats) + '</div>' +
    '</section>';
  }

  /* =====================================================================
     11. Progress view
     ===================================================================== */
  function viewProgress() {
    var stats = computeStats();
    var progress = global.Storage.getProgress();
    var tests = (progress.tests || []).slice(-10).reverse();

    var historyHtml = tests.length
      ? '<ul class="result-list">' + tests.map(function (tst) {
          return '<li class="result-item">' +
                   '<span class="result-icon">' + icon('mock') + '</span>' +
                   '<div class="result-main">' +
                     '<div class="result-title">' + esc(tst.title || T('nav.mock')) + '</div>' +
                     '<div class="result-meta">' + formatDate(tst.at) +
                       (tst.durationSec ? ' · ' + formatDuration(tst.durationSec) : '') + '</div>' +
                   '</div>' +
                   '<span class="result-score">' +
                     (typeof tst.percent === 'number' ? tst.percent + '%' : '—') +
                   '</span>' +
                 '</li>';
        }).join('') + '</ul>'
      : emptyState('mock', T('prog.history.title'), T('prog.history.empty'));

    var storageNotice = global.Storage.isPersistent()
      ? '<p class="card-sub">' + T('prog.storage.local') + '</p>'
      : '<p class="card-sub" style="color:var(--warning)">' + T('prog.storage.unavailable') + '</p>';

    return '<section class="section-head"><h1>' + T('prog.title') + '</h1></section>' +
      '<p class="section-desc">' + T('prog.desc') + '</p>' +
      '<section class="grid grid-4">' +
        statCard('check', String(stats.exercises), T('stat.exercises')) +
        statCard('target', stats.average + '%', T('stat.average')) +
        statCard('clock', formatDuration(stats.totalSeconds), T('stat.time')) +
        statCard('trophy', stats.best + '%', T('stat.best')) +
      '</section>' +
      '<section class="card"><div class="card-head"><h2>' + T('dash.chart.title') + '</h2></div>' +
        weeklyChart(stats.week) + '</section>' +
      '<section class="grid grid-2">' +
        '<div class="card"><div class="card-head"><h2>' + T('prog.history.title') + '</h2></div>' +
          historyHtml + '</div>' +
        '<div class="card"><div class="card-head"><h2>' + T('prog.activity.title') + '</h2></div>' +
          recentResultsList(stats) + '</div>' +
      '</section>' +
      '<section class="card">' +
        '<div class="card-head"><h2>' + T('data.title') + '</h2></div>' +
        '<p class="card-sub">' + T('data.desc') + '</p>' +
        '<div class="data-actions">' +
          '<button class="btn btn-outline" type="button" data-export-progress>' +
            T('data.export') + '</button>' +
          '<button class="btn btn-outline" type="button" data-import-progress>' +
            T('data.import') + '</button>' +
          '<input type="file" id="importProgressFile" accept="application/json,.json" hidden>' +
        '</div>' +
      '</section>' +
      '<section class="card">' +
        '<div class="card-head"><h2>' + T('prog.reset.title') + '</h2></div>' +
        storageNotice +
        '<p class="card-sub" style="margin-bottom:16px">' + T('prog.reset.desc') + '</p>' +
        '<button class="btn btn-danger" type="button" data-reset-progress>' +
          T('prog.reset.button') + '</button>' +
      '</section>';
  }

  function bindProgress() {
    var view = el('view');
    if (!view) return;

    addViewListener(view, 'click', function (e) {
      if (e.target.closest('[data-reset-progress]')) {
        if (!global.confirm(T('data.resetConfirm'))) return;
        global.Storage.resetProgress();
        toast(T('prog.reset.done'), 'success');
        renderRoute('progress', true);
        return;
      }
      if (e.target.closest('[data-export-progress]')) {
        exportProgressFile();
        return;
      }
      if (e.target.closest('[data-import-progress]')) {
        var input = el('importProgressFile');
        if (input) input.click();
        return;
      }
    });

    addViewListener(view, 'change', function (e) {
      if (e.target && e.target.id === 'importProgressFile') {
        importProgressFile(e.target);
      }
    });
  }

  function exportProgressFile() {
    try {
      var data = global.Storage.exportAll();
      var blob = new Blob([JSON.stringify(data, null, 2)], { type: 'application/json' });
      var url = URL.createObjectURL(blob);
      var a = doc.createElement('a');
      a.href = url;
      a.download = 'ielts-prep-backup-' + new Date().toISOString().slice(0, 10) + '.json';
      doc.body.appendChild(a);
      a.click();
      doc.body.removeChild(a);
      global.setTimeout(function () { URL.revokeObjectURL(url); }, 1000);
      toast(T('data.exportSuccess'), 'success');
    } catch (err) {
      toast(T('data.importError'), 'error');
    }
  }

  function importProgressFile(input) {
    var file = input.files && input.files[0];
    if (!file) return;

    if (!global.confirm(T('data.importConfirm'))) {
      input.value = '';
      return;
    }

    var reader = new global.FileReader();
    reader.onload = function (evt) {
      try {
        var data = JSON.parse(evt.target.result);
        global.Storage.importAll(data);
        var settings = global.Storage.getSettings();
        global.Language.setLanguage(settings.language, { silent: true });
        applyTheme(settings.theme);
        updateLanguageButton();
        toast(T('data.importSuccess'), 'success');
        renderRoute('progress', true);
      } catch (err) {
        toast(T('data.importError'), 'error');
      }
      input.value = '';
    };
    reader.onerror = function () {
      toast(T('data.importError'), 'error');
      input.value = '';
    };
    reader.readAsText(file);
  }

  /* =====================================================================
     12. Section state
     ===================================================================== */
  function emptySectionState() {
    return { mode: 'list', activeId: null, session: null,
             timer: null, extra: null, pendingResume: null, _tts: null };
  }

  var SectionState = {
    listening: emptySectionState(),
    reading: emptySectionState(),
    writing: emptySectionState(),
    speaking: emptySectionState(),
    mock: emptySectionState(),
    resources: emptySectionState()
  };

  function resetSectionState(section) {
    var st = SectionState[section];
    if (!st) return;
    if (st.timer) { try { st.timer.stop(); } catch (e) {} }
    if (st._tts) { try { st._tts.stop(); } catch (e) {} }
    if (section === 'speaking' && st.extra && st.extra.recording) {
      try { st.extra.recording.stop(); } catch (e) {}
    }
    SectionState[section] = emptySectionState();
  }

  /* =====================================================================
     13. Shared session rendering
     ===================================================================== */
  function sessionHeader(opts) {
    var urgent = !!opts.urgent;
    return '<div class="session-head' + (urgent ? ' is-urgent' : '') + '">' +
      '<div class="session-title-wrap">' +
        '<h2 class="session-title">' + esc(opts.title) + '</h2>' +
        (opts.sub ? '<p class="session-sub">' + esc(opts.sub) + '</p>' : '') +
      '</div>' +
      (opts.timerId
        ? '<div class="timer" id="' + opts.timerId + '">' + icon('clock') +
          '<span class="timer-value">' + formatTime(opts.remaining) + '</span></div>'
        : '') +
      (opts.actionsHtml ? '<div class="session-actions">' + opts.actionsHtml + '</div>' : '') +
    '</div>';
  }

  function scoreSummaryHtml(result, meta) {
    var percent = result.percent == null ? 0 : result.percent;
    var statsHtml = '';
    if (meta && Array.isArray(meta.extraStats)) {
      statsHtml = '<div class="score-summary-stats">' + meta.extraStats.map(function (s) {
        return '<div class="score-stat"><strong>' + esc(s.value) + '</strong>' + esc(s.label) + '</div>';
      }).join('') + '</div>';
    }
    return '<section class="score-summary">' +
      progressRing(percent, T('test.score')) +
      '<div class="score-summary-info">' +
        '<p class="score-summary-title">' + esc(meta.title || T('test.resultsTitle')) + '</p>' +
        '<p class="score-summary-value">' +
          (result.total > 0 ? result.correct + ' / ' + result.total + ' (' + percent + '%)' : '—') +
        '</p>' +
        (meta.subtitle ? '<p class="score-summary-detail">' + esc(meta.subtitle) + '</p>' : '') +
        statsHtml +
      '</div>' +
    '</section>';
  }

  function reviewHtml(questions, answers, reviewResults) {
    return '<div class="review-wrap">' +
      global.TestEngine.renderQuestions(questions, answers, {
        disabled: true, review: true, reviewResults: reviewResults
      }) +
    '</div>';
  }

  function saveTestActivity(opts) {
    try {
      global.Storage.recordActivity({
        type: 'exercise', section: opts.section, title: opts.title,
        score: opts.correct, maxScore: opts.total, percent: opts.percent,
        durationSec: opts.durationSec
      });
    } catch (e) {}
  }

  function resumeBanner(route) {
    var st = SectionState[route];
    if (!st || !st.pendingResume) return '';
    return '<div class="session-resume-banner" role="status">' +
      '<p><strong>' + T('session.resumeTitle') + '</strong><br>' + T('session.resumeBody') + '</p>' +
      '<div class="resume-actions">' +
        '<button class="btn btn-accent" type="button" data-session-resume="' + route + '">' +
          T('session.resume') + '</button>' +
        '<button class="btn btn-outline" type="button" data-session-discard="' + route + '">' +
          T('session.discard') + '</button>' +
      '</div>' +
    '</div>';
  }

  function handleSessionResume(route) {
    var st = SectionState[route];
    if (!st || !st.pendingResume) return;
    var saved = st.pendingResume.data;
    var restored = false;

    if (route === 'listening') restored = restoreListeningSession(saved);
    else if (route === 'reading') restored = restoreReadingSession(saved);
    else if (route === 'writing') restored = restoreWritingSession(saved);
    else if (route === 'mock') restored = restoreMockSession(saved);

    SectionState[route].pendingResume = null;
    global.Storage.clearSession(route);

    if (restored) {
      global.A11y.announce(T('session.resumed'));
      toast(T('session.resumed'), 'success');
    } else {
      toast(T('session.expired'));
    }
    renderRoute(route, true);
  }

  function handleSessionDiscard(route) {
    SectionState[route].pendingResume = null;
    global.Storage.clearSession(route);
    toast(T('session.discarded'));
    renderRoute(route, true);
  }

  /* =====================================================================
     14. Timer announcements
     ===================================================================== */
  function checkTimerAnnouncements(remaining, prevRemaining) {
    if (prevRemaining === null || prevRemaining === undefined) return;
    if (prevRemaining > 300 && remaining <= 300 && remaining > 0) {
      global.A11y.announce(T('a11y.timer5min'));
    } else if (prevRemaining > 60 && remaining <= 60 && remaining > 30) {
      global.A11y.announce(T('a11y.timer1min'));
    } else if (prevRemaining > 30 && remaining <= 30 && remaining > 0) {
      global.A11y.announce(T('a11y.timer30sec'));
    }
  }

  function announceResults(result) {
    if (result.total > 0) {
      global.A11y.announce(T('a11y.testSubmitted', {
        correct: result.correct,
        total: result.total,
        percent: result.percent
      }));
    }
  }

  /* =====================================================================
     15. LISTENING
     ===================================================================== */
  function findListening(id) {
    return (DATA.listening || []).filter(function (x) { return x.id === id; })[0] || null;
  }

  function renderListening() {
    var st = SectionState.listening;
    if (st.mode === 'list') return renderListeningList();
    if (st.mode === 'test') return renderListeningTest();
    if (st.mode === 'results') return renderListeningResults();
    return renderListeningList();
  }

  function renderListeningList() {
    var tests = DATA.listening || [];
    var cards = tests.map(function (t) {
      return '<article class="test-card">' +
        '<h3 class="test-card-title">' + esc(t.title) + '</h3>' +
        '<p class="test-card-sub">' + esc(t.subtitle || '') + '</p>' +
        '<div class="test-card-meta">' +
          '<span>' + icon('clock') + ' ' + Math.round(t.duration / 60) + ' ' + T('unit.min') + '</span>' +
          '<span>' + icon('list') + ' ' + t.questions.length + ' ' + T('test.questions') + '</span>' +
        '</div>' +
        '<div class="test-card-actions">' +
          '<button class="btn btn-accent" type="button" data-listening-start="' + esc(t.id) + '">' +
            icon('play') + ' ' + T('test.start') +
          '</button>' +
        '</div>' +
      '</article>';
    }).join('');

    return '<section class="section-head">' +
      '<span class="icon" aria-hidden="true">' + icon('listening') + '</span>' +
      '<h1>' + T('listening.title') + '</h1>' +
    '</section>' +
    '<p class="section-desc">' + T('listening.desc') + '</p>' +
    resumeBanner('listening') +
    '<section class="test-list">' + cards + '</section>';
  }

  function renderListeningTest() {
    var st = SectionState.listening;
    var s = st.session;
    if (!s || !s.test) return renderListeningList();
    var t = s.test;
    var questionsHtml = global.TestEngine.renderQuestions(t.questions, s.answers, {});

    return '<div class="test-session">' +
      sessionHeader({
        title: t.title, sub: t.subtitle || '',
        timerId: 'testTimer', remaining: s.remaining, urgent: s.remaining <= 60,
        actionsHtml:
          '<button class="btn btn-outline" type="button" data-listening-back>' +
            icon('back') + ' ' + T('test.back') + '</button>' +
          '<button class="btn btn-accent" type="button" data-listening-submit>' +
            T('test.submit') + '</button>'
      }) +
      '<section class="passage">' +
        '<div class="audio-controls">' +
          '<button class="audio-btn" type="button" id="listenPlayBtn">' +
            icon('play') + ' <span id="listenPlayLabel">' + T('listening.playAudio') + '</span>' +
          '</button>' +
          '<button class="transcript-toggle" type="button" id="transcriptToggleBtn">' +
            icon('eye') + ' <span id="transcriptToggleLabel">' + T('listening.showTranscript') + '</span>' +
          '</button>' +
        '</div>' +
        '<div class="transcript-body" id="transcriptBody" hidden>' +
          '<strong>' + T('listening.transcript') + '</strong><br><br>' + esc(t.transcript) +
        '</div>' +
      '</section>' +
      '<section class="questions-wrap">' + questionsHtml + '</section>' +
    '</div>';
  }

  function renderListeningResults() {
    var st = SectionState.listening;
    var s = st.session;
    if (!s || !s.result) return renderListeningList();
    var r = s.result;
    var meta = {
      title: T('test.completed'), subtitle: s.test.title,
      extraStats: [
        { label: T('test.timeSpent'), value: formatTime(s.durationSec) },
        { label: T('test.correctCount'), value: r.correct + ' / ' + r.total }
      ]
    };
    return '<div class="test-session">' +
      '<section class="section-head">' +
        '<span class="icon" aria-hidden="true">' + icon('listening') + '</span>' +
        '<h1>' + T('test.resultsTitle') + '</h1>' +
      '</section>' +
      scoreSummaryHtml(r, meta) +
      '<section class="card">' +
        '<div class="card-head">' +
          '<h2>' + T('test.review') + '</h2>' +
          '<div class="session-actions">' +
            '<button class="btn btn-outline" type="button" data-listening-back>' +
              icon('back') + ' ' + T('test.backToList') + '</button>' +
            '<button class="btn btn-accent" type="button" data-listening-retake>' +
              T('test.retake') + '</button>' +
          '</div>' +
        '</div>' +
        reviewHtml(s.test.questions, s.answers, r.results) +
      '</section>' +
    '</div>';
  }

  function startListening(testId) {
    var t = findListening(testId);
    if (!t) return;
    SectionState.listening = {
      mode: 'test', activeId: testId, pendingResume: null, _tts: null,
      session: {
        test: t, answers: {},
        remaining: t.duration,
        startedAt: Date.now(), durationSec: 0
      },
      timer: null
    };
    renderRoute(currentRoute, true);
  }

  function saveListeningSession() {
    var st = SectionState.listening;
    if (!st || st.mode !== 'test' || !st.session) return;
    global.Storage.saveSession('listening', {
      testId: st.activeId,
      answers: st.session.answers,
      remaining: st.session.remaining,
      startedAt: st.session.startedAt,
      durationSec: st.session.durationSec || 0
    });
  }

  function restoreListeningSession(saved) {
    if (!saved || !saved.testId) return false;
    var t = findListening(saved.testId);
    if (!t) return false;
    var now = Date.now();
    var elapsedSinceSave = Math.floor((now - (saved.timestamp || now)) / 1000);
    var newRemaining = (saved.remaining || 0) - elapsedSinceSave;
    if (newRemaining <= 0) return false;

    SectionState.listening = {
      mode: 'test', activeId: saved.testId, pendingResume: null, _tts: null,
      session: {
        test: t,
        answers: saved.answers || {},
        remaining: newRemaining,
        startedAt: saved.startedAt || now,
        durationSec: Math.floor((now - (saved.startedAt || now)) / 1000)
      },
      timer: null
    };
    return true;
  }

  function startListeningTimer() {
    var st = SectionState.listening;
    if (!st || !st.session) return;
    if (st.timer) return;
    var prevRemaining = st.session.remaining;
    st.timer = global.TestEngine.createTimer(
      st.session.remaining,
      function (remaining) {
        st.session.remaining = remaining;
        var tEl = el('testTimer');
        if (tEl) {
          var valEl = tEl.querySelector('.timer-value');
          if (valEl) valEl.textContent = formatTime(remaining);
          if (remaining <= 60) tEl.parentNode.classList.add('is-urgent');
        }
        checkTimerAnnouncements(remaining, prevRemaining);
        prevRemaining = remaining;
        saveListeningSession();
      },
      function () { submitListening(true); }
    );
    st.timer.start();
  }

  function submitListening(auto) {
    var st = SectionState.listening;
    if (!st || st.mode !== 'test' || !st.session) return;
    if (st.timer) { st.timer.stop(); st.timer = null; }
    if (st._tts) { try { st._tts.stop(); } catch (e) {} st._tts = null; }
    if (st.session.remaining <= 0 && !auto) toast(T('test.timeUp'));

    var elapsed = Math.min(st.session.test.duration,
      Math.round((Date.now() - st.session.startedAt) / 1000));
    st.session.durationSec = elapsed;

    var result = global.TestEngine.score(st.session.test.questions, st.session.answers);
    st.session.result = result;

    saveTestActivity({
      section: 'listening', title: st.session.test.title,
      correct: result.correct, total: result.total,
      percent: result.percent, durationSec: elapsed
    });

    global.Storage.clearSession('listening');

    st.mode = 'results';
    if (auto) toast(T('test.autoSubmitted'), 'success');
    announceResults(result);
    renderRoute(currentRoute, true);
  }

  function bindListening() {
    var st = SectionState.listening;
    var view = el('view');
    if (!view) return;

    if (st.mode === 'list') {
      addViewListener(view, 'click', function (e) {
        var btn = e.target.closest('[data-listening-start]');
        if (btn) { startListening(btn.getAttribute('data-listening-start')); return; }
      });
      return;
    }

    if (st.mode === 'test') {
      if (!st.timer) startListeningTimer();
      addViewListener(view, 'change', function (e) {
        if (e.target.type === 'radio' && e.target.name && e.target.name.indexOf('q_') === 0) {
          st.session.answers[e.target.name.slice(2)] = e.target.value;
          saveListeningSession();
        }
      });
      addViewListener(view, 'input', function (e) {
        if (e.target.classList && e.target.classList.contains('blank-input')) {
          st.session.answers[e.target.name.slice(2)] = e.target.value;
          saveListeningSession();
        }
      });
      addViewListener(view, 'click', function (e) {
        if (e.target.closest('[data-listening-submit]')) {
          if (!global.confirm(T('test.submitConfirm'))) return;
          submitListening(false);
          return;
        }
        if (e.target.closest('[data-listening-back]')) {
          if (st.timer) { st.timer.stop(); st.timer = null; }
          if (st._tts) { try { st._tts.stop(); } catch (err) {} st._tts = null; }
          global.Storage.clearSession('listening');
          resetSectionState('listening');
          renderRoute(currentRoute, true);
          return;
        }
        if (e.target.closest('#listenPlayBtn')) { playListeningAudio(e.target.closest('#listenPlayBtn')); return; }
        if (e.target.closest('#transcriptToggleBtn')) { toggleTranscript(); return; }
      });
      return;
    }

    if (st.mode === 'results') {
      addViewListener(view, 'click', function (e) {
        if (e.target.closest('[data-listening-back]')) {
          resetSectionState('listening');
          renderRoute(currentRoute, true);
          return;
        }
        if (e.target.closest('[data-listening-retake]')) {
          var id = st.activeId;
          resetSectionState('listening');
          startListening(id);
          return;
        }
      });
    }
  }

  function playListeningAudio(btn) {
    var st = SectionState.listening;
    if (!st || !st.session || !st.session.test) return;
    var label = el('listenPlayLabel');
    if (st._tts && btn.classList.contains('is-playing')) {
      st._tts.stop(); st._tts = null;
      btn.classList.remove('is-playing');
      var svg = btn.querySelector('svg');
      if (svg) svg.outerHTML = icon('play');
      if (label) label.textContent = T('listening.playAudio');
      return;
    }
    st._tts = global.TestEngine.speak(st.session.test.transcript, function (state) {
      if (state === 'playing') {
        btn.classList.add('is-playing');
        var svg2 = btn.querySelector('svg');
        if (svg2) svg2.outerHTML = icon('stop');
        if (label) label.textContent = T('listening.playing');
      } else if (state === 'ended' || state === 'error') {
        btn.classList.remove('is-playing');
        var svg3 = btn.querySelector('svg');
        if (svg3) svg3.outerHTML = icon('play');
        if (label) label.textContent = T('listening.playAudio');
        if (state === 'error') toast(T('listening.noTts'));
      } else if (state === 'unsupported') {
        toast(T('listening.noTts'), 'error');
        var body = el('transcriptBody');
        if (body) body.hidden = false;
      }
    });
  }

  function toggleTranscript() {
    var body = el('transcriptBody');
    var label = el('transcriptToggleLabel');
    if (!body) return;
    var hidden = body.hidden;
    body.hidden = !hidden;
    if (label) label.textContent = hidden ? T('listening.hideTranscript') : T('listening.showTranscript');
  }

  /* =====================================================================
     16. READING
     ===================================================================== */
  function findReading(id) {
    return (DATA.reading || []).filter(function (x) { return x.id === id; })[0] || null;
  }

  function renderReading() {
    var st = SectionState.reading;
    if (st.mode === 'list') return renderReadingList();
    if (st.mode === 'test') return renderReadingTest();
    if (st.mode === 'results') return renderReadingResults();
    return renderReadingList();
  }

  function renderReadingList() {
    var tests = DATA.reading || [];
    var cards = tests.map(function (t) {
      return '<article class="test-card">' +
        '<h3 class="test-card-title">' + esc(t.title) + '</h3>' +
        '<p class="test-card-sub">' + T('reading.passage') + ' · ' + t.questions.length + ' ' + T('test.questions') + '</p>' +
        '<div class="test-card-meta">' +
          '<span>' + icon('clock') + ' ' + Math.round(t.duration / 60) + ' ' + T('unit.min') + '</span>' +
        '</div>' +
        '<div class="test-card-actions">' +
          '<button class="btn btn-accent" type="button" data-reading-start="' + esc(t.id) + '">' +
            icon('play') + ' ' + T('test.start') +
          '</button>' +
        '</div>' +
      '</article>';
    }).join('');
    return '<section class="section-head">' +
      '<span class="icon" aria-hidden="true">' + icon('reading') + '</span>' +
      '<h1>' + T('reading.title') + '</h1>' +
    '</section>' +
    '<p class="section-desc">' + T('reading.desc') + '</p>' +
    resumeBanner('reading') +
    '<section class="test-list">' + cards + '</section>';
  }

  function renderReadingTest() {
    var st = SectionState.reading;
    var s = st.session;
    if (!s || !s.test) return renderReadingList();
    var t = s.test;
    var passageHtml = '';
    String(t.passage || '').split(/\n\n+/).forEach(function (p) {
      passageHtml += '<p>' + esc(p) + '</p>';
    });
    var questionsHtml = global.TestEngine.renderQuestions(t.questions, s.answers, {});
    return '<div class="test-session">' +
      sessionHeader({
        title: t.title, sub: T('reading.passage'),
        timerId: 'testTimer', remaining: s.remaining, urgent: s.remaining <= 60,
        actionsHtml:
          '<button class="btn btn-outline" type="button" data-reading-back>' +
            icon('back') + ' ' + T('test.back') + '</button>' +
          '<button class="btn btn-accent" type="button" data-reading-submit>' +
            T('test.submit') + '</button>'
      }) +
      '<section class="passage">' +
        '<h2>' + T('reading.passage') + '</h2>' +
        '<div class="passage-body">' + passageHtml + '</div>' +
      '</section>' +
      '<section class="questions-wrap">' + questionsHtml + '</section>' +
    '</div>';
  }

  function renderReadingResults() {
    var st = SectionState.reading;
    var s = st.session;
    if (!s || !s.result) return renderReadingList();
    var r = s.result;
    var meta = {
      title: T('test.completed'), subtitle: s.test.title,
      extraStats: [
        { label: T('test.timeSpent'), value: formatTime(s.durationSec) },
        { label: T('test.correctCount'), value: r.correct + ' / ' + r.total }
      ]
    };
    return '<div class="test-session">' +
      '<section class="section-head">' +
        '<span class="icon" aria-hidden="true">' + icon('reading') + '</span>' +
        '<h1>' + T('test.resultsTitle') + '</h1>' +
      '</section>' +
      scoreSummaryHtml(r, meta) +
      '<section class="card">' +
        '<div class="card-head">' +
          '<h2>' + T('test.review') + '</h2>' +
          '<div class="session-actions">' +
            '<button class="btn btn-outline" type="button" data-reading-back>' +
              icon('back') + ' ' + T('test.backToList') + '</button>' +
            '<button class="btn btn-accent" type="button" data-reading-retake>' +
              T('test.retake') + '</button>' +
          '</div>' +
        '</div>' +
        reviewHtml(s.test.questions, s.answers, r.results) +
      '</section>' +
    '</div>';
  }

  function startReading(testId) {
    var t = findReading(testId);
    if (!t) return;
    SectionState.reading = {
      mode: 'test', activeId: testId, pendingResume: null, _tts: null,
      session: {
        test: t, answers: {},
        remaining: t.duration,
        startedAt: Date.now(), durationSec: 0
      },
      timer: null
    };
    renderRoute(currentRoute, true);
  }

  function saveReadingSession() {
    var st = SectionState.reading;
    if (!st || st.mode !== 'test' || !st.session) return;
    global.Storage.saveSession('reading', {
      testId: st.activeId,
      answers: st.session.answers,
      remaining: st.session.remaining,
      startedAt: st.session.startedAt,
      durationSec: st.session.durationSec || 0
    });
  }

  function restoreReadingSession(saved) {
    if (!saved || !saved.testId) return false;
    var t = findReading(saved.testId);
    if (!t) return false;
    var now = Date.now();
    var elapsedSinceSave = Math.floor((now - (saved.timestamp || now)) / 1000);
    var newRemaining = (saved.remaining || 0) - elapsedSinceSave;
    if (newRemaining <= 0) return false;

    SectionState.reading = {
      mode: 'test', activeId: saved.testId, pendingResume: null, _tts: null,
      session: {
        test: t,
        answers: saved.answers || {},
        remaining: newRemaining,
        startedAt: saved.startedAt || now,
        durationSec: Math.floor((now - (saved.startedAt || now)) / 1000)
      },
      timer: null
    };
    return true;
  }

  function startReadingTimer() {
    var st = SectionState.reading;
    if (!st || !st.session) return;
    if (st.timer) return;
    var prevRemaining = st.session.remaining;
    st.timer = global.TestEngine.createTimer(
      st.session.remaining,
      function (remaining) {
        st.session.remaining = remaining;
        var tEl = el('testTimer');
        if (tEl) {
          var valEl = tEl.querySelector('.timer-value');
          if (valEl) valEl.textContent = formatTime(remaining);
          if (remaining <= 60) tEl.parentNode.classList.add('is-urgent');
        }
        checkTimerAnnouncements(remaining, prevRemaining);
        prevRemaining = remaining;
        saveReadingSession();
      },
      function () { submitReading(true); }
    );
    st.timer.start();
  }

  function submitReading(auto) {
    var st = SectionState.reading;
    if (!st || st.mode !== 'test' || !st.session) return;
    if (st.timer) { st.timer.stop(); st.timer = null; }
    var elapsed = Math.min(st.session.test.duration,
      Math.round((Date.now() - st.session.startedAt) / 1000));
    st.session.durationSec = elapsed;
    var result = global.TestEngine.score(st.session.test.questions, st.session.answers);
    st.session.result = result;
    saveTestActivity({
      section: 'reading', title: st.session.test.title,
      correct: result.correct, total: result.total,
      percent: result.percent, durationSec: elapsed
    });
    global.Storage.clearSession('reading');
    st.mode = 'results';
    if (auto) toast(T('test.autoSubmitted'), 'success');
    announceResults(result);
    renderRoute(currentRoute, true);
  }

  function bindReading() {
    var st = SectionState.reading;
    var view = el('view');
    if (!view) return;

    if (st.mode === 'list') {
      addViewListener(view, 'click', function (e) {
        var btn = e.target.closest('[data-reading-start]');
        if (btn) { startReading(btn.getAttribute('data-reading-start')); return; }
      });
      return;
    }
    if (st.mode === 'test') {
      if (!st.timer) startReadingTimer();
      addViewListener(view, 'change', function (e) {
        if (e.target.type === 'radio' && e.target.name && e.target.name.indexOf('q_') === 0) {
          st.session.answers[e.target.name.slice(2)] = e.target.value;
          saveReadingSession();
        }
      });
      addViewListener(view, 'input', function (e) {
        if (e.target.classList && e.target.classList.contains('blank-input')) {
          st.session.answers[e.target.name.slice(2)] = e.target.value;
          saveReadingSession();
        }
      });
      addViewListener(view, 'click', function (e) {
        if (e.target.closest('[data-reading-submit]')) {
          if (!global.confirm(T('test.submitConfirm'))) return;
          submitReading(false);
          return;
        }
        if (e.target.closest('[data-reading-back]')) {
          if (st.timer) { st.timer.stop(); st.timer = null; }
          global.Storage.clearSession('reading');
          resetSectionState('reading');
          renderRoute(currentRoute, true);
          return;
        }
      });
      return;
    }
    if (st.mode === 'results') {
      addViewListener(view, 'click', function (e) {
        if (e.target.closest('[data-reading-back]')) {
          resetSectionState('reading');
          renderRoute(currentRoute, true);
          return;
        }
        if (e.target.closest('[data-reading-retake]')) {
          var id = st.activeId;
          resetSectionState('reading');
          startReading(id);
          return;
        }
      });
    }
  }

  /* =====================================================================
     17. WRITING
     ===================================================================== */
  function findWritingPrompt(task, id) {
    var arr = (DATA.writing && DATA.writing[task]) || [];
    return arr.filter(function (x) { return x.id === id; })[0] || null;
  }

  function renderWriting() {
    var st = SectionState.writing;
    if (st.mode === 'list') return renderWritingList();
    if (st.mode === 'edit') return renderWritingEditor();
    if (st.mode === 'done') return renderWritingDone();
    return renderWritingList();
  }

  function renderWritingList() {
    function cards(task, items, descKey) {
      return items.map(function (p) {
        return '<article class="test-card">' +
          '<h3 class="test-card-title">' + esc(p.title) + '</h3>' +
          '<p class="test-card-sub">' + T(descKey) + '</p>' +
          '<div class="test-card-meta">' +
            '<span>' + icon('clock') + ' ' + Math.round(p.duration / 60) + ' ' + T('unit.min') + '</span>' +
          '</div>' +
          '<div class="test-card-actions">' +
            '<button class="btn btn-accent" type="button" data-writing-start="' +
              esc(task) + ':' + esc(p.id) + '">' +
              icon('writing') + ' ' + T('test.start') + '</button>' +
          '</div>' +
        '</article>';
      }).join('');
    }
    var t1 = cards('task1', (DATA.writing && DATA.writing.task1) || [], 'writing.task1desc');
    var t2 = cards('task2', (DATA.writing && DATA.writing.task2) || [], 'writing.task2desc');
    return '<section class="section-head">' +
      '<span class="icon" aria-hidden="true">' + icon('writing') + '</span>' +
      '<h1>' + T('writing.title') + '</h1>' +
    '</section>' +
    '<p class="section-desc">' + T('writing.desc') + '</p>' +
    resumeBanner('writing') +
    '<h2>' + T('writing.task1') + '</h2>' +
    '<section class="test-list">' + t1 + '</section>' +
    '<h2>' + T('writing.task2') + '</h2>' +
    '<section class="test-list">' + t2 + '</section>';
  }

  function renderWritingEditor() {
    var st = SectionState.writing;
    var s = st.session;
    if (!s || !s.prompt) return renderWritingList();
    var promptBody = String(s.prompt.prompt || '').split('\n\n').join('\n');
    return '<div class="test-session">' +
      sessionHeader({
        title: T('writing.' + s.task) + ' · ' + s.prompt.title,
        sub: T('writing.promptLabel'),
        timerId: 'testTimer', remaining: s.remaining, urgent: s.remaining <= 60,
        actionsHtml:
          '<button class="btn btn-outline" type="button" data-writing-back>' +
            icon('back') + ' ' + T('writing.back') + '</button>' +
          '<button class="btn btn-accent" type="button" data-writing-submit>' +
            T('writing.submit') + '</button>'
      }) +
      '<section class="writing-prompt">' +
        '<h2>' + T('writing.promptLabel') + '</h2>' +
        '<div class="writing-prompt-body">' + esc(promptBody) + '</div>' +
      '</section>' +
      '<section class="editor-wrap">' +
        '<textarea class="editor" id="writingEditor" ' +
          'placeholder="' + esc(T('writing.placeholder')) + '" ' +
          'aria-label="' + esc(T('writing.editor')) + '"></textarea>' +
        '<div class="editor-footer">' +
          '<div class="word-counter" id="wordCounter">' +
            icon('list') + ' <strong>0</strong> ' + T('writing.words') +
            ' <span id="wordCounterMin">' + T('writing.minWords') + ': ' + s.minWords + '</span>' +
          '</div>' +
          '<div>' + T('writing.task' + (s.task === 'task1' ? '1' : '2')) + '</div>' +
        '</div>' +
      '</section>' +
      '<div class="disclaimer">' + T('writing.disclaimer') + '</div>' +
    '</div>';
  }

  function renderWritingDone() {
    var st = SectionState.writing;
    var s = st.session;
    if (!s) return renderWritingList();
    var checklistHtml = (s.prompt.checklist || []).map(function (line) {
      return '<li>' + esc(line) + '</li>';
    }).join('');
    return '<div class="test-session">' +
      '<section class="section-head">' +
        '<span class="icon" aria-hidden="true">' + icon('writing') + '</span>' +
        '<h1>' + T('writing.completed') + '</h1>' +
      '</section>' +
      '<section class="card">' +
        '<div class="card-head">' +
          '<h2>' + T('writing.' + s.task) + ' · ' + esc(s.prompt.title) + '</h2>' +
          '<div class="session-actions">' +
            '<button class="btn btn-outline" type="button" data-writing-back>' +
              icon('back') + ' ' + T('writing.back') + '</button>' +
          '</div>' +
        '</div>' +
        '<p class="card-sub">' + T('writing.completed') +
          ' ' + T('writing.words') + ': <strong>' + s.wordCount + '</strong>' +
          ' · ' + T('test.timeSpent') + ': ' + formatTime(s.durationSec) + '</p>' +
      '</section>' +
      '<section class="sample-answer">' +
        '<h3>' + icon('sparkles') + ' ' + T('writing.sampleAnswer') + '</h3>' +
        '<div class="sample-answer-body">' + esc(s.prompt.sample || '') + '</div>' +
      '</section>' +
      '<section class="card">' +
        '<div class="card-head"><h2>' + T('writing.selfAssess') + '</h2></div>' +
        '<ul class="checklist">' + checklistHtml + '</ul>' +
        '<div class="disclaimer" style="margin-top:14px">' + T('writing.disclaimer') + '</div>' +
      '</section>' +
    '</div>';
  }

  function startWriting(task, id) {
    var p = findWritingPrompt(task, id);
    if (!p) return;
    var minWords = task === 'task1' ? 150 : 250;
    SectionState.writing = {
      mode: 'edit', activeId: id, pendingResume: null, _tts: null,
      session: {
        task: task, prompt: p,
        remaining: p.duration, startedAt: Date.now(),
        durationSec: 0, wordCount: 0, text: '', minWords: minWords
      },
      timer: null, extra: null
    };
    renderRoute(currentRoute, true);
  }

  function saveWritingSession() {
    var st = SectionState.writing;
    if (!st || st.mode !== 'edit' || !st.session) return;
    global.Storage.saveSession('writing', {
      task: st.session.task,
      promptId: st.activeId,
      text: st.session.text || '',
      remaining: st.session.remaining,
      startedAt: st.session.startedAt,
      durationSec: st.session.durationSec || 0
    });
  }

  function restoreWritingSession(saved) {
    if (!saved || !saved.task || !saved.promptId) return false;
    var p = findWritingPrompt(saved.task, saved.promptId);
    if (!p) return false;
    var now = Date.now();
    var elapsedSinceSave = Math.floor((now - (saved.timestamp || now)) / 1000);
    var newRemaining = (saved.remaining || 0) - elapsedSinceSave;
    if (newRemaining <= 0) return false;

    var minWords = saved.task === 'task1' ? 150 : 250;
    var text = saved.text || '';
    var wc = countWords(text);

    SectionState.writing = {
      mode: 'edit', activeId: saved.promptId, pendingResume: null, _tts: null,
      session: {
        task: saved.task, prompt: p,
        remaining: newRemaining,
        startedAt: saved.startedAt || now,
        durationSec: Math.floor((now - (saved.startedAt || now)) / 1000),
        wordCount: wc, text: text, minWords: minWords
      },
      timer: null, extra: null
    };
    return true;
  }

  function startWritingTimer() {
    var st = SectionState.writing;
    if (!st || !st.session) return;
    if (st.timer) return;
    var prevRemaining = st.session.remaining;
    st.timer = global.TestEngine.createTimer(
      st.session.remaining,
      function (remaining) {
        st.session.remaining = remaining;
        var tEl = el('testTimer');
        if (tEl) {
          var valEl = tEl.querySelector('.timer-value');
          if (valEl) valEl.textContent = formatTime(remaining);
          if (remaining <= 60) tEl.parentNode.classList.add('is-urgent');
        }
        checkTimerAnnouncements(remaining, prevRemaining);
        prevRemaining = remaining;
        saveWritingSession();
      },
      function () { submitWriting(true); }
    );
    st.timer.start();
  }

  function countWords(text) {
    var trimmed = String(text || '').trim();
    if (!trimmed) return 0;
    return trimmed.split(/\s+/).length;
  }

  function submitWriting(auto) {
    var st = SectionState.writing;
    if (!st || st.mode !== 'edit' || !st.session) return;
    if (st.timer) { st.timer.stop(); st.timer = null; }
    var editor = el('writingEditor');
    var text = editor ? editor.value : (st.session.text || '');
    var wc = countWords(text);
    var elapsed = Math.min(st.session.prompt.duration,
      Math.round((Date.now() - st.session.startedAt) / 1000));
    st.session.text = text;
    st.session.wordCount = wc;
    st.session.durationSec = elapsed;

    try {
      global.Storage.recordActivity({
        type: 'writing', section: 'writing',
        title: st.session.task.toUpperCase() + ' · ' + st.session.prompt.title,
        score: null, maxScore: null, percent: null,
        durationSec: elapsed
      });
    } catch (e) {}

    global.Storage.clearSession('writing');
    st.mode = 'done';
    toast(T('writing.savedToast'), 'success');
    renderRoute(currentRoute, true);
  }

  function bindWriting() {
    var st = SectionState.writing;
    var view = el('view');
    if (!view) return;

    if (st.mode === 'list') {
      addViewListener(view, 'click', function (e) {
        var btn = e.target.closest('[data-writing-start]');
        if (!btn) return;
        var parts = btn.getAttribute('data-writing-start').split(':');
        startWriting(parts[0], parts[1]);
      });
      return;
    }
    if (st.mode === 'edit') {
      if (!st.timer) startWritingTimer();
      var editor = el('writingEditor');
      if (editor) {
        if (st.session.text) editor.value = st.session.text;
        updateWordCount(st, editor.value);
      }
      addViewListener(view, 'input', function (e) {
        if (e.target && e.target.id === 'writingEditor') {
          updateWordCount(st, e.target.value);
        }
      });
      addViewListener(view, 'click', function (e) {
        if (e.target.closest('[data-writing-submit]')) { submitWriting(false); return; }
        if (e.target.closest('[data-writing-back]')) {
          if (!global.confirm(T('test.submitConfirm'))) return;
          if (st.timer) { st.timer.stop(); st.timer = null; }
          global.Storage.clearSession('writing');
          resetSectionState('writing');
          renderRoute(currentRoute, true);
          return;
        }
      });
      return;
    }
    if (st.mode === 'done') {
      addViewListener(view, 'click', function (e) {
        if (e.target.closest('[data-writing-back]')) {
          resetSectionState('writing');
          renderRoute(currentRoute, true);
        }
      });
    }
  }

  function updateWordCount(st, text) {
    var wc = countWords(text);
    st.session.text = text;
    st.session.wordCount = wc;
    var counter = el('wordCounter');
    if (!counter) return;
    var strong = counter.querySelector('strong');
    if (strong) strong.textContent = wc;
    counter.classList.toggle('is-met', wc >= st.session.minWords);
  }

  /* =====================================================================
     18. SPEAKING
     ===================================================================== */
  function renderSpeaking() {
    var st = SectionState.speaking;
    var part = (st.extra && st.extra.part) ? st.extra.part : 'part1';
    var currentQuestion = (st.extra && st.extra.question) ? st.extra.question : null;
    var timerState = (st.extra && st.extra.timer) ? st.extra.timer : null;

    var tabs = ['part1', 'part2', 'part3'].map(function (p) {
      return '<button class="speaking-tab' + (part === p ? ' is-active' : '') + '" ' +
             'type="button" data-speaking-tab="' + p + '">' + T('speaking.' + p) + '</button>';
    }).join('');

    var contentHtml = !currentQuestion
      ? emptyState('mic', T('speaking.' + part), T('speaking.tapForQuestion'))
      : renderSpeakingQuestion(part, currentQuestion, timerState);

    var recorderSupported = !!(global.navigator && global.navigator.mediaDevices &&
      global.navigator.mediaDevices.getUserMedia && global.MediaRecorder);

    return '<section class="section-head">' +
      '<span class="icon" aria-hidden="true">' + icon('speaking') + '</span>' +
      '<h1>' + T('speaking.title') + '</h1>' +
    '</section>' +
    '<p class="section-desc">' + T('speaking.desc') + '</p>' +
    '<div class="speaking-tabs">' + tabs + '</div>' +
    '<div class="speaking-card">' +
      contentHtml +
      '<div class="speaking-controls">' +
        '<button class="btn btn-accent" type="button" data-speaking-new>' +
          icon('sparkles') + ' ' + T('speaking.newQuestion') + '</button>' +
        (recorderSupported
          ? '<button class="btn btn-outline" type="button" id="speakingRecordBtn">' +
              icon('mic') + ' <span id="speakingRecordLabel">' + T('speaking.record') + '</span></button>'
          : '') +
      '</div>' +
      (recorderSupported ? '' : '<p class="empty-text" style="margin-top:10px">' + T('speaking.noRecorder') + '</p>') +
      '<div id="speakingAudioHost"></div>' +
    '</div>' +
    (currentQuestion && currentQuestion.sample
      ? '<section class="sample-answer">' +
          '<h3>' + icon('sparkles') + ' ' + T('speaking.sampleAnswer') + '</h3>' +
          '<div class="sample-answer-body">' + esc(currentQuestion.sample) + '</div>' +
        '</section>'
      : '') +
    '<section class="card">' +
      '<div class="card-head"><h2>' + T('speaking.guidance') + '</h2></div>' +
      '<p class="card-sub">' + T('speaking.guidanceText') + '</p>' +
    '</section>';
  }

  function renderSpeakingQuestion(part, q, timerState) {
    if (part === 'part2') {
      var points = (q.points || []).map(function (p) { return '<li>' + esc(p) + '</li>'; }).join('');
      return '<p class="speaking-topic">' + esc(q.topic) + '</p>' +
        (points ? '<ul class="speaking-points">' + points + '</ul>' : '') +
        (q.ending ? '<p class="speaking-points" style="color:var(--text)">' + esc(q.ending) + '</p>' : '') +
        (timerState
          ? '<div class="timer">' + icon('clock') +
              '<span id="speakingTimerValue">' + formatTime(timerState.remaining) + '</span> ' +
              esc(timerState.label) + '</div>' +
            '<div class="speaking-controls">' +
              (timerState.phase === 'prep'
                ? '<button class="btn btn-accent" type="button" data-speaking-start-speaking>' +
                    T('speaking.startSpeaking') + '</button>'
                : '') +
            '</div>'
          : '');
    }
    return '<p class="speaking-topic">' + esc(q.q) + '</p>';
  }

  function bindSpeaking() {
    var st = SectionState.speaking;
    var view = el('view');
    if (!view) return;
    if (!st.extra) st.extra = { part: 'part1', question: null, timer: null, recording: null };

    addViewListener(view, 'click', function (e) {
      var tabBtn = e.target.closest('[data-speaking-tab]');
      if (tabBtn) {
        var newPart = tabBtn.getAttribute('data-speaking-tab');
        if (st.extra.timer) { try { st.extra.timer.stop(); } catch (_) {} st.extra.timer = null; }
        st.extra.part = newPart;
        st.extra.question = null;
        st.extra.timerStarted = false;
        renderRoute(currentRoute, true);
        return;
      }
      if (e.target.closest('[data-speaking-new]')) { pickNewSpeakingQuestion(); return; }
      if (e.target.closest('[data-speaking-start-speaking]')) { startSpeakingTimer(); return; }
      if (e.target.closest('#speakingRecordBtn')) toggleRecording();
    });

    if (st.extra.part === 'part2' && st.extra.question && !st.extra.timer && !st.extra.timerStarted) {
      startSpeakingPrepTimer();
      st.extra.timerStarted = true;
    }
  }

  function pickNewSpeakingQuestion() {
    var st = SectionState.speaking;
    var part = st.extra.part;
    var list = (DATA.speaking && DATA.speaking[part]) || [];
    if (!list.length) return;
    var candidates = list.filter(function (q) { return q !== st.extra.question; });
    if (!candidates.length) candidates = list;
    var pick = candidates[Math.floor(Math.random() * candidates.length)];
    if (st.extra.timer) { try { st.extra.timer.stop(); } catch (_) {} }
    st.extra.question = pick;
    st.extra.timer = null;
    st.extra.timerStarted = false;
    renderRoute(currentRoute, true);
    if (part === 'part2') {
      startSpeakingPrepTimer();
      st.extra.timerStarted = true;
    }
  }

  function startSpeakingPrepTimer() {
    var st = SectionState.speaking;
    if (!st.extra || !st.extra.question) return;
    st.extra.timer = global.TestEngine.createTimer(
      60,
      function (remaining) {
        if (st.extra && st.extra.timer) {
          st.extra.timer.remaining = remaining;
          var elv = el('speakingTimerValue');
          if (elv) elv.textContent = formatTime(remaining);
        }
      },
      function () { startSpeakingTimer(); }
    );
    st.extra.timer.remaining = 60;
    st.extra.timer.label = T('speaking.prepTime');
    st.extra.timer.phase = 'prep';
    st.extra.timer.start();
  }

  function startSpeakingTimer() {
    var st = SectionState.speaking;
    if (!st.extra || !st.extra.question) return;
    if (st.extra.timer) { try { st.extra.timer.stop(); } catch (_) {} }
    st.extra.timer = global.TestEngine.createTimer(
      120,
      function (remaining) {
        if (st.extra && st.extra.timer) {
          st.extra.timer.remaining = remaining;
          var elv = el('speakingTimerValue');
          if (elv) elv.textContent = formatTime(remaining);
        }
      },
      function () {
        toast(T('speaking.speakTime') + ' — done!', 'success');
        var elv = el('speakingTimerValue');
        if (elv) elv.textContent = '0:00';
      }
    );
    st.extra.timer.remaining = 120;
    st.extra.timer.label = T('speaking.speakTime');
    st.extra.timer.phase = 'speak';
    st.extra.timer.start();
    renderRoute(currentRoute, true);
  }

  function toggleRecording() {
    var st = SectionState.speaking;
    if (!st.extra) st.extra = { part: 'part1', question: null, timer: null, recording: null };
    var label = el('speakingRecordLabel');
    var btn = el('speakingRecordBtn');
    if (st.extra.recording && st.extra.recording.isRecording) {
      st.extra.recording.stop();
      return;
    }
    if (!global.navigator.mediaDevices || !global.navigator.mediaDevices.getUserMedia) {
      toast(T('speaking.noRecorder'), 'error');
      return;
    }
    global.navigator.mediaDevices.getUserMedia({ audio: true })
      .then(function (stream) {
        var chunks = [];
        var recorder = new global.MediaRecorder(stream);
        recorder.ondataavailable = function (ev) { chunks.push(ev.data); };
        recorder.onstop = function () {
          stream.getTracks().forEach(function (tr) { tr.stop(); });
          var blob = new Blob(chunks, { type: recorder.mimeType || 'audio/webm' });
          var url = URL.createObjectURL(blob);
          var host = el('speakingAudioHost');
          if (host) host.innerHTML = '<audio class="recording-audio" controls src="' + url + '"></audio>';
          if (btn) btn.classList.remove('is-playing');
          if (label) label.textContent = T('speaking.record');
          if (st.extra.recording) st.extra.recording.isRecording = false;
        };
        recorder.start();
        st.extra.recording = { isRecording: true, stop: function () { try { recorder.stop(); } catch (_) {} } };
        if (label) label.textContent = T('speaking.stop');
      })
      .catch(function () { toast(T('speaking.permissionDenied'), 'error'); });
  }

  /* =====================================================================
     19. MOCK TESTS
     ===================================================================== */
  function findMock(id) {
    return (DATA.mock || []).filter(function (x) { return x.id === id; })[0] || null;
  }

  function collectMockQuestions(sections) {
    var all = [];
    (sections || []).forEach(function (sec) {
      var bundle = sec.type === 'listening' ? findListening(sec.refId) : findReading(sec.refId);
      if (!bundle) return;
      bundle.questions.forEach(function (q) {
        all.push(Object.assign({}, q, { _section: sec.type, _bundle: bundle }));
      });
    });
    return all;
  }

  function renderMock() {
    var st = SectionState.mock;
    if (st.mode === 'list') return renderMockList();
    if (st.mode === 'test') return renderMockTest();
    if (st.mode === 'results') return renderMockResults();
    return renderMockList();
  }

  function renderMockList() {
    var mocks = DATA.mock || [];
    var cards = mocks.map(function (m) {
      var sectionLabels = (m.sections || []).map(function (s) {
        return s.type === 'listening' ? T('mock.sectionListening') : T('mock.sectionReading');
      }).join(' + ');
      return '<article class="test-card">' +
        '<h3 class="test-card-title">' + esc(m.title) + '</h3>' +
        '<p class="test-card-sub">' + esc(m.description || '') + '</p>' +
        '<div class="test-card-meta">' +
          '<span>' + icon('clock') + ' ' + Math.round(m.duration / 60) + ' ' + T('unit.min') + '</span>' +
          '<span>' + icon('list') + ' ' + esc(sectionLabels) + '</span>' +
        '</div>' +
        '<div class="test-card-actions">' +
          '<button class="btn btn-accent" type="button" data-mock-start="' + esc(m.id) + '">' +
            icon('play') + ' ' + T('mock.start') + '</button>' +
        '</div>' +
      '</article>';
    }).join('');
    return '<section class="section-head">' +
      '<span class="icon" aria-hidden="true">' + icon('mock') + '</span>' +
      '<h1>' + T('mock.title') + '</h1>' +
    '</section>' +
    '<p class="section-desc">' + T('mock.desc') + '</p>' +
    '<div class="disclaimer">' + T('mock.intro') + '</div>' +
    resumeBanner('mock') +
    '<section class="test-list">' + cards + '</section>';
  }

  function renderMockSection(section, questions, answers) {
    var bundle = section.type === 'listening' ? findListening(section.refId) : findReading(section.refId);
    if (!bundle) return '';
    var head = '<div class="mock-section-head">' +
      '<span class="mock-part">' +
        (section.type === 'listening' ? T('mock.sectionListening') : T('mock.sectionReading')) +
      '</span>' +
      '<h2>' + esc(bundle.title) + '</h2>' +
    '</div>';
    var body = '';
    if (section.type === 'listening') {
      body = '<section class="passage">' +
        '<button class="transcript-toggle" type="button" data-mock-transcript="' + esc(section.refId) + '">' +
          icon('eye') + ' ' + T('listening.showTranscript') + '</button>' +
        '<div class="transcript-body" id="mockTranscript_' + esc(section.refId) + '" hidden>' +
          esc(bundle.transcript) + '</div>' +
      '</section>';
    } else {
      var passageHtml = '';
      String(bundle.passage || '').split(/\n\n+/).forEach(function (p) {
        passageHtml += '<p>' + esc(p) + '</p>';
      });
      body = '<section class="passage"><div class="passage-body">' + passageHtml + '</div></section>';
    }
    var questionsHtml = global.TestEngine.renderQuestions(questions, answers, {});
    return '<div class="mock-section">' + head + body + questionsHtml + '</div>';
  }

  function renderMockTest() {
    var st = SectionState.mock;
    var s = st.session;
    if (!s || !s.mock) return renderMockList();
    var sectionsHtml = (s.mock.sections || []).map(function (sec) {
      var qs = s.questions.filter(function (q) { return q._section === sec.type && q._bundle.id === sec.refId; });
      return renderMockSection(sec, qs, s.answers);
    }).join('');
    return '<div class="test-session">' +
      sessionHeader({
        title: s.mock.title, sub: T('mock.combinedLabel'),
        timerId: 'testTimer', remaining: s.remaining, urgent: s.remaining <= 60,
        actionsHtml:
          '<button class="btn btn-outline" type="button" data-mock-back>' +
            icon('back') + ' ' + T('test.back') + '</button>' +
          '<button class="btn btn-accent" type="button" data-mock-submit>' +
            T('mock.submit') + '</button>'
      }) +
      sectionsHtml +
    '</div>';
  }

  function renderMockResults() {
    var st = SectionState.mock;
    var s = st.session;
    if (!s || !s.result) return renderMockList();
    var r = s.result;
    var meta = {
      title: T('mock.results'), subtitle: s.mock.title,
      extraStats: [
        { label: T('test.timeSpent'), value: formatTime(s.durationSec) },
        { label: T('test.correctCount'), value: r.correct + ' / ' + r.total }
      ]
    };
    return '<div class="test-session">' +
      '<section class="section-head">' +
        '<span class="icon" aria-hidden="true">' + icon('mock') + '</span>' +
        '<h1>' + T('mock.results') + '</h1>' +
      '</section>' +
      scoreSummaryHtml(r, meta) +
      '<section class="card">' +
        '<div class="card-head">' +
          '<h2>' + T('test.review') + '</h2>' +
          '<div class="session-actions">' +
            '<button class="btn btn-outline" type="button" data-mock-back>' +
              icon('back') + ' ' + T('test.backToList') + '</button>' +
            '<button class="btn btn-accent" type="button" data-mock-retake>' +
              T('test.retake') + '</button>' +
          '</div>' +
        '</div>' +
        reviewHtml(s.questions, s.answers, r.results) +
      '</section>' +
    '</div>';
  }

  function startMock(mockId) {
    var m = findMock(mockId);
    if (!m) return;
    var questions = collectMockQuestions(m.sections || []);
    SectionState.mock = {
      mode: 'test', activeId: mockId, pendingResume: null, _tts: null,
      session: {
        mock: m, questions: questions, answers: {},
        remaining: m.duration, startedAt: Date.now(), durationSec: 0
      },
      timer: null
    };
    renderRoute(currentRoute, true);
  }

  function saveMockSession() {
    var st = SectionState.mock;
    if (!st || st.mode !== 'test' || !st.session) return;
    global.Storage.saveSession('mock', {
      mockId: st.activeId,
      answers: st.session.answers,
      remaining: st.session.remaining,
      startedAt: st.session.startedAt,
      durationSec: st.session.durationSec || 0
    });
  }

  function restoreMockSession(saved) {
    if (!saved || !saved.mockId) return false;
    var m = findMock(saved.mockId);
    if (!m) return false;
    var now = Date.now();
    var elapsedSinceSave = Math.floor((now - (saved.timestamp || now)) / 1000);
    var newRemaining = (saved.remaining || 0) - elapsedSinceSave;
    if (newRemaining <= 0) return false;

    var questions = collectMockQuestions(m.sections || []);
    SectionState.mock = {
      mode: 'test', activeId: saved.mockId, pendingResume: null, _tts: null,
      session: {
        mock: m, questions: questions,
        answers: saved.answers || {},
        remaining: newRemaining,
        startedAt: saved.startedAt || now,
        durationSec: Math.floor((now - (saved.startedAt || now)) / 1000)
      },
      timer: null
    };
    return true;
  }

  function startMockTimer() {
    var st = SectionState.mock;
    if (!st || !st.session) return;
    if (st.timer) return;
    var prevRemaining = st.session.remaining;
    st.timer = global.TestEngine.createTimer(
      st.session.remaining,
      function (remaining) {
        st.session.remaining = remaining;
        var tEl = el('testTimer');
        if (tEl) {
          var valEl = tEl.querySelector('.timer-value');
          if (valEl) valEl.textContent = formatTime(remaining);
          if (remaining <= 60) tEl.parentNode.classList.add('is-urgent');
        }
        checkTimerAnnouncements(remaining, prevRemaining);
        prevRemaining = remaining;
        saveMockSession();
      },
      function () { submitMock(true); }
    );
    st.timer.start();
  }

  function submitMock(auto) {
    var st = SectionState.mock;
    if (!st || st.mode !== 'test' || !st.session) return;
    if (st.timer) { st.timer.stop(); st.timer = null; }
    var elapsed = Math.min(st.session.mock.duration,
      Math.round((Date.now() - st.session.startedAt) / 1000));
    st.session.durationSec = elapsed;
    var result = global.TestEngine.score(st.session.questions, st.session.answers);
    st.session.result = result;
    try {
      global.Storage.recordTest({
        kind: 'mock', title: st.session.mock.title,
        score: result.correct, maxScore: result.total,
        percent: result.percent, durationSec: elapsed
      });
    } catch (e) {}
    global.Storage.clearSession('mock');
    st.mode = 'results';
    if (auto) toast(T('test.autoSubmitted'), 'success');
    announceResults(result);
    renderRoute(currentRoute, true);
  }

  function bindMock() {
    var st = SectionState.mock;
    var view = el('view');
    if (!view) return;

    if (st.mode === 'list') {
      addViewListener(view, 'click', function (e) {
        var btn = e.target.closest('[data-mock-start]');
        if (btn) { startMock(btn.getAttribute('data-mock-start')); return; }
      });
      return;
    }
    if (st.mode === 'test') {
      if (!st.timer) startMockTimer();
      addViewListener(view, 'change', function (e) {
        if (e.target.type === 'radio' && e.target.name && e.target.name.indexOf('q_') === 0) {
          st.session.answers[e.target.name.slice(2)] = e.target.value;
          saveMockSession();
        }
      });
      addViewListener(view, 'input', function (e) {
        if (e.target.classList && e.target.classList.contains('blank-input')) {
          st.session.answers[e.target.name.slice(2)] = e.target.value;
          saveMockSession();
        }
      });
      addViewListener(view, 'click', function (e) {
        if (e.target.closest('[data-mock-submit]')) {
          if (!global.confirm(T('mock.submitConfirm'))) return;
          submitMock(false);
          return;
        }
        if (e.target.closest('[data-mock-back]')) {
          if (!global.confirm(T('test.submitConfirm'))) return;
          if (st.timer) { st.timer.stop(); st.timer = null; }
          global.Storage.clearSession('mock');
          resetSectionState('mock');
          renderRoute(currentRoute, true);
          return;
        }
        var toggleBtn = e.target.closest('[data-mock-transcript]');
        if (toggleBtn) {
          var id = toggleBtn.getAttribute('data-mock-transcript');
          var body = el('mockTranscript_' + id);
          if (body) {
            body.hidden = !body.hidden;
            var labelSpan = toggleBtn.lastChild;
            if (labelSpan && labelSpan.nodeType === 3) {
              labelSpan.textContent = body.hidden
                ? T('listening.showTranscript') : T('listening.hideTranscript');
            }
          }
          return;
        }
      });
      return;
    }
    if (st.mode === 'results') {
      addViewListener(view, 'click', function (e) {
        if (e.target.closest('[data-mock-back]')) {
          resetSectionState('mock');
          renderRoute(currentRoute, true);
          return;
        }
        if (e.target.closest('[data-mock-retake]')) {
          var id = st.activeId;
          resetSectionState('mock');
          startMock(id);
          return;
        }
      });
    }
  }

  /* =====================================================================
     20. RESOURCES
     ===================================================================== */
  var RESOURCE_TABS = ['tips', 'vocab', 'grammar', 'plans', 'mistakes', 'practice'];

  function renderResources() {
    var st = SectionState.resources;
    var tab = (st.extra && st.extra.tab) || 'tips';
    var tabsHtml = RESOURCE_TABS.map(function (t) {
      return '<button class="resource-tab' + (t === tab ? ' is-active' : '') + '" ' +
             'type="button" data-resource-tab="' + t + '">' + T('resources.' + t) + '</button>';
    }).join('');
    return '<section class="section-head">' +
      '<span class="icon" aria-hidden="true">' + icon('resources') + '</span>' +
      '<h1>' + T('resources.title') + '</h1>' +
    '</section>' +
    '<p class="section-desc">' + T('resources.desc') + '</p>' +
    '<div class="resource-tabs">' + tabsHtml + '</div>' +
    '<div>' + renderResourceTab(tab) + '</div>';
  }

  function renderResourceTab(tab) {
    var R = DATA.resources || {};
    if (tab === 'tips') {
      var items = R.tips || [];
      return '<div class="resource-grid">' + items.map(function (it) {
        return '<article class="resource-card">' +
          '<h3>' + esc(it.title) + '</h3>' +
          '<div class="resource-card-body">' + esc(it.body) + '</div>' +
        '</article>';
      }).join('') + '</div>';
    }
    if (tab === 'vocab') {
      var topics = R.vocabulary || [];
      return '<div class="resource-grid">' + topics.map(function (tp) {
        var words = (tp.words || []).map(function (w) { return '<li>' + esc(w) + '</li>'; }).join('');
        return '<article class="resource-card">' +
          '<h3>' + esc(tp.topic) + '</h3>' +
          '<ul class="vocab-list">' + words + '</ul>' +
        '</article>';
      }).join('') + '</div>';
    }
    if (tab === 'grammar') {
      var grammar = R.grammar || [];
      return '<div class="resource-grid">' + grammar.map(function (g) {
        return '<article class="resource-card">' +
          '<h3>' + esc(g.topic) + '</h3>' +
          '<div class="resource-card-body">' + esc(g.body) + '</div>' +
        '</article>';
      }).join('') + '</div>';
    }
    if (tab === 'plans') {
      var plans = R.studyPlans || [];
      return '<div class="resource-grid">' + plans.map(function (pl) {
        var rows = (pl.schedule || []).map(function (row) {
          return '<li><strong>' + esc(row.week) + ' — ' + esc(row.focus) + '</strong>: ' +
            esc((row.tasks || []).join(' · ')) + '</li>';
        }).join('');
        return '<article class="resource-card">' +
          '<h3>' + esc(pl.title) + '</h3>' +
          '<ul class="vocab-list">' + rows + '</ul>' +
        '</article>';
      }).join('') + '</div>';
    }
    if (tab === 'mistakes') {
      var mistakes = R.commonMistakes || [];
      return '<div class="resource-grid">' + mistakes.map(function (m) {
        return '<article class="resource-card">' +
          '<h3>' + esc(m.title) + '</h3>' +
          '<div class="resource-card-body">' + esc(m.fix) + '</div>' +
        '</article>';
      }).join('') + '</div>';
    }
    if (tab === 'practice') {
      var links = R.practice || [];
      return '<div class="resource-grid">' + links.map(function (l) {
        var inner = '<h3>' + esc(l.label) + '</h3>' +
          '<div class="resource-card-body">' + esc(l.note || '') + '</div>';
        if (l.url) {
          return '<a class="resource-card" href="' + esc(l.url) + '" ' +
            'target="_blank" rel="noopener noreferrer">' + inner + '</a>';
        }
        return '<article class="resource-card">' + inner + '</article>';
      }).join('') + '</div>';
    }
    return '';
  }

  function bindResources() {
    var st = SectionState.resources;
    var view = el('view');
    if (!view) return;
    if (!st.extra) st.extra = { tab: 'tips' };
    addViewListener(view, 'click', function (e) {
      var btn = e.target.closest('[data-resource-tab]');
      if (!btn) return;
      st.extra.tab = btn.getAttribute('data-resource-tab');
      renderRoute(currentRoute, true);
    });
  }

  /* =====================================================================
     21. Router
     ===================================================================== */
  var ROUTES = ['dashboard', 'listening', 'reading', 'writing',
                'speaking', 'mock', 'resources', 'progress'];

  var VIEWS = {
    dashboard: viewDashboard,
    progress: viewProgress,
    listening: renderListening,
    reading: renderReading,
    writing: renderWriting,
    speaking: renderSpeaking,
    mock: renderMock,
    resources: renderResources
  };

  var BINDERS = {
    progress: bindProgress,
    listening: bindListening,
    reading: bindReading,
    writing: bindWriting,
    speaking: bindSpeaking,
    mock: bindMock,
    resources: bindResources
  };

  var currentRoute = 'dashboard';

  function currentHashRoute() {
    var raw = (global.location.hash || '').replace(/^#\/?/, '');
    return ROUTES.indexOf(raw) !== -1 ? raw : 'dashboard';
  }

  function setActiveNav(route) {
    each(doc.querySelectorAll('.nav-item'), function (item) {
      var active = item.getAttribute('data-route') === route;
      item.classList.toggle('is-active', active);
      if (active) item.setAttribute('aria-current', 'page');
      else item.removeAttribute('aria-current');
    });
  }

  function updateDocumentTitle(route) {
    doc.title = 'IELTS PREP — ' + T('nav.' + route);
  }

  function renderRoute(route, skipScroll) {
    if (ROUTES.indexOf(route) === -1) route = 'dashboard';
    var routeChanged = (route !== currentRoute);

    if (routeChanged) {
      var oldState = SectionState[currentRoute];
      if (oldState) {
        if (oldState.timer) { try { oldState.timer.stop(); } catch (e) {} oldState.timer = null; }
        if (oldState._tts) { try { oldState._tts.stop(); } catch (e) {} oldState._tts = null; }
      }
      if (SectionState[route]) {
        resetSectionState(route);
        var saved = global.Storage.getSession(route);
        if (saved) {
          if (global.Storage.isSessionStale(saved)) {
            global.Storage.clearSession(route);
          } else {
            SectionState[route].pendingResume = saved;
          }
        }
      }
    }

    currentRoute = route;
    var view = el('view');
    if (!view) return;

    clearViewListeners();

    var renderer = VIEWS[route] || viewDashboard;
    view.innerHTML = renderer();

    global.Language.apply(view);

    view.classList.remove('view-enter');
    void view.offsetWidth;
    view.classList.add('view-enter');

    setActiveNav(route);
    updateDocumentTitle(route);

    var binder = BINDERS[route];
    if (typeof binder === 'function') binder();

    if (routeChanged && global.A11y) {
      global.A11y.focusHeading(view);
    }

    if (!skipScroll) global.scrollTo(0, 0);
    closeSidebar();
  }

  function handleHashChange() { renderRoute(currentHashRoute()); }

  /* =====================================================================
     22. Global bindings
     ===================================================================== */
  function bindEvents() {
    var menuBtn = el('menuBtn');
    var backdrop = el('sidebarBackdrop');
    var themeBtn = el('themeBtn');
    var langBtn = el('langBtn');

    if (menuBtn) {
      menuBtn.addEventListener('click', function () {
        var sidebar = el('sidebar');
        if (sidebar && sidebar.classList.contains('is-open')) closeSidebar();
        else openSidebar();
      });
    }
    if (backdrop) backdrop.addEventListener('click', closeSidebar);
    doc.addEventListener('keydown', function (evt) {
      if (evt.key === 'Escape') closeSidebar();
    });
    if (themeBtn) themeBtn.addEventListener('click', toggleTheme);
    if (langBtn) langBtn.addEventListener('click', toggleLanguage);
    global.addEventListener('hashchange', handleHashChange);

    doc.addEventListener('languagechange', function () {
      updateLanguageButton();
      applyTheme(doc.documentElement.getAttribute('data-theme'));
      renderRoute(currentRoute, true);
    });

    global.addEventListener('resize', function () {
      if (global.innerWidth > 960) closeSidebar();
    }, { passive: true });

    var view = el('view');
    if (view) {
      view.addEventListener('click', function (e) {
        var resumeBtn = e.target.closest('[data-session-resume]');
        if (resumeBtn) {
          handleSessionResume(resumeBtn.getAttribute('data-session-resume'));
          return;
        }
        var discardBtn = e.target.closest('[data-session-discard]');
        if (discardBtn) {
          handleSessionDiscard(discardBtn.getAttribute('data-session-discard'));
          return;
        }
      });
    }
  }

  /* =====================================================================
     23. Bootstrap
     ===================================================================== */
  function init() {
    global.Language.init();
    var settings = global.Storage.getSettings();
    applyTheme(settings.theme);
    updateLanguageButton();
    bindEvents();
    if (!global.location.hash) global.location.hash = '#/dashboard';
    renderRoute(currentHashRoute());
  }

  if (doc.readyState === 'loading') doc.addEventListener('DOMContentLoaded', init);
  else init();

  global.IELTSPrep = {
    renderRoute: renderRoute,
    getCurrentRoute: function () { return currentRoute; },
    toast: toast,
    icon: icon,
    computeStats: computeStats
  };

})(window);