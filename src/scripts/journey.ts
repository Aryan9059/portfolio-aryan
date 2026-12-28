import { glide } from './scroll';

// Scrolling one screen plays the whole change from the hero to the work. A tap on "See my work", or on Home or Work
// in the menu, travels that screen at a calm pace. The normal jump would be over before anyone sees it.
const DURATION = 1900;
const ease = (t: number) => (t < 0.5 ? 4 * t ** 3 : 1 - (2 - 2 * t) ** 3 / 2);
const moves = matchMedia('(prefers-reduced-motion: no-preference)').matches && CSS.supports('animation-timeline: scroll()');
let frame = 0;

const jump = (top: number) => (glide ? glide.scrollTo(top, { immediate: true, force: true }) : scrollTo({ top, behavior: 'instant' }));
const stop = () => cancelAnimationFrame(frame);
// The visitor is always in charge: any scroll of their own ends the trip.
for (const type of ['wheel', 'touchstart', 'pointerdown', 'keydown']) addEventListener(type, stop, { passive: true });

if (moves) {
  const next = document.querySelector<HTMLElement>('[data-cta]')!.dataset.cta!;
  const section = document.querySelector<HTMLElement>(next)!;
  document.querySelectorAll<HTMLAnchorElement>(`a[href="${next}"], a[href="#top"]`).forEach((link) => {
    link.addEventListener('click', (e) => {
      // Keyboard visitors get the browser's own jump, which also moves their focus.
      if (e.detail === 0 || e.ctrlKey || e.metaKey || e.shiftKey || e.altKey) return;
      const end = section.getBoundingClientRect().top + scrollY;
      const from = scrollY;
      const to = link.hash === next ? end : 0;
      // From further down the page the normal scroll is fine.
      if (from > end * 1.5 || Math.abs(to - from) < 2) return;
      e.preventDefault();
      e.stopPropagation(); // Keeps Lenis from answering the same click.
      history.pushState(null, '', link.hash);
      stop();
      const length = DURATION * Math.max(Math.abs(to - from) / end, 0.4);
      let start = 0;
      const step = (now: number) => {
        start ||= now;
        const t = Math.min((now - start) / length, 1);
        jump(from + (to - from) * ease(t));
        if (t < 1) frame = requestAnimationFrame(step);
      };
      frame = requestAnimationFrame(step);
    });
  });
}
