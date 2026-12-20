/**
 * TypeFlow - RecapController
 * Orchestrates Flow State and Classic Mode performance recaps, AFK auto-crossfade,
 * resize re-rendering, and fallback timeline synthesis.
 */

class RecapController {
  constructor(deps = {}) {
    this.getMode = deps.getMode || (() => 'flow');
    this.getSessionModel = deps.getSessionModel || (() => null);
    this.getFlowModel = deps.getFlowModel || (() => null);
    this.getStorageService = deps.getStorageService || (() => null);
    this.getModalView = deps.getModalView || (() => null);
    this.getChartView = deps.getChartView || (() => null);
    this.getStageView = deps.getStageView || (() => null);
    this.getNestView = deps.getNestView || (() => null);
    this.getActiveModsSnapshot = deps.getActiveModsSnapshot || (() => ({}));
    this.stopGhostPacer = deps.stopGhostPacer || (() => {});
    this.resetTest = deps.resetTest || (() => {});

    this.isFlowRecapVisible = false;
    this.isClassicRecapVisible = false;
    this.activeRecapRun = null;
    this.activeClassicRecapRun = null;
    this.lastFlowRunEndTime = 0;
    this.afkRecapTriggered = false;
  }

  resetSessionFlags() {
    this.isFlowRecapVisible = false;
    this.isClassicRecapVisible = false;
    this.activeClassicRecapRun = null;
    this.lastFlowRunEndTime = 0;
    this.afkRecapTriggered = false;
  }

  onFlowRunStarted() {
    this.lastFlowRunEndTime = 0;
    this.afkRecapTriggered = false;
  }

  resetRpgState() {
    this.activeRecapRun = null;
    this.lastFlowRunEndTime = 0;
    this.afkRecapTriggered = false;
    const nestView = this.getNestView();
    if (nestView && nestView.updateFlowRecapPill) {
      nestView.updateFlowRecapPill(null);
    }
  }

  finalizeActiveFlowRun() {
    const sessionModel = this.getSessionModel();
    const storageService = this.getStorageService();
    if (sessionModel && sessionModel.flowRun && sessionModel.endFlowRun) {
      const gameSave = (storageService && storageService.getGameSave) ? storageService.getGameSave() : {};
      const unlockedCount = (gameSave.unlockedRanks || [1]).length;
      const completedRun = sessionModel.endFlowRun(unlockedCount);
      if (completedRun) {
        this.handleFlowRunCompleted(completedRun);
      }
    }
  }

  handleFlowRunCompleted(completedRun) {
    if (!completedRun) return;
    if (!completedRun.mods) {
      completedRun.mods = this.getActiveModsSnapshot('flow');
    }
    const storageService = this.getStorageService();
    const saved = (storageService && storageService.recordFlowRun)
      ? storageService.recordFlowRun(completedRun)
      : completedRun;
    this.activeRecapRun = saved;
    this.lastFlowRunEndTime = Date.now();
    this.afkRecapTriggered = false;
    const nestView = this.getNestView();
    if (nestView && nestView.updateFlowRecapPill && this.getMode() === 'flow') {
      nestView.updateFlowRecapPill(saved);
    }
  }

  openFlowRecap(isAfk = false, customRun = null) {
    const mode = this.getMode();
    if (mode !== 'flow' && !customRun) return false;

    const sessionModel = this.getSessionModel();
    if (!isAfk && !customRun && sessionModel && sessionModel.flowRun) {
      this.finalizeActiveFlowRun();
    }

    const storageService = this.getStorageService();
    const runToDisplay = customRun
      || this.activeRecapRun
      || (sessionModel && sessionModel.lastCompletedFlowRun)
      || (storageService && storageService.getLastFlowRun ? storageService.getLastFlowRun() : null);
    if (!runToDisplay) return false;

    this.activeRecapRun = runToDisplay;
    this.isClassicRecapVisible = false;
    this.isFlowRecapVisible = true;
    this.stopGhostPacer(false);

    const stageView = this.getStageView();
    if (stageView && stageView.setGhostVisible) {
      stageView.setGhostVisible(false);
    }
    const modalView = this.getModalView();
    if (modalView && modalView.showFlowRecap) {
      modalView.showFlowRecap(runToDisplay, isAfk);
    }
    const chartView = this.getChartView();
    if (chartView && Array.isArray(runToDisplay.wpmHistory)) {
      chartView.render(runToDisplay.wpmHistory);
    }
    return true;
  }

  dismissFlowRecap(isTypingWake = false) {
    if (!this.isFlowRecapVisible) return false;
    this.isFlowRecapVisible = false;
    const modalView = this.getModalView();
    if (modalView && modalView.hideClassicResults) {
      modalView.hideClassicResults();
    }
    const stageView = this.getStageView();
    const sessionModel = this.getSessionModel();
    if (stageView) {
      stageView.focusInput();
      if (sessionModel) {
        stageView.updateCaret(sessionModel.currentWordIdx, sessionModel.currentCharIdx);
      }
    }
    return true;
  }

  toggleFlowRecap() {
    if (this.isFlowRecapVisible) {
      return this.dismissFlowRecap(false);
    }
    return this.openFlowRecap(false);
  }

  openClassicRecap(customRun = null) {
    if (this.getMode() !== 'classic' && !customRun) return false;
    const storageService = this.getStorageService();
    const runToDisplay = customRun
      || this.activeClassicRecapRun
      || (storageService && storageService.getLastClassicTest ? storageService.getLastClassicTest() : null);
    if (!runToDisplay) return false;

    this.activeClassicRecapRun = runToDisplay;
    this.isFlowRecapVisible = false;
    this.isClassicRecapVisible = true;
    this.stopGhostPacer(false);

    const stageView = this.getStageView();
    if (stageView && stageView.setGhostVisible) {
      stageView.setGhostVisible(false);
    }
    const modalView = this.getModalView();
    if (modalView && modalView.showClassicResults) {
      modalView.showClassicResults(runToDisplay);
    }
    const history = (Array.isArray(runToDisplay.wpmHistory) && runToDisplay.wpmHistory.length > 0)
      ? runToDisplay.wpmHistory
      : this.generateFallbackWpmHistory(runToDisplay);
    const chartView = this.getChartView();
    if (chartView && history.length > 0) {
      chartView.render(history);
    }
    return true;
  }

  dismissClassicRecap() {
    if (!this.isClassicRecapVisible) return false;
    this.isClassicRecapVisible = false;
    this.activeClassicRecapRun = null;
    const modalView = this.getModalView();
    if (modalView && modalView.hideClassicResults) {
      modalView.hideClassicResults();
    }
    this.resetTest();
    return true;
  }

  checkAfkAutoRecap(now = Date.now()) {
    const sessionModel = this.getSessionModel();
    const flowModel = this.getFlowModel();
    if (
      (!sessionModel || !sessionModel.flowRun) &&
      !this.isFlowRecapVisible &&
      !this.afkRecapTriggered &&
      this.lastFlowRunEndTime > 0
    ) {
      const lastActivity = Math.max(this.lastFlowRunEndTime, (flowModel && flowModel.lastKeystrokeTime) || 0);
      if (now - lastActivity >= 7000) {
        this.afkRecapTriggered = true;
        return this.openFlowRecap(true);
      }
    }
    return false;
  }

  renderActiveRecapOnResize() {
    const chartView = this.getChartView();
    const storageService = this.getStorageService();
    if (this.isClassicRecapVisible) {
      const run = this.activeClassicRecapRun || (storageService && storageService.getLastClassicTest ? storageService.getLastClassicTest() : null);
      const history = run
        ? ((Array.isArray(run.wpmHistory) && run.wpmHistory.length > 0) ? run.wpmHistory : this.generateFallbackWpmHistory(run))
        : [];
      if (chartView && history.length > 0) {
        chartView.render(history, chartView.hoveredPointIndex);
      }
      return true;
    }
    if (this.isFlowRecapVisible) {
      const run = this.activeRecapRun || (storageService && storageService.getLastFlowRun ? storageService.getLastFlowRun() : null);
      if (chartView && run && Array.isArray(run.wpmHistory)) {
        chartView.render(run.wpmHistory, chartView.hoveredPointIndex);
      }
      return true;
    }
    return false;
  }

  generateFallbackWpmHistory(item) {
    if (!item) return [];
    const dur = Math.max(1, item.duration || 30);
    const w = item.wpm || 0;
    const raw = item.rawWpm ?? w;
    const fallback = [];
    for (let s = 1; s <= dur; s++) {
      fallback.push({
        second: s,
        time: s,
        wpm: w,
        rawWpm: raw,
        raw: raw,
        burstWpm: w,
        errors: 0,
        fixed: 0
      });
    }
    return fallback;
  }
}

if (typeof window !== 'undefined') {
  window.RecapController = RecapController;
}

if (typeof module !== 'undefined' && module.exports) {
  module.exports = { RecapController };
}
