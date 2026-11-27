/**
 * agents-controller.js
 * المنسق المركزي لوكلاء التعلم الذكي الأربعة + دعم الإدخال الصوتي (مستوحى من Aule)
 */

window.SpeechHelper = {
  speak(text) {
    if (window.soundCtrl && text) {
      window.soundCtrl.speak(text, 'ar-SA');
    }
  },
  isRecognitionSupported() {
    return !!(window.SpeechRecognition || window.webkitSpeechRecognition);
  },
  listenOnce(onResult, onError) {
    const SpeechRec = window.SpeechRecognition || window.webkitSpeechRecognition;
    if (!SpeechRec) {
      if (onError) onError('المتصفح لا يدعم الإدخال الصوتي المباشر.');
      return null;
    }
    const recognition = new SpeechRec();
    recognition.lang = 'ar-DZ';
    recognition.interimResults = false;
    recognition.maxAlternatives = 1;
    recognition.onresult = (event) => {
      const transcript = event.results?.[0]?.[0]?.transcript || '';
      if (onResult) onResult(transcript);
    };
    recognition.onerror = (event) => {
      if (onError) onError(event.error || 'تعذر التقاط الصوت');
    };
    recognition.start();
    return recognition;
  }
};

class AgentsController {
  constructor() {
    this.activeSocratic = false;
    this.currentConcept = '';
    this.currentSubject = '';
    this.currentLessonContext = '';
  }

  setContext(concept = '', subject = '', lessonContext = '') {
    this.currentConcept = concept;
    this.currentSubject = subject;
    this.currentLessonContext = lessonContext;
  }

  _getTopicFromInputOrContext() {
    const teacherInput = document.getElementById('teacher-input');
    const typed = teacherInput?.value?.trim();
    if (typed) return typed;
    if (this.currentConcept) return this.currentConcept;
    return 'دورة الماء في الطبيعة';
  }

  _showDrawerOutput(label, htmlContent) {
    const area = document.getElementById('agent-output-area');
    const lbl = document.getElementById('agent-output-label');
    const content = document.getElementById('agent-output-content');
    const socraticBox = document.getElementById('socratic-container');
    if (socraticBox) socraticBox.style.display = 'none';
    this.activeSocratic = false;

    if (area && lbl && content) {
      lbl.textContent = label;
      content.innerHTML = htmlContent;
      area.style.display = 'block';
    }
  }

  async triggerStoryteller(customConcept, customSubject, customContext) {
    const topic = customConcept || this._getTopicFromInputOrContext();
    const subject = customSubject || this.currentSubject || 'science';
    const ctx = customContext || this.currentLessonContext || '';

    this._showDrawerOutput('📖 وكيل القصص والتبسيط', '<div class="agent-loading">⏳ يحضّر لك قصة بسيطة وممتعة...</div>');
    const html = await window.StorytellerAgent.simplify(topic, subject, ctx);
    this._showDrawerOutput('📖 وكيل القصص والتبسيط', html);
    if (window.soundCtrl) window.soundCtrl.playClick();
  }

  toggleSocratic(customTopic, customSubject, customContext) {
    const socraticBox = document.getElementById('socratic-container');
    const area = document.getElementById('agent-output-area');
    if (area) area.style.display = 'none';

    if (!socraticBox) return;
    this.activeSocratic = !this.activeSocratic;

    if (this.activeSocratic) {
      const topic = customTopic || this._getTopicFromInputOrContext();
      const subject = customSubject || this.currentSubject || 'عام';
      const ctx = customContext || this.currentLessonContext || '';
      window.SocraticAgent.startSession(topic, subject, ctx);
      socraticBox.style.display = 'block';
      window.SocraticAgent.createChatUI('socratic-container');
    } else {
      socraticBox.style.display = 'none';
    }
    if (window.soundCtrl) window.soundCtrl.playClick();
  }

  async triggerVisual(customConcept, customSubject, customContext) {
    const topic = customConcept || this._getTopicFromInputOrContext();
    const subject = customSubject || this.currentSubject || 'science';
    const ctx = customContext || this.currentLessonContext || '';

    this._showDrawerOutput('🎨 وكيل السبورة البصرية', '<div class="agent-loading">⏳ يرسم لك شرحاً توضيحياً...</div>');
    const html = await window.VisualAgent.visualize(topic, subject, ctx);
    this._showDrawerOutput('🎨 وكيل السبورة البصرية', html);
    if (window.soundCtrl) window.soundCtrl.playClick();
  }

  triggerAdaptive() {
    const pool = window.ACADEMY_QUIZZES || [];
    const summary = window.AdaptiveAgent.getSummary();
    const nextQ = window.AdaptiveAgent.getNextQuestion(this.currentSubject || 'all', pool);

    const summaryHtml = summary
      ? `<div class="adaptive-mini-stats">
           <span>🎯 الدقة: <strong>${summary.overallAccuracy}%</strong></span>
           <span>🔔 للمراجعة اليوم: <strong>${summary.dueForReview}</strong></span>
         </div>`
      : '<p class="adaptive-mini-tip">ابدأ حل الأسئلة ليتعرف الوكيل الذكي على مستواك!</p>';

    const questionPreview = nextQ
      ? `<div class="adaptive-q-preview">
           <div class="adaptive-q-badge">📌 سؤال مقترح لك الآن:</div>
           <p class="adaptive-q-text">${nextQ.question}</p>
           <button class="btn btn-primary btn-sm" onclick="window.smartTeacher.toggle(); window.appRouter.showView('quiz', { subjectId: '${nextQ.subjectId || 'all'}' });">
             🚀 ابدأ الاختبار المتكيّف
           </button>
         </div>`
      : '';

    this._showDrawerOutput('📊 وكيل التقييم والتكيّف', summaryHtml + questionPreview);
    if (window.soundCtrl) window.soundCtrl.playClick();
  }

  /**
   * فتح نافذة المعلم الذكي وتشغيل وكيل محدد مباشرة من أي درس
   */
  openAgentFromLesson(agentType, lessonTitle, subjectId, lessonText) {
    this.setContext(lessonTitle, subjectId, lessonText);
    const drawer = document.getElementById('teacher-drawer');
    if (drawer && !drawer.classList.contains('open')) {
      window.smartTeacher?.toggle();
    }
    if (agentType === 'story') this.triggerStoryteller(lessonTitle, subjectId, lessonText);
    else if (agentType === 'visual') this.triggerVisual(lessonTitle, subjectId, lessonText);
    else if (agentType === 'socratic') {
      this.activeSocratic = false;
      this.toggleSocratic(lessonTitle, subjectId, lessonText);
    }
  }

  /**
   * عرض واجهة الوكلاء الأربعة الكاملة (#view-agents)
   */
  renderAgentsView() {
    const container = document.getElementById('agents-view-content');
    if (!container) return;

    const summary = window.AdaptiveAgent.getSummary();
    const srCount = summary ? summary.dueForReview : 0;
    const accuracy = summary ? `${summary.overallAccuracy}%` : 'جديد';

    container.innerHTML = `
      <div class="agents-hub-header">
        <button class="btn btn-secondary btn-sm" onclick="window.appRouter.showView('dashboard')">⬅ العودة للرئيسية</button>
        <div class="agents-hub-title-wrap">
          <h2>🤖 وكلاء التعلم الذكي الأربعة</h2>
          <p>منظومة تعليمية متكاملة مبنية على أبحاث تقليل الحمل المعرفي، الحوار السقراطي، والتعلم التكيّفي</p>
        </div>
      </div>

      <div class="agents-grid-cards">
        <div class="agent-feature-card card-story">
          <div class="agent-card-icon">📖</div>
          <h3>1. وكيل التبسيط والسرد القصصي</h3>
          <p>يحوّل المفاهيم العلمية الصعبة إلى قصص قصيرة وتشبيهات من حياتك اليومية لتسهيل الفهم وتقليل الحمل المعرفي.</p>
          <div class="agent-card-tag">تقليل الحمل المعرفي</div>
        </div>

        <div class="agent-feature-card card-socratic">
          <div class="agent-card-icon">🤔</div>
          <h3>2. وكيل الحوار السقراطي الصبور</h3>
          <p>لا يعطيك الإجابة جاهزة، بل يطرح أسئلة صغيرة متدرجة وتلميحات مشجعة خطوة بخطوة حتى تكتشف الحل بنفسك.</p>
          <div class="agent-card-tag">نظرية بلوم 2-Sigma</div>
        </div>

        <div class="agent-feature-card card-visual">
          <div class="agent-card-icon">🎨</div>
          <h3>3. وكيل التوليد البصري والتفاعلي</h3>
          <p>يرسم لك المفاهيم عبر سبورة بصرية ورسوم توضيحية ملونة (مثل دورة الماء، القلب، الكسور، الضرب، والتركيب الضوئي).</p>
          <div class="agent-card-tag">السبورة البيضاء التفاعلية</div>
        </div>

        <div class="agent-feature-card card-adaptive">
          <div class="agent-card-icon">📊</div>
          <h3>4. وكيل التقييم والتكيّف</h3>
          <p>يراقب سرعة إجابتك وأخطاءك، ويضبط صعوبة الأسئلة تلقائياً مع نظام التكرار المتباعد (SM-2) لترسيخ المعلومات.</p>
          <div class="agent-card-tag">الدقة: ${accuracy} | للمراجعة: ${srCount}</div>
        </div>
      </div>

      <div class="agents-playground-box">
        <h3>🧪 جرّب الوكلاء الآن مباشرة</h3>
        <div class="agents-playground-controls">
          <input type="text" id="agents-hub-input" class="agents-hub-input" placeholder="اكتب أي مفهوم أو سؤال (مثال: دورة الماء، الكسور، القلب، الضرب)..." value="دورة الماء" />
          <button class="btn btn-outline" id="btn-agents-voice" onclick="window.AgentsController.startVoiceInput()" title="تحدث بصوتك (مستوحى من Aule)">
            🎤 تحدث بصوتك
          </button>
        </div>
        <div class="agents-playground-presets">
          <span>أمثلة سريعة:</span>
          <button class="preset-chip" onclick="document.getElementById('agents-hub-input').value='دورة الماء'">💧 دورة الماء</button>
          <button class="preset-chip" onclick="document.getElementById('agents-hub-input').value='الكسور'">🍕 الكسور</button>
          <button class="preset-chip" onclick="document.getElementById('agents-hub-input').value='القلب والدورة الدموية'">❤️ القلب</button>
          <button class="preset-chip" onclick="document.getElementById('agents-hub-input').value='جدول الضرب'">✖️ الضرب</button>
          <button class="preset-chip" onclick="document.getElementById('agents-hub-input').value='البناء الضوئي'">🌿 البناء الضوئي</button>
        </div>
        <div class="agents-playground-actions">
          <button class="btn btn-primary" onclick="window.AgentsController.runHubAgent('story')">📖 اشرح بقصة</button>
          <button class="btn btn-secondary" onclick="window.AgentsController.runHubAgent('visual')">🎨 ارسم لي المفهوم</button>
          <button class="btn btn-warning" onclick="window.AgentsController.runHubAgent('socratic')">🤔 ابدأ حواراً سقراطياً</button>
          <button class="btn btn-success" onclick="window.appRouter.showView('quiz', { subjectId: 'all' })">📊 اختبار متكيّف</button>
        </div>
        <div id="agents-hub-output" class="agents-hub-output" style="display:none;"></div>
      </div>
    `;
  }

  async runHubAgent(type) {
    const input = document.getElementById('agents-hub-input');
    const output = document.getElementById('agents-hub-output');
    const topic = input?.value?.trim() || 'دورة الماء';
    if (!output) return;

    output.style.display = 'block';
    if (window.soundCtrl) window.soundCtrl.playClick();

    if (type === 'story') {
      output.innerHTML = '<div class="agent-loading">⏳ وكيل القصص يكتب لك قصة بسيطة...</div>';
      output.innerHTML = await window.StorytellerAgent.simplify(topic, 'science', '');
    } else if (type === 'visual') {
      output.innerHTML = '<div class="agent-loading">⏳ وكيل السبورة يرسم لك الشكل التوضيحي...</div>';
      output.innerHTML = await window.VisualAgent.visualize(topic, 'science', '');
    } else if (type === 'socratic') {
      window.SocraticAgent.startSession(topic, 'عام', '');
      output.innerHTML = '<div id="hub-socratic-box"></div>';
      window.SocraticAgent.createChatUI('hub-socratic-box');
    }
  }

  startVoiceInput() {
    const input = document.getElementById('agents-hub-input');
    const btn = document.getElementById('btn-agents-voice');
    if (!window.SpeechHelper.isRecognitionSupported()) {
      alert('عذراً، متصفحك الحالي لا يدعم ميزة الميكروفون. يمكنك الكتابة مباشرة.');
      return;
    }
    if (btn) btn.textContent = '🔴 استمع إليك الآن...';
    window.SpeechHelper.listenOnce(
      (text) => {
        if (input && text) input.value = text;
        if (btn) btn.textContent = '🎤 تحدث بصوتك';
      },
      () => {
        if (btn) btn.textContent = '🎤 تحدث بصوتك';
      }
    );
  }
}

window.AgentsController = new AgentsController();
