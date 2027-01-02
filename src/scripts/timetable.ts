// The timetable page holds every class. This shows the ones that belong to the visitor's choices, and marks today and now.
const KEY = 'timetable';
const all = <T extends HTMLElement>(selector: string) => [...document.querySelectorAll<T>(selector)];
const form = document.querySelector<HTMLFormElement>('[data-pick]')!;
const sheet = form.querySelector<HTMLDialogElement>('[data-sheet]')!;
const branches = all<HTMLInputElement>('[name="branch"]');
const fields = all('[data-field]');
const days = all('[data-day]');
const slots = all('[data-from]');
const week = document.querySelector<HTMLElement>('[data-week]')!;
const lines = all('[data-line]');
const tabs = all<HTMLButtonElement>('[data-tab]');

function load() {
  let saved: Record<string, unknown> = {};
  try { saved = JSON.parse(localStorage.getItem(KEY) ?? '{}') ?? {}; } catch {}
  branches.forEach((b) => (b.checked = b.value === (saved.branch === 'itbi' ? 'itbi' : 'it')));
  // A course that no longer exists gives way to the default one.
  for (const field of fields) {
    const options = [...field.querySelectorAll('input')];
    (options.find((o) => o.value === saved[o.name]) ?? options.find((o) => o.defaultChecked))!.checked = true;
  }
}

const chosen = (field: HTMLElement) => field.querySelector<HTMLInputElement>('input:checked')!;

function show() {
  const itbi = branches.some((b) => b.checked && b.value === 'itbi');
  // IT-BI has no Elective 1. Process Mining takes its place.
  const picked = new Set(fields.filter((f) => !(itbi && f.dataset.field === 'elective1')).map((f) => chosen(f).value));
  for (const el of all('[data-course]')) {
    const group = el.dataset.group;
    el.classList.toggle('on', group === 'all' || (group === 'itbi' ? itbi : picked.has(el.dataset.course!)));
  }
  for (const slot of slots) slot.classList.toggle('clash', slot.querySelectorAll('.on').length > 1);
  join();
  for (const field of fields) field.querySelector('[data-value]')!.textContent = chosen(field).labels![0].textContent!.trim();
}

/** Joins the rows of the table, unless one of the visitor's classes starts or ends between them. */
function join() {
  const shown = slots.filter((s) => s.querySelector('.on'));
  const edges = new Set(shown.flatMap((s) => [s.dataset.from, s.dataset.to]));
  const starts = new Map<string, number>();
  const ends = new Map<string, number>();
  const hours: number[] = [];
  let end: string | undefined;
  let row: HTMLElement | undefined;
  for (const line of lines) {
    const from = line.dataset.start!;
    line.hidden = end === from && !edges.has(from);
    if (!line.hidden) {
      hours.push(0);
      row = line;
      line.style.gridRow = String(hours.length + 1); // The names of the days are in the first row.
    }
    row!.querySelector('[data-until]')!.textContent = line.dataset.label!;
    end = line.dataset.end!;
    hours[hours.length - 1] += Number(end) - Number(from);
    row!.dataset.hours = String(hours[hours.length - 1]);
    starts.set(from, hours.length);
    ends.set(end, hours.length);
  }
  // The height of a row follows its length. Phones have only the day's own classes as rows.
  const sizes = (list: number[]) => list.map((h) => `${h}fr`).join(' ');
  week.style.setProperty('--rows', sizes(hours));
  for (const day of days) day.style.setProperty('--day', sizes(shown.filter((s) => day.contains(s)).map((s) => Number(s.dataset.to) - Number(s.dataset.from))) || 'none');
  for (const s of shown) s.style.gridRow = `${starts.get(s.dataset.from!)} / ${ends.get(s.dataset.to!)! + 1}`;
}

form.addEventListener('change', () => {
  show();
  const branch = branches.find((b) => b.checked)!.value;
  try { localStorage.setItem(KEY, JSON.stringify({ branch, ...Object.fromEntries(fields.map((f) => [f.dataset.field, chosen(f).value])) })); } catch {}
});
form.addEventListener('submit', (e) => e.preventDefault());

/** The menus: dropdowns on wide screens. On phones they are pages of one sheet at the bottom. */
const phone = matchMedia('(max-width: 40rem)');

/** The sheet follows the finger down, and closes when it was pulled far enough. */
function draggable(handle: HTMLElement) {
  let start: number | undefined;
  let pulled = 0;
  handle.addEventListener('pointerdown', (e) => {
    if ((e.target as Element).closest('button')) return;
    start = e.clientY;
    pulled = 0;
    handle.setPointerCapture(e.pointerId);
    sheet.style.transition = 'none';
  });
  handle.addEventListener('pointermove', (e) => {
    if (start === undefined) return;
    pulled = Math.max(0, e.clientY - start);
    sheet.style.transform = `translateY(${pulled}px)`;
  });
  const release = () => {
    if (start === undefined) return;
    start = undefined;
    sheet.style.transition = sheet.style.transform = '';
    if (pulled > 80) sheet.close();
  };
  handle.addEventListener('pointerup', release);
  handle.addEventListener('pointercancel', release);
}
all('[data-grab]').forEach(draggable);

/** Makes the sheet as tall as its open page. The styles set the limit. */
function fit() {
  if (!sheet.open) return;
  const page = sheet.querySelector<HTMLElement>('.shown [data-menu]');
  const list = page ? page.querySelector<HTMLElement>('.options')! : sheet.querySelector<HTMLElement>('[data-main]')!;
  const end = [...list.querySelectorAll(page ? 'label' : '[data-trigger]')].at(-1)!.getBoundingClientRect().bottom;
  const grab = (page ?? sheet).querySelector<HTMLElement>('[data-grab]')!.offsetHeight;
  sheet.style.height = `${Math.ceil(grab + end - list.getBoundingClientRect().top + list.scrollTop + parseFloat(getComputedStyle(list).paddingBottom))}px`;
}
form.addEventListener('change', fit); // IT-BI has one menu less.

const menus = fields.map((field) => {
  const trigger = field.querySelector<HTMLButtonElement>('[data-trigger]')!;
  const menu = field.querySelector<HTMLDialogElement>('[data-menu]')!;
  const dropped = () => menu.matches(':popover-open');
  const closed = () => trigger.setAttribute('aria-expanded', 'false');
  const close = () => {
    if (dropped()) menu.hidePopover();
    if (!field.classList.contains('shown')) return;
    field.classList.remove('shown');
    sheet.classList.remove('deep');
    fit();
    closed();
    trigger.focus({ preventScroll: true });
  };

  // Pressing the button of an open dropdown already closes it, so the click that follows must not open it again.
  let wasOpen = false;
  trigger.addEventListener('pointerdown', () => (wasOpen = dropped()));
  trigger.addEventListener('click', () => {
    if (wasOpen || dropped()) {
      wasOpen = false;
      return close();
    }
    if (phone.matches) {
      field.classList.add('shown');
      sheet.classList.add('deep');
      fit();
    } else {
      const box = trigger.getBoundingClientRect();
      const set = (name: string, px: number) => menu.style.setProperty(name, `${px}px`);
      set('--w', box.width);
      set('--y', box.bottom + scrollY + 8);
      set('--room', Math.min(480, Math.max(240, innerHeight - box.bottom - 24)));
      menu.showPopover();
      set('--x', Math.max(12, Math.min(box.left, document.documentElement.clientWidth - menu.offsetWidth - 12)) + scrollX);
    }
    trigger.setAttribute('aria-expanded', 'true');
    chosen(field).focus({ preventScroll: phone.matches });
  });
  menu.addEventListener('toggle', () => !dropped() && closed());
  menu.querySelector('[data-back]')!.addEventListener('click', close);

  menu.addEventListener('click', (e) => {
    // The arrow keys click the inputs, never the labels. They change the choice and leave the menu open.
    const target = e.target as Element;
    if (!target.matches('input') && target.closest('label')) close();
  });
  menu.addEventListener('keydown', (e) => {
    if (e.key !== 'Enter' || (e.target as Element).closest('button')) return;
    e.preventDefault();
    close();
  });
  menu.addEventListener('focusout', (e) => {
    if (dropped() && e.relatedTarget && !menu.contains(e.relatedTarget as Node)) close();
  });

  return { close, isPage: () => field.classList.contains('shown') };
});

const closeMenus = () => menus.forEach((m) => m.close());
document.querySelector('[data-edit]')!.addEventListener('click', () => {
  closeMenus(); // The sheet opens on its first page.
  sheet.style.height = '';
  sheet.showModal();
  sheet.focus(); // Not its first button, which would get a ring.
  fit();
});
// A click on the sheet itself, and not on anything in it, is one beside it.
sheet.addEventListener('click', (e) => e.target === sheet && sheet.close());
// Escape and the back gesture leave a page of options first.
sheet.addEventListener('cancel', (e) => {
  const page = menus.find((m) => m.isPage());
  if (!page) return;
  e.preventDefault();
  page.close();
});
phone.addEventListener('change', () => {
  closeMenus();
  sheet.close();
});

/** Phones show one day at a time. */
function open(day: number) {
  days.forEach((d, i) => d.classList.toggle('open', i === day));
  tabs.forEach((t, i) => t.setAttribute('aria-pressed', String(i === day)));
}
tabs.forEach((t, i) => t.addEventListener('click', () => open(i)));

for (const save of all<HTMLButtonElement>('[data-save]')) save.addEventListener('click', async () => {
  save.disabled = true;
  try {
    const { picture } = await import('./timetable-image');
    const file = await picture();
    if (!file) return;
    const href = URL.createObjectURL(file);
    Object.assign(document.createElement('a'), { href, download: 'timetable.png' }).click();
    setTimeout(() => URL.revokeObjectURL(href), 60_000);
  } finally {
    save.disabled = false;
  }
});

/** 0 is Monday. */
const weekday = () => (new Date().getDay() + 6) % 7;
function tick() {
  const now = new Date();
  const hour = now.getHours() + now.getMinutes() / 60;
  const today = weekday();
  days.forEach((d, i) => d.classList.toggle('today', i === today));
  tabs.forEach((t, i) => t.classList.toggle('today', i === today));
  for (const slot of slots) {
    const on = slot.closest('.today') && hour >= Number(slot.dataset.from) && hour < Number(slot.dataset.to);
    slot.classList.toggle('now', !!on);
  }
}

load();
show();
open(weekday() < 5 ? weekday() : 0);
tick();
setInterval(tick, 30_000);
document.addEventListener('visibilitychange', tick);

export {};
