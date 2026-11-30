import { useRef, useState } from 'react';
import { Plus, RotateCcw, Trash2, Disc3 } from 'lucide-react';
import Pip from '../components/Pip';
import { useApp } from '../context/AppContext';
import { toolQuips } from '../data/messages';
import { chance, deckPick, randInt } from '../utils/random';

const PRESETS = [
  { id: 'food', label: '🍕 What to eat', options: ['Pizza', 'Sushi', 'Tacos', 'Noodles', 'Salad', 'Burgers', 'Curry'] },
  { id: 'weekend', label: '🌤️ Weekend plans', options: ['Go outside', 'Movie marathon', 'Visit a friend', 'Clean the house', 'Nap', 'Try a new café'] },
  { id: 'movie', label: '🎬 Movie genre', options: ['Comedy', 'Horror', 'Rom-com', 'Sci-fi', 'Animated', 'Documentary'] },
  { id: 'chores', label: '🧹 Which chore', options: ['Dishes', 'Laundry', 'Vacuum', 'Take out trash', 'Water plants'] },
  { id: 'yesno', label: '🎱 Yes or no', options: ['Yes', 'No', 'Maybe', 'Ask again later'] },
];

const COLORS = ['#ffc8dd', '#cdb4f6', '#bde0fe', '#ffeccf', '#c8f0de', '#ffb3cf', '#e6dcff', '#b4d6fb'];

const point = (cx, cy, r, deg) => {
  const a = (deg * Math.PI) / 180;
  return [cx + r * Math.sin(a), cy - r * Math.cos(a)];
};

function Wheel({ options, rotation, duration }) {
  const n = options.length;
  const seg = 360 / n;
  const c = 150;
  const r = 140;
  return (
    <div className="wheel-wrap">
      <div className="wheel-pointer" aria-hidden="true" />
      <svg
        viewBox="0 0 300 300"
        className="wheel"
        style={{ transform: `rotate(${rotation}deg)`, transitionDuration: `${duration}ms` }}
        role="img"
        aria-label={`Decision wheel with ${n} options`}
      >
        <circle cx={c} cy={c} r={r + 6} fill="var(--surface)" stroke="var(--ink)" strokeWidth="4" />
        {options.map((opt, i) => {
          const start = i * seg;
          const end = start + seg;
          const [x1, y1] = point(c, c, r, start);
          const [x2, y2] = point(c, c, r, end);
          const large = seg > 180 ? 1 : 0;
          const mid = start + seg / 2;
          const [tx, ty] = point(c, c, r * 0.6, mid);
          const label = opt.length > 14 ? `${opt.slice(0, 13)}…` : opt;
          const fill = COLORS[i % COLORS.length];
          return (
            <g key={`${opt}-${i}`}>
              {n === 1 ? (
                <circle cx={c} cy={c} r={r} fill={fill} />
              ) : (
                <path d={`M${c},${c} L${x1},${y1} A${r},${r} 0 ${large} 1 ${x2},${y2} Z`} fill={fill} stroke="#fff" strokeWidth="2" />
              )}
              <text
                x={tx}
                y={ty}
                fill="#2d2640"
                fontFamily="Fredoka, sans-serif"
                fontWeight="600"
                fontSize={n > 8 ? 11 : 14}
                textAnchor="middle"
                dominantBaseline="middle"
                transform={`rotate(${mid - 90} ${tx} ${ty})`}
              >
                {label}
              </text>
            </g>
          );
        })}
        <circle cx={c} cy={c} r="20" fill="var(--ink)" />
        <circle cx={c} cy={c} r="8" fill="var(--pink-strong)" />
      </svg>
    </div>
  );
}

export default function DecisionMaker({ tool }) {
  const { recordAction, recordSpecial, reduceMotion, sound, stats } = useApp();
  const [options, setOptions] = useState(PRESETS[0].options);
  const [draft, setDraft] = useState('');
  const [rotation, setRotation] = useState(0);
  const [spinning, setSpinning] = useState(false);
  const [result, setResult] = useState(null);
  const timer = useRef(null);
  const duration = reduceMotion ? 400 : 4200;

  const add = (e) => {
    e.preventDefault();
    const v = draft.trim();
    if (!v) return;
    if (options.length >= 16) return;
    setOptions((o) => [...o, v.slice(0, 40)]);
    setDraft('');
  };

  const spin = () => {
    if (options.length < 2 || spinning) return;
    const n = options.length;
    const seg = 360 / n;
    const winner = randInt(0, n - 1);
    const jitter = (Math.random() - 0.5) * seg * 0.7;
    const target = (360 - (winner * seg + seg / 2 + jitter)) % 360;
    const current = ((rotation % 360) + 360) % 360;
    const delta = ((target - current + 360) % 360) + 360 * (reduceMotion ? 1 : randInt(5, 7));
    setRotation(rotation + delta);
    setSpinning(true);
    setResult(null);
    sound('tick');
    clearTimeout(timer.current);
    timer.current = setTimeout(() => {
      const special = chance(0.025);
      const quip = chance(0.55) ? deckPick('decide', toolQuips['decision-maker']) : null;
      setResult({ value: options[winner], quip, special });
      setSpinning(false);
      sound('success');
      recordAction(tool.id, (s) => ({ decisions: s.decisions + 1 }));
      if (special) recordSpecial();
    }, duration + 100);
  };

  const reset = () => {
    clearTimeout(timer.current);
    setSpinning(false);
    setResult(null);
    setRotation(0);
    setOptions([]);
  };

  return (
    <div className="tool-layout two-col decide">
      <section className="card wheel-card">
        <Wheel options={options.length ? options : ['Add options']} rotation={rotation} duration={duration} />
        <div className="wheel-controls">
          <button className="btn btn-primary btn-lg" onClick={spin} disabled={spinning || options.length < 2}>
            <Disc3 size={20} /> {spinning ? 'Spinning…' : 'Spin the wheel'}
          </button>
        </div>
        <div className="decide-result" aria-live="polite">
          {result ? (
            <div className={`result-pop ${result.special ? 'special' : ''}`}>
              <Pip expression={result.special ? 'shocked' : 'excited'} size={56} />
              <div>
                <span className="mood-k">{result.special ? 'The wheel landed exactly on a line. Pip broke the tie:' : 'The wheel has chosen'}</span>
                <strong className="result-value">{result.value}</strong>
                {result.quip && <p className="muted result-quip">{result.quip}</p>}
              </div>
            </div>
          ) : (
            <p className="muted center">{options.length < 2 ? 'Add at least two options to spin.' : spinning ? 'Fate is thinking…' : `Spun ${stats.decisions} times so far.`}</p>
          )}
        </div>
      </section>

      <aside className="card">
        <div className="field-label">Presets</div>
        <div className="chip-row preset-row">
          {PRESETS.map((p) => (
            <button key={p.id} className="chip" disabled={spinning} onClick={() => { setOptions(p.options); setResult(null); }}>
              {p.label}
            </button>
          ))}
        </div>

        <form className="input-row add-option" onSubmit={add}>
          <input
            className="input"
            placeholder="Add an option…"
            value={draft}
            onChange={(e) => setDraft(e.target.value)}
            maxLength={40}
            aria-label="New option"
            disabled={spinning}
          />
          <button className="btn btn-lav" type="submit" disabled={!draft.trim() || spinning || options.length >= 16}>
            <Plus size={16} /> Add
          </button>
        </form>

        {options.length === 0 ? (
          <div className="empty small-empty">
            <Pip expression="confused" size={56} />
            <p>No options yet. Add a few, or pick a preset above.</p>
          </div>
        ) : (
          <ul className="option-list">
            {options.map((o, i) => (
              <li key={`${o}-${i}`}>
                <span className="opt-dot" style={{ background: COLORS[i % COLORS.length] }} />
                <span className="opt-text">{o}</span>
                <button className="icon-btn danger" disabled={spinning} onClick={() => setOptions((arr) => arr.filter((_, j) => j !== i))} aria-label={`Remove ${o}`}>
                  <Trash2 size={14} />
                </button>
              </li>
            ))}
          </ul>
        )}
        <div className="option-foot">
          <span className="muted small">{options.length}/16 options</span>
          <button className="btn btn-ghost btn-sm" onClick={reset}>
            <RotateCcw size={14} /> Reset
          </button>
        </div>
      </aside>
    </div>
  );
}
