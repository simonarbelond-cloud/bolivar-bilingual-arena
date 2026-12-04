'use strict';

(function () {
  /* ========================================================================
     Configuración, Diccionario i18n (ES / EN) y Banco Curricular (12 ítems)
     ======================================================================== */

  const GAME_CONFIG = Object.freeze({
    TOTAL_QUESTIONS: 12,
    TIME_PER_QUESTION_SEC: 15,
    BASE_POINTS: 100,
    STREAK_BONUS: 25,
    WIN_ACCURACY_THRESHOLD: 50,
    SOUND_STORAGE_KEY: 'bba-sound-enabled',
    LANG_STORAGE_KEY: 'bba-ui-lang',
    LANGUAGES: {
      ES: 'es',
      EN: 'en',
    },
    MODES: {
      EN_ES: 'EN_ES',
      ES_EN: 'ES_EN',
    },
  });

  const I18N = Object.freeze({
    es: {
      langGroupAria: 'Idioma de la interfaz',
      soundOn: 'Sonido: ON',
      soundOff: 'Silencio',
      soundMuteAria: 'Silenciar efectos de sonido',
      soundEnableAria: 'Activar efectos de sonido',
      soundTitle: 'Activar o silenciar efectos de sonido',
      eyebrow: 'High School Challenge · Inglés ↔ Español',
      subtitleHtml:
        'Pon a prueba tu agilidad bilingüe con <strong>12 desafíos</strong> de expresiones idiomáticas (<em>idioms</em>) y vocabulario académico avanzado.',
      rulesAria: 'Reglas del juego',
      ruleQuestions: 'Preguntas',
      rulePerRound: 'Por ronda',
      ruleStreakBonus: 'Bono de racha',
      modeLabel: 'Selecciona tu dirección de juego',
      modeEnEsTitle: 'Inglés a Español',
      modeEnEsDesc:
        'Lee el idiom o término académico en inglés y elige su equivalente exacto en español.',
      modeEsEnTitle: 'Español a Inglés',
      modeEsEnDesc:
        'Parte del significado en español e identifica la expresión idiomática o académica en inglés.',
      startBtn: 'Iniciar Arena',
      hudQuestion: 'Pregunta',
      hudStreak: 'Racha:',
      hudScore: 'Pts:',
      timerLabel: 'Temporizador de ronda',
      timerAria: 'Tiempo restante',
      categoryIdiom: 'Idiom',
      categoryAcademic: 'Vocabulario Académico',
      hintEnEs: 'Elige el equivalente correcto en español',
      hintEsEn: 'Elige la expresión equivalente en inglés',
      optionsAria: 'Opciones de respuesta',
      feedbackCorrect: '¡Respuesta correcta!',
      feedbackTimeout: 'Tiempo agotado (0s)',
      feedbackWrong: 'Respuesta incorrecta',
      feedbackPointsZero: '+0 pts · Racha reiniciada',
      feedbackPointsBase: (pts) => `+${pts} pts`,
      feedbackPointsBonus: (pts, bonus) => `+${pts} pts (+${bonus} racha)`,
      nextBtn: 'Siguiente pregunta',
      resultsBtn: 'Ver resultados',
      shortcutHtml: 'Atajo: tecla <kbd>Enter</kbd>',
      resultsTitle: 'Desafío Completado',
      statScore: 'Puntaje Total',
      statCorrect: 'Aciertos',
      statStreak: 'Mejor Racha',
      statAccuracy: 'Precisión',
      restartBtn: 'Jugar de Nuevo',
      changeModeBtn: 'Cambiar Modo',
      ranks: {
        master: {
          rank: 'Maestro de la Arena',
          summary:
            'Dominio sobresaliente de idioms y léxico académico en ambos idiomas. ¡Agilidad de nivel universitario!',
        },
        strategist: {
          rank: 'Estratega Bilingüe',
          summary:
            'Muy buen control del vocabulario avanzado y expresiones idiomáticas bajo presión de tiempo.',
        },
        explorer: {
          rank: 'Explorador Léxico',
          summary:
            'Buen punto de partida. Repasa las explicaciones y vuelve a intentar para encadenar rachas más largas.',
        },
        apprentice: {
          rank: 'Aprendiz en Ascenso',
          summary:
            'Cada ronda fortalece tu memoria bilingüe. Intenta de nuevo en el mismo modo o invierte la dirección.',
        },
      },
    },
    en: {
      langGroupAria: 'Interface language',
      soundOn: 'Sound: ON',
      soundOff: 'Muted',
      soundMuteAria: 'Mute sound effects',
      soundEnableAria: 'Enable sound effects',
      soundTitle: 'Toggle sound effects on or off',
      eyebrow: 'High School Challenge · English ↔ Spanish',
      subtitleHtml:
        'Test your bilingual agility with <strong>12 challenges</strong> covering idiomatic expressions (<em>idioms</em>) and advanced academic vocabulary.',
      rulesAria: 'Game rules',
      ruleQuestions: 'Questions',
      rulePerRound: 'Per round',
      ruleStreakBonus: 'Streak bonus',
      modeLabel: 'Choose your game direction',
      modeEnEsTitle: 'English to Spanish',
      modeEnEsDesc:
        'Read the idiom or academic term in English and pick its exact Spanish equivalent.',
      modeEsEnTitle: 'Spanish to English',
      modeEsEnDesc:
        'Start from the Spanish meaning and identify the matching English idiom or academic word.',
      startBtn: 'Start Arena',
      hudQuestion: 'Question',
      hudStreak: 'Streak:',
      hudScore: 'Pts:',
      timerLabel: 'Round timer',
      timerAria: 'Time remaining',
      categoryIdiom: 'Idiom',
      categoryAcademic: 'Academic Vocabulary',
      hintEnEs: 'Choose the exact Spanish equivalent',
      hintEsEn: 'Choose the equivalent English expression',
      optionsAria: 'Answer options',
      feedbackCorrect: 'Correct answer!',
      feedbackTimeout: 'Time is up (0s)',
      feedbackWrong: 'Incorrect answer',
      feedbackPointsZero: '+0 pts · Streak reset',
      feedbackPointsBase: (pts) => `+${pts} pts`,
      feedbackPointsBonus: (pts, bonus) => `+${pts} pts (+${bonus} streak)`,
      nextBtn: 'Next question',
      resultsBtn: 'View results',
      shortcutHtml: 'Shortcut: <kbd>Enter</kbd> key',
      resultsTitle: 'Challenge Complete',
      statScore: 'Total Score',
      statCorrect: 'Correct',
      statStreak: 'Best Streak',
      statAccuracy: 'Accuracy',
      restartBtn: 'Play Again',
      changeModeBtn: 'Change Mode',
      ranks: {
        master: {
          rank: 'Arena Master',
          summary:
            'Outstanding command of idioms and academic vocabulary in both languages. College-ready agility!',
        },
        strategist: {
          rank: 'Bilingual Strategist',
          summary:
            'Strong control of advanced vocabulary and idiomatic expressions under time pressure.',
        },
        explorer: {
          rank: 'Lexical Explorer',
          summary:
            'Solid starting point. Review the explanations and play again to chain longer streaks.',
        },
        apprentice: {
          rank: 'Rising Apprentice',
          summary:
            'Every round sharpens your bilingual recall. Try again in the same mode or flip the direction.',
        },
      },
    },
  });

  const QUESTION_BANK = [
    {
      id: 'idiom-1',
      categoryKey: 'idiom',
      en: 'Break the ice',
      es: 'Romper el hielo e iniciar una conversación',
      esDistractors: [
        'Cancelar un evento por mal clima',
        'Tomar una decisión irreversible',
        'Evitar hablar de un problema serio',
      ],
      enDistractors: ['Burn your bridges', 'Spill the beans', 'Miss the boat'],
      explanation: {
        es: 'Significa hacer o decir algo amable para aliviar la tensión inicial entre personas que aún no se conocen bien.',
        en: 'Means saying or doing something welcoming to ease initial tension among people who have just met.',
      },
      example: {
        es: 'Ejemplo: "A quick bilingual trivia game helped break the ice on the first day of class."',
        en: 'Example: "A quick bilingual trivia game helped break the ice on the first day of class."',
      },
    },
    {
      id: 'idiom-2',
      categoryKey: 'idiom',
      en: 'Hit the nail on the head',
      es: 'Dar en el clavo con total precisión',
      esDistractors: [
        'Cometer un error por apresurarse',
        'Trabajar sin descanso toda la noche',
        'Evadir una pregunta difícil en clase',
      ],
      enDistractors: [
        'Beat around the bush',
        'Bite off more than you can chew',
        'Pull someone’s leg',
      ],
      explanation: {
        es: 'Se usa cuando alguien identifica exactamente la causa de un problema o da una respuesta totalmente acertada.',
        en: 'Used when someone pinpoints the exact cause of an issue or gives a completely accurate answer.',
      },
      example: {
        es: 'Ejemplo: "Your essay thesis hit the nail on the head regarding renewable energy."',
        en: 'Example: "Your essay thesis hit the nail on the head regarding renewable energy."',
      },
    },
    {
      id: 'idiom-3',
      categoryKey: 'idiom',
      en: 'Bite the bullet',
      es: 'Afrontar con valentía una situación difícil',
      esDistractors: [
        'Rendirse antes de hacer el intento',
        'Reaccionar con enojo desmedido',
        'Postergar una tarea indefinidamente',
      ],
      enDistractors: ['Throw in the towel', 'Jump on the bandwagon', 'Sit on the fence'],
      explanation: {
        es: 'Expresa la decisión de enfrentar algo inevitable o incómodo con determinación en lugar de seguir evitándolo.',
        en: 'Expresses deciding to face an inevitable or uncomfortable task with resolve instead of putting it off.',
      },
      example: {
        es: 'Ejemplo: "I had to bite the bullet and deliver my science presentation in English."',
        en: 'Example: "I had to bite the bullet and deliver my science presentation in English."',
      },
    },
    {
      id: 'idiom-4',
      categoryKey: 'idiom',
      en: 'Cut corners',
      es: 'Ahorrar esfuerzo o dinero sacrificando calidad',
      esDistractors: [
        'Seguir cada regla al pie de la letra',
        'Buscar una ruta más larga y segura',
        'Mejorar un proyecto paso a paso',
      ],
      enDistractors: ['Go the extra mile', 'Play it by ear', 'Get out of hand'],
      explanation: {
        es: 'Describe hacer algo de forma rápida o barata saltándose pasos importantes, lo que suele empeorar el resultado.',
        en: 'Describes doing something quickly or cheaply by skipping essential steps, usually hurting quality.',
      },
      example: {
        es: 'Ejemplo: "Don’t cut corners when citing academic sources in your research paper."',
        en: 'Example: "Don’t cut corners when citing academic sources in your research paper."',
      },
    },
    {
      id: 'idiom-5',
      categoryKey: 'idiom',
      en: 'Under the weather',
      es: 'Sentirse indispuesto o algo enfermo',
      esDistractors: [
        'Estar muy entusiasmado por un viaje',
        'Trabajar al aire libre bajo presión',
        'Olvidar un compromiso importante',
      ],
      enDistractors: ['On cloud nine', 'Over the moon', 'In hot water'],
      explanation: {
        es: 'Es una forma cotidiana y amable en inglés de decir que alguien no se siente bien de salud o tiene poca energía.',
        en: 'A common, polite English expression for feeling slightly ill, unwell, or low on energy.',
      },
      example: {
        es: 'Ejemplo: "Mateo felt a bit under the weather, so he reviewed the notes from home."',
        en: 'Example: "Mateo felt a bit under the weather, so he reviewed the notes from home."',
      },
    },
    {
      id: 'idiom-6',
      categoryKey: 'idiom',
      en: 'Once in a blue moon',
      es: 'Muy de vez en cuando, casi nunca',
      esDistractors: [
        'Todos los días sin excepción',
        'Justo a la medianoche',
        'De forma repentina e inesperada',
      ],
      enDistractors: ['Around the clock', 'Out of the blue', 'At the drop of a hat'],
      explanation: {
        es: 'Indica que un evento ocurre con poquísima frecuencia, aludiendo a la rareza astronómica de una segunda luna llena en un mes.',
        en: 'Indicates that an event happens very rarely, referencing the rare occurrence of a second full moon in one month.',
      },
      example: {
        es: 'Ejemplo: "Our robotics club cancels a tournament once in a blue moon."',
        en: 'Example: "Our robotics club cancels a tournament once in a blue moon."',
      },
    },
    {
      id: 'acad-1',
      categoryKey: 'academic',
      en: 'Ubiquitous',
      es: 'Ubicuo; presente en todas partes al mismo tiempo',
      esDistractors: [
        'Escaso; difícil de hallar en la naturaleza',
        'Obsoleto; que cayó completamente en desuso',
        'Hostil; contrario al diálogo respetuoso',
      ],
      enDistractors: ['Scarce', 'Obsolete', 'Clandestine'],
      explanation: {
        es: 'Adjetivo formal muy usado en ensayos de tecnología y sociología para describir algo que parece estar en todo lugar.',
        en: 'A formal adjective common in technology and sociology essays to describe something present everywhere.',
      },
      example: {
        es: 'Ejemplo: "Smartphones have become ubiquitous tools in modern high school classrooms."',
        en: 'Example: "Smartphones have become ubiquitous tools in modern high school classrooms."',
      },
    },
    {
      id: 'acad-2',
      categoryKey: 'academic',
      en: 'Mitigate',
      es: 'Mitigar; reducir la gravedad o impacto de algo',
      esDistractors: [
        'Exacerbar; empeorar deliberadamente un conflicto',
        'Proliferar; multiplicarse sin control',
        'Divergir; separarse en direcciones opuestas',
      ],
      enDistractors: ['Exacerbate', 'Fabricate', 'Proliferate'],
      explanation: {
        es: 'Verbo académico clave en ciencias ambientales, economía y política para referirse a atenuar daños o riesgos.',
        en: 'A key academic verb in environmental science, economics, and policy meaning to lessen harm or risk.',
      },
      example: {
        es: 'Ejemplo: "Urban tree canopies help mitigate extreme summer heat in cities."',
        en: 'Example: "Urban tree canopies help mitigate extreme summer heat in cities."',
      },
    },
    {
      id: 'acad-3',
      categoryKey: 'academic',
      en: 'Ambiguous',
      es: 'Ambiguo; abierto a más de una interpretación',
      esDistractors: [
        'Unívoco; con un único significado exacto',
        'Irrefutable; imposible de contradecir',
        'Redundante; repetido sin necesidad',
      ],
      enDistractors: ['Explicit', 'Unanimous', 'Irrefutable'],
      explanation: {
        es: 'Se aplica a enunciados, datos o instrucciones poco claros que pueden entenderse de varias maneras distintas.',
        en: 'Describes unclear statements, data, or instructions that can be interpreted in more than one way.',
      },
      example: {
        es: 'Ejemplo: "The prompt was too ambiguous, so students asked for clearer criteria."',
        en: 'Example: "The prompt was too ambiguous, so students asked for clearer criteria."',
      },
    },
    {
      id: 'acad-4',
      categoryKey: 'academic',
      en: 'Corroborate',
      es: 'Corroborar; confirmar un dato o teoría con evidencia',
      esDistractors: [
        'Refutar; demostrar que una hipótesis es falsa',
        'Especular; suponer sin pruebas sólidas',
        'Omitir; dejar fuera información relevante',
      ],
      enDistractors: ['Refute', 'Speculate', 'Neglect'],
      explanation: {
        es: 'Fundamental en investigación científica e historia: respaldar una afirmación previa mediante pruebas independientes.',
        en: 'Essential in scientific and historical research: supporting a claim or finding with independent evidence.',
      },
      example: {
        es: 'Ejemplo: "Laboratory measurements corroborated the team’s initial hypothesis."',
        en: 'Example: "Laboratory measurements corroborated the team’s initial hypothesis."',
      },
    },
    {
      id: 'acad-5',
      categoryKey: 'academic',
      en: 'Ephemeral',
      es: 'Efímero; de duración muy breve o pasajera',
      esDistractors: [
        'Perpetuo; que permanece de forma continua',
        'Riguroso; estricto en su método de análisis',
        'Tangible; perceptible mediante el tacto',
      ],
      enDistractors: ['Perpetual', 'Rigorous', 'Substantial'],
      explanation: {
        es: 'Adjetivo literario y científico para describir fenómenos, modas o instantes que desaparecen rápidamente.',
        en: 'A literary and scientific adjective for phenomena, trends, or moments that last a very short time.',
      },
      example: {
        es: 'Ejemplo: "Social media trends are often ephemeral compared to classic literature."',
        en: 'Example: "Social media trends are often ephemeral compared to classic literature."',
      },
    },
    {
      id: 'acad-6',
      categoryKey: 'academic',
      en: 'Pragmatic',
      es: 'Pragmático; orientado a soluciones prácticas y reales',
      esDistractors: [
        'Dogmático; aferrado a ideas sin flexibilidad',
        'Utópico; idealista pero irrealizable',
        'Frívolo; superficial o poco serio',
      ],
      enDistractors: ['Dogmatic', 'Idealistic', 'Arbitrary'],
      explanation: {
        es: 'Describe un enfoque realista y funcional que prioriza lo que funciona en la práctica sobre la teoría abstracta.',
        en: 'Describes a realistic, results-oriented approach focused on what works in practice rather than pure theory.',
      },
      example: {
        es: 'Ejemplo: "The student council proposed a pragmatic schedule for exam preparation."',
        en: 'Example: "The student council proposed a pragmatic schedule for exam preparation."',
      },
    },
  ];

  /* ========================================================================
     Estado del Juego y Referencias al DOM
     ======================================================================== */

  const state = {
    uiLang: loadLanguagePreference(),
    mode: GAME_CONFIG.MODES.EN_ES,
    deck: [],
    currentIndex: 0,
    score: 0,
    correctCount: 0,
    streak: 0,
    bestStreak: 0,
    isRoundLocked: false,
    timerId: null,
    deadlineMs: 0,
    currentCorrectAnswer: '',
    lastFeedback: null,
    lastAccuracy: null,
    isSoundEnabled: loadSoundPreference(),
    audioCtx: null,
  };

  const dom = {
    screens: {
      start: document.getElementById('start-screen'),
      game: document.getElementById('game-screen'),
      results: document.getElementById('results-screen'),
    },
    langEsBtn: document.getElementById('lang-es-btn'),
    langEnBtn: document.getElementById('lang-en-btn'),
    soundToggleBtn: document.getElementById('sound-toggle-btn'),
    soundToggleLabel: document.getElementById('sound-toggle-label'),
    iconSoundOn: document.getElementById('icon-sound-on'),
    iconSoundOff: document.getElementById('icon-sound-off'),
    i18nNodes: Array.from(document.querySelectorAll('[data-i18n]')),
    i18nHtmlNodes: Array.from(document.querySelectorAll('[data-i18n-html]')),
    i18nAriaNodes: Array.from(document.querySelectorAll('[data-i18n-aria]')),
    modeCards: Array.from(document.querySelectorAll('.mode-card')),
    startBtn: document.getElementById('start-btn'),
    questionCounter: document.getElementById('question-counter'),
    activeModeBadge: document.getElementById('active-mode-badge'),
    streakBadge: document.getElementById('streak-badge'),
    streakValue: document.getElementById('streak-value'),
    scoreValue: document.getElementById('score-value'),
    timerSeconds: document.getElementById('timer-seconds'),
    timerProgressbar: document.getElementById('timer-progressbar'),
    timerFill: document.getElementById('timer-fill'),
    questionCategory: document.getElementById('question-category'),
    directionHint: document.getElementById('direction-hint'),
    questionPrompt: document.getElementById('question-prompt'),
    optionsGrid: document.getElementById('options-grid'),
    feedbackPanel: document.getElementById('feedback-panel'),
    feedbackStatus: document.getElementById('feedback-status'),
    feedbackPoints: document.getElementById('feedback-points'),
    feedbackExplanation: document.getElementById('feedback-explanation'),
    feedbackExample: document.getElementById('feedback-example'),
    nextBtn: document.getElementById('next-btn'),
    resultsRank: document.getElementById('results-rank'),
    resultsSummary: document.getElementById('results-summary'),
    finalScore: document.getElementById('final-score'),
    finalCorrect: document.getElementById('final-correct'),
    finalStreak: document.getElementById('final-streak'),
    finalAccuracy: document.getElementById('final-accuracy'),
    restartBtn: document.getElementById('restart-btn'),
    changeModeBtn: document.getElementById('change-mode-btn'),
  };

  /* ========================================================================
     Utilidades e Internacionalización (i18n en tiempo real)
     ======================================================================== */

  function shuffleArray(items) {
    const copy = items.slice();
    for (let i = copy.length - 1; i > 0; i -= 1) {
      const j = Math.floor(Math.random() * (i + 1));
      const temp = copy[i];
      copy[i] = copy[j];
      copy[j] = temp;
    }
    return copy;
  }

  function showScreen(targetKey) {
    Object.entries(dom.screens).forEach(([key, section]) => {
      const isTarget = key === targetKey;
      section.hidden = !isTarget;
      section.classList.toggle('is-active', isTarget);
    });
  }

  function formatModeLabel(mode) {
    return mode === GAME_CONFIG.MODES.EN_ES ? 'EN → ES' : 'ES → EN';
  }

  function t(key) {
    const dict = I18N[state.uiLang] || I18N.es;
    return dict[key];
  }

  function loadLanguagePreference() {
    try {
      const saved = window.localStorage.getItem(GAME_CONFIG.LANG_STORAGE_KEY);
      return saved === GAME_CONFIG.LANGUAGES.EN
        ? GAME_CONFIG.LANGUAGES.EN
        : GAME_CONFIG.LANGUAGES.ES;
    } catch (_err) {
      return GAME_CONFIG.LANGUAGES.ES;
    }
  }

  function saveLanguagePreference(lang) {
    try {
      window.localStorage.setItem(GAME_CONFIG.LANG_STORAGE_KEY, lang);
    } catch (_err) {
      /* Ignora errores de almacenamiento */
    }
  }

  function syncLanguageSwitcherUI() {
    const isEs = state.uiLang === GAME_CONFIG.LANGUAGES.ES;
    dom.langEsBtn.classList.toggle('is-active', isEs);
    dom.langEsBtn.setAttribute('aria-pressed', String(isEs));
    dom.langEnBtn.classList.toggle('is-active', !isEs);
    dom.langEnBtn.setAttribute('aria-pressed', String(!isEs));
  }

  function applyStaticTranslations() {
    if (document.documentElement) {
      document.documentElement.lang = state.uiLang;
    }

    dom.i18nNodes.forEach((node) => {
      const key = node.dataset.i18n;
      const value = t(key);
      if (typeof value === 'string') {
        node.textContent = value;
      }
    });

    dom.i18nHtmlNodes.forEach((node) => {
      const key = node.dataset.i18nHtml;
      const value = t(key);
      if (typeof value === 'string') {
        node.innerHTML = value;
      }
    });

    dom.i18nAriaNodes.forEach((node) => {
      const key = node.dataset.i18nAria;
      const value = t(key);
      if (typeof value === 'string') {
        node.setAttribute('aria-label', value);
      }
    });
  }

  function renderQuestionMeta() {
    const item = state.deck[state.currentIndex];
    if (!item) return;

    const isEnToEs = state.mode === GAME_CONFIG.MODES.EN_ES;
    dom.questionCategory.textContent =
      item.categoryKey === 'idiom' ? t('categoryIdiom') : t('categoryAcademic');
    dom.directionHint.textContent = isEnToEs ? t('hintEnEs') : t('hintEsEn');
  }

  function renderFeedbackContent() {
    if (!state.lastFeedback) return;

    const item = state.deck[state.currentIndex];
    const { isCorrect, isTimeout, pointsEarned } = state.lastFeedback;
    const isLastQuestion = state.currentIndex >= state.deck.length - 1;

    if (isCorrect) {
      dom.feedbackStatus.textContent = t('feedbackCorrect');
      const bonus = pointsEarned - GAME_CONFIG.BASE_POINTS;
      dom.feedbackPoints.textContent =
        bonus > 0
          ? t('feedbackPointsBonus')(pointsEarned, bonus)
          : t('feedbackPointsBase')(pointsEarned);
    } else if (isTimeout) {
      dom.feedbackStatus.textContent = t('feedbackTimeout');
      dom.feedbackPoints.textContent = t('feedbackPointsZero');
    } else {
      dom.feedbackStatus.textContent = t('feedbackWrong');
      dom.feedbackPoints.textContent = t('feedbackPointsZero');
    }

    dom.feedbackExplanation.textContent = item.explanation[state.uiLang];
    dom.feedbackExample.textContent = item.example[state.uiLang];
    dom.nextBtn.textContent = isLastQuestion ? t('resultsBtn') : t('nextBtn');
  }

  function renderResultsText() {
    if (state.lastAccuracy === null) return;
    const { rank, summary } = getPerformanceRank(state.lastAccuracy);
    dom.resultsRank.textContent = rank;
    dom.resultsSummary.textContent = summary;
  }

  function applyLanguage() {
    syncLanguageSwitcherUI();
    applyStaticTranslations();
    syncSoundToggleUI();

    if (!dom.screens.game.hidden && state.deck.length > 0) {
      renderQuestionMeta();
      if (state.isRoundLocked && !dom.feedbackPanel.hidden) {
        renderFeedbackContent();
      }
    }

    if (!dom.screens.results.hidden && state.lastAccuracy !== null) {
      renderResultsText();
    }
  }

  function setLanguage(lang) {
    if (lang !== GAME_CONFIG.LANGUAGES.ES && lang !== GAME_CONFIG.LANGUAGES.EN) return;
    if (state.uiLang === lang) return;

    state.uiLang = lang;
    saveLanguagePreference(lang);
    applyLanguage();
  }

  /* ========================================================================
     Motor de Sonido (Web Audio API sin dependencias externas)
     ======================================================================== */

  function loadSoundPreference() {
    try {
      const saved = window.localStorage.getItem(GAME_CONFIG.SOUND_STORAGE_KEY);
      return saved === null ? true : saved === 'true';
    } catch (_err) {
      return true;
    }
  }

  function saveSoundPreference(enabled) {
    try {
      window.localStorage.setItem(GAME_CONFIG.SOUND_STORAGE_KEY, String(enabled));
    } catch (_err) {
      /* Ignora errores de almacenamiento en modos restringidos */
    }
  }

  function ensureAudioContext() {
    const AudioCtx = window.AudioContext || window.webkitAudioContext;
    if (!AudioCtx) return null;

    if (!state.audioCtx) {
      state.audioCtx = new AudioCtx();
    }
    if (state.audioCtx.state === 'suspended' && typeof state.audioCtx.resume === 'function') {
      state.audioCtx.resume().catch(() => {});
    }
    return state.audioCtx;
  }

  function scheduleTone(
    ctx,
    { freqStart, freqEnd, type = 'sine', duration = 0.14, delay = 0, volume = 0.14 }
  ) {
    const startTime = ctx.currentTime + delay;
    const oscillator = ctx.createOscillator();
    const gainNode = ctx.createGain();

    oscillator.type = type;
    oscillator.frequency.setValueAtTime(freqStart, startTime);
    if (freqEnd !== undefined) {
      oscillator.frequency.exponentialRampToValueAtTime(
        Math.max(1, freqEnd),
        startTime + duration
      );
    }

    gainNode.gain.setValueAtTime(0.0001, startTime);
    gainNode.gain.linearRampToValueAtTime(volume, startTime + 0.015);
    gainNode.gain.exponentialRampToValueAtTime(0.0001, startTime + duration);

    oscillator.connect(gainNode);
    gainNode.connect(ctx.destination);

    oscillator.start(startTime);
    oscillator.stop(startTime + duration + 0.02);
  }

  function playCue(notes) {
    if (!state.isSoundEnabled) return;
    const ctx = ensureAudioContext();
    if (!ctx) return;

    notes.forEach((note) => scheduleTone(ctx, note));
  }

  function playCorrectSound() {
    playCue([
      { freqStart: 523.25, type: 'triangle', duration: 0.11, delay: 0, volume: 0.15 },
      {
        freqStart: 659.25,
        freqEnd: 783.99,
        type: 'triangle',
        duration: 0.16,
        delay: 0.08,
        volume: 0.16,
      },
    ]);
  }

  function playWrongSound() {
    playCue([
      {
        freqStart: 246.94,
        freqEnd: 174.61,
        type: 'triangle',
        duration: 0.22,
        delay: 0,
        volume: 0.15,
      },
      {
        freqStart: 164.81,
        freqEnd: 130.81,
        type: 'sine',
        duration: 0.18,
        delay: 0.07,
        volume: 0.12,
      },
    ]);
  }

  function playTimeoutSound() {
    playCue([
      { freqStart: 440, type: 'sine', duration: 0.1, delay: 0, volume: 0.14 },
      {
        freqStart: 329.63,
        freqEnd: 261.63,
        type: 'triangle',
        duration: 0.2,
        delay: 0.13,
        volume: 0.15,
      },
    ]);
  }

  function playVictorySound() {
    playCue([
      { freqStart: 523.25, type: 'triangle', duration: 0.12, delay: 0, volume: 0.15 },
      { freqStart: 659.25, type: 'triangle', duration: 0.12, delay: 0.1, volume: 0.15 },
      { freqStart: 783.99, type: 'triangle', duration: 0.14, delay: 0.2, volume: 0.16 },
      { freqStart: 1046.5, type: 'triangle', duration: 0.34, delay: 0.32, volume: 0.18 },
    ]);
  }

  function syncSoundToggleUI() {
    const enabled = state.isSoundEnabled;
    dom.soundToggleBtn.classList.toggle('is-sound-on', enabled);
    dom.soundToggleBtn.classList.toggle('is-muted', !enabled);
    dom.soundToggleBtn.setAttribute('aria-pressed', String(enabled));
    dom.soundToggleBtn.setAttribute(
      'aria-label',
      enabled ? t('soundMuteAria') : t('soundEnableAria')
    );
    dom.soundToggleBtn.setAttribute('title', t('soundTitle'));
    dom.iconSoundOn.hidden = !enabled;
    dom.iconSoundOff.hidden = enabled;
    dom.soundToggleLabel.textContent = enabled ? t('soundOn') : t('soundOff');
  }

  function toggleSound() {
    state.isSoundEnabled = !state.isSoundEnabled;
    saveSoundPreference(state.isSoundEnabled);
    syncSoundToggleUI();
    if (state.isSoundEnabled) {
      playCue([{ freqStart: 587.33, type: 'sine', duration: 0.09, delay: 0, volume: 0.1 }]);
    }
  }

  /* ========================================================================
     Lógica de Temporizador (15 segundos sin deriva)
     ======================================================================== */

  function stopTimer() {
    if (state.timerId !== null) {
      window.clearInterval(state.timerId);
      state.timerId = null;
    }
  }

  function updateTimerDisplay(remainingMs) {
    const totalMs = GAME_CONFIG.TIME_PER_QUESTION_SEC * 1000;
    const clampedMs = Math.max(0, remainingMs);
    const secondsLeft = Math.ceil(clampedMs / 1000);
    const percentage = (clampedMs / totalMs) * 100;

    dom.timerSeconds.textContent = `${secondsLeft}s`;
    dom.timerFill.style.width = `${percentage}%`;
    dom.timerProgressbar.setAttribute('aria-valuenow', String(secondsLeft));

    const isWarning = secondsLeft <= 5 && secondsLeft > 3;
    const isCritical = secondsLeft <= 3;

    dom.timerSeconds.classList.toggle('is-warning', isWarning);
    dom.timerSeconds.classList.toggle('is-critical', isCritical);
    dom.timerFill.classList.toggle('is-warning', isWarning);
    dom.timerFill.classList.toggle('is-critical', isCritical);
  }

  function startTimer() {
    stopTimer();
    const totalMs = GAME_CONFIG.TIME_PER_QUESTION_SEC * 1000;
    state.deadlineMs = Date.now() + totalMs;
    updateTimerDisplay(totalMs);

    state.timerId = window.setInterval(() => {
      const remainingMs = state.deadlineMs - Date.now();
      updateTimerDisplay(remainingMs);
      if (remainingMs <= 0) {
        stopTimer();
        handleTimeout();
      }
    }, 60);
  }

  /* ========================================================================
     Flujo del Juego
     ======================================================================== */

  function selectMode(mode) {
    state.mode = mode;
    dom.modeCards.forEach((card) => {
      const isMatch = card.dataset.mode === mode;
      card.classList.toggle('is-selected', isMatch);
      card.setAttribute('aria-pressed', String(isMatch));
    });
  }

  function startGame() {
    stopTimer();
    state.deck = shuffleArray(QUESTION_BANK).slice(0, GAME_CONFIG.TOTAL_QUESTIONS);
    state.currentIndex = 0;
    state.score = 0;
    state.correctCount = 0;
    state.streak = 0;
    state.bestStreak = 0;
    state.isRoundLocked = false;
    state.lastFeedback = null;
    state.lastAccuracy = null;

    dom.activeModeBadge.textContent = formatModeLabel(state.mode);
    showScreen('game');
    renderRound();
  }

  function updateHud() {
    dom.questionCounter.textContent = `${state.currentIndex + 1} / ${state.deck.length}`;
    dom.streakValue.textContent = String(state.streak);
    dom.scoreValue.textContent = String(state.score);
  }

  function pulseStreakBadge() {
    dom.streakBadge.classList.remove('is-pulsing');
    void dom.streakBadge.offsetWidth;
    dom.streakBadge.classList.add('is-pulsing');
  }

  function renderRound() {
    const item = state.deck[state.currentIndex];
    const isEnToEs = state.mode === GAME_CONFIG.MODES.EN_ES;

    state.isRoundLocked = false;
    state.lastFeedback = null;
    state.currentCorrectAnswer = isEnToEs ? item.es : item.en;

    const promptText = isEnToEs ? item.en : item.es;
    const distractors = isEnToEs ? item.esDistractors : item.enDistractors;
    const options = shuffleArray([state.currentCorrectAnswer, ...distractors]);

    updateHud();
    dom.feedbackPanel.hidden = true;
    dom.feedbackPanel.classList.remove('is-correct', 'is-wrong');

    renderQuestionMeta();
    dom.questionPrompt.textContent = promptText;

    dom.optionsGrid.innerHTML = '';
    options.forEach((optionText, idx) => {
      const button = document.createElement('button');
      button.type = 'button';
      button.className = 'option-btn';
      button.dataset.option = optionText;
      button.dataset.index = String(idx);

      const keyCap = document.createElement('span');
      keyCap.className = 'option-key';
      keyCap.textContent = String(idx + 1);

      const label = document.createElement('span');
      label.className = 'option-text';
      label.textContent = optionText;

      button.append(keyCap, label);
      button.addEventListener('click', () => handleAnswer(optionText, button));
      dom.optionsGrid.appendChild(button);
    });

    startTimer();
  }

  function revealOptionsState(selectedButton, isCorrect) {
    const buttons = Array.from(dom.optionsGrid.querySelectorAll('.option-btn'));
    buttons.forEach((btn) => {
      btn.disabled = true;
      const isRightOption = btn.dataset.option === state.currentCorrectAnswer;

      if (isRightOption) {
        btn.classList.add('is-correct');
      } else if (btn === selectedButton && !isCorrect) {
        btn.classList.add('is-wrong');
      } else {
        btn.classList.add('is-dimmed');
      }
    });
  }

  function showFeedback(feedbackState) {
    state.lastFeedback = feedbackState;
    dom.feedbackPanel.classList.remove('is-correct', 'is-wrong');
    dom.feedbackPanel.classList.add(feedbackState.isCorrect ? 'is-correct' : 'is-wrong');
    renderFeedbackContent();
    dom.feedbackPanel.hidden = false;
  }

  function handleAnswer(selectedText, selectedButton) {
    if (state.isRoundLocked) return;

    state.isRoundLocked = true;
    stopTimer();

    const isCorrect = selectedText === state.currentCorrectAnswer;
    let pointsEarned = 0;

    if (isCorrect) {
      state.correctCount += 1;
      state.streak += 1;
      if (state.streak > state.bestStreak) {
        state.bestStreak = state.streak;
      }
      const streakBonus = (state.streak - 1) * GAME_CONFIG.STREAK_BONUS;
      pointsEarned = GAME_CONFIG.BASE_POINTS + streakBonus;
      state.score += pointsEarned;
      pulseStreakBadge();
      playCorrectSound();
    } else {
      state.streak = 0;
      playWrongSound();
    }

    updateHud();
    revealOptionsState(selectedButton, isCorrect);
    showFeedback({ isCorrect, isTimeout: false, pointsEarned });
  }

  function handleTimeout() {
    if (state.isRoundLocked) return;

    state.isRoundLocked = true;
    state.streak = 0;

    playTimeoutSound();
    updateHud();
    revealOptionsState(null, false);
    showFeedback({ isCorrect: false, isTimeout: true, pointsEarned: 0 });
  }

  function advanceRound() {
    if (state.currentIndex + 1 < state.deck.length) {
      state.currentIndex += 1;
      renderRound();
    } else {
      renderResults();
    }
  }

  function getPerformanceRank(accuracy) {
    const ranks = t('ranks');
    if (accuracy >= 90) return ranks.master;
    if (accuracy >= 70) return ranks.strategist;
    if (accuracy >= 50) return ranks.explorer;
    return ranks.apprentice;
  }

  function renderResults() {
    stopTimer();
    const total = state.deck.length;
    const accuracy = Math.round((state.correctCount / total) * 100);
    state.lastAccuracy = accuracy;

    renderResultsText();
    dom.finalScore.textContent = String(state.score);
    dom.finalCorrect.textContent = `${state.correctCount} / ${total}`;
    dom.finalStreak.textContent = String(state.bestStreak);
    dom.finalAccuracy.textContent = `${accuracy}%`;

    showScreen('results');
    if (accuracy >= GAME_CONFIG.WIN_ACCURACY_THRESHOLD) {
      playVictorySound();
    }
  }

  /* ========================================================================
     Eventos e Inicialización
     ======================================================================== */

  applyLanguage();

  dom.langEsBtn.addEventListener('click', () => setLanguage(GAME_CONFIG.LANGUAGES.ES));
  dom.langEnBtn.addEventListener('click', () => setLanguage(GAME_CONFIG.LANGUAGES.EN));
  dom.soundToggleBtn.addEventListener('click', toggleSound);

  dom.modeCards.forEach((card) => {
    card.addEventListener('click', () => {
      selectMode(card.dataset.mode);
    });
  });

  dom.startBtn.addEventListener('click', startGame);
  dom.nextBtn.addEventListener('click', advanceRound);
  dom.restartBtn.addEventListener('click', startGame);
  dom.changeModeBtn.addEventListener('click', () => {
    stopTimer();
    showScreen('start');
  });

  document.addEventListener('keydown', (event) => {
    if (dom.screens.game.hidden) return;

    if (!state.isRoundLocked && ['1', '2', '3', '4'].includes(event.key)) {
      const optionIndex = Number(event.key) - 1;
      const targetButton = dom.optionsGrid.querySelector(
        `.option-btn[data-index="${optionIndex}"]`
      );
      if (targetButton) {
        targetButton.click();
      }
      return;
    }

    if (
      state.isRoundLocked &&
      event.key === 'Enter' &&
      !dom.feedbackPanel.hidden &&
      document.activeElement !== dom.nextBtn
    ) {
      event.preventDefault();
      advanceRound();
    }
  });
})();
