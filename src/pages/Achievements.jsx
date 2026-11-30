import { useState } from 'react';
import { Lock } from 'lucide-react';
import Pip from '../components/Pip';
import { ACHIEVEMENTS, achievementProgress } from '../data/achievements';
import { useApp } from '../context/AppContext';
import useDocumentTitle from '../hooks/useDocumentTitle';

const FILTERS = ['all', 'unlocked', 'locked'];

export default function Achievements() {
  useDocumentTitle('Achievements');
  const { stats, unlocked } = useApp();
  const [filter, setFilter] = useState('all');
  const total = ACHIEVEMENTS.length;
  const done = ACHIEVEMENTS.filter((a) => unlocked[a.id]).length;
  const pct = Math.round((done / total) * 100);

  const list = ACHIEVEMENTS.filter((a) => {
    if (filter === 'unlocked') return unlocked[a.id];
    if (filter === 'locked') return !unlocked[a.id];
    return true;
  });

  const mood = pct === 100 ? 'excited' : pct >= 50 ? 'happy' : pct > 0 ? 'mischievous' : 'sleepy';
  const caption =
    pct === 100
      ? 'You did everything. Pip is genuinely concerned about your free time.'
      : pct >= 50
        ? 'Over halfway. This is either dedication or procrastination.'
        : pct > 0
          ? 'A promising start. Pip is watching with interest.'
          : 'No trophies yet. Go use a tool, any tool. Pip believes in you.';

  return (
    <div className="container">
      <header className="page-head">
        <span className="eyebrow">Achievements</span>
        <h1>Your trophy shelf</h1>
        <p className="muted">Earned by actually doing things. We checked.</p>
      </header>

      <div className="ach-summary card">
        <Pip expression={mood} size={96} />
        <div className="ach-summary-body">
          <div className="ach-count">
            <strong>{done}</strong>
            <span className="muted"> / {total} unlocked</span>
          </div>
          <div className="progress" role="progressbar" aria-valuenow={pct} aria-valuemin={0} aria-valuemax={100} aria-label="Achievement progress">
            <span style={{ width: `${pct}%` }} />
          </div>
          <p className="muted">{caption}</p>
        </div>
        <dl className="ach-stats">
          <div><dt>Visits</dt><dd>{stats.visitDays.length} {stats.visitDays.length === 1 ? 'day' : 'days'}</dd></div>
          <div><dt>Interactions</dt><dd>{stats.interactions}</dd></div>
          <div><dt>Events seen</dt><dd>{stats.eventsSeen}</dd></div>
        </dl>
      </div>

      <div className="chip-row ach-filters" role="tablist" aria-label="Filter achievements">
        {FILTERS.map((f) => (
          <button key={f} role="tab" aria-selected={filter === f} className="chip" onClick={() => setFilter(f)}>
            {f[0].toUpperCase() + f.slice(1)}
          </button>
        ))}
      </div>

      {list.length === 0 ? (
        <div className="empty">
          <Pip expression={filter === 'unlocked' ? 'disappointed' : 'excited'} size={72} />
          <h3>{filter === 'unlocked' ? 'No achievements yet' : 'Everything unlocked!'}</h3>
          <p>{filter === 'unlocked' ? 'Your shelf is ready and waiting.' : 'There is nothing left to unlock. Impressive. Slightly alarming.'}</p>
        </div>
      ) : (
        <ul className="ach-grid">
          {list.map((a) => {
            const isOpen = Boolean(unlocked[a.id]);
            const prog = achievementProgress(a, stats);
            const hidden = a.secret && !isOpen;
            return (
              <li key={a.id} className={`ach-card ${isOpen ? 'unlocked' : 'locked'}`}>
                <div className="ach-emoji" aria-hidden="true">
                  {hidden ? '❔' : a.emoji}
                  {!isOpen && <span className="ach-lock"><Lock size={12} /></span>}
                </div>
                <div className="ach-body">
                  <h3>{hidden ? 'Secret achievement' : a.title}</h3>
                  <p>{hidden ? 'Keep exploring. Something unexpected might happen.' : a.description}</p>
                  {isOpen ? (
                    <span className="ach-date">Unlocked {new Date(unlocked[a.id]).toLocaleDateString()}</span>
                  ) : (
                    !hidden &&
                    a.target > 1 && (
                      <div className="ach-progress">
                        <div className="progress"><span style={{ width: `${(prog.current / prog.target) * 100}%` }} /></div>
                        <span>{prog.current}/{prog.target}</span>
                      </div>
                    )
                  )}
                </div>
              </li>
            );
          })}
        </ul>
      )}
    </div>
  );
}
