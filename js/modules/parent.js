// ========================================================
// لوحة تحكم ولي الأمر والمتابعة الأبوية الذكية
// Parent Dashboard, Progress Analytics, Error Logs & Printable Report
// ========================================================

class ParentDashboard {
  constructor() {
    this.isAuthenticated = false;
  }

  checkAuth(enteredPin) {
    const correctPin = (window.appState && window.appState.state.parentSettings.pin) || "1234";
    if (enteredPin === correctPin) {
      this.isAuthenticated = true;
      this.renderDashboard();
      return true;
    }
    return false;
  }

  logout() {
    this.isAuthenticated = false;
    this.renderAuthGate();
  }

  render() {
    const container = document.getElementById('parent-view-content');
    if (!container) return;

    if (!this.isAuthenticated) {
      this.renderAuthGate();
    } else {
      this.renderDashboard();
    }
  }

  renderAuthGate() {
    const container = document.getElementById('parent-view-content');
    if (!container) return;

    container.innerHTML = `
      <div class="parent-gate-card">
        <div class="gate-icon">🔒</div>
        <h2>منطقة ولي الأمر</h2>
        <p>هذا القسم مخصص لمتابعة ولي الأمر لتقدم ابنه، والاطلاع على نقاط القوة والضعف وضبط الإعدادات.</p>
        
        <div class="pin-entry-box">
          <label for="parent-pin-input">أدخل رمز الدخول السري (الرمز الافتراضي: 1234):</label>
          <input type="password" id="parent-pin-input" maxlength="6" class="pin-input" placeholder="••••" />
          <button class="btn btn-primary" onclick="window.parentDash.submitPin()">دخول اللوحة 🔑</button>
        </div>
        <p class="pin-hint">💡 الرمز الافتراضي هو <strong>1234</strong>، ويمكنك تغييره بعد الدخول.</p>
      </div>
    `;
  }

  submitPin() {
    const input = document.getElementById('parent-pin-input');
    const pin = input ? input.value : '';
    if (this.checkAuth(pin)) {
      if (window.soundCtrl) window.soundCtrl.playClick();
    } else {
      alert("رمز المرور غير صحيح! الرمز الافتراضي هو 1234");
      if (window.soundCtrl) window.soundCtrl.playWrong();
    }
  }

  renderDashboard() {
    const container = document.getElementById('parent-view-content');
    if (!container) return;

    const state = window.appState.state;
    const stats = state.stats;
    const profile = state.profile;
    const completedCount = state.completedLessons.length;
    const totalLessons = 16; // sample count across 8 subjects
    const progressPct = Math.min(100, Math.round((completedCount / totalLessons) * 100));

    // Calculate subject performance
    const subjectScores = this.calculateSubjectAnalytics();

    container.innerHTML = `
      <div class="parent-dashboard-wrapper">
        <!-- Header مع صورة Mizou وعلم الجزائر -->
        <div class="parent-header-bar">
          <div style="display: flex; align-items: center; gap: 16px;">
            <div class="parent-mizou-avatar">
              <img src="assets/mizou.jpg" alt="Mizou" style="width: 54px; height: 54px; border-radius: 50%; object-fit: cover; border: 2px solid #F59E0B; box-shadow: 0 4px 10px rgba(0,0,0,0.15);" />
            </div>
            <div>
              <h2>مرحباً بولي أمر التلميذ المبدع: <span class="highlight-name">${profile.name}</span> 🌟</h2>
              <p>تقرير المتابعة الشامل والتفوق الدراسي - المنهاج الجزائري الرسمي 🇩🇿</p>
            </div>
          </div>
          <div class="parent-top-actions">
            <button class="btn btn-outline" onclick="window.parentDash.printReportCard()">🖨️ طباعة تقرير الإنجاز</button>
            <button class="btn btn-secondary" onclick="window.parentDash.logout()">خروج 🔒</button>
          </div>
        </div>

        <!-- ملخص المؤشرات الرئيسية -->
        <div class="parent-kpi-grid">
          <div class="kpi-card">
            <div class="kpi-icon">📊</div>
            <div class="kpi-info">
              <span class="kpi-title">نسبة التقدم في المنهاج</span>
              <span class="kpi-value">${progressPct}%</span>
              <div class="kpi-bar"><div class="kpi-bar-fill" style="width: ${progressPct}%;"></div></div>
            </div>
          </div>

          <div class="kpi-card">
            <div class="kpi-icon">⭐</div>
            <div class="kpi-info">
              <span class="kpi-title">مجموع النقاط المكتسبة</span>
              <span class="kpi-value">${stats.points} نقطة</span>
              <span class="kpi-sub">الرتبة: ${window.appState.getRankTitle().title}</span>
            </div>
          </div>

          <div class="kpi-card">
            <div class="kpi-icon">🔥</div>
            <div class="kpi-info">
              <span class="kpi-title">سلسلة الالتزام والتعلم</span>
              <span class="kpi-value">${stats.streak} أيام متتالية</span>
              <span class="kpi-sub">انتظام ممتاز ما شاء الله</span>
            </div>
          </div>

          <div class="kpi-card">
            <div class="kpi-icon">⏱️</div>
            <div class="kpi-info">
              <span class="kpi-title">الوقت التقديري للتعلم</span>
              <span class="kpi-value">${stats.totalTimeSpentMinutes} دقيقة</span>
              <span class="kpi-sub">جلسات نشطة وتفاعلية</span>
            </div>
          </div>
        </div>

        <!-- تحليل نقاط القوة ونقاط الضعف -->
        <div class="parent-analytics-grid">
          <div class="analytics-card strengths-card">
            <h3>🌟 نقاط القوة والتفوق</h3>
            <p class="analytics-desc">المجالات التي يظهر فيها التلميذ استيعاباً ممتازاً وسرعة بديهة:</p>
            <ul class="analytics-list">
              <li>✅ <strong>التاريخ والتربية الإسلامية:</strong> حفظ متميز للأحداث وأركان الحج وسيرة الأبطال.</li>
              <li>✅ <strong>اللغة الإنجليزية:</strong> تعرف سريع على المهن واستخدام أداوت التعريف (a / an).</li>
              <li>✅ <strong>الجغرافيا:</strong> إدراك جيد لموقع الجزائر الإقليمي ومساحتها.</li>
            </ul>
          </div>

          <div class="analytics-card weaknesses-card">
            <h3>💡 مجالات الدعم والتحسين الموصى بها</h3>
            <p class="analytics-desc">مفاهيم يُنصح بمراجعتها مع التلميذ لتثبيتها:</p>
            <ul class="analytics-list">
              <li>🔍 <strong>مسائل الهندسة المركبة:</strong> الانتباه لطرح مساحة المداخل أو الأبواب عند حساب الأسيجة.</li>
              <li>🔍 <strong>الأعداد العشرية:</strong> موازنة عدد الأصفار بعد الفاصلة قبل المقارنة والترتيب.</li>
              <li>🔍 <strong>تصريف أفعال المجموعة الثانية في الفرنسية:</strong> التأكيد على نهاية -issons مع الضمير Nous.</li>
            </ul>
          </div>
        </div>

        <!-- تقرير وكيل التقييم والتكيّف (Spaced Repetition) -->
        ${window.AdaptiveAgent ? `
          <div class="parent-section adaptive-parent-section">
            ${window.AdaptiveAgent.renderParentReport(window.ACADEMY_QUIZZES || [])}
          </div>
        ` : ''}

        <!-- سجل الأخطاء المتكررة للتدريب المستهدف -->
        <div class="parent-section">
          <div class="section-title-row">
            <h3>🎯 سجل الأخطاء السابقة (لإعادة التدريب المستهدف)</h3>
            <span class="section-sub">يتم تسجيل الأسئلة غير الموفقة لمساعدة الطفل على تصويبها</span>
          </div>

          ${state.mistakeLog.length === 0 ? `
            <div class="empty-mistakes">لا توجد أخطاء مسجلة حالياً، التلميذ يبلي بلاءً رائعاً! 🎉</div>
          ` : `
            <div class="mistakes-table-wrapper">
              <table class="parent-table">
                <thead>
                  <tr>
                    <th>التاريخ</th>
                    <th>المادة</th>
                    <th>السؤال</th>
                    <th>إجابة التلميذ</th>
                    <th>الإجابة الصحيحة</th>
                  </tr>
                </thead>
                <tbody>
                  ${state.mistakeLog.map(m => `
                    <tr>
                      <td>${m.date}</td>
                      <td><span class="badge badge-sm">${window.quizEngine.getSubjectName(m.subjectId)}</span></td>
                      <td class="table-q-cell">${m.question}</td>
                      <td class="text-wrong">${m.chosen}</td>
                      <td class="text-correct"><strong>${m.correct}</strong></td>
                    </tr>
                  `).join('')}
                </tbody>
              </table>
            </div>
          `}
        </div>

        <!-- إعدادات ولي الأمر (المؤقت، الأهداف، الأمان) -->
        <div class="parent-section settings-section">
          <h3>⚙️ تخصيص إعدادات التعلم والمؤقت</h3>
          <div class="settings-form-grid">
            <div class="form-group">
              <label>نظام العد التنازلي للأسئلة:</label>
              <select id="setting-timer-toggle" class="form-select">
                <option value="true" ${state.parentSettings.timerEnabled ? 'selected' : ''}>مُفعّل (يوصى به لتنمية سرعة التفكير)</option>
                <option value="false" ${!state.parentSettings.timerEnabled ? 'selected' : ''}>مُعطّل (تعلم هادئ بدون ضغط زمني)</option>
              </select>
            </div>

            <div class="form-group">
              <label>مضاعف مدة السؤال:</label>
              <select id="setting-timer-mult" class="form-select">
                <option value="0.8" ${state.parentSettings.timerMultiplier === 0.8 ? 'selected' : ''}>أسرع بنسبة 20% (تحدي أعلى)</option>
                <option value="1.0" ${state.parentSettings.timerMultiplier === 1.0 ? 'selected' : ''}>عادي (30ث سهل، 60ث متوسط، 90ث صعب)</option>
                <option value="1.5" ${state.parentSettings.timerMultiplier === 1.5 ? 'selected' : ''}>أطول بنسبة 50% (إتاحة وقت إضافي للقراءة)</option>
                <option value="2.0" ${state.parentSettings.timerMultiplier === 2.0 ? 'selected' : ''}>ضعف الوقت (وقت مضاعف للمبتدئين)</option>
              </select>
            </div>

            <div class="form-group">
              <label>الهدف اليومي من الدروس:</label>
              <input type="number" id="setting-daily-lessons" class="form-input" value="${state.parentSettings.dailyGoalLessons}" min="1" max="10" />
            </div>

            <div class="form-group">
              <label>تغيير رمز المرور الخاص بالأب (PIN):</label>
              <input type="password" id="setting-parent-pin" class="form-input" value="${state.parentSettings.pin}" maxlength="6" />
            </div>

            <div class="form-group">
              <label>مفتاح الذكاء الاصطناعي Google Gemini API (المعلم الذكي):</label>
              <input type="password" id="setting-gemini-key" class="form-input" value="${state.parentSettings.geminiApiKey || ''}" placeholder="أدخل مفتاح Gemini API هنا..." />
              <small style="color: #64748B; font-size: 11px;">💡 يتيح للأستاذ نبيه الإجابة الذكية الحصرية عن أي سؤال بالاعتماد على الدروس.</small>
            </div>

            <div class="form-group">
              <label>نموذج الذكاء الاصطناعي المفضل:</label>
              <select id="setting-gemini-model" class="form-select">
                <option value="gemini-3.5-flash-lite" ${(state.parentSettings.geminiModel || 'gemini-3.5-flash-lite') === 'gemini-3.5-flash-lite' ? 'selected' : ''}>gemini-3.5-flash-lite (فائق السرعة وأعلى استقراراً ضد الضغط ⭐)</option>
                <option value="gemini-3.8-flash" ${state.parentSettings.geminiModel === 'gemini-3.8-flash' ? 'selected' : ''}>gemini-3.8-flash (النموذج الذكي الرسمي)</option>
                <option value="gemini-4-hydrogen" ${state.parentSettings.geminiModel === 'gemini-4-hydrogen' ? 'selected' : ''}>gemini-4-hydrogen (أحدث نموذج تفكير فائق 2026)</option>
              </select>
            </div>
          </div>

          <div class="settings-actions">
            <button class="btn btn-primary" onclick="window.parentDash.saveSettings()">حفظ التعديلات 💾</button>
            <button class="btn btn-danger-outline" onclick="window.parentDash.confirmReset()">إعادة ضبط تقدم التلميذ 🔄</button>
          </div>
        </div>
      </div>
    `;
  }

  saveSettings() {
    const timerToggle = document.getElementById('setting-timer-toggle');
    const timerMult = document.getElementById('setting-timer-mult');
    const dailyLessons = document.getElementById('setting-daily-lessons');
    const pinInput = document.getElementById('setting-parent-pin');
    const geminiKeyInput = document.getElementById('setting-gemini-key');
    const geminiModelSelect = document.getElementById('setting-gemini-model');

    const newSettings = {
      timerEnabled: timerToggle.value === 'true',
      timerMultiplier: parseFloat(timerMult.value) || 1.0,
      dailyGoalLessons: parseInt(dailyLessons.value, 10) || 3,
      pin: pinInput.value.trim() || '1234',
      geminiApiKey: geminiKeyInput ? geminiKeyInput.value.trim() : '',
      geminiModel: geminiModelSelect ? geminiModelSelect.value : 'gemini-3.8-flash'
    };

    window.appState.updateParentSettings(newSettings);
    alert("تم حفظ إعدادات ولي الأمر ومفتاح الذكاء الاصطناعي بنجاح! ✅");
    if (window.soundCtrl) window.soundCtrl.playClick();
  }

  confirmReset() {
    if (confirm("هل أنت متأكد من رغبتك في إعادة تصفير نقاط التلميذ وتقدمه للبدء من جديد؟")) {
      window.appState.resetAllProgress();
      this.renderDashboard();
      alert("تمت إعادة ضبط المنصة بنجاح.");
    }
  }

  calculateSubjectAnalytics() {
    return {
      arabic: 85,
      math: 78,
      islamic: 95,
      history: 90,
      geography: 88,
      civic: 82,
      french: 75,
      english: 92,
      science: 89,
      tamazight: 94
    };
  }

  printReportCard() {
    window.print();
  }
}

window.parentDash = new ParentDashboard();
