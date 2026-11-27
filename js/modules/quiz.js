// ========================================================
// محرك الاختبارات التفاعلية والترجمة الذكية والتصحيح الفوري
// Quiz Engine, Smart Translation & Pedagogical Explanation
// ========================================================

class QuizEngine {
  constructor() {
    this.questions = [];
    this.currentIndex = 0;
    this.currentQuestion = null;
    this.userAnswers = {}; // { questionId: { answer, isCorrect, timeTaken, pointsEarned } }
    this.isAnswered = false;
    this.showTranslation = true;
    this.selectedLeftMatch = null;
    this.activeMatches = {}; // { leftText: rightText }
  }

  loadQuiz(subjectId = null) {
    let pool = [];
    if (subjectId && subjectId !== 'all') {
      pool = window.ACADEMY_QUIZZES.filter(q => q.subjectId === subjectId);
    } else {
      pool = [...window.ACADEMY_QUIZZES];
    }

    // ترتيب تكيّفي عبر وكيل التقييم (الأسئلة المستحقة للمراجعة أولاً)
    if (window.AdaptiveAgent && pool.length > 0) {
      const firstQ = window.AdaptiveAgent.getNextQuestion(subjectId || 'all', pool);
      if (firstQ) {
        const rest = pool.filter(q => q.id !== firstQ.id);
        this.questions = [firstQ, ...rest];
      } else {
        this.questions = pool;
      }
    } else {
      this.questions = pool;
    }

    this.currentIndex = 0;
    this.userAnswers = {};
    this.renderCurrentQuestion();
  }

  renderCurrentQuestion() {
    const container = document.getElementById('quiz-question-container');
    if (!container) return;

    if (this.questions.length === 0) {
      container.innerHTML = `
        <div class="empty-quiz-state">
          <div class="empty-icon">🎉</div>
          <h3>لا توجد أسئلة حالياً في هذا القسم</h3>
          <p>أحسنت! يمكنك اختيار مادة أخرى أو مراجعة الدروس.</p>
          <button class="btn btn-primary" onclick="window.appRouter.showView('library')">الذهاب للمكتبة</button>
        </div>
      `;
      return;
    }

    this.currentQuestion = this.questions[this.currentIndex];
    this.isAnswered = !!this.userAnswers[this.currentQuestion.id];
    this.selectedLeftMatch = null;
    this.activeMatches = {};

    // Update Progress header
    const currentNumEl = document.getElementById('quiz-current-num');
    const totalNumEl = document.getElementById('quiz-total-num');
    const progressFillEl = document.getElementById('quiz-progress-fill');
    if (currentNumEl) currentNumEl.innerText = this.currentIndex + 1;
    if (totalNumEl) totalNumEl.innerText = this.questions.length;
    if (progressFillEl) {
      const pct = ((this.currentIndex + 1) / this.questions.length) * 100;
      progressFillEl.style.width = pct + '%';
    }

    // Build question HTML based on type and language
    const q = this.currentQuestion;
    const isForeignLang = !!q.lang;

    let html = `
      <div class="quiz-card" id="active-quiz-card">
        <!-- شريط رأس السؤال: الموضوع، الصعوبة، المؤقت -->
        <div class="quiz-card-header">
          <div class="quiz-badge-group">
            <span class="badge badge-subject">${this.getSubjectName(q.subjectId)}</span>
            <span class="badge badge-difficulty badge-${q.difficulty}">
              ${this.getDifficultyLabel(q.difficulty)}
            </span>
          </div>
          
          <!-- عداد الوقت التنازلي الحقيقي -->
          <div class="timer-widget" id="timer-widget">
            <svg class="timer-svg" viewBox="0 0 40 40">
              <circle class="timer-circle-bg" cx="20" cy="20" r="16"></circle>
              <circle class="timer-circle-fg" id="timer-progress-ring" cx="20" cy="20" r="16"
                stroke-dasharray="100.53" stroke-dashoffset="0"></circle>
            </svg>
            <div class="timer-number" id="timer-text">${q.duration || 60}</div>
          </div>
        </div>

        <!-- نص السؤال مع دعم النطق الصوتي والترجمة الذكية -->
        <div class="quiz-prompt-area">
          <div class="quiz-main-prompt">
            <h3 class="question-title" dir="${isForeignLang ? 'ltr' : 'rtl'}">${q.question}</h3>
            ${isForeignLang ? `
              <div class="foreign-audio-controls">
                <button class="btn-voice-pronounce" title="استمع للنطق الأصلي" onclick="window.quizEngine.pronounceQuestion()">
                  🔊 استمع للنطق
                </button>
                <button class="btn-toggle-translation" onclick="window.quizEngine.toggleTranslation()">
                  🌐 ${this.showTranslation ? 'إخفاء الترجمة العربية' : 'إظهار الترجمة العربية'}
                </button>
              </div>
            ` : ''}
          </div>

          <!-- بطاقة الترجمة العربية والنطق بالحروف العربية -->
          ${isForeignLang ? `
            <div class="translation-box ${this.showTranslation ? '' : 'hidden'}" id="quiz-translation-box">
              <div class="translation-header">
                <span class="translation-tag">🌐 الترجمة العربية والنطق الصوتي</span>
              </div>
              <p class="translation-arabic-text"><strong>المعنى بالعربية:</strong> ${q.questionAr || 'سؤال تعليمي مترجم'}</p>
              ${q.pronunciationAr ? `
                <p class="pronunciation-ar-line">
                  <span class="pronunciation-ar-badge">🗣️ النطق بالحروف العربية:</span>
                  <span class="pronunciation-ar-text">«${q.pronunciationAr}»</span>
                </p>
              ` : ''}
              ${q.glossary && q.glossary.length > 0 ? `
                <div class="glossary-chips">
                  <span class="glossary-title">مفردات هامة (انقر 🔊 للاستماع):</span>
                  ${q.glossary.map(g => {
                    const encWord = encodeURIComponent(g.word);
                    const encPron = encodeURIComponent(g.pronunciationAr || g.word);
                    return `
                    <span class="chip-word">
                      <strong>${g.word}</strong>: ${g.meaning}
                      ${g.pronunciationAr ? `<em class="chip-pron">(${g.pronunciationAr})</em>` : ''}
                      <button type="button" class="btn-speak-mini" title="استمع لنطق الكلمة" onclick="event.stopPropagation(); window.quizEngine.speakSmart('${encWord}', '${q.lang}', '${encPron}')">🔊</button>
                    </span>`;
                  }).join('')}
                </div>
              ` : ''}
            </div>
          ` : ''}
        </div>

        <!-- خيارات الإجابة حسب نوع السؤال -->
        <div class="quiz-interactive-body">
          ${this.renderInputArea(q)}
        </div>

        <!-- منطقة التلميح والمساعدة -->
        <div class="quiz-hint-section" id="quiz-hint-box" style="display: none;">
          <div class="hint-card">
            <span class="hint-icon">💡 فكرة وتلميح:</span>
            <p id="hint-text">${q.hint || 'فكر بهدوء واستحضر القاعدة التي تعلمتها في الدرس!'}</p>
          </div>
        </div>

        <!-- منطقة التفسير والتعليل بعد الإجابة -->
        <div class="quiz-feedback-section" id="quiz-feedback-box" style="display: none;">
          <!-- Dynamically filled after submit -->
        </div>

        <!-- أزرار التحكم السفلية -->
        <div class="quiz-card-footer">
          <button class="btn btn-outline" id="btn-quiz-hint" onclick="window.quizEngine.toggleHint()">
            💡 أريد تلميحاً
          </button>
          
          <div class="action-btn-group">
            ${this.currentIndex > 0 ? `
              <button class="btn btn-secondary" onclick="window.quizEngine.prevQuestion()">السابق</button>
            ` : ''}
            
            <button class="btn btn-primary" id="btn-submit-answer" onclick="window.quizEngine.submitCurrentAnswer()">
              تحقق من الإجابة ✓
            </button>
            
            <button class="btn btn-success" id="btn-next-question" style="display: none;" onclick="window.quizEngine.nextQuestion()">
              السؤال التالي ⬅
            </button>
          </div>
        </div>
      </div>
    `;

    container.innerHTML = html;

    // Start Real-time countdown timer if not answered yet
    this.startQuestionTimer(q);
  }

  startQuestionTimer(q) {
    if (this.isAnswered) {
      // Show static timer
      const timerText = document.getElementById('timer-text');
      if (timerText) timerText.innerText = "✓";
      return;
    }

    const duration = q.duration || 60;
    const ring = document.getElementById('timer-progress-ring');
    const timerText = document.getElementById('timer-text');
    const perimeter = 2 * Math.PI * 16; // ~100.53

    window.questionTimer.start(
      duration,
      (rem, tot, pct) => {
        if (timerText) timerText.innerText = rem;
        if (ring) {
          const offset = perimeter - (pct / 100) * perimeter;
          ring.style.strokeDashoffset = offset;
          ring.style.stroke = window.questionTimer.getColorForPercent(pct);
        }
      },
      () => {
        // When time expires
        this.handleTimeout();
      }
    );
  }

  handleTimeout() {
    if (this.isAnswered) return;
    this.isAnswered = true;
    const q = this.currentQuestion;

    // Record timeout answer as unanswered
    window.appState.recordQuizResult({
      quizId: q.id,
      subjectId: q.subjectId,
      isCorrect: false,
      timeTaken: q.duration,
      maxDuration: q.duration,
      pointsEarned: 0,
      question: q.question,
      chosenAnswer: "انتهى الوقت (لم تتم الإجابة)",
      correctAnswer: this.getCorrectAnswerDisplay(q)
    });

    // Show feedback
    this.displayFeedback(false, "انتهى الوقت المخصص للسؤال! ⏰ لا تقلق يا بطل، تعلم من التفسير وتابع في السؤال التالي.", q.explanation);
    this.lockInputs();
  }

  renderInputArea(q) {
    switch (q.type) {
      case "mcq":
      case "fill_blank":
        return `
          <div class="options-grid">
            ${q.options.map((opt, idx) => {
              const encText = encodeURIComponent(opt.text);
              const encPron = encodeURIComponent(opt.pronunciationAr || opt.text);
              return `
              <div class="option-card" id="opt-card-${opt.id}" onclick="window.quizEngine.selectOption('${opt.id}')">
                <div class="option-indicator">${String.fromCharCode(65 + idx)}</div>
                <div class="option-content">
                  <div class="option-primary-row">
                    <div class="option-primary-text" dir="${q.lang ? 'ltr' : 'rtl'}">${opt.text}</div>
                    ${q.lang ? `<button type="button" class="btn-speak-mini" title="استمع للنطق الآلي" onclick="event.stopPropagation(); window.quizEngine.speakSmart('${encText}', '${q.lang}', '${encPron}')">🔊</button>` : ''}
                  </div>
                  ${opt.textAr && this.showTranslation ? `
                    <div class="option-translation-text" dir="rtl">📖 ${opt.textAr}</div>
                  ` : ''}
                  ${opt.pronunciationAr && this.showTranslation ? `
                    <div class="option-pronunciation-ar" dir="rtl">🗣️ النطق: «${opt.pronunciationAr}»</div>
                  ` : ''}
                </div>
              </div>
            `;
            }).join('')}
          </div>
        `;

      case "true_false":
        return `
          <div class="true-false-row">
            <button class="btn-tf btn-tf-true" id="opt-card-true" onclick="window.quizEngine.selectOption('true')">
              <span class="tf-icon">✅</span>
              <span class="tf-text">صحيح (Vrai / True)</span>
            </button>
            <button class="btn-tf btn-tf-false" id="opt-card-false" onclick="window.quizEngine.selectOption('false')">
              <span class="tf-icon">❌</span>
              <span class="tf-text">خطأ (Faux / False)</span>
            </button>
          </div>
        `;

      case "math_problem":
        return `
          <div class="math-problem-box">
            <div class="math-input-wrap">
              <label for="math-input">اكتب النتيجة النهائية:</label>
              <input type="number" id="math-user-input" class="math-numeric-input" placeholder="${q.inputPlaceholder || '0'}" />
            </div>
            <div class="quick-numpad">
              ${[1,2,3,4,5,6,7,8,9,0].map(n => `
                <button type="button" class="btn-num" onclick="window.quizEngine.appendNumber('${n}')">${n}</button>
              `).join('')}
              <button type="button" class="btn-num btn-clear" onclick="window.quizEngine.clearNumber()">مسح ⌫</button>
            </div>
          </div>
        `;

      case "matching":
        // Matching columns with Arabic translation, pronunciation & audio
        const leftItems = q.pairs.map(p => ({ text: p.left, ar: p.leftAr, pron: p.leftPronAr }));
        const rightItems = [...q.pairs.map(p => ({ text: p.right, ar: p.rightAr, pron: p.rightPronAr }))].sort(() => 0.5 - Math.random());
        return `
          <div class="matching-container">
            <div class="matching-instruction">انقر على عنصر من العمود الأيمن ثم انقر على ما يناسبه من العمود الأيسر:</div>
            <div class="matching-columns">
              <div class="matching-col left-col">
                ${leftItems.map(item => {
                  const encT = encodeURIComponent(item.text);
                  const encP = encodeURIComponent(item.pron || item.text);
                  return `
                  <div class="match-item match-left" id="match-l-${this.hashStr(item.text)}" onclick="window.quizEngine.selectLeftMatch('${item.text.replace(/'/g, "\\'")}')">
                    <div class="match-item-top">
                      <span>${item.text}</span>
                      ${q.lang ? `<button type="button" class="btn-speak-mini" title="استمع للنطق" onclick="event.stopPropagation(); window.quizEngine.speakSmart('${encT}', '${q.lang}', '${encP}')">🔊</button>` : ''}
                    </div>
                    ${(item.ar || item.pron) && this.showTranslation ? `
                      <div class="match-sub-info" dir="rtl">
                        ${item.ar ? `<span>📖 ${item.ar}</span>` : ''}
                        ${item.pron ? `<span>🗣️ «${item.pron}»</span>` : ''}
                      </div>
                    ` : ''}
                    <span class="match-target-tag" id="tag-l-${this.hashStr(item.text)}"></span>
                  </div>`;
                }).join('')}
              </div>
              <div class="matching-col right-col">
                ${rightItems.map(item => {
                  const encT = encodeURIComponent(item.text);
                  const encP = encodeURIComponent(item.pron || item.text);
                  return `
                  <div class="match-item match-right" id="match-r-${this.hashStr(item.text)}" onclick="window.quizEngine.selectRightMatch('${item.text.replace(/'/g, "\\'")}')">
                    <div class="match-item-top">
                      <span>${item.text}</span>
                      ${q.lang ? `<button type="button" class="btn-speak-mini" title="استمع للنطق" onclick="event.stopPropagation(); window.quizEngine.speakSmart('${encT}', '${q.lang}', '${encP}')">🔊</button>` : ''}
                    </div>
                    ${(item.ar || item.pron) && this.showTranslation ? `
                      <div class="match-sub-info" dir="rtl">
                        ${item.ar ? `<span>📖 ${item.ar}</span>` : ''}
                        ${item.pron ? `<span>🗣️ «${item.pron}»</span>` : ''}
                      </div>
                    ` : ''}
                  </div>`;
                }).join('')}
              </div>
            </div>
          </div>
        `;

      case "ordering":
        return `
          <div class="ordering-container">
            <div class="ordering-instruction">رتب العناصر بالسحب أو باستخدام الأسهم (من الأعلى إلى الأسفل):</div>
            <div class="ordering-list" id="ordering-list">
              ${q.items.map((item, idx) => `
                <div class="order-card" data-id="${item.id}" id="order-card-${item.id}">
                  <span class="order-handle">☰</span>
                  <span class="order-num">${idx + 1}</span>
                  <span class="order-text">${item.text}</span>
                  <div class="order-buttons">
                    <button type="button" class="btn-move" onclick="window.quizEngine.moveOrderItem(${idx}, -1)">▲</button>
                    <button type="button" class="btn-move" onclick="window.quizEngine.moveOrderItem(${idx}, 1)">▼</button>
                  </div>
                </div>
              `).join('')}
            </div>
          </div>
        `;

      default:
        return `<p>نوع السؤال غير مدعوم</p>`;
    }
  }

  selectOption(optId) {
    if (this.isAnswered) return;
    document.querySelectorAll('.option-card, .btn-tf').forEach(el => el.classList.remove('selected'));
    const target = document.getElementById(`opt-card-${optId}`);
    if (target) target.classList.add('selected');
    this.selectedOption = optId;
    if (window.soundCtrl) window.soundCtrl.playClick();
  }

  appendNumber(digit) {
    if (this.isAnswered) return;
    const input = document.getElementById('math-user-input');
    if (input) input.value += digit;
    if (window.soundCtrl) window.soundCtrl.playClick();
  }

  clearNumber() {
    if (this.isAnswered) return;
    const input = document.getElementById('math-user-input');
    if (input) input.value = input.value.slice(0, -1);
  }

  selectLeftMatch(item) {
    if (this.isAnswered) return;
    document.querySelectorAll('.match-left').forEach(el => el.classList.remove('active-select'));
    this.selectedLeftMatch = item;
    const el = document.getElementById(`match-l-${this.hashStr(item)}`);
    if (el) el.classList.add('active-select');
    if (window.soundCtrl) window.soundCtrl.playClick();
  }

  selectRightMatch(item) {
    if (this.isAnswered || !this.selectedLeftMatch) return;
    this.activeMatches[this.selectedLeftMatch] = item;
    const tag = document.getElementById(`tag-l-${this.hashStr(this.selectedLeftMatch)}`);
    if (tag) tag.innerText = ` 🔗 (${item.slice(0, 15)}...)`;
    document.querySelectorAll('.match-left').forEach(el => el.classList.remove('active-select'));
    this.selectedLeftMatch = null;
    if (window.soundCtrl) window.soundCtrl.playClick();
  }

  moveOrderItem(index, direction) {
    if (this.isAnswered) return;
    const q = this.currentQuestion;
    const targetIdx = index + direction;
    if (targetIdx < 0 || targetIdx >= q.items.length) return;
    const temp = q.items[index];
    q.items[index] = q.items[targetIdx];
    q.items[targetIdx] = temp;
    this.renderInputArea(q);
    const container = document.querySelector('.quiz-interactive-body');
    if (container) container.innerHTML = this.renderInputArea(q);
    if (window.soundCtrl) window.soundCtrl.playClick();
  }

  submitCurrentAnswer() {
    if (this.isAnswered) return;
    const q = this.currentQuestion;
    window.questionTimer.stop();
    const timeSpent = window.questionTimer.getTimeSpent();

    let isCorrect = false;
    let chosenVal = null;

    if (q.type === 'mcq' || q.type === 'fill_blank' || q.type === 'true_false') {
      if (!this.selectedOption) {
        alert("يرجى اختيار إجابة أولاً يا بطل!");
        return;
      }
      chosenVal = this.selectedOption;
      isCorrect = (chosenVal === q.correctAnswer);
    } else if (q.type === 'math_problem') {
      const input = document.getElementById('math-user-input');
      const val = parseFloat(input ? input.value : '');
      if (isNaN(val)) {
        alert("يرجى كتابة رقم النتيجة أولاً!");
        return;
      }
      chosenVal = val;
      isCorrect = Math.abs(val - q.correctNumericAnswer) <= (q.tolerance || 0);
    } else if (q.type === 'matching') {
      // Check if all pairs match
      const correctPairs = q.pairs;
      let matchedCount = 0;
      correctPairs.forEach(p => {
        if (this.activeMatches[p.left] === p.right) matchedCount++;
      });
      isCorrect = (matchedCount === correctPairs.length);
      chosenVal = `${matchedCount} / ${correctPairs.length} أزواج صحيحة`;
    } else if (q.type === 'ordering') {
      const currentIds = q.items.map(it => it.id);
      isCorrect = JSON.stringify(currentIds) === JSON.stringify(q.correctOrder);
      chosenVal = currentIds.join(', ');
    }

    this.isAnswered = true;
    this.lockInputs();

    // Points calculation: Base 10 + Time bonus up to 5 points
    let points = 0;
    if (isCorrect) {
      points = 10;
      if (timeSpent <= (q.duration / 2)) {
        points += 5; // بونص السرعة
      }
      if (window.soundCtrl) window.soundCtrl.playCorrect();
      this.triggerConfetti();
    } else {
      if (window.soundCtrl) window.soundCtrl.playWrong();
    }

    // Save to state
    window.appState.recordQuizResult({
      quizId: q.id,
      subjectId: q.subjectId,
      isCorrect,
      timeTaken: timeSpent,
      maxDuration: q.duration,
      pointsEarned: points,
      question: q.question,
      chosenAnswer: chosenVal,
      correctAnswer: this.getCorrectAnswerDisplay(q)
    });

    // Update Adaptive Assessment Agent (Spaced Repetition SM-2)
    if (window.AdaptiveAgent) {
      window.AdaptiveAgent.recordPerformance(
        q.subjectId,
        q.id,
        isCorrect,
        (timeSpent || 0) * 1000,
        q.difficulty || 'medium'
      );
    }

    // Show pedagogical feedback
    const title = isCorrect ? "إجابة ممتازة وصحيحة! 🎉" : "محاولة جيدة، لكنها غير صحيحة! 💡";
    this.displayFeedback(isCorrect, title, q.explanation, points);
  }

  displayFeedback(isCorrect, title, explanation, pointsAwarded = 0) {
    const box = document.getElementById('quiz-feedback-box');
    const submitBtn = document.getElementById('btn-submit-answer');
    const nextBtn = document.getElementById('btn-next-question');

    if (submitBtn) submitBtn.style.display = 'none';
    if (nextBtn) nextBtn.style.display = 'inline-flex';

    if (box) {
      box.style.display = 'block';
      box.className = `quiz-feedback-section ${isCorrect ? 'feedback-success' : 'feedback-error'}`;
      box.innerHTML = `
        <div class="feedback-badge">${isCorrect ? '✅ رائع (+ ' + pointsAwarded + ' نقطة)' : '❌ انتبه يا بطل'}</div>
        <h4 class="feedback-title">${title}</h4>
        <div class="feedback-explanation">
          <strong>التفسير التعليمي:</strong>
          <p>${explanation}</p>
        </div>
      `;
    }
  }

  lockInputs() {
    document.querySelectorAll('.option-card, .btn-tf, .math-numeric-input, .btn-num, .match-item, .btn-move').forEach(el => {
      el.style.pointerEvents = 'none';
      el.style.opacity = '0.85';
    });
  }

  nextQuestion() {
    if (this.currentIndex < this.questions.length - 1) {
      this.currentIndex++;
      this.selectedOption = null;
      this.renderCurrentQuestion();
    } else {
      this.showQuizSummary();
    }
  }

  prevQuestion() {
    if (this.currentIndex > 0) {
      this.currentIndex--;
      this.selectedOption = null;
      this.renderCurrentQuestion();
    }
  }

  showQuizSummary() {
    const container = document.getElementById('quiz-question-container');
    if (!container) return;

    if (window.soundCtrl) window.soundCtrl.playVictory();
    this.triggerConfetti();

    container.innerHTML = `
      <div class="quiz-summary-card">
        <div class="summary-trophy">🏆</div>
        <h2>مبارك يا بطل! أنهيت الاختبار بنجاح</h2>
        <p>لقد أظهرت تركيزاً رائعاً وذكاءً كبيراً في الإجابة على الأسئلة.</p>
        <div class="summary-stats-grid">
          <div class="summary-stat-box">
            <span class="stat-label">مجموع النقاط الحالي</span>
            <span class="stat-value">${window.appState.state.stats.points} نقطة</span>
          </div>
          <div class="summary-stat-box">
            <span class="stat-label">الرتبة واللقب</span>
            <span class="stat-value">${window.appState.getRankTitle().title}</span>
          </div>
        </div>
        <div class="summary-buttons">
          <button class="btn btn-primary" onclick="window.quizEngine.loadQuiz()">إعادة اختبار جديد 🔄</button>
          <button class="btn btn-secondary" onclick="window.appRouter.showView('dashboard')">العودة للوحة التلميذ 🏠</button>
          <button class="btn btn-outline" onclick="window.appRouter.showView('parent')">لوحة ولي الأمر 👨‍👧‍👦</button>
        </div>
      </div>
    `;
  }

  toggleHint() {
    const box = document.getElementById('quiz-hint-box');
    if (box) {
      box.style.display = (box.style.display === 'none') ? 'block' : 'none';
      if (window.soundCtrl) window.soundCtrl.playClick();
    }
  }

  toggleTranslation() {
    this.showTranslation = !this.showTranslation;
    const box = document.getElementById('quiz-translation-box');
    if (box) {
      box.classList.toggle('hidden', !this.showTranslation);
    }
    document.querySelectorAll('.option-translation-text, .option-pronunciation-ar, .match-sub-info').forEach(el => {
      el.style.display = this.showTranslation ? 'block' : 'none';
    });
  }

  speakSmart(encodedText, lang, encodedArabicPron = '') {
    if (!window.soundCtrl) return;
    let text = decodeURIComponent(encodedText || '');
    const arabicPron = decodeURIComponent(encodedArabicPron || '');

    // تنظيف الفراغات والرموز قبل النطق الآلي
    text = text.replace(/___+/g, ' ').replace(/[«»""()]/g, ' ').trim();

    if (lang === 'ber') {
      // المتصفحات لا تدعم نطق تيفيناغ مباشرة، لذا ننطق النص الصوتي العربي الواضح
      const speakable = (arabicPron || text).replace(/[«»""()]/g, ' ').trim();
      window.soundCtrl.speak(speakable, 'ar-SA');
    } else {
      window.soundCtrl.speak(text, lang || 'en-US');
    }
  }

  pronounceQuestion() {
    if (!this.currentQuestion) return;
    const encText = encodeURIComponent(this.currentQuestion.question || '');
    const encPron = encodeURIComponent(this.currentQuestion.pronunciationAr || '');
    const lang = this.currentQuestion.lang || 'en-US';
    this.speakSmart(encText, lang, encPron);
  }

  getCorrectAnswerDisplay(q) {
    if (q.type === 'mcq' || q.type === 'fill_blank') {
      const opt = q.options.find(o => o.id === q.correctAnswer);
      return opt ? opt.text : q.correctAnswer;
    }
    if (q.type === 'true_false') {
      return q.correctAnswer === 'true' ? 'صحيح' : 'خطأ';
    }
    if (q.type === 'math_problem') {
      return q.correctNumericAnswer;
    }
    return "راجع التفسير المرفق";
  }

  getSubjectName(id) {
    const map = {
      arabic: "اللغة العربية",
      math: "الرياضيات",
      islamic: "التربية الإسلامية",
      history: "التاريخ",
      geography: "الجغرافيا",
      civic: "التربية المدنية",
      french: "اللغة الفرنسية",
      english: "اللغة الإنجليزية",
      tamazight: "اللغة الأمازيغية (ⵜⴰⵎⴰⵣⵉⵖⵜ)"
    };
    return map[id] || id;
  }

  getDifficultyLabel(d) {
    const map = {
      easy: "سهل ⏱ 30ث",
      medium: "متوسط ⏱ 60ث",
      hard: "صعب ⏱ 90ث",
      challenge: "تحدي العباقرة ⏱ 120ث"
    };
    return map[d] || d;
  }

  hashStr(str) {
    let hash = 0;
    for (let i = 0; i < str.length; i++) {
      hash = (hash << 5) - hash + str.charCodeAt(i);
      hash |= 0;
    }
    return Math.abs(hash).toString(36);
  }

  triggerConfetti() {
    const container = document.getElementById('confetti-container');
    if (!container) return;
    container.innerHTML = '';
    const colors = ['#2563EB', '#10B981', '#F59E0B', '#EF4444', '#8B5CF6', '#EC4899'];
    for (let i = 0; i < 40; i++) {
      const el = document.createElement('div');
      el.className = 'confetti-piece';
      el.style.backgroundColor = colors[Math.floor(Math.random() * colors.length)];
      el.style.left = Math.random() * 100 + '%';
      el.style.animationDelay = Math.random() * 0.4 + 's';
      el.style.transform = `scale(${Math.random() * 0.8 + 0.6}) rotate(${Math.random() * 360}deg)`;
      container.appendChild(el);
    }
    setTimeout(() => {
      container.innerHTML = '';
    }, 2500);
  }
}

window.quizEngine = new QuizEngine();
