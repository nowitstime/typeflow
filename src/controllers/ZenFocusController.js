/**
 * TypeFlow - ZenFocusController
 * Manages active-typing peripheral dimming ("Zen Focus") and wind-up mouse wake detection.
 */

class ZenFocusController {
  constructor(options = {}) {
    this.getDoc = options.getDoc || (() => (typeof document !== 'undefined' ? document : null));

    this.isZenActive = false;
    this.zenTimer = null;
    this._boundMouseMoveDoc = null;
    this._onMouseMove = null;
    this._zenMouseStartTime = null;
    this._zenMouseLastTime = null;
    this._zenMouseLastX = null;
    this._zenMouseLastY = null;
    this._zenMouseDistance = 0;
    this._zenMouseResetTimer = null;
  }

  attach(doc = null) {
    const targetDoc = doc || this.getDoc();
    if (!targetDoc || typeof targetDoc.addEventListener !== 'function') return;
    if (this._boundMouseMoveDoc === targetDoc && this._onMouseMove) return;

    this.detach();
    this._boundMouseMoveDoc = targetDoc;
    this._onMouseMove = (e) => {
      this.handleMouseMove(e);
    };
    targetDoc.addEventListener('mousemove', this._onMouseMove);
  }

  detach() {
    if (this._onMouseMove && this._boundMouseMoveDoc && typeof this._boundMouseMoveDoc.removeEventListener === 'function') {
      this._boundMouseMoveDoc.removeEventListener('mousemove', this._onMouseMove);
    }
    this._onMouseMove = null;
    this._boundMouseMoveDoc = null;
  }

  activate() {
    this._resetMouseTracker();
    if (this.isZenActive) return;
    this.isZenActive = true;
    const doc = this.getDoc();
    if (doc) {
      const appEl = (typeof doc.getElementById === 'function') ? (doc.getElementById('app') || doc.body) : doc.body;
      if (appEl && appEl.classList) appEl.classList.add('zen-active');
    }
  }

  deactivate() {
    this._resetMouseTracker();
    if (this.zenTimer) {
      clearTimeout(this.zenTimer);
      this.zenTimer = null;
    }
    if (!this.isZenActive) return;
    this.isZenActive = false;
    const doc = this.getDoc();
    if (doc) {
      const appEl = (typeof doc.getElementById === 'function') ? (doc.getElementById('app') || doc.body) : doc.body;
      if (appEl && appEl.classList) appEl.classList.remove('zen-active');
    }
  }

  onTypingActivity() {
    this._resetMouseTracker();
    this.activate();
    if (this.zenTimer) clearTimeout(this.zenTimer);
    this.zenTimer = setTimeout(() => {
      this.deactivate();
    }, 1000);
  }

  handleMouseMove(e) {
    if (!this.isZenActive) {
      this._resetMouseTracker();
      return;
    }

    const now = (e && typeof e.timeStamp === 'number' && e.timeStamp > 0) ? e.timeStamp : Date.now();
    const x = (e && typeof e.clientX === 'number') ? e.clientX : null;
    const y = (e && typeof e.clientY === 'number') ? e.clientY : null;

    // Reset tracker if previous movement stopped for more than 300ms
    if (this._zenMouseLastTime && (now - this._zenMouseLastTime > 300)) {
      this._resetMouseTracker();
    }

    if (!this._zenMouseStartTime) {
      this._zenMouseStartTime = now;
      this._zenMouseLastTime = now;
      this._zenMouseLastX = x;
      this._zenMouseLastY = y;
      this._zenMouseDistance = 0;
      this._scheduleMouseReset();
      return;
    }

    this._zenMouseLastTime = now;

    // Accumulate movement distance if coordinates are present
    if (x !== null && y !== null && this._zenMouseLastX !== null && this._zenMouseLastY !== null) {
      const dx = x - this._zenMouseLastX;
      const dy = y - this._zenMouseLastY;
      this._zenMouseDistance += Math.hypot(dx, dy);
      this._zenMouseLastX = x;
      this._zenMouseLastY = y;
    }

    this._scheduleMouseReset();

    const elapsed = now - this._zenMouseStartTime;
    const hasCoordinates = (x !== null && y !== null);
    const meetsDistance = !hasCoordinates || this._zenMouseDistance >= 30;

    // Wind-up threshold: requires sustained interaction (>= 250ms) AND minimum movement distance if coordinates present,
    // or fast intentional swipe (>= 120px) over at least 100ms
    if ((elapsed >= 250 && meetsDistance) || (elapsed >= 100 && this._zenMouseDistance >= 120)) {
      this._resetMouseTracker();
      this.deactivate();
    }
  }

  _scheduleMouseReset() {
    if (this._zenMouseResetTimer) {
      clearTimeout(this._zenMouseResetTimer);
    }
    this._zenMouseResetTimer = setTimeout(() => {
      this._resetMouseTracker();
    }, 300);
  }

  _resetMouseTracker() {
    if (this._zenMouseResetTimer) {
      clearTimeout(this._zenMouseResetTimer);
      this._zenMouseResetTimer = null;
    }
    this._zenMouseStartTime = null;
    this._zenMouseLastTime = null;
    this._zenMouseLastX = null;
    this._zenMouseLastY = null;
    this._zenMouseDistance = 0;
  }

  destroy() {
    this.detach();
    this.deactivate();
  }
}

if (typeof window !== 'undefined') {
  window.ZenFocusController = ZenFocusController;
}

if (typeof module !== 'undefined' && module.exports) {
  module.exports = { ZenFocusController };
}
