import { useState } from 'react';
import { Copy, RefreshCw } from 'lucide-react';
import FakeLoader from '../components/FakeLoader';
import SillyButton from '../components/SillyButton';
import Pip from '../components/Pip';
import { MOODS, SPECIAL_MOOD } from '../data/moods';
import { useApp } from '../context/AppContext';
import useCopy from '../hooks/useCopy';
import { chance, pick } from '../utils/random';

const PIP_FOR = {
  happy: 'happy', tired: 'sleepy', stressed: 'shocked', bored: 'disappointed', excited: 'excited',
  sad: 'disappointed', angry: 'mischievous', chill: 'happy', anxious: 'confused', chaotic: 'mischievous',
};

// Pick a readable text color for any background.
const inkFor = (hex) => {
  const h = hex.replace('#', '');
  const [r, g, b] = [0, 2, 4].map((i) => parseInt(h.slice(i, i + 2), 16));
  return (r * 299 + g * 587 + b * 114) / 1000 > 150 ? '#2d2640' : '#ffffff';
};

const LOADING = ['Reading your aura…', 'Consulting the feelings council…', 'Measuring vibes in milliPips…', 'Almost done. Probably.', 'Misinterpreting your emotions…'];

export default function MoodGenerator({ tool }) {
  const { recordAction, recordSpecial, pipSay, stats } = useApp();
  const copy = useCopy();
  const [mood, setMood] = useState(null);
  const [loading, setLoading] = useState(false);
  const [result, setResult] = useState(null);

  const build = (m) => {
    if (chance(0.03)) {
      recordSpecial();
      setTimeout(() => pipSay('A secret mood?! I didn’t even know that was possible.', 'shocked', 5000), 300);
      return { mood: m, special: true, ...SPECIAL_MOOD, color: SPECIAL_MOOD.color };
    }
    return {
      mood: m,
      description: pick(m.descriptions),
      interpretation: pick(m.interpretations),
      color: pick(m.colors),
      recommendation: pick(m.recommendations),
      activity: pick(m.activities),
    };
  };

  const run = (m) => {
    setMood(m);
    setResult(null);
    setLoading(true);
    recordAction(tool.id, (s) => ({
      moodsTried: s.moodsTried.includes(m.id) ? s.moodsTried : [...s.moodsTried, m.id],
    }));
  };

  const onLoaded = () => {
    setResult(build(mood));
    setLoading(false);
  };

  const copyResult = () => {
    if (!result) return;
    copy(
      `My mood: ${result.mood.label} ${result.mood.emoji}\n${result.description}\nColor: ${result.color[0]} (${result.color[1]})\nTry: ${result.activity}\n— via Oopsie`,
      'Mood copied. Share your feelings responsibly.',
    );
  };

  const bg = result?.color[1];
  const ink = bg ? inkFor(bg) : undefined;

  return (
    <div className="tool-layout mood">
      <section className="card">
        <div className="field-label">How are you feeling right now?</div>
        <div className="mood-grid" role="radiogroup" aria-label="Moods">
          {MOODS.map((m) => (
            <button
              key={m.id}
              role="radio"
              aria-checked={mood?.id === m.id}
              className={`mood-btn ${mood?.id === m.id ? 'selected' : ''}`}
              onClick={() => run(m)}
              disabled={loading}
            >
              <span className="mood-emoji" aria-hidden="true">{m.emoji}</span>
              <span>{m.label}</span>
              {stats.moodsTried?.includes(m.id) && <span className="mood-tried" aria-label="tried before">•</span>}
            </button>
          ))}
        </div>
      </section>

      <section className="mood-result-wrap" aria-live="polite">
        {loading && (
          <div className="card">
            <FakeLoader duration={1400} messages={LOADING} onDone={onLoaded} />
          </div>
        )}
        {!loading && !result && (
          <div className="empty">
            <Pip expression="confused" size={80} />
            <h3>Pick a mood</h3>
            <p>We’ll give you a color, a description, an activity, and a deeply unprofessional interpretation.</p>
          </div>
        )}
        {!loading && result && (
          <article className={`mood-result ${result.special ? 'special' : ''}`} style={{ '--mood-bg': bg, '--mood-ink': ink }}>
            <header className="mood-result-head">
              <Pip expression={result.special ? 'excited' : PIP_FOR[result.mood.id]} size={84} />
              <div>
                <span className="mood-label">{result.special ? '✦ Secret mood unlocked' : `Mood: ${result.mood.label} ${result.mood.emoji}`}</span>
                <h2>{result.description}</h2>
              </div>
            </header>
            <div className="mood-color">
              <span className="mood-swatch" style={{ background: bg }} />
              <div>
                <span className="mood-k">Your color</span>
                <strong>{result.color[0]}</strong>
                <button className="mood-hex" onClick={() => copy(bg, `Copied ${bg}`)} aria-label={`Copy color ${bg}`}>
                  {bg} <Copy size={12} />
                </button>
              </div>
            </div>
            <dl className="mood-facts">
              <div>
                <dt>What this means</dt>
                <dd>{result.interpretation}</dd>
              </div>
              <div>
                <dt>Recommendation</dt>
                <dd>{result.recommendation}</dd>
              </div>
              <div>
                <dt>Try this</dt>
                <dd>{result.activity}</dd>
              </div>
            </dl>
            <div className="tool-actions">
              <SillyButton className="btn btn-primary" onClick={() => run(result.mood)}>
                <RefreshCw size={16} /> Reinterpret me
              </SillyButton>
              <button className="btn btn-ghost" onClick={copyResult}>
                <Copy size={16} /> Copy result
              </button>
            </div>
          </article>
        )}
      </section>
    </div>
  );
}
