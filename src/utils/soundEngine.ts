// Gentle Gamelan-inspired Slendro pentatonic synthesizer & looping background music engine.
// Built on Web Audio API — zero external audio files required, 100% client-side.

class GamelanSoundEngine {
  private ctx: AudioContext | null = null;
  private sfxEnabled = true;
  private musicEnabled = false;

  // Background music scheduler state
  private musicGain: GainNode | null = null;
  private schedulerId: number | null = null;
  private nextStepTime = 0;
  private currentStep = 0;
  private cycleIndex = 0;

  // Slendro-inspired pentatonic frequencies (Hz)
  // Low & mid octaves for melodic Gamelan accompaniment, high octaves for chimes & SFX
  private readonly pentatonic = [
    523.25, // C5
    587.33, // D5
    659.25, // E5
    783.99, // G5
    880.0, // A5
    1046.5, // C6
    1174.66, // D6
    1318.51, // E6
  ];

  // Warm Javanese/Balinese Slendro note table for background music
  private readonly notes: Record<string, number> = {
    C3: 130.81,
    G3: 196.0,
    A3: 220.0,
    C4: 261.63,
    D4: 293.66,
    E4: 329.63,
    G4: 392.0,
    A4: 440.0,
    C5: 523.25,
    D5: 587.33,
    E5: 659.25,
    G5: 783.99,
    A5: 880.0,
  };

  // 32-step (eighth-note) Gamelan Balungan melody — Part A (bright, welcoming)
  private readonly melodyA: Array<string | null> = [
    'C5', null, 'D5', null, 'E5', null, 'G5', 'E5',
    'D5', null, 'C5', 'A4', 'G4', null, null, null,
    'A4', null, 'C5', null, 'D5', 'E5', 'G5', null,
    'E5', null, 'D5', 'C5', 'D5', null, null, null,
  ];

  // 32-step Gamelan Balungan melody — Part B (playful island sway)
  private readonly melodyB: Array<string | null> = [
    'G5', null, 'E5', null, 'D5', 'E5', 'G5', 'A5',
    'G5', null, 'E5', 'D5', 'C5', null, null, null,
    'D5', null, 'E5', 'G5', 'E5', null, 'D5', 'C5',
    'A4', null, 'C5', 'D5', 'C5', null, null, null,
  ];

  // Interlocking high Bonang / Angklung sparkle accents
  private readonly sparklePattern: Array<string | null> = [
    null, 'G5', null, null, null, 'A5', null, null,
    null, 'E5', null, null, null, 'D5', null, 'E5',
    null, 'G5', null, null, null, 'A5', null, null,
    null, 'G5', null, null, null, 'E5', null, 'D5',
  ];

  // Warm Suling (bamboo flute) sustained phrases on section B
  private readonly fluteB: Array<{ note: string; beats: number } | null> = [
    { note: 'E5', beats: 4 }, null, null, null, null, null, null, null,
    { note: 'G5', beats: 3 }, null, null, null, { note: 'E5', beats: 4 }, null, null, null,
    { note: 'D5', beats: 4 }, null, null, null, null, null, null, null,
    { note: 'C5', beats: 5 }, null, null, null, null, null, null, null,
  ];

  private ensureContext(): AudioContext | null {
    if (typeof window === 'undefined') return null;
    if (!this.ctx) {
      const AudioCtx =
        window.AudioContext ||
        (window as unknown as { webkitAudioContext?: typeof AudioContext }).webkitAudioContext;
      if (!AudioCtx) return null;
      this.ctx = new AudioCtx();
    }
    if (this.ctx.state === 'suspended') {
      void this.ctx.resume().catch(() => {});
    }
    return this.ctx;
  }

  public setEnabled(enabled: boolean): void {
    this.sfxEnabled = enabled;
  }

  public setMusicEnabled(enabled: boolean): void {
    this.musicEnabled = enabled;
    if (enabled) {
      this.startMusicLoop();
    } else {
      this.stopMusicLoop();
    }
  }

  public resumeMusicIfEnabled(): void {
    if (!this.musicEnabled) return;
    const ctx = this.ensureContext();
    if (!ctx) return;
    if (this.schedulerId === null) {
      this.startMusicLoop();
    }
  }

  private startMusicLoop(): void {
    if (typeof window === 'undefined') return;
    const ctx = this.ensureContext();
    if (!ctx) return;

    if (!this.musicGain) {
      this.musicGain = ctx.createGain();
      this.musicGain.gain.setValueAtTime(0.0001, ctx.currentTime);
      this.musicGain.connect(ctx.destination);
    }

    // Smooth gentle fade in
    const now = ctx.currentTime;
    this.musicGain.gain.cancelScheduledValues(now);
    this.musicGain.gain.setValueAtTime(
      Math.max(0.0001, this.musicGain.gain.value),
      now,
    );
    this.musicGain.gain.exponentialRampToValueAtTime(0.32, now + 0.45);

    if (this.schedulerId !== null) return;

    this.nextStepTime = ctx.currentTime + 0.06;
    const stepDuration = 0.285; // ~105 BPM eighth notes — relaxed, cheerful Gamelan groove

    const schedule = () => {
      if (!this.musicEnabled || !this.ctx || !this.musicGain) return;
      if (this.ctx.state === 'suspended') return;

      // Catch up gracefully if tab was backgrounded
      if (this.nextStepTime < this.ctx.currentTime - 0.5) {
        this.nextStepTime = this.ctx.currentTime + 0.05;
      }

      while (this.nextStepTime < this.ctx.currentTime + 0.2) {
        this.scheduleMusicStep(this.currentStep, this.cycleIndex, this.nextStepTime, stepDuration);
        this.nextStepTime += stepDuration;
        this.currentStep += 1;
        if (this.currentStep >= 32) {
          this.currentStep = 0;
          this.cycleIndex = (this.cycleIndex + 1) % 2;
        }
      }
    };

    schedule();
    this.schedulerId = window.setInterval(schedule, 80);
  }

  private stopMusicLoop(): void {
    if (this.schedulerId !== null) {
      window.clearInterval(this.schedulerId);
      this.schedulerId = null;
    }
    if (this.ctx && this.musicGain) {
      const now = this.ctx.currentTime;
      this.musicGain.gain.cancelScheduledValues(now);
      this.musicGain.gain.setValueAtTime(
        Math.max(0.0001, this.musicGain.gain.value),
        now,
      );
      this.musicGain.gain.exponentialRampToValueAtTime(0.0001, now + 0.25);
    }
  }

  private scheduleMusicStep(
    step: number,
    cycle: number,
    time: number,
    stepDur: number,
  ): void {
    if (!this.ctx || !this.musicGain) return;

    // 1. Deep Gong Ageng on beat 0 & warm Kempul gong on steps 8, 16, 24
    if (step === 0) {
      this.scheduleGong(this.notes.C3, time, 3.2, 0.26);
    } else if (step === 16) {
      this.scheduleGong(this.notes.G3, time, 2.2, 0.16);
    } else if (step === 8 || step === 24) {
      this.scheduleGong(this.notes.A3, time, 1.4, 0.1);
    }

    // 2. Soft Kendang bamboo/hand drum groove
    if (step % 4 === 0) {
      this.scheduleKendang(time, 145, 0.09);
    } else if (step % 4 === 2) {
      this.scheduleKendang(time, 235, 0.055);
    } else if (step % 8 === 7) {
      this.scheduleKendang(time, 290, 0.045);
    }

    // 3. Main Bronze Saron / Gender melody (alternates Part A & Part B)
    const melodyRow = cycle === 0 ? this.melodyA : this.melodyB;
    const melNote = melodyRow[step];
    if (melNote && this.notes[melNote]) {
      this.scheduleMetallophone(this.notes[melNote], time, 0.72, 0.17);
    }

    // 4. Interlocking Angklung / Bonang shimmer
    const sparkleNote = this.sparklePattern[step];
    if (sparkleNote && this.notes[sparkleNote]) {
      this.scheduleAngklungShimmer(this.notes[sparkleNote], time, 0.24, 0.065);
    }

    // 5. Gentle Suling bamboo flute phrasing on Part B
    if (cycle === 1) {
      const fluteEvent = this.fluteB[step];
      if (fluteEvent && this.notes[fluteEvent.note]) {
        this.scheduleSulingFlute(
          this.notes[fluteEvent.note],
          time,
          fluteEvent.beats * stepDur,
          0.085,
        );
      }
    }
  }

  private scheduleMetallophone(
    freq: number,
    time: number,
    duration: number,
    volume: number,
  ): void {
    if (!this.ctx || !this.musicGain) return;
    const osc = this.ctx.createOscillator();
    const harmonic = this.ctx.createOscillator();
    const gain = this.ctx.createGain();
    const harmGain = this.ctx.createGain();

    osc.type = 'triangle';
    osc.frequency.setValueAtTime(freq, time);

    // Slight Gamelan ombak (gentle shimmer detune)
    harmonic.type = 'sine';
    harmonic.frequency.setValueAtTime(freq * 2.004, time);

    gain.gain.setValueAtTime(0.0001, time);
    gain.gain.exponentialRampToValueAtTime(volume, time + 0.012);
    gain.gain.exponentialRampToValueAtTime(0.0001, time + duration);

    harmGain.gain.setValueAtTime(0.0001, time);
    harmGain.gain.exponentialRampToValueAtTime(volume * 0.28, time + 0.01);
    harmGain.gain.exponentialRampToValueAtTime(0.0001, time + duration * 0.55);

    osc.connect(gain);
    harmonic.connect(harmGain);
    gain.connect(this.musicGain);
    harmGain.connect(this.musicGain);

    osc.start(time);
    harmonic.start(time);
    osc.stop(time + duration + 0.04);
    harmonic.stop(time + duration + 0.04);
  }

  private scheduleAngklungShimmer(
    freq: number,
    time: number,
    duration: number,
    volume: number,
  ): void {
    if (!this.ctx || !this.musicGain) return;
    // Two quick gentle wooden bamboo hits emulate the Angklung shake
    [0, 0.065].forEach((offset, idx) => {
      if (!this.ctx || !this.musicGain) return;
      const osc = this.ctx.createOscillator();
      const gain = this.ctx.createGain();
      osc.type = 'sine';
      osc.frequency.setValueAtTime(freq, time + offset);

      const hitVol = idx === 0 ? volume : volume * 0.65;
      gain.gain.setValueAtTime(0.0001, time + offset);
      gain.gain.exponentialRampToValueAtTime(hitVol, time + offset + 0.01);
      gain.gain.exponentialRampToValueAtTime(0.0001, time + offset + duration);

      osc.connect(gain);
      gain.connect(this.musicGain);
      osc.start(time + offset);
      osc.stop(time + offset + duration + 0.03);
    });
  }

  private scheduleSulingFlute(
    freq: number,
    time: number,
    duration: number,
    volume: number,
  ): void {
    if (!this.ctx || !this.musicGain) return;
    const osc = this.ctx.createOscillator();
    const lfo = this.ctx.createOscillator();
    const lfoGain = this.ctx.createGain();
    const gain = this.ctx.createGain();

    osc.type = 'sine';
    osc.frequency.setValueAtTime(freq, time);

    // Soft natural bamboo flute vibrato
    lfo.type = 'sine';
    lfo.frequency.setValueAtTime(4.8, time);
    lfoGain.gain.setValueAtTime(3.2, time);
    lfo.connect(lfoGain);
    lfoGain.connect(osc.frequency);

    gain.gain.setValueAtTime(0.0001, time);
    gain.gain.exponentialRampToValueAtTime(volume, time + 0.18);
    gain.gain.setValueAtTime(volume * 0.85, Math.max(time + 0.2, time + duration - 0.22));
    gain.gain.exponentialRampToValueAtTime(0.0001, time + duration);

    osc.connect(gain);
    gain.connect(this.musicGain);

    osc.start(time);
    lfo.start(time);
    osc.stop(time + duration + 0.04);
    lfo.stop(time + duration + 0.04);
  }

  private scheduleGong(
    freq: number,
    time: number,
    duration: number,
    volume: number,
  ): void {
    if (!this.ctx || !this.musicGain) return;
    const osc = this.ctx.createOscillator();
    const overtone = this.ctx.createOscillator();
    const gain = this.ctx.createGain();
    const overtoneGain = this.ctx.createGain();

    osc.type = 'sine';
    osc.frequency.setValueAtTime(freq, time);

    overtone.type = 'triangle';
    overtone.frequency.setValueAtTime(freq * 1.5, time);

    gain.gain.setValueAtTime(0.0001, time);
    gain.gain.exponentialRampToValueAtTime(volume, time + 0.06);
    gain.gain.exponentialRampToValueAtTime(0.0001, time + duration);

    overtoneGain.gain.setValueAtTime(0.0001, time);
    overtoneGain.gain.exponentialRampToValueAtTime(volume * 0.18, time + 0.05);
    overtoneGain.gain.exponentialRampToValueAtTime(0.0001, time + duration * 0.5);

    osc.connect(gain);
    overtone.connect(overtoneGain);
    gain.connect(this.musicGain);
    overtoneGain.connect(this.musicGain);

    osc.start(time);
    overtone.start(time);
    osc.stop(time + duration + 0.06);
    overtone.stop(time + duration + 0.06);
  }

  private scheduleKendang(time: number, startFreq: number, volume: number): void {
    if (!this.ctx || !this.musicGain) return;
    const osc = this.ctx.createOscillator();
    const gain = this.ctx.createGain();

    osc.type = 'sine';
    osc.frequency.setValueAtTime(startFreq, time);
    osc.frequency.exponentialRampToValueAtTime(startFreq * 0.52, time + 0.09);

    gain.gain.setValueAtTime(0.0001, time);
    gain.gain.exponentialRampToValueAtTime(volume, time + 0.008);
    gain.gain.exponentialRampToValueAtTime(0.0001, time + 0.11);

    osc.connect(gain);
    gain.connect(this.musicGain);
    osc.start(time);
    osc.stop(time + 0.13);
  }

  // ==================== INTERACTIVE SOUND EFFECTS ====================

  private playBellNote(
    freq: number,
    startOffset: number,
    duration: number,
    volume = 0.12,
    type: OscillatorType = 'triangle',
  ): void {
    if (!this.sfxEnabled) return;
    const ctx = this.ensureContext();
    if (!ctx) return;

    const now = ctx.currentTime + startOffset;
    const osc = ctx.createOscillator();
    const overtone = ctx.createOscillator();
    const gain = ctx.createGain();
    const overtoneGain = ctx.createGain();

    osc.type = type;
    osc.frequency.setValueAtTime(freq, now);

    overtone.type = 'sine';
    overtone.frequency.setValueAtTime(freq * 2.0, now);

    gain.gain.setValueAtTime(0.0001, now);
    gain.gain.exponentialRampToValueAtTime(volume, now + 0.015);
    gain.gain.exponentialRampToValueAtTime(0.0001, now + duration);

    overtoneGain.gain.setValueAtTime(0.0001, now);
    overtoneGain.gain.exponentialRampToValueAtTime(volume * 0.25, now + 0.012);
    overtoneGain.gain.exponentialRampToValueAtTime(0.0001, now + duration * 0.65);

    osc.connect(gain);
    overtone.connect(overtoneGain);
    gain.connect(ctx.destination);
    overtoneGain.connect(ctx.destination);

    osc.start(now);
    overtone.start(now);
    osc.stop(now + duration + 0.03);
    overtone.stop(now + duration + 0.03);
  }

  public playTap(): void {
    this.playBellNote(523.25, 0, 0.09, 0.06, 'sine');
  }

  public playCorrect(streak = 1): void {
    const idx = Math.min(Math.max(0, streak - 1), this.pentatonic.length - 2);
    const base = this.pentatonic[idx];
    const next = this.pentatonic[idx + 1];
    this.playBellNote(base, 0, 0.22, 0.11, 'triangle');
    this.playBellNote(next, 0.09, 0.32, 0.12, 'triangle');
  }

  public playWrong(): void {
    this.playBellNote(246.94, 0, 0.2, 0.09, 'sine');
    this.playBellNote(196.0, 0.11, 0.26, 0.08, 'sine');
  }

  public playArtifactUnlock(): void {
    this.playBellNote(587.33, 0, 0.22, 0.1, 'triangle');
    this.playBellNote(783.99, 0.08, 0.25, 0.11, 'triangle');
    this.playBellNote(1046.5, 0.17, 0.4, 0.12, 'triangle');
  }

  public playCelebration(): void {
    const melody = [523.25, 659.25, 783.99, 1046.5];
    melody.forEach((freq, i) => {
      this.playBellNote(freq, i * 0.085, 0.36, 0.12, 'triangle');
    });
  }
}

export const soundEngine = new GamelanSoundEngine();
