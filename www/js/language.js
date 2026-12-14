/* ==========================================================================
   IELTS PREP — language.js (Phase 3 additions at the bottom of each table)
   ========================================================================== */
(function (global) {
  'use strict';

  var DICT = {

    /* ------------------------------------------------------------------ EN */
    en: {
      'app.slogan': 'Your Journey to IELTS Success',

      'a11y.skip': 'Skip to main content',
      'a11y.openMenu': 'Open navigation menu',
      'a11y.closeMenu': 'Close navigation menu',
      'a11y.toggleTheme': 'Switch between light and dark theme',
      'a11y.switchLanguage': 'Switch interface language',
      'a11y.mainNav': 'Main navigation',

      'nav.section.learn': 'Practice',
      'nav.section.study': 'Study & Track',
      'nav.dashboard': 'Dashboard',
      'nav.listening': 'Listening',
      'nav.reading': 'Reading',
      'nav.writing': 'Writing',
      'nav.speaking': 'Speaking',
      'nav.mock': 'Mock Tests',
      'nav.resources': 'Resources',
      'nav.progress': 'Progress',

      'unit.sec': 'sec', 'unit.min': 'min', 'unit.hour': 'hr',

      'dash.welcome': 'Welcome back',
      'dash.welcomeSub': 'Your complete IELTS preparation hub. Practise every skill, track your progress, and reach your target band with confidence.',
      'dash.cta.start': 'Start practising', 'dash.cta.progress': 'View my progress',
      'dash.overview.title': 'IELTS at a glance',
      'dash.overview.sub': 'The IELTS Academic test measures four skills on a 0–9 band scale.',
      'dash.skill.listening.meta': '4 parts · 40 questions · about 30 minutes',
      'dash.skill.reading.meta': '3 passages · 40 questions · 60 minutes',
      'dash.skill.writing.meta': '2 tasks · 60 minutes',
      'dash.skill.speaking.meta': '3 parts · 11–14 minutes',
      'stat.exercises': 'Exercises completed', 'stat.average': 'Average score',
      'stat.time': 'Study time', 'stat.best': 'Best score',
      'dash.quick.title': 'Quick access',
      'dash.quick.sub': 'Jump straight into the section you want to practise.',
      'dash.recent.title': 'Recent results',
      'dash.recent.empty': 'No results yet. Complete your first exercise to see it here.',
      'dash.chart.title': 'This week',
      'dash.chart.empty': 'No study activity recorded this week.',
      'dash.chart.tooltip': '{day}: {value}',
      'quick.listening': 'Listening practice', 'quick.listening.desc': 'Audio exercises with automatic marking.',
      'quick.reading': 'Reading practice', 'quick.reading.desc': 'Passages, True/False/Not Given and matching.',
      'quick.writing': 'Writing practice', 'quick.writing.desc': 'Task 1 and Task 2 with a word counter and timer.',
      'quick.speaking': 'Speaking practice', 'quick.speaking.desc': 'Parts 1–3 with preparation timers.',
      'quick.mock': 'Mock tests', 'quick.mock.desc': 'Timed full-length practice sessions.',
      'quick.resources': 'Learning resources', 'quick.resources.desc': 'Tips, vocabulary, grammar and study plans.',

      'prog.title': 'Progress',
      'prog.desc': 'Everything you complete is stored privately on this device.',
      'prog.history.title': 'Test history',
      'prog.history.empty': 'You have not completed a test yet.',
      'prog.activity.title': 'Recent activity',
      'prog.activity.empty': 'No practice sessions recorded yet.',
      'prog.reset.title': 'Reset progress',
      'prog.reset.desc': 'Delete all locally saved progress, test history and statistics.',
      'prog.reset.button': 'Reset all data',
      'prog.reset.confirm': 'This permanently deletes all locally saved progress. Continue?',
      'prog.reset.done': 'All progress has been cleared.',
      'prog.storage.local': 'Your data stays on this device and is never uploaded.',
      'prog.storage.unavailable': 'Local storage is unavailable in this browser — progress will not be saved after closing the page.',

      'footer.note': 'A free educational platform for IELTS preparation. All materials are original.',
      'footer.disclaimer': 'IELTS PREP is an independent study tool and is not affiliated with, endorsed by, or connected to the IELTS test owners. IELTS is a registered trademark of its respective owners.',

      'toast.theme.light': 'Light theme enabled', 'toast.theme.dark': 'Dark theme enabled',
      'toast.lang.en': 'Language switched to English', 'toast.lang.ar': 'Language switched to Arabic',

      /* ---------- Test UI ---------- */
      'test.start': 'Start', 'test.retake': 'Try again', 'test.back': 'Back',
      'test.backToList': 'Back to list',
      'test.submit': 'Submit answers',
      'test.submitConfirm': 'Submit your answers? You cannot change them afterwards.',
      'test.timeLeft': 'Time left',
      'test.timeUp': 'Time is up — submitting automatically',
      'test.score': 'Score',
      'test.yourAnswer': 'Your answer',
      'test.correctAnswer': 'Correct answer',
      'test.explanation': 'Explanation',
      'test.noAnswer': 'Not answered',
      'test.correct': 'Correct', 'test.incorrect': 'Incorrect',
      'test.resultsTitle': 'Results',
      'test.question': 'Question', 'test.of': 'of', 'test.questions': 'questions',
      'test.completed': 'Exercise complete',
      'test.review': 'Review your answers',
      'test.timeSpent': 'Time spent',
      'test.correctCount': 'Correct',
      'test.answered': 'Answered',
      'test.autoSubmitted': 'Time expired — your answers were submitted automatically.',
      'tfng.true': 'True', 'tfng.false': 'False', 'tfng.notgiven': 'Not Given',

      /* ---------- Listening ---------- */
      'listening.title': 'Listening Practice',
      'listening.desc': 'Listen to the audio, then answer the questions. Audio is generated by your browser\u2019s speech engine — no downloads needed.',
      'listening.playAudio': 'Play audio',
      'listening.playing': 'Playing\u2026',
      'listening.stopAudio': 'Stop',
      'listening.showTranscript': 'Show transcript',
      'listening.hideTranscript': 'Hide transcript',
      'listening.transcript': 'Transcript',
      'listening.noTts': 'Your browser does not support speech playback. Use the transcript below.',

      /* ---------- Reading ---------- */
      'reading.title': 'Reading Practice',
      'reading.desc': 'Read the passage carefully, then answer the questions before the timer runs out.',
      'reading.passage': 'Passage',

      /* ---------- Writing ---------- */
      'writing.title': 'Writing Practice',
      'writing.desc': 'Practise IELTS Writing Task 1 and Task 2 with a live word counter, timer, and sample answers.',
      'writing.task1': 'Task 1',
      'writing.task1desc': 'Describe visual information in at least 150 words.',
      'writing.task2': 'Task 2',
      'writing.task2desc': 'Write an argumentative essay in at least 250 words.',
      'writing.editor': 'Your answer',
      'writing.placeholder': 'Start typing your answer here\u2026',
      'writing.words': 'Words',
      'writing.minWords': 'Minimum',
      'writing.sampleAnswer': 'Sample answer',
      'writing.showSample': 'Show sample',
      'writing.hideSample': 'Hide sample',
      'writing.submit': 'Finish & save',
      'writing.completed': 'Writing session saved to your progress.',
      'writing.selfAssess': 'Self-assessment checklist',
      'writing.disclaimer': 'This is a self-assessment guide. It is not an official IELTS band score. Only a trained examiner can assign an official band.',
      'writing.back': 'Back to prompts',
      'writing.promptLabel': 'Prompt',
      'writing.savedToast': 'Writing session saved',
      'writing.tooShort': 'Your answer is shorter than the recommended minimum. Try to add more content.',

      /* ---------- Speaking ---------- */
      'speaking.title': 'Speaking Practice',
      'speaking.desc': 'Practise IELTS Speaking Parts 1, 2 and 3. Audio recording works if your browser supports it.',
      'speaking.part1': 'Part 1', 'speaking.part1desc': 'Introduction & interview — 4\u20135 minutes',
      'speaking.part2': 'Part 2', 'speaking.part2desc': 'Long turn — 1 min preparation + 2 min speaking',
      'speaking.part3': 'Part 3', 'speaking.part3desc': 'Discussion — 4\u20135 minutes',
      'speaking.newQuestion': 'New question',
      'speaking.prepTime': 'Preparation time',
      'speaking.speakTime': 'Speaking time',
      'speaking.startSpeaking': 'Start speaking',
      'speaking.record': 'Record',
      'speaking.stop': 'Stop',
      'speaking.playRecording': 'Play recording',
      'speaking.noRecorder': 'Audio recording is not supported in this browser.',
      'speaking.permissionDenied': 'Microphone permission was denied.',
      'speaking.sampleAnswer': 'Sample answer',
      'speaking.guidance': 'Practice guidance',
      'speaking.guidanceText': 'Speak for the full time. Structure your answer: point, detail, example. Do not memorise — speak naturally.',
      'speaking.tapForQuestion': 'Tap "New question" to start.',
      'speaking.readyPrompt': 'When you are ready, tap "Start speaking" and speak for up to two minutes.',

      /* ---------- Mock tests ---------- */
      'mock.title': 'Mock Tests',
      'mock.desc': 'Complete practice examinations combining multiple sections under a single timer.',
      'mock.start': 'Start mock test',
      'mock.duration': 'Duration',
      'mock.intro': 'Answer all questions across every section before the timer runs out. Do not refresh the page while the test is active.',
      'mock.sectionListening': 'Listening', 'mock.sectionReading': 'Reading',
      'mock.submitConfirm': 'Submit the mock test? You cannot change your answers after submitting.',
      'mock.results': 'Mock test results',
      'mock.combinedLabel': 'Combined',
      'mock.submit': 'Submit mock test',

      /* ---------- Resources ---------- */
      'resources.title': 'Learning Resources',
      'resources.desc': 'Tips, vocabulary, grammar and study plans to support your IELTS preparation.',
      'resources.tips': 'Tips & Strategies',
      'resources.vocab': 'Vocabulary',
      'resources.grammar': 'Grammar',
      'resources.plans': 'Study Plans',
      'resources.mistakes': 'Common Mistakes',
      'resources.practice': 'Practice Materials',

      /* ---------- Phase 3: session resume ---------- */
      'session.resumeTitle': 'Unfinished session found',
      'session.resumeBody': 'You have an unfinished test from a previous visit. Would you like to resume?',
      'session.resume': 'Resume',
      'session.discard': 'Discard',
      'session.resumed': 'Session resumed',
      'session.discarded': 'Session discarded',
      'session.expired': 'Previous session expired and was discarded',
      'session.saveError': 'Could not save session — progress will be lost if you leave',

      /* ---------- Phase 3: export / import ---------- */
      'data.title': 'Data management',
      'data.desc': 'Back up your progress to a file, or restore from a previous backup.',
      'data.export': 'Export data',
      'data.import': 'Import data',
      'data.exportSuccess': 'Backup file downloaded',
      'data.importSuccess': 'Backup restored successfully',
      'data.importError': 'Import failed — the file is not a valid backup',
      'data.importConfirm': 'Importing will replace your current progress and settings. Continue?',
      'data.resetConfirm': 'This permanently deletes all locally saved progress. Continue?',

      /* ---------- Phase 3: timer announcements (screen reader only) ---------- */
      'a11y.timer5min': '5 minutes remaining',
      'a11y.timer1min': '1 minute remaining',
      'a11y.timer30sec': '30 seconds remaining',
      'a11y.testSubmitted': 'Test submitted. You scored {correct} out of {total}, {percent} percent.'
    },

    /* ------------------------------------------------------------------ AR */
    ar: {
      'app.slogan': 'رحلتك إلى النجاح في اختبار الآيلتس',

      'a11y.skip': 'تخطَّ إلى المحتوى الرئيسي',
      'a11y.openMenu': 'فتح قائمة التنقل',
      'a11y.closeMenu': 'إغلاق قائمة التنقل',
      'a11y.toggleTheme': 'التبديل بين الوضع الفاتح والداكن',
      'a11y.switchLanguage': 'تغيير لغة الواجهة',
      'a11y.mainNav': 'التنقل الرئيسي',

      'nav.section.learn': 'التدريب',
      'nav.section.study': 'الدراسة والمتابعة',
      'nav.dashboard': 'لوحة التحكم',
      'nav.listening': 'الاستماع',
      'nav.reading': 'القراءة',
      'nav.writing': 'الكتابة',
      'nav.speaking': 'التحدث',
      'nav.mock': 'الاختبارات التجريبية',
      'nav.resources': 'المصادر التعليمية',
      'nav.progress': 'التقدم',

      'unit.sec': 'ثانية', 'unit.min': 'دقيقة', 'unit.hour': 'ساعة',

      'dash.welcome': 'مرحباً بعودتك',
      'dash.welcomeSub': 'منصتك المتكاملة للاستعداد لاختبار الآيلتس. تدرّب على كل مهارة، وتابع تقدمك، واصل إلى درجتك المستهدفة بثقة.',
      'dash.cta.start': 'ابدأ التدريب', 'dash.cta.progress': 'عرض تقدمي',
      'dash.overview.title': 'نظرة سريعة على الآيلتس',
      'dash.overview.sub': 'يقيس اختبار الآيلتس الأكاديمي أربع مهارات على مقياس من ٠ إلى ٩.',
      'dash.skill.listening.meta': '٤ أقسام · ٤٠ سؤالاً · نحو ٣٠ دقيقة',
      'dash.skill.reading.meta': '٣ نصوص · ٤٠ سؤالاً · ٦٠ دقيقة',
      'dash.skill.writing.meta': 'مهمتان · ٦٠ دقيقة',
      'dash.skill.speaking.meta': '٣ أجزاء · ١١–١٤ دقيقة',
      'stat.exercises': 'التمارين المكتملة', 'stat.average': 'متوسط الدرجات',
      'stat.time': 'وقت الدراسة', 'stat.best': 'أفضل نتيجة',
      'dash.quick.title': 'وصول سريع',
      'dash.quick.sub': 'انتقل مباشرةً إلى القسم الذي تريد التدرب عليه.',
      'dash.recent.title': 'أحدث النتائج',
      'dash.recent.empty': 'لا توجد نتائج بعد. أكمل أول تمرين لك ليظهر هنا.',
      'dash.chart.title': 'هذا الأسبوع',
      'dash.chart.empty': 'لم يُسجَّل أي نشاط دراسي هذا الأسبوع.',
      'dash.chart.tooltip': '{day}: {value}',
      'quick.listening': 'تدريب الاستماع', 'quick.listening.desc': 'تمارين صوتية مع تصحيح تلقائي.',
      'quick.reading': 'تدريب القراءة', 'quick.reading.desc': 'نصوص وأسئلة صح/خطأ/غير مذكور والمطابقة.',
      'quick.writing': 'تدريب الكتابة', 'quick.writing.desc': 'المهمة ١ والمهمة ٢ مع عداد كلمات ومؤقت.',
      'quick.speaking': 'تدريب التحدث', 'quick.speaking.desc': 'الأجزاء ١–٣ مع مؤقتات تحضير.',
      'quick.mock': 'الاختبارات التجريبية', 'quick.mock.desc': 'جلسات تدريب كاملة بمؤقت زمني.',
      'quick.resources': 'المصادر التعليمية', 'quick.resources.desc': 'نصائح ومفردات وقواعد وخطط دراسة.',

      'prog.title': 'التقدم',
      'prog.desc': 'كل ما تنجزه يُحفظ بشكل خاص على هذا الجهاز.',
      'prog.history.title': 'سجل الاختبارات',
      'prog.history.empty': 'لم تُكمل أي اختبار بعد.',
      'prog.activity.title': 'النشاط الأخير',
      'prog.activity.empty': 'لم تُسجَّل أي جلسات تدريب بعد.',
      'prog.reset.title': 'إعادة ضبط التقدم',
      'prog.reset.desc': 'حذف جميع بيانات التقدم وسجل الاختبارات والإحصائيات المحفوظة محلياً.',
      'prog.reset.button': 'إعادة ضبط كل البيانات',
      'prog.reset.confirm': 'سيؤدي هذا إلى حذف جميع بيانات التقدم المحفوظة نهائياً. هل تريد المتابعة؟',
      'prog.reset.done': 'تم مسح جميع بيانات التقدم.',
      'prog.storage.local': 'بياناتك تبقى على هذا الجهاز ولا تُرفع إلى أي مكان.',
      'prog.storage.unavailable': 'التخزين المحلي غير متاح في هذا المتصفح — لن يُحفظ تقدمك بعد إغلاق الصفحة.',

      'footer.note': 'منصة تعليمية مجانية للاستعداد لاختبار الآيلتس. جميع المواد أصلية.',
      'footer.disclaimer': 'آيلتس بريب أداة دراسية مستقلة، ولا ترتبط بجهة اختبار الآيلتس الرسمية ولا تحظى بتأييدها. الآيلتس علامة تجارية مسجلة لأصحابها.',

      'toast.theme.light': 'تم تفعيل الوضع الفاتح',
      'toast.theme.dark': 'تم تفعيل الوضع الداكن',
      'toast.lang.en': 'تم تغيير اللغة إلى الإنجليزية',
      'toast.lang.ar': 'تم تغيير اللغة إلى العربية',

      /* ---------- Test UI ---------- */
      'test.start': 'ابدأ', 'test.retake': 'أعد المحاولة', 'test.back': 'رجوع',
      'test.backToList': 'العودة إلى القائمة',
      'test.submit': 'إرسال الإجابات',
      'test.submitConfirm': 'هل تريد إرسال إجاباتك؟ لن تتمكن من تعديلها بعد الإرسال.',
      'test.timeLeft': 'الوقت المتبقي',
      'test.timeUp': 'انتهى الوقت — يتم الإرسال تلقائياً',
      'test.score': 'النتيجة',
      'test.yourAnswer': 'إجابتك',
      'test.correctAnswer': 'الإجابة الصحيحة',
      'test.explanation': 'التوضيح',
      'test.noAnswer': 'لم تُجب',
      'test.correct': 'صحيحة', 'test.incorrect': 'خاطئة',
      'test.resultsTitle': 'النتائج',
      'test.question': 'سؤال', 'test.of': 'من', 'test.questions': 'أسئلة',
      'test.completed': 'اكتمل التمرين',
      'test.review': 'مراجعة إجاباتك',
      'test.timeSpent': 'الوقت المستغرق',
      'test.correctCount': 'الإجابات الصحيحة',
      'test.answered': 'تمت الإجابة',
      'test.autoSubmitted': 'انتهى الوقت — تم إرسال إجاباتك تلقائياً.',
      'tfng.true': 'صحيحة', 'tfng.false': 'خاطئة', 'tfng.notgiven': 'غير مذكورة',

      'listening.title': 'تدريب الاستماع',
      'listening.desc': 'استمع إلى التسجيل ثم أجب عن الأسئلة. يُولَّد الصوت بواسطة محرك الكلام في متصفحك — دون أي تنزيلات.',
      'listening.playAudio': 'تشغيل الصوت',
      'listening.playing': 'جارٍ التشغيل…',
      'listening.stopAudio': 'إيقاف',
      'listening.showTranscript': 'إظهار النص',
      'listening.hideTranscript': 'إخفاء النص',
      'listening.transcript': 'النص المنطوق',
      'listening.noTts': 'متصفحك لا يدعم تشغيل الكلام. استخدم النص أدناه.',

      'reading.title': 'تدريب القراءة',
      'reading.desc': 'اقرأ النص بعناية، ثم أجب عن الأسئلة قبل انتهاء المؤقت.',
      'reading.passage': 'النص',

      'writing.title': 'تدريب الكتابة',
      'writing.desc': 'تدرّب على المهمتين ١ و٢ في الكتابة مع عداد كلمات فوري ومؤقت وإجابات نموذجية.',
      'writing.task1': 'المهمة ١',
      'writing.task1desc': 'صف معلومات مرئية في ١٥٠ كلمة على الأقل.',
      'writing.task2': 'المهمة ٢',
      'writing.task2desc': 'اكتب مقالاً حجاجياً في ٢٥٠ كلمة على الأقل.',
      'writing.editor': 'إجابتك',
      'writing.placeholder': 'ابدأ كتابة إجابتك هنا…',
      'writing.words': 'الكلمات',
      'writing.minWords': 'الحد الأدنى',
      'writing.sampleAnswer': 'إجابة نموذجية',
      'writing.showSample': 'إظهار النموذج',
      'writing.hideSample': 'إخفاء النموذج',
      'writing.submit': 'إنهاء وحفظ',
      'writing.completed': 'تم حفظ جلسة الكتابة في تقدمك.',
      'writing.selfAssess': 'قائمة التقييم الذاتي',
      'writing.disclaimer': 'هذه إرشادات تقييم ذاتي، وليست درجة آيلتس رسمية. الدرجة الرسمية يمنحها ممتحن معتمد فقط.',
      'writing.back': 'العودة إلى الموضوعات',
      'writing.promptLabel': 'الموضوع',
      'writing.savedToast': 'تم حفظ جلسة الكتابة',
      'writing.tooShort': 'إجابتك أقصر من الحد الأدنى الموصى به. حاول إضافة المزيد من المحتوى.',

      'speaking.title': 'تدريب التحدث',
      'speaking.desc': 'تدرّب على الأجزاء ١ و٢ و٣ من اختبار التحدث. التسجيل الصوتي متاح إذا كان متصفحك يدعمه.',
      'speaking.part1': 'الجزء ١', 'speaking.part1desc': 'مقدمة ومقابلة — ٤–٥ دقائق',
      'speaking.part2': 'الجزء ٢', 'speaking.part2desc': 'تحدث مطوّل — دقيقة تحضير + دقيقتان تحدث',
      'speaking.part3': 'الجزء ٣', 'speaking.part3desc': 'مناقشة — ٤–٥ دقائق',
      'speaking.newQuestion': 'سؤال جديد',
      'speaking.prepTime': 'وقت التحضير',
      'speaking.speakTime': 'وقت التحدث',
      'speaking.startSpeaking': 'ابدأ التحدث',
      'speaking.record': 'تسجيل',
      'speaking.stop': 'إيقاف',
      'speaking.playRecording': 'تشغيل التسجيل',
      'speaking.noRecorder': 'التسجيل الصوتي غير مدعوم في هذا المتصفح.',
      'speaking.permissionDenied': 'تم رفض إذن الميكروفون.',
      'speaking.sampleAnswer': 'إجابة نموذجية',
      'speaking.guidance': 'إرشادات التدريب',
      'speaking.guidanceText': 'تحدّث للوقت الكامل. نظّم إجابتك: فكرة، ثم تفصيل، ثم مثال. لا تحفظ — تحدّث بعفوية.',
      'speaking.tapForQuestion': 'اضغط "سؤال جديد" للبدء.',
      'speaking.readyPrompt': 'عندما تكون جاهزاً، اضغط "ابدأ التحدث" وتحدّث لمدة دقيقتين كحد أقصى.',

      'mock.title': 'الاختبارات التجريبية',
      'mock.desc': 'اختبارات تدريب كاملة تجمع عدة أقسام تحت مؤقت واحد.',
      'mock.start': 'ابدأ الاختبار التجريبي',
      'mock.duration': 'المدة',
      'mock.intro': 'أجب عن جميع الأسئلة في كل الأقسام قبل انتهاء الوقت. لا تُحدِّث الصفحة أثناء الاختبار.',
      'mock.sectionListening': 'الاستماع', 'mock.sectionReading': 'القراءة',
      'mock.submitConfirm': 'إرسال الاختبار التجريبي؟ لن تتمكن من تعديل الإجابات بعد الإرسال.',
      'mock.results': 'نتائج الاختبار التجريبي',
      'mock.combinedLabel': 'مشترك',
      'mock.submit': 'إرسال الاختبار التجريبي',

      'resources.title': 'المصادر التعليمية',
      'resources.desc': 'نصائح ومفردات وقواعد وخطط دراسة لدعم استعدادك للآيلتس.',
      'resources.tips': 'نصائح واستراتيجيات',
      'resources.vocab': 'المفردات',
      'resources.grammar': 'القواعد',
      'resources.plans': 'خطط الدراسة',
      'resources.mistakes': 'أخطاء شائعة',
      'resources.practice': 'مواد التدريب',

      /* ---------- Phase 3 ---------- */
      'session.resumeTitle': 'جلسة غير مكتملة',
      'session.resumeBody': 'لديك اختبار غير مكتمل من زيارة سابقة. هل تريد استئنافه؟',
      'session.resume': 'استئناف',
      'session.discard': 'تجاهل',
      'session.resumed': 'تم استئناف الجلسة',
      'session.discarded': 'تم تجاهل الجلسة',
      'session.expired': 'انتهت صلاحية الجلسة السابقة وتم حذفها',
      'session.saveError': 'تعذّر حفظ الجلسة — سيُفقد تقدمك إذا غادرت الصفحة',

      'data.title': 'إدارة البيانات',
      'data.desc': 'انسخ تقدمك احتياطياً إلى ملف، أو استعد من نسخة سابقة.',
      'data.export': 'تصدير البيانات',
      'data.import': 'استيراد البيانات',
      'data.exportSuccess': 'تم تنزيل ملف النسخة الاحتياطية',
      'data.importSuccess': 'تمت استعادة النسخة الاحتياطية بنجاح',
      'data.importError': 'فشل الاستيراد — الملف ليس نسخة احتياطية صالحة',
      'data.importConfirm': 'سيؤدي الاستيراد إلى استبدال تقدمك وإعداداتك الحالية. هل تريد المتابعة؟',
      'data.resetConfirm': 'سيؤدي هذا إلى حذف جميع بيانات التقدم المحفوظة نهائياً. هل تريد المتابعة؟',

      'a11y.timer5min': 'بقي ٥ دقائق',
      'a11y.timer1min': 'بقيت دقيقة واحدة',
      'a11y.timer30sec': 'بقيت ٣٠ ثانية',
      'a11y.testSubmitted': 'تم إرسال الاختبار. حصلت على {correct} من {total}، بنسبة {percent} بالمئة.'
    }
  };

  var current = 'en';

  function t(key, vars) {
    var table = DICT[current] || DICT.en;
    var str = Object.prototype.hasOwnProperty.call(table, key)
      ? table[key]
      : (Object.prototype.hasOwnProperty.call(DICT.en, key) ? DICT.en[key] : key);
    if (vars && typeof vars === 'object') {
      Object.keys(vars).forEach(function (name) {
        str = str.split('{' + name + '}').join(String(vars[name]));
      });
    }
    return str;
  }

  function apply(root) {
    var scope = root || global.document;
    Array.prototype.forEach.call(scope.querySelectorAll('[data-i18n]'), function (node) {
      node.textContent = t(node.getAttribute('data-i18n'));
    });
    var attrMap = {
      'data-i18n-aria-label': 'aria-label',
      'data-i18n-placeholder': 'placeholder',
      'data-i18n-title': 'title'
    };
    Object.keys(attrMap).forEach(function (dataAttr) {
      var attr = attrMap[dataAttr];
      Array.prototype.forEach.call(scope.querySelectorAll('[' + dataAttr + ']'), function (node) {
        node.setAttribute(attr, t(node.getAttribute(dataAttr)));
      });
    });
  }

  function setLanguage(lang, options) {
    current = (lang === 'ar') ? 'ar' : 'en';
    var html = global.document.documentElement;
    html.setAttribute('lang', current);
    html.setAttribute('dir', current === 'ar' ? 'rtl' : 'ltr');
    apply();
    var silent = options && options.silent;
    if (!silent) {
      global.Storage.updateSettings({ language: current });
      global.document.dispatchEvent(
        new CustomEvent('languagechange', { detail: { language: current } })
      );
    }
  }
  function getLanguage() { return current; }
  function init() {
    var settings = global.Storage.getSettings();
    setLanguage(settings.language, { silent: true });
  }

  global.Language = {
    t: t, apply: apply, setLanguage: setLanguage,
    getLanguage: getLanguage, init: init, DICT: DICT
  };
})(window);