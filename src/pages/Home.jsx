import { useMemo, useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { ArrowRight, Shuffle, Sparkles } from 'lucide-react';
import Pip from '../components/Pip';
import ToolCard from '../components/ToolCard';
import Modal from '../components/Modal';
import FakeLoader from '../components/FakeLoader';
import { useApp } from '../context/AppContext';
import { TOOLS, getTool } from '../data/tools';
import { dailyMessages, surpriseLines, welcomeMessages } from '../data/messages';
import { dailyPick, pick, shuffle } from '../utils/random';
import useDocumentTitle from '../hooks/useDocumentTitle';

export default function Home() {
  useDocumentTitle(null);
  const navigate = useNavigate();
  const { isReturning, recent, stats, chaosLevel, sound } = useApp();
  const [surprising, setSurprising] = useState(null);

  const welcome = useMemo(() => pick(isReturning ? welcomeMessages.returning : welcomeMessages.first), [isReturning]);
  const daily = useMemo(() => dailyPick(dailyMessages), []);
  // Featured tools reshuffle per visit, but suggestions favor tools you haven't tried.
  const featured = useMemo(() => {
    const untried = TOOLS.filter((t) => !stats.toolUses[t.id]);
    const tried = TOOLS.filter((t) => stats.toolUses[t.id]);
    return [...shuffle(untried), ...shuffle(tried)].slice(0, 3);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);
  const recentTools = recent.map(getTool).filter(Boolean);
  const heroExpression = useMemo(() => (chaosLevel >= 2 ? pick(['mischievous', 'happy', 'excited']) : 'happy'), [chaosLevel]);

  const surprise = () => {
    sound('pop');
    const options = TOOLS.filter((t) => t.id !== recent[0]);
    setSurprising(pick(options));
  };

  return (
    <div className="home">
      <section className="hero container">
        <div className="hero-copy">
          <span className="eyebrow">
            <Sparkles size={14} /> {welcome}
          </span>
          <h1 className="hero-title">
            Oopsie<span className="hero-dot">.</span>
          </h1>
          <p className="hero-tagline">Well, that wasn’t supposed to happen.</p>
          <p className="hero-intro muted">
            Little tools for your everyday moments. And a few things you probably didn’t ask for.
          </p>
          <div className="hero-ctas">
            <Link to="/explore" className="btn btn-primary btn-lg">
              Explore Tools <ArrowRight size={18} />
            </Link>
            <button className="btn btn-soft btn-lg" onClick={surprise}>
              <Shuffle size={18} /> Surprise Me
            </button>
          </div>
        </div>
        <div className="hero-art" aria-hidden="true">
          <div className="hero-blob" />
          <span className="hero-deco d1">✦</span>
          <span className="hero-deco d2">♡</span>
          <span className="hero-deco d3">✿</span>
          <span className="hero-deco d4">✦</span>
          <Pip size={240} expression={heroExpression} bob />
        </div>
      </section>

      <section className="container">
        <div className="daily card">
          <span className="daily-emoji" aria-hidden="true">☀️</span>
          <div>
            <span className="eyebrow">Today’s little message</span>
            <p className="daily-text">{daily}</p>
          </div>
        </div>
      </section>

      <section className="section container">
        <div className="section-head">
          <div>
            <h2>Featured tools</h2>
            <p className="muted">Handpicked. By a random number generator.</p>
          </div>
          <Link to="/explore" className="btn btn-ghost btn-sm">
            See all {TOOLS.length} <ArrowRight size={16} />
          </Link>
        </div>
        <div className="tool-grid">
          {featured.map((t) => (
            <ToolCard key={t.id} tool={t} />
          ))}
        </div>
      </section>

      <section className="section container">
        <div className="section-head">
          <div>
            <h2>Recently used</h2>
            <p className="muted">Your greatest hits, in order of appearance.</p>
          </div>
        </div>
        {recentTools.length ? (
          <div className="tool-grid recent-grid">
            {recentTools.map((t) => (
              <ToolCard key={t.id} tool={t} compact />
            ))}
          </div>
        ) : (
          <div className="empty">
            <Pip expression="sleepy" size={72} />
            <h3>Nothing here yet</h3>
            <p>Tools you use will show up here, so you can find them again without pretending you remember.</p>
          </div>
        )}
      </section>

      <Modal open={Boolean(surprising)} onClose={() => setSurprising(null)} title="Surprise!" size="sm">
        {surprising && (
          <FakeLoader
            duration={1500}
            messages={[...surpriseLines, 'Almost done. Probably.']}
            onDone={() => {
              const id = surprising.id;
              setSurprising(null);
              navigate(`/tools/${id}`);
            }}
          />
        )}
      </Modal>
    </div>
  );
}
