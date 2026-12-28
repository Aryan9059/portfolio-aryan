// The wheel glides and settles in about half a second. Touch and keyboard scrolling stay native.
// The library loads when a mouse first moves, so phones never download it.
import type Lenis from 'lenis';

/** The running glide, if there is one. Anything that sets the scroll position itself must go through it. */
export let glide: Lenis | undefined;

if (!matchMedia('(prefers-reduced-motion: reduce)').matches) {
  const start = async (e: PointerEvent) => {
    if (e.pointerType !== 'mouse') return;
    removeEventListener('pointermove', start);
    const { default: Glide } = await import('lenis');
    glide = new Glide({ lerp: 0.11, anchors: true, autoRaf: true });
  };
  addEventListener('pointermove', start, { passive: true });
}
