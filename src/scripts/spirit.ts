// The small flames that are alive (Flame.astro): their eyes follow the pointer, and a poke makes them jump.
import type { Mood } from '../flame';

export const calm = matchMedia('(prefers-reduced-motion: reduce)').matches;

const homes = new WeakMap<SVGElement, string>();
const timers = new WeakMap<SVGElement, number>();

/** Makes a face for a while, then goes back to the usual one. */
export function feel(flame: SVGElement, mood: Mood, ms: number, then?: () => void) {
  if (!homes.has(flame)) homes.set(flame, flame.dataset.mood ?? 'happy');
  clearTimeout(timers.get(flame));
  flame.dataset.mood = mood;
  timers.set(flame, window.setTimeout(() => {
    flame.dataset.mood = homes.get(flame);
    then?.();
  }, ms));
}

/** Squash, jump, land. */
export function hop(flame: SVGElement) {
  if (calm) return;
  flame.querySelector('[data-body]')?.animate(
    [
      { transform: 'none' },
      { transform: 'scale(1.16, 0.8)', offset: 0.16 },
      { transform: 'translateY(-20px) scale(0.92, 1.12)', offset: 0.46 },
      { transform: 'scale(1.1, 0.9)', offset: 0.74 },
      { transform: 'none' },
    ],
    { duration: 620, easing: 'ease-out' },
  );
}

const flames = document.querySelectorAll<SVGElement>('[data-spirit]');
const awake = new Set<SVGElement>();

if (flames.length) {
  const seen = new IntersectionObserver((entries) => {
    for (const e of entries) {
      const flame = e.target as SVGElement;
      flame.classList.toggle('awake', e.isIntersecting);
      if (e.isIntersecting) awake.add(flame);
      else awake.delete(flame);
    }
  });
  flames.forEach((flame) => {
    seen.observe(flame);
    // Inside a button, the button decides what happens.
    if (flame.closest('button')) return;
    flame.addEventListener('click', () => {
      hop(flame);
      feel(flame, 'wow', 550, () => feel(flame, 'proud', 1100));
    });
  });

  if (!calm) {
    let frame = 0;
    const limit = (n: number) => Math.max(-1, Math.min(1, n)).toFixed(2);
    addEventListener('pointermove', (e) => {
      if (!awake.size || frame) return;
      frame = requestAnimationFrame(() => {
        frame = 0;
        // Reads every place first, then writes.
        const looks = [...awake].map((flame) => [flame, flame.getBoundingClientRect()] as const);
        for (const [flame, r] of looks) {
          flame.style.setProperty('--look-x', limit((e.clientX - r.left - r.width / 2) / 300));
          flame.style.setProperty('--look-y', limit((e.clientY - r.top - r.height * 0.75) / 300));
        }
      });
    }, { passive: true });
  }
}

// Touch screens can't point at a card, so its flame leans out in the middle of the screen (Buddy.astro).
if (matchMedia('(hover: none)').matches) {
  const middle = new IntersectionObserver(
    (entries) => entries.forEach((e) => e.target.classList.toggle('near', e.isIntersecting)),
    { rootMargin: '-40% 0px -40% 0px' },
  );
  document.querySelectorAll('article').forEach((card) => middle.observe(card));
}
