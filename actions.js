'use strict';

(function () {
  /* ========================================================================
     Configuración y Banco Curricular (12 preguntas: 6 Idioms + 6 Académicas)
     ======================================================================== */

  const GAME_CONFIG = Object.freeze({
    TOTAL_QUESTIONS: 12,
    TIME_PER_QUESTION_SEC: 15,
    BASE_POINTS: 100,
    STREAK_BONUS: 25,
    MODES: {
      EN_ES: 'EN_ES',
      ES_EN: 'ES_EN',
    },
  });

  const QUESTION_BANK = [
    {
      id: 'idiom-1',
      category: 'Idiom',
      en: 'Break the ice',
      es: 'Romper el hielo e iniciar una conversación',
      esDistractors: [
        'Cancelar un evento por mal clima',
        'Tomar una decisión irreversible',
        'Evitar hablar de un problema serio',
      ],
      enDistractors: [
        'Burn your bridges',
        'Spill the beans',
        'Miss the boat',
      ],
      explanation:
        'Significa hacer o decir algo amable para aliviar la tensión inicial entre personas que aún no se conocen bien.',
      example:
        'Ejemplo: "A quick bilingual trivia game helped break the ice on the first day of class."',
    },
    {
      id: 'idiom-2',
      category: 'Idiom',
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
      explanation:
        'Se usa cuando alguien identifica exactamente la causa de un problema o da una respuesta totalmente acertada.',
      example:
        'Ejemplo: "Your essay thesis hit the nail on the head regarding renewable energy."',
    },
    {
      id: 'idiom-3',
      category: 'Idiom',
      en: 'Bite the bullet',
      es: 'Afrontar con valentía una situación difícil',
      esDistractors: [
        'Rendirse antes de hacer el intento',
        'Reaccionar con enojo desmedido',
        'Postergar una tarea indefinidamente',
      ],
      enDistractors: [
        'Throw in the towel',
        'Jump on the bandwagon',
        'Sit on the fence',
      ],
      explanation:
        'Expresa la decisión de enfrentar algo inevitable o incómodo con determinación en lugar de seguir evitándolo.',
      example:
        'Ejemplo: "I had to bite the bullet and deliver my science presentation in English."',
    },
    {
      id: 'idiom-4',
      category: 'Idiom',
      en: 'Cut corners',
      es: 'Ahorrar esfuerzo o dinero sacrificando calidad',
      esDistractors: [
        'Seguir cada regla al pie de la letra',
        'Buscar una ruta más larga y segura',
        'Mejorar un proyecto paso a paso',
      ],
      enDistractors: [
        'Go the extra mile',
        'Play it by ear',
        'Get out of hand',
      ],
      explanation:
        'Describe hacer algo de forma rápida o barata saltándose pasos importantes, lo que suele empeorar el resultado.',
      example:
        'Ejemplo: "Don’t cut corners when citing academic sources in your research paper."',
    },
    {
      id: 'idiom-5',
      category: 'Idiom',
      en: 'Under the weather',
      es: 'Sentirse indispuesto o algo enfermo',
      esDistractors: [
        'Estar muy entusiasmado por un viaje',
        'Trabajar al aire libre bajo presión',
        'Olvidar un compromiso importante',
      ],
      enDistractors: [
        'On cloud nine',
        'Over the moon',
        'In hot water',
      ],
      explanation:
        'Es una forma cotidiana y amable en inglés de decir que alguien no se siente bien de salud o tiene poca energía.',
      example:
        'Ejemplo: "Mateo felt a bit under the weather, so he reviewed the notes from home."',
    },
    {
      id: 'idiom-6',
      category: 'Idiom',
      en: 'Once in a blue moon',
      es: 'Muy de vez en cuando, casi nunca',
      esDistractors: [
        'Todos los días sin excepción',
        'Justo a la medianoche',
        'De forma repentina e inesperada',
      ],
      enDistractors: [
        'Around the clock',
        'Out of the blue',
        'At the drop of a hat',
      ],
      explanation:
        'Indica que un evento ocurre con poquísima frecuencia, aludiendo a la rareza astronómica de una segunda luna llena en un mes.',
      example:
        'Ejemplo: "Our robotics club cancels a tournament once in a blue moon."',
    },
    {
      id: 'acad-1',
      category: 'Vocabulario Académico',
      en: 'Ubiquitous',
      es: 'Ubicuo; presente en todas partes al mismo tiempo',
      esDistractors: [
        'Escaso; difícil de hallar en la naturaleza',
        'Obsoleto; que cayó completamente en desuso',
        'Hostil; contrario al diálogo respetuoso',
      ],
      enDistractors: [
        'Scarce',
        'Obsolete',
        'Clandestine',
      ],
      explanation:
        'Adjetivo formal muy usado en ensayos de tecnología y sociología para describir algo que parece estar en todo lugar.',
      example:
        'Ejemplo: "Smartphones have become ubiquitous tools in modern high school classrooms."',
    },
    {
      id: 'acad-2',
      category: 'Vocabulario Académico',
      en: 'Mitigate',
      es: 'Mitigar; reducir la gravedad o impacto de algo',
      esDistractors: [
        'Exacerbar; empeorar deliberadamente un conflicto',
        'Proliferar; multiplicarse sin control',
        'Divergir; separarse en direcciones opuestas',
      ],
      enDistractors: [
        'Exacerbate',
        'Fabricate',
        'Proliferate',
      ],
      explanation:
        'Verbo académico clave en ciencias ambientales, economía y política para referirse a atenuar daños o riesgos.',
      example:
        'Ejemplo: "Urban tree canopies help mitigate extreme summer heat in cities."',
    },
    {
      id: 'acad-3',
      category: 'Vocabulario Académico',
      en: 'Ambiguous',
      es: 'Ambiguo; abierto a más de una interpretación',
      esDistractors: [
        'Unívoco; con un único significado exacto',
        'Irrefutable; imposible de contradecir',
        'Redundante; repetido sin necesidad',
      ],
      enDistractors: [
        'Explicit',
        'Unanimous',
        'Irrefutable',
      ],
      explanation:
        'Se aplica a enunciados, datos o instrucciones poco claros que pueden entenderse de varias maneras distintas.',
      example:
        'Ejemplo: "The prompt was too ambiguous, so students asked for clearer criteria."',
    },
    {
      id: 'acad-4',
      category: 'Vocabulario Académico',
      en: 'Corroborate',
      es: 'Corroborar; confirmar un dato o teoría con evidencia',
      esDistractors: [
        'Refutar; demostrar que una hipótesis es falsa',
        'Especular; suponer sin pruebas sólidas',
        'Omitir; dejar fuera información relevante',
      ],
      enDistractors: [
        'Refute',
        'Speculate',
        'Neglect',
      ],
      explanation:
        'Fundamental en investigación científica e historia: respaldar una afirmación previa mediante pruebas independientes.',
      example:
        'Ejemplo: "Laboratory measurements corroborated the team’s initial hypothesis."',
    },
    {
      id: 'acad-5',
      category: 'Vocabulario Académico',
      en: 'Ephemeral',
      es: 'Efímero; de duración muy breve o pasajera',
      esDistractors: [
        'Perpetuo; que permanece de forma continua',
        'Riguroso; estricto en su método de análisis',
        'Tangible; perceptible mediante el tacto',
      ],
      enDistractors: [
        'Perpetual',
        'Rigorous',
        'Substantial',
      ],
      explanation:
        'Adjetivo literario y científico para describir fenómenos, modas o instantes que desaparecen rápidamente.',
      example:
        'Ejemplo: "Social media trends are often ephemeral compared to classic literature."',
    },
    {
      id: 'acad-6',
      category: 'Vocabulario Académico',
      en: 'Pragmatic',
      es: 'Pragmático; orientado a soluciones prácticas y reales',
      esDistractors: [
        'Dogmático; aferrado a ideas sin flexibilidad',
        'Utópico; idealista pero irrealizable',
        'Frívolo; superficial o poco serio',
      ],
      enDistractors: [
        'Dogmatic',
        'Idealistic',
        'Arbitrary',
      ],
      explanation:
        'Describe un enfoque realista y funcional que prioriza lo que funciona en la práctica sobre la teoría abstracta.',
      example:
        'Ejemplo: "The student council proposed a pragmatic schedule for exam preparation."',
    },
  ];

  /* ========================================================================
     Estado del Juego y Referencias al DOM
     ======================================================================== */

  const state = {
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
  };

  const dom = {
    screens: {
      start: document.getElementById('start-screen'),
      game: document.getElementById('game-screen'),
      results: document.getElementById('results-screen'),
    },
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
     Utilidades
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
    state.currentCorrectAnswer = isEnToEs ? item.es : item.en;

    const promptText = isEnToEs ? item.en : item.es;
    const distractors = isEnToEs ? item.esDistractors : item.enDistractors;
    const options = shuffleArray([state.currentCorrectAnswer, ...distractors]);

    updateHud();
    dom.feedbackPanel.hidden = true;
    dom.feedbackPanel.classList.remove('is-correct', 'is-wrong');

    dom.questionCategory.textContent = item.category;
    dom.directionHint.textContent = isEnToEs
      ? 'Elige el equivalente correcto en español'
      : 'Elige la expresión equivalente en inglés';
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

  function showFeedback({ isCorrect, isTimeout, pointsEarned }) {
    const item = state.deck[state.currentIndex];
    const isLastQuestion = state.currentIndex >= state.deck.length - 1;

    dom.feedbackPanel.classList.remove('is-correct', 'is-wrong');
    dom.feedbackPanel.classList.add(isCorrect ? 'is-correct' : 'is-wrong');

    if (isCorrect) {
      dom.feedbackStatus.textContent = '¡Respuesta correcta!';
      const bonus = pointsEarned - GAME_CONFIG.BASE_POINTS;
      dom.feedbackPoints.textContent =
        bonus > 0 ? `+${pointsEarned} pts (+${bonus} racha)` : `+${pointsEarned} pts`;
    } else if (isTimeout) {
      dom.feedbackStatus.textContent = 'Tiempo agotado (0s)';
      dom.feedbackPoints.textContent = '+0 pts · Racha reiniciada';
    } else {
      dom.feedbackStatus.textContent = 'Respuesta incorrecta';
      dom.feedbackPoints.textContent = '+0 pts · Racha reiniciada';
    }

    dom.feedbackExplanation.textContent = item.explanation;
    dom.feedbackExample.textContent = item.example;
    dom.nextBtn.textContent = isLastQuestion ? 'Ver resultados' : 'Siguiente pregunta';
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
    } else {
      state.streak = 0;
    }

    updateHud();
    revealOptionsState(selectedButton, isCorrect);
    showFeedback({ isCorrect, isTimeout: false, pointsEarned });
  }

  function handleTimeout() {
    if (state.isRoundLocked) return;

    state.isRoundLocked = true;
    state.streak = 0;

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
    if (accuracy >= 90) {
      return {
        rank: 'Maestro de la Arena',
        summary:
          'Dominio sobresaliente de idioms y léxico académico en ambos idiomas. ¡Agilidad de nivel universitario!',
      };
    }
    if (accuracy >= 70) {
      return {
        rank: 'Estratega Bilingüe',
        summary:
          'Muy buen control del vocabulario avanzado y expresiones idiomáticas bajo presión de tiempo.',
      };
    }
    if (accuracy >= 50) {
      return {
        rank: 'Explorador Léxico',
        summary:
          'Buen punto de partida. Repasa las explicaciones y vuelve a intentar para encadenar rachas más largas.',
      };
    }
    return {
      rank: 'Aprendiz en Ascenso',
      summary:
        'Cada ronda fortalece tu memoria bilingüe. Intenta de nuevo en el mismo modo o invierte la dirección.',
    };
  }

  function renderResults() {
    stopTimer();
    const total = state.deck.length;
    const accuracy = Math.round((state.correctCount / total) * 100);
    const { rank, summary } = getPerformanceRank(accuracy);

    dom.resultsRank.textContent = rank;
    dom.resultsSummary.textContent = summary;
    dom.finalScore.textContent = String(state.score);
    dom.finalCorrect.textContent = `${state.correctCount} / ${total}`;
    dom.finalStreak.textContent = String(state.bestStreak);
    dom.finalAccuracy.textContent = `${accuracy}%`;

    showScreen('results');
  }

  /* ========================================================================
     Eventos e Inicialización
     ======================================================================== */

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
