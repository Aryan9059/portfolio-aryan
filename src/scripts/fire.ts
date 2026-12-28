// The fire in the hero: flat, cartoon-like flames in the colours of the logo, drawn by one small shader.
// They flare up near the pointer and climb a little while the page scrolls. Nothing runs once the hero is covered.
// A click pokes the fire. Five quick ones make it duck and come back bigger. Left alone, it falls asleep.
const hero = document.querySelector<HTMLElement>('[data-hero]')!;
const canvas = hero.querySelector<HTMLCanvasElement>('[data-fire]')!;
const here = document.querySelector<HTMLElement>('[data-here]')!;

const vertex = `#version 300 es
void main() { gl_Position = vec4(vec2(gl_VertexID & 1, gl_VertexID >> 1) * 4. - 1., 0, 1); }`;

const fragment = `#version 300 es
precision highp float;
uniform vec2 size;    // canvas, in pixels
uniform float time;
uniform float grow;   // 0 to 1 when the fire is lit, less when it sleeps or ducks, more when it comes back
uniform float climb;  // how far the page has scrolled, in screens
uniform vec2 pointer; // position from 0 to 1, strength
uniform vec2 poke;    // the same for the last click
out vec4 colour;

float hash(vec2 p) { p = fract(p * vec2(123.34, 456.21)); p += dot(p, p + 45.32); return fract(p.x * p.y); }
float noise(vec2 p) {
  vec2 i = floor(p), f = fract(p);
  f = f * f * (3. - 2. * f);
  return mix(mix(hash(i), hash(i + vec2(1, 0)), f.x), mix(hash(i + vec2(0, 1)), hash(i + vec2(1, 1)), f.x), f.y);
}
float hill(float x) { return exp(-x * x); }

void main() {
  vec2 p = gl_FragCoord.xy / size.y;
  float aspect = size.x / size.y, x = p.x / aspect;
  float wide = smoothstep(.7, 1.5, aspect);

  // How high it burns: tall at the sides, low under the words and beside the navigation.
  float top = mix(.3, .24, wide) + wide * (.2 * hill((x - .09) / .1) + .15 * hill((x - .84) / .07));
  top += .03 * hill((p.x - aspect * .5) / .2);
  top += .1 * pointer.y * hill((x - pointer.x) * aspect / .16) * mix(.35, 1., smoothstep(.2, .32, abs(x - .5)));
  top += .26 * poke.y * hill((x - poke.x) * aspect / .13) * mix(.5, 1., smoothstep(.2, .32, abs(x - .5)));
  top = max((top + climb * .3) * grow, .001);

  // Solid at the bottom, torn into tongues towards the tips.
  float y = p.y / top;
  vec2 q = vec2(p.x * 3.4 + .25 * sin(p.y * 7. - time * 2.3), p.y * 1.9 - time * .85);
  float torn = noise(q) * .68 + noise(q * 2.1 + 7.) * .32;
  float heat = 1. - y + (torn - .5) * 1.7 * smoothstep(0., .8, y);
  // The bright belly behind the face.
  heat += .9 * grow * (1. - smoothstep(.08, .24, length(vec2(p.x - aspect * .5, (p.y - .1) * 1.15))));

  float soft = fwidth(heat);
  #define OVER(level) smoothstep(level - soft, level + soft, heat)
  vec3 flame = vec3(.886, .282, .059);
  flame = mix(flame, vec3(1., .478, .18), OVER(.22));
  flame = mix(flame, vec3(1., .69, .4), OVER(.52));
  flame = mix(flame, vec3(1., .851, .69), OVER(.8));
  float body = OVER(0.);

  // A few sparks on their way up, and many above a poke.
  float lively = .5 * poke.y * hill((x - poke.x) * aspect / .28);
  vec2 s = vec2(p.x * 9. + .3 * sin(p.y * 5. + time), p.y * 4. - time * .7), cell = floor(s);
  vec2 off = fract(s) - .5 - (vec2(hash(cell + 1.7), hash(cell + 5.3)) - .5) * .6;
  float spark = (1. - smoothstep(.0028, .0042, length(off / vec2(9, 4)))) * smoothstep(.81 - lively, .82 - lively, hash(cell + 3.1));
  spark *= (1. - smoothstep(.35, .85, p.y)) * grow;

  float alpha = max(body, spark);
  vec3 mixed = mix(vec3(1., .69, .4), flame, body) + (hash(gl_FragCoord.xy / size) - .5) * .05;
  colour = vec4(clamp(mixed, 0., 1.) * alpha, alpha);
}`;

function light(): boolean {
  const gl = canvas.getContext('webgl2', { antialias: false, powerPreference: 'low-power' });
  if (!gl) return false;
  const program = gl.createProgram()!;
  for (const [type, source] of [[gl.VERTEX_SHADER, vertex], [gl.FRAGMENT_SHADER, fragment]] as const) {
    const shader = gl.createShader(type)!;
    gl.shaderSource(shader, source);
    gl.compileShader(shader);
    gl.attachShader(program, shader);
  }
  gl.linkProgram(program);
  if (!gl.getProgramParameter(program, gl.LINK_STATUS)) return false;
  gl.useProgram(program);
  const at = (name: string) => gl.getUniformLocation(program, name);
  const [size, time, grow, climb, pointer, poke] = ['size', 'time', 'grow', 'climb', 'pointer', 'poke'].map(at);

  // Flat colours need no extra sharpness, so touch screens draw fewer pixels.
  const sharp = matchMedia('(pointer: coarse)').matches ? 1 : 1.5;
  new ResizeObserver(() => {
    const ratio = Math.min(devicePixelRatio, sharp);
    canvas.width = Math.round(canvas.clientWidth * ratio);
    canvas.height = Math.round(canvas.clientHeight * ratio);
    gl.viewport(0, 0, canvas.width, canvas.height);
    gl.uniform2f(size, canvas.width, canvas.height);
    if (clock) draw();
  }).observe(canvas);

  let frame = 0;
  let last = 0;
  let clock = 0; // Seconds the fire has burned. It stands still while nobody is looking.
  let moved = -1e4;
  const goal = { x: 0.5, y: 0.5 };
  const now = { x: 0.5, flare: 0, lookX: 0, lookY: 0, fuel: 1 };

  // Moments in milliseconds. The mood follows from how long ago they were.
  const SLEEP = 20000;
  const never = -1e6;
  let touched = 0; // The visitor's last sign of life.
  let woken = never;
  let backUp = never; // When a ducked fire comes back.
  const jab = { x: 0.5, at: never };
  let pokes: number[] = [];

  function moodAt(ms: number) {
    if (ms < backUp) return 'duck';
    if (ms - jab.at < 450 || ms - woken < 500) return 'wow';
    if (ms - jab.at < 1600 || ms - backUp < 1500) return 'glad';
    return ms - touched > SLEEP ? 'sleep' : '';
  }
  function feel(ms: number) {
    const mood = moodAt(ms);
    if (mood === (hero.dataset.mood ?? '')) return;
    if (mood) hero.dataset.mood = mood;
    else delete hero.dataset.mood;
  }
  function wake() {
    const ms = performance.now();
    if (ms - touched > SLEEP) woken = ms;
    touched = ms;
  }

  function draw() {
    // Shoots up at once, then dies down.
    const age = (last - jab.at) / 1000;
    const burst = age < 0 ? 0 : Math.min(age / 0.09, 1) * Math.exp(-Math.max(age - 0.09, 0) * 2.6);
    gl!.uniform2f(poke, jab.x, burst);
    gl!.uniform1f(time, clock);
    gl!.uniform1f(grow, (1 - (1 - Math.min(clock / 1.4, 1)) ** 3) * now.fuel);
    gl!.uniform1f(climb, Math.min(scrollY / innerHeight, 1));
    gl!.uniform2f(pointer, now.x, now.flare);
    gl!.drawArrays(gl!.TRIANGLES, 0, 3);
  }
  function tick(ms: number) {
    const step = Math.min((ms - last) / 1000, 0.05);
    last = ms;
    clock += step;
    const ease = 1 - Math.exp(-step * 6);
    const awake = ms - moved < 1500;
    now.x += (goal.x - now.x) * ease;
    now.flare += ((awake ? 1 : 0) - now.flare) * ease * 0.6;
    const asleep = ms - touched > SLEEP;
    const fuel = ms < backUp ? 0.45 : ms - backUp < 450 ? 1.35 : asleep ? 0.8 : 1;
    now.fuel += (fuel - now.fuel) * (1 - Math.exp(-step * (asleep ? 1.2 : 9)));
    feel(ms);
    const [x, y] = [(goal.x - 0.5) * 2, (goal.y - 0.9) * 1.2];
    if (Math.abs(x - now.lookX) + Math.abs(y - now.lookY) > 0.002) {
      now.lookX += (x - now.lookX) * ease;
      now.lookY += (y - now.lookY) * ease;
      hero.style.setProperty('--look-x', now.lookX.toFixed(3));
      hero.style.setProperty('--look-y', now.lookY.toFixed(3));
    }
    draw();
    frame = requestAnimationFrame(tick);
  }
  goal.y = 0.9; // Looks straight ahead until the pointer moves.

  const follow = (e: PointerEvent) => {
    goal.x = e.clientX / innerWidth;
    goal.y = e.clientY / innerHeight;
    wake();
    moved = performance.now();
  };
  hero.addEventListener('pointermove', follow, { passive: true });
  hero.addEventListener('pointerdown', follow, { passive: true });
  addEventListener('keydown', wake, { passive: true });

  // A click, not a press: scrolling with a finger never pokes it.
  hero.addEventListener('click', (e) => {
    const target = e.target as Element;
    const face = target.closest('button');
    // Not on the links, not up in the words, and not once the next section is on its way.
    if (target.closest('a') || !hero.classList.contains('burning') || scrollY > innerHeight * 0.12) return;
    if (!face && e.clientY < innerHeight * 0.5) return;
    const ms = performance.now();
    wake();
    if (ms < backUp) return;
    jab.x = face && e.detail === 0 ? 0.5 : e.clientX / innerWidth; // From the keyboard there is no position.
    jab.at = ms;
    pokes = [...pokes.filter((at) => ms - at < 2000), ms];
    if (pokes.length < 5) return;
    pokes = [];
    backUp = ms + 1100;
  });

  const burn = (on: boolean) => {
    cancelAnimationFrame(frame);
    hero.classList.toggle('burning', on);
    if (!on) return;
    last = touched = performance.now();
    frame = requestAnimationFrame(tick);
  };
  // The growing button covers the hero after about half a screen. From there the fire rests.
  new IntersectionObserver(([e]) => burn(e.isIntersecting), { rootMargin: '-45% 0px 0px 0px' }).observe(here);

  canvas.addEventListener('webglcontextlost', () => {
    burn(false);
    hero.classList.replace('live', 'no-fire');
  });
  hero.classList.add('live');
  return true;
}

if (!matchMedia('(prefers-reduced-motion: reduce)').matches && !light()) hero.classList.add('no-fire');

export {};
