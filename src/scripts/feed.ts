// The skills in the About section are food for the small flame. Click one and it flies over and gets eaten.
// The flame is a button too, for the keyboard: it eats the next skill in the list.
import { calm, feel, hop } from './spirit';

const panel = document.querySelector<HTMLElement>('[data-feed]')!;
const button = panel.querySelector<HTMLButtonElement>('[data-eat]')!;
const flame = button.querySelector<SVGElement>('[data-spirit]')!;
const say = panel.querySelector<HTMLElement>('[data-say]')!;
const chips = [...panel.querySelectorAll<HTMLElement>('[data-chip]')];
const hungry = say.textContent!;
const FULL = 8;
let served = 0;
let eaten = 0;

const grow = (n: number) => button.style.setProperty('--n', String(n));
const mouth = () => {
  const r = flame.getBoundingClientRect();
  return { x: r.left + r.width / 2, y: r.top + r.height * 0.82 };
};

/** A copy of the chip flies in an arc into the mouth. The chip itself stays where it is. */
async function fly(chip: HTMLElement) {
  const from = chip.getBoundingClientRect();
  const home = panel.getBoundingClientRect();
  const to = mouth();
  const dx = to.x - from.left - from.width / 2;
  const dy = to.y - from.top - from.height / 2;
  const lift = 50 + Math.abs(dx) * 0.12;
  const copy = chip.cloneNode(true) as HTMLElement;
  copy.removeAttribute('data-chip');
  copy.setAttribute('aria-hidden', 'true');
  copy.classList.add('flying');
  copy.style.left = `${from.left - home.left}px`;
  copy.style.top = `${from.top - home.top}px`;
  chip.after(copy);
  const steps = 12;
  const path = Array.from({ length: steps + 1 }, (_, i) => {
    const t = i / steps;
    return { transform: `translate(${dx * t}px, ${dy * t - lift * 4 * t * (1 - t)}px) rotate(${t * 24}deg) scale(${1 - 0.75 * t * t})` };
  });
  try {
    await copy.animate(path, { duration: 620, easing: 'cubic-bezier(0.4, 0, 0.7, 0.7)' }).finished;
  } finally {
    copy.remove();
  }
}

function burp() {
  say.textContent = 'So full. Excuse me.';
  grow(0);
  feel(flame, 'wow', 700, () => feel(flame, 'sleepy', 1700));
  hop(flame);
  if (!calm) {
    const home = panel.getBoundingClientRect();
    const { x, y } = mouth();
    for (let i = 0; i < 10; i++) {
      const spark = Object.assign(document.createElement('i'), { className: 'spark' });
      spark.style.left = `${x - home.left}px`;
      spark.style.top = `${y - home.top}px`;
      panel.append(spark);
      const side = (Math.random() - 0.5) * 130;
      const up = 70 + Math.random() * 90;
      spark.animate(
        [{ transform: 'scale(1)', opacity: 1 }, { transform: `translate(${side}px, ${-up}px) scale(0.2)`, opacity: 0 }],
        { duration: 700 + Math.random() * 500, easing: 'cubic-bezier(0.1, 0.7, 0.4, 1)', fill: 'both' },
      ).finished.then(() => spark.remove());
    }
  }
  setTimeout(() => {
    chips.forEach((chip) => chip.classList.remove('eaten'));
    say.textContent = hungry;
    served = eaten = 0;
  }, 2600);
}

async function feed(chip: HTMLElement | undefined) {
  if (!chip || served >= FULL || chip.classList.contains('eaten')) return;
  served++;
  chip.classList.add('eaten');
  if (!calm) {
    feel(flame, 'wow', 900);
    await fly(chip);
  }
  grow(++eaten);
  hop(flame);
  feel(flame, 'proud', 1300);
  say.textContent = chip.closest<HTMLElement>('[data-line]')!.dataset.line!;
  if (eaten === FULL) setTimeout(burp, 1200);
}

panel.addEventListener('click', (e) => feed((e.target as Element).closest<HTMLElement>('[data-chip]') ?? undefined));
button.addEventListener('click', () => feed(chips.find((chip) => !chip.classList.contains('eaten'))));
