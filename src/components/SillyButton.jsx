import { useRef, useState } from 'react';
import { useApp } from '../context/AppContext';

/**
 * A button with a mischievous streak. It ALWAYS performs its action — but
 * occasionally it changes its label, wiggles, comments, or asks a pointless
 * question first. Never used for navigation.
 */
export default function SillyButton({ onClick, children, className = 'btn btn-primary', allowConfirm = true, disabled, ...rest }) {
  const { betray, confirm, toast, sound } = useApp();
  const [altLabel, setAltLabel] = useState(null);
  const [wiggle, setWiggle] = useState(false);
  const timer = useRef(null);

  const handle = async (e) => {
    const twist = betray({ allowConfirm });
    sound('click');
    if (twist?.kind === 'confirm') {
      await confirm(twist.dialog);
      onClick?.(e);
      return;
    }
    onClick?.(e);
    if (!twist) return;
    clearTimeout(timer.current);
    if (twist.kind === 'label') {
      setAltLabel(twist.label);
      timer.current = setTimeout(() => setAltLabel(null), 2200);
    } else if (twist.kind === 'wiggle') {
      setWiggle(true);
      timer.current = setTimeout(() => setWiggle(false), 700);
    } else if (twist.kind === 'toast') {
      toast('That button has feelings too, you know.', { type: 'oopsie', emoji: '🙃' });
    }
  };

  return (
    <button {...rest} disabled={disabled} className={`${className} ${wiggle ? 'wiggle' : ''} ${altLabel ? 'is-betrayed' : ''}`} onClick={handle}>
      {altLabel ? <span className="betray-label">{altLabel}</span> : children}
    </button>
  );
}
