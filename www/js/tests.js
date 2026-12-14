/* ==========================================================================
   IELTS PREP — tests.js
   Timer, TTS, question rendering, answer checking, scoring.
   ========================================================================== */
(function (global) {
  'use strict';

  /* ---- Timer ----------------------------------------------------------- */
  function createTimer(durationSec, onTick, onEnd) {
    var remaining = Math.max(0, Math.round(durationSec));
    var intervalId = null, stopped = false, lastTick = Date.now();

    function tick() {
      if (stopped) return;
      var now = Date.now();
      var elapsed = Math.floor((now - lastTick) / 1000);
      if (elapsed > 0) {
        lastTick = now;
        remaining -= elapsed;
        if (remaining < 0) remaining = 0;
        if (typeof onTick === 'function') onTick(remaining);
        if (remaining <= 0) {
          stop();
          if (typeof onEnd === 'function') onEnd();
        }
      }
    }
    function start() {
      if (intervalId === null) {
        lastTick = Date.now();
        intervalId = global.setInterval(tick, 250);
      }
    }
    function stop() {
      stopped = true;
      if (intervalId !== null) {
        global.clearInterval(intervalId);
        intervalId = null;
      }
    }

    return {
      start: start, stop: stop,
      getRemaining: function () { return remaining; },
      isRunning: function () { return intervalId !== null; }
    };
  }

  /* ---- Text-to-speech -------------------------------------------------- */
  function speak(text, onState) {
    if (!('speechSynthesis' in global) || !global.SpeechSynthesisUtterance) {
      if (typeof onState === 'function') onState('unsupported');
      return { stop: function () {} };
    }
    try { global.speechSynthesis.cancel(); } catch (err) {}
    var utter = new global.SpeechSynthesisUtterance(text);
    utter.lang = 'en-US'; utter.rate = 0.94; utter.pitch = 1;
    utter.onstart = function () { if (onState) onState('playing'); };
    utter.onend   = function () { if (onState) onState('ended'); };
    utter.onerror = function () { if (onState) onState('error'); };
    try { global.speechSynthesis.speak(utter); }
    catch (err) { if (onState) onState('error'); }
    return {
      stop: function () {
        try { global.speechSynthesis.cancel(); } catch (err) {}
        if (onState) onState('ended');
      }
    };
  }

  /* ---- Answer checking ------------------------------------------------- */
  function normalize(str) {
    return String(str == null ? '' : str)
      .trim().toLowerCase()
      .replace(/[\u2018\u2019\u201c\u201d]/g, "'")
      .replace(/[.,!?;:"']/g, '')
      .replace(/\s+/g, ' ');
  }
  function checkFillBlank(userAnswer, accepted) {
    if (!userAnswer) return false;
    var norm = normalize(userAnswer);
    if (!norm) return false;
    for (var i = 0; i < accepted.length; i++) {
      if (normalize(accepted[i]) === norm) return true;
    }
    return false;
  }
  function checkAnswer(question, userAnswer) {
    if (!question) return { correct: false, expected: '' };
    if (question.type === 'mcq') {
      var pick = parseInt(userAnswer, 10);
      return {
        correct: !isNaN(pick) && pick === question.correct,
        expected: question.options[question.correct] || '',
        expectedIndex: question.correct
      };
    }
    if (question.type === 'tfng') {
      return {
        correct: normalize(userAnswer) === normalize(question.correct),
        expected: question.correct
      };
    }
    if (question.type === 'fill-blank' || question.type === 'short-answer') {
      return {
        correct: checkFillBlank(userAnswer, question.accepted || []),
        expected: (question.accepted && question.accepted[0]) || ''
      };
    }
    return { correct: null, expected: '' };
  }

  /* ---- Scoring --------------------------------------------------------- */
  function score(questions, answers) {
    var results = [], correctCount = 0, gradableCount = 0;
    questions.forEach(function (q) {
      var ua = (answers && answers[q.id] != null) ? answers[q.id] : null;
      var check = checkAnswer(q, ua);
      if (check.correct !== null) {
        gradableCount++;
        if (check.correct) correctCount++;
      }
      results.push({
        question: q, userAnswer: ua, expected: check.expected,
        expectedIndex: check.expectedIndex, correct: check.correct,
        explanation: q.explanation || ''
      });
    });
    var percent = gradableCount > 0
      ? Math.round((correctCount / gradableCount) * 100) : null;
    return { results: results, correct: correctCount, total: gradableCount, percent: percent };
  }

  /* ---- Rendering ------------------------------------------------------- */
  function esc(str) {
    return String(str == null ? '' : str)
      .replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;')
      .replace(/"/g, '&quot;').replace(/'/g, '&#39;');
  }

  function renderMCQ(q, userAnswer, opts, labelId) {
    var html = '<div class="options-list" role="radiogroup"' +
               (labelId ? ' aria-labelledby="' + esc(labelId) + '"' : '') + '>';
    q.options.forEach(function (opt, i) {
      var isChecked = userAnswer === String(i) || userAnswer === i;
      var classes = 'option';
      if (opts && opts.review) {
        if (i === q.correct) classes += ' is-correct';
        else if (isChecked) classes += ' is-incorrect';
      }
      var disabled = (opts && opts.disabled) ? ' disabled' : '';
      html += '<label class="' + classes + '">' +
                '<input type="radio" name="q_' + esc(q.id) + '" value="' + i + '"' +
                (isChecked ? ' checked' : '') + disabled + '>' +
                '<span class="option-mark">' + String.fromCharCode(65 + i) + '</span>' +
                '<span class="option-text">' + esc(opt) + '</span>' +
              '</label>';
    });
    html += '</div>';
    return html;
  }

  function renderTFNG(q, userAnswer, opts, labelId) {
    var T = global.Language.t;
    var choices = [
      { value: 'true', label: T('tfng.true') },
      { value: 'false', label: T('tfng.false') },
      { value: 'not given', label: T('tfng.notgiven') }
    ];
    var html = '<div class="options-list tfng-list" role="radiogroup"' +
               (labelId ? ' aria-labelledby="' + esc(labelId) + '"' : '') + '>';
    choices.forEach(function (c) {
      var isChecked = normalize(userAnswer) === c.value;
      var classes = 'option';
      if (opts && opts.review) {
        if (c.value === q.correct) classes += ' is-correct';
        else if (isChecked) classes += ' is-incorrect';
      }
      var disabled = (opts && opts.disabled) ? ' disabled' : '';
      html += '<label class="' + classes + '">' +
                '<input type="radio" name="q_' + esc(q.id) + '" value="' + c.value + '"' +
                (isChecked ? ' checked' : '') + disabled + '>' +
                '<span class="option-text">' + c.label + '</span>' +
              '</label>';
    });
    html += '</div>';
    return html;
  }

  function renderFillBlank(q, userAnswer, opts, labelId) {
    var value = (userAnswer != null) ? userAnswer : '';
    var disabled = (opts && opts.disabled) ? ' disabled' : '';
    return '<div class="blank-input-wrap">' +
             '<input type="text" class="blank-input" name="q_' + esc(q.id) + '" ' +
                    'value="' + esc(value) + '"' + disabled +
                    ' autocomplete="off" autocapitalize="off" spellcheck="false" ' +
                    (labelId ? 'aria-labelledby="' + esc(labelId) + '" ' : '') +
                    'aria-label="' + esc(global.Language.t('test.yourAnswer')) + '" ' +
                    'aria-required="true">' +
           '</div>';
  }

  function renderShortAnswer(q, userAnswer, opts, labelId) {
    var value = (userAnswer != null) ? userAnswer : '';
    var disabled = (opts && opts.disabled) ? ' disabled' : '';
    return '<div class="blank-input-wrap">' +
             '<input type="text" class="blank-input short-answer-input" name="q_' + esc(q.id) + '" ' +
                    'value="' + esc(value) + '"' + disabled +
                    ' autocomplete="off" spellcheck="false" ' +
                    (labelId ? 'aria-labelledby="' + esc(labelId) + '" ' : '') +
                    'aria-label="' + esc(global.Language.t('test.yourAnswer')) + '">' +
           '</div>';
  }

  function renderFeedback(q, review, userAnswer, expected) {
    if (!review || review.correct === null) return '';
    var T = global.Language.t;
    var cls = review.correct ? 'is-correct' : 'is-incorrect';
    var statusText = review.correct ? T('test.correct') : T('test.incorrect');
    var html = '<div class="feedback ' + cls + '">' +
                 '<div class="feedback-status">' +
                   (review.correct ? '\u2713 ' : '\u2717 ') + statusText +
                 '</div>';
    if (!review.correct) {
      html += '<div class="feedback-row">' +
                '<span class="feedback-label">' + T('test.yourAnswer') + '</span>' +
                '<span class="feedback-value">' +
                  (userAnswer ? esc(String(userAnswer)) : T('test.noAnswer')) +
                '</span></div>';
      if (q.type === 'mcq' && typeof q.correct === 'number') {
        html += '<div class="feedback-row">' +
                  '<span class="feedback-label">' + T('test.correctAnswer') + '</span>' +
                  '<span class="feedback-value">' + esc(q.options[q.correct]) + '</span></div>';
      } else if (q.type === 'tfng') {
        var lbl = q.correct === 'true' ? T('tfng.true')
                : q.correct === 'false' ? T('tfng.false') : T('tfng.notgiven');
        html += '<div class="feedback-row">' +
                  '<span class="feedback-label">' + T('test.correctAnswer') + '</span>' +
                  '<span class="feedback-value">' + esc(lbl) + '</span></div>';
      } else if (expected) {
        html += '<div class="feedback-row">' +
                  '<span class="feedback-label">' + T('test.correctAnswer') + '</span>' +
                  '<span class="feedback-value">' + esc(expected) + '</span></div>';
      }
    }
    if (q.explanation) {
      html += '<div class="feedback-row">' +
                '<span class="feedback-label">' + T('test.explanation') + '</span>' +
                '<span class="feedback-value">' + esc(q.explanation) + '</span></div>';
    }
    html += '</div>';
    return html;
  }

  function renderQuestion(q, index, userAnswer, opts) {
    opts = opts || {};
    var labelId = 'qtext_' + q.id;
    var html = '<div class="question-block" data-qid="' + esc(q.id) + '">';

    html += '<div class="question-header">' +
              '<span class="question-number" aria-hidden="true">' + (index + 1) + '</span>' +
              '<p class="question-text" id="' + esc(labelId) + '">' + esc(q.question) + '</p>' +
            '</div>';

    if (q.type === 'mcq')          html += renderMCQ(q, userAnswer, opts, labelId);
    if (q.type === 'tfng')         html += renderTFNG(q, userAnswer, opts, labelId);
    if (q.type === 'fill-blank')   html += renderFillBlank(q, userAnswer, opts, labelId);
    if (q.type === 'short-answer') html += renderShortAnswer(q, userAnswer, opts, labelId);

    if (opts.review) html += renderFeedback(q, opts.review, userAnswer, opts.review.expected);

    html += '</div>';
    return html;
  }

  function renderQuestions(questions, answers, opts) {
    opts = opts || {};
    var resultsMap = {};
    if (opts.review && Array.isArray(opts.reviewResults)) {
      opts.reviewResults.forEach(function (r) {
        resultsMap[r.question.id] = { correct: r.correct, expected: r.expected };
      });
    }
    var html = '';
    questions.forEach(function (q, i) {
      var ua = (answers && answers[q.id] != null) ? answers[q.id] : null;
      html += renderQuestion(q, i, ua, {
        disabled: !!opts.disabled,
        review: resultsMap[q.id] || null
      });
    });
    return html;
  }

  function formatTime(seconds) {
    var s = Math.max(0, Math.round(seconds));
    var m = Math.floor(s / 60);
    var r = s % 60;
    return m + ':' + (r < 10 ? '0' + r : r);
  }

  global.TestEngine = {
    createTimer: createTimer, speak: speak, normalize: normalize,
    checkAnswer: checkAnswer, score: score,
    renderQuestions: renderQuestions, renderQuestion: renderQuestion,
    formatTime: formatTime, esc: esc
  };

})(window);