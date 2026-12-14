# IELTS PREP — Phase 3 QA Checklist

Run through every item below after applying Phase 3.
Tick the box when the outcome matches.

## A. Listener bug fix (critical)

| # | Test | Expected |
|---|------|----------|
| A1 | Listening → start a test → submit | **Exactly one** confirmation dialog appears |
| A2 | After A1, click "Try again" → submit again | **Exactly one** confirmation dialog appears |
| A3 | Repeat A2 three more times | Still only one dialog per submit |
| A4 | Reading → start → submit twice in a row | Same as A1–A3 |
| A5 | Mock → start → submit | Same |
| A6 | Writing → edit → click "Back to prompts" while confirming | Only one dialog |

## B. Session persistence

| # | Test | Expected |
|---|------|----------|
| B1 | Start a listening test, answer 3 questions, wait 20 s, refresh the page | Resume banner appears at the top of the Listening list |
| B2 | Click "Resume" | Test resumes with the same answers and remaining time (about 5 minutes) |
| B3 | Start a listening test, wait 20 s, navigate to Dashboard, then back to Listening | Resume banner appears |
| B4 | Click "Discard" on the banner | Banner disappears; session cleared from storage |
| B5 | Start a test, submit normally | No banner shown when navigating back |
| B6 | Start a test, close the browser, reopen after 3 hours | No banner (session expired and discarded) |
| B7 | Start a writing Task 2, type 200 words, refresh | Resume banner appears; editor is pre-filled with the same text |
| B8 | Start a mock test, answer 5 questions, refresh | Resume banner appears; mock resumes with combined state |
| B9 | DevTools → Local Storage → `ieltsPrep:sessions` | Cleared after successful submit or discard |

## C. Storage hardening

| # | Test | Expected |
|---|------|----------|
| C1 | In DevTools console: `localStorage.setItem('ieltsPrep:progress', 'garbage')` → refresh | App loads normally; stats show 0; no console error |
| C2 | Set progress to `{"version":1,"activities":"not an array"}` → refresh | App loads; activities reset to `[]` |
| C3 | Set progress to `{"activities":[{"at":"2025-01-01T00:00:00Z"}]}` → refresh | Activity count = 1, no crash |
| C4 | Delete all localStorage → refresh | Fresh app loads; settings default to EN/Light |

## D. Export / Import

| # | Test | Expected |
|---|------|----------|
| D1 | Progress page → "Export data" | JSON file downloads, contains settings + progress |
| D2 | Reset all data → "Import data" → pick the file from D1 | Progress and settings restored; toast confirms |
| D3 | Try importing a random `.txt` file | Error toast: "not a valid backup" |
| D4 | Import a backup with invalid structure (`{"progress":"nope"}`) | Activity list empty but app does not crash |
| D5 | Import a backup, then switch language | Language from backup is applied on import and persisted |

## E. Accessibility

| # | Test | Expected |
|---|------|----------|
| E1 | Tab through the page from the top | Focus order: skip link → header buttons → sidebar links → main content → footer |
| E2 | Click a sidebar link | Focus moves to the new view's `<h1>` (visible outline on heading) |
| E3 | Start a listening test; wait for timer to cross 5 min / 1 min / 30 s | Screen reader (NVDA / VoiceOver) announces "5 minutes remaining", etc. |
| E4 | Submit a test | Screen reader announces the score |
| E5 | Inspect a question's markup | Question text has `id="qtext_*"`; inputs have `aria-labelledby="qtext_*"` |
| E6 | Inspect a radio group | `.options-list` has `role="radiogroup"` and `aria-labelledby` |
| E7 | Inspect the a11y announcer | Element exists with `role="status"` and `aria-live="polite"` |
| E8 | Navigate with keyboard only (no mouse) through a test | All controls reachable, focus indicator visible on every control |
| E9 | DevTools → Rendering → Emulate `prefers-reduced-motion: reduce` | Animations disabled |

## F. Offline behaviour

| # | Test | Expected |
|---|------|----------|
| F1 | Load the app online, then DevTools → Network → Offline, then navigate between sections | All sections work; no network errors |
| F2 | DevTools → Application → Service Workers | `sw.js` is registered and activated |
| F3 | DevTools → Application → Cache Storage → `ielts-prep-v3` | All assets listed |
| F4 | Load the app via `file://` | SW does not register (no console error); app still works |
| F5 | Deploy to GitHub Pages → load once → switch to offline → reload | App loads from cache |

## G. Regression — verify Phase 1 & 2 features

| # | Test | Expected |
|---|------|----------|
| G1 | Theme toggle → refresh | Theme persists |
| G2 | Language toggle → refresh | Language and RTL/LTR persist |
| G3 | Complete any exercise | Appears in Dashboard "Recent results" and Progress "Activity" |
| G4 | Complete a mock test | Appears in Progress "Test history" |
| G5 | All timers count down and auto-submit | Works |
| G6 | Speaking Part 2 cue card | 1-min prep → 2-min speak timer |
| G7 | Audio recording in Speaking | Permission prompt, recording works, playback audio available |
| G8 | TTS playback in Listening | Audio plays, "Stop" stops it |
| G9 | Console | Zero errors throughout all tests above |

## H. Edge cases

| # | Test | Expected |
|---|------|----------|
| H1 | Rapidly click a nav link 5 times | No listener duplication; no double renders visible |
| H2 | Refresh mid-test 3 times in a row | Resume banner appears once; state preserved |
| H3 | Complete a test → navigate away → back | No "resume" banner (submitted test cleared session) |
| H4 | Start a test → hit browser Back button | Route changes cleanly; no console error |
| H5 | Submit a test → immediately click "Try again" | Fresh test starts; timer resets |
| H6 | Import backup while on Progress page | Page reloads with restored data; view stays on Progress |
| H7 | Cancel the "Import" confirmation | No changes made; file input cleared |

---

**If every box is ticked, Phase 3 is complete.**