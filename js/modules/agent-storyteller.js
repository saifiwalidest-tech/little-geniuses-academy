/**
 * agent-storyteller.js
 * وكيل التبسيط والسرد القصصي (Storyteller & Simplifier Agent)
 * يحوّل المفاهيم العلمية المعقدة إلى قصص وتشبيهات من الحياة اليومية
 * مستوحى من: نظرية تقليل الحمل المعرفي (Cognitive Load Theory)
 */

class StorytellerAgent {
  constructor() {
    this.name = 'storyteller';
    this.icon = '📖';
    this.label = 'وكيل القصص';
    this.isActive = false;
    this.cache = {}; // تخزين مؤقت للقصص المولّدة
  }

  /**
   * يحوّل مفهوماً علمياً إلى قصة مبسطة
   * @param {string} concept - المفهوم أو السؤال
   * @param {string} subject - المادة الدراسية
   * @param {string} lessonContext - نص الدرس من القاعدة
   * @returns {Promise<string>} - القصة المبسطة بتنسيق HTML
   */
  async simplify(concept, subject = '', lessonContext = '') {
    const cacheKey = `${subject}::${concept.substring(0, 50)}`;
    if (this.cache[cacheKey]) return this.cache[cacheKey];

    const subjectArabic = this._getSubjectName(subject);

    const systemInstruction = `أنت وكيل السرد القصصي والتبسيط لتلاميذ السنة الخامسة ابتدائي الجزائريين.
مهمتك: حوّل المفهوم التعليمي إلى قصة قصيرة أو تشبيه من الحياة اليومية للطفل الجزائري.

القواعد الذهبية:
1. استخدم مشاهد مألوفة للطفل الجزائري (البيت، الحديقة، السوق، الملعب، المدرسة)
2. جمل قصيرة (5-7 كلمات كحد أقصى لكل جملة)
3. لا تستخدم مصطلحات علمية معقدة - استبدلها بكلمات بسيطة
4. اختم القصة بجملة توصل المفهوم العلمي الأصلي
5. أجب بالعربية الفصحى المبسطة فقط
6. القصة لا تتجاوز 5 جمل

الصيغة المطلوبة:
🌟 العنوان
[القصة هنا - 3-4 جمل بسيطة]
💡 والآن نفهم: [ربط القصة بالمفهوم العلمي في جملة واحدة]`;

    const prompt = `المادة: ${subjectArabic}
${lessonContext ? `من درس: ${lessonContext.substring(0, 300)}` : ''}

المفهوم الذي يريد التلميذ فهمه: "${concept}"

اصنع له قصة بسيطة قصيرة.`;

    try {
      const result = await window.smartTeacher?.askCustomPrompt(systemInstruction, prompt, 0.5);
      if (result) {
        const html = this._formatStoryHTML(result);
        this.cache[cacheKey] = html;
        return html;
      }
    } catch (e) {
      console.warn('[StorytellerAgent] API error:', e);
    }

    // قصص احتياطية مُعدّة مسبقاً
    return this._getFallbackStory(concept, subject);
  }

  /**
   * تنسيق نص القصة كـ HTML جميل
   */
  _formatStoryHTML(text) {
    const lines = text.trim().split('\n').filter(l => l.trim());
    let html = '<div class="story-card">';
    lines.forEach(line => {
      if (line.startsWith('🌟') || line.startsWith('#')) {
        html += `<h4 class="story-title">${line.replace('#', '').trim()}</h4>`;
      } else if (line.startsWith('💡')) {
        html += `<p class="story-moral">${line}</p>`;
      } else {
        html += `<p class="story-text">${line}</p>`;
      }
    });
    html += '</div>';
    return html;
  }

  /**
   * قصص احتياطية للموضوعات الشائعة
   */
  _getFallbackStory(concept, subject) {
    const concept_lower = concept.toLowerCase();
    const stories = {
      'ضرب': `<div class="story-card"><h4 class="story-title">🌟 قصة حقيبة التفاح</h4><p class="story-text">عندما أراد مزو أن يوزّع التفاح على أصدقائه... كان معه 3 أكياس. في كل كيس 4 تفاحات. كم تفاحة عنده؟</p><p class="story-moral">💡 والآن نفهم: الضرب هو الجمع السريع! 3 × 4 = 12</p></div>`,
      'قسمة': `<div class="story-card"><h4 class="story-title">🌟 قصة كيكة عيد الميلاد</h4><p class="story-text">صنعت أم مزو كيكة كبيرة. أرادت أن تقسمها بالتساوي على 4 أطفال. كيف تقسمها؟</p><p class="story-moral">💡 والآن نفهم: القسمة تعني التوزيع بالتساوي!</p></div>`,
      'ماء': `<div class="story-card"><h4 class="story-title">🌟 قصة رحلة قطرة ماء</h4><p class="story-text">كانت قطرة ماء صغيرة في البحر. أشرقت الشمس فتحوّلت إلى بخار وطارت للسماء. تجمّعت مع قطرات أخرى وصارت سحابة. ثم نزلت مطراً على الجبال!</p><p class="story-moral">💡 والآن نفهم: هذه هي دورة الماء في الطبيعة.</p></div>`,
      'default': `<div class="story-card"><h4 class="story-title">🌟 تشبيه بسيط</h4><p class="story-text">تخيّل أن هذا المفهوم مثل لعبة تلعبها كل يوم...</p><p class="story-moral">💡 اسأل أستاذ نبيه ليشرح لك بمثال من حياتك!</p></div>`
    };

    for (const key of Object.keys(stories)) {
      if (key !== 'default' && concept_lower.includes(key)) return stories[key];
    }
    return stories['default'];
  }

  _getSubjectName(subject) {
    const names = {
      arabic: 'اللغة العربية', math: 'الرياضيات', science: 'العلوم التكنولوجية',
      history: 'التاريخ', geography: 'الجغرافيا', islamic: 'التربية الإسلامية',
      civic: 'التربية المدنية', french: 'اللغة الفرنسية', english: 'اللغة الإنجليزية',
      tamazight: 'الأمازيغية'
    };
    return names[subject] || subject;
  }

  /**
   * إنشاء زر "اشرح لي بقصة" للحقن في الواجهة
   */
  createButton(onClickCb) {
    const btn = document.createElement('button');
    btn.className = 'btn-agent btn-storyteller';
    btn.innerHTML = '📖 اشرح لي بقصة بسيطة';
    btn.title = 'وكيل القصص: يشرح لك المفهوم بقصة من حياتك';
    btn.addEventListener('click', onClickCb);
    return btn;
  }
}

// تصدير المثيل الوحيد (Singleton)
window.StorytellerAgent = new StorytellerAgent();
