/* ==========================================================================
   IELTS PREP — storage.js
   Wrapper around LocalStorage with: memory fallback, schema versioning,
   session persistence, export/import, null-safe access.
   ========================================================================== */
(function (global) {
  'use strict';

  var PREFIX = 'ieltsPrep:';
  var CURRENT_PROGRESS_VERSION = 2;
  var memoryFallback = {};
  var persistent = false;

  try {
    var probe = PREFIX + '__probe__';
    global.localStorage.setItem(probe, '1');
    global.localStorage.removeItem(probe);
    persistent = true;
  } catch (err) { persistent = false; }

  function rawGet(key) {
    if (!persistent) {
      return Object.prototype.hasOwnProperty.call(memoryFallback, key) ? memoryFallback[key] : null;
    }
    try { return global.localStorage.getItem(PREFIX + key); } catch (err) { return null; }
  }
  function rawSet(key, value) {
    if (!persistent) { memoryFallback[key] = value; return true; }
    try { global.localStorage.setItem(PREFIX + key, value); return true; }
    catch (err) { memoryFallback[key] = value; return false; }
  }
  function rawRemove(key) {
    if (!persistent) { delete memoryFallback[key]; return; }
    try { global.localStorage.removeItem(PREFIX + key); } catch (err) {}
  }
  function uid(prefix) {
    return (prefix || 'id') + '_' + Date.now().toString(36) + '_' +
           Math.random().toString(36).slice(2, 8);
  }
  function isObj(v) { return v && typeof v === 'object' && !Array.isArray(v); }
  function isStr(v) { return typeof v === 'string' && v.length > 0; }

  /* ---- null-safe validation of stored progress records ---------------- */
  function validActivity(a) {
    return isObj(a) && isStr(a.at);
  }
  function validTest(t) {
    return isObj(t) && isStr(t.at);
  }
  function sanitizeProgress(data) {
    if (!isObj(data)) data = {};
    return {
      version: CURRENT_PROGRESS_VERSION,
      activities: Array.isArray(data.activities) ? data.activities.filter(validActivity).slice(-300) : [],
      tests: Array.isArray(data.tests) ? data.tests.filter(validTest).slice(-100) : [],
      createdAt: isStr(data.createdAt) ? data.createdAt : new Date().toISOString(),
      updatedAt: new Date().toISOString()
    };
  }

  var Storage = {

    isPersistent: function () { return persistent; },

    get: function (key, fallback) {
      var raw = rawGet(key);
      if (raw === null || raw === undefined) return fallback;
      try { return JSON.parse(raw); } catch (err) { return fallback; }
    },
    set: function (key, value) { return rawSet(key, JSON.stringify(value)); },
    remove: function (key) { rawRemove(key); },

    DEFAULT_SETTINGS: { language: 'en', theme: 'light', dailyGoalMinutes: 30 },

    getSettings: function () {
      var stored = Storage.get('settings', null);
      if (!isObj(stored)) stored = {};
      return {
        language: stored.language === 'ar' ? 'ar' : 'en',
        theme: stored.theme === 'dark' ? 'dark' : 'light',
        dailyGoalMinutes: typeof stored.dailyGoalMinutes === 'number'
          ? stored.dailyGoalMinutes : Storage.DEFAULT_SETTINGS.dailyGoalMinutes
      };
    },

    updateSettings: function (patch) {
      var next = Storage.getSettings();
      if (isObj(patch)) {
        Object.keys(patch).forEach(function (key) { next[key] = patch[key]; });
      }
      Storage.set('settings', next);
      return next;
    },

    emptyProgress: function () {
      var now = new Date().toISOString();
      return { version: CURRENT_PROGRESS_VERSION, activities: [], tests: [],
               createdAt: now, updatedAt: now };
    },

    getProgress: function () {
      var data = Storage.get('progress', null);
      if (!isObj(data)) return Storage.emptyProgress();
      /* Auto-migrate older versions */
      if (!data.version || data.version < CURRENT_PROGRESS_VERSION) {
        return sanitizeProgress(data);
      }
      /* Even for current-version data, guard against tampering/corruption */
      return sanitizeProgress(data);
    },

    saveProgress: function (progress) {
      var clean = sanitizeProgress(progress);
      Storage.set('progress', clean);
      return clean;
    },

    recordActivity: function (activity) {
      var data = Storage.getProgress();
      var entry = {
        id: uid('act'), type: 'exercise', section: 'general',
        title: '', score: null, maxScore: null, percent: null,
        durationSec: 0, at: new Date().toISOString()
      };
      if (isObj(activity)) {
        Object.keys(activity).forEach(function (k) { entry[k] = activity[k]; });
      }
      data.activities.push(entry);
      if (data.activities.length > 300) data.activities = data.activities.slice(-300);
      Storage.saveProgress(data);
      return entry;
    },

    recordTest: function (test) {
      var data = Storage.getProgress();
      var entry = {
        id: uid('test'), kind: 'mock', title: '',
        score: null, maxScore: null, percent: null,
        durationSec: 0, at: new Date().toISOString()
      };
      if (isObj(test)) {
        Object.keys(test).forEach(function (k) { entry[k] = test[k]; });
      }
      data.tests.push(entry);
      if (data.tests.length > 100) data.tests = data.tests.slice(-100);
      Storage.saveProgress(data);
      return entry;
    },

    resetProgress: function () {
      Storage.remove('progress');
      Storage.clearSession();
    },

    /* ---- Session persistence (in-progress tests) ---------------------- */

    saveSession: function (route, data) {
      var sessions = Storage.get('sessions', null);
      if (!isObj(sessions)) sessions = {};
      sessions[route] = {
        route: route,
        data: data,
        timestamp: Date.now()
      };
      Storage.set('sessions', sessions);
    },

    getSession: function (route) {
      var sessions = Storage.get('sessions', null);
      if (!isObj(sessions)) return null;
      return isObj(sessions[route]) ? sessions[route] : null;
    },

    clearSession: function (route) {
      var sessions = Storage.get('sessions', null);
      if (!isObj(sessions)) return;
      if (route) delete sessions[route];
      else sessions = {};
      if (Object.keys(sessions).length === 0) Storage.remove('sessions');
      else Storage.set('sessions', sessions);
    },

    isSessionStale: function (session, maxAgeMs) {
      if (!isObj(session) || typeof session.timestamp !== 'number') return true;
      var maxAge = (typeof maxAgeMs === 'number') ? maxAgeMs : (2 * 60 * 60 * 1000);
      return (Date.now() - session.timestamp) > maxAge;
    },

    /* ---- Export / Import ---------------------------------------------- */

    exportAll: function () {
      return {
        format: 'ielts-prep-backup',
        version: 1,
        exportedAt: new Date().toISOString(),
        settings: Storage.getSettings(),
        progress: Storage.getProgress()
      };
    },

    importAll: function (data) {
      if (!isObj(data)) throw new Error('Invalid backup file');
      if (data.format && data.format !== 'ielts-prep-backup') {
        throw new Error('Unsupported backup format');
      }
      if (isObj(data.settings)) {
        Storage.updateSettings({
          language: data.settings.language === 'ar' ? 'ar' : 'en',
          theme: data.settings.theme === 'dark' ? 'dark' : 'light',
          dailyGoalMinutes: typeof data.settings.dailyGoalMinutes === 'number'
            ? data.settings.dailyGoalMinutes : 30
        });
      }
      if (isObj(data.progress)) {
        Storage.saveProgress(data.progress);
      }
      return true;
    }
  };

  global.Storage = Storage;
})(window);