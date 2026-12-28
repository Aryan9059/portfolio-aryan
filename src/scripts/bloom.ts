// The button in the hero grows into the work section. CSS does the motion; it only needs to know where the button is.
const hero = document.querySelector<HTMLElement>('[data-hero]')!;
const button = hero.querySelector<HTMLElement>('[data-cta]')!;
const icons = button.querySelector<HTMLElement>('[data-icons]')!;

/** Position inside the hero. Offsets ignore transforms, so this is right at any scroll position. */
function place(el: HTMLElement) {
  let x = 0;
  let y = 0;
  for (let n: HTMLElement | null = el; n && n !== hero; n = n.offsetParent as HTMLElement | null) {
    x += n.offsetLeft;
    y += n.offsetTop;
  }
  return { x, y, w: el.offsetWidth, h: el.offsetHeight };
}

const measure = new ResizeObserver(() => {
  const b = place(button);
  const i = place(icons);
  const w = hero.offsetWidth;
  const h = hero.offsetHeight;
  const vars = {
    t: b.y, l: b.x, r: w - b.x - b.w, b: h - b.y - b.h,
    dx: w / 2 - i.x - i.w / 2, dy: h * 0.24 - i.y - i.h / 2,
  };
  for (const [k, v] of Object.entries(vars)) hero.style.setProperty(`--${k}`, `${v}px`);
});
measure.observe(hero);
measure.observe(button);

export {};
