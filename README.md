<div align="center">

# ⚡ TypeFlow

**The OLED Kinetic Typing Trainer & Incremental Flow-State RPG**

[![Live Demo](https://img.shields.io/badge/Play_Live-nowitstime.github.io%2Ftypeflow-38bdf8?style=for-the-badge&logo=googlechrome&logoColor=white)](https://nowitstime.github.io/typeflow/)
[![Test Suite](https://img.shields.io/badge/Tests-215%20%2F%20215%20Passing-34d399?style=for-the-badge&logo=node.js&logoColor=white)](#-testing--verification)
[![Dependencies](https://img.shields.io/badge/Runtime_Deps-Zero-a855f7?style=for-the-badge)](#%EF%B8%8F-architecture--engineering)
[![License: MIT](https://img.shields.io/badge/License-MIT-fbbf24?style=for-the-badge)](LICENSE)

*Begin at Ground Zero with a single word (`"the"`). Spin up the momentum flywheel, incubate word eggs directly on the home row, master 5 physical finger-motion buckets, race a 60fps ghost pacer, train working memory in Hidden Horizon mode, unlock all 1,000 words of the Grand Lexicon, and equip procedural cosmetics in the Cosmetic Armory.*

[**🚀 Launch Live App**](https://nowitstime.github.io/typeflow/) · [**📚 Wiki**](./wiki/Home.md) · [**🎨 Armory**](#-cosmetic-armory--customization-engine) · [**🏆 Achievements**](#-achievement-system--trophy-case) · [**🏛️ Architecture**](#%EF%B8%8F-architecture--engineering) · [**⌨️ Shortcuts**](#%EF%B8%8F-keyboard-shortcuts)

</div>

---

## 📖 Table of Contents

- [Overview](#-overview)
- [Core Game Modes](#-core-game-modes)
  - [🎮 Flow RPG Mode (Incremental Skill Engine)](#-1-flow-rpg-mode-incremental-skill-engine)
  - [⏱️ Classic Mode (15s / 30s / 60s Time Trials)](#%EF%B8%8F-2-classic-mode-15s--30s--60s-time-trials)
- [Advanced Training Modifiers](#-advanced-training-modifiers)
  - [🕶️ Dual-Mode Hidden Horizon](#%EF%B8%8F-hidden-horizon-working-memory--blind-touch-typing)
  - [👻 60fps Ghost Cursor Pacer](#-60fps-ghost-cursor-pacer)
  - [🎛️ Word Difficulty, Punctuation & Capital Letters](#%EF%B8%8F-word-difficulty-punctuation--capital-letters)
- [🏆 Achievement System & Trophy Case](#-achievement-system--trophy-case)
- [🎨 Cosmetic Armory & Customization Engine](#-cosmetic-armory--customization-engine)
- [🏛️ Architecture & Engineering](#%EF%B8%8F-architecture--engineering)
- [🧪 Testing & Verification](#-testing--verification)
- [🛠️ Quick Start & Building](#%EF%B8%8F-quick-start--building)
- [⌨️ Keyboard Shortcuts](#%EF%B8%8F-keyboard-shortcuts)
- [🗺️ Roadmap](#%EF%B8%8F-roadmap)
- [📚 Multi-Page Wiki (`wiki/`)](./wiki/Home.md)

---

## 🌟 Overview

**TypeFlow** fuses the precision telemetry of **Monkeytype**, the biomechanical training of **Keybr**, and the tactile progression of an incremental roguelike—wrapped in an **OLED True Black (`#000000`) & Electric Sky Blue (`#38bdf8`)** interface.

Built from the ground up in **vanilla ES6 JavaScript** with **zero external runtime dependencies**, the entire application—including a 1,000-word categorized Lexicon compendium, procedural Web Audio API sound synthesizer, canvas telemetry charts, 34-item cosmetic armory, and observable MVC engine—compiles into a single portable `index.html` (~540 KB) that runs anywhere offline or online.

---

## ✨ Core Game Modes

### 🎮 1. Flow RPG Mode (Incremental Skill Engine)

| Mechanic | How It Works |
| :--- | :--- |
| **Ground Zero Start** | Begin your journey at Level 1 with **a single word (`"the"`)**. Zero cognitive overload—establish pure baseline rhythm and posture first. |
| **Weighted Flywheel Physics (`0%–120%`)** | Replaces brittle binary streak resets with rotational inertia. Clean paced hits accelerate the flywheel to **100% Flow** (~10 words) and bank up to **120% Apex Cushion**. |
| **Apex Cushion & Stumble Damping** | Operating in the `100%–120%` overspin buffer dampens pace stumbles from `-12%` down to `-8%`, absorbing brief hesitations without breaking your prismatic rainbow caret. |
| **Deterministic Egg Incubation** | Typing in Flow (`≥100%`) charges an under-stage incubation bar with bonus surges for clean streaks (`5+`, `10+`, `15+`), Apex overspin, and velocity bursts (`≥1.25×` target WPM). |
| **In-Situ 3-Slot Egg Nest** | Up to 3 eggs materialize directly on the stage (`[🥚][🥚][🥚]`). Once all 3 slots are filled, press <kbd>Tab</kbd> to focus a slot and type **`e` · `g` · `g`** to fracture the shell and hatch all 3 words without lifting your hands from the home row. |
| **Sandwiched Word Induction** | Newly hatched words are woven into your active typing stream inside a `[Familiar Anchor, New Word, Familiar Anchor]` triad so your fingers practice transitions in context. |
| **5 Keybr Motor Buckets & N-Gram Ledger** | All 1,000 words are classified across 5 physical touch-typing patterns (**Home Core**, **Hand Alternators ⚡**, **Suffix Curls 🌀**, **Lateral Reach 🎯**, **Double Bounce 💥**) paired with a rolling **Exponential Moving Average (EMA) Bigram Ledger** that targets your weakest two-letter transitions. |
| **Lexicon Compendium & SRS** | Per-word telemetry tracks clean streak, average/peak WPM, fixed backspaces, and unfixed errors—automatically scheduling struggling words more frequently and exposing all 1,000 entries inside the searchable **Lexicon** tab with a per-word inspector. |

### ⏱️ 2. Classic Mode (15s / 30s / 60s Time Trials)

- **Tier-Weighted Macro Sampling**: Draws from the 1,000-word lexicon (58% Common, 26% Uncommon, 12% Rare, 4% Epic in Normal mode) with a 20-word anti-clumping ring buffer and a 60-word lookahead stage buffer that eliminates third-line layout gaps.
- **Cross-Word Backspace Revert**: Press <kbd>Backspace</kbd> at index `0` of the current word to step back into previously submitted words, fix typos, and dynamically clear error underlines.
- **Multi-Curve Canvas Telemetry & History Replay**:
  - **Cumulative Average WPM** (solid electric cyan `#38bdf8`)
  - **Rolling 3-Second Instantaneous Pace** (mint teal `#2dd4bf`)
  - **Raw Keystroke WPM** (dashed slate)
  - **Fixed vs. Unfixed Error Markers**: Emerald (`#34d399`) vs. coral (`#f87171`) point indicators with interactive hover tooltips, plus clickable history rows in the **Records** tab to re-open past timeline charts.

---

## 🔥 Advanced Training Modifiers

### 🕶️ Hidden Horizon (Working Memory & Blind Touch-Typing)
Toggle **Hidden Horizon** in the Mods popover (`⚙ MODS`) to train visual lookahead and muscle memory across two distinct sub-modes:
1. **Word Vanish (`Words: 1–6`, Default)**: Progressively vanishes the active word and up to `5` upcoming words as your clean word streak climbs, training your eyes to read ahead and buffer whole words in working memory.
2. **Character Horizon (`Combo`)**: A progressive fog curtain follows your caret. As your consecutive character combo climbs, the visibility horizon tightens toward zero, challenging you to trust pure proprioception.

### 👻 60fps Ghost Cursor Pacer
Enable the **Ghost Pacer** (`15–150 WPM`) to summon a subpixel-interpolated rival caret that glides smoothly across words at your target cadence:
- **Dynamic Activity Lifecycle**: Starts on your first keystroke, fades smoothly after `600ms` of hesitation, and resets cleanly to your caret after `1.2s` of idle time.
- **Mid-Stream Induction Sync**: Automatically adjusts cumulative character offsets when new RPG word sandwiches are spliced into the active stage.

### 🎛️ Word Difficulty, Punctuation & Capital Letters
- **Word Difficulty (Classic Mode)**: Choose between **Easy** (top 200 short, high-frequency words ≤6 chars), **Normal** (balanced 1,000-word curve), and **Hard** (longer, higher-friction words).
- **Punctuation & Capital Letters**: Independent cross-mode modifiers injecting realistic capitalization and natural punctuation (omitting `;` so the `;;` Flow Recap shortcut stays conflict-free), with start-of-run modifier snapshots badged on results and history rows.

---

## 🏆 Achievement System & Trophy Case

TypeFlow features **35 hand-crafted achievements** across **7 categories**, designed around **Tier I (Entry)** and **Tier II (Mastery)** pairings and multi-test consistency counters to reward genuine skill milestones without notification spam.

| Category | Tier I (Entry) Examples | Tier II (Mastery) & Special Milestones |
| :--- | :--- | :--- |
| **⚡ Speed & Cadence** | **Cruising Altitude** (`5` tests at `≥60 WPM`)<br>**Steady Cadence** (`3` tests at `≥85%` consistency) | **Triple Digit Club** (`5` tests at `≥100 WPM`)<br>**Human Metronome** (`5` tests at `≥92%` consistency)<br>**Terminal Velocity** (`130+ WPM` burst in `120%` Apex) |
| **🌊 Flow & Flywheel** | **Sustained Current** (`30s` continuous Flow)<br>**Redline Runner** (`10` words at `120%` Apex)<br>**Silver Stream** (`50` clean Flow streak) | **Zen Master** (`120s` continuous Flow)<br>**Overclocked** (`30` words at `120%` Apex)<br>**Unbroken Stream** (`100` clean Flow streak) |
| **🎯 Precision & Recovery** | **Marksman** (`5` tests at `≥98%` accuracy)<br>**Quick Patch** (Fix `3+` typos, finish with `0` unfixed) | **Surgical Precision** (`3` tests at **100% True Raw** accuracy — `0` typos, `0` backspaces)<br>**Clutch Recovery** (Fix `6+` typos, finish with `0` unfixed) |
| **🕶️ Hidden Horizon** | **Vanishing Act** (`20` words, distance `2+`)<br>**Shadow Walker** (`35` char combo)<br>**Blind Typist** (`3` tests or `75` Flow words) | **Mind Palace** (`25` words, distance `4+`)<br>**Into the Fog** (`70` char combo)<br>**True Sight** (`60s` test at `≥98%` acc or `150` Flow words) |
| **👻 Ghost Pacer** | **Rabbit Chaser** (Outpace `60+ WPM` Ghost across `30s` test or `35` Flow words) | **Shadow Boxer** (Outpace `85+ WPM` Ghost across `30s` test or `50` Flow words) |
| **🥚 Lexicon & RPG** | **Nest Tender** (`15` eggs hatched)<br>**Lexicon Explorer** (`50` words unlocked)<br>**Golden Discovery** (Hatch a Rare word)<br>**Tri-Core Flow** (Master `3` motor buckets) | **Grand Incubator** (`60` eggs hatched)<br>**Lexicon Architect** (`250` words unlocked)<br>**Mythic Discovery** (Hatch an Epic word)<br>**Five-Finger Pentathlon** (Master all `5` motor buckets) |
| **🌟 Signature Feats & Crown Jewel** | 🛡️ **Shock Absorber** (Absorb an Apex stumble into the `85%–99%` buffer and recover back to `100%`)<br>⚡ **In-Stride Crack** (Crack an egg via `Tab` $\rightarrow$ `e-g-g` and resume typing without dropping below `85%` Flow) | 🔮 **Sixth Sense** (Hatch an egg in Hidden Mode while maintaining an active combo)<br>🏛️ **The Grand Lexicon** (**Crown Jewel** — Unlock all **1,000 words** in the TypeFlow dictionary) |

- **Anti-Spam FIFO Toast Queue**: Displays at most one non-blocking micro-toast at a time (`3.5s` duration) in the top-right corner—never stealing focus or obscuring the word stage.
- **Procedural Web Audio Chimes**: Synthesizes a 3-note major triad for Tier I unlocks and a 5-note resonant arpeggio for Tier II, Signature Feats, and the Crown Jewel.
- **Retroactive Synchronization**: Automatically credits milestones earned in existing saves upon boot.

---

## 🎨 Cosmetic Armory & Customization Engine

TypeFlow features a modular **Cosmetic Armory** with **34 procedural cosmetics** across **6 categories** and an **Active Loadout Bar**, unlocked progressively via Player Level milestones and Trophy achievements. Equipped items apply instantly with dynamic CSS variable inheritance across all stage widgets and modals without page reload.

| Category | Available Options | Unlocking & Mechanics |
| :--- | :--- | :--- |
| **🎨 OLED Themes (6)** | **Electric Sky**, **Sakura Stream**, **Phosphor Terminal**, **Cyberpunk Neon**, **Nord Frost**, **Sovereign Gold** | Live `--main-color`, `--bg-color`, and `color-mix()` inheritance across all modals, charts, buttons, and HUD badges. |
| **🌌 Flow FX Atmospheres (6)** | **Adaptive Resonance**, **Zen Trance**, **Prismatic Aurora**, **Cyberpunk Grid**, **Solar Inferno** (SVG `<feTurbulence>`), **Hyperdrive Warp** | Full-viewport reactive corner portals, perimeter vignettes, and procedural shaders scaling with momentum. |
| **📍 Caret Geometries (5)** | **Precision Bar**, **Low-Profile Runner** (underline), **Retro Terminal Block**, **Pulse Capsule**, **Permanent Prism** | Subpixel-smooth physical cursor geometry with automatic character tracking and line-centering. |
| **✨ Caret FX Modifiers (6)** | **Prismatic Rainbow**, **Theme Overdrive**, **Solar Flare**, **Holo Glitch**, **Ethereal Frost**, **Plasma Arc** | Universal visual overlays that augment whichever caret geometry is currently equipped. |
| **👻 Ghost Pacer Styles (6)** | **Phantom Beam**, **Hologram Runner**, **Theme Specter**, **Wireframe Box**, **Golden Hare**, **Crimson Rival** | Customizes the 60fps virtual pacer rival to stand out cleanly from your active caret. |
| **🔊 Switch Sound Packs (5)** | **Box Blue (Clicky)**, **Gateron Ink (Thoccy)**, **Tactile Brown**, **Zen Water Droplet**, **Vintage Striker** | 100% procedurally synthesized Web Audio API sound engines with semitone frequency scaling on active streaks. |

---

## 🏛️ Architecture & Engineering

TypeFlow uses a clean, decoupled **Observable Model-View-Controller (MVC)** architecture where all domain models are 100% headless and DOM-independent.

```mermaid
flowchart LR
    KC["KeyboardController<br/>(Home-Row Input & Hotkeys)"] --> GC["GameController<br/>(Orchestrator)"]
    GC --> SM["SessionModel<br/>(Keystrokes, WPM, Horizon)"]
    GC --> FM["FlowModel<br/>(Flywheel Physics & Incubation)"]
    GC --> WM["WordsModel & BigramLedger<br/>(1,000 Words, 5 Buckets, SRS)"]
    GC --> ENM["EggNestModel<br/>(3-Slot Hatch State Machine)"]
    GC --> GPM["GhostPacerModel<br/>(Headless 60fps Pacer Math)"]
    GC --> AM["AchievementsModel<br/>(35 Milestones & Feats)"]
    GC --> CM["CosmeticsModel<br/>(34 Items across 6 Categories)"]
    GC --> SV["StageView / NestView / HUDView / ChartView / ModalView"]
    GC --> SS["StorageService & AudioService"]
```

### Repository Structure

```text
typeflow/
├── .github/workflows/
│   └── ci.yml                    # Automated CI: bundle freshness, JS syntax & all 11 test suites
├── scripts/
│   ├── run_tests.js              # Headless Node.js test runner executing all tests/*_test.js
│   └── score_words.py            # Offline biomechanical lexicon analyzer & rank generator
├── src/
│   ├── template.html             # Master HTML layout template with CSS/JS injection markers
│   ├── core/
│   │   ├── Constants.js          # Enums, motor bucket metadata, modifier & physics constants
│   │   └── EventEmitter.js       # Lightweight pub/sub event bus
│   ├── models/
│   │   ├── WordsModel.js         # 1,000-word lexicon, motor buckets, text mods, SRS & sandwiching
│   │   ├── BigramLedger.js       # Rolling EMA character-transition mastery ledger
│   │   ├── FlowModel.js          # Kinetic flywheel physics, Apex cushion & egg charge
│   │   ├── SessionModel.js       # Keystroke engine, cross-word revert & live WPM/Flow timeline
│   │   ├── EggNestModel.js       # 3-slot in-situ egg nest & 'e-g-g' fracture state machine
│   │   ├── GhostPacerModel.js    # Headless ghost pacer position, speed clamping & offset sync
│   │   ├── AchievementsModel.js  # 35 achievements, Tier I/II math & progress evaluator
│   │   └── CosmeticsModel.js     # 34 procedural cosmetics across 6 categories & unlock rules
│   ├── services/
│   │   ├── StorageService.js     # Resilient localStorage persistence + memory fallback
│   │   └── AudioService.js       # Web Audio API harmonic key clicks & unlock synthesizers
│   ├── views/
│   │   ├── StageView.js          # 3-line word viewport, subpixel caret & ghost pacer
│   │   ├── NestView.js           # 3-slot egg nest UI, incubation bar & Flow Recap pill
│   │   ├── HUDView.js            # Atmosphere vignette, Mods popover, Zen Focus & FIFO toasts
│   │   ├── ChartView.js          # Multi-curve canvas telemetry graph & hover tooltips
│   │   ├── LexiconView.js        # 1,000-word Lexicon Compendium, search/filters & Word Inspector
│   │   └── ModalView.js          # 7-tab Command Drawer (Profile, Armory, Trophies, Records, Lexicon, Motor, Config)
│   ├── controllers/
│   │   ├── KeyboardController.js # Keystroke routing, input isolation & shortcuts (`;;`, `Tab`, `Esc`)
│   │   ├── ZenFocusController.js # Active-typing peripheral dimmer & mouse wind-up wake state machine
│   │   ├── RecapController.js    # Flow & Classic recap display, 7s AFK crossfade & resize rendering
│   │   └── GameController.js     # Central coordinator, physics ticker & telemetry wiring
│   └── bootstrap.js              # Dependency injection & startup lifecycle
├── tests/
│   ├── unit_models_test.js       # Headless unit tests for core models (60 tests)
│   ├── services_test.js          # Storage fallback, SRS & audio synth tests (16 tests)
│   ├── views_test.js             # DOM-isolated view rendering & LexiconView tests (24 tests)
│   ├── controllers_test.js       # Controller state machine, ZenFocus, Recap & Mods tests (37 tests)
│   ├── cosmetics_test.js         # Cosmetic Armory, unlocks & style application (9 tests)
│   ├── ghost_cursor_test.js      # 60fps ghost pacer & sandwich sync tests (15 tests)
│   ├── classic_recap_test.js     # Classic timeline history & recap inspection tests (7 tests)
│   ├── bug_fixes_test.js         # Cross-mode & edge-case verification (13 tests)
│   ├── recent_bugfixes_test.js   # Timer, word revert & deck explorer tests (9 tests)
│   ├── edge_cases_stress_test.js # High-velocity burst & storage corruption tests (8 tests)
│   └── achievements_test.js      # Achievements, toasts, trophies & retro-sync (17 tests)
├── wiki/                         # Multi-page technical & design encyclopedia
├── build.py                      # Zero-dependency single-file bundler (`--check` verifies sync)
├── package.json                  # Dev-only test runner config (pins jsdom; zero runtime deps)
├── index.html                    # Standalone distributable (~540 KB, works via file://)
├── style.css                     # OLED True Black theme, animations & responsive HUD
├── DESIGN.md                     # Architectural specification & math grounding doc
├── ROADMAP.md                    # Upcoming feature roadmap & completed milestones
├── LICENSE                       # MIT License
└── README.md                     # Project documentation
```

---

## 🧪 Testing & Verification

TypeFlow is backed by **11 automated headless test suites** (**215 tests total, 100% pass rate**) running in Node.js (using dev-only `jsdom` for DOM view/controller suites; the shipped app itself has zero runtime dependencies).

```bash
# Install dev-only test dependency (jsdom)
npm install

# Run bundle freshness check + all 11 test suites
npm run check

# Or run tests / bundle check individually
npm test
npm run build:check
```

---

## 🛠️ Quick Start & Building

### 1. Run Immediately
Because `index.html` is pre-bundled with all CSS and JavaScript inline, you can open it directly in any modern browser (`file:///...`) or serve it locally:

```bash
python3 -m http.server 8080
# Open http://localhost:8080
```

### 2. Rebuild Single-File Bundle
After editing any file under `src/` or `style.css`, regenerate the standalone `index.html`:

```bash
python3 build.py
# Verify bundle is up to date without rewriting:
python3 build.py --check
```

---

## ⌨️ Keyboard Shortcuts

| Shortcut | Context | Action |
| :--- | :--- | :--- |
| <kbd>Char</kbd> | Typing Stage | Type character & advance subpixel caret |
| <kbd>Space</kbd> | Typing Stage | Submit current word & evaluate Flow / SRS telemetry |
| <kbd>Backspace</kbd> | Typing Stage | Delete character, or step back into previous word at index `0` |
| <kbd>;</kbd><kbd>;</kbd> | Flow Mode | Toggle the **Flow State Performance Recap & Timeline Graph** |
| <kbd>Tab</kbd> | Flow Mode (3/3 Eggs in Nest) | Enter **Hatch Mode** and focus the first available egg slot |
| <kbd>e</kbd> $\rightarrow$ <kbd>g</kbd> $\rightarrow$ <kbd>g</kbd> | Hatch Mode Active | Fracture and hatch the focused egg to unlock a new word |
| <kbd>Tab</kbd> / <kbd>Esc</kbd> | Hatch Mode Active | Exit Hatch Mode and return to the typing stage |
| <kbd>Tab</kbd> | Classic Mode / Nest < 3 Eggs | Quick-restart the current typing session |
| <kbd>Esc</kbd> | Popover / Inspector / Drawer / Recap | Dismiss active Mods popover, Lexicon Word Inspector, Command Drawer, or Recap |

---

## 🗺️ Roadmap

See [**`ROADMAP.md`**](./ROADMAP.md) for upcoming work. Completed milestones:

- [x] **v1.0 — Core Classic & Flow RPG Engine**: 1,000-word lexicon, flywheel momentum, and OLED theme.
- [x] **v2.0 — Keybr Motor Buckets & In-Situ Egg Nest**: 5 physical finger-pattern buckets, 3-slot keyboard-native hatching (`e-g-g`), and cross-word backspace revert.
- [x] **v3.0 — Observable MVC Refactor & Deterministic Incubation**: Modular ES6 classes, N-Gram Bigram EMA ledger, and sandwiched word induction.
- [x] **v3.5 — Dual-Mode Hidden Horizon, 60fps Ghost Pacer & 35-Trophy Achievement System**: Character Horizon, Word Vanish (`1–6` words), virtual pacer rival, and multi-tier Trophy Case.
- [x] **v4.0 — Cosmetic Armory & Atmospheric Flow Engine**: Procedural cosmetics across 6 categories (Themes, Flow FX, Caret Geometries, Caret FX, Ghost Styles, Sound Packs), level/trophy unlock gating, and dynamic CSS palette inheritance.
- [x] **v4.1 — Flow State Performance Recap & Timeline Graph**: Qualifying Flow Run recorder ($\ge 85\%$ start, $\ge 50\%$ continuation floor), home-row `;;` shortcut & contextual nest pill, 7s AFK crossfade with zero-friction typing wake, and 15-run history table with unlocked deck size.
- [x] **v4.2 — Command Drawer Overhaul, Lexicon Compendium, Text Modifiers & CI**: 7-tab Command Drawer, searchable 1,000-word Lexicon with Word Inspector, Armory Active Loadout bar, Total Time in Flow stat, Reset All, Classic Word Difficulty (`Easy`/`Normal`/`Hard`), Punctuation & Capitals modifiers with start-of-run badging, clickable Classic history timeline recaps, Zen Focus dimmer, `GhostPacerModel` extraction, and GitHub Actions CI.

---

## 📄 License

Released under the [MIT License](LICENSE). Crafted for typing enthusiasts, rhythm gamers, and developers.
