import { useEffect } from 'react';

export default function useDocumentTitle(title) {
  useEffect(() => {
    document.title = title ? `${title} · Oopsie` : 'Oopsie — Well, that wasn’t supposed to happen.';
  }, [title]);
}
