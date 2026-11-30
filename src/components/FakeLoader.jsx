import { useEffect, useState } from 'react';
import { loadingMessages } from '../data/messages';
import { shuffle } from '../utils/random';
import Pip from './Pip';

// A loading sequence that ALWAYS finishes. Duration is fixed, messages rotate.
export default function FakeLoader({ duration = 1600, onDone, messages, compact = false }) {
  const [lines] = useState(() => shuffle(messages || loadingMessages).slice(0, 3));
  const [i, setI] = useState(0);
  const [progress, setProgress] = useState(0);

  useEffect(() => {
    const start = performance.now();
    let raf;
    const step = (t) => {
      const p = Math.min(1, (t - start) / duration);
      setProgress(p);
      setI(Math.min(lines.length - 1, Math.floor(p * lines.length)));
      if (p < 1) raf = requestAnimationFrame(step);
    };
    raf = requestAnimationFrame(step);
    // A timer guarantees completion even if rAF is throttled (background tab).
    const done = setTimeout(() => onDone?.(), duration);
    return () => {
      cancelAnimationFrame(raf);
      clearTimeout(done);
    };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  return (
    <div className={`fake-loader ${compact ? 'compact' : ''}`} role="status" aria-live="polite">
      {!compact && <Pip expression="confused" size={64} bob />}
      <p className="fake-loader-text">{lines[i]}</p>
      <div className="fake-loader-bar">
        <span style={{ transform: `scaleX(${progress})` }} />
      </div>
    </div>
  );
}
