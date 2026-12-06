/**
 * TypeFlow - LexiconView
 * Passive View for the 1,000-word Lexicon Compendium tab and Word Inspector pop-up modal.
 * Handles Discovered vs. See All 1,000 (???) filtering, debounced search, sorting,
 * per-word SRS/bigram telemetry display, and delegated card clicks.
 */

class LexiconView {
  constructor(elements = {}, options = {}) {
    this._getDocFn = options.getDoc || null;
    this._escapeHtmlFn = options.escapeHtml || null;

    this.deckUnlockedCount = elements.deckUnlockedCount || (typeof document !== 'undefined' ? document.getElementById('deck-unlocked-count') : null);
    this.lexiconDiscoveredPct = elements.lexiconDiscoveredPct || (typeof document !== 'undefined' ? document.getElementById('lexicon-discovered-pct') : null);
    this.lexiconProgressBar = elements.lexiconProgressBar || (typeof document !== 'undefined' ? document.getElementById('lexicon-progress-bar') : null);
    this.lexiconModeDiscoveredBtn = elements.lexiconModeDiscoveredBtn || (typeof document !== 'undefined' ? document.getElementById('lexicon-mode-discovered') : null);
    this.lexiconModeAllBtn = elements.lexiconModeAllBtn || (typeof document !== 'undefined' ? document.getElementById('lexicon-mode-all') : null);
    this.lexiconSearchInput = elements.lexiconSearchInput || (typeof document !== 'undefined' ? document.getElementById('lexicon-search-input') : null);
    this.lexiconSortSelect = elements.lexiconSortSelect || (typeof document !== 'undefined' ? document.getElementById('lexicon-sort-select') : null);
    this.lexiconRarityBtns = elements.lexiconRarityBtns || (typeof document !== 'undefined' ? document.querySelectorAll('.lexicon-rarity-btn') : []);
    this.lexiconMasteryBtns = elements.lexiconMasteryBtns || (typeof document !== 'undefined' ? document.querySelectorAll('.lexicon-mastery-btn') : []);
    this.lexiconWordModal = elements.lexiconWordModal || (typeof document !== 'undefined' ? document.getElementById('lexicon-word-modal') : null);
    this.lexiconModalWord = elements.lexiconModalWord || (typeof document !== 'undefined' ? document.getElementById('lexicon-modal-word') : null);
    this.lexiconModalRank = elements.lexiconModalRank || (typeof document !== 'undefined' ? document.getElementById('lexicon-modal-rank') : null);
    this.lexiconModalTier = elements.lexiconModalTier || (typeof document !== 'undefined' ? document.getElementById('lexicon-modal-tier') : null);
    this.lexiconModalSrs = elements.lexiconModalSrs || (typeof document !== 'undefined' ? document.getElementById('lexicon-modal-srs') : null);
    this.lexiconModalBody = elements.lexiconModalBody || (typeof document !== 'undefined' ? document.getElementById('lexicon-modal-body') : null);
    this.lexiconModalCloseBtn = elements.lexiconModalCloseBtn || (typeof document !== 'undefined' ? document.getElementById('lexicon-modal-close-btn') : null);
    this.deckWordsScroll = elements.deckWordsScroll || (typeof document !== 'undefined' ? document.getElementById('deck-words-scroll') : null);
    this.deckFilters = elements.deckFilters || (typeof document !== 'undefined' ? document.getElementById('deck-filters') : null);
    this.deckFilterBtns = elements.deckFilterBtns || (typeof document !== 'undefined' ? document.querySelectorAll('.deck-filter-btn') : []);

    this.currentDeckFilter = 'all';
    this.lexiconViewMode = 'discovered';
    this.lexiconSearchQuery = '';
    this.lexiconSortBy = 'rank';
    this.lexiconRarityFilter = 'all';
    this.lexiconMasteryFilter = 'all';
    this.currentGameState = null;
    this.getWordMetaFn = null;
    this._lexiconSearchTimer = null;
    this._deckEntriesByRank = new Map();
    this._deckGameState = null;
    this._deckClicksBoundTo = null;
  }

  _getDoc() {
    if (this._getDocFn) {
      const d = this._getDocFn();
      if (d) return d;
    }
    if (this.deckWordsScroll && this.deckWordsScroll.ownerDocument) return this.deckWordsScroll.ownerDocument;
    if (this.lexiconWordModal && this.lexiconWordModal.ownerDocument) return this.lexiconWordModal.ownerDocument;
    return (typeof document !== 'undefined') ? document : null;
  }

  _escapeHtml(value) {
    if (this._escapeHtmlFn) return this._escapeHtmlFn(value);
    return String(value ?? '')
      .replace(/&/g, '&amp;')
      .replace(/</g, '&lt;')
      .replace(/>/g, '&gt;')
      .replace(/"/g, '&quot;')
      .replace(/'/g, '&#39;');
  }

  cancelPendingSearch() {
    if (this._lexiconSearchTimer) {
      clearTimeout(this._lexiconSearchTimer);
      this._lexiconSearchTimer = null;
    }
  }

  isWordModalOpen() {
    const doc = this._getDoc();
    const modal = this.lexiconWordModal || (doc && typeof doc.getElementById === 'function' ? doc.getElementById('lexicon-word-modal') : null);
    return Boolean(modal && modal.style.display === 'flex');
  }

  setupFilters() {
    const doc = this._getDoc();
    const patternBtns = (this.deckFilterBtns && this.deckFilterBtns.length > 0)
      ? this.deckFilterBtns
      : (doc && typeof doc.querySelectorAll === 'function' ? doc.querySelectorAll('.deck-filter-btn') : []);
    if (patternBtns && patternBtns.length > 0) {
      patternBtns.forEach(btn => {
        btn.addEventListener('click', () => {
          patternBtns.forEach(b => b.classList.remove('active'));
          btn.classList.add('active');
          this.currentDeckFilter = btn.dataset.filter || 'all';
          this.render(this.currentGameState, this.currentDeckFilter, this.getWordMetaFn);
        });
      });
    }
    this.setupControls();
  }

  setupControls() {
    const doc = this._getDoc();
    const modeDiscovered = this.lexiconModeDiscoveredBtn || (doc && typeof doc.getElementById === 'function' ? doc.getElementById('lexicon-mode-discovered') : null);
    const modeAll = this.lexiconModeAllBtn || (doc && typeof doc.getElementById === 'function' ? doc.getElementById('lexicon-mode-all') : null);

    if (modeDiscovered) {
      modeDiscovered.addEventListener('click', () => {
        this.lexiconViewMode = 'discovered';
        modeDiscovered.classList.add('active');
        if (modeAll) modeAll.classList.remove('active');
        this.render(this.currentGameState, this.currentDeckFilter, this.getWordMetaFn);
      });
    }
    if (modeAll) {
      modeAll.addEventListener('click', () => {
        this.lexiconViewMode = 'all';
        modeAll.classList.add('active');
        if (modeDiscovered) modeDiscovered.classList.remove('active');
        this.render(this.currentGameState, this.currentDeckFilter, this.getWordMetaFn);
      });
    }

    const searchInput = this.lexiconSearchInput || (doc && typeof doc.getElementById === 'function' ? doc.getElementById('lexicon-search-input') : null);
    if (searchInput) {
      searchInput.addEventListener('input', (e) => {
        this.lexiconSearchQuery = ((e && e.target && e.target.value) || searchInput.value || '').trim().toLowerCase();
        this.cancelPendingSearch();
        this._lexiconSearchTimer = setTimeout(() => {
          this._lexiconSearchTimer = null;
          this.render(this.currentGameState, this.currentDeckFilter, this.getWordMetaFn);
        }, 120);
      });
    }

    const sortSelect = this.lexiconSortSelect || (doc && typeof doc.getElementById === 'function' ? doc.getElementById('lexicon-sort-select') : null);
    if (sortSelect) {
      sortSelect.addEventListener('change', (e) => {
        this.lexiconSortBy = ((e && e.target && e.target.value) || sortSelect.value || 'rank');
        this.render(this.currentGameState, this.currentDeckFilter, this.getWordMetaFn);
      });
    }

    const rarityBtns = (this.lexiconRarityBtns && this.lexiconRarityBtns.length > 0)
      ? this.lexiconRarityBtns
      : (doc && typeof doc.querySelectorAll === 'function' ? doc.querySelectorAll('.lexicon-rarity-btn') : []);
    if (rarityBtns && rarityBtns.length > 0) {
      rarityBtns.forEach(btn => {
        btn.addEventListener('click', () => {
          rarityBtns.forEach(b => b.classList.remove('active'));
          btn.classList.add('active');
          this.lexiconRarityFilter = btn.dataset.rarity || 'all';
          this.render(this.currentGameState, this.currentDeckFilter, this.getWordMetaFn);
        });
      });
    }

    const masteryBtns = (this.lexiconMasteryBtns && this.lexiconMasteryBtns.length > 0)
      ? this.lexiconMasteryBtns
      : (doc && typeof doc.querySelectorAll === 'function' ? doc.querySelectorAll('.lexicon-mastery-btn') : []);
    if (masteryBtns && masteryBtns.length > 0) {
      masteryBtns.forEach(btn => {
        btn.addEventListener('click', () => {
          masteryBtns.forEach(b => b.classList.remove('active'));
          btn.classList.add('active');
          this.lexiconMasteryFilter = btn.dataset.mastery || 'all';
          this.render(this.currentGameState, this.currentDeckFilter, this.getWordMetaFn);
        });
      });
    }

    const closeBtn = this.lexiconModalCloseBtn || (doc && typeof doc.getElementById === 'function' ? doc.getElementById('lexicon-modal-close-btn') : null);
    if (closeBtn) {
      closeBtn.addEventListener('click', () => this.closeWordModal());
    }

    const wordModal = this.lexiconWordModal || (doc && typeof doc.getElementById === 'function' ? doc.getElementById('lexicon-word-modal') : null);
    if (wordModal) {
      wordModal.addEventListener('click', (e) => {
        if (e.target === wordModal) {
          this.closeWordModal();
        }
      });
    }
  }

  computeWordTelemetry(rank, meta, gameState, unlockedSet) {
    const isDiscovered = unlockedSet ? unlockedSet.has(rank) : true;
    const st = (gameState && gameState.wordStats && gameState.wordStats[rank]) || {};
    const seen = st.seen ?? st.timesSeen ?? 0;
    const avgWpm = Math.round(st.avgWpm ?? st.lastWpm ?? 0);
    const lastWpm = Math.round(st.lastWpm ?? st.avgWpm ?? 0);
    // bestWpm stays 0 until a word is submitted without an unfixed error; fall back
    // to the observed pace so the card never reports a best below the average
    const bestWpm = Math.round(st.bestWpm > 0 ? st.bestWpm : Math.max(avgWpm, lastWpm));
    const cleanHits = st.streak ?? st.cleanHits ?? 0;
    const bestStreak = Math.max(st.bestStreak || 0, cleanHits);
    const fixedErr = st.totalFixedErr ?? Math.round(st.fixedErr || 0);
    const unfixedErr = st.totalUnfixedErr ?? Math.round(st.unfixedErr || 0);
    const activeErrWeight = (st.unfixedErr || 0) + (st.fixedErr || 0) || (st.errorCount || 0);
    const totalErrors = fixedErr + unfixedErr;
    const accuracy = seen > 0
      ? Math.max(0, Math.min(100, Math.round(((seen - Math.min(seen, totalErrors)) / seen) * 100)))
      : 100;

    const targetWpm = (gameState && gameState.targetWpm) || 40;
    let srsKey = 'new';
    let srsBadge = '🌱';
    let srsTitle = 'New Discovery';
    if (activeErrWeight > 0 || (avgWpm > 0 && avgWpm < targetWpm)) {
      srsKey = 'practicing';
      srsBadge = '⚠️';
      srsTitle = 'Practicing (Needs Rhythm)';
    } else if (cleanHits >= 4) {
      srsKey = 'mastered';
      srsBadge = '⭐';
      srsTitle = 'Mastered';
    } else if (cleanHits >= 1) {
      srsKey = 'flow';
      srsBadge = '⚡';
      srsTitle = 'In Flow';
    }

    const tierCode = (meta && meta.tier)
      ? String(meta.tier).toUpperCase()
      : (rank <= 40 ? 'STARTER' : rank <= 300 ? 'COMMON' : rank <= 600 ? 'UNCOMMON' : rank <= 850 ? 'RARE' : 'EPIC');

    return {
      rank,
      isDiscovered,
      seen,
      avgWpm,
      lastWpm,
      bestWpm,
      cleanHits,
      bestStreak,
      fixedErr,
      unfixedErr,
      totalErrors,
      accuracy,
      srsKey,
      srsBadge,
      srsTitle,
      tierCode
    };
  }

  openWordModal(rank, meta, tel, gameState) {
    const doc = this._getDoc();
    const modal = this.lexiconWordModal || (doc && typeof doc.getElementById === 'function' ? doc.getElementById('lexicon-word-modal') : null);
    if (!modal || !meta || !tel) return;

    const wordEl = this.lexiconModalWord || (doc && typeof doc.getElementById === 'function' ? doc.getElementById('lexicon-modal-word') : null);
    const rankEl = this.lexiconModalRank || (doc && typeof doc.getElementById === 'function' ? doc.getElementById('lexicon-modal-rank') : null);
    const tierEl = this.lexiconModalTier || (doc && typeof doc.getElementById === 'function' ? doc.getElementById('lexicon-modal-tier') : null);
    const srsEl = this.lexiconModalSrs || (doc && typeof doc.getElementById === 'function' ? doc.getElementById('lexicon-modal-srs') : null);
    const bodyEl = this.lexiconModalBody || (doc && typeof doc.getElementById === 'function' ? doc.getElementById('lexicon-modal-body') : null);

    const tierName = meta.tierName || tel.tierCode;
    const tierColor = meta.tierColor || 'var(--main-color)';

    if (wordEl) {
      wordEl.textContent = tel.isDiscovered ? meta.word : '???';
      wordEl.style.color = tel.isDiscovered ? 'var(--text-color)' : 'var(--sub-color)';
    }
    if (rankEl) {
      rankEl.textContent = `#${rank}`;
    }
    if (tierEl) {
      tierEl.textContent = tierName;
      tierEl.style.color = tierColor;
      tierEl.style.borderColor = tierColor;
    }
    if (srsEl) {
      srsEl.textContent = tel.isDiscovered ? `${tel.srsBadge} ${tel.srsTitle}` : '🔒 Undiscovered';
    }

    if (bodyEl) {
      if (!tel.isDiscovered) {
        const safeTierName = this._escapeHtml(tierName);
        const safeTierColor = this._escapeHtml(tierColor);
        const safeBucketName = this._escapeHtml(meta.bucketName || 'Motor Pattern');
        bodyEl.innerHTML = `
          <div class="lexicon-mystery-panel">
            <div class="lexicon-mystery-title">🔒 UNDISCOVERED LEXICON ENTRY</div>
            <div class="lexicon-mystery-desc">
              This word sits at <strong>Rank #${rank}</strong> in the <strong>${safeTierName}</strong> tier (${meta.word ? meta.word.length : '?'} letters • ${safeBucketName}).
              Build flow streaks in Flow Mode to incubate and hatch <strong>${safeTierName} Eggs</strong> to unlock it!
            </div>
            <div class="lexicon-stats-grid" style="margin-top: 10px;">
              <div class="lexicon-stat-box">
                <span class="lexicon-stat-label">Rarity Tier</span>
                <span class="lexicon-stat-val" style="color: ${safeTierColor};">${safeTierName}</span>
              </div>
              <div class="lexicon-stat-box">
                <span class="lexicon-stat-label">Progression Rank</span>
                <span class="lexicon-stat-val">#${rank} / 1,000</span>
              </div>
              <div class="lexicon-stat-box">
                <span class="lexicon-stat-label">Word Length</span>
                <span class="lexicon-stat-val">${meta.word ? meta.word.length : '?'} Letters</span>
              </div>
              <div class="lexicon-stat-box">
                <span class="lexicon-stat-label">Base XP Value</span>
                <span class="lexicon-stat-val">+${meta.reward || 15} XP</span>
              </div>
            </div>
          </div>
        `;
      } else {
        // Compute Bigram & Hand breakdown for discovered word
        const w = String(meta.word || '').toLowerCase();
        const leftSet = new Set('qwertasdfgzxcvb'.split(''));
        let leftCount = 0;
        let rightCount = 0;
        for (const ch of w) {
          if (leftSet.has(ch)) leftCount++;
          else if (/[a-z]/.test(ch)) rightCount++;
        }

        const ledgerMap = (gameState && gameState.bigramLedger && typeof gameState.bigramLedger === 'object')
          ? gameState.bigramLedger
          : {};
        const bigramPills = [];
        for (let i = 0; i < w.length - 1; i++) {
          const bg = w.slice(i, i + 2);
          const rawM = ledgerMap[bg];
          const mVal = typeof rawM === 'number' ? rawM : (rawM && typeof rawM.m === 'number' ? rawM.m : null);
          let bgColor = 'var(--sub-color)';
          let bgStatus = 'Unseen';
          if (mVal !== null) {
            const pct = Math.round(mVal * 100);
            if (mVal >= 0.75) {
              bgColor = '#34d399';
              bgStatus = `${pct}% Strong`;
            } else if (mVal <= 0.45) {
              bgColor = '#f43f5e';
              bgStatus = `${pct}% Weak`;
            } else {
              bgColor = '#fbbf24';
              bgStatus = `${pct}% Developing`;
            }
          }
          bigramPills.push(`
            <div class="lexicon-bigram-chip" style="border-color: ${bgColor};">
              <span class="lexicon-bigram-pair">${this._escapeHtml(w[i])}→${this._escapeHtml(w[i + 1])}</span>
              <span class="lexicon-bigram-score" style="color: ${bgColor};">${bgStatus}</span>
            </div>
          `);
        }

        const safeBucketColor = this._escapeHtml(meta.bucketColor || 'var(--main-color)');
        const safeBucketBorder = this._escapeHtml(meta.bucketColor || 'var(--border-color)');
        const safeBucketLabel = this._escapeHtml(meta.bucketTag || meta.bucketName || 'Home Core');
        bodyEl.innerHTML = `
          <div class="lexicon-stats-section-title">// LIFETIME TELEMETRY</div>
          <div class="lexicon-stats-grid">
            <div class="lexicon-stat-box highlight">
              <span class="lexicon-stat-label">Personal Best (Peak)</span>
              <span class="lexicon-stat-val" style="color: var(--main-color);">${tel.seen > 0 ? `${tel.bestWpm} WPM` : '--'}</span>
            </div>
            <div class="lexicon-stat-box">
              <span class="lexicon-stat-label">Average Pace</span>
              <span class="lexicon-stat-val">${tel.seen > 0 ? `${tel.avgWpm} WPM` : '--'}</span>
            </div>
            <div class="lexicon-stat-box">
              <span class="lexicon-stat-label">Last Pace</span>
              <span class="lexicon-stat-val">${tel.seen > 0 ? `${tel.lastWpm} WPM` : '--'}</span>
            </div>
            <div class="lexicon-stat-box">
              <span class="lexicon-stat-label">Word Accuracy</span>
              <span class="lexicon-stat-val" style="color: ${tel.accuracy >= 95 ? '#34d399' : tel.accuracy >= 80 ? '#fbbf24' : '#f43f5e'};">${tel.seen > 0 ? `${tel.accuracy}%` : '100%'}</span>
            </div>
            <div class="lexicon-stat-box">
              <span class="lexicon-stat-label">Times Seen</span>
              <span class="lexicon-stat-val">${tel.seen}</span>
            </div>
            <div class="lexicon-stat-box">
              <span class="lexicon-stat-label">Clean Streak</span>
              <span class="lexicon-stat-val">${tel.cleanHits} <span style="font-size: 10px; color: var(--sub-color);">(Best: ${tel.bestStreak})</span></span>
            </div>
            <div class="lexicon-stat-box">
              <span class="lexicon-stat-label">Fixed Errors</span>
              <span class="lexicon-stat-val">${tel.fixedErr}</span>
            </div>
            <div class="lexicon-stat-box">
              <span class="lexicon-stat-label">Unfixed Errors</span>
              <span class="lexicon-stat-val" style="color: ${tel.unfixedErr > 0 ? '#f43f5e' : 'var(--text-color)'};">${tel.unfixedErr}</span>
            </div>
          </div>

          <div class="lexicon-stats-section-title" style="margin-top: 12px;">// WORD BREAKDOWN & BIOMECHANICS</div>
          <div class="lexicon-breakdown-row">
            <span class="lexicon-breakdown-pill" style="border-color: ${safeBucketBorder}; color: ${safeBucketColor};">
              ${safeBucketLabel}
            </span>
            <span class="lexicon-breakdown-pill">Length: ${w.length} chars</span>
            <span class="lexicon-breakdown-pill">Hands: ${leftCount}L / ${rightCount}R</span>
            <span class="lexicon-breakdown-pill">Reward: +${meta.reward || 8} XP</span>
          </div>
          ${bigramPills.length > 0 ? `
            <div class="lexicon-bigrams-wrap">
              ${bigramPills.join('')}
            </div>
          ` : ''}
        `;
      }
    }

    modal.style.display = 'flex';
  }

  closeWordModal() {
    const doc = this._getDoc();
    const modal = this.lexiconWordModal || (doc && typeof doc.getElementById === 'function' ? doc.getElementById('lexicon-word-modal') : null);
    if (modal) {
      modal.style.display = 'none';
    }
  }

  render(gameState, filter = 'all', getWordMetaFn) {
    if (!this.deckWordsScroll || !gameState) return;
    if (filter) this.currentDeckFilter = filter;
    if (getWordMetaFn) this.getWordMetaFn = getWordMetaFn;
    const metaFn = getWordMetaFn || this.getWordMetaFn;
    this.currentGameState = gameState;

    this.deckWordsScroll.innerHTML = '';
    this._deckEntriesByRank = new Map();
    this._deckGameState = gameState;
    this._bindDeckCardClicks();

    const unlocked = gameState.unlockedRanks || [1];
    const unlockedSet = new Set(unlocked);
    const discoveredPctStr = `${((unlocked.length / 1000) * 100).toFixed(1)}%`;
    if (this.deckUnlockedCount) this.deckUnlockedCount.textContent = unlocked.length;
    if (this.lexiconDiscoveredPct) this.lexiconDiscoveredPct.textContent = discoveredPctStr;
    if (this.lexiconProgressBar) this.lexiconProgressBar.style.width = discoveredPctStr;

    let baseRanks;
    if (this.lexiconViewMode === 'all') {
      baseRanks = [];
      for (let r = 1; r <= 1000; r++) baseRanks.push(r);
    } else {
      baseRanks = unlocked.slice();
    }

    const patternFilter = this.currentDeckFilter || 'all';
    const rarityFilter = this.lexiconRarityFilter || 'all';
    const masteryFilter = this.lexiconMasteryFilter || 'all';
    const query = (this.lexiconSearchQuery || '').trim().toLowerCase();

    // Rank search only applies to rank-shaped queries ("12" or "#12"), matched by prefix
    const rankQuery = /^#?\d+$/.test(query) ? query.replace('#', '') : '';
    const rankMatches = (rank) => rankQuery !== '' && String(rank).startsWith(rankQuery);

    const entries = [];
    for (let i = 0; i < baseRanks.length; i++) {
      const rank = baseRanks[i];
      const meta = metaFn ? metaFn(rank) : null;
      if (!meta) continue;

      // Filters that only need metadata run first, so telemetry is computed only for
      // words that can still be shown
      const isDiscovered = unlockedSet.has(rank);
      if (patternFilter !== 'all') {
        const matchesPattern = meta.bucketId === patternFilter || (Array.isArray(meta.tags) && meta.tags.includes(patternFilter));
        if (!matchesPattern) continue;
      }
      if (masteryFilter !== 'all' && !isDiscovered) continue;
      if (query && isDiscovered && !rankMatches(rank)
        && !String(meta.word || '').toLowerCase().includes(query)) continue;

      const tel = this.computeWordTelemetry(rank, meta, gameState, unlockedSet);

      // 2. Rarity filter
      if (rarityFilter !== 'all') {
        if (tel.tierCode !== rarityFilter && String(meta.tierName || '').toUpperCase() !== rarityFilter) {
          continue;
        }
      }

      // 3. Mastery filter
      if (masteryFilter !== 'all') {
        if (!tel.isDiscovered || tel.srsKey !== masteryFilter) {
          continue;
        }
      }

      // 4. Search query filter (discovered words were already matched above)
      if (query) {
        if (!tel.isDiscovered) {
          // Undiscovered words only match by rank or a full tier name so ??? words aren't
          // spoiled and partial word searches aren't flooded with unrelated ??? cards
          const tierMatch = String(meta.tierName || '').toLowerCase() === query
            || String(tel.tierCode || '').toLowerCase() === query;
          if (!rankMatches(rank) && !tierMatch) continue;
        }
      }

      entries.push({ rank, meta, tel });
    }

    // 5. Sort entries
    const sortBy = this.lexiconSortBy || 'rank';
    entries.sort((a, b) => {
      if (sortBy === 'rank') {
        return a.rank - b.rank;
      }
      // Put discovered words ahead of undiscovered words when sorting by performance telemetry
      if (a.tel.isDiscovered !== b.tel.isDiscovered) {
        return a.tel.isDiscovered ? -1 : 1;
      }
      if (sortBy === 'wpm_desc') {
        return (b.tel.avgWpm - a.tel.avgWpm) || (b.tel.bestWpm - a.tel.bestWpm) || (a.rank - b.rank);
      }
      if (sortBy === 'wpm_asc') {
        const aSeen = a.tel.seen > 0 ? 1 : 0;
        const bSeen = b.tel.seen > 0 ? 1 : 0;
        if (aSeen !== bSeen) return bSeen - aSeen;
        return (a.tel.avgWpm - b.tel.avgWpm) || (a.rank - b.rank);
      }
      if (sortBy === 'acc_desc') {
        return (b.tel.accuracy - a.tel.accuracy) || (b.tel.seen - a.tel.seen) || (a.rank - b.rank);
      }
      if (sortBy === 'acc_asc') {
        const aSeen = a.tel.seen > 0 ? 1 : 0;
        const bSeen = b.tel.seen > 0 ? 1 : 0;
        if (aSeen !== bSeen) return bSeen - aSeen;
        return (a.tel.accuracy - b.tel.accuracy) || (b.tel.totalErrors - a.tel.totalErrors) || (a.rank - b.rank);
      }
      if (sortBy === 'seen_desc') {
        return (b.tel.seen - a.tel.seen) || (a.rank - b.rank);
      }
      return a.rank - b.rank;
    });

    if (entries.length === 0) {
      this.deckWordsScroll.innerHTML = `<span style="color: var(--sub-color); font-size: 12px; padding: 10px;">No words match the active Lexicon filters.</span>`;
      return;
    }

    const doc = this._getDoc();
    if (!doc) return;

    const fragment = doc.createDocumentFragment();
    entries.forEach((entry) => {
      const { rank, meta, tel } = entry;
      this._deckEntriesByRank.set(String(rank), entry);
      const chip = doc.createElement('div');
      chip.dataset.rank = String(rank);
      const tierName = meta.tierName || tel.tierCode;
      const tierColor = meta.tierColor || 'var(--sub-color)';
      const safeTierName = this._escapeHtml(tierName);
      const safeTierColor = this._escapeHtml(tierColor);

      if (!tel.isDiscovered) {
        chip.className = 'deck-word-chip lexicon-word-card undiscovered';
        chip.style.borderColor = tierColor;
        chip.title = `Rank #${rank} • ${tierName} Tier (Undiscovered — Click for Rarity Tier Hunt info)`;
        chip.innerHTML = `
          <span class="lexicon-chip-rank">#${rank}</span>
          <strong class="lexicon-chip-mystery">???</strong>
          <span class="deck-chip-tier" style="font-size: 9px; color: ${safeTierColor}; text-transform: uppercase; font-weight: 700;">${safeTierName}</span>
        `;
      } else {
        chip.className = 'deck-word-chip lexicon-word-card discovered';
        chip.style.borderColor = meta.bucketColor || 'var(--border-color)';
        chip.title = `#${rank} ${meta.word} • ${tierName} • ${meta.bucketName || 'Pattern'} • ${tel.srsTitle} • Avg: ${tel.avgWpm} WPM • Acc: ${tel.accuracy}% • Seen: ${tel.seen}`;
        const statPill = tel.seen > 0
          ? `<span class="lexicon-chip-stat">${tel.avgWpm} WPM · ${tel.accuracy}%</span>`
          : `<span class="lexicon-chip-stat unseen">Unseen</span>`;
        chip.innerHTML = `
          <span class="lexicon-chip-rank">#${rank}</span>
          <span class="deck-chip-srs">${tel.srsBadge}</span>
          <strong style="color: var(--text-color);">${this._escapeHtml(meta.word)}</strong>
          <span class="deck-chip-tag" style="font-size: 10px; color: ${this._escapeHtml(meta.bucketColor || 'var(--main-color)')}; background: rgba(255,255,255,0.06); padding: 1px 5px; border-radius: 4px;">${this._escapeHtml(meta.bucketTag || meta.bucketId || '')}</span>
          ${statPill}
          <span class="deck-chip-tier" style="font-size: 9px; color: ${safeTierColor}; text-transform: uppercase; font-weight: 700;">${safeTierName}</span>
        `;
      }

      fragment.appendChild(chip);
    });
    this.deckWordsScroll.appendChild(fragment);
  }

  // One delegated click handler for the whole grid instead of a listener per card
  _bindDeckCardClicks() {
    if (this._deckClicksBoundTo === this.deckWordsScroll) return;
    this._deckClicksBoundTo = this.deckWordsScroll;
    this.deckWordsScroll.addEventListener('click', (e) => {
      const chip = e.target && e.target.closest ? e.target.closest('.deck-word-chip') : null;
      const entry = chip && this._deckEntriesByRank ? this._deckEntriesByRank.get(chip.dataset.rank) : null;
      if (entry) {
        this.openWordModal(entry.rank, entry.meta, entry.tel, this._deckGameState);
      }
    });
  }
}

if (typeof window !== 'undefined') {
  window.LexiconView = LexiconView;
}

if (typeof module !== 'undefined' && module.exports) {
  module.exports = { LexiconView };
}
