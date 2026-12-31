import { createAudio, type AudioManager } from '../localAudio';

export type SfxName =
  | 'tap'
  | 'flip'
  | 'correct'
  | 'wrong'
  | 'combo'
  | 'clear'
  | 'reveal'
  | 'fanfare'
  | 'stamp'
  | 'sticker';

export interface SpeakOptions {
  rate?: number;
  delayMs?: number;
  triggerEl?: HTMLElement | null;
}

const NOVELTY_VOICE_RE =
  /albert|bad news|bahh|bells|boing|bubbles|cellos|fred|good news|jester|junior|organ|ralph|superstar|trinoids|whisper|wobble|zarvox|espeak/i;

function scoreEnglishVoice(v: SpeechSynthesisVoice): number {
  const lang = (v.lang || '').toLowerCase().replace('_', '-');
  if (!lang.startsWith('en')) return -1;

  const name = v.name || '';
  if (NOVELTY_VOICE_RE.test(name)) return 1;

  let score = 10;

  // Prefer natural US / UK native English accents for elementary learners
  if (lang === 'en-us') score += 40;
  else if (lang === 'en-gb') score += 34;
  else if (lang === 'en-au' || lang === 'en-ca') score += 24;
  else score += 12;

  // High-quality Apple / Google / Microsoft neural & enhanced voices
  if (/premium|enhanced|natural|neural|siri/i.test(name)) score += 35;
  if (/google us english|google uk english/i.test(name)) score += 32;
  if (/\b(samantha|daniel|karen|ava|allison|nicky|alex|moira|aria|jenny|guy|ana|sonia|ryan)\b/i.test(name)) {
    score += 26;
  }

  // Cloud/neural voices in Chromium/Edge are typically higher quality than local fallback
  if (v.localService === false) score += 8;
  if (v.default) score += 4;

  return score;
}

class SoundManager {
  private audio: AudioManager;
  private bgmLoaded = false;
  private bgmEnabled = true;
  private unlocked = false;
  private speechUnlocked = false;
  private preferredVoice: SpeechSynthesisVoice | null = null;
  private speechAvailable = false;
  private activeUtterance: SpeechSynthesisUtterance | null = null;
  private speakDelayTimer: number | null = null;
  private speakIndicatorTimer: number | null = null;
  private activeSpeakEls = new Set<HTMLElement>();

  constructor() {
    this.audio = createAudio({
      bgmVolume: 0.24,
      sfxVolume: 0.58,
      muteStorageKey: 'ewc_muted',
      defaultSfxMinGapMs: 30,
    });
    this.initSpeech();
  }

  private initSpeech(): void {
    if (typeof window === 'undefined' || !('speechSynthesis' in window)) {
      this.speechAvailable = false;
      return;
    }
    this.speechAvailable = true;
    const pickVoice = () => this.refreshPreferredVoice();
    pickVoice();
    try {
      window.speechSynthesis.addEventListener?.('voiceschanged', pickVoice);
      if ('onvoiceschanged' in window.speechSynthesis && !window.speechSynthesis.onvoiceschanged) {
        window.speechSynthesis.onvoiceschanged = pickVoice;
      }
    } catch {
      // Ignore voice listener issues in restricted environments
    }
  }

  private refreshPreferredVoice(): void {
    if (!this.speechAvailable) return;
    try {
      const voices = window.speechSynthesis.getVoices();
      if (!voices || voices.length === 0) return;

      let best: SpeechSynthesisVoice | null = null;
      let bestScore = -1;
      for (const v of voices) {
        const s = scoreEnglishVoice(v);
        if (s > bestScore) {
          bestScore = s;
          best = v;
        }
      }
      if (best) {
        this.preferredVoice = best;
      }
    } catch {
      // Ignore voice enumeration errors in restricted sandboxes
    }
  }

  /**
   * Unlock both Web Audio API and Web Speech API on the first user gesture
   * for reliable Safari / iOS / mobile playback.
   */
  async unlockAndStartBgm(): Promise<void> {
    if (!this.unlocked) {
      this.unlocked = true;
      try {
        await this.audio.unlock();
      } catch {
        // Ignore
      }
    }

    if (!this.speechUnlocked && this.speechAvailable) {
      this.speechUnlocked = true;
      this.refreshPreferredVoice();
      try {
        // Silent primer utterance unlocks iOS Safari speechSynthesis queue
        if (window.speechSynthesis.paused) {
          window.speechSynthesis.resume();
        }
        const primer = new SpeechSynthesisUtterance('');
        primer.volume = 0;
        primer.lang = this.preferredVoice?.lang || 'en-US';
        window.speechSynthesis.speak(primer);
      } catch {
        // Ignore
      }
    }

    if (!this.bgmLoaded) {
      this.bgmLoaded = true;
      try {
        await this.audio.load({ bgm: 'assets/audio/bgm.mp3' });
      } catch {
        // Ignore
      }
    }
    if (this.bgmEnabled && !this.audio.isMuted()) {
      try {
        this.audio.playBgm('bgm', { loop: true, volume: 0.24, fadeMs: 600 });
      } catch {
        // Ignore
      }
    }
  }

  setMuted(muted: boolean): void {
    this.audio.setMuted(muted);
    if (muted) {
      this.stopSpeech();
    } else if (this.unlocked && this.bgmEnabled && this.bgmLoaded) {
      try {
        this.audio.playBgm('bgm', { loop: true, volume: 0.24, fadeMs: 300 });
      } catch {
        // Ignore
      }
    }
  }

  isMuted(): boolean {
    return this.audio.isMuted();
  }

  toggleMute(): boolean {
    const next = !this.audio.isMuted();
    this.setMuted(next);
    return next;
  }

  setBgmEnabled(enabled: boolean): void {
    this.bgmEnabled = enabled;
    if (!enabled) {
      this.audio.stopBgm(250);
    } else if (this.unlocked && !this.audio.isMuted() && this.bgmLoaded) {
      this.audio.playBgm('bgm', { loop: true, volume: 0.24, fadeMs: 400 });
    }
  }

  isBgmEnabled(): boolean {
    return this.bgmEnabled;
  }

  getActiveVoiceName(): string {
    return this.preferredVoice?.name || '';
  }

  /**
   * Cancel any in-flight or queued English TTS utterance and clear visual indicators.
   */
  stopSpeech(): void {
    if (this.speakDelayTimer !== null) {
      window.clearTimeout(this.speakDelayTimer);
      this.speakDelayTimer = null;
    }
    this.clearSpeakingVisuals();
    this.activeUtterance = null;
    this.duckBgm(false);
    if (this.speechAvailable) {
      try {
        window.speechSynthesis.cancel();
      } catch {
        // Ignore
      }
    }
  }

  private setSpeakingVisuals(triggerEl?: HTMLElement | null, durationMs = 1100): void {
    this.clearSpeakingVisuals();
    if (triggerEl && triggerEl.isConnected) {
      triggerEl.classList.add('is-speaking');
      this.activeSpeakEls.add(triggerEl);
    }
    this.speakIndicatorTimer = window.setTimeout(() => {
      this.clearSpeakingVisuals();
    }, durationMs);
  }

  private clearSpeakingVisuals(): void {
    if (this.speakIndicatorTimer !== null) {
      window.clearTimeout(this.speakIndicatorTimer);
      this.speakIndicatorTimer = null;
    }
    this.activeSpeakEls.forEach((el) => {
      try {
        el.classList.remove('is-speaking');
      } catch {
        // Ignore
      }
    });
    this.activeSpeakEls.clear();
  }

  private duckBgm(duck: boolean): void {
    const ctx = this.audio.context;
    const bgmGain = this.audio.bgmGain;
    if (!ctx || !bgmGain) return;
    try {
      const target = duck ? 0.08 : 0.24;
      bgmGain.gain.cancelScheduledValues(ctx.currentTime);
      bgmGain.gain.setTargetAtTime(target, ctx.currentTime, 0.06);
    } catch {
      // Ignore
    }
  }

  /**
   * Speak an English word cleanly using Web Speech API (en-US / en-GB).
   * Supports optional delay (to avoid clashing with SFX chimes) and visual button pulse.
   */
  speakWord(word: string, rateOrOpts: number | SpeakOptions = 0.88): void {
    const opts: SpeakOptions =
      typeof rateOrOpts === 'number' ? { rate: rateOrOpts } : rateOrOpts;
    const rate = opts.rate ?? 0.88;
    const delayMs = opts.delayMs ?? 0;
    const triggerEl = opts.triggerEl ?? null;

    if (this.audio.isMuted()) return;
    const cleanWord = word.trim();
    if (!cleanWord) return;

    // Cancel any previous pending or active speech cleanly
    if (this.speakDelayTimer !== null) {
      window.clearTimeout(this.speakDelayTimer);
      this.speakDelayTimer = null;
    }

    const fallbackDurationMs = Math.max(950, Math.min(2400, cleanWord.length * 145 + 450));

    const executeSpeak = () => {
      this.speakDelayTimer = null;
      if (this.audio.isMuted()) return;

      this.setSpeakingVisuals(triggerEl, fallbackDurationMs);

      if (!this.speechAvailable) {
        this.playSfx('tap');
        return;
      }

      if (!this.preferredVoice) {
        this.refreshPreferredVoice();
      }

      try {
        window.speechSynthesis.cancel();
        if (window.speechSynthesis.paused) {
          window.speechSynthesis.resume();
        }

        const utter = new SpeechSynthesisUtterance(cleanWord);
        utter.lang = this.preferredVoice?.lang || 'en-US';
        if (this.preferredVoice) {
          utter.voice = this.preferredVoice;
        }
        utter.rate = rate;
        utter.pitch = 1.02;
        utter.volume = 1.0;

        utter.onstart = () => {
          this.duckBgm(true);
          this.setSpeakingVisuals(triggerEl, Math.max(fallbackDurationMs, 2200));
        };
        const finish = () => {
          if (this.activeUtterance === utter) {
            this.activeUtterance = null;
            this.duckBgm(false);
            this.clearSpeakingVisuals();
          }
        };
        utter.onend = finish;
        utter.onerror = finish;

        this.activeUtterance = utter;
        window.speechSynthesis.speak(utter);
      } catch {
        this.duckBgm(false);
        this.playSfx('tap');
      }
    };

    if (delayMs > 0) {
      this.setSpeakingVisuals(triggerEl, delayMs + fallbackDurationMs);
      this.speakDelayTimer = window.setTimeout(executeSpeak, delayMs);
    } else {
      executeSpeak();
    }
  }

  /**
   * Synthesize fun, kid-friendly sound effects on the shared Web Audio API AudioContext.
   */
  playSfx(name: SfxName): void {
    if (this.audio.isMuted()) return;
    const ctx = this.audio.context;
    const dest = this.audio.sfxGain;
    if (!ctx || !dest) return;

    if (ctx.state === 'suspended') {
      ctx.resume().catch(() => {
        // Ignore if blocked before gesture
      });
    }

    const now = ctx.currentTime;
    try {
      switch (name) {
        case 'tap':
          // Crisp, light wooden pop
          this.tone(ctx, dest, 560, 720, now, 0.05, 'sine', 0.14);
          break;

        case 'flip':
          // Airy card-flip sweep
          this.tone(ctx, dest, 330, 580, now, 0.085, 'triangle', 0.15);
          this.tone(ctx, dest, 520, 680, now + 0.03, 0.06, 'sine', 0.09);
          break;

        case 'reveal':
          // Gentle rising chime
          this.tone(ctx, dest, 523.25, 659.25, now, 0.09, 'sine', 0.17);
          this.tone(ctx, dest, 659.25, 783.99, now + 0.06, 0.12, 'sine', 0.16);
          break;

        case 'correct':
          // Bright, cheerful kid-friendly marimba/bell chime (C5 -> E5 -> G5 -> C6)
          this.tone(ctx, dest, 523.25, 523.25, now, 0.11, 'triangle', 0.22);
          this.tone(ctx, dest, 659.25, 659.25, now + 0.065, 0.12, 'triangle', 0.24);
          this.tone(ctx, dest, 783.99, 783.99, now + 0.13, 0.16, 'sine', 0.24);
          this.tone(ctx, dest, 1046.5, 1046.5, now + 0.19, 0.24, 'sine', 0.19);
          break;

        case 'combo':
          // Sparkling combo arpeggio (D5 -> F#5 -> A5 -> D6 -> F#6)
          this.tone(ctx, dest, 587.33, 587.33, now, 0.08, 'triangle', 0.22);
          this.tone(ctx, dest, 739.99, 739.99, now + 0.055, 0.09, 'triangle', 0.23);
          this.tone(ctx, dest, 880.0, 880.0, now + 0.11, 0.11, 'sine', 0.24);
          this.tone(ctx, dest, 1174.66, 1174.66, now + 0.165, 0.22, 'sine', 0.22);
          this.tone(ctx, dest, 1479.98, 1479.98, now + 0.21, 0.2, 'sine', 0.12);
          break;

        case 'wrong':
          // Gentle, playful soft "boop-boop" (warm, never harsh)
          this.tone(ctx, dest, 330, 260, now, 0.11, 'sine', 0.18);
          this.tone(ctx, dest, 255, 196, now + 0.11, 0.16, 'triangle', 0.17);
          break;

        case 'clear': {
          // Happy round-clear jingle
          const notes = [523.25, 659.25, 783.99, 1046.5];
          notes.forEach((freq, i) => {
            this.tone(ctx, dest, freq, freq, now + i * 0.085, 0.24, 'triangle', 0.22);
            this.tone(ctx, dest, freq * 2, freq * 2, now + i * 0.085, 0.16, 'sine', 0.07);
          });
          break;
        }

        case 'fanfare': {
          // Celebratory victory fanfare for Perfect Clear + fireworks!
          const melody: [number, number, number][] = [
            [523.25, 0.0, 0.13], // C5
            [659.25, 0.11, 0.13], // E5
            [783.99, 0.22, 0.13], // G5
            [1046.5, 0.34, 0.22], // C6
            [880.0, 0.52, 0.14], // A5
            [987.77, 0.64, 0.14], // B5
            [1046.5, 0.77, 0.52], // C6 triumphant hold
          ];
          for (const [freq, offset, dur] of melody) {
            this.tone(ctx, dest, freq, freq, now + offset, dur, 'triangle', 0.24);
            this.tone(ctx, dest, freq * 2, freq * 2, now + offset, dur * 0.85, 'sine', 0.08);
          }
          // Warm final major chord backing
          const chord = [523.25, 659.25, 783.99, 1318.51];
          for (const freq of chord) {
            this.tone(ctx, dest, freq, freq, now + 0.77, 0.56, 'sine', 0.12);
          }
          // Subtle festive firework sparkle pops
          this.tone(ctx, dest, 1600, 2200, now + 0.36, 0.07, 'sine', 0.08);
          this.tone(ctx, dest, 1800, 2500, now + 0.82, 0.09, 'sine', 0.09);
          break;
        }

        case 'stamp': {
          // Tactile rubber-stamp "pon!" thump followed by a bright celebratory chime
          this.tone(ctx, dest, 220, 92, now, 0.085, 'sine', 0.28);
          this.tone(ctx, dest, 380, 180, now, 0.05, 'triangle', 0.16);
          this.tone(ctx, dest, 587.33, 587.33, now + 0.07, 0.11, 'triangle', 0.21);
          this.tone(ctx, dest, 880.0, 880.0, now + 0.13, 0.14, 'sine', 0.23);
          this.tone(ctx, dest, 1174.66, 1174.66, now + 0.19, 0.24, 'sine', 0.21);
          this.tone(ctx, dest, 1760.0, 2093.0, now + 0.24, 0.12, 'sine', 0.09);
          break;
        }

        case 'sticker': {
          // Bouncy sticker "peta!" pop + sparkling celesta celebration arpeggio
          this.tone(ctx, dest, 280, 560, now, 0.065, 'sine', 0.24);
          this.tone(ctx, dest, 523.25, 523.25, now + 0.06, 0.12, 'triangle', 0.21);
          this.tone(ctx, dest, 659.25, 659.25, now + 0.115, 0.13, 'triangle', 0.22);
          this.tone(ctx, dest, 783.99, 783.99, now + 0.17, 0.15, 'sine', 0.23);
          this.tone(ctx, dest, 1046.5, 1046.5, now + 0.23, 0.26, 'sine', 0.22);
          this.tone(ctx, dest, 1318.51, 1567.98, now + 0.29, 0.24, 'sine', 0.14);
          this.tone(ctx, dest, 2093.0, 2637.0, now + 0.34, 0.12, 'sine', 0.08);
          break;
        }
      }
    } catch {
      // Ignore WebAudio scheduling errors
    }
  }

  /**
   * Play a correct chime that rises in pitch with consecutive combos and adds
   * extra celebratory sparkle harmonics at milestones (3, 5, 10, ...).
   */
  playComboSfx(combo: number): void {
    if (combo <= 1) {
      this.playSfx('correct');
      return;
    }
    if (this.audio.isMuted()) return;
    const ctx = this.audio.context;
    const dest = this.audio.sfxGain;
    if (!ctx || !dest) return;

    if (ctx.state === 'suspended') {
      ctx.resume().catch(() => {});
    }

    const now = ctx.currentTime;
    // Gentle musical pitch rise: +1 semitone per combo step, capped at +7 (perfect fifth)
    const semitones = Math.min(7, combo - 1);
    const ratio = Math.pow(2, semitones / 12);
    const isMajorMilestone = combo === 3 || combo === 5 || combo === 10 || (combo > 10 && combo % 5 === 0);

    try {
      // Bright rising arpeggio
      const baseNotes = [523.25, 659.25, 783.99, 1046.5];
      baseNotes.forEach((f, idx) => {
        const freq = f * ratio;
        this.tone(ctx, dest, freq, freq, now + idx * 0.055, idx === 3 ? 0.24 : 0.11, idx < 2 ? 'triangle' : 'sine', 0.21);
      });

      // Milestone extra celebratory chime + sparkle overtones
      if (isMajorMilestone) {
        const highNote = 1318.51 * ratio;
        const superNote = 1567.98 * ratio;
        this.tone(ctx, dest, highNote, highNote, now + 0.21, 0.22, 'sine', 0.18);
        this.tone(ctx, dest, superNote, superNote, now + 0.27, 0.26, 'sine', 0.15);
        this.tone(ctx, dest, 1800, 2400, now + 0.24, 0.09, 'sine', 0.08);
      }
    } catch {
      // Ignore WebAudio scheduling errors
    }
  }

  private tone(
    ctx: AudioContext,
    dest: AudioNode,
    startFreq: number,
    endFreq: number,
    startTime: number,
    duration: number,
    type: OscillatorType,
    peakGain: number
  ): void {
    const osc = ctx.createOscillator();
    const gain = ctx.createGain();
    osc.type = type;
    osc.frequency.setValueAtTime(startFreq, startTime);
    if (startFreq !== endFreq) {
      osc.frequency.exponentialRampToValueAtTime(Math.max(40, endFreq), startTime + duration);
    }
    gain.gain.setValueAtTime(0.0001, startTime);
    gain.gain.linearRampToValueAtTime(peakGain, startTime + 0.012);
    gain.gain.exponentialRampToValueAtTime(0.0001, startTime + duration);

    osc.connect(gain);
    gain.connect(dest);
    osc.start(startTime);
    osc.stop(startTime + duration + 0.025);
  }
}

export const sound = new SoundManager();
