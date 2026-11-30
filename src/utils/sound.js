// Tiny synthesized sound effects via Web Audio. No audio files needed.
let ctx;
const getCtx = () => {
  if (!ctx) {
    const AC = window.AudioContext || window.webkitAudioContext;
    if (!AC) return null;
    ctx = new AC();
  }
  if (ctx.state === 'suspended') ctx.resume();
  return ctx;
};

const SOUNDS = {
  click: [{ f: 660, d: 0.05, type: 'sine' }],
  pop: [{ f: 520, d: 0.06, type: 'triangle' }, { f: 880, d: 0.08, type: 'triangle', at: 0.05 }],
  success: [
    { f: 523, d: 0.1, type: 'sine' },
    { f: 659, d: 0.1, type: 'sine', at: 0.09 },
    { f: 784, d: 0.16, type: 'sine', at: 0.18 },
  ],
  oops: [{ f: 440, d: 0.12, type: 'square', slide: 220 }],
  tick: [{ f: 1200, d: 0.02, type: 'square' }],
  achievement: [
    { f: 784, d: 0.1, type: 'triangle' },
    { f: 988, d: 0.1, type: 'triangle', at: 0.1 },
    { f: 1175, d: 0.1, type: 'triangle', at: 0.2 },
    { f: 1568, d: 0.25, type: 'triangle', at: 0.3 },
  ],
};

export const playSound = (name, volume = 0.5) => {
  const c = getCtx();
  const notes = SOUNDS[name];
  if (!c || !notes || volume <= 0) return;
  const now = c.currentTime;
  notes.forEach(({ f, d, type, at = 0, slide }) => {
    const osc = c.createOscillator();
    const gain = c.createGain();
    osc.type = type;
    osc.frequency.setValueAtTime(f, now + at);
    if (slide) osc.frequency.exponentialRampToValueAtTime(slide, now + at + d);
    const peak = 0.18 * volume * (type === 'square' ? 0.4 : 1);
    gain.gain.setValueAtTime(0.0001, now + at);
    gain.gain.exponentialRampToValueAtTime(peak, now + at + 0.01);
    gain.gain.exponentialRampToValueAtTime(0.0001, now + at + d);
    osc.connect(gain).connect(c.destination);
    osc.start(now + at);
    osc.stop(now + at + d + 0.02);
  });
};
