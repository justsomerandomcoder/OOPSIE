import { Link } from 'react-router-dom';
import { useState } from 'react';
import { useApp } from '../context/AppContext';

const FOOTER_LINES = [
  'Made with love and a concerning amount of pastel.',
  'No cookies were harmed. We don’t use any.',
  'Everything stays in your browser. Pip promises.',
  'Built by people who press buttons for fun.',
];

export default function Footer() {
  const { toast } = useApp();
  const [line] = useState(() => FOOTER_LINES[Math.floor(Math.random() * FOOTER_LINES.length)]);
  return (
    <footer className="footer">
      <div className="container footer-inner">
        <div>
          <strong className="footer-brand">Oopsie</strong>
          <p className="muted">{line}</p>
        </div>
        <nav className="footer-links" aria-label="Footer">
          <Link to="/explore">Tools</Link>
          <Link to="/about">About</Link>
          <Link to="/settings">Settings</Link>
          <button className="linkish" onClick={() => toast('You clicked the footer. Nobody clicks the footer.', { emoji: '🫣', type: 'oopsie' })}>
            Do not click
          </button>
        </nav>
      </div>
      <p className="container footer-small muted">© {new Date().getFullYear()} Oopsie. Well, that wasn’t supposed to happen.</p>
    </footer>
  );
}
