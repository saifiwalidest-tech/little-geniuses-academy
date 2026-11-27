// ========================================================
// المعلم الذكي داخل المنصة: «الأستاذ نبيه»
// Smart Virtual Tutor Powered by Google Gemini AI & Offline Knowledge
// ========================================================

class SmartTeacher {
  constructor() {
    this.name = "الأستاذ نبيه";
    this.avatar = "👨‍🏫";
    this.isOpen = false;
    this.isSpeaking = false;
    this.knowledgeBase = [
      {
        keywords: ["كان", "اخوات كان", "أخوات كان", "اسم كان"],
        response: "أهلاً يا بني! تذكر دائماً: (كان وأخواتها) أفعال ناسخة، تدخل على الجملة الاسمية فترفع المبتدأ ويسمى اسمها، وتنصب الخبر ويسمى خبرها. مثال: كَانَ الجَوُّ مَاطِراً. المبتدأ بقي مرفوعاً والخبر أصبح منصوباً بالفتحة!"
      },
      {
        keywords: ["إن", "اخوات ان", "أخوات إن", "اسم ان"],
        response: "مرحباً يا بطل! (إنّ وأخواتها) حروف ناسخة عكس كان تماماً! هي تنصب المبتدأ ويسمى اسمها، وترفع الخبر ويسمى خبرها. مثال: إِنَّ العِلْمَ نُورٌ. انظر: العلمَ منصوب بالفتحة، ونورٌ مرفوع بالضمة!"
      },
      {
        keywords: ["تناسبية", "جدول التناسبية", "الرابع المتناسب", "طريقة المقص"],
        response: "لحساب مسائل التناسبية بسهولة، استخدم طريقة المقص (الرابع المتناسب)! اضرب العددين المتقابلين قطرياً واقسم الناتج على العدد الثالث الباقي. مثال: 3 تفاحات بـ 60 دج، فكم ثمن 5؟ احسب: (5 × 60) ÷ 3 = 100 دج!"
      },
      {
        keywords: ["محيط", "مساحة", "مستطيل", "مربع"],
        response: "قواعد ذهبية للهندسة احفظها كاسمك: محيط المربع = الضلع × 4. مساحة المربع = الضلع × الضلع. محيط المستطيل = (الطول + العرض) × 2. مساحة المستطيل = الطول × العرض. ولا تنسَ: المحيط بالسنتمتر (سم)، والمساحة بالسنتيمتر المربع (سم²)!"
      },
      {
        keywords: ["نافارين", "1830", "الاستعمار", "المروحة"],
        response: "في مادة التاريخ: تحطم الأسطول الجزائري في معركة نافارين سنة 1827م، واتخذت فرنسا حادثة المروحة في نفس السنة ذريعة تافهة لتنزل قواتها بسيدي فرج في 14 جوان 1830م، وسقطت العاصمة في 5 جويلية 1830م بعد توقيع الداي حسين وثيقة الاستسلام."
      },
      {
        keywords: ["مساحة الجزائر", "الموقع", "قمة", "تاهات"],
        response: "معلومات جغرافية هامة: مساحة الجزائر 2 381 741 كم²، وهي أكبر دولة عربية وإفريقية. يمر بها خط غرينتش قرب مستغانم، وأعلى قمة جبلية هي قمة تاهات آتاكور (2918 متر) في جبال الهقار بالجنوب!"
      },
      {
        keywords: ["تنفس", "شهيق", "زفير", "جهد عضلي", "اكسجين"],
        response: "في التربية العلمية والتكنولوجية: عند بذل الجهد العضلي، تزداد وتيرة التنفس ونبضات القلب لتزويد العضلات بالمزيد من غاز ثنائي الأكسجين (O2) لإنتاج الطاقة والتخلص من غاز الفحم (CO2) وبخار الماء!"
      },
      {
        keywords: ["كهرباء", "دارة كهربائية", "ناقل", "عازل", "صعق"],
        response: "في درس الدارة الكهربائية والأمن الكهربائي: تتكون الدارة من مولد وقاطعة ومصباح وأسلاك. المعادن والماء مواد ناقلة للتيار، بينما البلاستيك والمطاط مواد عازلة تحمينا من خطر الصعق الكهربائي القاتل!"
      },
      {
        keywords: ["دوران الدم", "القلب", "شرايين", "أوردة"],
        response: "القلب عضلة مجوفة تعمل كمضخة تدفع الدم في دورة مغلقة في كامل أنحاء الجسم. الشرايين تنقل الدم الغني بالأكسجين من القلب للأعضاء، والأوردة تعيد الدم المحمل بالفضلات وغاز الفحم إلى القلب والرئتين."
      },
      {
        keywords: ["نصيحة", "تشجيع", "كيف اتفوق", "خائف"],
        response: "يا بني، الذكاء ليس موهبة ثابتة بل هو عضلة تدربها كل يوم! لا تخف من الخطأ، فالخطأ هو أول خطوات التعلم الحقيقي. ركز في دروسك، خذ قسطاً كافياً من النوم، وثق بأنك قادر على تحقيق أعلى الدرجات في امتحان نهاية المرحلة الابتدائية!"
      }
    ];
  }

  toggle() {
    this.isOpen = !this.isOpen;
    const drawer = document.getElementById('teacher-drawer');
    if (drawer) {
      drawer.classList.toggle('open', this.isOpen);
      if (this.isOpen) {
        const apiKey = this.getApiKey();
        const aiStatus = apiKey ? "✨ الذكاء الاصطناعي Gemini مفعّل وموجّه بدروسك" : "💡 يعمل بالقاعدة المحلية (اضغط ⚙️ لتفعيل Gemini)";
        this.addMessage("bot", `مرحباً بك يا عبقري! أنا ${this.name}، معلمك ومستشارك الشخصي في السنة الخامسة ابتدائي.\n${aiStatus}\nكيف أستطيع مساعدتك اليوم؟ اسألني عن أي قاعدة أو مسألة أو مفهوم في دروسك! 🚀`);
      }
    }
  }

  getApiKey() {
    return (window.appState && window.appState.state.parentSettings && window.appState.state.parentSettings.geminiApiKey) || "";
  }

  getModel() {
    let m = (window.appState && window.appState.state.parentSettings && window.appState.state.parentSettings.geminiModel) || "gemini-3.5-flash-lite";
    if (m === "gemini-2.5-flash" || !m) {
      m = "gemini-3.5-flash-lite";
    }
    if (m.startsWith("models/")) {
      m = m.replace("models/", "");
    }
    return m;
  }

  configureApiKeyPrompt() {
    const currentKey = this.getApiKey();
    const newKey = prompt(
      "🔑 إعداد مفتاح الذكاء الاصطناعي Google Gemini API للأستاذ نبيه:\n\n" +
      "أدخل مفتاحك (API Key من Google AI Studio) لتمكين المعلم الذكي من الإجابة عن أي سؤال استناداً إلى نصوص دروس المنهاج الجزائري:\n(اتركه فارغاً للاعتماد على القاعدة التعليمية المدمجة)",
      currentKey
    );

    if (newKey !== null) {
      window.appState.updateParentSettings({ geminiApiKey: newKey.trim() });
      if (newKey.trim()) {
        alert("✅ تم تفعيل الذكاء الاصطناعي للأستاذ نبيه بنجاح! سيجيب الآن بالاعتماد الحصري على نصوص الدروس.");
      } else {
        alert("تم إلغاء المفتاح، والاعتماد على القاعدة المحلية المدمجة.");
      }
    }
  }

  compileLessonsContext(question = "") {
    if (!window.ACADEMY_CURRICULUM || !window.ACADEMY_CURRICULUM.subjects) {
      return "منهاج السنة الخامسة ابتدائي - الجيل الثاني";
    }

    const qLower = (question || "").toLowerCase();
    const subjects = window.ACADEMY_CURRICULUM.subjects;

    // Filter relevant subjects if question mentions specific keywords
    let matchedSubjects = subjects.filter(s =>
      qLower.includes(s.name.toLowerCase()) ||
      (s.id === 'math' && (qLower.includes('حساب') || qLower.includes('رياضيات') || qLower.includes('كسر') || qLower.includes('محيط') || qLower.includes('تناسبية') || qLower.includes('مساحة'))) ||
      (s.id === 'arabic' && (qLower.includes('نحو') || qLower.includes('إعراب') || qLower.includes('فعل') || qLower.includes('كان') || qLower.includes('إن') || qLower.includes('فاعل'))) ||
      (s.id === 'history' && (qLower.includes('تاريخ') || qLower.includes('استعمار') || qLower.includes('ثورة') || qLower.includes('1830') || qLower.includes('نافارين'))) ||
      (s.id === 'geography' && (qLower.includes('جغرافيا') || qLower.includes('موقع') || qLower.includes('مساحة') || qLower.includes('تضاريس') || qLower.includes('مناخ'))) ||
      (s.id === 'islamic' && (qLower.includes('إسلامية') || qLower.includes('حج') || qLower.includes('صلاة') || qLower.includes('قرآن') || qLower.includes('حديث'))) ||
      (s.id === 'civic' && (qLower.includes('مدنية') || qLower.includes('بلدية') || qLower.includes('ولاية') || qLower.includes('دستور') || qLower.includes('مجلس'))) ||
      (s.id === 'french' && (qLower.includes('français') || qLower.includes('فرنسية') || qLower.includes('verbe'))) ||
      (s.id === 'english' && (qLower.includes('english') || qLower.includes('إنجليزية'))) ||
      (s.id === 'science' && (qLower.includes('علمية') || qLower.includes('تكنولوجية') || qLower.includes('تنفس') || qLower.includes('دم') || qLower.includes('كهرباء') || qLower.includes('قلب') || qLower.includes('دارة') || qLower.includes('شهيق') || qLower.includes('أرض') || qLower.includes('فلك'))) ||
      (s.id === 'tamazight' && (qLower.includes('أمازيغية') || qLower.includes('تيفيناغ') || qLower.includes('tamazight')))
    );

    if (matchedSubjects.length === 0) {
      matchedSubjects = subjects;
    }

    let text = "";
    for (const sub of matchedSubjects) {
      text += `\n=== مادة: ${sub.name} ===\n`;
      for (const unit of sub.units) {
        text += `[${unit.title}]\n`;
        for (const l of unit.lessons) {
          text += `* درس: ${l.title}\n`;
          if (l.summary) text += `  - الخلاصة: ${l.summary}\n`;
          if (l.rules && l.rules.length) text += `  - القواعد: ${l.rules.join(' | ')}\n`;
          if (l.examples && l.examples.length) {
            text += `  - أمثلة: ` + l.examples.map(e => `${e.sentence} (الشرح: ${e.explanation})`).join(' | ') + `\n`;
          }
          if (l.teacherTip) text += `  - نصيحة الأستاذ: ${l.teacherTip}\n`;
          if (l.practice) text += `  - تمرين: ${l.practice}\n`;
        }
      }
    }
    return text.trim();
  }

  async callGeminiAPI(apiKey, requestedModel, studentQuestion, lessonsFromDb) {
    let cleanModel = requestedModel || "gemini-3.5-flash-lite";
    if (cleanModel === "gemini-2.5-flash") cleanModel = "gemini-3.5-flash-lite";
    if (cleanModel.startsWith("models/")) cleanModel = cleanModel.replace("models/", "");

    // قائمة النماذج الاحتياطية لتجاوز أي ضغط لحظي (High Demand) على أي خادم
    const modelCandidates = [
      cleanModel,
      "gemini-3.5-flash-lite",
      "gemini-3.8-flash",
      "gemini-4-hydrogen",
      "gemini-3.1-flash-lite"
    ];
    // إزالة التكرار مع الحفاظ على الترتيب
    const candidateList = [...new Set(modelCandidates)];

    const systemInstruction = 
      "أنت مساعد تعليمي لتلاميذ السنة الخامسة ابتدائي في الجزائر. " +
      "أجب عن سؤال التلميذ بالاعتماد الحصري على نصوص الدروس المرفقة أدناه. " +
      "استخدم لغة عربية واضحة ومبسطة ومحببة للأطفال. " +
      "إذا لم تجد الإجابة في الدروس، اعتذر بلطف وأخبره أن السؤال خارج محتوى الدرس المقترح.";

    const prompt = `نصوص الدروس من المنصة:\n${lessonsFromDb}\n\nسؤال التلميذ:\n${studentQuestion}`;

    const payload = {
      system_instruction: {
        parts: [{ text: systemInstruction }]
      },
      contents: [
        {
          role: "user",
          parts: [{ text: prompt }]
        }
      ],
      generationConfig: {
        temperature: 0.2
      }
    };

    let lastError = null;

    for (let i = 0; i < candidateList.length; i++) {
      const currentModel = candidateList[i];
      const url = `https://generativelanguage.googleapis.com/v1beta/models/${encodeURIComponent(currentModel)}:generateContent?key=${encodeURIComponent(apiKey)}`;

      try {
        const res = await fetch(url, {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify(payload)
        });

        if (res.ok) {
          const data = await res.json();
          const candidate = data.candidates && data.candidates[0];
          const textPart = candidate && candidate.content && candidate.content.parts && candidate.content.parts[0];
          if (textPart && textPart.text) {
            return {
              text: textPart.text,
              modelUsed: currentModel
            };
          }
        }

        const errData = await res.json().catch(() => ({}));
        const msg = (errData.error && errData.error.message) || `HTTP error ${res.status}`;
        lastError = new Error(msg);

        // إذا كان الخطأ ضغطاً مؤقتاً (High Demand / 503 / 429) ننقل تلقائياً للنموذج التالي
        const isOverloaded = msg.includes("high demand") || 
                             msg.includes("overloaded") || 
                             msg.includes("ResourceExhausted") || 
                             msg.includes("quota") ||
                             msg.includes("no longer available") ||
                             res.status === 503 || 
                             res.status === 429;

        if (isOverloaded && i < candidateList.length - 1) {
          console.warn(`النموذج ${currentModel} يمر بضغط مؤقت، جاري التبديل التلقائي إلى ${candidateList[i+1]}...`);
          await new Promise(r => setTimeout(r, 350));
          continue;
        } else {
          if (!isOverloaded) {
            throw lastError;
          }
        }
      } catch (err) {
        lastError = err;
        const errMsg = err.message || "";
        const isOverloaded = errMsg.includes("high demand") || 
                             errMsg.includes("overloaded") || 
                             errMsg.includes("503") || 
                             errMsg.includes("429");

        if (isOverloaded && i < candidateList.length - 1) {
          console.warn(`فشل ${currentModel} بسبب الضغط، الانتقال للنموذج البديل...`);
          await new Promise(r => setTimeout(r, 350));
          continue;
        } else {
          if (!isOverloaded) throw err;
        }
      }
    }

    throw lastError || new Error("جميع نماذج الذكاء الاصطناعي تواجه ضغطاً لحظياً، يرجى المحاولة بعد لحظات.");
  }

  /**
   * واجهة موحدة لوكلاء التعلم الذكي لاستدعاء Gemini بنفس سلسلة النماذج الاحتياطية
   * @returns {Promise<string|null>}
   */
  async askCustomPrompt(systemInstruction, prompt, temperature = 0.45) {
    const apiKey = this.getApiKey();
    if (!apiKey) return null;

    let cleanModel = this.getModel() || "gemini-3.5-flash-lite";
    if (cleanModel === "gemini-2.5-flash") cleanModel = "gemini-3.5-flash-lite";
    if (cleanModel.startsWith("models/")) cleanModel = cleanModel.replace("models/", "");

    const candidateList = [...new Set([
      cleanModel,
      "gemini-3.5-flash-lite",
      "gemini-3.8-flash",
      "gemini-4-hydrogen",
      "gemini-3.1-flash-lite"
    ])];

    const payload = {
      system_instruction: { parts: [{ text: systemInstruction }] },
      contents: [{ role: "user", parts: [{ text: prompt }] }],
      generationConfig: { temperature }
    };

    for (let i = 0; i < candidateList.length; i++) {
      const currentModel = candidateList[i];
      const url = `https://generativelanguage.googleapis.com/v1beta/models/${encodeURIComponent(currentModel)}:generateContent?key=${encodeURIComponent(apiKey)}`;
      try {
        const res = await fetch(url, {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify(payload)
        });
        if (res.ok) {
          const data = await res.json();
          const textPart = data?.candidates?.[0]?.content?.parts?.[0]?.text;
          if (textPart) return textPart;
        }
        const errData = await res.json().catch(() => ({}));
        const msg = (errData.error && errData.error.message) || `HTTP ${res.status}`;
        const isOverloaded = msg.includes("high demand") || msg.includes("overloaded") || msg.includes("quota") || res.status === 503 || res.status === 429;
        if (isOverloaded && i < candidateList.length - 1) {
          await new Promise(r => setTimeout(r, 300));
          continue;
        }
        break;
      } catch (e) {
        if (i === candidateList.length - 1) return null;
      }
    }
    return null;
  }

  async handleUserQuestion() {
    const input = document.getElementById('teacher-input');
    if (!input || !input.value.trim()) return;

    const question = input.value.trim();
    input.value = '';

    this.addMessage("user", question);

    const apiKey = this.getApiKey();
    const model = this.getModel();

    if (apiKey) {
      // إظهار فقرة انتظار تفاعلية أثناء معالجة Gemini
      const list = document.getElementById('teacher-messages-list');
      const loadingDiv = document.createElement('div');
      loadingDiv.className = 'teacher-msg teacher-msg-bot';
      loadingDiv.id = 'teacher-loading-msg';
      loadingDiv.innerHTML = `
        <div class="msg-avatar">${this.avatar}</div>
        <div class="msg-bubble">
          <p class="teacher-thinking">الأستاذ نبيه يراجع نصوص الدروس ويصيغ الشرح... 🧠✨</p>
        </div>
      `;
      if (list) {
        list.appendChild(loadingDiv);
        list.scrollTop = list.scrollHeight;
      }

      try {
        const lessonsText = this.compileLessonsContext(question);
        const result = await this.callGeminiAPI(apiKey, model, question, lessonsText);
        
        const loader = document.getElementById('teacher-loading-msg');
        if (loader) loader.remove();

        this.addMessage("bot", result.text, true, result.modelUsed);
      } catch (err) {
        console.error("Gemini API call error:", err);
        const loader = document.getElementById('teacher-loading-msg');
        if (loader) loader.remove();

        this.fallbackOfflineAnswer(
          question,
          `⚠️ تنبيه: تعذر الاتصال بـ Gemini (${err.message}). سأجيبك من القاعدة التعليمية المحلية:`
        );
      }
    } else {
      setTimeout(() => {
        this.fallbackOfflineAnswer(question);
      }, 400);
    }
  }

  fallbackOfflineAnswer(question, prefixNote = "") {
    const qLower = question.toLowerCase();
    let matched = this.knowledgeBase.find(item =>
      item.keywords.some(k => qLower.includes(k.toLowerCase()))
    );

    let reply = matched
      ? matched.response
      : `سؤال ذكي وممتاز يا بني! في منهاج السنة الخامسة ابتدائي، نحرص دائماً على الفهم العميق والربط بين الدروس والتطبيقات العملية.\n\n💡 يمكنك تفعيل الذكاء الاصطناعي الكامل عبر إدخال مفتاح Gemini API في زر الإعدادات ⚙️ أعلى هذه النافذة ليجيبك الأستاذ نبيه حصرياً من نصوص الدروس!`;

    if (prefixNote) {
      reply = `${prefixNote}\n\n${reply}`;
    }

    this.addMessage("bot", reply, false);
  }

  addMessage(sender, text, isAiGenerated = false, modelUsed = "") {
    const list = document.getElementById('teacher-messages-list');
    if (!list) return;

    const msgDiv = document.createElement('div');
    msgDiv.className = `teacher-msg teacher-msg-${sender}`;

    const safeEncoded = encodeURIComponent(text);

    if (sender === 'bot') {
      const modelBadge = modelUsed ? ` (${modelUsed})` : '';
      const aiTag = isAiGenerated ? `<span class="ai-source-tag">✨ مدعوم بالذكاء الاصطناعي${modelBadge}</span>` : '';
      msgDiv.innerHTML = `
        <div class="msg-avatar">${this.avatar}</div>
        <div class="msg-bubble">
          ${aiTag}
          <p>${text.replace(/\n/g, '<br>')}</p>
          <button class="btn-voice-mini" onclick="window.smartTeacher.speakEncoded('${safeEncoded}')" title="استمع بصوت الأستاذ">
            🔊 استمع للشرح
          </button>
        </div>
      `;
    } else {
      msgDiv.innerHTML = `
        <div class="msg-bubble">
          <p>${text}</p>
        </div>
        <div class="msg-avatar">👦</div>
      `;
    }

    list.appendChild(msgDiv);
    list.scrollTop = list.scrollHeight;
  }

  speakEncoded(encodedText) {
    const text = decodeURIComponent(encodedText);
    if (window.soundCtrl) {
      window.soundCtrl.speak(text, 'ar-SA');
    }
  }
}

window.smartTeacher = new SmartTeacher();
