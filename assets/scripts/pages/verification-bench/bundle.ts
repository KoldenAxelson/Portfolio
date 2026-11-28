// Bundled call lines (Holten 2006): a call from a to b is drawn through the
// centres of their ancestors, up to the nearest shared folder and back down,
// then straightened by BETA so calls between the same folders run together
// like cables. The curve is a uniform cubic B-spline, sampled into points so
// the same polyline serves for drawing and for moving a pulse along it.

import { ancestors, type TreeNode } from './graph';

export interface Point {
  x: number;
  y: number;
}

export interface BundlePath {
  points: Point[];
  lengths: number[]; // cumulative, same length as points
}

const BETA = 0.85;
const STEPS = 10;

function controlPoints(a: TreeNode, b: TreeNode): Point[] {
  const upA = ancestors(a);
  const upB = ancestors(b);
  const shared = new Set(upB);
  const lcaIndex = upA.findIndex((n) => shared.has(n));
  const lca = upA[lcaIndex];
  const down = upB.slice(0, upB.indexOf(lca)).reverse();
  const chain = [...upA.slice(0, lcaIndex + 1), ...down];
  const first = chain[0];
  const last = chain[chain.length - 1];
  const n = chain.length - 1;
  return chain.map((node, i) => ({
    x: BETA * node.x + (1 - BETA) * (first.x + ((last.x - first.x) * i) / n),
    y: BETA * node.y + (1 - BETA) * (first.y + ((last.y - first.y) * i) / n),
  }));
}

function cubic(out: Point[], p0: Point, c1: Point, c2: Point, p3: Point): void {
  for (let s = 1; s <= STEPS; s++) {
    const t = s / STEPS;
    const u = 1 - t;
    out.push({
      x: u * u * u * p0.x + 3 * u * u * t * c1.x + 3 * u * t * t * c2.x + t * t * t * p3.x,
      y: u * u * u * p0.y + 3 * u * u * t * c1.y + 3 * u * t * t * c2.y + t * t * t * p3.y,
    });
  }
}

// d3's curveBasis, as points: a line to the first knot, a cubic per point, a line home.
function basis(p: Point[]): Point[] {
  if (p.length < 3) return p;
  const out: Point[] = [p[0]];
  const mix = (w0: number, q0: Point, w1: number, q1: Point, w2 = 0, q2: Point = q1): Point => ({
    x: (w0 * q0.x + w1 * q1.x + w2 * q2.x) / (w0 + w1 + w2),
    y: (w0 * q0.y + w1 * q1.y + w2 * q2.y) / (w0 + w1 + w2),
  });
  let x0 = p[0];
  let x1 = p[1];
  out.push(mix(5, x0, 1, x1));
  const segment = (x: Point): void => {
    cubic(out, out[out.length - 1], mix(2, x0, 1, x1), mix(1, x0, 2, x1), mix(1, x0, 4, x1, 1, x));
    x0 = x1;
    x1 = x;
  };
  for (let i = 2; i < p.length; i++) segment(p[i]);
  segment(x1);
  out.push(x1);
  return out;
}

export function bundlePath(a: TreeNode, b: TreeNode): BundlePath {
  const points = basis(controlPoints(a, b));
  const lengths = [0];
  for (let i = 1; i < points.length; i++) {
    lengths.push(lengths[i - 1] + Math.hypot(points[i].x - points[i - 1].x, points[i].y - points[i - 1].y));
  }
  return { points, lengths };
}

export function pointAt(path: BundlePath, fraction: number): Point {
  const total = path.lengths[path.lengths.length - 1];
  const target = total * Math.min(1, Math.max(0, fraction));
  let i = 1;
  while (i < path.lengths.length - 1 && path.lengths[i] < target) i++;
  const span = path.lengths[i] - path.lengths[i - 1] || 1;
  const t = (target - path.lengths[i - 1]) / span;
  const p = path.points[i - 1];
  const q = path.points[i] ?? p;
  return { x: p.x + (q.x - p.x) * t, y: p.y + (q.y - p.y) * t };
}
