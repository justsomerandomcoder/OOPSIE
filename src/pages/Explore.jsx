import { useMemo, useState } from 'react';
import { Search, X } from 'lucide-react';
import ToolCard from '../components/ToolCard';
import Pip from '../components/Pip';
import { TOOLS } from '../data/tools';
import { useApp } from '../context/AppContext';
import useDocumentTitle from '../hooks/useDocumentTitle';

const FILTERS = [
  { id: 'all', label: 'All tools' },
  { id: 'favorites', label: 'Favorites' },
  { id: 'make', label: 'Make things' },
  { id: 'random', label: 'Random stuff' },
];
const MAKERS = ['card-maker', 'sticker-maker', 'quiz-maker'];
const RANDOMS = ['name-generator', 'mood-generator', 'decision-maker'];

export default function Explore() {
  useDocumentTitle('Explore');
  const { favorites } = useApp();
  const [query, setQuery] = useState('');
  const [filter, setFilter] = useState('all');

  const results = useMemo(() => {
    const q = query.trim().toLowerCase();
    return TOOLS.filter((t) => {
      if (filter === 'favorites' && !favorites.includes(t.id)) return false;
      if (filter === 'make' && !MAKERS.includes(t.id)) return false;
      if (filter === 'random' && !RANDOMS.includes(t.id)) return false;
      if (!q) return true;
      return [t.name, t.tagline, t.description, ...t.keywords].join(' ').toLowerCase().includes(q);
    });
  }, [query, filter, favorites]);

  return (
    <div className="container">
      <header className="page-head">
        <span className="eyebrow">Explore</span>
        <h1>All the little tools</h1>
        <p className="muted">Useful, mostly. Search for something or just poke around.</p>
      </header>

      <div className="explore-bar">
        <div className="search">
          <Search size={18} aria-hidden="true" />
          <input
            className="input"
            type="search"
            placeholder="Search tools… try “birthday” or “wheel”"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            aria-label="Search tools"
          />
          {query && (
            <button className="icon-btn search-clear" onClick={() => setQuery('')} aria-label="Clear search">
              <X size={16} />
            </button>
          )}
        </div>
        <div className="chip-row" role="tablist" aria-label="Filter tools">
          {FILTERS.map((f) => (
            <button key={f.id} role="tab" aria-selected={filter === f.id} className="chip" onClick={() => setFilter(f.id)}>
              {f.label}
              {f.id === 'favorites' && favorites.length > 0 && ` (${favorites.length})`}
            </button>
          ))}
        </div>
      </div>

      {results.length ? (
        <div className="tool-grid">
          {results.map((t) => (
            <ToolCard key={t.id} tool={t} />
          ))}
        </div>
      ) : (
        <div className="empty">
          <Pip expression={filter === 'favorites' && !query ? 'disappointed' : 'confused'} size={80} />
          {filter === 'favorites' && !query ? (
            <>
              <h3>No favorites yet</h3>
              <p>Tap the little heart on any tool to keep it here. Pip won’t be offended if it’s not this one.</p>
            </>
          ) : (
            <>
              <h3>Nothing matches “{query}”</h3>
              <p>We looked everywhere. Even under the couch. Try a different word?</p>
              <button className="btn btn-ghost btn-sm" onClick={() => { setQuery(''); setFilter('all'); }}>
                Show everything
              </button>
            </>
          )}
        </div>
      )}
    </div>
  );
}
