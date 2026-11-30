import { X } from 'lucide-react';
import { useApp } from '../context/AppContext';

export default function Toasts() {
  const { toasts, dismissToast } = useApp();
  return (
    <div className="toasts" aria-live="polite" aria-atomic="false">
      {toasts.map((t) => (
        <div key={t.id} className={`toast toast-${t.type}`} role="status">
          {t.emoji && <span className="toast-emoji" aria-hidden="true">{t.emoji}</span>}
          <div className="toast-body">
            {t.title && <strong className="toast-title">{t.title}</strong>}
            <span>{t.message}</span>
          </div>
          <button className="toast-close" onClick={() => dismissToast(t.id)} aria-label="Dismiss notification">
            <X size={14} />
          </button>
        </div>
      ))}
    </div>
  );
}
