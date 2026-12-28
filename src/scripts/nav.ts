import { glide } from './scroll';

const links = [...document.querySelectorAll<HTMLAnchorElement>('[data-nav] li a')];
const byId = new Map(links.map((a) => [a.hash.slice(1), a]));

// The section crossing the middle of the screen is the current one.
const seen = new IntersectionObserver(
  (entries) => {
    for (const e of entries) {
      if (!e.isIntersecting) continue;
      links.forEach((a) => a.removeAttribute('aria-current'));
      byId.get(e.target.id)?.setAttribute('aria-current', 'true');
    }
  },
  { rootMargin: '-50% 0px -50% 0px' },
);
byId.forEach((_, id) => {
  const section = document.getElementById(id);
  if (section) seen.observe(section);
});

// The small line is the page's scrollbar, so it can be dragged, and its track can be clicked.
// The project pages have no navigation, so they don't have it.
const track = document.querySelector<HTMLElement>('[data-track]');
if (track) drag(track);

function drag(track: HTMLElement) {
  const thumb = track.querySelector<HTMLElement>('[data-thumb]')!;
  let grab = -1;
  const jump = (y: number) => {
    const t = track.getBoundingClientRect();
    const ratio = (y - grab - t.top) / (t.height - thumb.offsetHeight);
    const top = Math.min(Math.max(ratio, 0), 1) * (document.documentElement.scrollHeight - innerHeight);
    if (glide) glide.scrollTo(top, { immediate: true, force: true });
    else scrollTo({ top, behavior: 'instant' });
  };
  track.addEventListener('pointerdown', (e) => {
    if (e.button) return;
    e.preventDefault();
    const onThumb = e.target === thumb;
    grab = onThumb ? e.clientY - thumb.getBoundingClientRect().top : thumb.offsetHeight / 2;
    if (!onThumb) jump(e.clientY);
    track.setPointerCapture(e.pointerId);
  });
  track.addEventListener('pointermove', (e) => {
    if (grab >= 0) jump(e.clientY);
  });
  for (const end of ['pointerup', 'pointercancel']) track.addEventListener(end, () => (grab = -1));
}

export {};
