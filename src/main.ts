import { AppMode, GameHandle, GameStateSnapshot, StudyActivityMode, ThemeId } from './types';
import { CATEGORIES } from './data/categories';
import { WORDS } from './data/words';
import { CHARACTERS, getCharacterForMode } from './data/characters';
import { getStickerById, REWARD_STICKERS, RewardStickerDef } from './data/stickers';
import { SPEAKER_ICON_SVG } from './components/wordCard';
import { celebration } from './components/celebrationOverlay';
import { stickerRewardOverlay } from './components/stickerRewardOverlay';
import { comboFx } from './components/comboEffects';
import { renderRankingModal } from './components/rankingBoard';
import { renderDailyStampModal, renderStampToast } from './components/dailyStampModal';
import { sound } from './audio/soundManager';
import {
  addStudySeconds,
  awardDailyStamp,
  AwardStampResult,
  getDailyStamps,
  getOverallAccuracy,
  getSave,
  getTimeAttackRanking,
  getUnlockedStickerCount,
  getUnseenStickerIds,
  hasStampedToday,
  initStorage,
  onDailyStampAwarded,
  onStickersUnlocked,
  recordComboAchievement,
  recordLearningActivity,
  setActiveTheme,
  STUDY_ACTIVITY_MODES,
  updateSave,
} from './storage';
import { AmbientCanvas } from './bgCanvas';
import { EncyclopediaMode, ModeController } from './modes/encyclopedia';
import { FlashcardMode } from './modes/flashcard';
import { ListeningMode } from './modes/listening';
import { KarutaMode } from './modes/karuta';
import { TimeAttackMode } from './modes/timeAttack';
import { MemoryMode } from './modes/memory';
import { SpellMode } from './modes/spell';
import { WordPuzzleMode } from './modes/wordPuzzle';
import { WritingMode } from './modes/writing';
import { computeStudyBadges, formatStudyDurationJa, StudyRecordsMode } from './modes/studyRecords';
import { StickerBookMode } from './modes/stickerBook';
import { getLessonLevel, StepLessonMode } from './modes/stepLesson';
import { BattleHubMode, BattleLaunchOptions } from './modes/battleHub';

function isStudyActivityMode(mode: AppMode): mode is StudyActivityMode {
  return (STUDY_ACTIVITY_MODES as string[]).includes(mode);
}

class EnglishWordsCardApp {
  private rootEl: HTMLElement;
  private titleOverlayEl: HTMLElement;
  private appShellEl: HTMLElement;
  private navEl: HTMLElement;
  private stageEl: HTMLElement;
  private stampModalRootEl: HTMLElement;
  private rankingModalRootEl: HTMLElement;
  private stampToastRootEl: HTMLElement;
  private ambient: AmbientCanvas | null = null;

  private activeController: ModeController | null = null;
  private screen: 'title' | 'playing' | 'gameover' = 'playing';
  private mode: AppMode = 'home';
  private score = 0;
  private combo = 0;
  private paused = false;
  private rankingModalOpen = false;
  private stampModalOpen = false;
  private justStampedDay: number | null = null;
  private newlyUnlockedThemes: ThemeId[] = [];
  private stampToastTimer: number | null = null;
  private studyTimeAccum = 0;
  private studyTimeMode: StudyActivityMode | null = null;
  private lastRafTime = 0;
  private rafId = 0;

  private encyclopedia: EncyclopediaMode;
  private flashcard: FlashcardMode;
  private listening: ListeningMode;
  private karuta: KarutaMode;
  private timeAttack: TimeAttackMode;
  private memory: MemoryMode;
  private spell: SpellMode;
  private wordPuzzle: WordPuzzleMode;
  private writing: WritingMode;
  private studyRecords: StudyRecordsMode;
  private stickerBook: StickerBookMode;
  private stepLesson: StepLessonMode;
  private battleHub: BattleHubMode;

  constructor() {
    this.rootEl = document.getElementById('app-root')!;
    this.titleOverlayEl = document.getElementById('title-overlay')!;
    this.appShellEl = document.getElementById('app-shell')!;
    this.navEl = document.getElementById('top-nav')!;
    this.stageEl = document.getElementById('mode-stage')!;

    this.stampModalRootEl = document.createElement('div');
    this.stampModalRootEl.id = 'stamp-modal-root';
    this.rootEl.appendChild(this.stampModalRootEl);

    this.rankingModalRootEl = document.createElement('div');
    this.rankingModalRootEl.id = 'ranking-modal-root';
    this.rootEl.appendChild(this.rankingModalRootEl);

    this.stampToastRootEl = document.createElement('div');
    this.stampToastRootEl.id = 'stamp-toast-root';
    this.rootEl.appendChild(this.stampToastRootEl);

    try {
      const bgCanvas = document.getElementById('bg-canvas') as HTMLCanvasElement | null;
      if (bgCanvas) {
        this.ambient = new AmbientCanvas(bgCanvas);
      }
    } catch {
      this.ambient = null;
    }

    onDailyStampAwarded((result) => this.handleStampAwarded(result));
    onStickersUnlocked((ids) => this.handleStickersUnlocked(ids));
    stickerRewardOverlay.setCallbacks({
      onOpenStickerBook: () => this.openMode('stickerbook'),
      onClosed: () => this.syncState(),
    });

    const handleMiniGameState = (score: number, combo: number, gameOver: boolean) => {
      this.score = score;
      this.combo = combo;
      if (combo > 0) {
        recordComboAchievement(combo);
      }
      this.screen = gameOver ? 'gameover' : 'playing';
      if (gameOver) {
        this.flushStudyTime(true);
        if (!hasStampedToday()) {
          recordLearningActivity();
        }
      }
      this.syncState();
    };

    this.encyclopedia = new EncyclopediaMode(() => this.syncState());
    this.flashcard = new FlashcardMode({
      onStateChange: handleMiniGameState,
      onExitHome: () => this.openMode('home'),
    });
    this.listening = new ListeningMode({
      onStateChange: handleMiniGameState,
      onExitHome: () => this.openMode('home'),
    });
    this.karuta = new KarutaMode({
      onStateChange: handleMiniGameState,
      onExitHome: () => this.openMode('home'),
    });
    this.timeAttack = new TimeAttackMode({
      onStateChange: handleMiniGameState,
      onExitHome: () => this.openMode('home'),
    });
    this.memory = new MemoryMode({
      onStateChange: handleMiniGameState,
      onExitHome: () => this.openMode('home'),
    });
    this.spell = new SpellMode({
      onStateChange: handleMiniGameState,
      onExitHome: () => this.openMode('home'),
    });
    this.wordPuzzle = new WordPuzzleMode({
      onStateChange: handleMiniGameState,
      onExitHome: () => this.openMode('home'),
    });
    this.writing = new WritingMode((combo) => {
      if (combo !== undefined) {
        this.combo = combo;
        if (combo > 0) {
          recordComboAchievement(combo);
        }
      }
      this.syncState();
    });
    this.studyRecords = new StudyRecordsMode({
      onOpenMode: (mode) => this.openMode(mode),
      onOpenStampModal: () => this.openStampModal(),
    });
    this.stickerBook = new StickerBookMode({
      onOpenMode: (mode) => this.openMode(mode),
      onOpenStampModal: () => this.openStampModal(),
      onStickersRead: () => this.syncState(),
    });
    this.stepLesson = new StepLessonMode({
      onStateChange: handleMiniGameState,
      onExitHome: () => this.openMode('home'),
    });
    this.battleHub = new BattleHubMode({
      onLaunchBattle: (opts: BattleLaunchOptions) => this.launchBattle(opts),
      onExitHome: () => this.openMode('home'),
    });
  }

  boot(): void {
    // Skip the initial title screen and open the Home mode-selection hub directly.
    try {
      this.applyTheme(getDailyStamps().activeTheme);
    } catch {
      this.applyTheme('classic');
    }
    this.titleOverlayEl.classList.add('is-hidden');
    this.titleOverlayEl.innerHTML = '';
    this.appShellEl.classList.remove('is-hidden', 'is-modal-hidden');
    this.appShellEl.removeAttribute('aria-hidden');
    this.screen = 'playing';
    this.bindGlobalEvents();
    this.registerWindowHandle();
    this.openMode('home');

    this.lastRafTime = performance.now();
    const loop = (now: number) => {
      const dt = Math.min(0.05, Math.max(0, (now - this.lastRafTime) / 1000));
      this.lastRafTime = now;
      if (!this.paused) {
        this.step(dt);
      }
      this.rafId = requestAnimationFrame(loop);
    };
    this.rafId = requestAnimationFrame(loop);

    void this.hydrateAsync();
  }

  private async hydrateAsync(): Promise<void> {
    try {
      const save = await initStorage();
      sound.setMuted(save.muted);
      sound.setBgmEnabled(save.bgmEnabled);
      this.applyTheme(save.dailyStamps.activeTheme);
      this.syncState();
      if (this.mode === 'home') {
        this.renderHomeHub();
      } else if (this.mode === 'records') {
        this.studyRecords.refresh();
      } else if (this.mode === 'stickerbook') {
        this.stickerBook.refresh();
      }
      if (this.stampModalOpen) {
        this.renderStampModal();
      }
      if (this.rankingModalOpen) {
        this.renderRankingModalView();
      }
    } catch {
      // Keep default save if storage fails
    }

    try {
      await document.fonts?.ready;
    } catch {
      // Continue if fonts API unavailable
    }
  }

  private applyTheme(theme: ThemeId): void {
    try {
      document.documentElement.dataset.theme = theme;
      this.ambient?.setTheme(theme);
    } catch {
      // Ignore DOM/canvas errors
    }
  }

  private flushStudyTime(force = false): void {
    if (!this.studyTimeMode) {
      this.studyTimeAccum = 0;
      return;
    }
    const minFlush = force ? 1 : 5;
    if (this.studyTimeAccum >= minFlush) {
      const whole = Math.floor(this.studyTimeAccum);
      this.studyTimeAccum -= whole;
      addStudySeconds(this.studyTimeMode, whole);
    }
  }

  private syncModalShellVisibility(): void {
    const anyModal = this.stampModalOpen || this.rankingModalOpen;
    this.appShellEl.classList.toggle('is-modal-hidden', anyModal);
    if (anyModal) {
      this.appShellEl.setAttribute('aria-hidden', 'true');
    } else {
      this.appShellEl.removeAttribute('aria-hidden');
    }
  }

  private openStampModal(): void {
    void sound.unlockAndStartBgm();
    this.closeRankingModal();
    this.stampModalOpen = true;
    this.justStampedDay = null;
    this.newlyUnlockedThemes = [];
    this.dismissStampToast();
    this.syncModalShellVisibility();
    this.renderStampModal();
  }

  private closeStampModal(): void {
    this.stampModalOpen = false;
    this.justStampedDay = null;
    this.newlyUnlockedThemes = [];
    this.stampModalRootEl.innerHTML = '';
    this.syncModalShellVisibility();
  }

  private openRankingModal(): void {
    void sound.unlockAndStartBgm();
    this.closeStampModal();
    this.rankingModalOpen = true;
    this.syncModalShellVisibility();
    this.renderRankingModalView();
  }

  private closeRankingModal(): void {
    this.rankingModalOpen = false;
    this.rankingModalRootEl.innerHTML = '';
    this.rankingModalRootEl.onclick = null;
    this.syncModalShellVisibility();
  }

  private renderRankingModalView(): void {
    if (!this.rankingModalOpen) {
      this.rankingModalRootEl.innerHTML = '';
      return;
    }
    this.rankingModalRootEl.innerHTML = renderRankingModal(getTimeAttackRanking());
    this.rankingModalRootEl.onclick = (e) => {
      const target = e.target as HTMLElement | null;
      const actionEl = target?.closest<HTMLElement>('[data-title-action]');
      if (!actionEl) return;
      const action = actionEl.dataset.titleAction;
      if (action === 'close-ranking') {
        if (actionEl.classList.contains('modal-backdrop') && target !== actionEl) {
          return;
        }
        sound.playSfx('tap');
        this.closeRankingModal();
      } else if (action === 'play-timeattack') {
        sound.playSfx('tap');
        this.closeRankingModal();
        this.openMode('timeattack');
      }
    };
  }

  private handleStampAwarded(result: AwardStampResult): void {
    if (!result.awarded) return;
    sound.playSfx(result.newlyUnlockedThemes.length > 0 ? 'fanfare' : 'stamp');
    this.syncState();
    if (this.mode === 'home') {
      this.renderHomeHub();
    } else if (this.mode === 'records') {
      this.studyRecords.refresh();
    } else if (this.mode === 'stickerbook') {
      this.stickerBook.refresh();
    }

    if (this.stampModalOpen) {
      this.justStampedDay = result.dayInCard;
      this.newlyUnlockedThemes = result.newlyUnlockedThemes;
      this.renderStampModal();
    } else {
      this.showStampToast(result);
    }
  }

  private handleStickersUnlocked(newlyUnlockedIds: string[]): void {
    if (newlyUnlockedIds.length === 0) return;
    this.syncState();
    if (this.mode === 'home') {
      this.renderHomeHub();
    } else if (this.mode === 'records') {
      this.studyRecords.refresh();
    } else if (this.mode === 'stickerbook') {
      this.stickerBook.refresh();
    }
    stickerRewardOverlay.enqueue(newlyUnlockedIds);
  }

  private showStampToast(result: AwardStampResult): void {
    this.dismissStampToast();
    this.stampToastRootEl.innerHTML = renderStampToast(result);
    this.stampToastRootEl.onclick = (e) => {
      const target = e.target as HTMLElement | null;
      if (target?.closest('[data-toast-action="open-stamp"]')) {
        sound.playSfx('tap');
        this.openStampModal();
      }
    };
    this.stampToastTimer = window.setTimeout(() => {
      this.dismissStampToast();
    }, 5200);
  }

  private dismissStampToast(): void {
    if (this.stampToastTimer !== null) {
      window.clearTimeout(this.stampToastTimer);
      this.stampToastTimer = null;
    }
    this.stampToastRootEl.innerHTML = '';
    this.stampToastRootEl.onclick = null;
  }

  private renderStampModal(): void {
    if (!this.stampModalOpen) {
      this.stampModalRootEl.innerHTML = '';
      return;
    }
    this.stampModalRootEl.innerHTML = renderDailyStampModal({
      data: getDailyStamps(),
      justStampedDay: this.justStampedDay,
      newlyUnlockedThemes: this.newlyUnlockedThemes,
    });

    this.stampModalRootEl.onclick = (e) => {
      const target = e.target as HTMLElement | null;
      const actionEl = target?.closest<HTMLElement>('[data-stamp-action]');
      if (!actionEl) return;
      const action = actionEl.dataset.stampAction;
      if (action === 'close') {
        if (actionEl.classList.contains('modal-backdrop') && target !== actionEl) {
          return;
        }
        sound.playSfx('tap');
        this.closeStampModal();
      } else if (action === 'claim-today') {
        void sound.unlockAndStartBgm();
        awardDailyStamp('manual');
      } else if (action === 'select-theme') {
        const themeId = actionEl.dataset.themeId as ThemeId | undefined;
        if (themeId && setActiveTheme(themeId)) {
          sound.playSfx('reveal');
          this.applyTheme(themeId);
          this.syncState();
          this.renderStampModal();
        }
      }
    };
  }

  private step(dt: number): void {
    try {
      this.ambient?.step(dt);
      this.ambient?.draw();
    } catch {
      // Keep UI interactive even if decorative canvas fails
    }

    if (
      this.screen !== 'title' &&
      !document.hidden &&
      isStudyActivityMode(this.mode)
    ) {
      this.studyTimeMode = this.mode;
      this.studyTimeAccum += dt;
      if (this.studyTimeAccum >= 5) {
        this.flushStudyTime(false);
      }
    }

    this.activeController?.tick?.(dt);
  }

  private bindGlobalEvents(): void {
    const unlockOnce = () => {
      void sound.unlockAndStartBgm();
    };
    window.addEventListener('pointerdown', unlockOnce, { once: true });
    window.addEventListener('touchstart', unlockOnce, { once: true, passive: true });
    window.addEventListener('keydown', unlockOnce, { once: true });

    document.addEventListener('visibilitychange', () => {
      if (document.hidden) {
        this.flushStudyTime(true);
      }
    });
    window.addEventListener('pagehide', () => {
      this.flushStudyTime(true);
    });

    window.addEventListener('keydown', (e) => {
      if (this.stampModalOpen) {
        if (e.key === 'Escape') {
          e.preventDefault();
          sound.playSfx('tap');
          this.closeStampModal();
        }
        return;
      }
      if (this.rankingModalOpen) {
        if (e.key === 'Escape') {
          e.preventDefault();
          sound.playSfx('tap');
          this.closeRankingModal();
        }
        return;
      }
      this.activeController?.onKeyDown?.(e);
    });
  }

  private registerWindowHandle(): void {
    const handle: GameHandle = {
      state: this.buildSnapshot(),
      sim: (seconds: number) => {
        const steps = Math.max(1, Math.round(seconds * 60));
        const dt = seconds / steps;
        for (let i = 0; i < steps; i++) {
          this.step(dt);
        }
        this.flushStudyTime(true);
        this.syncState();
      },
      pause: () => {
        this.flushStudyTime(true);
        this.paused = true;
        this.syncState();
      },
      resume: () => {
        this.paused = false;
        this.lastRafTime = performance.now();
        this.syncState();
      },
      openMode: (mode: AppMode) => {
        this.openMode(mode);
      },
      startApp: () => this.startApp('home'),
      openStampModal: () => this.openStampModal(),
      previewStickerUnlock: (stickerIds?: string[]) => {
        const ids =
          stickerIds && stickerIds.length > 0
            ? stickerIds
            : ['karuta_first', 'combo_5', 'perfect_1'];
        const defs = ids
          .map((id) => getStickerById(id))
          .filter((d): d is RewardStickerDef => Boolean(d));
        if (defs.length > 0) {
          stickerRewardOverlay.showStickers(defs);
        }
      },
    };
    window.game = handle;
  }

  private buildSnapshot(): GameStateSnapshot {
    const save = getSave();
    const stamps = save.dailyStamps;
    const badges = computeStudyBadges(save);
    return {
      screen: this.screen,
      mode: this.mode,
      score: this.score,
      lives: 3,
      player: {
        studiedCount: save.studiedWordIds.length,
        karutaBest: save.karutaBestCards,
        timeAttackBest: save.timeAttackBestScore,
        combo: this.combo,
        totalStamps: stamps.totalStamps,
        stampStreak: stamps.currentStreak,
        stampedToday: hasStampedToday(),
        activeTheme: stamps.activeTheme,
        totalStudySeconds: save.studyRecord.totalStudySeconds,
        accuracyRate: getOverallAccuracy(save.studyRecord),
        unlockedBadges: badges.filter((b) => b.unlocked).length,
        stickerCount: getUnlockedStickerCount(),
        stickerTotal: REWARD_STICKERS.length,
      },
      paused: this.paused,
      muted: sound.isMuted(),
    };
  }

  private syncState(): void {
    if (window.game) {
      window.game.state = this.buildSnapshot();
    }
    this.renderNav();
  }

  startApp(initialMode: AppMode = 'home'): void {
    void sound.unlockAndStartBgm();
    this.closeRankingModal();
    this.closeStampModal();
    this.titleOverlayEl.classList.add('is-hidden');
    this.appShellEl.classList.remove('is-hidden');
    this.screen = 'playing';
    this.openMode(initialMode);
  }

  private launchBattle(opts: BattleLaunchOptions): void {
    this.openMode('karuta');
    this.karuta.configureBattle({
      rule: opts.rule,
      cpuDifficulty: opts.cpuDifficulty,
      versusFaceToFace: opts.versusFaceToFace,
      category: opts.category,
      gradeBand: opts.gradeBand,
      autoStart: opts.autoStart,
    });
  }

  openMode(nextMode: AppMode): void {
    this.flushStudyTime(true);
    this.studyTimeMode = isStudyActivityMode(nextMode) ? nextMode : null;
    this.studyTimeAccum = 0;

    sound.stopSpeech();
    celebration.dismiss();
    stickerRewardOverlay.dismiss(true);
    comboFx.clear();
    if (this.activeController) {
      this.activeController.unmount();
      this.activeController = null;
    }

    this.mode = nextMode;
    this.screen = 'playing';
    this.score = 0;
    this.combo = 0;
    this.stageEl.scrollTop = 0;

    switch (nextMode) {
      case 'home':
        this.renderHomeHub();
        break;
      case 'lesson':
        this.activeController = this.stepLesson;
        this.stepLesson.mount(this.stageEl);
        break;
      case 'battle':
        this.activeController = this.battleHub;
        this.battleHub.mount(this.stageEl);
        break;
      case 'records':
        this.activeController = this.studyRecords;
        this.studyRecords.mount(this.stageEl);
        break;
      case 'stickerbook':
        this.activeController = this.stickerBook;
        this.stickerBook.mount(this.stageEl);
        break;
      case 'encyclopedia':
        this.activeController = this.encyclopedia;
        this.encyclopedia.mount(this.stageEl);
        break;
      case 'flashcard':
        this.activeController = this.flashcard;
        this.flashcard.mount(this.stageEl);
        break;
      case 'listening':
        this.activeController = this.listening;
        this.listening.mount(this.stageEl);
        break;
      case 'karuta':
        this.activeController = this.karuta;
        this.karuta.mount(this.stageEl);
        break;
      case 'timeattack':
        this.activeController = this.timeAttack;
        this.timeAttack.mount(this.stageEl);
        break;
      case 'memory':
        this.activeController = this.memory;
        this.memory.mount(this.stageEl);
        break;
      case 'spell':
        this.activeController = this.spell;
        this.spell.mount(this.stageEl);
        break;
      case 'wordpuzzle':
        this.activeController = this.wordPuzzle;
        this.wordPuzzle.mount(this.stageEl);
        break;
      case 'writing':
        this.activeController = this.writing;
        this.writing.mount(this.stageEl);
        break;
    }

    this.syncState();
  }

  private renderNav(): void {
    const muted = sound.isMuted();
    const bgmOn = sound.isBgmEnabled();
    const stampedToday = hasStampedToday();
    const unseenStickers = getUnseenStickerIds().length;

    const tabs: { id: AppMode; label: string; kind?: 'lesson' | 'battle' }[] = [
      { id: 'home', label: 'ホーム' },
      { id: 'lesson', label: '🌟 レッスン', kind: 'lesson' },
      { id: 'battle', label: '⚔️ 対戦', kind: 'battle' },
      { id: 'encyclopedia', label: 'カード図鑑' },
      { id: 'flashcard', label: '暗記カード' },
      { id: 'listening', label: 'リスニング' },
      { id: 'karuta', label: '英語かるた' },
      { id: 'timeattack', label: 'タイムアタック' },
      { id: 'memory', label: '神経衰弱' },
      { id: 'spell', label: 'スペル' },
      { id: 'wordpuzzle', label: 'ワードパズル' },
      { id: 'writing', label: '書く練習' },
    ];

    this.navEl.innerHTML = `
      <div class="nav-brand" data-nav="home">
        <span class="nav-logo-mark">Aa</span>
        <span class="nav-title">英単語カードマスター</span>
      </div>

      <nav class="nav-tabs" aria-label="学習モード">
        ${tabs
          .map(
            (t) =>
              `<button type="button" class="nav-tab ${t.kind ? `is-${t.kind}` : ''} ${this.mode === t.id ? 'is-active' : ''}" data-nav="${t.id}">${t.label}</button>`
          )
          .join('')}
      </nav>

      <div class="nav-audio-controls">
        <button type="button" class="nav-icon-btn nav-stickerbook-btn ${this.mode === 'stickerbook' ? 'is-active' : ''} ${unseenStickers > 0 ? 'has-notify' : ''}" data-nav="stickerbook" aria-label="ごほうび帳" title="ごほうび帳">
          <span aria-hidden="true">📒</span>
          <span>ごほうび帳</span>
          ${unseenStickers > 0 ? `<span class="stamp-notify-dot" aria-hidden="true"></span>` : ''}
        </button>
        <button type="button" class="nav-icon-btn nav-records-btn ${this.mode === 'records' ? 'is-active' : ''}" data-nav="records" aria-label="学習のきろく" title="学習のきろく">
          <span aria-hidden="true">📊</span>
          <span>きろく</span>
        </button>
        <button type="button" class="nav-icon-btn nav-stamp-btn ${!stampedToday ? 'has-notify' : ''}" data-nav-stamp="open" aria-label="デイリーログインスタンプ" title="デイリーログインスタンプ">
          <span aria-hidden="true">📅</span>
          <span>スタンプ</span>
          ${!stampedToday ? `<span class="stamp-notify-dot" aria-hidden="true"></span>` : ''}
        </button>
        <button type="button" class="nav-icon-btn ${bgmOn && !muted ? 'is-on' : ''}" data-audio="bgm" aria-label="BGM切り替え" title="BGMオン/オフ">
          <svg viewBox="0 0 24 24" width="15" height="15" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"><path d="M9 18V5l12-2v13"/><circle cx="6" cy="18" r="3"/><circle cx="18" cy="16" r="3"/></svg>
          <span>BGM</span>
        </button>
        <button type="button" class="nav-icon-btn ${!muted ? 'is-on' : ''}" data-audio="mute" aria-label="ミュート切り替え" title="音声オン/オフ">
          ${
            muted
              ? `<svg viewBox="0 0 24 24" width="15" height="15" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"><polygon points="11 5 6 9 2 9 2 15 6 15 11 19 11 5"/><line x1="23" y1="9" x2="17" y2="15"/><line x1="17" y1="9" x2="23" y2="15"/></svg><span>消音</span>`
              : `<svg viewBox="0 0 24 24" width="15" height="15" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"><polygon points="11 5 6 9 2 9 2 15 6 15 11 19 11 5"/><path d="M15.54 8.46a5 5 0 0 1 0 7.07"/></svg><span>音あり</span>`
          }
        </button>
      </div>
    `;

    try {
      const tabsEl = this.navEl.querySelector<HTMLElement>('.nav-tabs');
      const activeTab = this.navEl.querySelector<HTMLElement>('.nav-tab.is-active');
      if (tabsEl && activeTab) {
        const left = activeTab.offsetLeft - tabsEl.offsetLeft;
        const right = left + activeTab.offsetWidth;
        if (left < tabsEl.scrollLeft) {
          tabsEl.scrollLeft = Math.max(0, left - 8);
        } else if (right > tabsEl.scrollLeft + tabsEl.clientWidth) {
          tabsEl.scrollLeft = right - tabsEl.clientWidth + 8;
        }
      }
    } catch {
      // Ignore layout scroll issues on restricted browsers
    }

    this.navEl.onclick = (e) => {
      const target = e.target as HTMLElement | null;
      const stampBtn = target?.closest<HTMLElement>('[data-nav-stamp]');
      if (stampBtn) {
        sound.playSfx('tap');
        this.openStampModal();
        return;
      }
      const navBtn = target?.closest<HTMLElement>('[data-nav]');
      if (navBtn) {
        const next = navBtn.dataset.nav as AppMode;
        if (next) {
          sound.playSfx('tap');
          this.openMode(next);
        }
        return;
      }
      const audioBtn = target?.closest<HTMLElement>('[data-audio]');
      if (audioBtn) {
        const kind = audioBtn.dataset.audio;
        if (kind === 'mute') {
          const nowMuted = sound.toggleMute();
          updateSave((d) => {
            d.muted = nowMuted;
          });
          if (!nowMuted) sound.playSfx('tap');
          this.syncState();
        } else if (kind === 'bgm') {
          const nextBgm = !sound.isBgmEnabled();
          sound.setBgmEnabled(nextBgm);
          updateSave((d) => {
            d.bgmEnabled = nextBgm;
          });
          sound.playSfx('tap');
          this.syncState();
        }
      }
    };
  }

  private renderHomeHub(): void {
    const save = getSave();
    const stamps = save.dailyStamps;
    const stampedToday = hasStampedToday();
    const stickerCount = getUnlockedStickerCount();
    const unseenStickers = getUnseenStickerIds().length;
    const homeGuide = getCharacterForMode('home');
    const battleGuide = getCharacterForMode('battle');
    const studyDuration = formatStudyDurationJa(save.studyRecord.totalStudySeconds);
    const lessonLv = getLessonLevel(save.lessonTotalXp || 0);

    const modes: {
      id: AppMode;
      title: string;
      subtitle: string;
      badge: string;
      charId: string;
      accent: string;
      bg: string;
    }[] = [
      {
        id: 'encyclopedia',
        title: 'カード図鑑',
        subtitle: `${CATEGORIES.length}カテゴリ・${WORDS.length}語を一覧で確認。発音と4線つづり（答えあり／ヒント／なし）を練習しよう。`,
        badge: `学習済み ${save.studiedWordIds.length}/${WORDS.length}`,
        charId: 'char_1',
        accent: '#0F766E',
        bg: '#E6F7F5',
      },
      {
        id: 'flashcard',
        title: '暗記カードテスト',
        subtitle: 'じぶんのペースでカードをめくって確認！「わかる」「もういちど」で仕分けて苦手な単語を復習しよう。',
        badge:
          save.flashcardBestKnown > 0
            ? `さいこう ${save.flashcardBestKnown}まい`
            : 'じぶんのペースで復習',
        charId: 'char_1',
        accent: '#7C3AED',
        bg: '#F3E8FF',
      },
      {
        id: 'listening',
        title: 'リスニングクイズ',
        subtitle: 'ネイティブ音声を聴いて、4まいのイラストカードから正しい答えを選ぼう！全10もんに挑戦。',
        badge: save.listeningBestScore > 0 ? `ベスト ${save.listeningBestScore}てん` : '全10もんクイズ',
        charId: 'char_5',
        accent: '#0D9488',
        bg: '#CCFBF1',
      },
      {
        id: 'timeattack',
        title: 'タイムアタック',
        subtitle: '60秒スピード勝負！イラストと日本語・発音を見て、4択の英単語カードを次々と答えよう！ランキング機能つき。',
        badge:
          save.timeAttackBestScore > 0
            ? `🏆 1位 ${save.timeAttackBestScore.toLocaleString()}てん`
            : '60秒ランキング挑戦',
        charId: 'char_3',
        accent: '#BE123C',
        bg: '#FFE4E6',
      },
      {
        id: 'karuta',
        title: '英語かるた',
        subtitle: 'タイムアタック・CPUスピード対戦・2人対戦・サバイバルの4つのルールで英単語かるたに挑戦！',
        badge: `自己ベスト ${save.karutaBestCards}まい`,
        charId: 'char_3',
        accent: '#EA580C',
        bg: '#FFF1E6',
      },
      {
        id: 'memory',
        title: '神経衰弱',
        subtitle: '英単語カードと日本語訳カードのペアさがし！ペアがそろうと発音が再生されるよ。',
        badge: save.memoryBestTurns6 ? `ベスト ${save.memoryBestTurns6}手` : 'ペアさがし',
        charId: 'char_2',
        accent: '#B45309',
        bg: '#FEF7E0',
      },
      {
        id: 'spell',
        title: 'スペルチャレンジ',
        subtitle: 'イラストと日本語を見て、文字タイルを4線にならべて英単語のつづりを完成させよう。',
        badge: `連続正解 ${save.spellBestStreak}もん`,
        charId: 'char_4',
        accent: '#1D4ED8',
        bg: '#EBF3FF',
      },
      {
        id: 'wordpuzzle',
        title: 'ワードパズル',
        subtitle: '覚えた英単語のアルファベットを楽しくならびかえ！ヒントやゆっくり発音もつかえるよ。',
        badge:
          save.wordPuzzleBestScore > 0
            ? `ベスト ${save.wordPuzzleBestScore}てん`
            : 'アルファベット並び替え',
        charId: 'char_4',
        accent: '#15803D',
        bg: '#DCFCE7',
      },
      {
        id: 'writing',
        title: '書く練習',
        subtitle: '4線ノートに指やペンでなぞって練習！赤いベースラインを意識してていねいに書こう。',
        badge: '4線なぞり書き',
        charId: 'char_6',
        accent: '#4338CA',
        bg: '#EEF0FF',
      },
    ];

    this.stageEl.innerHTML = `
      <section class="mode-view home-view">
        <div class="home-featured-grid">
          <div class="home-main-lesson-card">
            <div class="home-main-lesson-top">
              <div class="home-main-lesson-badges">
                <span class="home-lesson-pill">🌟 メイン・おすすめ</span>
                <span class="home-lesson-lv">Lv.${lessonLv.level} ・ ${save.lessonTotalXp || 0} XP</span>
              </div>
              <div class="home-main-lesson-body">
                <div class="home-main-lesson-text">
                  <h2 class="home-main-lesson-title">きょうのステップレッスン</h2>
                  <p class="home-main-lesson-desc">えらばれた3つの単語を、リスニング・かるた・スペル・4線なぞりの4つの形で出題！ランダム順の全12もんをクリアしよう！</p>
                  <div class="home-lesson-flow">
                    <span>🎧 リスニング</span>
                    <span>▶</span>
                    <span>🃏 かるた</span>
                    <span>▶</span>
                    <span>🔤 スペル</span>
                    <span>▶</span>
                    <span>✏️ 4線なぞり</span>
                  </div>
                </div>
                <img class="home-main-lesson-char" src="${homeGuide.image}" alt="${homeGuide.nameJa}" />
              </div>
              <div class="home-lesson-xp-bar">
                <div class="home-lesson-xp-fill" style="width:${lessonLv.percent}%"></div>
              </div>
            </div>
            <div class="home-main-lesson-actions">
              <button type="button" class="btn-home-lesson-start" data-home-action="start-lesson">
                🌟 レッスンをはじめる ▶
              </button>
              <button type="button" class="btn-home-lesson-setup" data-open-mode="lesson">
                カテゴリ・学年をえらぶ
              </button>
            </div>
          </div>

          <div class="home-battle-card">
            <div class="home-battle-top">
              <span class="home-battle-pill">⚔️ 対戦モード（たいせん）</span>
              <div class="home-battle-head">
                <div>
                  <h3 class="home-battle-title">スピード対戦アリーナ</h3>
                  <p class="home-battle-desc">CPUとの早押しバトルや、1台で友だち・家族とあそべる2人対戦（対面モード対応）にすぐ挑戦！</p>
                </div>
                <img class="home-battle-char" src="${battleGuide.image}" alt="${battleGuide.nameJa}" />
              </div>
            </div>
            <div class="home-battle-actions">
              <button type="button" class="btn-home-battle-cpu" data-home-action="battle-cpu">
                🤖 CPU対戦
              </button>
              <button type="button" class="btn-home-battle-vs" data-home-action="battle-versus">
                🆚 2人対戦
              </button>
              <button type="button" class="btn-home-battle-lobby" data-open-mode="battle">
                対戦ロビー ▶
              </button>
            </div>
          </div>
        </div>

        <div class="home-utility-bar">
          <div class="home-stats-strip">
            <div class="home-stat-chip">
              <span>おぼえた単語</span>
              <strong>${save.studiedWordIds.length} / ${WORDS.length}語</strong>
            </div>
            <div class="home-stat-chip">
              <span>学習時間</span>
              <strong>${studyDuration}</strong>
            </div>
            <button type="button" class="btn-stickerbook-home ${unseenStickers > 0 ? 'has-notify' : ''}" data-open-mode="stickerbook">
              <span aria-hidden="true">📒</span>
              <span>ごほうび帳（${stickerCount}/${REWARD_STICKERS.length}）</span>
              ${unseenStickers > 0 ? `<span class="sticker-new-pill">NEW!</span>` : ''}
            </button>
            <button type="button" class="btn-records-home" data-open-mode="records">
              <span aria-hidden="true">📊</span>
              <span>学習のきろく</span>
            </button>
            <button type="button" class="btn-stamp-home ${!stampedToday ? 'has-notify' : ''}" data-home-stamp="open">
              <span aria-hidden="true">📅</span>
              <span>スタンプ（${stamps.totalStamps}こ）</span>
              ${!stampedToday ? `<span class="stamp-notify-pill">きょう分あり!</span>` : `<span class="stamp-done-pill">本日済</span>`}
            </button>
            <button type="button" class="btn-ranking-home" data-home-ranking="open">
              <span aria-hidden="true">🏆</span>
              <span>ランキング</span>
            </button>
            <button type="button" class="btn-speak-mini" data-home-speak="hello">
              ${SPEAKER_ICON_SVG}
              <span>Hello!</span>
            </button>
          </div>
        </div>

        <div class="home-section-heading">
          <h3>🎮 じぶんのすきなミニゲームをえらぶ</h3>
          <span>カード図鑑や各種ミニゲームもいつでもあそべるよ</span>
        </div>

        <div class="home-modes-grid">
          ${modes
            .map((m) => {
              const char = CHARACTERS.find((c) => c.id === m.charId) || CHARACTERS[0];
              return `
                <button type="button" class="mode-tile" data-open-mode="${m.id}" style="--tile-accent:${m.accent}; --tile-bg:${m.bg}">
                  <div class="mode-tile-top">
                    <span class="mode-tile-badge">${m.badge}</span>
                  </div>
                  <div class="mode-tile-main">
                    <div class="mode-tile-text">
                      <h3 class="mode-tile-title">${m.title}</h3>
                      <p class="mode-tile-desc">${m.subtitle}</p>
                    </div>
                    <img class="mode-tile-char" src="${char.image}" alt="${char.nameJa}" />
                  </div>
                  <div class="mode-tile-cta">あそぶ・まなぶ ▶</div>
                </button>
              `;
            })
            .join('')}
        </div>
      </section>
    `;

    this.stageEl.onclick = (e) => {
      const target = e.target as HTMLElement | null;
      const homeAction = target?.closest<HTMLElement>('[data-home-action]');
      if (homeAction) {
        const act = homeAction.dataset.homeAction;
        if (act === 'start-lesson') {
          sound.playSfx('tap');
          this.openMode('lesson');
          this.stepLesson.startImmediate();
          return;
        }
        if (act === 'battle-cpu') {
          sound.playSfx('tap');
          this.launchBattle({
            rule: 'cpu',
            cpuDifficulty: 'normal',
            category: 'all',
            gradeBand: 'all',
            autoStart: true,
          });
          return;
        }
        if (act === 'battle-versus') {
          sound.playSfx('tap');
          this.launchBattle({
            rule: 'versus',
            versusFaceToFace: false,
            category: 'all',
            gradeBand: 'all',
            autoStart: true,
          });
          return;
        }
      }
      const stampBtn = target?.closest<HTMLElement>('[data-home-stamp]');
      if (stampBtn) {
        sound.playSfx('tap');
        this.openStampModal();
        return;
      }
      const rankBtn = target?.closest<HTMLElement>('[data-home-ranking]');
      if (rankBtn) {
        sound.playSfx('tap');
        this.openRankingModal();
        return;
      }
      const speakBtn = target?.closest<HTMLElement>('[data-home-speak]');
      if (speakBtn) {
        sound.speakWord(speakBtn.dataset.homeSpeak || 'hello', { triggerEl: speakBtn });
        return;
      }
      const modeBtn = target?.closest<HTMLElement>('[data-open-mode]');
      if (modeBtn) {
        const next = modeBtn.dataset.openMode as AppMode;
        if (next) {
          sound.playSfx('tap');
          this.openMode(next);
        }
      }
    };
  }
}

let appBooted = false;
function bootApp(): void {
  if (appBooted) return;
  appBooted = true;
  try {
    const app = new EnglishWordsCardApp();
    app.boot();
  } catch (err) {
    console.error('Failed to boot EnglishWordsCardApp:', err);
  }
}

if (document.readyState === 'loading') {
  window.addEventListener('DOMContentLoaded', bootApp, { once: true });
} else {
  bootApp();
}

