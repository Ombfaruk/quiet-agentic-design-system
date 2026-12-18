import tokens from '../../tokens/tokens.json';

type Rgba = [number, number, number, number];
const T = tokens as unknown as {
  primitives: Record<string, string | number>;
  brand: { modes: string[]; tokens: Record<string, (string | number)[]> };
  theme: { modes: string[]; tokens: Record<string, (string | number)[]> };
  component: Record<string, string>;
};

/** Resolves a token to its final value in one brand × theme mode. */
export function resolve(name: string, brand: number, theme: number): string {
  const raw =
    T.component[name] ?? T.theme.tokens[name]?.[theme] ?? T.brand.tokens[name]?.[brand] ?? T.primitives[name];
  if (raw === undefined) throw new Error(`Unknown token ${name}`);
  const s = String(raw);
  const ref = s.match(/^\{(.+)\}$/);
  return ref ? resolve(ref[1], brand, theme) : s;
}

function parse(c: string): Rgba {
  if (c === 'transparent') return [0, 0, 0, 0];
  const h = c.match(/^#([0-9a-f]{6})([0-9a-f]{2})?$/i);
  if (h) {
    const n = parseInt(h[1], 16);
    return [(n >> 16) & 255, (n >> 8) & 255, n & 255, h[2] ? parseInt(h[2], 16) / 255 : 1];
  }
  const r = c.match(/rgba?\(([^)]+)\)/);
  if (r) {
    const [a, b, d, al = '1'] = r[1].split(/[ ,/]+/).filter(Boolean);
    return [+a, +b, +d, +al];
  }
  throw new Error(`Can't parse color ${c}`);
}

const over = (top: Rgba, under: Rgba): Rgba => {
  const a = top[3];
  return [0, 1, 2].map((i) => top[i] * a + under[i] * (1 - a)).concat(1) as Rgba;
};
const lum = ([r, g, b]: Rgba) =>
  [r, g, b].map((v) => ((v /= 255) <= 0.03928 ? v / 12.92 : ((v + 0.055) / 1.055) ** 2.4)).reduce((s, v, i) => s + v * [0.2126, 0.7152, 0.0722][i], 0);

/** WCAG contrast of fg on bg (bg composited on `base`, default surface/canvas). */
export function contrast(fg: string, bg: string, brand: number, theme: number, base = 'surface/canvas') {
  const baseC = parse(resolve(base, brand, theme));
  const b = over(parse(resolve(bg, brand, theme)), baseC);
  const f = over(parse(resolve(fg, brand, theme)), b);
  const [l1, l2] = [lum(f), lum(b)].sort((x, y) => y - x);
  return (l1 + 0.05) / (l2 + 0.05);
}

export const brands = T.brand.modes;
export const themes = T.theme.modes;
