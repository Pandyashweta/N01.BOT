import type { MouseEvent } from 'react';

export function scrollToTopClean(e?: MouseEvent) {
  e?.preventDefault();
  window.scrollTo({ top: 0, behavior: 'smooth' });
  if (window.location.hash) {
    window.history.replaceState(null, '', window.location.pathname + window.location.search);
  }
}

export function scrollToSectionClean(
  sectionId: string,
  e?: MouseEvent,
  beforeScroll?: () => void,
) {
  e?.preventDefault();
  beforeScroll?.();
  window.setTimeout(() => {
    document.getElementById(sectionId)?.scrollIntoView({ behavior: 'smooth' });
  }, 0);
  if (window.location.hash) {
    window.history.replaceState(null, '', window.location.pathname + window.location.search);
  }
}

export function scrollToDemoClean(e?: MouseEvent, beforeScroll?: () => void) {
  scrollToSectionClean('demo', e, beforeScroll);
}

export function scrollToDemoAndFocusRepo(e?: MouseEvent, beforeScroll?: () => void) {
  e?.preventDefault();
  beforeScroll?.();
  window.setTimeout(() => {
    document.getElementById('demo')?.scrollIntoView({ behavior: 'smooth' });
    window.setTimeout(() => {
      document.getElementById('demo-repo-selector')?.focus({ preventScroll: true });
    }, 350);
  }, 0);
  if (window.location.hash) {
    window.history.replaceState(null, '', window.location.pathname + window.location.search);
  }
}
