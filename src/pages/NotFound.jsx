import { Link } from 'react-router-dom';
import { useMemo } from 'react';
import Pip from '../components/Pip';
import useDocumentTitle from '../hooks/useDocumentTitle';
import { pick } from '../utils/random';

const LINES = [
  'This page wandered off. We’re not sure where it went.',
  'You found the edge of the internet. Please don’t lean on it.',
  'Pip looked everywhere. Even inside the fridge.',
  'This page has been eaten. Pip denies everything.',
];

export default function NotFound() {
  useDocumentTitle('Page not found');
  const line = useMemo(() => pick(LINES), []);
  return (
    <div className="container not-found">
      <Pip expression="shocked" size={160} bob />
      <p className="nf-code">404</p>
      <h1>Oopsie. Well, that wasn’t supposed to happen.</h1>
      <p className="muted">{line}</p>
      <div className="hero-ctas centered">
        <Link to="/" className="btn btn-primary">Take me home</Link>
        <Link to="/explore" className="btn btn-ghost">Browse tools</Link>
      </div>
    </div>
  );
}
