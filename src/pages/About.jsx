import { useState } from 'react';
import { Link } from 'react-router-dom';
import Pip, { PIP_EXPRESSIONS } from '../components/Pip';
import useDocumentTitle from '../hooks/useDocumentTitle';
import { useApp } from '../context/AppContext';

const PIP_FACTS = [
  'Pip is roughly the size of a marshmallow, but with more opinions.',
  'Pip’s favorite food is “whatever you’re having”.',
  'Pip has never once pressed a button correctly on the first try.',
  'The curl on Pip’s head is load-bearing. Do not touch it.',
  'Pip sleeps 14 hours a day and still says it’s tired.',
  'Pip believes every website should have a mascot. Pip is biased.',
];

export default function About() {
  useDocumentTitle('About');
  const { pipSay } = useApp();
  const [expression, setExpression] = useState('happy');
  const [fact, setFact] = useState(0);

  return (
    <div className="container about">
      <header className="page-head">
        <span className="eyebrow">About</span>
        <h1>Hello, we’re Oopsie.</h1>
      </header>

      <div className="about-grid">
        <section className="card about-story">
          <p className="about-lead">
            Oopsie is a small collection of useful little tools, questionable decisions, and unexpected moments.
          </p>
          <p>We believe the internet could use a little more fun.</p>
          <p>And perhaps a little less nonsense.</p>
          <p className="about-punch">But mostly fun.</p>
          <hr />
          <h2>How it works</h2>
          <ul className="about-list">
            <li>Every tool works right in your browser. No accounts, no sign-ups, no servers.</li>
            <li>Your favorites, achievements and settings are saved locally on your device.</li>
            <li>The longer you hang around, the more Oopsie… opens up. You’ll see.</li>
            <li>If something odd happens, it was probably on purpose. Probably.</li>
          </ul>
          <Link to="/explore" className="btn btn-primary">Try a tool</Link>
        </section>

        <section className="card about-pip">
          <div className="about-pip-stage">
            <Pip expression={expression} size={180} bob />
          </div>
          <h2>Meet Pip</h2>
          <p className="muted">
            Pip is Oopsie’s resident mascot: a small, round, slightly judgmental mochi who lives in the corner of your screen.
            Pip comments on your choices, celebrates your achievements, and occasionally falls asleep on the job.
          </p>
          <div className="field-label">Pip’s many faces</div>
          <div className="chip-row">
            {PIP_EXPRESSIONS.map((e) => (
              <button key={e} className="chip" aria-pressed={expression === e} onClick={() => setExpression(e)}>
                {e}
              </button>
            ))}
          </div>
          <div className="pip-fact">
            <strong>Pip fact #{fact + 1}:</strong> {PIP_FACTS[fact]}
          </div>
          <div className="about-pip-actions">
            <button className="btn btn-lav btn-sm" onClick={() => setFact((f) => (f + 1) % PIP_FACTS.length)}>
              Another Pip fact
            </button>
            <button className="btn btn-ghost btn-sm" onClick={() => pipSay('You called? I was busy doing nothing.', 'sleepy')}>
              Say hi to Pip
            </button>
          </div>
        </section>
      </div>
    </div>
  );
}
