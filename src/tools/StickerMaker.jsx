import { useCallback, useEffect, useRef, useState } from 'react';
import { Download, Shuffle } from 'lucide-react';
import ColorSwatches from '../components/ColorSwatches';
import SillyButton from '../components/SillyButton';
import { useApp } from '../context/AppContext';
import { toolQuips } from '../data/messages';
import {
  EMOJI_FONT, FONT_OPTIONS, downloadCanvas, ensureFonts, fitText, getFont, heartPath, roundRect, scallopPath, seeded, slugify, starPath,
} from '../utils/canvas';
import { deckPick, pick, randInt } from '../utils/random';

const SIZE = 600;
const C = SIZE / 2;

const EMOJI_LIBRARY = {
  Faces: ['😊', '🥹', '😎', '🤪', '😴', '🥳', '😤', '🤓', '😇', '🫠', '🙃', '😈'],
  Animals: ['🐱', '🐶', '🐸', '🐼', '🦊', '🐰', '🐧', '🦄', '🐝', '🐙', '🦖', '🐌'],
  Food: ['🍓', '🍩', '🧁', '🍕', '🥑', '🍜', '🧋', '🍪', '🍉', '🌮', '🍣', '☕'],
  Things: ['💖', '⭐', '🌈', '🔥', '✨', '🌸', '🍀', '🎀', '👑', '💎', '🎧', '🪐'],
};
const SHAPES = [
  { id: 'circle', label: 'Circle' },
  { id: 'rounded', label: 'Square' },
  { id: 'scallop', label: 'Badge' },
  { id: 'star', label: 'Star' },
  { id: 'heart', label: 'Heart' },
  { id: 'none', label: 'No shape' },
];
const DECOS = [
  { id: 'none', label: 'None' },
  { id: 'sparkles', label: 'Sparkles' },
  { id: 'hearts', label: 'Hearts' },
  { id: 'dots', label: 'Dot ring' },
  { id: 'rays', label: 'Sunburst' },
];
const BG = ['#ffc8dd', '#cdb4f6', '#bde0fe', '#ffeccf', '#c8f0de', '#ffd6a5', '#2d2640', '#ffffff'];
const TEXT_COLORS = ['#2d2640', '#ffffff', '#f2669b', '#8b6bd6', '#4f8fd6', '#d99a3a'];
const PHRASES = ['oops!', 'nope', 'cute', 'vibes', 'snack time', 'hello!', 'BIG MOOD', 'no thoughts', 'yay', 'lol', 'iconic', 'sleepy'];

function shapePath(ctx, shape, r) {
  if (shape === 'circle') {
    ctx.beginPath();
    ctx.arc(C, C, r, 0, Math.PI * 2);
  } else if (shape === 'rounded') roundRect(ctx, C - r, C - r, r * 2, r * 2, r * 0.32);
  else if (shape === 'scallop') scallopPath(ctx, C, C, r, 16);
  else if (shape === 'star') starPath(ctx, C, C, r * 1.12, r * 0.62, 5);
  else if (shape === 'heart') heartPath(ctx, C, C + r * 0.12, r * 2.05);
}

export function drawSticker(ctx, s) {
  ctx.clearRect(0, 0, SIZE, SIZE);
  const r = 230;
  const font = getFont(s.font);

  if (s.shape !== 'none') {
    // die-cut white border with soft shadow
    ctx.save();
    ctx.shadowColor = 'rgba(45,38,64,.25)';
    ctx.shadowBlur = 18;
    ctx.shadowOffsetY = 6;
    shapePath(ctx, s.shape, r);
    ctx.fillStyle = '#ffffff';
    ctx.lineJoin = 'round';
    if (s.outline) {
      ctx.lineWidth = 36;
      ctx.strokeStyle = '#ffffff';
      ctx.stroke();
    }
    ctx.fill();
    ctx.restore();

    ctx.save();
    shapePath(ctx, s.shape, r);
    const g = ctx.createLinearGradient(0, C - r, 0, C + r);
    g.addColorStop(0, s.bg);
    g.addColorStop(1, s.bg);
    ctx.fillStyle = g;
    ctx.fill();
    ctx.clip();
    // decorations inside the shape
    const rnd = seeded(s.seed);
    if (s.deco === 'rays') {
      ctx.fillStyle = 'rgba(255,255,255,.28)';
      for (let i = 0; i < 16; i++) {
        const a = (i * Math.PI * 2) / 16;
        ctx.beginPath();
        ctx.moveTo(C, C);
        ctx.arc(C, C, r * 1.5, a, a + Math.PI / 16);
        ctx.closePath();
        ctx.fill();
      }
    }
    if (s.deco === 'dots') {
      ctx.fillStyle = 'rgba(255,255,255,.75)';
      for (let i = 0; i < 24; i++) {
        const a = (i * Math.PI * 2) / 24;
        ctx.beginPath();
        ctx.arc(C + Math.cos(a) * r * 0.82, C + Math.sin(a) * r * 0.82, 7, 0, Math.PI * 2);
        ctx.fill();
      }
    }
    if (s.deco === 'sparkles' || s.deco === 'hearts') {
      for (let i = 0; i < 9; i++) {
        const a = rnd() * Math.PI * 2;
        const d = r * (0.55 + rnd() * 0.35);
        const x = C + Math.cos(a) * d;
        const y = C + Math.sin(a) * d;
        const sz = 18 + rnd() * 20;
        ctx.fillStyle = i % 2 ? 'rgba(255,255,255,.9)' : 'rgba(255,255,255,.6)';
        if (s.deco === 'hearts') heartPath(ctx, x, y, sz * 1.3);
        else starPath(ctx, x, y, sz * 0.7, sz * 0.18, 4);
        ctx.fill();
      }
    }
    ctx.restore();
  } else if (s.deco !== 'none') {
    const rnd = seeded(s.seed);
    for (let i = 0; i < 8; i++) {
      const a = rnd() * Math.PI * 2;
      const d = r * (0.75 + rnd() * 0.2);
      ctx.fillStyle = s.bg;
      ctx.strokeStyle = '#fff';
      ctx.lineWidth = 6;
      const sz = 26 + rnd() * 18;
      if (s.deco === 'hearts') heartPath(ctx, C + Math.cos(a) * d, C + Math.sin(a) * d, sz * 1.3);
      else starPath(ctx, C + Math.cos(a) * d, C + Math.sin(a) * d, sz * 0.7, sz * 0.2, 4);
      ctx.stroke();
      ctx.fill();
    }
  }

  // emoji
  const hasText = s.text.trim().length > 0;
  const emojiY = hasText ? (s.textPos === 'top' ? C + 40 : C - 30) : C;
  if (s.emoji) {
    ctx.save();
    ctx.translate(C, emojiY);
    ctx.rotate((s.rotation * Math.PI) / 180);
    ctx.font = `${s.emojiSize}px ${EMOJI_FONT}`;
    ctx.textAlign = 'center';
    ctx.textBaseline = 'middle';
    if (s.shape === 'none') {
      ctx.shadowColor = 'rgba(45,38,64,.25)';
      ctx.shadowBlur = 16;
    }
    ctx.fillText(s.emoji, 0, s.emojiSize * 0.05);
    ctx.restore();
  }

  // text
  if (hasText) {
    const t = fitText(ctx, s.text.trim(), { family: font.family, weight: font.weight, maxSize: 74, minSize: 30, maxWidth: s.shape === 'star' ? 300 : 400, maxLines: 2 });
    ctx.font = `${font.weight} ${t.size}px ${font.family}`;
    ctx.textAlign = 'center';
    ctx.textBaseline = 'middle';
    ctx.lineJoin = 'round';
    const lh = t.size * 1.05;
    const blockH = lh * t.lines.length;
    const baseY = s.textPos === 'top' ? C - 150 : s.textPos === 'center' ? C - blockH / 2 + lh / 2 : C + 140 - (t.lines.length - 1) * lh;
    t.lines.forEach((line, i) => {
      const y = baseY + i * lh;
      ctx.lineWidth = Math.max(10, t.size * 0.22);
      ctx.strokeStyle = s.textColor === '#ffffff' ? '#2d2640' : '#ffffff';
      ctx.strokeText(line, C, y);
      ctx.fillStyle = s.textColor;
      ctx.fillText(line, C, y);
    });
  }
}

const initial = {
  emoji: '🐸',
  text: 'oops!',
  font: 'fredoka',
  textColor: '#2d2640',
  textPos: 'bottom',
  bg: '#c8f0de',
  shape: 'circle',
  outline: true,
  deco: 'sparkles',
  emojiSize: 220,
  rotation: -8,
  seed: 7,
};

export default function StickerMaker({ tool }) {
  const { recordAction, toast } = useApp();
  const canvasRef = useRef(null);
  const [s, setS] = useState(initial);
  const [cat, setCat] = useState('Animals');
  const [fontsReady, setFontsReady] = useState(false);
  const [busy, setBusy] = useState(false);
  const set = (patch) => setS((p) => ({ ...p, ...patch }));

  useEffect(() => {
    ensureFonts().then(() => setFontsReady(true));
  }, []);

  const redraw = useCallback(() => {
    const c = canvasRef.current;
    if (c) drawSticker(c.getContext('2d'), s);
  }, [s]);
  useEffect(() => redraw(), [redraw, fontsReady]);

  const randomize = () => {
    const all = Object.values(EMOJI_LIBRARY).flat();
    set({
      emoji: pick(all),
      text: pick([...PHRASES, '']),
      font: pick(FONT_OPTIONS).id,
      bg: pick(BG),
      shape: pick(SHAPES.filter((x) => x.id !== 'none')).id,
      deco: pick(DECOS).id,
      rotation: randInt(-20, 20),
      emojiSize: randInt(180, 250),
      textPos: pick(['top', 'bottom']),
      seed: randInt(1, 99999),
    });
  };

  const download = async () => {
    setBusy(true);
    try {
      await ensureFonts();
      redraw();
      await downloadCanvas(canvasRef.current, `oopsie-sticker-${slugify(s.text || 'sticker')}.png`);
      recordAction(tool.id, (st) => ({ stickersCreated: st.stickersCreated + 1 }));
      toast(deckPick('sticker-quip', toolQuips['sticker-maker']), { emoji: '✨', title: 'Sticker downloaded' });
    } catch {
      toast('The sticker got stuck. Try again?', { emoji: '😵', type: 'oopsie' });
    } finally {
      setBusy(false);
    }
  };

  return (
    <div className="tool-layout editor">
      <section className="editor-preview">
        <div className="canvas-frame sticker-frame">
          <canvas ref={canvasRef} width={SIZE} height={SIZE} className="preview-canvas sticker-canvas" role="img" aria-label="Sticker preview" />
        </div>
        <p className="muted center small">Checkered area = transparent in the PNG.</p>
        <div className="tool-actions center">
          <SillyButton className="btn btn-primary btn-lg" onClick={download} disabled={busy}>
            <Download size={18} /> {busy ? 'Exporting…' : 'Download PNG'}
          </SillyButton>
          <button className="btn btn-ghost btn-lg" onClick={randomize}>
            <Shuffle size={18} /> Randomize
          </button>
        </div>
      </section>

      <section className="card editor-panel">
        <div className="field">
          <span className="field-label">Emoji</span>
          <div className="chip-row" role="tablist" aria-label="Emoji categories">
            {Object.keys(EMOJI_LIBRARY).map((k) => (
              <button key={k} role="tab" aria-selected={cat === k} className="chip" onClick={() => setCat(k)}>{k}</button>
            ))}
            <button className="chip" aria-pressed={!s.emoji} onClick={() => set({ emoji: '' })}>No emoji</button>
          </div>
          <div className="emoji-grid">
            {EMOJI_LIBRARY[cat].map((e) => (
              <button key={e} className={`emoji-btn ${s.emoji === e ? 'selected' : ''}`} onClick={() => set({ emoji: e })} aria-label={`Emoji ${e}`} aria-pressed={s.emoji === e}>
                {e}
              </button>
            ))}
          </div>
        </div>
        <div className="field-pair">
          <div className="field">
            <label htmlFor="st-size">Emoji size</label>
            <input id="st-size" className="range" type="range" min="80" max="320" value={s.emojiSize} onChange={(e) => set({ emojiSize: Number(e.target.value) })} />
          </div>
          <div className="field">
            <label htmlFor="st-rot">Tilt <span className="faint">{s.rotation}°</span></label>
            <input id="st-rot" className="range" type="range" min="-45" max="45" value={s.rotation} onChange={(e) => set({ rotation: Number(e.target.value) })} />
          </div>
        </div>

        <div className="field">
          <label htmlFor="st-text">Text</label>
          <input id="st-text" className="input" value={s.text} maxLength={24} placeholder="Say something short" onChange={(e) => set({ text: e.target.value })} />
        </div>
        <div className="field-pair">
          <div className="field">
            <span className="field-label">Text position</span>
            <div className="chip-row">
              {['top', 'center', 'bottom'].map((p) => (
                <button key={p} className="chip" aria-pressed={s.textPos === p} onClick={() => set({ textPos: p })}>{p}</button>
              ))}
            </div>
          </div>
          <div className="field">
            <span className="field-label">Text color</span>
            <ColorSwatches value={s.textColor} onChange={(textColor) => set({ textColor })} colors={TEXT_COLORS} label="Text color" />
          </div>
        </div>
        <div className="field">
          <span className="field-label">Font</span>
          <div className="chip-row">
            {FONT_OPTIONS.map((f) => (
              <button key={f.id} className="chip font-chip" style={{ fontFamily: f.family }} aria-pressed={s.font === f.id} onClick={() => set({ font: f.id })}>{f.label}</button>
            ))}
          </div>
        </div>

        <div className="field">
          <span className="field-label">Shape</span>
          <div className="chip-row">
            {SHAPES.map((sh) => (
              <button key={sh.id} className="chip" aria-pressed={s.shape === sh.id} onClick={() => set({ shape: sh.id })}>{sh.label}</button>
            ))}
          </div>
        </div>
        <div className="field">
          <span className="field-label">Background color</span>
          <ColorSwatches value={s.bg} onChange={(bg) => set({ bg })} colors={BG} label="Sticker color" />
        </div>
        <div className="field">
          <span className="field-label">Decorations</span>
          <div className="chip-row">
            {DECOS.map((d) => (
              <button key={d.id} className="chip" aria-pressed={s.deco === d.id} onClick={() => set({ deco: d.id, seed: randInt(1, 99999) })}>{d.label}</button>
            ))}
          </div>
        </div>
        <label className="setting-row inline-toggle">
          <span><strong>White die-cut border</strong></span>
          <span className="toggle">
            <input type="checkbox" role="switch" checked={s.outline} onChange={(e) => set({ outline: e.target.checked })} aria-label="White die-cut border" />
            <span />
          </span>
        </label>
      </section>
    </div>
  );
}
