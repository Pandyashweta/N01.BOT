import type { MouseEvent } from 'react';

export function scrollToTopClean(e?: MouseEvent) {
  e?.preventDefault();
  window.scrollTo({ top: 0, behavior: 'smooth' });
  if (window.location.hash) {
    window.history.replaceState(null, '', window.location.pathname + window.location.search);
  }
}

export function scrollToDemoClean(e?: MouseEvent, beforeScroll?: () => void) {
  e?.preventDefault();
  beforeScroll?.();
  window.setTimeout(() => {
    document.getElementById('demo')?.scrollIntoView({ behavior: 'smooth' });
  }, 0);
  if (window.location.hash) {
    window.history.replaceState(null, '', window.location.pathname + window.location.search);
  }
}
