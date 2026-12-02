// Shared maths for the dial and dust. Everything is deterministic (seeded pseudo-random),
// so the artwork looks hand-made but is identical on every load and every render.

export const rand = (i: number) => {
  const x = Math.sin(i * 12.9898) * 43758.5453;
  return x - Math.floor(x);
};

/** Dial viewBox is 0 0 500 500, centred at (250, 250). */
export const C = 250;

/** Point at radius r and angle deg (0° = 12 o'clock, clockwise). */
export const polar = (r: number, deg: number): [number, number] => {
  const a = ((deg - 90) * Math.PI) / 180;
  return [C + r * Math.cos(a), C + r * Math.sin(a)];
};

export type Seg = { x1: number; y1: number; x2: number; y2: number; w?: number; o?: number };

export const radial = (r1: number, r2: number, deg: number, w?: number, o?: number): Seg => {
  const [x1, y1] = polar(r1, deg);
  const [x2, y2] = polar(r2, deg);
  return { x1, y1, x2, y2, w, o };
};

/** Normal-distributed value from two seeded uniforms (Box–Muller). */
export const gauss = (i: number) => {
  const u = rand(i) || 1e-6;
  const v = rand(i + 7777);
  return Math.sqrt(-2 * Math.log(u)) * Math.cos(2 * Math.PI * v);
};
