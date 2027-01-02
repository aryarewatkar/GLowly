// Lightweight Web Audio API chime synthesizer for Gen-Z aesthetic alarm tones
// Zero external MP3 dependencies — works offline & in PWA standalone mode.

export const ALARM_TONES = [
  { id: 'lofi_sparkle', label: 'Soft Lo-fi Sparkle' },
  { id: 'calm_ding', label: 'Calm Glass Ding' },
  { id: 'dreamy_kalimba', label: 'Dreamy Kalimba' },
];

let sharedAudioCtx = null;

function getAudioContext() {
  if (typeof window === 'undefined') return null;
  const AudioCtx = window.AudioContext || window.webkitAudioContext;
  if (!AudioCtx) return null;
  if (!sharedAudioCtx) {
    sharedAudioCtx = new AudioCtx();
  }
  if (sharedAudioCtx.state === 'suspended') {
    sharedAudioCtx.resume().catch(() => {});
  }
  return sharedAudioCtx;
}

function playNote(ctx, freq, startOffset, duration, type = 'sine', peakGain = 0.14) {
  const now = ctx.currentTime + startOffset;
  const osc = ctx.createOscillator();
  const gain = ctx.createGain();

  osc.type = type;
  osc.frequency.setValueAtTime(freq, now);

  gain.gain.setValueAtTime(0.0001, now);
  gain.gain.exponentialRampToValueAtTime(peakGain, now + 0.025);
  gain.gain.exponentialRampToValueAtTime(0.0001, now + duration);

  osc.connect(gain);
  gain.connect(ctx.destination);

  osc.start(now);
  osc.stop(now + duration + 0.02);
}

export function playAlarmChime(toneId = 'lofi_sparkle', isMuted = false) {
  if (isMuted) return;
  const ctx = getAudioContext();
  if (!ctx) return;

  if (toneId === 'calm_ding') {
    // Minimal iPhone/Notion-style crystal ping
    playNote(ctx, 880, 0, 0.55, 'sine', 0.13);
    playNote(ctx, 1318.51, 0.1, 0.65, 'sine', 0.08);
    return;
  }

  if (toneId === 'dreamy_kalimba') {
    // Soft pastel kalimba bell loop (C5 - E5 - G5 - B5)
    const notes = [523.25, 659.25, 783.99, 987.77, 783.99];
    notes.forEach((freq, i) => {
      playNote(ctx, freq, i * 0.13, 0.45, 'triangle', 0.12);
    });
    return;
  }

  // Default: Soft Lo-fi Sparkle (warm major-7th synth arpeggio)
  const arpeggio = [440, 554.37, 659.25, 830.61];
  arpeggio.forEach((freq, i) => {
    playNote(ctx, freq, i * 0.11, 0.5, 'sine', 0.11);
  });
}
