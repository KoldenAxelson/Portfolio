// Circle packing: every node becomes a circle that holds its children's
// circles. packSiblings is the front-chain algorithm (Wang et al. 2006) as
// d3-hierarchy implements it; the enclosing circle is found by moving its
// centre toward the farthest circle (Badoiu–Clarkson), which is plenty for a
// picture and avoids d3's exact but long Welzl code.

import type { TreeNode } from './graph';

interface Circle {
  x: number;
  y: number;
  r: number;
}

interface ChainLink {
  c: Circle;
  next: ChainLink;
  previous: ChainLink;
}

function place(b: Circle, a: Circle, c: Circle): void {
  const dx = b.x - a.x;
  const dy = b.y - a.y;
  const d2 = dx * dx + dy * dy;
  if (!d2) {
    c.x = a.x + c.r;
    c.y = a.y;
    return;
  }
  const a2 = (a.r + c.r) ** 2;
  const b2 = (b.r + c.r) ** 2;
  if (a2 > b2) {
    const x = (d2 + b2 - a2) / (2 * d2);
    const y = Math.sqrt(Math.max(0, b2 / d2 - x * x));
    c.x = b.x - x * dx - y * dy;
    c.y = b.y - x * dy + y * dx;
  } else {
    const x = (d2 + a2 - b2) / (2 * d2);
    const y = Math.sqrt(Math.max(0, a2 / d2 - x * x));
    c.x = a.x + x * dx - y * dy;
    c.y = a.y + x * dy + y * dx;
  }
}

function intersects(a: Circle, b: Circle): boolean {
  const dr = a.r + b.r - 1e-6;
  const dx = b.x - a.x;
  const dy = b.y - a.y;
  return dr > 0 && dr * dr > dx * dx + dy * dy;
}

function score(link: ChainLink): number {
  const a = link.c;
  const b = link.next.c;
  const ab = a.r + b.r;
  const dx = (a.x * b.r + b.x * a.r) / ab;
  const dy = (a.y * b.r + b.y * a.r) / ab;
  return dx * dx + dy * dy;
}

function link(c: Circle): ChainLink {
  const l = { c } as ChainLink;
  l.next = l;
  l.previous = l;
  return l;
}

function enclose(circles: Circle[]): Circle {
  let x = circles.reduce((s, c) => s + c.x, 0) / circles.length;
  let y = circles.reduce((s, c) => s + c.y, 0) / circles.length;
  for (let step = 1; step <= 400; step++) {
    let far = circles[0];
    let farDist = -Infinity;
    for (const c of circles) {
      const d = Math.hypot(c.x - x, c.y - y) + c.r;
      if (d > farDist) {
        farDist = d;
        far = c;
      }
    }
    const len = Math.hypot(far.x - x, far.y - y) || 1;
    // Step toward the farthest circle's far edge, by a shrinking fraction.
    const reachX = far.x + ((far.x - x) / len) * far.r;
    const reachY = far.y + ((far.y - y) / len) * far.r;
    x += (reachX - x) / (step + 1);
    y += (reachY - y) / (step + 1);
  }
  const r = Math.max(...circles.map((c) => Math.hypot(c.x - x, c.y - y) + c.r));
  return { x, y, r };
}

// Places circles around the origin, touching, and returns the radius that holds them all.
export function packSiblings(circles: Circle[]): number {
  const n = circles.length;
  if (!n) return 0;
  let a0 = circles[0];
  a0.x = 0;
  a0.y = 0;
  if (n === 1) return a0.r;
  const b0 = circles[1];
  a0.x = -b0.r;
  b0.x = a0.r;
  b0.y = 0;
  if (n === 2) return a0.r + b0.r;
  place(b0, a0, circles[2]);
  let a = link(a0);
  let b = link(b0);
  let c = link(circles[2]);
  a.next = c.previous = b;
  b.next = a.previous = c;
  c.next = b.previous = a;

  pack: for (let i = 3; i < n; ++i) {
    place(a.c, b.c, circles[i]);
    c = link(circles[i]);
    let j = b.next;
    let k = a.previous;
    let sj = b.c.r;
    let sk = a.c.r;
    do {
      if (sj <= sk) {
        if (intersects(j.c, c.c)) {
          b = j;
          a.next = b;
          b.previous = a;
          --i;
          continue pack;
        }
        sj += j.c.r;
        j = j.next;
      } else {
        if (intersects(k.c, c.c)) {
          a = k;
          a.next = b;
          b.previous = a;
          --i;
          continue pack;
        }
        sk += k.c.r;
        k = k.previous;
      }
    } while (j !== k.next);
    c.previous = a;
    c.next = b;
    a.next = b.previous = b = c;
    let best = score(a);
    while ((c = c.next) !== b) {
      const s = score(c);
      if (s < best) {
        a = c;
        best = s;
      }
    }
    b = a.next;
  }

  const front: Circle[] = [b.c];
  for (let l = b.next; l !== b; l = l.next) front.push(l.c);
  const e = enclose(front);
  for (const circle of circles) {
    circle.x -= e.x;
    circle.y -= e.y;
  }
  return e.r;
}

const LEAF_SCALE = 4;

// Sizes every node from its leaves (a leaf's area grows with its lines),
// packs bottom-up, then places everything absolutely with the root at 0,0.
export function packTree(root: TreeNode, pad: number): void {
  const size = (node: TreeNode): void => {
    if (!node.children.length) {
      node.r = Math.sqrt(Math.max(1, node.lines)) * LEAF_SCALE;
      return;
    }
    node.children.forEach(size);
    node.children.sort((p, q) => q.r - p.r);
    const circles = node.children.map((c) => ({ x: 0, y: 0, r: c.r + pad }));
    node.r = packSiblings(circles) + pad;
    node.children.forEach((c, i) => {
      c.x = circles[i].x;
      c.y = circles[i].y;
    });
  };
  const place = (node: TreeNode, x: number, y: number): void => {
    node.x += x;
    node.y += y;
    node.children.forEach((c) => place(c, node.x, node.y));
  };
  root.x = 0;
  root.y = 0;
  size(root);
  place(root, 0, 0);
}
