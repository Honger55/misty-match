import type { SoundPackId } from './soundPackDefs';

export type SfxName =
  | 'matchPop'
  | 'badTap'
  | 'rowClear'
  | 'levelComplete'
  | 'coinCollect'
  | 'chestOpen'
  | 'spinTick'
  | 'boosterUse';

interface ToneStep {
  freq: number;
  type: OscillatorType;
  start: number; // seconds from sfx start
  duration: number;
  gain?: number;
}

type SfxRecipe = ToneStep[] | { noise: true; duration: number; filterFreq: number; gain?: number };

const ARCADE_SFX: Record<SfxName, SfxRecipe> = {
  matchPop: [{ freq: 880, type: 'square', start: 0, duration: 0.08, gain: 0.5 }, { freq: 1320, type: 'square', start: 0.05, duration: 0.08, gain: 0.4 }],
  badTap: { noise: true, duration: 0.12, filterFreq: 250, gain: 0.4 },
  rowClear: [
    { freq: 523, type: 'sawtooth', start: 0, duration: 0.07, gain: 0.35 },
    { freq: 659, type: 'sawtooth', start: 0.06, duration: 0.07, gain: 0.35 },
    { freq: 784, type: 'sawtooth', start: 0.12, duration: 0.1, gain: 0.35 },
  ],
  levelComplete: [
    { freq: 523, type: 'square', start: 0, duration: 0.12, gain: 0.45 },
    { freq: 659, type: 'square', start: 0.12, duration: 0.12, gain: 0.45 },
    { freq: 784, type: 'square', start: 0.24, duration: 0.12, gain: 0.45 },
    { freq: 1046, type: 'square', start: 0.36, duration: 0.3, gain: 0.5 },
  ],
  coinCollect: [{ freq: 1318, type: 'sine', start: 0, duration: 0.06, gain: 0.4 }, { freq: 1760, type: 'sine', start: 0.05, duration: 0.1, gain: 0.4 }],
  chestOpen: [
    { freq: 392, type: 'triangle', start: 0, duration: 0.15, gain: 0.4 },
    { freq: 587, type: 'triangle', start: 0.12, duration: 0.15, gain: 0.4 },
    { freq: 880, type: 'triangle', start: 0.24, duration: 0.25, gain: 0.45 },
  ],
  spinTick: [{ freq: 1000, type: 'square', start: 0, duration: 0.03, gain: 0.3 }],
  boosterUse: [{ freq: 660, type: 'sine', start: 0, duration: 0.1, gain: 0.4 }, { freq: 990, type: 'sine', start: 0.08, duration: 0.1, gain: 0.35 }],
};

const GOTHIC_SFX: Record<SfxName, SfxRecipe> = {
  ...ARCADE_SFX,
  matchPop: [{ freq: 220, type: 'sawtooth', start: 0, duration: 0.18, gain: 0.45 }],
  badTap: { noise: true, duration: 0.2, filterFreq: 150, gain: 0.5 },
  levelComplete: [
    { freq: 196, type: 'sawtooth', start: 0, duration: 0.3, gain: 0.5 },
    { freq: 293, type: 'sawtooth', start: 0.25, duration: 0.3, gain: 0.5 },
    { freq: 110, type: 'sawtooth', start: 0.5, duration: 0.6, gain: 0.55 },
  ],
  chestOpen: [
    { freq: 110, type: 'sawtooth', start: 0, duration: 0.4, gain: 0.5 },
    { freq: 164, type: 'sawtooth', start: 0.3, duration: 0.5, gain: 0.5 },
  ],
};

const RETRO_SFX: Record<SfxName, SfxRecipe> = {
  ...ARCADE_SFX,
  matchPop: [{ freq: 660, type: 'square', start: 0, duration: 0.05, gain: 0.45 }],
  coinCollect: [{ freq: 988, type: 'square', start: 0, duration: 0.04, gain: 0.4 }, { freq: 1318, type: 'square', start: 0.04, duration: 0.07, gain: 0.4 }],
};

const NATURE_SFX: Record<SfxName, SfxRecipe> = {
  ...ARCADE_SFX,
  matchPop: { noise: true, duration: 0.08, filterFreq: 900, gain: 0.35 },
  badTap: { noise: true, duration: 0.1, filterFreq: 300, gain: 0.3 },
  rowClear: { noise: true, duration: 0.25, filterFreq: 700, gain: 0.35 },
};

const SFX_BY_PACK: Record<SoundPackId, Record<SfxName, SfxRecipe>> = {
  arcade: ARCADE_SFX,
  gothic: GOTHIC_SFX,
  retro: RETRO_SFX,
  nature: NATURE_SFX,
};

interface MusicNote {
  freq: number;
  start: number;
  duration: number;
}

const MUSIC_LOOPS: Record<SoundPackId, { tempo: number; type: OscillatorType; notes: MusicNote[]; loopLength: number }> = {
  arcade: {
    tempo: 1,
    type: 'square',
    loopLength: 4,
    notes: [
      { freq: 523, start: 0, duration: 0.35 },
      { freq: 659, start: 0.5, duration: 0.35 },
      { freq: 784, start: 1, duration: 0.35 },
      { freq: 659, start: 1.5, duration: 0.35 },
      { freq: 523, start: 2, duration: 0.35 },
      { freq: 587, start: 2.5, duration: 0.35 },
      { freq: 698, start: 3, duration: 0.35 },
      { freq: 587, start: 3.5, duration: 0.35 },
    ],
  },
  gothic: {
    tempo: 1,
    type: 'sawtooth',
    loopLength: 6,
    notes: [
      { freq: 110, start: 0, duration: 1.5 },
      { freq: 130, start: 1.5, duration: 1.5 },
      { freq: 98, start: 3, duration: 1.5 },
      { freq: 110, start: 4.5, duration: 1.5 },
    ],
  },
  retro: {
    tempo: 1,
    type: 'square',
    loopLength: 2,
    notes: [
      { freq: 392, start: 0, duration: 0.18 },
      { freq: 523, start: 0.25, duration: 0.18 },
      { freq: 659, start: 0.5, duration: 0.18 },
      { freq: 523, start: 0.75, duration: 0.18 },
      { freq: 392, start: 1, duration: 0.18 },
      { freq: 440, start: 1.25, duration: 0.18 },
      { freq: 587, start: 1.5, duration: 0.18 },
      { freq: 440, start: 1.75, duration: 0.18 },
    ],
  },
  nature: {
    tempo: 1,
    type: 'sine',
    loopLength: 8,
    notes: [
      { freq: 261, start: 0, duration: 3 },
      { freq: 329, start: 2, duration: 3 },
      { freq: 392, start: 4, duration: 3 },
      { freq: 329, start: 6, duration: 3 },
    ],
  },
};

export class AudioEngine {
  private ctx: AudioContext | null = null;
  private musicGainNode: GainNode | null = null;
  private sfxGainNode: GainNode | null = null;
  private noiseBuffer: AudioBuffer | null = null;

  private musicEnabled = true;
  private sfxEnabled = true;
  private musicVolume = 0.6;
  private sfxVolume = 0.8;
  private pack: SoundPackId = 'arcade';

  private musicTimer: ReturnType<typeof setTimeout> | null = null;
  private musicPlaying = false;

  /** Must be called from within a user gesture handler (browser autoplay policy). */
  ensureContext(): AudioContext {
    if (!this.ctx) {
      this.ctx = new AudioContext();
      this.musicGainNode = this.ctx.createGain();
      this.musicGainNode.gain.value = this.musicEnabled ? this.musicVolume : 0;
      this.musicGainNode.connect(this.ctx.destination);

      this.sfxGainNode = this.ctx.createGain();
      this.sfxGainNode.gain.value = this.sfxEnabled ? this.sfxVolume : 0;
      this.sfxGainNode.connect(this.ctx.destination);

      this.noiseBuffer = this.buildNoiseBuffer(this.ctx);
    }
    if (this.ctx.state === 'suspended') void this.ctx.resume();
    return this.ctx;
  }

  setPack(pack: SoundPackId): void {
    this.pack = pack;
  }

  setMusicEnabled(enabled: boolean): void {
    this.musicEnabled = enabled;
    if (this.musicGainNode) this.musicGainNode.gain.value = enabled ? this.musicVolume : 0;
    if (enabled) this.startMusic();
    else this.stopMusic();
  }

  setSfxEnabled(enabled: boolean): void {
    this.sfxEnabled = enabled;
    if (this.sfxGainNode) this.sfxGainNode.gain.value = enabled ? this.sfxVolume : 0;
  }

  setMusicVolume(v: number): void {
    this.musicVolume = v;
    if (this.musicGainNode && this.musicEnabled) this.musicGainNode.gain.value = v;
  }

  setSfxVolume(v: number): void {
    this.sfxVolume = v;
    if (this.sfxGainNode && this.sfxEnabled) this.sfxGainNode.gain.value = v;
  }

  playSfx(name: SfxName): void {
    if (!this.sfxEnabled) return;
    const ctx = this.ensureContext();
    const recipe = SFX_BY_PACK[this.pack][name];
    const out = this.sfxGainNode!;

    if (!Array.isArray(recipe)) {
      this.playNoise(ctx, out, recipe.duration, recipe.filterFreq, recipe.gain ?? 0.4);
      return;
    }

    for (const step of recipe) {
      this.playTone(ctx, out, step.freq, step.type, ctx.currentTime + step.start, step.duration, step.gain ?? 0.4);
    }
  }

  startMusic(): void {
    if (!this.musicEnabled || this.musicPlaying) return;
    this.ensureContext();
    this.musicPlaying = true;
    this.scheduleMusicLoop();
  }

  stopMusic(): void {
    this.musicPlaying = false;
    if (this.musicTimer) {
      clearTimeout(this.musicTimer);
      this.musicTimer = null;
    }
  }

  private scheduleMusicLoop(): void {
    if (!this.musicPlaying || !this.ctx || !this.musicGainNode) return;
    const loop = MUSIC_LOOPS[this.pack];
    const startTime = this.ctx.currentTime + 0.05;

    for (const note of loop.notes) {
      this.playTone(this.ctx, this.musicGainNode, note.freq, loop.type, startTime + note.start, note.duration, 0.18);
    }

    this.musicTimer = setTimeout(() => this.scheduleMusicLoop(), loop.loopLength * 1000);
  }

  private playTone(ctx: AudioContext, dest: AudioNode, freq: number, type: OscillatorType, start: number, duration: number, gain: number): void {
    const osc = ctx.createOscillator();
    const env = ctx.createGain();
    osc.type = type;
    osc.frequency.value = freq;
    env.gain.setValueAtTime(0, start);
    env.gain.linearRampToValueAtTime(gain, start + 0.01);
    env.gain.exponentialRampToValueAtTime(0.001, start + duration);
    osc.connect(env);
    env.connect(dest);
    osc.start(start);
    osc.stop(start + duration + 0.02);
  }

  private playNoise(ctx: AudioContext, dest: AudioNode, duration: number, filterFreq: number, gain: number): void {
    if (!this.noiseBuffer) return;
    const source = ctx.createBufferSource();
    source.buffer = this.noiseBuffer;
    const filter = ctx.createBiquadFilter();
    filter.type = 'lowpass';
    filter.frequency.value = filterFreq;
    const env = ctx.createGain();
    const start = ctx.currentTime;
    env.gain.setValueAtTime(gain, start);
    env.gain.exponentialRampToValueAtTime(0.001, start + duration);
    source.connect(filter);
    filter.connect(env);
    env.connect(dest);
    source.start(start);
    source.stop(start + duration + 0.02);
  }

  private buildNoiseBuffer(ctx: AudioContext): AudioBuffer {
    const length = ctx.sampleRate * 1;
    const buffer = ctx.createBuffer(1, length, ctx.sampleRate);
    const data = buffer.getChannelData(0);
    for (let i = 0; i < length; i++) data[i] = Math.random() * 2 - 1;
    return buffer;
  }
}

export const audioEngine = new AudioEngine();
