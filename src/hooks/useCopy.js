import { useCallback } from 'react';
import { useApp } from '../context/AppContext';

export default function useCopy() {
  const { toast } = useApp();
  return useCallback(
    async (text, message = 'Copied to clipboard!') => {
      try {
        if (navigator.clipboard?.writeText) {
          await navigator.clipboard.writeText(text);
        } else {
          const ta = document.createElement('textarea');
          ta.value = text;
          ta.style.position = 'fixed';
          ta.style.opacity = '0';
          document.body.appendChild(ta);
          ta.select();
          document.execCommand('copy');
          ta.remove();
        }
        toast(message, { emoji: '📋' });
        return true;
      } catch {
        toast('Couldn’t copy. Your clipboard is being shy.', { emoji: '😶', type: 'oopsie' });
        return false;
      }
    },
    [toast],
  );
}
