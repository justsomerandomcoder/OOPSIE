import { useCallback, useEffect, useRef, useState } from 'react';
import { Download, Shuffle } from 'lucide-react';
import ColorSwatches from '../components/ColorSwatches';
import SillyButton from '../components/SillyButton';
import { useApp } from '../context/AppContext';
import { toolQuips } from '../data/messages';
import {
  EMOJI_FONT, FONT_OPTIONS, downloadCanvas, ensureFonts, fitText, getFont, heartPath, roundRect, seeded, slugify, starPath,
} from '../utils/canvas';
import { deckPick, pick, randInt } from '../utils/random';

const W = 1200;
const H = 840;

const CARD_TYPES = {
  birthday: { label: 'Birthday', emoji: '🎂', title: 'Happy Birthday!', message: 'Another year of being wonderful. Wishing you cake, chaos and all the good things.', bg: '#ffc8dd', decoration: 'confetti', font: 'fredoka' },
  friendship: { label: 'Friendship', emoji: '🤝', title: 'You’re My Favorite', message: 'Thanks for being the kind of friend who laughs at my worst jokes. Never change.', bg: '#cdb4f6', decoration: 'hearts', font: 'caveat' },
  appreciation: { label: 'Appreciation', emoji: '💐', title: 'You Are Appreciated', message: 'Just a little note to say: what you do matters, and people notice.', bg: '#ffeccf', decoration: 'flowers', font: 'nunito' },
  congrats: { label: 'Congrats', emoji: '🎉', title: 'Congratulations!', message: 'You did the thing! We always knew you could. (We had a feeling, anyway.)', bg: '#bde0fe', decoration: 'stars', font: 'fredoka' },
  thanks: { label: 'Thank you', emoji: '🙏', title: 'Thank You!', message: 'Your kindness made my day a little brighter. I owe you one. Maybe two.', bg: '#c8f0de', decoration: 'polka', font: 'pacifico' },
};

const RANDOM_TITLES = ['Just Because', 'Hey, You!', 'A Tiny Note', 'Surprise!', 'Thinking of You', 'You Rock', 'Hello, Legend'];
const RANDOM_MESSAGES = [
  'No reason. I just think you’re great and wanted it in writing.',
  'This card was sent for absolutely no reason. Enjoy it anyway.',
  'You are the human equivalent of a warm cookie.',
  'If you were a vegetable, you’d be a cute-cumber.',
  'May your coffee be strong and your inbox be empty.',
  'Reminder: you are doing amazing. Even on the bad days.',
];

const EMOJIS = ['🎂', '🎉', '💖', '🌸', '⭐', '🌈', '🎁', '🧁', '🐱', '🐶', '🦄', '🍀', '☀️', '🌙', '🍰', '🎈', '💐', '🙏', '🤝', '👑', '🫶', '🐣', '🍓', '✨'];
const BG_COLORS = ['#ffc8dd', '#cdb4f6', '#bde0fe', '#ffeccf', '#c8f0de', '#ffd6a5', '#2d2640', '#ffffff'];
const LAYOUTS = [
  { id: 'classic', label: 'Classic' },
  { id: 'split', label: 'Split' },
  { id: 'postcard', label: 'Postcard' },
  { id: 'minimal', label: 'Minimal' },
];
const DECORATIONS = [
  { id: 'none', label: 'None' },
  { id: 'confetti', label: 'Confetti' },
  { id: 'hearts', label: 'Hearts' },
  { id: 'stars', label: 'Stars' },
  { id: 'polka', label: 'Polka' },
  { id: 'flowers', label: 'Flowers' },
];

const isDark = (hex) => {
  const h = hex.replace('#', '');
  const [r, g, b] = [0, 2, 4].map((i) => parseInt(h.slice(i, i + 2), 16));
  return (r * 299 + g * 587 + b * 114) / 1000 < 140;
};
const mix = (hex, target, amt) => {
  const p = (x) => [0, 2, 4].map((i) => parseInt(x.replace('#', '').slice(i, i + 2), 16));
  const a = p(hex);
  const b = p(target);
  return `rgb(${a.map((v, i) => Math.round(v + (b[i] - v) * amt)).join(',')})`;
};

/* ---------- drawing ---------- */
function drawDecoration(ctx, kind, x, y, w, h, bg, seed) {
  if (kind === 'none') return;
  const rnd = seeded(seed);
  const dark = isDark(bg);
  const palette = dark ? ['#ffc8dd', '#cdb4f6', '#bde0fe', '#ffeccf'] : ['#ffffff', mix(bg, '#2d2640', 0.25), '#ff8fb8', '#9b7ede', '#ffd76a'];
  ctx.save();
  ctx.beginPath();
  ctx.rect(x, y, w, h);
  ctx.clip();
  if (kind === 'polka') {
    ctx.fillStyle = dark ? 'rgba(255,255,255,.12)' : 'rgba(255,255,255,.55)';
    const gap = 70;
    for (let yy = y; yy < y + h + gap; yy += gap)
      for (let xx = x + ((yy / gap) % 2 ? gap / 2 : 0); xx < x + w + gap; xx += gap) {
        ctx.beginPath();
        ctx.arc(xx, yy, 14, 0, Math.PI * 2);
        ctx.fill();
      }
  } else {
    const count = kind === 'confetti' ? 90 : 34;
    for (let i = 0; i < count; i++) {
      const cx = x + rnd() * w;
      const cy = y + rnd() * h;
      const s = kind === 'confetti' ? 10 + rnd() * 16 : 22 + rnd() * 34;
      ctx.fillStyle = palette[Math.floor(rnd() * palette.length)];
      ctx.globalAlpha = 0.65 + rnd() * 0.35;
      ctx.save();
      ctx.translate(cx, cy);
      ctx.rotate(rnd() * Math.PI * 2);
      if (kind === 'confetti') {
        if (rnd() > 0.5) ctx.fillRect(-s / 2, -s / 4, s, s / 2);
        else {
          ctx.beginPath();
          ctx.arc(0, 0, s / 3, 0, Math.PI * 2);
          ctx.fill();
        }
      } else if (kind === 'hearts') {
        heartPath(ctx, 0, 0, s);
        ctx.fill();
      } else if (kind === 'stars') {
        starPath(ctx, 0, 0, s / 2, s / 4.4);
        ctx.fill();
      } else if (kind === 'flowers') {
        for (let p = 0; p < 5; p++) {
          ctx.beginPath();
          ctx.ellipse(Math.cos((p * 2 * Math.PI) / 5) * s * 0.32, Math.sin((p * 2 * Math.PI) / 5) * s * 0.32, s * 0.24, s * 0.24, 0, 0, Math.PI * 2);
          ctx.fill();
        }
        ctx.fillStyle = '#ffd76a';
        ctx.beginPath();
        ctx.arc(0, 0, s * 0.18, 0, Math.PI * 2);
        ctx.fill();
      }
      ctx.restore();
    }
  }
  ctx.restore();
}

function drawTextBlock(ctx, s, { x, w, top, bottom, align, ink, accent }) {
  const font = getFont(s.font);
  const cx = align === 'center' ? x + w / 2 : x;
  ctx.textAlign = align;
  ctx.textBaseline = 'alphabetic';
  let y = top;

  if (s.recipient.trim()) {
    ctx.font = `700 34px 'Nunito', sans-serif`;
    ctx.fillStyle = ink;
    ctx.globalAlpha = 0.7;
    ctx.fillText(`Dear ${s.recipient.trim()},`, cx, y + 30);
    ctx.globalAlpha = 1;
    y += 62;
  }
  const t = fitText(ctx, s.title || ' ', { family: font.family, weight: font.weight, maxSize: font.id === 'caveat' ? 104 : 84, minSize: 40, maxWidth: w, maxLines: 2 });
  ctx.font = `${font.weight} ${t.size}px ${font.family}`;
  ctx.fillStyle = accent;
  const tl = t.size * (font.id === 'pacifico' ? 1.35 : 1.1);
  t.lines.forEach((line, i) => ctx.fillText(line, cx, y + t.size + i * tl));
  y += t.size + (t.lines.length - 1) * tl + 30;

  const reserve = s.sender.trim() ? 60 : 0;
  const avail = bottom - y - reserve;
  const msgFamily = font.id === 'pacifico' ? "'Nunito', sans-serif" : font.family;
  const msgWeight = font.id === 'pacifico' ? 700 : font.id === 'caveat' ? 700 : 600;
  const base = font.id === 'caveat' ? 46 : 36;
  let m = fitText(ctx, s.message, { family: msgFamily, weight: msgWeight, maxSize: base, minSize: 22, maxWidth: w, maxLines: 6 });
  let lh = m.size * 1.35;
  while (m.lines.length * lh > avail && m.size > 22) {
    m = fitText(ctx, s.message, { family: msgFamily, weight: msgWeight, maxSize: m.size - 2, minSize: 22, maxWidth: w, maxLines: 6 });
    lh = m.size * 1.35;
  }
  ctx.font = `${msgWeight} ${m.size}px ${msgFamily}`;
  ctx.fillStyle = ink;
  m.lines.forEach((line, i) => {
    if (y + m.size + i * lh <= bottom - reserve + 4) ctx.fillText(line, cx, y + m.size + i * lh);
  });

  if (s.sender.trim()) {
    ctx.font = `700 34px ${font.id === 'caveat' ? font.family : "'Nunito', sans-serif"}`;
    ctx.fillStyle = ink;
    ctx.globalAlpha = 0.8;
    ctx.textAlign = align === 'center' ? 'center' : 'left';
    ctx.fillText(`— ${s.sender.trim()}`, cx, bottom);
    ctx.globalAlpha = 1;
  }
}

function drawEmoji(ctx, emoji, x, y, size, rotation = 0) {
  ctx.save();
  ctx.translate(x, y);
  ctx.rotate(rotation);
  ctx.font = `${size}px ${EMOJI_FONT}`;
  ctx.textAlign = 'center';
  ctx.textBaseline = 'middle';
  ctx.fillText(emoji, 0, size * 0.05);
  ctx.restore();
}

export function drawCard(ctx, s) {
  const bg = s.bg;
  const darkBg = isDark(bg);
  const INK = '#2d2640';
  const accentOnWhite = darkBg ? bg : mix(bg, INK, 0.55);
  ctx.clearRect(0, 0, W, H);
  ctx.fillStyle = bg;
  ctx.fillRect(0, 0, W, H);

  if (s.layout === 'classic') {
    drawDecoration(ctx, s.decoration, 0, 0, W, H, bg, s.seed);
    ctx.save();
    ctx.shadowColor = 'rgba(45,38,64,.18)';
    ctx.shadowBlur = 30;
    ctx.shadowOffsetY = 10;
    ctx.fillStyle = '#fffdf9';
    roundRect(ctx, 80, 70, W - 160, H - 140, 36);
    ctx.fill();
    ctx.restore();
    ctx.strokeStyle = mix(bg, '#ffffff', 0.3);
    ctx.lineWidth = 4;
    ctx.setLineDash([2, 12]);
    ctx.lineCap = 'round';
    roundRect(ctx, 100, 90, W - 200, H - 180, 26);
    ctx.stroke();
    ctx.setLineDash([]);
    drawEmoji(ctx, s.emoji, W / 2, 175, 120);
    drawTextBlock(ctx, s, { x: 150, w: W - 300, top: 245, bottom: H - 125, align: 'center', ink: INK, accent: accentOnWhite });
  } else if (s.layout === 'split') {
    const lw = Math.round(W * 0.42);
    drawDecoration(ctx, s.decoration, 0, 0, lw, H, bg, s.seed);
    ctx.fillStyle = '#fffdf9';
    ctx.fillRect(lw, 0, W - lw, H);
    ctx.save();
    ctx.shadowColor = 'rgba(45,38,64,.2)';
    ctx.shadowBlur = 24;
    ctx.fillStyle = darkBg ? 'rgba(255,255,255,.1)' : 'rgba(255,255,255,.55)';
    ctx.beginPath();
    ctx.arc(lw / 2, H / 2, 190, 0, Math.PI * 2);
    ctx.fill();
    ctx.restore();
    drawEmoji(ctx, s.emoji, lw / 2, H / 2, 230, -0.08);
    drawTextBlock(ctx, s, { x: lw + 70, w: W - lw - 140, top: 90, bottom: H - 90, align: 'left', ink: INK, accent: accentOnWhite });
  } else if (s.layout === 'postcard') {
    drawDecoration(ctx, s.decoration, 0, 0, W, H, bg, s.seed);
    const ink = darkBg ? '#ffffff' : INK;
    drawEmoji(ctx, s.emoji, 130, 130, 110, -0.2);
    drawEmoji(ctx, s.emoji, W - 130, H - 120, 90, 0.25);
    ctx.save();
    ctx.fillStyle = darkBg ? 'rgba(0,0,0,.25)' : 'rgba(255,255,255,.72)';
    roundRect(ctx, 200, 110, W - 400, H - 220, 40);
    ctx.fill();
    ctx.restore();
    drawTextBlock(ctx, s, { x: 250, w: W - 500, top: 150, bottom: H - 160, align: 'center', ink, accent: ink });
  } else {
    // minimal
    ctx.fillStyle = '#fffdf9';
    ctx.fillRect(0, 0, W, H);
    ctx.fillStyle = bg;
    ctx.fillRect(0, 0, W, 26);
    ctx.fillRect(0, H - 26, W, 26);
    drawDecoration(ctx, s.decoration, 0, 26, W, 90, isDark(bg) ? bg : mix(bg, '#ffffff', 0.2), s.seed);
    drawDecoration(ctx, s.decoration, 0, H - 116, W, 90, isDark(bg) ? bg : mix(bg, '#ffffff', 0.2), s.seed + 7);
    drawEmoji(ctx, s.emoji, W / 2, 200, 100);
    drawTextBlock(ctx, s, { x: 160, w: W - 320, top: 260, bottom: H - 150, align: 'center', ink: INK, accent: accentOnWhite });
  }
}

const initialState = () => ({
  type: 'birthday',
  recipient: '',
  sender: '',
  layout: 'classic',
  seed: 42,
  ...CARD_TYPES.birthday,
});

export default function CardMaker({ tool }) {
  const { recordAction, toast, pipSay } = useApp();
  const canvasRef = useRef(null);
  const [s, setS] = useState(initialState);
  const [fontsReady, setFontsReady] = useState(false);
  const [busy, setBusy] = useState(false);
  const set = (patch) => setS((p) => ({ ...p, ...patch }));

  useEffect(() => {
    ensureFonts().then(() => setFontsReady(true));
  }, []);

  const redraw = useCallback(() => {
    const c = canvasRef.current;
    if (!c) return;
    drawCard(c.getContext('2d'), s);
  }, [s]);

  useEffect(() => {
    redraw();
  }, [redraw, fontsReady]);

  const chooseType = (type) => {
    if (type === 'random') {
      const t = pick(Object.values(CARD_TYPES));
      set({
        type,
        title: pick(RANDOM_TITLES),
        message: pick(RANDOM_MESSAGES),
        emoji: pick(EMOJIS),
        bg: pick(BG_COLORS.filter((c) => c !== '#ffffff')),
        decoration: pick(DECORATIONS).id,
        layout: pick(LAYOUTS).id,
        font: pick(FONT_OPTIONS).id,
        seed: randInt(1, 99999),
        _from: t.label,
      });
    } else set({ type, ...CARD_TYPES[type] });
  };

  const download = async () => {
    setBusy(true);
    try {
      await ensureFonts();
      redraw();
      await downloadCanvas(canvasRef.current, `oopsie-card-${slugify(s.recipient || s.title)}.png`);
      recordAction(tool.id, (st) => ({ cardsCreated: st.cardsCreated + 1 }));
      toast(deckPick('card-quip', toolQuips['card-maker']), { emoji: '💌', title: 'Card downloaded' });
    } catch {
      toast('The export hiccupped. Try again?', { emoji: '😵', type: 'oopsie' });
      pipSay('That wasn’t supposed to happen.', 'shocked');
    } finally {
      setBusy(false);
    }
  };

  return (
    <div className="tool-layout editor">
      <section className="editor-preview">
        <div className="canvas-frame card-frame">
          <canvas ref={canvasRef} width={W} height={H} className="preview-canvas" aria-label="Card preview" role="img" />
        </div>
        <div className="tool-actions center">
          <SillyButton className="btn btn-primary btn-lg" onClick={download} disabled={busy}>
            <Download size={18} /> {busy ? 'Exporting…' : 'Download PNG'}
          </SillyButton>
          <button className="btn btn-ghost btn-lg" onClick={() => chooseType('random')}>
            <Shuffle size={18} /> Random card
          </button>
        </div>
      </section>

      <section className="card editor-panel">
        <div className="field">
          <span className="field-label">Card type</span>
          <div className="chip-row">
            {Object.entries(CARD_TYPES).map(([id, t]) => (
              <button key={id} className="chip" aria-pressed={s.type === id} onClick={() => chooseType(id)}>
                {t.emoji} {t.label}
              </button>
            ))}
            <button className="chip" aria-pressed={s.type === 'random'} onClick={() => chooseType('random')}>
              🎲 Random
            </button>
          </div>
        </div>

        <div className="field-pair">
          <div className="field">
            <label htmlFor="c-to">Recipient</label>
            <input id="c-to" className="input" value={s.recipient} maxLength={40} placeholder="Who’s it for?" onChange={(e) => set({ recipient: e.target.value })} />
          </div>
          <div className="field">
            <label htmlFor="c-from">From</label>
            <input id="c-from" className="input" value={s.sender} maxLength={40} placeholder="Your name" onChange={(e) => set({ sender: e.target.value })} />
          </div>
        </div>
        <div className="field">
          <label htmlFor="c-title">Title</label>
          <input id="c-title" className="input" value={s.title} maxLength={50} onChange={(e) => set({ title: e.target.value })} />
        </div>
        <div className="field">
          <label htmlFor="c-msg">Message <span className="faint">{s.message.length}/240</span></label>
          <textarea id="c-msg" className="textarea" value={s.message} maxLength={240} rows={3} onChange={(e) => set({ message: e.target.value })} />
        </div>

        <div className="field">
          <span className="field-label">Template</span>
          <div className="chip-row">
            {LAYOUTS.map((l) => (
              <button key={l.id} className="chip" aria-pressed={s.layout === l.id} onClick={() => set({ layout: l.id })}>{l.label}</button>
            ))}
          </div>
        </div>
        <div className="field">
          <span className="field-label">Background color</span>
          <ColorSwatches value={s.bg} onChange={(bg) => set({ bg })} colors={BG_COLORS} label="Background color" />
        </div>
        <div className="field">
          <span className="field-label">Decorations</span>
          <div className="chip-row">
            {DECORATIONS.map((d) => (
              <button key={d.id} className="chip" aria-pressed={s.decoration === d.id} onClick={() => set({ decoration: d.id, seed: d.id === s.decoration ? randInt(1, 99999) : s.seed })}>
                {d.label}
              </button>
            ))}
          </div>
        </div>
        <div className="field">
          <span className="field-label">Font</span>
          <div className="chip-row">
            {FONT_OPTIONS.map((f) => (
              <button key={f.id} className="chip font-chip" style={{ fontFamily: f.family }} aria-pressed={s.font === f.id} onClick={() => set({ font: f.id })}>
                {f.label}
              </button>
            ))}
          </div>
        </div>
        <div className="field">
          <span className="field-label">Emoji</span>
          <div className="emoji-grid">
            {EMOJIS.map((e) => (
              <button key={e} className={`emoji-btn ${s.emoji === e ? 'selected' : ''}`} onClick={() => set({ emoji: e })} aria-label={`Emoji ${e}`} aria-pressed={s.emoji === e}>
                {e}
              </button>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}
