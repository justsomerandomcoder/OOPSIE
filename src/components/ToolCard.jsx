import { Link } from 'react-router-dom';
import { Heart } from 'lucide-react';
import { useApp } from '../context/AppContext';

export default function ToolCard({ tool, compact = false }) {
  const { favorites, toggleFavorite, stats } = useApp();
  const fav = favorites.includes(tool.id);
  const uses = stats.toolUses[tool.id] || 0;
  return (
    <article className={`tool-card tone-${tool.color} ${compact ? 'compact' : ''}`}>
      <Link to={`/tools/${tool.id}`} className="tool-card-link" aria-label={`Open ${tool.name}`}>
        <span className="tool-card-emoji" aria-hidden="true">{tool.emoji}</span>
        <h3>{tool.name}</h3>
        {!compact && <p>{tool.tagline}</p>}
        {uses > 0 && !compact && <span className="tool-card-uses">Used {uses}×</span>}
      </Link>
      <button
        className={`fav-btn ${fav ? 'is-fav' : ''}`}
        onClick={() => toggleFavorite(tool.id)}
        aria-pressed={fav}
        aria-label={fav ? `Remove ${tool.name} from favorites` : `Add ${tool.name} to favorites`}
      >
        <Heart size={18} fill={fav ? 'currentColor' : 'none'} />
      </button>
    </article>
  );
}
