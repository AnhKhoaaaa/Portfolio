import { ids, type Chapter } from "./content/portfolio";
export type Point = [number, number];
export const palette = ["#97c6ff", "#ffab94", "#d3adff", "#9fdcc3", "#b4c0ff"];

const distance = (a: Point, b: Point) => Math.hypot(a[0] - b[0], a[1] - b[1]);
export function lengthOf(points: Point[]) {
  return points.reduce(
    (s, p, i) => s + distance(p, points[(i + 1) % points.length]),
    0,
  );
}
// Accept only strict improvements. Retain a closed tour and the initial vertex.
export function untangle(points: Point[]) {
  const path = points.slice(),
    n = path.length;
  for (let pass = 0; pass < n * n; pass++) {
    let improved = false;
    for (let i = 0; i < n - 2; i++)
      for (let j = i + 2; j < n; j++) {
        const a = path[i],
          b = path[i + 1],
          c = path[j],
          d = path[(j + 1) % n];
        if (
          distance(a, c) + distance(b, d) + 1e-6 <
          distance(a, b) + distance(c, d)
        ) {
          path.splice(i + 1, j - i, ...path.slice(i + 1, j + 1).reverse());
          improved = true;
        }
      }
    if (!improved) break;
  }
  return path;
}

export interface Trace {
  visits: Chapter[];
  curve: number;
  route: number[];
  dye: number;
  notes: Chapter[];
  photos: string[];
  optimized: boolean;
}
export function blank(): Trace {
  return {
    visits: [],
    curve: 0,
    route: [],
    dye: 0,
    notes: [],
    photos: [],
    optimized: false,
  };
}
// Only the current page owns this trace. No persistence or analytics.
export const trace = blank();
export function remember(i: number) {
  const chapter = ids[i];
  if (chapter && !trace.visits.includes(chapter)) trace.visits.push(chapter);
}
