// ========================================================
// منسق التطبيق وموجّه الواجهات
// Application Orchestrator & View Router
// ========================================================

class AppRouter {
  constructor() {
    this.currentView = 'dashboard';
    this.selectedSubject = null;
    this.selectedLesson = null;
  }

  getLang() {
    return (window.appState && window.appState.state.currentLang) || 'ar';
  }

  getT() {
    const lang = this.getLang();
    return (window.ACADEMY_TRANSLATIONS && window.ACADEMY_TRANSLATIONS[lang]) || window.ACADEMY_TRANSLATIONS.ar;
  }

  changeLanguage(lang) {
    if (window.appState) {
      window.appState.setLanguage(lang);
    }
  }

  applyLanguage(lang) {
    const t = (window.ACADEMY_TRANSLATIONS && window.ACADEMY_TRANSLATIONS[lang]) || window.ACADEMY_TRANSLATIONS.ar;
    document.documentElement.lang = lang;
    document.documentElement.dir = t.dir;

    const select = document.getElementById('lang-switcher-select');
    if (select) select.value = lang;

    // تحديث نصوص الهيدر
    const brandTitle = document.getElementById('txt-brand-title');
    const brandSlogan = document.getElementById('txt-brand-slogan');
    const algeriaTag = document.getElementById('txt-algeria-tag');
    const navHome = document.getElementById('txt-nav-home');
    const navLibrary = document.getElementById('txt-nav-library');
    const navBooks = document.getElementById('txt-nav-books');
    const navQuiz = document.getElementById('txt-nav-quiz');
    const navLab = document.getElementById('txt-nav-lab');
    const navParent = document.getElementById('txt-nav-parent');

    if (brandTitle) brandTitle.innerText = t.brandTitle;
    if (brandSlogan) brandSlogan.innerText = t.brandSlogan;
    if (algeriaTag) algeriaTag.innerText = t.algeriaTag;
    if (navHome) navHome.innerText = t.navHome;
    if (navLibrary) navLibrary.innerText = t.navLibrary;
    if (navBooks) navBooks.innerText = t.navBooks;
    if (navQuiz) navQuiz.innerText = t.navQuiz;
    if (navLab) navLab.innerText = t.navLab;
    if (navParent) navParent.innerText = t.navParent;

    // تحديث المعلم الذكي
    const teacherLabel = document.querySelector('.floating-label');
    if (teacherLabel) teacherLabel.innerText = t.teacherAsk;

    // إعادة رسم الواجهة الحالية
    if (this.currentView === 'dashboard') {
      this.renderDashboard();
    } else if (this.currentView === 'library') {
      this.renderLibrary(this.selectedSubject);
    } else if (this.currentView === 'books') {
      this.renderBooks();
    }
  }

  init() {
    this.updateHeaderStats();
    this.applyLanguage(this.getLang());
    this.showView('dashboard');

    // الاستماع لتغييرات الحالة واللغة
    window.addEventListener('academy-state-changed', () => {
      this.updateHeaderStats();
    });

    window.addEventListener('academy-lang-changed', (e) => {
      this.applyLanguage(e.detail);
      this.updateHeaderStats();
    });

    // الاستماع لمفتاح الهروب Escape لإغلاق قارئ الـ PDF
    document.addEventListener('keydown', (e) => {
      if (e.key === 'Escape') {
        this.closeBookReader();
      }
    });

    // Populate daily date
    const dateEl = document.getElementById('current-date-display');
    if (dateEl) {
      const options = { weekday: 'long', year: 'numeric', month: 'long', day: 'numeric' };
      dateEl.innerText = new Date().toLocaleDateString('ar-DZ', options);
    }
  }

  showView(viewName, params = {}) {
    this.currentView = viewName;
    document.querySelectorAll('.view-container').forEach(el => el.classList.remove('active-view'));
    document.querySelectorAll('.nav-link').forEach(el => el.classList.remove('active'));

    const targetView = document.getElementById(`view-${viewName}`);
    const navBtn = document.getElementById(`nav-${viewName}`);

    if (targetView) targetView.classList.add('active-view');
    if (navBtn) navBtn.classList.add('active');

    // Scroll to top
    window.scrollTo({ top: 0, behavior: 'smooth' });

    // Handle specific views
    if (viewName === 'dashboard') {
      this.renderDashboard();
    } else if (viewName === 'library') {
      this.renderLibrary(params.subjectId);
    } else if (viewName === 'books') {
      this.renderBooks();
    } else if (viewName === 'lesson') {
      this.renderLesson(params.lessonId, params.subjectId);
    } else if (viewName === 'quiz') {
      window.quizEngine.loadQuiz(params.subjectId || 'all');
    } else if (viewName === 'lab') {
      window.creativeLab.renderLab();
    } else if (viewName === 'agents') {
      window.AgentsController?.renderAgentsView();
    } else if (viewName === 'parent') {
      window.parentDash.render();
    }

    if (window.soundCtrl) window.soundCtrl.playClick();
  }

  updateHeaderStats() {
    const state = window.appState.state;
    const ptsEl = document.getElementById('header-points-val');
    const streakEl = document.getElementById('header-streak-val');
    const rankEl = document.getElementById('header-rank-badge');
    const avatarEl = document.getElementById('header-avatar');
    const nameEl = document.getElementById('header-student-name');
    const t = this.getT();

    if (ptsEl) ptsEl.innerText = state.stats.points;
    if (streakEl) streakEl.innerText = `${state.stats.streak} ${t.streakLabel}`;
    if (rankEl) rankEl.innerText = window.appState.getRankTitle().title;
    if (nameEl) nameEl.innerText = state.profile.name;

    if (avatarEl) {
      if (state.profile.avatar && state.profile.avatar.includes('mizou.jpg')) {
        avatarEl.innerHTML = `<img src="assets/mizou.jpg" alt="Mizou" class="avatar-mini-img" />`;
      } else {
        avatarEl.innerText = state.profile.avatar;
      }
    }
  }

  renderDashboard() {
    const container = document.getElementById('dashboard-content');
    if (!container) return;

    const state = window.appState.state;
    const curriculum = window.ACADEMY_CURRICULUM;
    const completedCount = state.completedLessons.length;
    const totalLessons = 18;
    const progressPercent = Math.min(100, Math.round((completedCount / totalLessons) * 100));
    const t = this.getT();

    container.innerHTML = `
      <!-- بطاقة الترحيب بـ Mizou وعلم الجزائر والملف الشخصي -->
      <div class="student-hero-card">
        <!-- لوحة صورة المبدع Mizou الفنية الملهمة -->
        <div class="mizou-hero-portrait" onclick="window.appRouter.showMizouStory()" title="انقر للتعرف على قصة إلهام المبدع Mizou">
          <img src="assets/mizou.jpg" alt="Mizou" />
          <div class="mizou-portrait-ribbon">
            <span>Mizou 🌟 1st Outstanding</span>
          </div>
        </div>

        <div class="hero-info">
          <!-- شارات المبدع Mizou والوطن الجزائر 🇩🇿 -->
          <div class="hero-tags">
            <span class="mizou-tribute-badge">⭐ ${t.mizouBadge}</span>
            <span class="algeria-patriot-banner">🇩🇿 ${t.patriotSlogan}</span>
            <span class="badge badge-grade">${state.profile.grade}</span>
          </div>

          <h2 class="hero-greeting">
            ${t.greeting} <span class="highlight-text">${state.profile.name}</span>! 🚀
          </h2>
          
          <div class="mizou-quote-bar">
            ${t.mizouQuote}
          </div>
          
          <div class="hero-progress-group">
            <div class="progress-labels">
              <span>${t.overallProgress}</span>
              <span class="progress-val-text">${progressPercent}% (${completedCount} ${t.completedLessonsText})</span>
            </div>
            <div class="hero-progress-bar">
              <div class="hero-progress-fill" style="width: ${progressPercent}%;"></div>
            </div>
          </div>
        </div>
      </div>

      <!-- أزرار الإجراءات السريعة -->
      <div class="quick-actions-row">
        <button class="btn-action action-learn" onclick="window.appRouter.showView('library')">
          <span class="action-icon">🚀</span>
          <span class="action-title">${t.actionStart}</span>
          <span class="action-sub">${t.actionStartSub}</span>
        </button>

        <button class="btn-action action-books" onclick="window.appRouter.showView('books')">
          <span class="action-icon">📚</span>
          <span class="action-title">${t.navBooks}</span>
          <span class="action-sub">${t.booksSub ? t.booksSub.slice(0, 32) + '...' : 'تصفح كتب الوزارة الرسمية'}</span>
        </button>

        <button class="btn-action action-quiz" onclick="window.appRouter.showView('quiz')">
          <span class="action-icon">⏱️</span>
          <span class="action-title">${t.actionQuiz}</span>
          <span class="action-sub">${t.actionQuizSub}</span>
        </button>

        <button class="btn-action action-lab" onclick="window.appRouter.showView('lab')">
          <span class="action-icon">🧠</span>
          <span class="action-title">${t.actionLab}</span>
          <span class="action-sub">${t.actionLabSub}</span>
        </button>

        <button class="btn-action action-agents" onclick="window.appRouter.showView('agents')">
          <span class="action-icon">🤖</span>
          <span class="action-title">الوكلاء الأذكياء</span>
          <span class="action-sub">قصص، حوار سقراطي، ورسوم بصرية</span>
        </button>

        <button class="btn-action action-parent" onclick="window.appRouter.showView('parent')">
          <span class="action-icon">👨‍👧‍👦</span>
          <span class="action-title">${t.actionParent}</span>
          <span class="action-sub">${t.actionParentSub}</span>
        </button>
      </div>

      <!-- جدول التعلم اليومي المقترح -->
      <div class="daily-schedule-card">
        <div class="card-header-flex">
          <h3>${t.dailyScheduleTitle}</h3>
          <span class="schedule-status-badge">${t.dailyGoal}</span>
        </div>
        <div class="schedule-items-grid">
          <div class="schedule-item item-done">
            <span class="sched-icon">📖</span>
            <div class="sched-details">
              <strong>اللغة العربية</strong>
              <span>الجملة الفعلية وكان وأخواتها</span>
            </div>
            <span class="sched-check">مكتمل ✅</span>
          </div>

          <div class="schedule-item item-active" onclick="window.appRouter.showView('lesson', { lessonId: 'ma-l2', subjectId: 'math' })">
            <span class="sched-icon">📐</span>
            <div class="sched-details">
              <strong>الرياضيات</strong>
              <span>الكسور والأعداد العشرية</span>
            </div>
            <span class="sched-btn">ابدأ الآن ⬅</span>
          </div>

          <div class="schedule-item" onclick="window.appRouter.showView('quiz', { subjectId: 'tamazight' })">
            <span class="sched-icon">ⵣ</span>
            <div class="sched-details">
              <strong>اللغة الأمازيغية (ⵜⴰⵎⴰⵣⵉⵖⵜ)</strong>
              <span>حروف التيفيناغ والتعارف</span>
            </div>
            <span class="sched-btn">اختبر نفسك ⬅</span>
          </div>
        </div>
      </div>

      <!-- قائمة المواد الدراسية التسع (المنهاج الجزائري - الجيل 2) -->
      <div class="dashboard-subjects-section">
        <div class="section-title-row">
          <h3>${t.subjectsTitle}</h3>
          <span class="subjects-count-badge">${curriculum.subjects.length} مواد أساسية 🇩🇿</span>
        </div>

        <div class="subjects-grid">
          ${curriculum.subjects.map(s => {
            const completedInSub = s.units.reduce((acc, u) => {
              return acc + u.lessons.filter(l => state.completedLessons.includes(l.id)).length;
            }, 0);
            const totalInSub = s.units.reduce((acc, u) => acc + u.lessons.length, 0);
            const subPct = totalInSub > 0 ? Math.round((completedInSub / totalInSub) * 100) : 0;

            return `
              <div class="subject-card" style="border-top: 4px solid ${s.color};" onclick="window.appRouter.showView('library', { subjectId: '${s.id}' })">
                <div class="subject-card-top">
                  <span class="subject-icon-box" style="background-color: ${s.bgColor}; color: ${s.color};">${s.icon}</span>
                  <span class="subject-progress-pill">${completedInSub}/${totalInSub} دروس</span>
                </div>
                <h4 class="subject-card-title">${s.name}</h4>
                <p class="subject-card-desc">${s.description}</p>
                <div class="subject-progress-track">
                  <div class="subject-progress-bar" style="width: ${subPct}%; background-color: ${s.color};"></div>
                </div>
              </div>
            `;
          }).join('')}
        </div>
      </div>

      <!-- لوحة الأوسمة والإنجازات الشخصية -->
      <div class="badges-showcase-section">
        <h3>${t.badgesTitle}</h3>
        <div class="badges-grid">
          ${state.badges.map(b => `
            <div class="badge-item-card ${b.unlocked ? 'unlocked' : 'locked'}">
              <div class="badge-icon-wrap">${b.icon}</div>
              <div class="badge-title">${b.title}</div>
              <div class="badge-desc">${b.desc}</div>
              <span class="badge-status-tag">${b.unlocked ? 'مكتسب ⭐' : 'قيد الإنجاز 🔒'}</span>
            </div>
          `).join('')}
        </div>
      </div>
    `;
  }

  renderLibrary(selectedSubjectId = null) {
    const container = document.getElementById('library-content');
    if (!container) return;

    const subjects = window.ACADEMY_CURRICULUM.subjects;
    const activeSub = subjects.find(s => s.id === selectedSubjectId) || subjects[0];
    const state = window.appState.state;
    const activeBook = (window.ACADEMY_BOOKS || []).find(b => b.id === activeSub.id);

    container.innerHTML = `
      <div class="library-layout">
        <!-- Sidebar: Subjects list -->
        <div class="library-sidebar">
          <h3 class="sidebar-title">فهرس المواد الدراسية</h3>
          <div class="sidebar-subjects-list">
            ${subjects.map(s => `
              <div class="sidebar-sub-item ${s.id === activeSub.id ? 'active' : ''}" onclick="window.appRouter.renderLibrary('${s.id}')">
                <span class="sidebar-sub-icon">${s.icon}</span>
                <span class="sidebar-sub-name">${s.name}</span>
              </div>
            `).join('')}
          </div>

          <div class="library-book-notice" onclick="window.appRouter.showView('books')" style="cursor: pointer;" title="انقر لتصفح رف الكتب المدرسية">
            <span class="notice-icon">📚</span>
            <div>
              <strong>الكتب المدرسية الرسمية:</strong>
              <p>تم استخراج وتطابق هذا الفهرس مع كتب الجيل الثاني لوزارة التربية الوطنية الجزائرية.</p>
              <div style="margin-top: 6px; color: var(--primary); font-weight: 800; font-size: 11px;">👈 انقر هنا لتصفح رف الكتب المدرسية كاملاً</div>
            </div>
          </div>
        </div>

        <!-- Main: Units and Lessons of the selected subject -->
        <div class="library-main-area">
          <div class="library-subject-header" style="background: linear-gradient(135deg, ${activeSub.color} 0%, #1e293b 100%);">
            <div class="sub-header-content">
              <span class="sub-header-icon">${activeSub.icon}</span>
              <div>
                <h2>${activeSub.name}</h2>
                <p>${activeSub.description}</p>
              </div>
            </div>
            <div class="sub-header-actions" style="display: flex; gap: 8px; flex-wrap: wrap;">
              ${activeBook ? `
                <button class="btn btn-warning" onclick="window.appRouter.openBookReader('${activeBook.id}')" title="تصفح الكتاب المدرسي المعتمد لهذه المادة">
                  📖 تصفح كتاب ${activeSub.name} (PDF)
                </button>
              ` : ''}
              <button class="btn btn-light" onclick="window.appRouter.showView('quiz', { subjectId: '${activeSub.id}' })">
                ⏱️ اختبار في هذه المادة
              </button>
            </div>
          </div>

          <div class="units-container">
            ${activeSub.units.map((unit, uIdx) => `
              <div class="unit-card">
                <div class="unit-header">
                  <span class="unit-badge">الوحدة ${uIdx + 1}</span>
                  <h3 class="unit-title">${unit.title}</h3>
                </div>
                <div class="unit-lessons-list">
                  ${unit.lessons.map(lesson => {
                    const isDone = state.completedLessons.includes(lesson.id);
                    return `
                      <div class="lesson-row ${isDone ? 'lesson-completed' : ''}" onclick="window.appRouter.showView('lesson', { lessonId: '${lesson.id}', subjectId: '${activeSub.id}' })">
                        <div class="lesson-status-icon">${isDone ? '✅' : '📖'}</div>
                        <div class="lesson-info">
                          <h4 class="lesson-name">${lesson.title}</h4>
                          <p class="lesson-snippet">${lesson.summary.slice(0, 85)}...</p>
                        </div>
                        <div class="lesson-action-pill">
                          ${isDone ? 'مكتمل (مراجعة)' : 'ابدأ الدرس ⬅'}
                        </div>
                      </div>
                    `;
                  }).join('')}
                </div>
              </div>
            `).join('')}
          </div>
        </div>
      </div>
    `;
  }

  renderLesson(lessonId, subjectId) {
    const container = document.getElementById('lesson-content');
    if (!container) return;

    let foundLesson = null;
    let foundSubject = null;

    for (const sub of window.ACADEMY_CURRICULUM.subjects) {
      for (const unit of sub.units) {
        for (const l of unit.lessons) {
          if (l.id === lessonId) {
            foundLesson = l;
            foundSubject = sub;
            break;
          }
        }
      }
    }

    if (!foundLesson) {
      container.innerHTML = `<p>الدرس غير موجود</p>`;
      return;
    }

    const isCompleted = window.appState.isLessonCompleted(foundLesson.id);

    container.innerHTML = `
      <div class="lesson-viewer-card">
        <!-- Lesson Top Nav -->
        <div class="lesson-top-bar">
          <button class="btn btn-secondary btn-sm" onclick="window.appRouter.showView('library', { subjectId: '${foundSubject.id}' })">
            ⬅ العودة لفهرس الدروس
          </button>
          <div class="lesson-breadcrumb">
            <span>${foundSubject.name}</span> / <strong>${foundLesson.title}</strong>
          </div>
          <button class="btn-voice-pronounce" onclick="window.appRouter.readLessonAloud()">
            🔊 قراءة الدرس صوتياً
          </button>
        </div>

        <!-- Lesson Header -->
        <div class="lesson-main-title-box">
          <span class="lesson-subj-tag" style="background-color: ${foundSubject.color}; color: white;">${foundSubject.name}</span>
          <h1 class="lesson-heading">${foundLesson.title}</h1>
        </div>

        <!-- Section 1: Summary -->
        <div class="lesson-section-block">
          <div class="section-label">📌 الفكرة الرئيسية والملخص</div>
          <p class="lesson-summary-p">${foundLesson.summary}</p>
        </div>

        <!-- Section 2: Rules -->
        <div class="lesson-section-block rules-block">
          <div class="section-label">📐 القواعد والمفاهيم الأساسية</div>
          <ul class="lesson-rules-list">
            ${foundLesson.rules.map(r => `<li>${r}</li>`).join('')}
          </ul>
        </div>

        <!-- Section 3: Worked Examples -->
        <div class="lesson-section-block examples-block">
          <div class="section-label">💡 أمثلة توضيحية وتطبيقية</div>
          <div class="examples-grid">
            ${foundLesson.examples.map(ex => `
              <div class="example-box">
                <div class="example-sentence">«${ex.sentence}»</div>
                <div class="example-explanation"><strong>الشرح:</strong> ${ex.explanation}</div>
              </div>
            `).join('')}
          </div>
        </div>

        <!-- Section 4: Teacher Tip -->
        <div class="lesson-section-block tip-block">
          <div class="tip-card-inner">
            <span class="tip-avatar">👨‍🏫</span>
            <div>
              <strong>نصيحة الأستاذ نبيه:</strong>
              <p>${foundLesson.teacherTip}</p>
            </div>
          </div>
        </div>

        <!-- Section 5: Practice Challenge -->
        <div class="lesson-section-block practice-block">
          <div class="section-label">✍️ تمرين تطبيقي سريع</div>
          <p class="practice-text">${foundLesson.practice}</p>
        </div>

        <!-- أزرار وكلاء التعلم الذكي للدرس -->
        <div class="lesson-agents-bar">
          <span class="lesson-agents-label">🤖 هل تحتاج مساعدة إضافية لفهم هذا الدرس؟</span>
          <div class="lesson-agents-btns">
            <button class="btn-agent btn-storyteller" onclick="window.AgentsController.openAgentFromLesson('story', '${foundLesson.title.replace(/'/g, "\\'")}', '${foundSubject.id}', document.getElementById('lesson-content')?.innerText || '')">
              📖 اشرح لي بقصة بسيطة
            </button>
            <button class="btn-agent btn-visual" onclick="window.AgentsController.openAgentFromLesson('visual', '${foundLesson.title.replace(/'/g, "\\'")}', '${foundSubject.id}', document.getElementById('lesson-content')?.innerText || '')">
              🎨 أرني بشكل بصري
            </button>
            <button class="btn-agent btn-socratic" onclick="window.AgentsController.openAgentFromLesson('socratic', '${foundLesson.title.replace(/'/g, "\\'")}', '${foundSubject.id}', document.getElementById('lesson-content')?.innerText || '')">
              🤔 الحوار السقراطي الصبور
            </button>
          </div>
        </div>

        <!-- Footer Actions -->
        <div class="lesson-footer-actions">
          <button class="btn btn-outline" id="btn-mark-lesson-done" onclick="window.appRouter.markCurrentLessonDone('${foundLesson.id}')">
            ${isCompleted ? '✓ تم إتمام هذا الدرس سابقاً' : 'وضع علامة تم إتمام الدرس ⭐'}
          </button>
          
          <button class="btn btn-primary btn-lg" onclick="window.appRouter.showView('quiz', { subjectId: '${foundSubject.id}' })">
            اختبر فهمك لهذا الدرس الآن ⏱️
          </button>
        </div>
      </div>
    `;

    this.selectedLesson = foundLesson;
    window.AgentsController?.setContext(foundLesson.title, foundSubject.id, foundLesson.explanation || foundLesson.summary || '');
  }

  markCurrentLessonDone(lessonId) {
    window.appState.completeLesson(lessonId);
    if (window.soundCtrl) window.soundCtrl.playVictory();
    const btn = document.getElementById('btn-mark-lesson-done');
    if (btn) btn.innerText = '✓ أحسنت! تم حفظ إتمام الدرس بنجاح (+20 نقطة)';
  }

  readLessonAloud() {
    if (!this.selectedLesson) return;
    const text = `${this.selectedLesson.title}. ${this.selectedLesson.summary}. ${this.selectedLesson.rules.join('. ')}. ${this.selectedLesson.teacherTip}`;
    if (window.soundCtrl) {
      window.soundCtrl.speak(text, 'ar-SA');
    }
  }

  renderBooks() {
    const container = document.getElementById('books-content');
    if (!container) return;

    const t = this.getT();
    const books = window.ACADEMY_BOOKS || [];

    container.innerHTML = `
      <!-- ترويسة رف الكتب المدرسية -->
      <div class="books-shelf-header">
        <div class="books-shelf-title-wrap">
          <h2>${t.booksTitle || '📚 رف الكتب المدرسية الرسمية (الجيل الثاني)'}</h2>
          <p>${t.booksSub || 'تصفح وتنزيل كتب وزارة التربية الوطنية الجزائرية المقررة للسنة الخامسة ابتدائي كاملة بصيغة PDF'}</p>
        </div>
        <div class="books-shelf-badge">
          <span class="badge" style="background: rgba(255,255,255,0.22); color: white; padding: 8px 16px; border-radius: 999px; font-weight: 800; font-size: 13px;">
            🇩🇿 ${books.length} كتب رسمية معتمدة
          </span>
        </div>
      </div>

      <!-- شبكة بطاقات الكتب -->
      <div class="books-grid">
        ${books.map(b => `
          <div class="book-card" style="border-top: 4px solid ${b.color};">
            <div class="book-card-cover" style="background: linear-gradient(135deg, ${b.color} 0%, #1e293b 100%);">
              <div class="book-cover-top">
                <span class="book-cover-icon">${b.icon}</span>
                <span class="book-cover-badge">${b.grade}</span>
              </div>
              <div>
                <h3 class="book-cover-title">${b.title}</h3>
                <div class="book-cover-sub">${b.subtitle}</div>
              </div>
            </div>

            <div class="book-card-body">
              <div class="book-meta-chips">
                <span class="book-chip">📄 ${b.pages} صفحة</span>
                <span class="book-chip">💾 ${b.fileSize}</span>
                <span class="book-chip">🏛️ ${b.publisher.includes('ONPS') ? 'ONPS 🇩🇿' : 'مطبوعات مدرسية 🇩🇿'}</span>
              </div>

              <p class="book-desc-text">${b.description}</p>

              <div class="book-actions-row">
                <button class="btn btn-primary btn-sm" onclick="window.appRouter.openBookReader('${b.id}')" title="تصفح داخل المنصة">
                  ${t.readBook || 'تصفح الكتاب 📖'}
                </button>
                <a href="${b.pdfPath}" target="_blank" class="btn btn-outline btn-sm" title="فتح في تبويب مستقل كامل">
                  ${t.openNewWindow || 'نافذة كاملة ↗'}
                </a>
              </div>
            </div>
          </div>
        `).join('')}
      </div>
    `;
  }

  openBookReader(bookId) {
    const books = window.ACADEMY_BOOKS || [];
    const book = books.find(b => b.id === bookId) || books[0];
    if (!book) return;

    const modal = document.getElementById('book-reader-modal');
    const iconEl = document.getElementById('reader-book-icon');
    const titleEl = document.getElementById('reader-book-title');
    const metaEl = document.getElementById('reader-book-meta');
    const newTabBtn = document.getElementById('reader-btn-newtab');
    const downloadBtn = document.getElementById('reader-btn-download');
    const iframe = document.getElementById('reader-modal-iframe');

    if (iconEl) iconEl.innerText = book.icon;
    if (titleEl) titleEl.innerText = `${book.title} (${book.grade})`;
    if (metaEl) metaEl.innerText = `${book.subtitle} • ${book.pages} صفحة • ${book.fileSize} • ${book.publisher}`;
    if (newTabBtn) {
      newTabBtn.href = book.pdfPath;
    }
    if (downloadBtn) {
      downloadBtn.href = book.pdfPath;
      downloadBtn.setAttribute('download', `${book.id}-5ap.pdf`);
    }
    if (iframe) {
      iframe.src = book.pdfPath;
    }

    if (modal) {
      modal.style.display = 'flex';
    }
    if (window.soundCtrl) window.soundCtrl.playClick();
  }

  closeBookReader() {
    const modal = document.getElementById('book-reader-modal');
    const iframe = document.getElementById('reader-modal-iframe');
    if (modal) modal.style.display = 'none';
    if (iframe) iframe.src = '';
    if (window.soundCtrl) window.soundCtrl.playClick();
  }

  showMizouStory() {
    if (window.soundCtrl) window.soundCtrl.playVictory();
    alert(
      "🌟 قصة إلهام المبدع Mizou 🌟\n\n" +
      "Mizou هو التلميذ العبقري المتميز الذي أبدع في تصور منصة «أكاديمية العباقرة الصغار».\n" +
      "بشغفه بالعلوم، الرياضيات، والتكنولوجيا، وحبه للابتكار وصنع النماذج العلمية (1st Outstanding Student)، " +
      "أصبح اسمه رمزاً علمياً ومعرفياً ملهماً لكل تلميذ يسعى للتفوق وطلب العلم في الجزائر الحبيبة 🇩🇿!\n\n" +
      "«نتعلم بذكاء، نفكر بإبداع، ونتفوق بثقة»"
    );
  }

  openAvatarPicker() {
    const avatars = [
      { name: "صورة المبدع Mizou الأصلية 🌟", val: "assets/mizou.jpg" },
      { name: "👦 بطل العلم", val: "👦" },
      { name: "👧 بطلة المعرفة", val: "👧" },
      { name: "🚀 مستكشف الفضاء", val: "🚀" },
      { name: "👑 تاج التفوق", val: "👑" },
      { name: "🦁 شجاعة وفطنة", val: "🦁" }
    ];
    const choice = prompt(
      `اختر رقماً لصورتك الرمزية:\n${avatars.map((a, i) => `${i + 1}) ${a.name}`).join('\n')}`,
      "1"
    );
    const idx = parseInt(choice, 10) - 1;
    if (idx >= 0 && idx < avatars.length) {
      window.appState.updateProfile({ avatar: avatars[idx].val });
      this.updateHeaderStats();
      this.renderDashboard();
    }
  }
}

window.appRouter = new AppRouter();

document.addEventListener('DOMContentLoaded', () => {
  window.appRouter.init();
});
