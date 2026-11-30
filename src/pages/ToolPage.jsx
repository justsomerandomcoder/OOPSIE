import { useEffect } from 'react';
import { Link, useParams } from 'react-router-dom';
import { ArrowLeft, Heart } from 'lucide-react';
import { getTool } from '../data/tools';
import { useApp } from '../context/AppContext';
import useDocumentTitle from '../hooks/useDocumentTitle';
import NotFound from './NotFound';
import CardMaker from '../tools/CardMaker';
import NameGenerator from '../tools/NameGenerator';
import MoodGenerator from '../tools/MoodGenerator';
import QuizMaker from '../tools/QuizMaker';
import DecisionMaker from '../tools/DecisionMaker';
import StickerMaker from '../tools/StickerMaker';

const COMPONENTS = {
  'card-maker': CardMaker,
  'name-generator': NameGenerator,
  'mood-generator': MoodGenerator,
  'quiz-maker': QuizMaker,
  'decision-maker': DecisionMaker,
  'sticker-maker': StickerMaker,
};

export default function ToolPage() {
  const { toolId } = useParams();
  const tool = getTool(toolId);
  const { visitTool, favorites, toggleFavorite } = useApp();
  useDocumentTitle(tool?.name || 'Not found');

  useEffect(() => {
    if (tool) visitTool(tool.id);
  }, [tool, visitTool]);

  if (!tool) return <NotFound />;
  const Component = COMPONENTS[tool.id];
  const fav = favorites.includes(tool.id);

  return (
    <div className="container tool-page">
      <div className="tool-page-top">
        <Link to="/explore" className="btn btn-ghost btn-sm">
          <ArrowLeft size={16} /> All tools
        </Link>
        <button className={`btn btn-sm ${fav ? 'btn-soft' : 'btn-ghost'}`} onClick={() => toggleFavorite(tool.id)} aria-pressed={fav}>
          <Heart size={16} fill={fav ? 'currentColor' : 'none'} /> {fav ? 'Favorited' : 'Favorite'}
        </button>
      </div>
      <header className={`tool-hero tone-${tool.color}`}>
        <span className="tool-hero-emoji" aria-hidden="true">{tool.emoji}</span>
        <div>
          <h1>{tool.name}</h1>
          <p className="muted">{tool.description}</p>
        </div>
      </header>
      <Component tool={tool} />
    </div>
  );
}
