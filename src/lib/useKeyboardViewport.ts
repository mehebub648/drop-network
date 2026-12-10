import { useEffect } from 'react';

// Fields whose suggestions open below them (comboboxes, and the search box in
// a long Select). When one gets the on-screen keyboard on a phone, its field
// (or the Select trigger) is scrolled to the top of the visible area so the
// list has room above the keyboard.
const SUGGESTION_FIELD = 'input[role="combobox"]';
const PHONE = '(pointer: coarse) and (max-width: 980px)';

const visibleTop = () => window.visualViewport?.offsetTop ?? 0;

/**
 * Keeps `--visual-viewport-height` on <html> in step with the area the
 * keyboard leaves visible, and brings suggestion fields into view on phones.
 */
export function useKeyboardViewport(enabled: boolean) {
  useEffect(() => {
    if (!enabled) return;
    const root = document.documentElement;
    const viewport = window.visualViewport;
    const phone = window.matchMedia(PHONE);
    let focusedAt = 0;
    let settle = 0;

    const reveal = () => {
      settle = 0;
      const field = document.activeElement;
      if (!phone.matches || !(field instanceof HTMLInputElement) || !field.matches(SUGGESTION_FIELD)) return;
      const anchor = field.closest<HTMLElement>('[data-keyboard-anchor], .drop-select') ?? field;
      if (anchor.closest('[aria-modal="true"]')) {
        // Sheets scroll on their own; only nudge the field into view there.
        anchor.scrollIntoView({ block: 'nearest' });
        return;
      }
      const offset = anchor.getBoundingClientRect().top - visibleTop() - 12;
      if (Math.abs(offset) > 4) window.scrollBy({ top: offset, behavior: 'auto' });
    };
    const schedule = (delay: number) => {
      window.clearTimeout(settle);
      settle = window.setTimeout(reveal, delay);
    };
    const measure = () => {
      root.style.setProperty('--visual-viewport-height', `${Math.round(viewport?.height ?? window.innerHeight)}px`);
      // The keyboard finishes opening a moment after focus; follow it briefly.
      if (Date.now() - focusedAt < 1200) schedule(90);
    };
    const onFocus = (event: FocusEvent) => {
      if (!(event.target instanceof HTMLInputElement) || !event.target.matches(SUGGESTION_FIELD)) return;
      focusedAt = Date.now();
      schedule(380);
    };

    measure();
    viewport?.addEventListener('resize', measure);
    window.addEventListener('resize', measure);
    document.addEventListener('focusin', onFocus);
    return () => {
      window.clearTimeout(settle);
      viewport?.removeEventListener('resize', measure);
      window.removeEventListener('resize', measure);
      document.removeEventListener('focusin', onFocus);
      root.style.removeProperty('--visual-viewport-height');
    };
  }, [enabled]);
}
