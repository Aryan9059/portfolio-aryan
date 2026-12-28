/** The small flame of this website, drawn in a 100 x 100 box. */
export const flame = {
  body: 'M52 4C56 20 76 30 82 52C88 76 72 96 50 96C28 96 12 78 17 54C20 42 28 36 30 24C37 29 40 35 41 42C49 32 54 20 52 4Z',
  heart: 'M51 48C55 58 67 62 67 75C67 86 59 92 50 92C41 92 33 86 33 76C33 66 46 62 51 48Z',
  smile: 'M45 80Q50 85.5 55 80',
};

type Tongue = [tip: number, height: number, end: number, valley: number];

/**
 * A row of flames as a closed path, from the left edge to the right one.
 * Each tongue has the position and height of its tip, then of the valley after it. All values go from 0 to 1.
 */
export function crest(start: number, tongues: Tongue[], width = 1200, height = 500): string {
  const f = (n: number) => +n.toFixed(1);
  const x = (n: number) => f(n * width);
  const y = (n: number) => f((1 - n) * height);
  let d = `M0 ${height}V${y(start)}`;
  let [vx, vy] = [0, start];
  for (const [tx, ty, nx, ny] of tongues) {
    // Leaves a valley level, so it stays round, and meets the tip steeply, so it stays sharp.
    d += `C${x(vx + (tx - vx) * 0.6)} ${y(vy)} ${x(tx - (tx - vx) * 0.1)} ${y(vy + (ty - vy) * 0.5)} ${x(tx)} ${y(ty)}`;
    d += `C${x(tx + (nx - tx) * 0.05)} ${y(ny + (ty - ny) * 0.5)} ${x(nx - (nx - tx) * 0.65)} ${y(ny)} ${x(nx)} ${y(ny)}`;
    [vx, vy] = [nx, ny];
  }
  return `${d}V${height}Z`;
}

/** The faces the small flame can make. `happy` is the logo's own face. */
export const moods = ['happy', 'wow', 'focus', 'sleepy', 'wink', 'proud'] as const;
export type Mood = (typeof moods)[number];
