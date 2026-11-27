// ========================================================
// نظام العد التنازلي التفاعلي الدقيق لكل سؤال
// Real-time Countdown Timer with Visual Progress & Sound Alerts
// ========================================================

class QuestionTimer {
  constructor() {
    this.totalSeconds = 60;
    this.remainingSeconds = 60;
    this.timerId = null;
    this.isRunning = false;
    this.startTime = null;
    this.onTickCb = null;
    this.onTimeoutCb = null;
    this.warningThreshold = 10;
  }

  start(durationSeconds, onTick, onTimeout) {
    this.stop();

    // Check parent settings for timer multiplier or disable
    const settings = window.appState ? window.appState.state.parentSettings : null;
    if (settings && settings.timerEnabled === false) {
      this.totalSeconds = 9999;
      this.remainingSeconds = 9999;
      if (onTick) onTick(this.remainingSeconds, this.totalSeconds, 100);
      return;
    }

    const multiplier = (settings && settings.timerMultiplier) ? settings.timerMultiplier : 1.0;
    this.totalSeconds = Math.max(10, Math.round(durationSeconds * multiplier));
    this.remainingSeconds = this.totalSeconds;
    this.onTickCb = onTick;
    this.onTimeoutCb = onTimeout;
    this.isRunning = true;
    this.startTime = Date.now();

    // Initial tick
    if (this.onTickCb) {
      this.onTickCb(this.remainingSeconds, this.totalSeconds, 100);
    }

    this.timerId = setInterval(() => {
      if (!this.isRunning) return;

      const elapsed = Math.floor((Date.now() - this.startTime) / 1000);
      this.remainingSeconds = Math.max(0, this.totalSeconds - elapsed);
      const percent = Math.max(0, (this.remainingSeconds / this.totalSeconds) * 100);

      // Warning sound for last 10 seconds
      if (this.remainingSeconds <= this.warningThreshold && this.remainingSeconds > 0) {
        if (window.soundCtrl) window.soundCtrl.playTick();
      }

      if (this.onTickCb) {
        this.onTickCb(this.remainingSeconds, this.totalSeconds, percent);
      }

      if (this.remainingSeconds <= 0) {
        this.stop();
        if (window.soundCtrl) window.soundCtrl.playTimeout();
        if (this.onTimeoutCb) {
          this.onTimeoutCb();
        }
      }
    }, 250); // High frequency check for smooth UI updates
  }

  stop() {
    if (this.timerId) {
      clearInterval(this.timerId);
      this.timerId = null;
    }
    this.isRunning = false;
  }

  pause() {
    this.stop();
  }

  getTimeSpent() {
    return Math.max(0, this.totalSeconds - this.remainingSeconds);
  }

  getColorForPercent(percent) {
    if (percent > 50) return "#10B981"; // أخضر هادئ
    if (percent > 20) return "#F59E0B"; // برتقالي تنبيهي
    return "#EF4444"; // أحمر حرج
  }
}

window.questionTimer = new QuestionTimer();
