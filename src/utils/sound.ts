let audioCtx: AudioContext | null = null;
let soundEnabledState = true;

export function setSoundEnabled(enabled: boolean): void {
  soundEnabledState = enabled;
}

export function isSoundEnabled(): boolean {
  return soundEnabledState;
}

function getContext(): AudioContext | null {
  if (!soundEnabledState) return null;
  try {
    if (!audioCtx && typeof window !== 'undefined') {
      const Ctx =
        window.AudioContext ||
        (window as unknown as { webkitAudioContext?: typeof AudioContext }).webkitAudioContext;
      if (Ctx) audioCtx = new Ctx();
    }
    if (audioCtx && audioCtx.state === 'suspended') {
      void audioCtx.resume();
    }
    return audioCtx;
  } catch {
    return null;
  }
}

function playTone(
  freq: number,
  duration: number,
  type: OscillatorType = 'sine',
  volume = 0.055,
  delay = 0,
): void {
  const ctx = getContext();
  if (!ctx) return;
  try {
    const start = ctx.currentTime + delay;
    const osc = ctx.createOscillator();
    const gain = ctx.createGain();
    osc.type = type;
    osc.frequency.setValueAtTime(freq, start);
    gain.gain.setValueAtTime(0.0001, start);
    gain.gain.exponentialRampToValueAtTime(volume, start + 0.012);
    gain.gain.exponentialRampToValueAtTime(0.0001, start + duration);
    osc.connect(gain);
    gain.connect(ctx.destination);
    osc.start(start);
    osc.stop(start + duration + 0.02);
  } catch {
    // Abaikan error audio
  }
}

export function playClick(): void {
  playTone(620, 0.045, 'sine', 0.035);
}

export function playSelect(): void {
  playTone(720, 0.05, 'sine', 0.04);
}

export function playCorrect(combo = 1): void {
  const boost = Math.min(combo - 1, 6) * 32;
  playTone(587.33 + boost, 0.09, 'sine', 0.055, 0);
  playTone(783.99 + boost, 0.13, 'sine', 0.06, 0.065);
}

export function playWrong(): void {
  playTone(240, 0.11, 'triangle', 0.045, 0);
  playTone(190, 0.14, 'triangle', 0.04, 0.08);
}

export function playVictory(): void {
  const notes = [523.25, 659.25, 783.99, 1046.5];
  notes.forEach((n, i) => playTone(n, 0.16, 'sine', 0.06, i * 0.085));
}

export function playLevelUp(): void {
  const notes = [523.25, 659.25, 783.99, 1046.5, 1318.5];
  notes.forEach((n, i) => playTone(n, 0.17, 'sine', 0.065, i * 0.08));
}

export function playUnlock(): void {
  playTone(784, 0.1, 'sine', 0.055, 0);
  playTone(1046.5, 0.18, 'sine', 0.06, 0.08);
}

export function playPowerUp(): void {
  playTone(659.25, 0.08, 'sine', 0.05, 0);
  playTone(880, 0.1, 'sine', 0.055, 0.055);
  playTone(1174.66, 0.14, 'sine', 0.05, 0.11);
}

export function playQuestClaim(): void {
  const notes = [587.33, 739.99, 880, 1174.66];
  notes.forEach((n, i) => playTone(n, 0.14, 'sine', 0.055, i * 0.065));
}
