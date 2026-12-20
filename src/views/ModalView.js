/**
 * TypeFlow - ModalView
 * Passive View for Result Summaries, Lifetime Stats Dialog,
 * Keybr Neuromuscular Motor Pattern cards, Trophies, Armory, and Lexicon delegation.
 * Zero business logic.
 */

var _LexiconView = (typeof LexiconView !== 'undefined') ? LexiconView : null;
if (!_LexiconView && typeof require !== 'undefined') {
  try {
    _LexiconView = require('./LexiconView.js').LexiconView;
  } catch (e) {}
}

class ModalView {
  constructor(elements = {}) {
    // Classic Results Screen
    this.resultsSection = elements.resultsSection || (typeof document !== 'undefined' ? document.getElementById('results-section') : null);
    this.nextTestBtn = elements.nextTestBtn || (typeof document !== 'undefined' ? document.getElementById('next-test-btn') : null);
    this.testSection = elements.testSection || (typeof document !== 'undefined' ? document.getElementById('test-section') : null);
    this.resWpmEl = elements.resWpmEl || elements.resWpm || (typeof document !== 'undefined' ? document.getElementById('res-wpm') : null);
    this.resWpm = this.resWpmEl;
    this.resAccEl = elements.resAccEl || elements.resAcc || (typeof document !== 'undefined' ? document.getElementById('res-acc') : null);
    this.resAcc = this.resAccEl;
    this.resRawEl = elements.resRawEl || elements.resRaw || (typeof document !== 'undefined' ? document.getElementById('res-raw') : null);
    this.resRaw = this.resRawEl;
    this.resCharsEl = elements.resCharsEl || elements.resChars || (typeof document !== 'undefined' ? document.getElementById('res-chars') : null);
    this.resChars = this.resCharsEl;
    this.resFixedEl = elements.resFixedEl || elements.resFixed || (typeof document !== 'undefined' ? document.getElementById('res-fixed') : null);
    this.resFixed = this.resFixedEl;
    this.resFixedDetailEl = elements.resFixedDetailEl || elements.resFixedDetail || (typeof document !== 'undefined' ? document.getElementById('res-fixed-detail') : null);
    this.resFixedDetail = this.resFixedDetailEl;
    this.resConsistencyEl = elements.resConsistencyEl || elements.resConsistency || (typeof document !== 'undefined' ? document.getElementById('res-consistency') : null);
    this.resConsistency = this.resConsistencyEl;
    this.resTimeEl = elements.resTimeEl || elements.resTime || (typeof document !== 'undefined' ? document.getElementById('res-time') : null);
    this.resTime = this.resTimeEl;
    this.resTimeDetailEl = elements.resTimeDetailEl || elements.resTimeDetail || (typeof document !== 'undefined' ? document.getElementById('res-time-detail') : null);
    this.resTimeDetail = this.resTimeDetailEl;
    this.resModsBadgesEl = elements.resModsBadgesEl || elements.resModsBadges || (typeof document !== 'undefined' ? document.getElementById('res-mods-badges') : null);
    this.resModsBadges = this.resModsBadgesEl;

    // Lifetime Stats Modal
    this.statsModal = elements.statsModal || (typeof document !== 'undefined' ? document.getElementById('stats-modal') : null);
    this.tabStatsFlow = elements.tabStatsFlow || (typeof document !== 'undefined' ? document.getElementById('tab-stats-flow') : null);
    this.tabStatsClassic = elements.tabStatsClassic || (typeof document !== 'undefined' ? document.getElementById('tab-stats-classic') : null);
    this.tabStatsTrophies = elements.tabStatsTrophies || (typeof document !== 'undefined' ? document.getElementById('tab-stats-trophies') : null);
    this.tabStatsArmory = elements.tabStatsArmory || (typeof document !== 'undefined' ? document.getElementById('tab-stats-armory') : null);
    this.tabStatsLexicon = elements.tabStatsLexicon || (typeof document !== 'undefined' ? document.getElementById('tab-stats-lexicon') : null);
    this.tabStatsMotor = elements.tabStatsMotor || (typeof document !== 'undefined' ? document.getElementById('tab-stats-motor') : null);
    this.tabStatsConfig = elements.tabStatsConfig || (typeof document !== 'undefined' ? document.getElementById('tab-stats-config') : null);
    this.paneStatsFlow = elements.paneStatsFlow || (typeof document !== 'undefined' ? document.getElementById('pane-stats-flow') : null);
    this.paneStatsClassic = elements.paneStatsClassic || (typeof document !== 'undefined' ? document.getElementById('pane-stats-classic') : null);
    this.paneStatsTrophies = elements.paneStatsTrophies || (typeof document !== 'undefined' ? document.getElementById('pane-stats-trophies') : null);
    this.paneStatsArmory = elements.paneStatsArmory || (typeof document !== 'undefined' ? document.getElementById('pane-stats-armory') : null);
    this.paneStatsLexicon = elements.paneStatsLexicon || (typeof document !== 'undefined' ? document.getElementById('pane-stats-lexicon') : null);
    this.paneStatsMotor = elements.paneStatsMotor || (typeof document !== 'undefined' ? document.getElementById('pane-stats-motor') : null);
    this.paneStatsConfig = elements.paneStatsConfig || (typeof document !== 'undefined' ? document.getElementById('pane-stats-config') : null);
    this.drawerActiveTitle = elements.drawerActiveTitle || (typeof document !== 'undefined' ? document.getElementById('drawer-active-title') : null);

    // Trophies Elements
    this.trophiesCountEl = elements.trophiesCountEl || (typeof document !== 'undefined' ? document.getElementById('trophies-count') : null);
    this.trophiesProgressBar = elements.trophiesProgressBar || (typeof document !== 'undefined' ? document.getElementById('trophies-progress-bar') : null);
    this.trophiesGrid = elements.trophiesGrid || (typeof document !== 'undefined' ? document.getElementById('trophies-grid') : null);
    this.trophyFilterBtns = elements.trophyFilterBtns || (typeof document !== 'undefined'
      ? document.querySelectorAll('#trophy-filters .trophy-filter-btn, .trophy-filter-btn:not(.armory-filter-btn):not(.lexicon-rarity-btn):not(.lexicon-mastery-btn)')
      : []);
    this.currentTrophyFilter = 'all';
    this.currentAchievementsModel = null;
    this.currentStorageService = null;

    // Armory Elements
    this.armoryCountEl = elements.armoryCountEl || (typeof document !== 'undefined' ? document.getElementById('armory-count') : null);
    this.armoryProgressBar = elements.armoryProgressBar || (typeof document !== 'undefined' ? document.getElementById('armory-progress-bar') : null);
    this.armoryLoadoutBar = elements.armoryLoadoutBar || (typeof document !== 'undefined' ? document.getElementById('armory-loadout-bar') : null);
    this.armoryThemesGrid = elements.armoryThemesGrid || (typeof document !== 'undefined' ? document.getElementById('armory-themes-grid') : null);
    this.armoryFlowFxGrid = elements.armoryFlowFxGrid || (typeof document !== 'undefined' ? document.getElementById('armory-flowfx-grid') : null);
    this.armoryCaretsGrid = elements.armoryCaretsGrid || (typeof document !== 'undefined' ? document.getElementById('armory-carets-grid') : null);
    this.armoryCaretFxGrid = elements.armoryCaretFxGrid || (typeof document !== 'undefined' ? document.getElementById('armory-caretfx-grid') : null);
    this.armoryGhostGrid = elements.armoryGhostGrid || (typeof document !== 'undefined' ? document.getElementById('armory-ghost-grid') : null);
    this.armorySoundsGrid = elements.armorySoundsGrid || (typeof document !== 'undefined' ? document.getElementById('armory-sounds-grid') : null);
    this.armoryFilterBtns = elements.armoryFilterBtns || (typeof document !== 'undefined' ? document.querySelectorAll('.armory-filter-btn') : []);
    this.currentArmoryFilter = 'all';

    // RPG Stats & Motor Elements
    this.statsRpgLevel = elements.statsRpgLevel || (typeof document !== 'undefined' ? document.getElementById('stats-rpg-level') : null);
    this.statsRpgTitle = elements.statsRpgTitle || (typeof document !== 'undefined' ? document.getElementById('stats-rpg-title') : null);
    this.statsRpgXp = elements.statsRpgXp || (typeof document !== 'undefined' ? document.getElementById('stats-rpg-xp') : null);
    this.statsRpgXpBar = elements.statsRpgXpBar || (typeof document !== 'undefined' ? document.getElementById('stats-rpg-xp-bar') : null);
    this.statsRpgWordsCount = elements.statsRpgWordsCount || (typeof document !== 'undefined' ? document.getElementById('stats-rpg-words-count') : null);
    this.statsRpgEggsCount = elements.statsRpgEggsCount || (typeof document !== 'undefined' ? document.getElementById('stats-rpg-eggs-count') : null);
    this.statsRpgHighStreak = elements.statsRpgHighStreak || (typeof document !== 'undefined' ? document.getElementById('stats-rpg-high-streak') : null);
    this.statsRpgFlowTime = elements.statsRpgFlowTime || (typeof document !== 'undefined' ? document.getElementById('stats-rpg-flow-time') : null);
    this.motorGrid = elements.motorGrid || (typeof document !== 'undefined' ? document.getElementById('motor-grid') : null);

    // Extracted Lexicon Compendium sub-view
    const LVClass = elements.lexiconViewClass || _LexiconView || (typeof LexiconView !== 'undefined' ? LexiconView : null);
    this.lexiconView = elements.lexiconView || (LVClass
      ? new LVClass(elements, {
          getDoc: () => this._getDoc(),
          escapeHtml: (v) => this._escapeHtml(v)
        })
      : null);

    // Classic Stats Pane Elements
    this.pb15s = elements.pb15s || (typeof document !== 'undefined' ? document.getElementById('pb-15s') : null);
    this.pb15sDate = elements.pb15sDate || (typeof document !== 'undefined' ? document.getElementById('pb-15s-date') : null);
    this.pb30s = elements.pb30s || (typeof document !== 'undefined' ? document.getElementById('pb-30s') : null);
    this.pb30sDate = elements.pb30sDate || (typeof document !== 'undefined' ? document.getElementById('pb-30s-date') : null);
    this.pb60s = elements.pb60s || (typeof document !== 'undefined' ? document.getElementById('pb-60s') : null);
    this.pb60sDate = elements.pb60sDate || (typeof document !== 'undefined' ? document.getElementById('pb-60s-date') : null);
    this.classicTotalTests = elements.classicTotalTests || (typeof document !== 'undefined' ? (document.getElementById('stats-total-tests') || document.getElementById('classic-total-tests')) : null);
    this.classicTotalTime = elements.classicTotalTime || (typeof document !== 'undefined' ? (document.getElementById('stats-total-time') || document.getElementById('classic-total-time')) : null);
    this.classicTotalWords = elements.classicTotalWords || (typeof document !== 'undefined' ? (document.getElementById('stats-total-words') || document.getElementById('classic-total-words')) : null);
    this.classicTotalKeys = elements.classicTotalKeys || (typeof document !== 'undefined' ? (document.getElementById('stats-total-keys') || document.getElementById('classic-total-keys')) : null);
    this.classicHistoryTable = elements.classicHistoryTable || (typeof document !== 'undefined' ? document.getElementById('classic-history-table') : null);
    this.classicHistoryTbody = elements.classicHistoryTbody || (typeof document !== 'undefined' ? (document.getElementById('stats-history-tbody') || (this.classicHistoryTable ? this.classicHistoryTable.querySelector('tbody') : null)) : null);
    this.flowHistoryTbody = elements.flowHistoryTbody || (typeof document !== 'undefined' ? document.getElementById('flow-history-tbody') : null);
    this.onSelectClassicTest = null;
    this.nextTestBtnLabel = elements.nextTestBtnLabel || (typeof document !== 'undefined' ? document.getElementById('next-test-btn-label') : null);
    this.nextTestBtnHint = elements.nextTestBtnHint || (typeof document !== 'undefined' ? document.getElementById('next-test-btn-hint') : null);
  }

  // --- LexiconView delegating accessors (backward compatibility) ---
  get deckUnlockedCount() { return this.lexiconView ? this.lexiconView.deckUnlockedCount : null; }
  set deckUnlockedCount(v) { if (this.lexiconView) this.lexiconView.deckUnlockedCount = v; }
  get lexiconDiscoveredPct() { return this.lexiconView ? this.lexiconView.lexiconDiscoveredPct : null; }
  set lexiconDiscoveredPct(v) { if (this.lexiconView) this.lexiconView.lexiconDiscoveredPct = v; }
  get lexiconProgressBar() { return this.lexiconView ? this.lexiconView.lexiconProgressBar : null; }
  set lexiconProgressBar(v) { if (this.lexiconView) this.lexiconView.lexiconProgressBar = v; }
  get deckWordsScroll() { return this.lexiconView ? this.lexiconView.deckWordsScroll : null; }
  set deckWordsScroll(v) { if (this.lexiconView) this.lexiconView.deckWordsScroll = v; }
  get lexiconWordModal() { return this.lexiconView ? this.lexiconView.lexiconWordModal : null; }
  set lexiconWordModal(v) { if (this.lexiconView) this.lexiconView.lexiconWordModal = v; }
  get lexiconModalWord() { return this.lexiconView ? this.lexiconView.lexiconModalWord : null; }
  set lexiconModalWord(v) { if (this.lexiconView) this.lexiconView.lexiconModalWord = v; }
  get lexiconModalRank() { return this.lexiconView ? this.lexiconView.lexiconModalRank : null; }
  set lexiconModalRank(v) { if (this.lexiconView) this.lexiconView.lexiconModalRank = v; }
  get lexiconModalTier() { return this.lexiconView ? this.lexiconView.lexiconModalTier : null; }
  set lexiconModalTier(v) { if (this.lexiconView) this.lexiconView.lexiconModalTier = v; }
  get lexiconModalSrs() { return this.lexiconView ? this.lexiconView.lexiconModalSrs : null; }
  set lexiconModalSrs(v) { if (this.lexiconView) this.lexiconView.lexiconModalSrs = v; }
  get lexiconModalBody() { return this.lexiconView ? this.lexiconView.lexiconModalBody : null; }
  set lexiconModalBody(v) { if (this.lexiconView) this.lexiconView.lexiconModalBody = v; }
  get currentDeckFilter() { return this.lexiconView ? this.lexiconView.currentDeckFilter : 'all'; }
  set currentDeckFilter(v) { if (this.lexiconView) this.lexiconView.currentDeckFilter = v; }
  get lexiconViewMode() { return this.lexiconView ? this.lexiconView.lexiconViewMode : 'discovered'; }
  set lexiconViewMode(v) { if (this.lexiconView) this.lexiconView.lexiconViewMode = v; }
  get lexiconSearchQuery() { return this.lexiconView ? this.lexiconView.lexiconSearchQuery : ''; }
  set lexiconSearchQuery(v) { if (this.lexiconView) this.lexiconView.lexiconSearchQuery = v; }
  get lexiconSortBy() { return this.lexiconView ? this.lexiconView.lexiconSortBy : 'rank'; }
  set lexiconSortBy(v) { if (this.lexiconView) this.lexiconView.lexiconSortBy = v; }
  get lexiconRarityFilter() { return this.lexiconView ? this.lexiconView.lexiconRarityFilter : 'all'; }
  set lexiconRarityFilter(v) { if (this.lexiconView) this.lexiconView.lexiconRarityFilter = v; }
  get lexiconMasteryFilter() { return this.lexiconView ? this.lexiconView.lexiconMasteryFilter : 'all'; }
  set lexiconMasteryFilter(v) { if (this.lexiconView) this.lexiconView.lexiconMasteryFilter = v; }
  get currentGameState() { return this.lexiconView ? this.lexiconView.currentGameState : this._currentGameState; }
  set currentGameState(v) { this._currentGameState = v; if (this.lexiconView) this.lexiconView.currentGameState = v; }
  get getWordMetaFn() { return this.lexiconView ? this.lexiconView.getWordMetaFn : this._getWordMetaFn; }
  set getWordMetaFn(v) { this._getWordMetaFn = v; if (this.lexiconView) this.lexiconView.getWordMetaFn = v; }

  _getDoc() {
    if (this.statsModal && this.statsModal.ownerDocument) return this.statsModal.ownerDocument;
    if (this.resultsSection && this.resultsSection.ownerDocument) return this.resultsSection.ownerDocument;
    if (this.armoryLoadoutBar && this.armoryLoadoutBar.ownerDocument) return this.armoryLoadoutBar.ownerDocument;
    if (this.armoryThemesGrid && this.armoryThemesGrid.ownerDocument) return this.armoryThemesGrid.ownerDocument;
    return (typeof document !== 'undefined') ? document : null;
  }

  _escapeHtml(value) {
    return String(value ?? '')
      .replace(/&/g, '&amp;')
      .replace(/</g, '&lt;')
      .replace(/>/g, '&gt;')
      .replace(/"/g, '&quot;')
      .replace(/'/g, '&#39;');
  }

  getModBadgesList(item) {
    if (!item || typeof item !== 'object') return [];
    const mods = (item.mods && typeof item.mods === 'object') ? item.mods : item;
    const badges = [];

    const difficulty = mods.difficulty || item.wordDifficulty || item.difficulty || 'normal';
    if (difficulty === 'easy') {
      badges.push({
        key: 'easy',
        label: 'EASY',
        cls: 'mod-badge-easy',
        title: 'Word Difficulty: Easy (Top 200 short & common words)'
      });
    } else if (difficulty === 'hard') {
      badges.push({
        key: 'hard',
        label: 'HARD',
        cls: 'mod-badge-hard',
        title: 'Word Difficulty: Hard (Longer & complex words)'
      });
    }

    const punctuation = Boolean(mods.punctuation ?? item.punctuationMode ?? item.punctuation);
    if (punctuation) {
      badges.push({
        key: 'punct',
        label: '@! PUNCT',
        cls: 'mod-badge-punct',
        title: 'Punctuation Enabled'
      });
    }

    const capitals = Boolean(mods.capitals ?? item.capitalsMode ?? item.capitals);
    if (capitals) {
      badges.push({
        key: 'caps',
        label: 'Aa CAPS',
        cls: 'mod-badge-caps',
        title: 'Capital Letters Enabled'
      });
    }

    const hidden = Boolean(mods.hidden ?? item.hiddenMode ?? item.hidden);
    if (hidden) {
      const method = mods.hiddenMethod || item.hiddenMethod || 'word';
      const dist = mods.hiddenWordDistance || item.hiddenWordDistance || 1;
      const detail = method === 'char' ? 'Char Fade' : `Word Vanish (${dist}w)`;
      badges.push({
        key: 'hd',
        label: 'HD',
        cls: 'mod-badge-hd',
        title: `Hidden Horizon (${detail})`
      });
    }

    const ghost = Boolean(mods.ghost ?? item.ghostCursor ?? item.ghost);
    if (ghost) {
      const speed = mods.ghostSpeed || item.ghostSpeed || 50;
      badges.push({
        key: 'ghost',
        label: `👻 ${speed}`,
        cls: 'mod-badge-ghost',
        title: `Ghost Pacer (${speed} WPM)`
      });
    }

    return badges;
  }

  renderModBadgesHtml(item) {
    const badges = this.getModBadgesList(item);
    if (badges.length === 0) return '';
    return badges
      .map(b => `<span class="mod-badge ${this._escapeHtml(b.cls)}" title="${this._escapeHtml(b.title)}">${this._escapeHtml(b.label)}</span>`)
      .join('');
  }

  showClassicResults(stats) {
    if (this.testSection) this.testSection.style.display = 'none';
    if (this.resultsSection) {
      this.resultsSection.classList.remove('flow-recap-mode', 'afk-crossfade');
      this.resultsSection.classList.add('visible');
    }

    if (this.resWpmEl) this.resWpmEl.textContent = stats.wpm;
    if (this.resAccEl) this.resAccEl.textContent = `${stats.accuracy ?? stats.acc ?? 100}%`;
    if (this.resRawEl) this.resRawEl.textContent = stats.rawWpm ?? stats.wpm;
    if (this.resCharsEl) {
      let correct = stats.correctChars;
      let incorrect = stats.incorrectChars;
      let extra = stats.extraChars || 0;
      let missed = stats.missedChars || 0;
      if (correct === undefined && (stats.keystrokes || stats.wpm)) {
        const total = stats.keystrokes || Math.round((stats.rawWpm || stats.wpm || 0) * 5 * ((stats.duration || 30) / 60));
        const acc = (stats.accuracy ?? stats.acc ?? 100) / 100;
        correct = Math.round(total * acc);
        incorrect = Math.max(0, total - correct);
      }
      this.resCharsEl.textContent = `${correct || 0}/${incorrect || 0}/${extra}/${missed}`;
    }
    if (this.resFixedEl) this.resFixedEl.textContent = stats.fixedErrors || 0;
    if (this.resFixedDetailEl) {
      const fixed = stats.fixedErrors || 0;
      this.resFixedDetailEl.textContent = fixed === 1 ? '1 error fixed' : `${fixed} errors fixed`;
    }
    if (this.resConsistencyEl) this.resConsistencyEl.textContent = `${stats.consistency ?? 100}%`;
    if (this.resTimeEl) this.resTimeEl.textContent = `${stats.duration}s`;
    if (this.resTimeDetailEl) {
      this.resTimeDetailEl.textContent = stats.date ? `classic test • ${stats.date}` : 'standard mode';
    }
    if (this.resModsBadgesEl) {
      this.resModsBadgesEl.innerHTML = this.renderModBadgesHtml(stats);
    }
    if (this.nextTestBtnLabel) this.nextTestBtnLabel.textContent = 'Next Test';
    if (this.nextTestBtnHint) this.nextTestBtnHint.textContent = 'tab';
  }

  showFlowRecap(stats, isAfk = false) {
    if (!stats) return;
    this.showClassicResults(stats);
    if (this.resultsSection) {
      this.resultsSection.classList.add('flow-recap-mode');
      this.resultsSection.classList.toggle('afk-crossfade', Boolean(isAfk));
    }
    if (this.resTimeDetailEl) {
      const unlocked = stats.unlockedWords || 1;
      this.resTimeDetailEl.textContent = `flow run • ${unlocked} ${unlocked === 1 ? 'word' : 'words'} unlocked`;
    }
    if (this.nextTestBtnLabel) this.nextTestBtnLabel.textContent = 'Resume Flow';
    if (this.nextTestBtnHint) this.nextTestBtnHint.textContent = ';; / Esc';
  }

  hideClassicResults() {
    if (this.resultsSection) {
      this.resultsSection.classList.remove('visible', 'flow-recap-mode', 'afk-crossfade');
    }
    if (this.testSection) this.testSection.style.display = 'flex';
  }

  openStatsModal(defaultTab = 'flow') {
    if (this.statsModal) {
      this.statsModal.style.display = 'flex';
      this.statsModal.classList.add('open');
    }
    this.switchStatsTab(defaultTab);
  }

  closeStatsModal() {
    if (this.lexiconView) {
      this.lexiconView.cancelPendingSearch();
    }
    this.closeLexiconWordModal();
    if (this.statsModal) {
      this.statsModal.classList.remove('open');
      this.statsModal.style.display = 'none';
    }
  }

  switchStatsTab(tabName) {
    this.closeLexiconWordModal();
    const isFlow = tabName === 'flow';
    const isClassic = tabName === 'classic';
    const isTrophies = tabName === 'trophies';
    const isArmory = tabName === 'armory';
    const isLexicon = tabName === 'lexicon';
    const isMotor = tabName === 'motor';
    const isConfig = tabName === 'config';

    if (this.tabStatsFlow) this.tabStatsFlow.classList.toggle('active', isFlow);
    if (this.tabStatsClassic) this.tabStatsClassic.classList.toggle('active', isClassic);
    if (this.tabStatsTrophies) this.tabStatsTrophies.classList.toggle('active', isTrophies);
    if (this.tabStatsArmory) this.tabStatsArmory.classList.toggle('active', isArmory);
    if (this.tabStatsLexicon) this.tabStatsLexicon.classList.toggle('active', isLexicon);
    if (this.tabStatsMotor) this.tabStatsMotor.classList.toggle('active', isMotor);
    if (this.tabStatsConfig) this.tabStatsConfig.classList.toggle('active', isConfig);

    if (this.paneStatsFlow) this.paneStatsFlow.style.display = isFlow ? 'flex' : 'none';
    if (this.paneStatsClassic) this.paneStatsClassic.style.display = isClassic ? 'flex' : 'none';
    if (this.paneStatsTrophies) this.paneStatsTrophies.style.display = isTrophies ? 'flex' : 'none';
    if (this.paneStatsArmory) this.paneStatsArmory.style.display = isArmory ? 'flex' : 'none';
    if (this.paneStatsLexicon) this.paneStatsLexicon.style.display = isLexicon ? 'flex' : 'none';
    if (this.paneStatsMotor) this.paneStatsMotor.style.display = isMotor ? 'flex' : 'none';
    if (this.paneStatsConfig) this.paneStatsConfig.style.display = isConfig ? 'flex' : 'none';

    if (this.drawerActiveTitle) {
      const titles = {
        flow: 'PROFILE // RPG OVERVIEW',
        armory: 'ARMORY // COSMETIC REPOSITORY',
        trophies: 'TROPHIES // ACHIEVEMENTS CASE',
        classic: 'RECORDS // BENCHMARK ARCHIVE',
        lexicon: 'LEXICON // WORD COMPENDIUM',
        motor: 'MOTOR // NEUROMUSCULAR PATTERNS',
        config: 'CONFIG // SYSTEM PARAMETERS'
      };
      this.drawerActiveTitle.textContent = titles[tabName] || 'PROFILE // OVERVIEW';
    }
  }

  bindEvents(handlers = {}) {
    if (this.tabStatsFlow) {
      this.tabStatsFlow.addEventListener('click', () => this.switchStatsTab('flow'));
    }
    if (this.tabStatsClassic) {
      this.tabStatsClassic.addEventListener('click', () => this.switchStatsTab('classic'));
    }
    if (this.tabStatsTrophies) {
      this.tabStatsTrophies.addEventListener('click', () => {
        this.switchStatsTab('trophies');
        if (handlers.onSelectTrophiesTab) handlers.onSelectTrophiesTab();
      });
    }
    if (this.tabStatsArmory) {
      this.tabStatsArmory.addEventListener('click', () => {
        this.switchStatsTab('armory');
        if (handlers.onSelectArmoryTab) handlers.onSelectArmoryTab();
      });
    }
    if (this.tabStatsLexicon) {
      this.tabStatsLexicon.addEventListener('click', () => {
        this.switchStatsTab('lexicon');
        if (handlers.onSelectLexiconTab) handlers.onSelectLexiconTab();
      });
    }
    if (this.tabStatsMotor) {
      this.tabStatsMotor.addEventListener('click', () => {
        this.switchStatsTab('motor');
        if (handlers.onSelectMotorTab) handlers.onSelectMotorTab();
      });
    }
    if (this.tabStatsConfig) {
      this.tabStatsConfig.addEventListener('click', () => {
        this.switchStatsTab('config');
        if (handlers.onSelectConfigTab) handlers.onSelectConfigTab();
      });
    }

    if (this.nextTestBtn) {
      this.nextTestBtn.addEventListener('click', () => {
        if (handlers.onNextTest) handlers.onNextTest();
      });
    }

    const doc = this._getDoc();
    const closeStatsBtn = doc && typeof doc.getElementById === 'function' ? doc.getElementById('close-stats-btn') : null;
    const closeStatsFooterBtn = doc && typeof doc.getElementById === 'function' ? doc.getElementById('close-stats-footer-btn') : null;
    const closeStatsTopBtn = doc && typeof doc.getElementById === 'function' ? doc.getElementById('close-stats-top-btn') : null;

    if (closeStatsBtn) {
      closeStatsBtn.addEventListener('click', () => {
        if (handlers.onCloseStats) handlers.onCloseStats();
      });
    }
    if (closeStatsFooterBtn) {
      closeStatsFooterBtn.addEventListener('click', () => {
        if (handlers.onCloseStats) handlers.onCloseStats();
      });
    }
    if (closeStatsTopBtn) {
      closeStatsTopBtn.addEventListener('click', () => {
        if (handlers.onCloseStats) handlers.onCloseStats();
      });
    }

    if (this.statsModal) {
      this.statsModal.addEventListener('click', (e) => {
        if (e.target === this.statsModal) {
          if (handlers.onCloseStats) handlers.onCloseStats();
        }
      });
    }

    const statsBtn = doc && typeof doc.getElementById === 'function' ? doc.getElementById('stats-btn') : null;
    if (statsBtn) {
      statsBtn.addEventListener('click', () => {
        if (handlers.onOpenStats) handlers.onOpenStats('flow');
      });
    }

    const resetRpgStatsBtn = doc && typeof doc.getElementById === 'function' ? doc.getElementById('reset-rpg-stats-btn') : null;
    const resetClassicStatsBtn = doc && typeof doc.getElementById === 'function' ? doc.getElementById('reset-classic-stats-btn') : null;
    const resetAllStatsBtn = doc && typeof doc.getElementById === 'function' ? doc.getElementById('reset-all-stats-btn') : null;
    if (resetRpgStatsBtn) {
      resetRpgStatsBtn.addEventListener('click', () => {
        if (handlers.onResetRpg) handlers.onResetRpg();
      });
    }
    if (resetClassicStatsBtn) {
      resetClassicStatsBtn.addEventListener('click', () => {
        if (handlers.onResetClassic) handlers.onResetClassic();
      });
    }
    if (resetAllStatsBtn) {
      resetAllStatsBtn.addEventListener('click', () => {
        if (handlers.onResetAll) handlers.onResetAll();
      });
    }

    this.setupDeckFilters();
    this.setupTrophyFilters();
    this.setupArmoryFilters();
  }

  setupArmoryFilters() {
    const doc = this._getDoc();
    const btns = (this.armoryFilterBtns && this.armoryFilterBtns.length > 0)
      ? this.armoryFilterBtns
      : (doc && typeof doc.querySelectorAll === 'function' ? doc.querySelectorAll('.armory-filter-btn') : []);
    if (btns && btns.length > 0) {
      btns.forEach(btn => {
        btn.addEventListener('click', () => {
          this.currentArmoryFilter = btn.dataset.filter || 'all';
          this.filterArmorySections(this.currentArmoryFilter);
        });
      });
    }
  }

  filterArmorySections(filter = 'all') {
    this.currentArmoryFilter = filter || 'all';
    const doc = this._getDoc();
    const btns = (this.armoryFilterBtns && this.armoryFilterBtns.length > 0)
      ? this.armoryFilterBtns
      : (doc && typeof doc.querySelectorAll === 'function' ? doc.querySelectorAll('.armory-filter-btn') : []);
    if (btns && btns.length > 0) {
      btns.forEach(b => {
        b.classList.toggle('active', (b.dataset.filter || 'all') === this.currentArmoryFilter);
      });
    }
    const slots = (this.armoryLoadoutBar && this.armoryLoadoutBar.children && this.armoryLoadoutBar.children.length > 0)
      ? this.armoryLoadoutBar.children
      : (doc && typeof doc.querySelectorAll === 'function' ? doc.querySelectorAll('.armory-loadout-slot[data-slot-category]') : []);
    if (slots && slots.length > 0) {
      Array.from(slots).forEach(s => {
        if (s && s.classList && s.dataset) {
          s.classList.toggle('active-filter', s.dataset.slotCategory === this.currentArmoryFilter);
        }
      });
    }
    const sections = (doc && typeof doc.querySelectorAll === 'function') ? doc.querySelectorAll('.armory-section[data-armory-section]') : [];
    if (sections && sections.length > 0) {
      sections.forEach(sec => {
        const secKey = sec.dataset.armorySection;
        sec.style.display = (this.currentArmoryFilter === 'all' || secKey === this.currentArmoryFilter) ? 'flex' : 'none';
      });
    }
  }

  setupTrophyFilters() {
    const doc = this._getDoc();
    const btns = (this.trophyFilterBtns && this.trophyFilterBtns.length > 0)
      ? this.trophyFilterBtns
      : (doc && typeof doc.querySelectorAll === 'function'
          ? doc.querySelectorAll('#trophy-filters .trophy-filter-btn, .trophy-filter-btn:not(.armory-filter-btn):not(.lexicon-rarity-btn):not(.lexicon-mastery-btn)')
          : []);
    if (btns && btns.length > 0) {
      btns.forEach(btn => {
        btn.addEventListener('click', () => {
          btns.forEach(b => b.classList.remove('active'));
          btn.classList.add('active');
          this.currentTrophyFilter = btn.dataset.filter || 'all';
          if (this.currentAchievementsModel && this.currentStorageService) {
            this.renderTrophies(this.currentAchievementsModel, this.currentStorageService, this.currentTrophyFilter);
          }
        });
      });
    }
  }

  isLexiconWordModalOpen() {
    return this.lexiconView ? this.lexiconView.isWordModalOpen() : false;
  }

  setupDeckFilters() {
    if (this.lexiconView) this.lexiconView.setupFilters();
  }

  setupLexiconControls() {
    if (this.lexiconView) this.lexiconView.setupControls();
  }

  _computeWordTelemetry(rank, meta, gameState, unlockedSet) {
    return this.lexiconView ? this.lexiconView.computeWordTelemetry(rank, meta, gameState, unlockedSet) : null;
  }

  openLexiconWordModal(rank, meta, tel, gameState) {
    if (this.lexiconView) this.lexiconView.openWordModal(rank, meta, tel, gameState);
  }

  closeLexiconWordModal() {
    if (this.lexiconView) this.lexiconView.closeWordModal();
  }

  renderFlowStats(gameState, bucketStats, getWordMetaFn, storageService = null, onSelectFlowRun = null) {
    if (!gameState) return;
    this.currentGameState = gameState;
    this.getWordMetaFn = getWordMetaFn;
    if (onSelectFlowRun) {
      this.onSelectFlowRun = onSelectFlowRun;
    }
    const storage = storageService || (typeof StorageManager !== 'undefined' ? StorageManager : null);

    if (this.statsRpgLevel) this.statsRpgLevel.textContent = `Lv. ${gameState.level}`;
    if (this.statsRpgTitle && storage) {
      this.statsRpgTitle.textContent = storage.getLevelTitle(gameState.level);
    }

    if (this.statsRpgXp && storage) {
      const reqXp = storage.getXpForLevel(gameState.level);
      this.statsRpgXp.textContent = `${gameState.currentXp} / ${reqXp} XP`;
      const pct = Math.min(100, Math.round((gameState.currentXp / reqXp) * 100));
      if (this.statsRpgXpBar) this.statsRpgXpBar.style.width = `${pct}%`;
    }

    const unlocked = gameState.unlockedRanks || [1];
    const discoveredPctStr = `${((unlocked.length / 1000) * 100).toFixed(1)}%`;
    if (this.statsRpgWordsCount) {
      this.statsRpgWordsCount.textContent = `${unlocked.length} / 1,000 (${discoveredPctStr})`;
    }
    if (this.deckUnlockedCount) this.deckUnlockedCount.textContent = unlocked.length;
    if (this.lexiconDiscoveredPct) this.lexiconDiscoveredPct.textContent = discoveredPctStr;
    if (this.lexiconProgressBar) this.lexiconProgressBar.style.width = discoveredPctStr;
    if (this.statsRpgEggsCount) this.statsRpgEggsCount.textContent = Math.max(0, unlocked.length - 1);
    if (this.statsRpgHighStreak) this.statsRpgHighStreak.textContent = `${gameState.highStreak || 0} words`;
    if (this.statsRpgFlowTime) {
      const totalSec = Math.max(0, Math.round(gameState.flowTimeSeconds || 0));
      const hrs = Math.floor(totalSec / 3600);
      const mins = Math.floor((totalSec % 3600) / 60);
      const secs = totalSec % 60;
      this.statsRpgFlowTime.textContent = hrs > 0
        ? `${hrs}h ${mins}m`
        : `${mins}m ${secs}s`;
    }

    // Render Recent Flow Runs History Table
    const doc = this._getDoc();
    if (this.flowHistoryTbody && doc) {
      this.flowHistoryTbody.innerHTML = '';
      const flowHistory = Array.isArray(gameState.flowHistory) ? gameState.flowHistory : [];
      if (flowHistory.length === 0) {
        this.flowHistoryTbody.innerHTML = '<tr><td colspan="6" style="text-align: center; color: var(--sub-color); padding: 12px;">No qualifying flow runs recorded yet (maintain ≥85% Flow for 5s+ & 3+ clean words).</td></tr>';
      } else {
        flowHistory.forEach(item => {
          const tr = doc.createElement('tr');
          tr.className = 'flow-history-row';
          tr.style.cursor = 'pointer';
          tr.title = 'Click to inspect this Flow Run on the timeline graph';
          const acc = item.accuracy ?? item.acc ?? 100;
          const peak = item.peakWpm || item.wpm || 0;
          const unlockedCount = item.unlockedWords || unlocked.length || 1;
          const badgesHtml = this.renderModBadgesHtml(item);
          tr.innerHTML = `
            <td>${this._escapeHtml(item.date || '--')}</td>
            <td><div class="history-mode-cell"><span>${this._escapeHtml(item.duration || 0)}s</span>${badgesHtml ? `<div class="history-mods-wrap">${badgesHtml}</div>` : ''}</div></td>
            <td style="color: var(--main-color); font-weight: 700;">${this._escapeHtml(item.wpm || 0)} WPM</td>
            <td>${this._escapeHtml(peak)} WPM</td>
            <td>${this._escapeHtml(acc)}%</td>
            <td>${this._escapeHtml(unlockedCount)} words</td>
          `;
          tr.addEventListener('click', () => {
            if (this.onSelectFlowRun) {
              this.onSelectFlowRun(item);
            }
          });
          this.flowHistoryTbody.appendChild(tr);
        });
      }
    }

    // Render Motor Cards
    if (this.motorGrid && bucketStats && doc) {
      this.motorGrid.innerHTML = '';
      Object.values(bucketStats).forEach(b => {
        const card = doc.createElement('div');
        card.className = `motor-card ${b.isProficient ? 'proficient' : ''} ${!b.isDiscovered ? 'locked' : ''}`;
        card.style.borderColor = b.isDiscovered ? b.bucketColor : 'var(--border-color)';

        let statusText = '🔒 Undiscovered';
        let statusClass = 'locked';
        if (b.isDiscovered) {
          if (b.isProficient) {
            statusText = '★ Mastered';
            statusClass = 'proficient';
          } else {
            statusText = '🌱 Developing';
            statusClass = 'developing';
          }
        }

        card.innerHTML = `
          <div class="motor-card-header">
            <span class="motor-badge" style="color: ${this._escapeHtml(b.bucketColor)};">${this._escapeHtml(b.bucketTag)}</span>
            <span class="motor-status-pill ${statusClass}">${statusText}</span>
          </div>
          <div class="motor-desc">${this._escapeHtml(b.description)}</div>
          <div class="motor-metrics-row">
            <div class="motor-metric">
              <span class="motor-metric-label">Words</span>
              <span class="motor-metric-val">${this._escapeHtml(b.count)}</span>
            </div>
            <div class="motor-metric">
              <span class="motor-metric-label">Avg Pace</span>
              <span class="motor-metric-val" style="color: ${b.avgWpm >= (gameState.targetWpm || 40) ? '#34d399' : 'var(--text-color)'};">${this._escapeHtml(b.avgWpm)} WPM</span>
            </div>
            <div class="motor-metric">
              <span class="motor-metric-label">Clean Hits</span>
              <span class="motor-metric-val">${this._escapeHtml(b.avgHits)}</span>
            </div>
          </div>
        `;
        this.motorGrid.appendChild(card);
      });
    }

    this.renderDeckExplorer(gameState, this.currentDeckFilter || 'all', getWordMetaFn);
  }

  renderDeckExplorer(gameState, filter = 'all', getWordMetaFn) {
    if (this.lexiconView) {
      this.lexiconView.render(gameState, filter, getWordMetaFn);
    }
  }

  renderClassicStats(stats, onSelectClassicTest = null) {
    if (onSelectClassicTest) {
      this.onSelectClassicTest = onSelectClassicTest;
    }
    if (!stats) return;

    if (this.pb15s && this.pb15sDate) {
      const pb = stats.personalBests['15'];
      this.pb15s.textContent = (pb && pb.wpm > 0) ? `${pb.wpm} WPM` : '--';
      this.pb15sDate.textContent = (pb && pb.wpm > 0) ? `${pb.acc}% acc` : 'No runs yet';
    }

    if (this.pb30s && this.pb30sDate) {
      const pb = stats.personalBests['30'];
      this.pb30s.textContent = (pb && pb.wpm > 0) ? `${pb.wpm} WPM` : '--';
      this.pb30sDate.textContent = (pb && pb.wpm > 0) ? `${pb.acc}% acc` : 'No runs yet';
    }

    if (this.pb60s && this.pb60sDate) {
      const pb = stats.personalBests['60'];
      this.pb60s.textContent = (pb && pb.wpm > 0) ? `${pb.wpm} WPM` : '--';
      this.pb60sDate.textContent = (pb && pb.wpm > 0) ? `${pb.acc}% acc` : 'No runs yet';
    }

    if (this.classicTotalTests) this.classicTotalTests.textContent = stats.totalTests || 0;
    if (this.classicTotalWords) this.classicTotalWords.textContent = stats.totalWords || 0;
    if (this.classicTotalKeys) this.classicTotalKeys.textContent = stats.totalKeystrokes || 0;
    if (this.classicTotalTime) {
      const sec = stats.totalTimeSeconds || 0;
      const mins = Math.floor(sec / 60);
      this.classicTotalTime.textContent = `${mins}m ${sec % 60}s`;
    }

    const doc = this._getDoc();
    const tbody = this.classicHistoryTbody || (this.classicHistoryTable ? this.classicHistoryTable.querySelector('tbody') : null);
    if (tbody && doc) {
      tbody.innerHTML = '';
      const history = stats.recentHistory || [];
      if (history.length === 0) {
        tbody.innerHTML = '<tr><td colspan="5" style="text-align: center; color: var(--sub-color); padding: 12px;">No tests recorded yet.</td></tr>';
      } else {
        history.forEach(item => {
          const tr = doc.createElement('tr');
          tr.className = 'classic-history-row';
          tr.style.cursor = 'pointer';
          tr.title = 'Click to inspect this Classic Test on the timeline graph';
          const acc = item.accuracy ?? item.acc ?? 100;
          const badgesHtml = this.renderModBadgesHtml(item);
          tr.innerHTML = `
            <td>${this._escapeHtml(item.date || '--')}</td>
            <td><div class="history-mode-cell"><span>${this._escapeHtml(item.duration || 0)}s</span>${badgesHtml ? `<div class="history-mods-wrap">${badgesHtml}</div>` : ''}</div></td>
            <td style="color: var(--main-color); font-weight: 700;">${this._escapeHtml(item.wpm || 0)} WPM</td>
            <td>${this._escapeHtml(item.rawWpm ?? item.wpm ?? 0)}</td>
            <td>${this._escapeHtml(acc)}%</td>
          `;
          tr.addEventListener('click', () => {
            if (this.onSelectClassicTest) {
              this.onSelectClassicTest(item);
            }
          });
          tbody.appendChild(tr);
        });
      }
    }
  }

  renderTrophies(achievementsModel, storageService, filter = null) {
    if (!achievementsModel) return;
    this.currentAchievementsModel = achievementsModel;
    this.currentStorageService = storageService;
    if (filter) this.currentTrophyFilter = filter;

    const all = achievementsModel.listAll();
    const unlocked = achievementsModel.listUnlocked();
    const totalCount = all.length;
    const unlockedCount = unlocked.length;
    const pct = totalCount > 0 ? Math.round((unlockedCount / totalCount) * 100) : 0;

    if (this.trophiesCountEl) {
      this.trophiesCountEl.textContent = `${unlockedCount} / ${totalCount} unlocked (${pct}%)`;
    }
    if (this.trophiesProgressBar) {
      this.trophiesProgressBar.style.width = `${pct}%`;
    }

    if (!this.trophiesGrid) {
      const rootDoc = this._getDoc();
      this.trophiesGrid = rootDoc && typeof rootDoc.getElementById === 'function' ? rootDoc.getElementById('trophies-grid') : null;
    }
    if (!this.trophiesGrid) return;

    let items = all;
    if (this.currentTrophyFilter && this.currentTrophyFilter !== 'all') {
      items = items.filter(a => a.category === this.currentTrophyFilter);
    }

    const counters = (storageService && storageService.getAchievementCounters) ? storageService.getAchievementCounters() : {};
    const gameSave = (storageService && storageService.getGameSave) ? storageService.getGameSave() : {};
    const motorSummary = (storageService && storageService.getMotorMasterySummary) ? storageService.getMotorMasterySummary(gameSave) : {};

    const tierLabels = {
      1: 'Tier I',
      2: 'Tier II',
      apex: 'Apex',
      crown: 'Crown Jewel',
      feat: 'Feat'
    };

    const doc = (this.trophiesGrid && this.trophiesGrid.ownerDocument)
      ? this.trophiesGrid.ownerDocument
      : this._getDoc();
    if (!doc) return;

    this.trophiesGrid.innerHTML = '';
    items.forEach(a => {
      const isUnlocked = a.unlocked;
      const prog = achievementsModel.getProgress(a.id, counters, gameSave, motorSummary);
      const tierClass = `tier-${a.tier}`;
      const tierLabel = tierLabels[a.tier] || `Tier ${a.tier}`;

      let dateStr = '';
      if (isUnlocked && a.unlockedAt) {
        try {
          const d = new Date(a.unlockedAt);
          dateStr = d.toLocaleDateString(undefined, { month: 'short', day: 'numeric' });
        } catch (e) {
          dateStr = '';
        }
      }

      const card = doc.createElement('div');
      card.className = `trophy-card ${isUnlocked ? 'unlocked' : 'locked'} ${tierClass}`;

      let footerHtml = '';
      if (isUnlocked) {
        footerHtml = `<div class="trophy-status unlocked"><span class="trophy-check">✓</span> Unlocked ${dateStr ? `· ${this._escapeHtml(dateStr)}` : ''}</div>`;
      } else {
        const miniPct = prog ? Math.min(100, Math.max(0, prog.pct || 0)) : 0;
        const miniLabel = (prog && prog.label) ? prog.label : 'In Progress';
        footerHtml = `
          <div class="trophy-progress-wrap">
            <div class="trophy-progress-text">${this._escapeHtml(miniLabel)}</div>
            <div class="trophy-mini-bar"><div class="trophy-mini-fill" style="width: ${miniPct}%;"></div></div>
          </div>
        `;
      }

      card.innerHTML = `
        <div class="trophy-header">
          <div class="trophy-icon-wrap">${this._escapeHtml(a.icon)}</div>
          <div class="trophy-title-wrap">
            <div class="trophy-title">${this._escapeHtml(a.title)}</div>
            <div class="trophy-tier-badge">${this._escapeHtml(tierLabel)}</div>
          </div>
        </div>
        <div class="trophy-desc">${this._escapeHtml(a.desc)}</div>
        ${footerHtml}
      `;
      this.trophiesGrid.appendChild(card);
    });
  }

  renderArmory(cosmeticsModel, storageService, handlers = {}) {
    if (!cosmeticsModel) return;
    const gameSave = (storageService && storageService.getGameSave) ? storageService.getGameSave() : { level: 1, achievements: {} };
    const level = gameSave.level || 1;
    const unlockedAchievements = gameSave.achievements || ((storageService && storageService.getAchievements) ? storageService.getAchievements() : {});
    const equipped = (storageService && storageService.getEquippedCosmetics)
      ? storageService.getEquippedCosmetics()
      : {
          theme: 'oled_cyan',
          flowFx: 'adaptive_resonance',
          caret: 'line',
          caretFx: 'rainbow_prism',
          ghostStyle: 'phantom_line',
          sound: 'clicky_blue'
        };

    const totalCount = cosmeticsModel.getTotalCount();
    const unlockedCount = cosmeticsModel.getUnlockedCount(level, unlockedAchievements);
    const pct = totalCount > 0 ? Math.round((unlockedCount / totalCount) * 100) : 0;

    if (this.armoryCountEl) {
      this.armoryCountEl.textContent = `${unlockedCount} / ${totalCount} unlocked (${pct}%)`;
    }
    if (this.armoryProgressBar) {
      this.armoryProgressBar.style.width = `${pct}%`;
    }

    const rootDoc = this._getDoc();

    // Render 6-Slot Equipped Loadout Bar
    const loadoutBar = this.armoryLoadoutBar || (rootDoc && typeof rootDoc.getElementById === 'function' ? rootDoc.getElementById('armory-loadout-bar') : null);
    if (loadoutBar && rootDoc && typeof rootDoc.createElement === 'function') {
      loadoutBar.innerHTML = '';
      const slotDefs = [
        { category: 'theme', label: 'STAGE THEME', item: cosmeticsModel.getTheme(equipped.theme) },
        { category: 'flowFx', label: 'FLOW FX', item: cosmeticsModel.getFlowFx(equipped.flowFx) },
        { category: 'caret', label: 'CARET SHAPE', item: cosmeticsModel.getCaret(equipped.caret) },
        { category: 'caretFx', label: 'CARET FX', item: cosmeticsModel.getCaretFx(equipped.caretFx) },
        { category: 'ghostStyle', label: 'GHOST PACER', item: cosmeticsModel.getGhostStyle(equipped.ghostStyle) },
        { category: 'sound', label: 'SWITCH SOUND', item: cosmeticsModel.getSound(equipped.sound) }
      ];

      slotDefs.forEach(slot => {
        const item = slot.item;
        if (!item) return;
        const slotEl = rootDoc.createElement('button');
        slotEl.type = 'button';
        slotEl.className = `armory-loadout-slot ${this.currentArmoryFilter === slot.category ? 'active-filter' : ''}`;
        slotEl.dataset.slotCategory = slot.category;
        slotEl.dataset.equippedId = item.id;
        slotEl.title = `Equipped ${slot.label}: ${item.title} — Click to filter ${slot.label}`;

        let swatchesHtml = '';
        if (Array.isArray(item.swatches) && item.swatches.length > 0) {
          const dots = item.swatches.slice(0, 4).map(c => `<span class="theme-swatch-dot" style="background: ${this._escapeHtml(c)};"></span>`).join('');
          swatchesHtml = `<div class="theme-swatches loadout-swatches">${dots}</div>`;
        }

        slotEl.innerHTML = `
          <div class="loadout-slot-top">
            <span class="loadout-slot-cat">${this._escapeHtml(slot.label)}</span>
            ${swatchesHtml}
          </div>
          <div class="loadout-slot-main">
            <span class="loadout-slot-icon">${this._escapeHtml(item.icon)}</span>
            <span class="loadout-slot-name">${this._escapeHtml(item.title)}</span>
          </div>
        `;

        slotEl.addEventListener('click', () => {
          const nextFilter = this.currentArmoryFilter === slot.category ? 'all' : slot.category;
          this.filterArmorySections(nextFilter);
        });

        loadoutBar.appendChild(slotEl);
      });
    }

    const renderCategoryGrid = (gridEl, category) => {
      if (!gridEl) return;
      const doc = (gridEl && gridEl.ownerDocument)
        ? gridEl.ownerDocument
        : rootDoc;
      if (!doc) return;

      gridEl.innerHTML = '';
      const items = cosmeticsModel.getAnnotatedItems(category, level, unlockedAchievements, equipped);
      const catUnlocked = items.filter(i => i.unlocked).length;

      const countBadge = (doc && typeof doc.querySelector === 'function')
        ? doc.querySelector(`[data-armory-count="${category}"]`)
        : null;
      if (countBadge) {
        countBadge.textContent = `${catUnlocked} / ${items.length} UNLOCKED`;
      }

      items.forEach(item => {
        const card = doc.createElement('div');
        card.className = `armory-card ${item.unlocked ? 'unlocked' : 'locked'} ${item.equipped ? 'equipped' : ''}`;
        card.dataset.id = item.id;
        card.dataset.category = item.category;

        let swatchesHtml = '';
        if (Array.isArray(item.swatches) && item.swatches.length > 0) {
          const dots = item.swatches.map(c => `<span class="theme-swatch-dot" style="background: ${this._escapeHtml(c)};"></span>`).join('');
          swatchesHtml = `<div class="theme-swatches">${dots}</div>`;
        }

        let badgeHtml = '';
        if (item.equipped) {
          badgeHtml = `<div class="armory-badge equipped">✓ Equipped</div>`;
        } else if (item.unlocked) {
          badgeHtml = `<div class="armory-badge unlocked">${category === 'sound' ? '🔊 Click to Equip & Preview' : 'Click to Equip'}</div>`;
        } else {
          badgeHtml = `<div class="armory-badge locked">🔒 ${this._escapeHtml(item.unlockLabel)}</div>`;
        }

        card.innerHTML = `
          <div class="armory-card-header">
            <div class="armory-icon-wrap">${this._escapeHtml(item.icon)}</div>
            <div class="armory-title-wrap">
              <div class="armory-title">${this._escapeHtml(item.title)}</div>
              ${swatchesHtml}
            </div>
          </div>
          <div class="armory-desc">${this._escapeHtml(item.desc)}</div>
          ${badgeHtml}
        `;

        if (item.unlocked && handlers.onEquipCosmetic) {
          card.addEventListener('click', () => {
            handlers.onEquipCosmetic(item.category, item.id);
          });
        }

        gridEl.appendChild(card);
      });
    };

    renderCategoryGrid(this.armoryThemesGrid, 'theme');
    renderCategoryGrid(this.armoryFlowFxGrid, 'flowFx');
    renderCategoryGrid(this.armoryCaretsGrid, 'caret');
    renderCategoryGrid(this.armoryCaretFxGrid, 'caretFx');
    renderCategoryGrid(this.armoryGhostGrid, 'ghostStyle');
    renderCategoryGrid(this.armorySoundsGrid, 'sound');
    this.filterArmorySections(this.currentArmoryFilter);
  }
}

if (typeof window !== 'undefined') {
  window.ModalView = ModalView;
}

if (typeof module !== 'undefined' && module.exports) {
  module.exports = { ModalView };
}
