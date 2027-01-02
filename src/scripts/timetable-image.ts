// Draws the table as it is now, in light colours and right up to the edges of the picture. It loads when someone asks for it.
// Phones get the whole week too: this reads the classes from the page, not the way they are laid out there.
const INK = '#1d1a18';
const SOFT = '#5a4f47';
const LINE = '#dccdbf';
const HEAD = '#ffe9d3';
const HEAD_INK = '#7a2d08';
const CLASH = '#d9430d';
const FONT = '"Host Grotesk", system-ui, sans-serif';
const NAME = `550 19px ${FONT}`;
const WHERE = `400 16px ${FONT}`;
const [TIME, DAY, TOP, PAD, NAME_LINE, WHERE_LINE] = [180, 290, 54, 16, 24, 22];

const all = (selector: string, root: ParentNode = document) => [...root.querySelectorAll<HTMLElement>(selector)];
const text = (el: Element | null) => el?.textContent?.trim() ?? '';

export async function picture(): Promise<Blob | null> {
  await Promise.all([document.fonts.load(NAME), document.fonts.load(WHERE)]);
  const canvas = document.createElement('canvas');
  const c = canvas.getContext('2d')!;

  const wrap = (words: string) => {
    c.font = NAME;
    const lines: string[] = [];
    for (const word of words.split(' ')) {
      const longer = lines.length ? `${lines[lines.length - 1]} ${word}` : word;
      if (lines.length && c.measureText(longer).width <= DAY - PAD * 2) lines[lines.length - 1] = longer;
      else lines.push(word);
    }
    return lines;
  };

  const rows = all('[data-line]').filter((l) => !l.hidden).map((l) => ({ label: text(l), hours: Number(l.dataset.hours) }));
  const days = all('[data-day]').map((day) => ({
    name: text(day.querySelector('h3')),
    slots: all('[data-from]', day)
      .map((slot) => ({
        first: Number(slot.style.gridRowStart) - 1,
        end: Number(slot.style.gridRowEnd) - 1,
        hours: Number(slot.dataset.to) - Number(slot.dataset.from),
        classes: all('.class.on', slot).map((el) => ({ name: wrap(text(el.querySelector('h4'))), where: text(el.querySelector('p')), colour: getComputedStyle(el).getPropertyValue('--light').trim() })),
      }))
      .filter((slot) => slot.classes.length),
  }));

  // As on the page: the fullest cell decides how tall one hour is.
  const needs = (name: string[]) => name.length * NAME_LINE + WHERE_LINE + PAD * 1.5;
  const hour = Math.ceil(Math.max(64, ...days.flatMap((d) => d.slots.map((s) => (Math.max(...s.classes.map((k) => needs(k.name))) * s.classes.length) / s.hours))));
  const tops = [TOP];
  for (const row of rows) tops.push(tops[tops.length - 1] + row.hours * hour);
  const width = TIME + DAY * days.length;
  const height = tops[tops.length - 1];

  canvas.width = width * 2;
  canvas.height = height * 2;
  c.scale(2, 2);
  c.textBaseline = 'middle';
  const box = (x: number, y: number, w: number, h: number, colour: string) => {
    c.fillStyle = colour;
    c.fillRect(x, y, w, h);
  };
  const write = (words: string, x: number, y: number, font: string, colour: string, align: CanvasTextAlign = 'left') => {
    c.font = font;
    c.fillStyle = colour;
    c.textAlign = align;
    c.fillText(words, x, y);
  };

  box(0, 0, width, height, '#fff');
  box(0, 0, width, TOP, HEAD);
  box(0, 0, TIME, height, HEAD);
  rows.forEach((row, i) => {
    if (i) box(0, tops[i], TIME, 1, LINE);
    write(row.label, TIME / 2, (tops[i] + tops[i + 1]) / 2, WHERE, HEAD_INK, 'center');
  });

  days.forEach((day, i) => {
    const x = TIME + i * DAY;
    write(day.name, x + DAY / 2, TOP / 2 + 1, NAME, HEAD_INK, 'center');
    for (const slot of day.slots) {
      const top = tops[slot.first];
      const tall = (tops[slot.end] - top) / slot.classes.length;
      const clash = slot.classes.length > 1;
      slot.classes.forEach((k, n) => {
        const y = top + n * tall;
        box(x, y, DAY, tall, k.colour);
        if (clash) {
          c.strokeStyle = CLASH;
          c.lineWidth = 2;
          c.strokeRect(x + 2, y + 2, DAY - 3, tall - 3);
        }
        let line = y + (tall - k.name.length * NAME_LINE - WHERE_LINE) / 2 + NAME_LINE / 2;
        for (const words of k.name) {
          write(words, x + PAD, line, NAME, INK);
          line += NAME_LINE;
        }
        write(clash ? `Clash: ${k.where}` : k.where, x + PAD, line, WHERE, clash ? CLASH : SOFT);
      });
      box(x, top, DAY, 1, LINE);
      if (tops[slot.end] < height) box(x, tops[slot.end], DAY, 1, LINE);
    }
  });
  days.forEach((_, i) => box(TIME + i * DAY, 0, 1, height, LINE));
  box(0, TOP, width, 1, LINE);

  return new Promise((done) => canvas.toBlob(done, 'image/png'));
}
