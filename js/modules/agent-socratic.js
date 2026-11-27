/**
 * agent-socratic.js
 * وكيل الحوار السقراطي الصبور (Socratic Tutor Agent)
 * مخصص لبطيئي الفهم — يطرح أسئلة توجيهية بدلاً من إعطاء الإجابة مباشرة
 * مستوحى من: Bloom's 2-Sigma research + BloomTutor open-source patterns
 */

class SocraticAgent {
  constructor() {
    this.name = 'socratic';
    this.icon = '🤔';
    this.label = 'المعلم الصبور';
    this.isActive = false;

    // حالة الجلسة
    this.session = {
      topic: '',
      subject: '',
      lessonContext: '',
      conversationHistory: [], // [{role, content}]
      wrongAttempts: 0,
      hintLevel: 0, // 0=سؤال, 1=تلميح خفيف, 2=تلميح قوي, 3=إجابة جزئية
      startTime: null,
    };

    // أحداث
    this.onMessage = null; // callback(msg, isError)
    this.onThinking = null; // callback(bool)
  }

  /**
   * بدء جلسة سقراطية جديدة
   */
  startSession(topic, subject, lessonContext) {
    this.session = {
      topic, subject, lessonContext,
      conversationHistory: [],
      wrongAttempts: 0,
      hintLevel: 0,
      startTime: Date.now(),
    };
  }

  /**
   * المعالج الرئيسي: يستقبل إجابة التلميذ ويرد بسؤال توجيهي
   * @param {string} studentInput - ما كتبه التلميذ
   * @returns {Promise<string>} - رد الوكيل
   */
  async respond(studentInput) {
    if (!this.session.topic) {
      return 'ابدأ بطرح سؤال أو اختر موضوعاً من الدرس! 😊';
    }

    this.session.conversationHistory.push({ role: 'user', content: studentInput });

    const hintInstruction = this._getHintInstruction();

    const systemPrompt = `أنت مدرّس صبور يستخدم أسلوب سقراط مع تلميذ السنة الخامسة ابتدائي.

قواعد لا تتغير أبداً:
1. لا تعطِ الإجابة النهائية مباشرة أبداً إلا عند المستوى 3
2. اطرح سؤالاً واحداً صغيراً فقط في كل رد
3. استخدم كلمات تشجيعية دائماً حتى عند الخطأ
4. استخدم لغة عربية بسيطة جداً مناسبة لطفل 10 سنوات
5. ابقَ متعلقاً بموضوع الدرس فقط

الموضوع الحالي: ${this.session.topic}
المادة: ${this.session.subject}
${this.session.lessonContext ? `من الدرس: ${this.session.lessonContext.substring(0, 400)}` : ''}

عدد المحاولات الخاطئة: ${this.session.wrongAttempts}
${hintInstruction}

الكلمات التشجيعية التي تستخدمها:
- عند الصحة: "أحسنت! 🌟", "ممتاز!", "هذا صحيح تماماً! 💪"
- عند الخطأ: "حاول مرة أخرى! 😊", "أنت قريب جداً...", "لا بأس، فكّر معي..."
- عند التلميح: "أتذكر عندما...", "فكّر في..."`;

    const conversationText = this.session.conversationHistory
      .map(m => `${m.role === 'user' ? 'التلميذ' : 'المعلم'}: ${m.content}`)
      .join('\n');

    const prompt = `سجل الحوار:\n${conversationText}\n\nرد المعلم الصبور:`;

    if (this.onThinking) this.onThinking(true);

    try {
      const reply = await window.smartTeacher?.askCustomPrompt(systemPrompt, prompt, 0.4);
      if (reply) {
        this.session.conversationHistory.push({ role: 'assistant', content: reply });

        // تحليل إذا كانت إجابة التلميذ صحيحة
        const isCorrect = this._detectCorrectAnswer(reply);
        if (!isCorrect) {
          this.session.wrongAttempts++;
          if (this.session.wrongAttempts >= 2) this.session.hintLevel = Math.min(3, this.session.hintLevel + 1);
        } else {
          this.session.wrongAttempts = 0;
          this.session.hintLevel = 0;
        }

        if (this.onThinking) this.onThinking(false);
        return reply;
      }
    } catch (e) {
      console.warn('[SocraticAgent] error:', e);
    }

    if (this.onThinking) this.onThinking(false);
    return this._getFallbackQuestion();
  }

  /**
   * تحديد مستوى التلميح بناءً على عدد الأخطاء
   */
  _getHintInstruction() {
    switch (this.session.hintLevel) {
      case 0: return 'المستوى: اطرح سؤالاً توجيهياً فقط، لا تعطِ أي تلميح.';
      case 1: return 'المستوى: أعطِ تلميحاً خفيفاً مع سؤال. مثل: "فكّر في ما قرأناه عن..."';
      case 2: return 'المستوى: أعطِ تلميحاً قوياً، قل له من أين يبحث في الدرس.';
      case 3: return 'المستوى: أعطه الإجابة الجزئية الآن وفسّر لماذا هي صحيحة بجملتين بسيطتين.';
      default: return '';
    }
  }

  /**
   * كشف إذا كانت إجابة التلميذ صحيحة من رد الوكيل
   */
  _detectCorrectAnswer(reply) {
    const positiveKeywords = ['أحسنت', 'ممتاز', 'صحيح', 'رائع', 'بالضبط', 'نعم'];
    return positiveKeywords.some(kw => reply.includes(kw));
  }

  _getFallbackQuestion() {
    const questions = [
      'ما رأيك؟ حاول أن تفكر بصوت عالٍ! 🤔',
      'قبل أن أجيبك... ماذا تعرف أنت عن هذا الموضوع؟',
      'تذكّر ما قرأناه في الدرس... ما أول شيء جاء في ذهنك؟',
      'أنت أذكى مما تعتقد! حاول مرة أخرى 💪',
    ];
    return questions[Math.floor(Math.random() * questions.length)];
  }

  /**
   * إعادة تعيين الجلسة
   */
  resetSession() {
    this.session = {
      topic: '', subject: '', lessonContext: '',
      conversationHistory: [], wrongAttempts: 0, hintLevel: 0, startTime: null,
    };
  }

  /**
   * إنشاء واجهة الحوار السقراطي كـ HTML
   */
  createChatUI(containerId) {
    const container = document.getElementById(containerId);
    if (!container) return;

    container.innerHTML = `
      <div class="socratic-chat" id="socratic-chat-box">
        <div class="socratic-header">
          <span class="socratic-icon">🦉</span>
          <span class="socratic-title">المعلم الصبور</span>
          <span class="socratic-badge">أسلوب سقراط</span>
        </div>
        <div class="socratic-messages" id="socratic-messages">
          <div class="socratic-msg assistant">
            <div class="socratic-bubble">مرحباً! 😊 أنا هنا لأساعدك بأسئلة صغيرة. أخبرني بسؤالك أو ما أربكك في الدرس.</div>
          </div>
        </div>
        <div class="socratic-thinking hidden" id="socratic-thinking">
          <span class="dots-loader">المعلم يفكر</span>
          <span class="dot-anim">●●●</span>
        </div>
        <div class="socratic-input-row">
          <input type="text" id="socratic-input" class="socratic-input" 
            placeholder="اكتب إجابتك أو سؤالك..." dir="rtl" />
          <button class="btn-socratic-send" id="socratic-send-btn">إرسال ➤</button>
        </div>
        <div class="socratic-controls">
          <button class="btn-socratic-hint" id="socratic-hint-btn">💡 أعطني تلميحاً</button>
          <button class="btn-socratic-reset" id="socratic-reset-btn">🔄 موضوع جديد</button>
        </div>
      </div>
    `;

    this._bindChatEvents();
  }

  _bindChatEvents() {
    const sendBtn = document.getElementById('socratic-send-btn');
    const input = document.getElementById('socratic-input');
    const hintBtn = document.getElementById('socratic-hint-btn');
    const resetBtn = document.getElementById('socratic-reset-btn');

    const send = async () => {
      const val = input.value.trim();
      if (!val) return;
      input.value = '';
      this._appendMessage('user', val);
      document.getElementById('socratic-thinking')?.classList.remove('hidden');

      const reply = await this.respond(val);
      document.getElementById('socratic-thinking')?.classList.add('hidden');
      this._appendMessage('assistant', reply);
    };

    sendBtn?.addEventListener('click', send);
    input?.addEventListener('keydown', e => { if (e.key === 'Enter') send(); });

    hintBtn?.addEventListener('click', async () => {
      this.session.hintLevel = Math.min(3, this.session.hintLevel + 1);
      this._appendMessage('user', '💡 أريد تلميحاً...');
      document.getElementById('socratic-thinking')?.classList.remove('hidden');
      const reply = await this.respond('أحتاج تلميحاً من فضلك');
      document.getElementById('socratic-thinking')?.classList.add('hidden');
      this._appendMessage('assistant', reply);
    });

    resetBtn?.addEventListener('click', () => {
      this.resetSession();
      const msgs = document.getElementById('socratic-messages');
      if (msgs) msgs.innerHTML = `
        <div class="socratic-msg assistant">
          <div class="socratic-bubble">تم إعادة البداية! 🌟 ما الموضوع الجديد الذي تريد تعلّمه؟</div>
        </div>`;
    });
  }

  _appendMessage(role, text) {
    const msgs = document.getElementById('socratic-messages');
    if (!msgs) return;
    const div = document.createElement('div');
    div.className = `socratic-msg ${role}`;
    div.innerHTML = `<div class="socratic-bubble">${text.replace(/\n/g, '<br>')}</div>`;
    msgs.appendChild(div);
    msgs.scrollTop = msgs.scrollHeight;
  }
}

window.SocraticAgent = new SocraticAgent();
