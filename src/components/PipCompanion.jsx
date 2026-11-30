import Pip from './Pip';
import { useApp } from '../context/AppContext';
import { X } from 'lucide-react';

// Pip peeks from the bottom-right corner. Speaks up now and then; pokeable anytime.
export default function PipCompanion() {
  const { pip, pokePip, pipHide } = useApp();

  return (
    <div className={`pip-companion ${pip.visible ? 'is-out' : ''}`} aria-live="polite">
      {pip.visible && (
        <div className="pip-bubble" key={pip.key} role="status">
          <span>{pip.text}</span>
          <button className="pip-bubble-close" onClick={pipHide} aria-label="Dismiss Pip’s message">
            <X size={14} />
          </button>
        </div>
      )}
      <button className="pip-companion-btn" onClick={pokePip} aria-label="Poke Pip" title="Poke Pip">
        <Pip expression={pip.visible ? pip.expression : 'sleepy'} size={84} />
      </button>
    </div>
  );
}
