/* ==========================================================================
   IELTS PREP — a11y.js
   Screen-reader announcements and focus helpers.
   ========================================================================== */
(function (global) {
  'use strict';

  var doc = global.document;
  var announceTimer = null;

  function announce(message) {
    var el = doc.getElementById('a11yAnnouncer');
    if (!el) return;
    el.textContent = '';
    if (announceTimer) global.clearTimeout(announceTimer);
    announceTimer = global.setTimeout(function () {
      el.textContent = String(message || '');
    }, 60);
  }

  function focusSafe(el) {
    if (!el || typeof el.focus !== 'function') return;
    try { el.focus({ preventScroll: true }); }
    catch (err) { try { el.focus(); } catch (e) {} }
  }

  function focusHeading(view) {
    if (!view) return;
    /* Do not steal focus if the user is already interacting inside the view */
    var active = doc.activeElement;
    if (active && view.contains(active)) return;
    if (active && (active.tagName === 'INPUT' || active.tagName === 'TEXTAREA')) return;

    var heading = view.querySelector('h1, h2');
    if (!heading) return;
    if (!heading.hasAttribute('tabindex')) heading.setAttribute('tabindex', '-1');
    focusSafe(heading);
  }

  global.A11y = {
    announce: announce,
    focusSafe: focusSafe,
    focusHeading: focusHeading
  };

})(window);