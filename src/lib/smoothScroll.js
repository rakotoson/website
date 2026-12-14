import Lenis from 'lenis';

let lenis = null;

// Smooth scrolling with Lenis. Skipped when the visitor asks for reduced motion.
export function initSmoothScroll() {
  if (lenis || window.matchMedia('(prefers-reduced-motion: reduce)').matches) return lenis;
  lenis = new Lenis({ autoRaf: true, duration: 1.1 });
  return lenis;
}

export const getLenis = () => lenis;

// Calls `callback` once per scroll frame: through Lenis when it runs, else through the native
// scroll event (reduced motion). Returns a function that stops listening.
export function onScroll(callback) {
  if (lenis) return lenis.on('scroll', () => callback());

  let frame = 0;
  const handler = () => {
    if (frame) return;
    frame = requestAnimationFrame(() => {
      frame = 0;
      callback();
    });
  };
  window.addEventListener('scroll', handler, { passive: true });
  return () => {
    cancelAnimationFrame(frame);
    window.removeEventListener('scroll', handler);
  };
}

// Scrolls to a selector or element. Sections carry scroll-margin-top for the fixed nav,
// which both Lenis and the native fallback respect.
export function scrollToTarget(target, { immediate = false } = {}) {
  const el = typeof target === 'string' ? document.querySelector(target) : target;
  if (!el) return false;
  if (lenis) {
    // Lenis caps scrollTo at the page height it last measured (debounced). Right after a
    // route change that is still the previous page's height, so measure again first.
    lenis.resize();
    lenis.scrollTo(el, { immediate });
  } else {
    // No Lenis means reduced motion was requested: jump instead of gliding.
    el.scrollIntoView({ behavior: 'auto' });
  }
  return true;
}

export function scrollToTop() {
  if (lenis) lenis.scrollTo(0, { immediate: true });
  else window.scrollTo(0, 0);
}
