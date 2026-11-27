// ========================================================
// مختبر العقول المبدعة: ألعاب الذاكرة، الألغاز، والحساب السريع
// Creative Minds Lab: Logic Puzzles, Memory Games & Mental Math
// ========================================================

class CreativeLab {
  constructor() {
    this.currentPuzzleIdx = 0;
    this.memoryFlipped = [];
    this.matchedPairs = 0;
    this.memoryCards = [];
    this.speedMathActive = false;
    this.speedMathScore = 0;
    this.speedMathTimer = null;
    this.speedMathTimeLeft = 45;
    this.currentMathQ = null;
  }

  renderLab() {
    const container = document.getElementById('lab-view-content');
    if (!container) return;

    container.innerHTML = `
      <div class="lab-container">
        <!-- Lab Header -->
        <div class="lab-header">
          <div class="lab-title-group">
            <span class="lab-badge">🧠 مختبر العقول المبدعة</span>
            <h2>تطوير الذكاء واكتشاف العبقرية</h2>
            <p>تحديات ذكاء، ألغاز منطق، ألعاب ذاكرة، وسباقات حسابية مصممة لتفجير طاقات العقل!</p>
          </div>
          <div class="lab-tabs">
            <button class="lab-tab-btn active" id="btn-tab-puzzles" onclick="window.creativeLab.switchSubTab('puzzles')">🧩 الألغاز المنطقية</button>
            <button class="lab-tab-btn" id="btn-tab-memory" onclick="window.creativeLab.switchSubTab('memory')">🃏 لعبة الذاكرة</button>
            <button class="lab-tab-btn" id="btn-tab-math" onclick="window.creativeLab.switchSubTab('math')">⚡ الحساب الذهني الخارق</button>
          </div>
        </div>

        <!-- Section 1: Logic Puzzles -->
        <div class="lab-section" id="lab-section-puzzles">
          ${this.renderPuzzleContent()}
        </div>

        <!-- Section 2: Memory Game -->
        <div class="lab-section" id="lab-section-memory" style="display: none;">
          ${this.renderMemoryContent()}
        </div>

        <!-- Section 3: Speed Math -->
        <div class="lab-section" id="lab-section-math" style="display: none;">
          ${this.renderSpeedMathContent()}
        </div>
      </div>
    `;
  }

  switchSubTab(tab) {
    document.querySelectorAll('.lab-tab-btn').forEach(b => b.classList.remove('active'));
    document.querySelectorAll('.lab-section').forEach(s => s.style.display = 'none');

    const tabBtn = document.getElementById(`btn-tab-${tab}`);
    const section = document.getElementById(`lab-section-${tab}`);

    if (tabBtn) tabBtn.classList.add('active');
    if (section) section.style.display = 'block';

    if (tab === 'memory' && this.memoryCards.length === 0) {
      this.initMemoryGame();
    }
    if (window.soundCtrl) window.soundCtrl.playClick();
  }

  // --- Logic Puzzles ---
  renderPuzzleContent() {
    const puzzles = window.ACADEMY_LAB.puzzles;
    const p = puzzles[this.currentPuzzleIdx];

    return `
      <div class="puzzle-card">
        <div class="puzzle-header">
          <span class="badge badge-warning">${p.difficulty}</span>
          <span class="puzzle-counter">اللغز ${this.currentPuzzleIdx + 1} من ${puzzles.length}</span>
        </div>
        <h3 class="puzzle-title">${p.title}</h3>
        <p class="puzzle-question">${p.question}</p>

        <div class="puzzle-options-grid">
          ${p.options.map(opt => `
            <button class="btn-puzzle-opt" onclick="window.creativeLab.submitPuzzle('${opt.id}')">
              ${opt.text}
            </button>
          `).join('')}
        </div>

        <div class="puzzle-result-box" id="puzzle-result-box" style="display: none;"></div>

        <div class="puzzle-footer">
          <button class="btn btn-secondary" onclick="window.creativeLab.nextPuzzle()">اللغز التالي ⬅</button>
        </div>
      </div>
    `;
  }

  submitPuzzle(chosenId) {
    const p = window.ACADEMY_LAB.puzzles[this.currentPuzzleIdx];
    const isCorrect = (chosenId === p.correct);
    const box = document.getElementById('puzzle-result-box');

    if (box) {
      box.style.display = 'block';
      box.className = `puzzle-result-box ${isCorrect ? 'result-correct' : 'result-wrong'}`;
      if (isCorrect) {
        if (window.soundCtrl) window.soundCtrl.playCorrect();
        window.appState.addPoints(p.points || 25);
        box.innerHTML = `
          <h4>🎉 إجابة عبقرية! (+ ${p.points} نقطة)</h4>
          <p>${p.explanation}</p>
        `;
      } else {
        if (window.soundCtrl) window.soundCtrl.playWrong();
        box.innerHTML = `
          <h4>💡 فكر مرة أخرى يا بطل!</h4>
          <p>${p.explanation}</p>
        `;
      }
    }
  }

  nextPuzzle() {
    const puzzles = window.ACADEMY_LAB.puzzles;
    this.currentPuzzleIdx = (this.currentPuzzleIdx + 1) % puzzles.length;
    const section = document.getElementById('lab-section-puzzles');
    if (section) section.innerHTML = this.renderPuzzleContent();
  }

  // --- Memory Game ---
  renderMemoryContent() {
    return `
      <div class="memory-game-wrap">
        <div class="memory-status-bar">
          <div class="memory-score">الأزواج المكتشفة: <span id="mem-matched-count">0</span> / 6</div>
          <button class="btn btn-outline btn-sm" onclick="window.creativeLab.initMemoryGame()">إعادة خلط البطاقات 🔀</button>
        </div>
        <div class="memory-cards-grid" id="memory-cards-grid">
          <!-- Dynamic cards -->
        </div>
      </div>
    `;
  }

  initMemoryGame() {
    const raw = window.ACADEMY_LAB.memoryCards;
    // Shuffle cards
    this.memoryCards = [...raw].sort(() => 0.5 - Math.random());
    this.memoryFlipped = [];
    this.matchedPairs = 0;

    const countEl = document.getElementById('mem-matched-count');
    if (countEl) countEl.innerText = '0';

    const grid = document.getElementById('memory-cards-grid');
    if (!grid) return;

    grid.innerHTML = this.memoryCards.map((card, idx) => `
      <div class="mem-card" id="mem-card-${idx}" onclick="window.creativeLab.flipMemoryCard(${idx})">
        <div class="mem-card-inner">
          <div class="mem-card-front">
            <span class="mem-back-icon">⭐</span>
          </div>
          <div class="mem-card-back">
            <span class="mem-icon">${card.icon}</span>
            <span class="mem-label">${card.label}</span>
          </div>
        </div>
      </div>
    `).join('');
  }

  flipMemoryCard(idx) {
    if (this.memoryFlipped.length >= 2) return;
    const cardEl = document.getElementById(`mem-card-${idx}`);
    if (!cardEl || cardEl.classList.contains('flipped') || cardEl.classList.contains('matched')) return;

    cardEl.classList.add('flipped');
    this.memoryFlipped.push({ idx, card: this.memoryCards[idx] });
    if (window.soundCtrl) window.soundCtrl.playClick();

    if (this.memoryFlipped.length === 2) {
      const [first, second] = this.memoryFlipped;
      if (first.card.pairId === second.card.pairId) {
        // Matched!
        setTimeout(() => {
          document.getElementById(`mem-card-${first.idx}`).classList.add('matched');
          document.getElementById(`mem-card-${second.idx}`).classList.add('matched');
          this.matchedPairs++;
          const countEl = document.getElementById('mem-matched-count');
          if (countEl) countEl.innerText = this.matchedPairs;
          if (window.soundCtrl) window.soundCtrl.playCorrect();
          window.appState.addPoints(15);
          this.memoryFlipped = [];

          if (this.matchedPairs === 6) {
            if (window.soundCtrl) window.soundCtrl.playVictory();
            alert("رائع يا بطل الذاكرة! لقد طابقت جميع البطاقات بنجاح! 🏆 (+ 90 نقطة)");
          }
        }, 500);
      } else {
        // Not matched
        setTimeout(() => {
          document.getElementById(`mem-card-${first.idx}`).classList.remove('flipped');
          document.getElementById(`mem-card-${second.idx}`).classList.remove('flipped');
          this.memoryFlipped = [];
        }, 1000);
      }
    }
  }

  // --- Speed Mental Math ---
  renderSpeedMathContent() {
    return `
      <div class="speed-math-wrap">
        <div class="speed-math-intro" id="speed-math-intro">
          <div class="math-rocket-icon">🚀</div>
          <h3>سباق الحساب الذهني السريع</h3>
          <p>أجب عن أكبر عدد ممكن من المسائل الحسابية في 45 ثانية! كل إجابة صحيحة تمنحك +10 نقاط.</p>
          <button class="btn btn-primary btn-lg" onclick="window.creativeLab.startSpeedMath()">انطلق في السباق! ⏱️</button>
        </div>

        <div class="speed-math-gameplay" id="speed-math-gameplay" style="display: none;">
          <div class="speed-math-hud">
            <div class="hud-item hud-timer">الوقت: <span id="math-timer-num">45</span>ث</div>
            <div class="hud-item hud-score">النقاط: <span id="math-score-num">0</span></div>
          </div>

          <div class="math-question-banner">
            <span class="math-op-text" id="math-op-text">25 × 4 = ؟</span>
          </div>

          <div class="math-answer-row">
            <input type="number" id="math-speed-input" class="math-speed-input" placeholder="اكتب الناتج واضغط Enter" />
            <button class="btn btn-success" onclick="window.creativeLab.submitSpeedMathAnswer()">تأكيد ✓</button>
          </div>
        </div>
      </div>
    `;
  }

  startSpeedMath() {
    this.speedMathActive = true;
    this.speedMathScore = 0;
    this.speedMathTimeLeft = 45;

    document.getElementById('speed-math-intro').style.display = 'none';
    document.getElementById('speed-math-gameplay').style.display = 'block';

    const input = document.getElementById('math-speed-input');
    if (input) {
      input.value = '';
      input.focus();
      input.onkeydown = (e) => {
        if (e.key === 'Enter') this.submitSpeedMathAnswer();
      };
    }

    this.nextMathQuestion();

    if (this.speedMathTimer) clearInterval(this.speedMathTimer);
    this.speedMathTimer = setInterval(() => {
      this.speedMathTimeLeft--;
      const timerEl = document.getElementById('math-timer-num');
      if (timerEl) timerEl.innerText = this.speedMathTimeLeft;

      if (this.speedMathTimeLeft <= 5 && this.speedMathTimeLeft > 0) {
        if (window.soundCtrl) window.soundCtrl.playTick();
      }

      if (this.speedMathTimeLeft <= 0) {
        this.endSpeedMath();
      }
    }, 1000);
  }

  nextMathQuestion() {
    const list = window.ACADEMY_LAB.speedMathQuestions;
    this.currentMathQ = list[Math.floor(Math.random() * list.length)];
    const textEl = document.getElementById('math-op-text');
    if (textEl) textEl.innerText = `${this.currentMathQ.q} = ؟`;
    const input = document.getElementById('math-speed-input');
    if (input) {
      input.value = '';
      input.focus();
    }
  }

  submitSpeedMathAnswer() {
    if (!this.speedMathActive || !this.currentMathQ) return;
    const input = document.getElementById('math-speed-input');
    const val = parseFloat(input ? input.value : '');

    if (val === this.currentMathQ.a) {
      this.speedMathScore += 10;
      window.appState.addPoints(10);
      if (window.soundCtrl) window.soundCtrl.playCorrect();
      const scoreEl = document.getElementById('math-score-num');
      if (scoreEl) scoreEl.innerText = this.speedMathScore;
    } else {
      if (window.soundCtrl) window.soundCtrl.playWrong();
    }
    this.nextMathQuestion();
  }

  endSpeedMath() {
    this.speedMathActive = false;
    clearInterval(this.speedMathTimer);
    if (window.soundCtrl) window.soundCtrl.playVictory();

    const gameplay = document.getElementById('speed-math-gameplay');
    if (gameplay) {
      gameplay.innerHTML = `
        <div class="math-finish-card">
          <div class="finish-trophy">⚡</div>
          <h3>انتهى وقت السباق الحسابي!</h3>
          <p>أحسنت يا بطل! حصلت على مجموع <strong>${this.speedMathScore} نقطة</strong> في الحساب الذهني السريع.</p>
          <button class="btn btn-primary" onclick="window.creativeLab.renderSpeedMathContent(); document.getElementById('lab-section-math').innerHTML = window.creativeLab.renderSpeedMathContent();">إعادة المحاولة 🔄</button>
        </div>
      `;
    }
  }
}

window.creativeLab = new CreativeLab();
