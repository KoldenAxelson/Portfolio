// The map format every extractor writes (docs/authoring/verification-bench.md)
// and the tree the viewer builds from it. scripts/verification-bench/map-*.py
// are the writers; keep FORMAT and the field names in step with them.

export const FORMAT_PREFIX = 'verification-bench/graph@';

export type Kind = 'dir' | 'file' | 'class' | 'function';

export interface RawNode {
  id: string;
  parent: string | null;
  kind: Kind;
  name: string;
  lines: number;
  line?: number;
}

export interface RawEdge {
  from: string;
  to: string;
  count: number;
  guess?: boolean;
}

export interface Trace {
  label: string;
  durationMs: number;
  events: Array<[number, string | null, string]>;
  truncated?: boolean;
  ran: Record<string, number>;
}

export interface Graph {
  format: string;
  name: string;
  language?: string;
  nodes: RawNode[];
  edges: RawEdge[];
  unresolved?: number;
  spotlight?: string[];
  trace?: Trace;
}

export interface TreeNode extends RawNode {
  children: TreeNode[];
  up: TreeNode | null;
  depth: number;
  x: number;
  y: number;
  r: number;
}

export interface Tree {
  root: TreeNode;
  byId: Map<string, TreeNode>;
}

const KINDS: Kind[] = ['dir', 'file', 'class', 'function'];

// Throws an Error whose message is shown to the reader as-is.
export function parseGraph(raw: unknown): Graph {
  const g = raw as Partial<Graph> | null;
  if (!g || typeof g !== 'object') throw new Error("That file isn't a map: it doesn't hold a JSON object.");
  if (typeof g.format !== 'string' || !g.format.startsWith(FORMAT_PREFIX)) {
    throw new Error(`That file isn't a Verification Bench map (its "format" should start with "${FORMAT_PREFIX}").`);
  }
  if (!Array.isArray(g.nodes) || g.nodes.length === 0) throw new Error('The map has no nodes.');
  const roots = g.nodes.filter((n) => n.parent === null);
  if (roots.length !== 1) throw new Error(`The map needs exactly one root node; it has ${roots.length}.`);
  const bad = g.nodes.find((n) => typeof n.id !== 'string' || !KINDS.includes(n.kind));
  if (bad) throw new Error(`A node has an unknown kind or no id: ${JSON.stringify(bad).slice(0, 80)}`);
  return { ...g, name: g.name ?? 'Untitled', edges: Array.isArray(g.edges) ? g.edges : [] } as Graph;
}

export function buildTree(graph: Graph): Tree {
  const byId = new Map<string, TreeNode>();
  for (const n of graph.nodes) byId.set(n.id, { ...n, children: [], up: null, depth: 0, x: 0, y: 0, r: 0 });
  let root: TreeNode | null = null;
  for (const node of byId.values()) {
    const up = node.parent === null ? null : byId.get(node.parent) ?? null;
    if (node.parent === null) root = node;
    else if (up) {
      node.up = up;
      up.children.push(node);
    }
  }
  if (!root) throw new Error('The map has no root node.');
  const setDepth = (node: TreeNode, depth: number): void => {
    node.depth = depth;
    node.children.forEach((c) => setDepth(c, depth + 1));
  };
  setDepth(root, 0);
  return { root, byId };
}

export function ancestors(node: TreeNode): TreeNode[] {
  const out: TreeNode[] = [];
  for (let n: TreeNode | null = node; n; n = n.up) out.push(n);
  return out;
}
