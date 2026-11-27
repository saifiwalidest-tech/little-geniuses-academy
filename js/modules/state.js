// ========================================================
// إدارة حالة المنصة والحفظ الدائم (LocalStorage State Manager)
// ========================================================

const STORAGE_KEY = "LITTLE_GENIUSES_ACADEMY_V1";

const DEFAULT_STATE = {
  profile: {
    name: "Mizou",
    avatar: "assets/mizou.jpg",
    title: "مبدع الأكاديمية وسفير طلب العلم 🌟",
    grade: "السنة الخامسة ابتدائي (5AP)",
    school: "أكاديمية العباقرة الصغار - الجزائر 🇩🇿"
  },
  currentLang: "ar",
  stats: {
    points: 200,
    streak: 3,
    lastActiveDate: new Date().toISOString().split('T')[0],
    totalTimeSpentMinutes: 45
  },
  completedLessons: ["ar-l1", "ma-l1", "hi-l1", "tz-l1"],
  quizHistory: [],
  mistakeLog: [],
  badges: [
    { id: "b0", title: "وسام المبدع Mizou", icon: "⭐", desc: "رمز التميز والابتكار في طلب العلم وسفير الأكاديمية 🇩🇿", unlocked: true },
    { id: "b1", title: "الانطلاقة الذكية", icon: "🚀", desc: "أكملت تسجيل الدخول وبدأت أول درس بنجاح!", unlocked: true },
    { id: "b2", title: "فارس القراءة", icon: "📖", desc: "أكملت 3 دروس في اللغة العربية", unlocked: false },
    { id: "b3", title: "عبقري الرياضيات", icon: "📐", desc: "أجبت إجابة صحيحة على مسألة رياضية صعبة", unlocked: false },
    { id: "b4", title: "حارس التاريخ الجزائري", icon: "🇩🇿", desc: "رتبت الأحداث التاريخية الجزائرية بدقة", unlocked: false },
    { id: "b5", title: "لغوي المستقبل (4 لغات)", icon: "🌍", desc: "أتقنت اختبارات اللغات (عربية، إنجليزية، فرنسية، أمازيغية)", unlocked: false },
    { id: "b6", title: "بطل السرعة", icon: "⚡", desc: "أجبت في أقل من نصف الوقت المحدد", unlocked: false },
    { id: "b7", title: "مستكشف العلوم والتكنولوجيا", icon: "🔬", desc: "أتقنت مفاهيم التربية العلمية والتكنولوجية والدارة الكهربائية", unlocked: false }
  ],
  parentSettings: {
    pin: "1234",
    timerEnabled: true,
    timerMultiplier: 1.0,
    dailyGoalLessons: 3,
    dailyGoalQuizzes: 2,
    soundEnabled: true,
    speechEnabled: true,
    geminiApiKey: "",
    geminiModel: "gemini-3.5-flash-lite"
  }
};

class StateManager {
  constructor() {
    this.state = this.loadState();
    this.checkDailyStreak();
  }

  loadState() {
    try {
      const saved = localStorage.getItem(STORAGE_KEY);
      if (saved) {
        const parsed = JSON.parse(saved);
        if (!parsed.profile || parsed.profile.name === "أحمد البطل") {
          parsed.profile = {
            ...(parsed.profile || {}),
            name: "Mizou",
            avatar: "assets/mizou.jpg",
            title: "مبدع الأكاديمية وسفير طلب العلم 🌟"
          };
        }
        if (!parsed.currentLang) parsed.currentLang = "ar";
        if (!parsed.parentSettings) {
          parsed.parentSettings = { ...DEFAULT_STATE.parentSettings };
        } else {
          parsed.parentSettings = { ...DEFAULT_STATE.parentSettings, ...parsed.parentSettings };
        }
        // تلقائياً: ترقية أي نموذج قديم أو متوقف إلى النموذج السريع المستقر
        if (parsed.parentSettings.geminiModel === "gemini-2.5-flash" || !parsed.parentSettings.geminiModel) {
          parsed.parentSettings.geminiModel = "gemini-3.5-flash-lite";
        }
        return { ...DEFAULT_STATE, ...parsed };
      }
    } catch (e) {
      console.warn("Could not load from localStorage, using defaults", e);
    }
    return JSON.parse(JSON.stringify(DEFAULT_STATE));
  }

  setLanguage(lang) {
    if (['ar', 'en', 'fr', 'ber'].includes(lang)) {
      this.state.currentLang = lang;
      this.save();
      window.dispatchEvent(new CustomEvent('academy-lang-changed', { detail: lang }));
    }
  }

  save() {
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(this.state));
      window.dispatchEvent(new CustomEvent('academy-state-changed', { detail: this.state }));
    } catch (e) {
      console.error("Save error:", e);
    }
  }

  checkDailyStreak() {
    const today = new Date().toISOString().split('T')[0];
    const last = this.state.stats.lastActiveDate;
    if (last !== today) {
      const yesterday = new Date(Date.now() - 86400000).toISOString().split('T')[0];
      if (last === yesterday) {
        this.state.stats.streak += 1;
      } else {
        // Reset streak if missed a day, unless streak was 0
        this.state.stats.streak = Math.max(1, this.state.stats.streak);
      }
      this.state.stats.lastActiveDate = today;
      this.save();
    }
  }

  addPoints(points) {
    this.state.stats.points = (this.state.stats.points || 0) + points;
    this.checkBadgeUnlocks();
    this.save();
    return this.state.stats.points;
  }

  completeLesson(lessonId) {
    if (!this.state.completedLessons.includes(lessonId)) {
      this.state.completedLessons.push(lessonId);
      this.addPoints(20); // مكافأة إتمام الدرس
      this.checkBadgeUnlocks();
      this.save();
    }
  }

  isLessonCompleted(lessonId) {
    return this.state.completedLessons.includes(lessonId);
  }

  recordQuizResult(quizResult) {
    // quizResult: { quizId, subjectId, isCorrect, timeTaken, maxDuration, pointsEarned, question, chosenAnswer, correctAnswer }
    this.state.quizHistory.unshift({
      ...quizResult,
      timestamp: new Date().toISOString()
    });

    if (quizResult.isCorrect) {
      this.addPoints(quizResult.pointsEarned || 10);
      // Check speed bonus badge
      if (quizResult.timeTaken <= (quizResult.maxDuration / 2)) {
        this.unlockBadge("b6");
      }
    } else {
      // Save mistake for parent review & student retry
      this.state.mistakeLog.unshift({
        id: "err_" + Date.now(),
        quizId: quizResult.quizId,
        subjectId: quizResult.subjectId,
        question: quizResult.question,
        chosen: quizResult.chosenAnswer,
        correct: quizResult.correctAnswer,
        date: new Date().toLocaleDateString('ar-DZ')
      });
      // Keep only last 20 mistakes
      if (this.state.mistakeLog.length > 20) {
        this.state.mistakeLog.pop();
      }
    }

    this.checkBadgeUnlocks();
    this.save();
  }

  unlockBadge(badgeId) {
    const badge = this.state.badges.find(b => b.id === badgeId);
    if (badge && !badge.unlocked) {
      badge.unlocked = true;
      this.addPoints(50); // مكافأة فتح الوسام
      if (window.soundCtrl) window.soundCtrl.playVictory();
      this.save();
      return badge;
    }
    return null;
  }

  checkBadgeUnlocks() {
    // Check Arabic badge
    const arLessons = this.state.completedLessons.filter(id => id.startsWith('ar-')).length;
    if (arLessons >= 2) this.unlockBadge("b2");

    // Check points milestone
    if (this.state.stats.points >= 300) this.unlockBadge("b3");
  }

  updateParentSettings(newSettings) {
    this.state.parentSettings = { ...this.state.parentSettings, ...newSettings };
    this.save();
  }

  updateProfile(profile) {
    this.state.profile = { ...this.state.profile, ...profile };
    this.save();
  }

  resetAllProgress() {
    this.state = JSON.parse(JSON.stringify(DEFAULT_STATE));
    this.save();
  }

  getRankTitle() {
    const pts = this.state.stats.points || 0;
    if (pts < 100) return { title: "مستكشف مبتدئ 🌟", level: 1 };
    if (pts < 250) return { title: "باحث ذكي 🔍", level: 2 };
    if (pts < 500) return { title: "بطل المعرفة 🏆", level: 3 };
    if (pts < 1000) return { title: "عبقري الأكاديمية 👑", level: 4 };
    return { title: "عالم صغير خارق 🚀", level: 5 };
  }
}

window.appState = new StateManager();
