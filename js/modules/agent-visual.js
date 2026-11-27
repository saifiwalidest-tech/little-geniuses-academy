/**
 * agent-visual.js
 * وكيل التوليد البصري والتفاعلي (Visual & Interactive Agent)
 * يحوّل الشرح النصي إلى رسوم توضيحية SVG أو HTML تفاعلي
 * مستوحى من: Whiteboard AI Tutor (whiteboard-ai-tutor-main) - بروتوكول اللوحة البيضاء
 */

class VisualAgent {
  constructor() {
    this.name = 'visual';
    this.icon = '🎨';
    this.label = 'الشرح البصري';
    this.isActive = false;
    this.cache = {};
  }

  /**
   * يولّد عرضاً بصرياً لمفهوم معيّن
   * @param {string} concept - المفهوم
   * @param {string} subject - المادة
   * @param {string} lessonContext - نص الدرس
   * @returns {Promise<string>} - HTML جاهز للعرض
   */
  async visualize(concept, subject = '', lessonContext = '') {
    const cacheKey = `${subject}::${concept.substring(0, 50)}`;
    if (this.cache[cacheKey]) return this.cache[cacheKey];

    // أولاً جرّب القوالب المُعدّة مسبقاً
    const template = this._getPrebuiltTemplate(concept, subject);
    if (template) {
      this.cache[cacheKey] = template;
      return template;
    }

    // ثانياً اطلب من Gemini توليد HTML تعليمي
    const systemPrompt = `أنت وكيل بصري تعليمي. مهمتك: حوّل المفهوم التعليمي إلى HTML بسيط وجميل.

القواعد:
1. أنتج فقط محتوى داخل <div class="visual-output"> ... </div>
2. استخدم SVG inline أو HTML بسيط مع رسوم توضيحية بالنصوص والأشكال
3. أضف ألواناً جذابة (أزرق، أخضر، برتقالي) ونصوصاً كبيرة
4. المحتوى يجب أن يكون واضحاً لطفل 10 سنوات جزائري
5. اكتب جميع الملصقات والشروح بالعربية
6. الحجم الكلي للـ SVG: 500x300 بكسل
7. لا تضف CSS خارجي، استخدم style inline فقط
8. لا JavaScript

مثال على مخرجات SVG مقبولة لدورة الماء:
<div class="visual-output">
<svg width="500" height="300" viewBox="0 0 500 300" dir="ltr">
  <text x="250" y="30" text-anchor="middle" font-size="18" font-weight="bold" fill="#1a237e">دورة الماء</text>
  ...
</svg>
</div>`;

    const prompt = `المادة: ${subject}
المفهوم: ${concept}
${lessonContext ? `نص الدرس: ${lessonContext.substring(0, 400)}` : ''}

أنتج رسماً توضيحياً SVG بسيطاً يشرح هذا المفهوم بصرياً.`;

    try {
      const result = await window.smartTeacher?.askCustomPrompt(systemPrompt, prompt, 0.35);
      if (result) {
        // استخراج الـ HTML من الرد
        const htmlMatch = result.match(/<div class="visual-output">[\s\S]*?<\/div>/);
        if (htmlMatch) {
          const html = this._wrapVisual(htmlMatch[0], concept);
          this.cache[cacheKey] = html;
          return html;
        }
        // إذا لم يجد الصيغة الصحيحة، اعرض النص كبطاقة
        const fallback = this._wrapTextVisual(result, concept);
        this.cache[cacheKey] = fallback;
        return fallback;
      }
    } catch (e) {
      console.warn('[VisualAgent] error:', e);
    }

    return this._getDefaultVisual(concept, subject);
  }

  /**
   * قوالب SVG مُعدّة مسبقاً للمفاهيم الشائعة
   */
  _getPrebuiltTemplate(concept, subject) {
    const c = concept.toLowerCase();

    if (c.includes('دورة الماء') || c.includes('تبخر') || c.includes('مطر') || c.includes('ماء')) {
      return this._wrapVisual(this._svgWaterCycle(), 'دورة الماء 💧');
    }
    if (c.includes('قلب') || c.includes('دم') || c.includes('دوران الدم')) {
      return this._wrapVisual(this._svgHeartCirculation(), 'الجهاز الدوري ❤️');
    }
    if (c.includes('ضرب') || c.includes('جدول الضرب')) {
      return this._wrapVisual(this._svgMultiplication(), 'جدول الضرب ✖️');
    }
    if (c.includes('كسور') || c.includes('كسر')) {
      return this._wrapVisual(this._svgFractions(), 'الكسور 🍕');
    }
    if (c.includes('نبات') || c.includes('تركيب ضوئي') || c.includes('بناء ضوئي')) {
      return this._wrapVisual(this._svgPhotosynthesis(), 'عملية البناء الضوئي 🌿');
    }
    if (c.includes('نظام شمسي') || c.includes('كواكب') || c.includes('مجموعة شمسية')) {
      return this._wrapVisual(this._svgSolarSystem(), 'المجموعة الشمسية 🌍');
    }
    if (subject === 'math' && (c.includes('جمع') || c.includes('طرح'))) {
      return this._wrapVisual(this._svgNumberLine(), 'خط الأعداد 🔢');
    }
    return null;
  }

  // ========== قوالب SVG ==========

  _svgWaterCycle() {
    return `<svg width="500" height="300" viewBox="0 0 500 300" xmlns="http://www.w3.org/2000/svg">
  <defs><linearGradient id="sky" x1="0" y1="0" x2="0" y2="1"><stop offset="0%" stop-color="#87CEEB"/><stop offset="100%" stop-color="#E0F4FF"/></linearGradient></defs>
  <rect width="500" height="220" fill="url(#sky)"/>
  <rect y="220" width="500" height="80" fill="#4CAF50"/>
  <rect y="240" width="500" height="60" fill="#2196F3" opacity="0.4"/>
  <!-- شمس -->
  <circle cx="60" cy="60" r="35" fill="#FFC107"/>
  <text x="60" y="110" text-anchor="middle" font-size="12" fill="#E65100">الشمس ☀️</text>
  <!-- سحابة -->
  <ellipse cx="300" cy="70" rx="60" ry="30" fill="white" stroke="#aaa" stroke-width="2"/>
  <ellipse cx="260" cy="80" rx="40" ry="25" fill="white"/>
  <ellipse cx="340" cy="80" rx="40" ry="25" fill="white"/>
  <text x="300" y="50" text-anchor="middle" font-size="13" font-weight="bold" fill="#1565C0">السحابة ☁️</text>
  <!-- مطر -->
  <line x1="270" y1="105" x2="265" y2="130" stroke="#2196F3" stroke-width="2"/>
  <line x1="300" y1="105" x2="295" y2="130" stroke="#2196F3" stroke-width="2"/>
  <line x1="330" y1="105" x2="325" y2="130" stroke="#2196F3" stroke-width="2"/>
  <text x="310" y="150" text-anchor="middle" font-size="12" fill="#1565C0">مطر 🌧️</text>
  <!-- سهم التبخر -->
  <path d="M 120 220 Q 170 150 240 100" stroke="#FF5722" stroke-width="2.5" fill="none" stroke-dasharray="6,4" marker-end="url(#arr)"/>
  <defs><marker id="arr" viewBox="0 0 10 10" refX="5" refY="5" markerWidth="6" markerHeight="6" orient="auto"><path d="M0,0 L10,5 L0,10 z" fill="#FF5722"/></marker></defs>
  <text x="145" y="168" font-size="12" fill="#E64A19" font-weight="bold">تبخّر ♨️</text>
  <!-- جبل -->
  <polygon points="400,220 450,120 500,220" fill="#78909C"/>
  <text x="450" y="240" text-anchor="middle" font-size="12" fill="#fff">جبل 🏔️</text>
  <!-- عنوان -->
  <text x="250" y="285" text-anchor="middle" font-size="16" font-weight="bold" fill="#0D47A1">🌊 دورة الماء في الطبيعة</text>
</svg>`;
  }

  _svgHeartCirculation() {
    return `<svg width="500" height="300" viewBox="0 0 500 300" xmlns="http://www.w3.org/2000/svg">
  <rect width="500" height="300" fill="#FFF3E0"/>
  <text x="250" y="30" text-anchor="middle" font-size="18" font-weight="bold" fill="#B71C1C">❤️ الدورة الدموية</text>
  <!-- القلب -->
  <path d="M 250,180 C 250,180 170,130 170,90 C 170,65 195,55 220,70 C 230,77 240,85 250,100 C 260,85 270,77 280,70 C 305,55 330,65 330,90 C 330,130 250,180 250,180 Z" fill="#E53935" stroke="#B71C1C" stroke-width="2"/>
  <text x="250" y="145" text-anchor="middle" font-size="13" fill="white" font-weight="bold">القلب</text>
  <!-- رئتان -->
  <ellipse cx="120" cy="100" rx="45" ry="60" fill="#CE93D8" stroke="#7B1FA2" stroke-width="1.5"/>
  <text x="120" y="105" text-anchor="middle" font-size="12" fill="#4A148C">رئة</text>
  <ellipse cx="380" cy="100" rx="45" ry="60" fill="#CE93D8" stroke="#7B1FA2" stroke-width="1.5"/>
  <text x="380" y="105" text-anchor="middle" font-size="12" fill="#4A148C">رئة</text>
  <!-- الجسم -->
  <rect x="200" y="195" width="100" height="70" rx="15" fill="#FFCC80" stroke="#E65100" stroke-width="1.5"/>
  <text x="250" y="237" text-anchor="middle" font-size="12" fill="#E65100">الجسم</text>
  <!-- سهم -->
  <text x="162" y="192" font-size="11" fill="#1565C0">دم نقي 🔵→</text>
  <text x="310" y="192" font-size="11" fill="#C62828">←🔴 دم غير نقي</text>
  <text x="250" y="280" text-anchor="middle" font-size="13" fill="#B71C1C">القلب يضخ الدم لكل الجسم!</text>
</svg>`;
  }

  _svgMultiplication() {
    return `<svg width="500" height="300" viewBox="0 0 500 300" xmlns="http://www.w3.org/2000/svg">
  <rect width="500" height="300" fill="#E8F5E9"/>
  <text x="250" y="30" text-anchor="middle" font-size="18" font-weight="bold" fill="#1B5E20">✖️ الضرب = جمع سريع!</text>
  <!-- مثال 3x4 بالمجموعات -->
  <text x="30" y="65" font-size="14" fill="#1B5E20">مثال: 3 × 4 = ؟</text>
  <!-- 3 مجموعات من 4 تفاحات -->
  ${[0,1,2].map(r => [0,1,2,3].map(c =>
    `<circle cx="${80 + c*35}" cy="${95 + r*55}" r="14" fill="#4CAF50" stroke="#2E7D32"/>
     <text x="${80 + c*35}" y="${100 + r*55}" text-anchor="middle" font-size="12" fill="white">🍎</text>`
  ).join('')).join('')}
  <!-- شرح -->
  <text x="260" y="110" font-size="13" fill="#2E7D32">مجموعة 1: 4 تفاحات</text>
  <text x="260" y="145" font-size="13" fill="#2E7D32">مجموعة 2: 4 تفاحات</text>
  <text x="260" y="180" font-size="13" fill="#2E7D32">مجموعة 3: 4 تفاحات</text>
  <line x1="250" y1="200" x2="460" y2="200" stroke="#1B5E20" stroke-width="2"/>
  <text x="260" y="225" font-size="15" font-weight="bold" fill="#1B5E20">المجموع = 12 🌟</text>
  <text x="260" y="255" font-size="13" fill="#388E3C">3 × 4 = 4+4+4 = 12</text>
  <rect x="250" y="265" width="210" height="28" rx="8" fill="#A5D6A7"/>
  <text x="355" y="284" text-anchor="middle" font-size="13" font-weight="bold" fill="#1B5E20">الضرب يوفّر الوقت! ⏰</text>
</svg>`;
  }

  _svgFractions() {
    return `<svg width="500" height="300" viewBox="0 0 500 300" xmlns="http://www.w3.org/2000/svg">
  <rect width="500" height="300" fill="#FFF8E1"/>
  <text x="250" y="30" text-anchor="middle" font-size="18" font-weight="bold" fill="#E65100">🍕 الكسور بالبيتزا!</text>
  <!-- كاملة -->
  <circle cx="80" cy="150" r="55" fill="#FF7043"/>
  <text x="80" y="220" text-anchor="middle" font-size="13" fill="#BF360C">1 (كاملة)</text>
  <!-- نصف -->
  <path d="M 220,150 m-55,0 a 55,55 0 0,1 55,-55 v 55 z" fill="#FFA726"/>
  <path d="M 220,150 m-55,0 a 55,55 0 0,0 55,55 v -55 z" fill="#FFD54F" stroke="#E65100" stroke-width="1"/>
  <circle cx="220" cy="150" r="55" fill="none" stroke="#E65100" stroke-width="2"/>
  <line x1="220" y1="95" x2="220" y2="205" stroke="#BF360C" stroke-width="2"/>
  <text x="220" y="220" text-anchor="middle" font-size="13" fill="#BF360C">½ (نصف)</text>
  <!-- ربع -->
  <circle cx="360" cy="150" r="55" fill="#FFD54F" stroke="#E65100" stroke-width="2"/>
  <path d="M 360,150 L 360,95 A 55,55 0 0,1 415,150 Z" fill="#FFA726"/>
  <line x1="305" y1="150" x2="415" y2="150" stroke="#BF360C" stroke-width="2"/>
  <line x1="360" y1="95" x2="360" y2="205" stroke="#BF360C" stroke-width="2"/>
  <text x="360" y="220" text-anchor="middle" font-size="13" fill="#BF360C">¼ (ربع)</text>
  <!-- شرح -->
  <text x="250" y="265" text-anchor="middle" font-size="13" fill="#E65100">الكسر = جزء من الكل 🍕</text>
  <text x="250" y="285" text-anchor="middle" font-size="12" fill="#BF360C">البسط ÷ المقام = جزء من الوحدة</text>
</svg>`;
  }

  _svgPhotosynthesis() {
    return `<svg width="500" height="300" viewBox="0 0 500 300" xmlns="http://www.w3.org/2000/svg">
  <rect width="500" height="300" fill="#E8F5E9"/>
  <!-- شمس -->
  <circle cx="60" cy="60" r="40" fill="#FFC107"/>
  <text x="60" y="115" text-anchor="middle" font-size="12" fill="#E65100">الشمس ☀️</text>
  <!-- سهم ضوء -->
  <line x1="100" y1="80" x2="195" y2="130" stroke="#FFC107" stroke-width="3" marker-end="url(#ya)"/>
  <text x="135" y="95" font-size="11" fill="#E65100">ضوء</text>
  <!-- نبتة -->
  <rect x="230" y="210" width="40" height="70" fill="#795548"/>
  <ellipse cx="250" cy="150" rx="80" ry="70" fill="#4CAF50"/>
  <ellipse cx="200" cy="130" rx="40" ry="30" fill="#66BB6A"/>
  <ellipse cx="300" cy="130" rx="40" ry="30" fill="#66BB6A"/>
  <text x="250" y="155" text-anchor="middle" font-size="12" fill="white" font-weight="bold">النبتة 🌿</text>
  <!-- ماء وثاني أكسيد -->
  <text x="30" y="200" font-size="11" fill="#1565C0">ماء 💧 + CO₂</text>
  <line x1="130" y1="195" x2="195" y2="175" stroke="#2196F3" stroke-width="2" marker-end="url(#ya)"/>
  <!-- أكسجين -->
  <line x1="340" y1="130" x2="410" y2="90" stroke="#66BB6A" stroke-width="2" marker-end="url(#ya)"/>
  <text x="390" y="85" font-size="11" fill="#2E7D32">أكسجين O₂</text>
  <!-- غذاء -->
  <text x="250" y="260" text-anchor="middle" font-size="12" fill="#E65100">↓ تُنتج غذاء (جلوكوز) 🍬</text>
  <defs><marker id="ya" viewBox="0 0 10 10" refX="5" refY="5" markerWidth="5" markerHeight="5" orient="auto"><path d="M0,0 L10,5 L0,10 z" fill="#555"/></marker></defs>
  <text x="250" y="290" text-anchor="middle" font-size="13" font-weight="bold" fill="#1B5E20">ضوء + ماء + CO₂ → غذاء + O₂ 🌟</text>
</svg>`;
  }

  _svgSolarSystem() {
    const planets = [
      { name: 'عطارد', r: 60, cr: 6, color: '#9E9E9E' },
      { name: 'الزهرة', r: 90, cr: 9, color: '#FFF176' },
      { name: 'الأرض 🌍', r: 125, cr: 10, color: '#1565C0' },
      { name: 'المريخ', r: 160, cr: 8, color: '#EF5350' },
    ];
    let svgContent = `<rect width="500" height="300" fill="#0D1B2A"/>
  <circle cx="50" cy="150" r="35" fill="#FFC107"/>
  <text x="50" y="195" text-anchor="middle" font-size="10" fill="#FFC107">الشمس ☀️</text>`;
    planets.forEach(p => {
      svgContent += `<ellipse cx="${50 + p.r}" cy="150" rx="${p.r}" ry="${p.r * 0.3}" fill="none" stroke="#ffffff22" stroke-width="1"/>
  <circle cx="${50 + p.r * 2 - 50 + 50}" cy="${150 - p.r * 0.3 + 10}" r="${p.cr}" fill="${p.color}"/>`;
    });
    svgContent += `<text x="250" y="285" text-anchor="middle" font-size="13" font-weight="bold" fill="#FFD54F">🪐 المجموعة الشمسية</text>`;
    return svgContent;
  }

  _svgNumberLine() {
    return `<svg width="500" height="200" viewBox="0 0 500 200" xmlns="http://www.w3.org/2000/svg">
  <rect width="500" height="200" fill="#E3F2FD"/>
  <text x="250" y="30" text-anchor="middle" font-size="16" font-weight="bold" fill="#0D47A1">🔢 خط الأعداد</text>
  <line x1="30" y1="100" x2="470" y2="100" stroke="#1565C0" stroke-width="3"/>
  ${[0,1,2,3,4,5,6,7,8,9,10].map(n => `
  <line x1="${30 + n*44}" y1="90" x2="${30 + n*44}" y2="110" stroke="#1565C0" stroke-width="2"/>
  <text x="${30 + n*44}" y="130" text-anchor="middle" font-size="13" fill="#0D47A1">${n}</text>`).join('')}
  <text x="250" y="170" text-anchor="middle" font-size="13" fill="#E65100">الجمع: تتحرك يميناً ← | الطرح: تتحرك يساراً →</text>
</svg>`;
  }

  _wrapVisual(svgOrHtml, title) {
    return `<div class="visual-output-wrapper">
  <div class="visual-title"><span class="visual-icon">🎨</span> ${title}</div>
  <div class="visual-content">${svgOrHtml}</div>
  <div class="visual-actions">
    <button class="btn-visual-speak" onclick="window.SpeechHelper?.speak(this.closest('.visual-output-wrapper').querySelector('.visual-title').textContent)">🔊 اسمع العنوان</button>
  </div>
</div>`;
  }

  _wrapTextVisual(text, concept) {
    return `<div class="visual-output-wrapper">
  <div class="visual-title">🎨 شرح بصري: ${concept}</div>
  <div class="visual-text-fallback">${text.replace(/\n/g, '<br>')}</div>
</div>`;
  }

  _getDefaultVisual(concept, subject) {
    return `<div class="visual-output-wrapper">
  <div class="visual-title">🎨 ${concept}</div>
  <div class="visual-no-data">
    <svg width="300" height="150" viewBox="0 0 300 150" xmlns="http://www.w3.org/2000/svg">
      <rect width="300" height="150" rx="12" fill="#E8EAF6"/>
      <text x="150" y="55" text-anchor="middle" font-size="40">🎓</text>
      <text x="150" y="90" text-anchor="middle" font-size="14" fill="#3949AB">جارٍ تحميل الشرح البصري...</text>
      <text x="150" y="115" text-anchor="middle" font-size="12" fill="#7986CB">سيظهر الرسم التوضيحي قريباً</text>
    </svg>
  </div>
</div>`;
  }

  /**
   * إنشاء زر "أرني بشكل بصري"
   */
  createButton(onClickCb) {
    const btn = document.createElement('button');
    btn.className = 'btn-agent btn-visual';
    btn.innerHTML = '🎨 أرني بشكل بصري';
    btn.title = 'وكيل البصري: يرسم لك شرحاً توضيحياً';
    btn.addEventListener('click', onClickCb);
    return btn;
  }
}

window.VisualAgent = new VisualAgent();
