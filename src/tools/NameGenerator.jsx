import { useEffect, useState } from 'react';
import { Copy, Heart, RefreshCw, Trash2 } from 'lucide-react';
import SillyButton from '../components/SillyButton';
import Pip from '../components/Pip';
import { NAME_CATEGORIES, generateNames } from '../data/names';
import { useApp } from '../context/AppContext';
import useCopy from '../hooks/useCopy';
import { deckPick } from '../utils/random';
import { toolQuips } from '../data/messages';

export default function NameGenerator({ tool }) {
  const { recordAction, recordSpecial, stats, updateStats, toast, pipSay } = useApp();
  const copy = useCopy();
  const [category, setCategory] = useState('usernames');
  const [names, setNames] = useState([]);
  const [legendary, setLegendary] = useState(null);
  const [round, setRound] = useState(0);
  const favorites = stats.favoriteNames || [];

  const generate = (cat = category) => {
    const res = generateNames(cat, 6);
    setNames(res.names);
    setLegendary(res.legendary);
    setRound((r) => r + 1);
    recordAction(tool.id, (s) => ({ namesGenerated: s.namesGenerated + res.names.length }));
    if (res.legendary) {
      recordSpecial();
      pipSay('Wait. Is that a LEGENDARY name? I’m shaking.', 'shocked', 5000);
    }
  };

  // Show a first batch on arrival without counting it as a "use".
  useEffect(() => {
    setNames(generateNames('usernames', 6).names);
  }, []);

  const changeCategory = (id) => {
    setCategory(id);
    generate(id);
  };

  const toggleFav = (name) => {
    const has = favorites.includes(name);
    updateStats((s) => ({
      favoriteNames: has ? s.favoriteNames.filter((n) => n !== name) : [name, ...(s.favoriteNames || [])].slice(0, 100),
    }));
    if (!has) toast(round % 3 === 0 ? deckPick('name-quip', toolQuips['name-generator']) : `Saved “${name}”.`, { emoji: '💾' });
  };

  return (
    <div className="tool-layout two-col names">
      <section className="card">
        <div className="field-label">Pick a category</div>
        <div className="chip-row name-cats" role="tablist" aria-label="Name categories">
          {NAME_CATEGORIES.map((c) => (
            <button key={c.id} role="tab" aria-selected={category === c.id} className="chip" onClick={() => changeCategory(c.id)}>
              <span aria-hidden="true">{c.emoji}</span> {c.label}
            </button>
          ))}
        </div>

        <ul className="name-list" key={round} aria-live="polite">
          {names.map((n, i) => {
            const fav = favorites.includes(n);
            return (
              <li key={n} className={`name-item ${n === legendary ? 'legendary' : ''}`} style={{ animationDelay: `${i * 40}ms` }}>
                <span className="name-text">
                  {n === legendary && <span className="legend-tag">✦ Legendary</span>}
                  {n}
                </span>
                <div className="name-actions">
                  <button className="icon-btn" onClick={() => copy(n, `Copied “${n}”`)} aria-label={`Copy ${n}`}>
                    <Copy size={16} />
                  </button>
                  <button className={`icon-btn ${fav ? 'is-fav' : ''}`} onClick={() => toggleFav(n)} aria-pressed={fav} aria-label={fav ? `Unsave ${n}` : `Save ${n}`}>
                    <Heart size={16} fill={fav ? 'currentColor' : 'none'} />
                  </button>
                </div>
              </li>
            );
          })}
        </ul>
        <div className="tool-actions">
          <SillyButton onClick={() => generate()} className="btn btn-primary">
            <RefreshCw size={17} /> Generate new names
          </SillyButton>
          <span className="muted small">{stats.namesGenerated} names generated so far</span>
        </div>
      </section>

      <aside className="card">
        <h2 className="card-title"><Heart size={18} /> Saved names</h2>
        {favorites.length === 0 ? (
          <div className="empty small-empty">
            <Pip expression="confused" size={56} />
            <p>Tap the heart on a name to keep it. They’ll be safe here. Probably.</p>
          </div>
        ) : (
          <>
            <ul className="fav-names">
              {favorites.map((n) => (
                <li key={n}>
                  <span>{n}</span>
                  <div className="name-actions">
                    <button className="icon-btn" onClick={() => copy(n, `Copied “${n}”`)} aria-label={`Copy ${n}`}>
                      <Copy size={14} />
                    </button>
                    <button className="icon-btn danger" onClick={() => toggleFav(n)} aria-label={`Remove ${n}`}>
                      <Trash2 size={14} />
                    </button>
                  </div>
                </li>
              ))}
            </ul>
            <button className="btn btn-ghost btn-sm" onClick={() => copy(favorites.join('\n'), 'Copied all saved names')}>
              <Copy size={14} /> Copy all
            </button>
          </>
        )}
      </aside>
    </div>
  );
}
