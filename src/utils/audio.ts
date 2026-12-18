// src/utils/audio.ts
// Precision Web Audio Synthesizer for Swiss Brutalist tactile micro-interactions.
// Zero external dependencies, pure Web Audio API with lazy AudioContext initialization.

let audioCtx: AudioContext | null = null;

const muteKey = 'portfolio-muted';
let muted = false;

export function isMuted() {
  try { muted = localStorage.getItem(muteKey) === 'true'; } catch { /* Memory only. */ }
  return muted;
}

export function setMuted(value: boolean) {
  muted = value;
  try { localStorage.setItem(muteKey, String(value)); } catch { /* Memory only. */ }
}

function getAudioContext(): AudioContext | null {
  if (typeof window === 'undefined' || isMuted() || !navigator.userActivation?.hasBeenActive) return null;
  if (!audioCtx) {
    const AudioContextClass =
      window.AudioContext ||
      (window as unknown as { webkitAudioContext: typeof AudioContext }).webkitAudioContext;
    if (AudioContextClass) {
      audioCtx = new AudioContextClass();
    }
  }
  if (audioCtx && audioCtx.state === 'suspended') {
    audioCtx.resume().catch(() => {});
  }
  return audioCtx;
}

/**
 * Subtle mechanical click for UI button taps, toggles, and inspector shifts.
 */
export function playClick(freq = 1200, duration = 0.015, gainVal = 0.035) {
  try {
    const ctx = getAudioContext();
    if (!ctx) return;
    const now = ctx.currentTime;
    const osc = ctx.createOscillator();
    const gain = ctx.createGain();

    osc.type = 'sine';
    osc.frequency.setValueAtTime(freq, now);
    osc.frequency.exponentialRampToValueAtTime(freq * 0.4, now + duration);

    gain.gain.setValueAtTime(gainVal, now);
    gain.gain.exponentialRampToValueAtTime(0.0001, now + duration);

    osc.connect(gain);
    gain.connect(ctx.destination);

    osc.start(now);
    osc.stop(now + duration);
  } catch {
    // Fail silently if audio is restricted or not supported
  }
}

/**
 * High-precision positive confirmation chirp (e.g. PASS, valid schema, clean exit).
 */
export function playSuccess() {
  try {
    const ctx = getAudioContext();
    if (!ctx) return;
    const now = ctx.currentTime;
    const osc = ctx.createOscillator();
    const gain = ctx.createGain();

    osc.type = 'triangle';
    osc.frequency.setValueAtTime(880, now);
    osc.frequency.setValueAtTime(1320, now + 0.025);

    gain.gain.setValueAtTime(0.03, now);
    gain.gain.exponentialRampToValueAtTime(0.0001, now + 0.07);

    osc.connect(gain);
    gain.connect(ctx.destination);

    osc.start(now);
    osc.stop(now + 0.07);
  } catch {}
}

/**
 * Subtle low-pitch buzz for defensive violation, SIGTERM trap, or validation reject.
 */
export function playViolation() {
  try {
    const ctx = getAudioContext();
    if (!ctx) return;
    const now = ctx.currentTime;
    const osc = ctx.createOscillator();
    const gain = ctx.createGain();

    osc.type = 'sawtooth';
    osc.frequency.setValueAtTime(200, now);
    osc.frequency.linearRampToValueAtTime(140, now + 0.06);

    gain.gain.setValueAtTime(0.035, now);
    gain.gain.exponentialRampToValueAtTime(0.0001, now + 0.07);

    osc.connect(gain);
    gain.connect(ctx.destination);

    osc.start(now);
    osc.stop(now + 0.07);
  } catch {}
}
