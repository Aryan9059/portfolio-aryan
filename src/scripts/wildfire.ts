// Fire between pages. See Wildfire.astro. With reduced motion, links work as usual.
const root = document.documentElement;
const cover = document.querySelector<HTMLElement>('[data-wildfire]')!;
const rows = [...cover.querySelectorAll('svg')];
const label = cover.querySelector<HTMLElement>('[data-label]')!;
const part = (name: string) => label.querySelector<HTMLElement>(`[data-${name}]`)!;
const calm = matchMedia('(prefers-reduced-motion: reduce)');
const DOWN = 'translateY(101%)';
let running: Animation[] = [];

const play = (el: Element, frames: Keyframe[], options: KeyframeAnimationOptions) => {
  const a = el.animate(frames, { fill: 'both', ...options });
  running.push(a);
  return a.finished;
};
/** The brightest row leads on the way up and goes last on the way down. */
const rise = () => rows.map((row, i) => play(row, [{ transform: DOWN }, { transform: 'none' }], { duration: 620, delay: i * 70, easing: 'cubic-bezier(0.45, 0, 0.2, 1)' }));
const fall = () => rows.map((row, i) => play(row, [{ transform: 'none' }, { transform: DOWN }], { duration: 720, delay: 80 + (rows.length - 1 - i) * 70, easing: 'cubic-bezier(0.5, 0, 0.3, 1)' }));

function clear() {
  cover.classList.remove('up');
  root.classList.remove('arriving', 'named');
  running.forEach((a) => a.cancel());
  running = [];
}

async function leave(url: string, card: Element | null) {
  if (cover.classList.contains('up')) return;
  cover.classList.add('up');
  // A project card lends its logo and name.
  const logo = card?.querySelector('[data-icon]');
  const name = card?.querySelector('[data-name]');
  const named = !!logo && !!name;
  if (named) {
    part('icon').replaceChildren(...[...logo.childNodes].map((n) => n.cloneNode(true)));
    part('name').textContent = name.textContent;
    play(label, [{ opacity: 0, transform: 'translateY(2rem)' }, { opacity: 1, transform: 'none' }], { duration: 380, delay: 420, easing: 'cubic-bezier(0.22, 1, 0.36, 1)' });
  }
  await Promise.all(rise());
  try { sessionStorage.setItem('fire', named ? 'named' : 'plain'); } catch {}
  location.href = url;
  // Still here after a while: the page did not load, so give this one back.
  setTimeout(() => cover.classList.contains('up') && back(), 8000);
}

/** This page again, after the back button or a failed load. */
async function back() {
  running.forEach((a) => a.cancel());
  running = [];
  try { sessionStorage.removeItem('fire'); } catch {}
  await Promise.all(fall());
  clear();
}

async function arrive() {
  const moves: Promise<unknown>[] = [];
  if (root.classList.contains('named')) {
    await document.fonts.ready; // The name changes width when the font loads.
    for (const name of ['icon', 'name']) {
      const el = part(name);
      const goal = document.querySelector<HTMLElement>(`[data-goal="${name}"]`);
      if (!goal) continue;
      const a = el.getBoundingClientRect();
      const b = goal.getBoundingClientRect();
      // The name is scaled by its type size: a long one may take more lines in one place than in the other.
      const type = (e: Element) => parseFloat(getComputedStyle(e).fontSize);
      const scale = name === 'name' ? type(goal) / type(el) : b.height / a.height;
      el.style.transformOrigin = '0 0';
      moves.push(play(el, [{ transform: 'none' }, { transform: `translate(${b.left - a.left}px, ${b.top - a.top}px) scale(${scale})` }], { duration: 760, delay: 160, easing: 'cubic-bezier(0.5, 0, 0.1, 1)' }));
    }
  }
  await Promise.all([...moves, ...fall()]);
  clear();
}

/** The address, if this link leads to another page of this website. */
function inside(link: HTMLAnchorElement | null | undefined) {
  if (!link || link.target || link.hasAttribute('download') || link.origin !== location.origin) return;
  const tidy = (path: string) => path.replace(/\/*$/, '/');
  return tidy(link.pathname) === tidy(location.pathname) ? undefined : link.href;
}
const linkOf = (e: Event) => (e.target as Element | null)?.closest?.<HTMLAnchorElement>('a[href]');

if (!calm.matches) {
  document.addEventListener('click', (e) => {
    // A new tab or window works as usual.
    if (e.defaultPrevented || e.button || e.ctrlKey || e.metaKey || e.shiftKey || e.altKey) return;
    const link = linkOf(e);
    const url = inside(link);
    if (!url) return;
    e.preventDefault();
    leave(url, link!.closest('article'));
  });
  // Load early, so the page is ready by the time the screen is covered.
  const asked = new Set<string>();
  document.addEventListener('pointerover', (e) => {
    const url = inside(linkOf(e))?.split('#')[0];
    if (!url || asked.has(url)) return;
    asked.add(url);
    document.head.append(Object.assign(document.createElement('link'), { rel: 'prefetch', href: url }));
  }, { passive: true });
}

// Back button: the browser shows this page as it was left, still covered.
addEventListener('pageshow', (e) => {
  if (e.persisted && cover.classList.contains('up')) back();
});

if (root.classList.contains('arriving')) arrive();

export {};
