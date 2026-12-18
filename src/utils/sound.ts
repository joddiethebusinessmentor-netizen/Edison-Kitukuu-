let sharedAudioCtx: AudioContext | null = null;

function getAudioContext(): AudioContext | null {
  if (typeof window === 'undefined') return null;
  const AudioCtx = window.AudioContext || (window as unknown as { webkitAudioContext: typeof AudioContext }).webkitAudioContext;
  if (!AudioCtx) return null;
  if (!sharedAudioCtx) {
    sharedAudioCtx = new AudioCtx();
  }
  if (sharedAudioCtx.state === 'suspended') {
    sharedAudioCtx.resume().catch(() => {});
  }
  return sharedAudioCtx;
}

/**
 * Unlocks AudioContext on the first user interaction so subsequent
 * async notification chimes play smoothly across all browsers.
 */
export function primeAudioContext(): void {
  getAudioContext();
}

/**
 * Plays a pleasant, modern crystal-chime reward sound when a post succeeds
 * and the top congratulations notification arrives.
 */
export function playRewardNotificationSound(): void {
  const ctx = getAudioContext();
  if (!ctx) return;

  try {
    const now = ctx.currentTime;
    const masterGain = ctx.createGain();
    masterGain.gain.setValueAtTime(0.24, now);
    masterGain.connect(ctx.destination);

    // Warm uplifting C-major-9 ascending bell arpeggio
    const notes = [
      { freq: 523.25, delay: 0.0, duration: 0.35, peak: 0.55 },   // C5
      { freq: 659.25, delay: 0.07, duration: 0.38, peak: 0.65 },  // E5
      { freq: 783.99, delay: 0.14, duration: 0.42, peak: 0.72 },  // G5
      { freq: 1046.5, delay: 0.21, duration: 0.65, peak: 0.85 },  // C6
      { freq: 1318.51, delay: 0.27, duration: 0.55, peak: 0.38 }, // E6 shimmer
    ];

    notes.forEach(({ freq, delay, duration, peak }) => {
      const osc = ctx.createOscillator();
      const overtone = ctx.createOscillator();
      const noteGain = ctx.createGain();

      osc.type = 'sine';
      osc.frequency.setValueAtTime(freq, now + delay);

      overtone.type = 'triangle';
      overtone.frequency.setValueAtTime(freq * 2, now + delay);

      const overtoneGain = ctx.createGain();
      overtoneGain.gain.setValueAtTime(0.12, now + delay);

      noteGain.gain.setValueAtTime(0.0001, now + delay);
      noteGain.gain.linearRampToValueAtTime(peak, now + delay + 0.015);
      noteGain.gain.exponentialRampToValueAtTime(0.0001, now + delay + duration);

      osc.connect(noteGain);
      overtone.connect(overtoneGain);
      overtoneGain.connect(noteGain);
      noteGain.connect(masterGain);

      osc.start(now + delay);
      overtone.start(now + delay);
      osc.stop(now + delay + duration + 0.02);
      overtone.stop(now + delay + duration + 0.02);
    });
  } catch {
    // Gracefully ignore audio errors in restricted environments
  }
}

/**
 * Plays a distinct, captivating luxury golden-chime + crystal sparkle melody
 * whenever a live withdrawal payout notification arrives.
 */
export function playPayoutNotificationSound(): void {
  const ctx = getAudioContext();
  if (!ctx || ctx.state !== 'running') return;

  try {
    const now = ctx.currentTime;
    const masterGain = ctx.createGain();
    masterGain.gain.setValueAtTime(0.22, now);
    masterGain.connect(ctx.destination);

    // Velvet low-pass filter so high harmonics sparkle smoothly without harshness
    const filter = ctx.createBiquadFilter();
    filter.type = 'lowpass';
    filter.frequency.setValueAtTime(5200, now);
    filter.connect(masterGain);

    // Captivating D-major-9 crystalline harp + luxury coin-bell signature phrase
    const phrase = [
      { freq: 587.33, delay: 0.0, duration: 0.42, peak: 0.48 },   // D5 warm anchor
      { freq: 880.0, delay: 0.065, duration: 0.45, peak: 0.56 },  // A5 open fifth
      { freq: 1174.66, delay: 0.13, duration: 0.52, peak: 0.65 }, // D6 octave bell
      { freq: 1479.98, delay: 0.195, duration: 0.58, peak: 0.62 },// F#6 radiant third
      { freq: 1760.0, delay: 0.27, duration: 0.72, peak: 0.52 },  // A6 crystal sparkle
      { freq: 2349.32, delay: 0.34, duration: 0.68, peak: 0.28 }, // D7 ethereal shimmer
    ];

    phrase.forEach(({ freq, delay, duration, peak }) => {
      const fundamental = ctx.createOscillator();
      const shimmer = ctx.createOscillator();
      const noteGain = ctx.createGain();
      const shimmerGain = ctx.createGain();

      fundamental.type = 'sine';
      fundamental.frequency.setValueAtTime(freq, now + delay);

      // Slight detuned harmonic shimmer gives a rich luxury chime texture
      shimmer.type = 'sine';
      shimmer.frequency.setValueAtTime(freq * 2.003, now + delay);
      shimmerGain.gain.setValueAtTime(0.14, now + delay);

      noteGain.gain.setValueAtTime(0.0001, now + delay);
      noteGain.gain.linearRampToValueAtTime(peak, now + delay + 0.012);
      noteGain.gain.exponentialRampToValueAtTime(0.0001, now + delay + duration);

      fundamental.connect(noteGain);
      shimmer.connect(shimmerGain);
      shimmerGain.connect(noteGain);
      noteGain.connect(filter);

      fundamental.start(now + delay);
      shimmer.start(now + delay);
      fundamental.stop(now + delay + duration + 0.03);
      shimmer.stop(now + delay + duration + 0.03);
    });
  } catch {
    // Gracefully ignore audio errors in restricted environments
  }
}

