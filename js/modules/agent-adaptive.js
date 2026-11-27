/**
 * agent-adaptive.js
 * وكيل التقييم والتكيّف (Adaptive Assessment Agent)
 * يراقب أداء التلميذ ويطبق التكرار المتباعد (Spaced Repetition)
 * مستوحى من: DeepTutor (HKUDS) - Mastery Paths + Spaced Repetition patterns
 */

class AdaptiveAgent {
  constructor() {
    this.name = 'adaptive';
    this.icon = '📊';
    this.label = 'التقييم الذكي';
    this.isActive = false;

    // بيانات التتبع (تُحفظ في localStorage)
    this.SR_KEY = 'academy_spaced_repetition';
    this.PERF_KEY = 'academy_performance';

    this.spacedData = {};   // {questionId: {nextReview, interval, ease, lastResult}}
    this.performance = {};  // {subjectId: {correct, wrong, avgTime, difficulty}}

    this._loadFromStorage();
  }

  // ========== التخزين ==========

  _loadFromStorage() {
    try {
      this.spacedData = JSON.parse(localStorage.getItem(this.SR_KEY) || '{}');
      this.performance = JSON.parse(localStorage.getItem(this.PERF_KEY) || '{}');
    } catch (e) {
      this.spacedData = {};
      this.performance = {};
    }
  }

  _saveToStorage() {
    try {
      localStorage.setItem(this.SR_KEY, JSON.stringify(this.spacedData));
      localStorage.setItem(this.PERF_KEY, JSON.stringify(this.performance));
    } catch (e) {
      console.warn('[AdaptiveAgent] storage error:', e);
    }
  }

  // ========== الخوارزمية الأساسية ==========

  /**
   * تحديث بيانات التكرار المتباعد بعد إجابة
   * خوارزمية SM-2 المبسطة (مستوحاة من Anki)
   * @param {string} questionId
   * @param {boolean} correct - هل الإجابة صحيحة؟
   * @param {number} responseTimeMs - وقت الإجابة بالمللي ثانية
   * @param {number} quality - جودة الإجابة 0-5 (0=خطأ تام, 5=صحيح وسريع)
   */
  updateSpacedRepetition(questionId, correct, responseTimeMs = 0, quality = null) {
    if (!questionId) return;

    // احسب الجودة تلقائياً إذا لم تُعطَ
    if (quality === null) {
      if (!correct) quality = 0;
      else if (responseTimeMs < 5000) quality = 5;      // سريع جداً
      else if (responseTimeMs < 15000) quality = 4;     // سريع
      else if (responseTimeMs < 30000) quality = 3;     // عادي
      else quality = 2;                                   // بطيء (لكن صحيح)
    }

    const now = Date.now();
    const entry = this.spacedData[questionId] || {
      interval: 1,     // بالأيام
      ease: 2.5,       // عامل السهولة (2.5 = افتراضي في SM-2)
      nextReview: now,
      lastResult: null,
      reviewCount: 0,
    };

    // تطبيق خوارزمية SM-2 المبسطة
    if (quality < 3) {
      // خطأ: أعد من البداية
      entry.interval = 1;
      entry.ease = Math.max(1.3, entry.ease - 0.2);
    } else {
      // صحيح: زيادة الفترة
      if (entry.reviewCount === 0) entry.interval = 1;
      else if (entry.reviewCount === 1) entry.interval = 6;
      else entry.interval = Math.round(entry.interval * entry.ease);

      entry.ease = Math.max(1.3, entry.ease + (0.1 - (5 - quality) * (0.08 + (5 - quality) * 0.02)));
    }

    entry.nextReview = now + (entry.interval * 24 * 60 * 60 * 1000);
    entry.lastResult = correct;
    entry.reviewCount = (entry.reviewCount || 0) + 1;
    entry.lastAnswerTime = responseTimeMs;

    this.spacedData[questionId] = entry;
    this._saveToStorage();
  }

  /**
   * سجّل أداء في مادة معيّنة
   */
  recordPerformance(subjectId, questionId, correct, responseTimeMs, difficulty) {
    if (!this.performance[subjectId]) {
      this.performance[subjectId] = { correct: 0, wrong: 0, totalTime: 0, count: 0, difficulty: 'medium' };
    }
    const p = this.performance[subjectId];
    if (correct) p.correct++;
    else p.wrong++;
    p.totalTime += responseTimeMs;
    p.count++;
    p.avgTime = p.totalTime / p.count;

    // تكيّف مستوى الصعوبة
    const accuracy = p.correct / (p.correct + p.wrong);
    if (accuracy > 0.8 && p.count >= 5) p.difficulty = 'hard';
    else if (accuracy < 0.5 && p.count >= 5) p.difficulty = 'easy';
    else p.difficulty = 'medium';

    this.updateSpacedRepetition(questionId, correct, responseTimeMs);
    this._saveToStorage();
  }

  /**
   * الحصول على السؤال التالي المتكيّف
   * @param {string} subjectId - المادة
   * @param {Array} questionPool - مجموعة الأسئلة المتاحة
   * @returns {Object} - السؤال المختار
   */
  getNextQuestion(subjectId, questionPool) {
    if (!questionPool || questionPool.length === 0) return null;

    const now = Date.now();
    const performance = this.performance[subjectId] || {};
    const targetDifficulty = performance.difficulty || 'medium';

    // 1. أولاً: أسئلة مقررة للمراجعة (Spaced Repetition)
    const dueQuestions = questionPool.filter(q => {
      const sr = this.spacedData[q.id];
      return sr && sr.nextReview <= now && sr.lastResult === false;
    });

    if (dueQuestions.length > 0) {
      // اختر السؤال الأكثر تأخيراً في المراجعة
      return dueQuestions.sort((a, b) => {
        const aNext = this.spacedData[a.id]?.nextReview || 0;
        const bNext = this.spacedData[b.id]?.nextReview || 0;
        return aNext - bNext;
      })[0];
    }

    // 2. ثانياً: أسئلة بمستوى الصعوبة المناسب
    const diffMap = { easy: ['easy', 'medium'], medium: ['medium'], hard: ['medium', 'hard'] };
    const targetLevels = diffMap[targetDifficulty] || ['medium'];

    const filteredByDiff = questionPool.filter(q =>
      !q.difficulty || targetLevels.includes(q.difficulty)
    );

    // 3. فضّل الأسئلة التي لم يُجب عنها من قبل
    const neverAnswered = filteredByDiff.filter(q => !this.spacedData[q.id]);
    if (neverAnswered.length > 0) {
      return neverAnswered[Math.floor(Math.random() * neverAnswered.length)];
    }

    // 4. عشوائي من المتاح
    const pool = filteredByDiff.length > 0 ? filteredByDiff : questionPool;
    return pool[Math.floor(Math.random() * pool.length)];
  }

  // ========== التقارير والتحليل ==========

  /**
   * الحصول على ملخص أداء التلميذ
   */
  getSummary() {
    const subjects = Object.keys(this.performance);
    if (subjects.length === 0) return null;

    const summary = {
      totalQuestions: 0,
      totalCorrect: 0,
      weakSubjects: [],
      strongSubjects: [],
      dueForReview: 0,
      overallAccuracy: 0,
    };

    subjects.forEach(subjectId => {
      const p = this.performance[subjectId];
      summary.totalQuestions += (p.correct + p.wrong);
      summary.totalCorrect += p.correct;

      const accuracy = p.correct / (p.correct + p.wrong) || 0;
      const subjectEntry = { id: subjectId, accuracy, difficulty: p.difficulty, avgTime: p.avgTime };

      if (accuracy < 0.5) summary.weakSubjects.push(subjectEntry);
      else if (accuracy > 0.75) summary.strongSubjects.push(subjectEntry);
    });

    // أسئلة مقررة للمراجعة
    const now = Date.now();
    summary.dueForReview = Object.values(this.spacedData).filter(e => e.nextReview <= now).length;
    summary.overallAccuracy = summary.totalQuestions > 0
      ? Math.round((summary.totalCorrect / summary.totalQuestions) * 100)
      : 0;

    return summary;
  }

  /**
   * الحصول على جدول المراجعة المتباعدة (للوحة الوالدين)
   */
  getSpacedRepetitionSchedule(questionPool) {
    const now = Date.now();
    const schedule = { today: [], thisWeek: [], later: [] };

    Object.entries(this.spacedData).forEach(([qId, entry]) => {
      const q = questionPool?.find(q => q.id === qId);
      const label = q?.question?.substring(0, 40) || qId;
      const daysUntil = Math.round((entry.nextReview - now) / (24 * 60 * 60 * 1000));

      if (daysUntil <= 0) {
        schedule.today.push({ id: qId, label, interval: entry.interval, ease: entry.ease.toFixed(1) });
      } else if (daysUntil <= 7) {
        schedule.thisWeek.push({ id: qId, label, daysUntil, interval: entry.interval });
      } else {
        schedule.later.push({ id: qId, label, daysUntil });
      }
    });

    return schedule;
  }

  /**
   * عرض تقرير الأداء كـ HTML للوحة الوالدين
   */
  renderParentReport(allQuestions = []) {
    const summary = this.getSummary();
    if (!summary) {
      return '<p class="no-data-msg">لا توجد بيانات بعد. ابدأ حل بعض الاختبارات! 📝</p>';
    }

    const schedule = this.getSpacedRepetitionSchedule(allQuestions);
    const accuracyColor = summary.overallAccuracy >= 70 ? '#2E7D32' : summary.overallAccuracy >= 50 ? '#E65100' : '#B71C1C';

    const subjectNames = {
      arabic: 'العربية', math: 'الرياضيات', science: 'العلوم', history: 'التاريخ',
      geography: 'الجغرافيا', islamic: 'الإسلامية', civic: 'المدنية',
      french: 'الفرنسية', english: 'الإنجليزية', tamazight: 'الأمازيغية'
    };

    return `
<div class="adaptive-report">
  <div class="report-header">
    <span class="report-icon">📊</span>
    <h3>تقرير التعلم الذكي</h3>
  </div>

  <!-- إجمالي الأداء -->
  <div class="report-overview">
    <div class="stat-card" style="border-color:${accuracyColor}">
      <div class="stat-num" style="color:${accuracyColor}">${summary.overallAccuracy}%</div>
      <div class="stat-label">النسبة الإجمالية</div>
    </div>
    <div class="stat-card">
      <div class="stat-num">${summary.totalQuestions}</div>
      <div class="stat-label">إجمالي الأسئلة</div>
    </div>
    <div class="stat-card" style="border-color:#E65100">
      <div class="stat-num" style="color:#E65100">${schedule.today.length}</div>
      <div class="stat-label">للمراجعة اليوم 🔔</div>
    </div>
  </div>

  <!-- المواد الضعيفة -->
  ${summary.weakSubjects.length > 0 ? `
  <div class="report-section weak-subjects">
    <h4>⚠️ تحتاج تقوية:</h4>
    <div class="subject-tags">
      ${summary.weakSubjects.map(s => `
        <span class="subject-tag weak">${subjectNames[s.id] || s.id}
          <small>${Math.round(s.accuracy * 100)}%</small>
        </span>`).join('')}
    </div>
  </div>` : ''}

  <!-- المواد القوية -->
  ${summary.strongSubjects.length > 0 ? `
  <div class="report-section strong-subjects">
    <h4>⭐ أداء ممتاز في:</h4>
    <div class="subject-tags">
      ${summary.strongSubjects.map(s => `
        <span class="subject-tag strong">${subjectNames[s.id] || s.id}
          <small>${Math.round(s.accuracy * 100)}%</small>
        </span>`).join('')}
    </div>
  </div>` : ''}

  <!-- جدول المراجعة المتباعدة -->
  ${schedule.today.length > 0 ? `
  <div class="report-section sr-schedule">
    <h4>📅 جدول المراجعة المتباعدة:</h4>
    <div class="sr-today">
      <span class="sr-badge today">اليوم (${schedule.today.length})</span>
      <ul class="sr-list">
        ${schedule.today.map(q => `<li>🔁 ${q.label}...</li>`).join('')}
      </ul>
    </div>
    ${schedule.thisWeek.length > 0 ? `
    <div class="sr-week">
      <span class="sr-badge week">هذا الأسبوع (${schedule.thisWeek.length})</span>
    </div>` : ''}
  </div>` : ''}
</div>`;
  }

  /**
   * إعادة ضبط بيانات مادة معيّنة
   */
  resetSubject(subjectId) {
    delete this.performance[subjectId];
    this._saveToStorage();
  }

  /**
   * إعادة ضبط كل البيانات
   */
  resetAll() {
    this.spacedData = {};
    this.performance = {};
    this._saveToStorage();
  }
}

window.AdaptiveAgent = new AdaptiveAgent();
