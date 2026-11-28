// The Verification Bench viewer: a codebase as nested bubbles (folder, file,
// class, function), its calls as bundled lines, and a recorded run replayed
// as pulses travelling those lines. After the replay, code that never ran is
// hollow, and the verdict says whether the code a claim rests on ran at all.
// Markup: layouts/shortcodes/verification-bench/viewer.html (ids below), or
// site-viewer.html, which gives a map to fetch (data-src) and buttons that
// each fetch one recording of it ([data-run]) instead of an inline map.

import { buildTree, parseGraph, type Graph, type Trace, type Tree, type TreeNode } from './graph';
import { packTree } from './pack';
import { bundlePath, pointAt, type BundlePath } from './bundle';

const PAD = 3;
const RED = '217 83 79';
const AMBER = '240 180 76';
const PULSE_MS = 700;
const REPLAY_MS = 9000;
const REPLAY_MAX_MS = 18000; // a long recording gets more time, so it doesn't blur
const MAX_GAP_MS = 150;
const ZOOM_MS = 650;
const FLASH_MS = 600;

interface Link {
  from: TreeNode;
  to: TreeNode;
  path: BundlePath;
  isGuess: boolean;
}
interface Pulse {
  link: Link | null;
  to: TreeNode;
  start: number;
}
interface View {
  x: number;
  y: number;
  k: number;
}

const ease = (t: number): number => (t < 0.5 ? 4 * t * t * t : 1 - (-2 * t + 2) ** 3 / 2);
const shortPath = (id: string): string => id.replace('::', ' › ');

export async function initViewer(root: HTMLElement): Promise<void> {
  const q = <T extends HTMLElement>(sel: string): T | null => root.querySelector<T>(sel);
  const stage = q<HTMLElement>('.vb-stage');
  const canvas = q<HTMLCanvasElement>('#vb-canvas');
  const tip = q<HTMLElement>('#vb-tip');
  const title = q<HTMLElement>('#vb-title');
  const meta = q<HTMLElement>('#vb-meta');
  const verdict = q<HTMLElement>('#vb-verdict');
  const replayBtn = q<HTMLButtonElement>('#vb-replay');
  const callsBox = q<HTMLInputElement>('#vb-calls');
  const backBtn = q<HTMLButtonElement>('#vb-back');
  const fileInput = q<HTMLInputElement>('#vb-file');
  const errorEl = q<HTMLElement>('#vb-error');
  const stamp = q<HTMLElement>('#vb-stamp');
  const ctx = canvas?.getContext('2d');
  if (!stage || !canvas || !tip || !title || !meta || !verdict || !replayBtn || !callsBox || !backBtn || !fileInput || !errorEl || !stamp || !ctx) return;
  const shouldAnimate = window.matchMedia('(prefers-reduced-motion: no-preference)').matches;

  let graph: Graph;
  let tree: Tree;
  let links: Link[] = [];
  const traceLinks = new Map<string, Link>();
  let view: View = { x: 0, y: 0, k: 1 };
  let focus: TreeNode;
  let zoom: { from: View; to: View; start: number } | null = null;
  let hover: TreeNode | null = null;
  let ran = new Map<string, number>();
  const flash = new Map<string, number>();
  let pulses: Pulse[] = [];
  let replay: { start: number; gap: number; index: number } | null = null;
  let isFinished = false;
  let isLoaded = false;
  let frame = 0;
  let width = 0;
  let height = 0;

  const css = (name: string, alpha = 1): string => `rgb(${getComputedStyle(root).getPropertyValue(name).trim()} / ${alpha})`;
  const raw = (rgb: string, alpha: number): string => `rgb(${rgb} / ${alpha})`;
  const fitView = (node: TreeNode): View => ({ x: node.x, y: node.y, k: (Math.min(width, height) / 2 - 10) / node.r });
  const toScreen = (x: number, y: number): [number, number] => [(x - view.x) * view.k + width / 2, (y - view.y) * view.k + height / 2];
  const toWorld = (sx: number, sy: number): [number, number] => [(sx - width / 2) / view.k + view.x, (sy - height / 2) / view.k + view.y];
  const functions = (node: TreeNode): TreeNode[] =>
    node.kind === 'function' ? [node, ...node.children.flatMap(functions)] : node.children.flatMap(functions);
  const spotlight = (): TreeNode[] => (graph.spotlight ?? []).map((id) => tree.byId.get(id)).filter((n): n is TreeNode => !!n);
  const spotlitIds = (): Set<string> => new Set(spotlight().flatMap((n) => [n, ...functions(n)]).map((n) => n.id));

  const linkBetween = (from: TreeNode, to: TreeNode, isGuess = false): Link => ({ from, to, path: bundlePath(from, to), isGuess });

  const load = (next: Graph): void => {
    graph = next;
    tree = buildTree(graph);
    packTree(tree.root, PAD);
    links = graph.edges
      .map((e) => ({ from: tree.byId.get(e.from), to: tree.byId.get(e.to), isGuess: !!e.guess }))
      .filter((e): e is { from: TreeNode; to: TreeNode; isGuess: boolean } => !!e.from && !!e.to && e.from !== e.to)
      .map((e) => linkBetween(e.from, e.to, e.isGuess));
    traceLinks.clear();
    focus = tree.root;
    zoom = null; // a zoom still running belongs to the previous map
    isLoaded = true;
    view = fitView(tree.root);
    ran = new Map();
    pulses = [];
    replay = null;
    isFinished = !graph.trace;
    hover = null;
    title.textContent = graph.name;
    const fnCount = functions(tree.root).length;
    meta.textContent = `${graph.language ?? 'code'} · ${fnCount} functions · ${links.length} calls found by reading it${graph.unresolved ? ` · ${graph.unresolved} it couldn't place` : ''}`;
    verdict.textContent = graph.trace ? `A recorded run: ${graph.trace.label}` : 'No recorded run in this map, so there is nothing to replay.';
    verdict.className = 'vb-verdict';
    replayBtn.disabled = !graph.trace;
    backBtn.hidden = true;
    errorEl.textContent = '';
    schedule();
  };

  const resize = (): void => {
    const dpr = Math.min(window.devicePixelRatio || 1, 2);
    width = stage.clientWidth;
    height = Math.round(Math.min(Math.max(320, width * 0.78), 720));
    canvas.width = Math.round(width * dpr);
    canvas.height = Math.round(height * dpr);
    canvas.style.height = `${height}px`;
    ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    if (!zoom && isLoaded) view = fitView(focus);
  };

  const fill = (node: TreeNode): string => {
    if (node.kind === 'dir') return css('--c-accent', 0.035);
    if (node.kind === 'file') return css('--c-accent', 0.07);
    if (node.kind === 'class') return css('--c-accent', 0.11);
    if (!graph.trace || (!replay && !isFinished)) return css('--c-accent', 0.5);
    const count = ran.get(node.id) ?? 0;
    if (count > 0) return css('--c-accent', 0.55 + 0.45 * Math.min(1, Math.log(1 + count) / Math.log(20)));
    return isFinished ? 'transparent' : css('--c-accent', 0.12);
  };

  const drawNode = (node: TreeNode, now: number, lit: Set<string>): void => {
    const [sx, sy] = toScreen(node.x, node.y);
    const r = node.r * view.k;
    if (r < 0.5 || sx + r < 0 || sx - r > width || sy + r < 0 || sy - r > height) return;
    ctx.beginPath();
    ctx.arc(sx, sy, r, 0, Math.PI * 2);
    ctx.fillStyle = fill(node);
    ctx.fill();
    const isHollow = node.kind === 'function' && isFinished && !!graph.trace && !(ran.get(node.id) ?? 0);
    ctx.setLineDash(isHollow ? [3, 3] : []);
    ctx.lineWidth = node === hover ? 2 : 1;
    ctx.strokeStyle = node === hover ? css('--c-fg', 0.85) : isHollow ? css('--c-muted', 0.75) : node.kind === 'dir' ? css('--c-border') : css('--c-accent', 0.35);
    ctx.stroke();
    ctx.setLineDash([]);
    const flashedAt = flash.get(node.id);
    if (flashedAt !== undefined && now - flashedAt < FLASH_MS) {
      const t = (now - flashedAt) / FLASH_MS;
      ctx.beginPath();
      ctx.arc(sx, sy, r + 3 + 10 * t, 0, Math.PI * 2);
      ctx.strokeStyle = css('--c-accent', 0.8 * (1 - t));
      ctx.lineWidth = 2;
      ctx.stroke();
    }
    if (lit.has(node.id) && node.kind !== 'function') drawSpotRing(node, sx, sy, r, now);
    node.children.forEach((c) => drawNode(c, now, lit));
  };

  const drawSpotRing = (node: TreeNode, sx: number, sy: number, r: number, now: number): void => {
    const neverRan = isFinished && !!graph.trace && functions(node).every((f) => !(graph.trace?.ran[f.id] ?? 0));
    const pulse = neverRan ? 0.55 + 0.45 * Math.sin(now / 260) : 1;
    if (neverRan) {
      ctx.beginPath();
      ctx.arc(sx, sy, r, 0, Math.PI * 2);
      ctx.fillStyle = raw(RED, 0.07 + 0.05 * pulse);
      ctx.fill();
    }
    ctx.beginPath();
    ctx.arc(sx, sy, r + 4, 0, Math.PI * 2);
    ctx.setLineDash(neverRan ? [6, 5] : [2, 4]);
    ctx.lineWidth = neverRan ? 2.5 : 1.5;
    ctx.strokeStyle = raw(neverRan ? RED : AMBER, pulse);
    ctx.stroke();
    ctx.setLineDash([]);
    if (r < 28) return;
    ctx.font = `700 10px ${getComputedStyle(root).getPropertyValue('--font-mono') || 'monospace'}`;
    ctx.textAlign = 'center';
    ctx.fillStyle = raw(neverRan ? RED : AMBER, 1);
    ctx.fillText(neverRan ? 'NEVER RAN' : "the claim's code", sx, sy + r + 16);
  };

  const drawLabels = (node: TreeNode, isNamedAbove = false): void => {
    const [sx, sy] = toScreen(node.x, node.y);
    const r = node.r * view.k;
    if (r < 14 || sx + r < 0 || sx - r > width || sy + r < 0 || sy - r > height) return;
    const only = node.children.length === 1 && node.children[0].kind !== 'function' && node.children[0].r > 0.75 * node.r ? node.children[0] : null;
    const mono = getComputedStyle(root).getPropertyValue('--font-mono') || 'monospace';
    ctx.textAlign = 'center';
    if (node.kind === 'function') {
      if (r >= 18) {
        ctx.font = `10px ${mono}`;
        ctx.fillStyle = css('--c-fg', 0.9);
        ctx.fillText(node.name.length * 6 > r * 2.2 ? `${node.name.slice(0, Math.max(3, Math.floor((r * 2.2) / 6) - 1))}…` : node.name, sx, sy + 3);
      }
    } else if (r >= 34 && node !== focus && !isNamedAbove) {
      const name = node.kind === 'dir' ? `${node.name}/` : node.name;
      ctx.font = `600 ${node.kind === 'dir' ? 11 : 10}px ${mono}`;
      ctx.fillStyle = css(node.kind === 'dir' ? '--c-fg' : '--c-muted', node.kind === 'dir' ? 0.7 : 1);
      ctx.fillText(only ? `${name} › ${only.name}` : name, sx, node.kind === 'dir' ? sy - r - 6 : sy - r + 14);
    }
    node.children.forEach((c) => drawLabels(c, c === only));
  };

  const strokePath = (path: BundlePath): void => {
    ctx.beginPath();
    path.points.forEach((p, i) => {
      const [x, y] = toScreen(p.x, p.y);
      if (i === 0) ctx.moveTo(x, y);
      else ctx.lineTo(x, y);
    });
    ctx.stroke();
  };

  const drawLinks = (): void => {
    const showAll = callsBox.checked;
    for (const link of links) {
      const touches = hover !== null && (link.from === hover || link.to === hover);
      if (!showAll && !touches) continue;
      ctx.setLineDash(link.isGuess ? [4, 4] : []);
      ctx.lineWidth = touches ? 1.8 : 1;
      ctx.strokeStyle = touches ? css('--c-accent', 0.9) : css('--c-accent', hover ? 0.06 : 0.22);
      strokePath(link.path);
    }
    ctx.setLineDash([]);
    ctx.lineWidth = 1.2;
    ctx.strokeStyle = css('--c-accent', 0.32);
    for (const link of traceLinks.values()) strokePath(link.path);
  };

  const drawPulses = (now: number): void => {
    const accent = css('--c-accent');
    pulses = pulses.filter((p) => {
      const f = (now - p.start) / PULSE_MS;
      if (f >= 1) {
        flash.set(p.to.id, now);
        ran.set(p.to.id, (ran.get(p.to.id) ?? 0) + 1);
        return false;
      }
      if (!p.link) return true;
      for (let tail = 4; tail >= 0; tail--) {
        const pt = pointAt(p.link.path, ease(Math.max(0, f - tail * 0.035)));
        const [x, y] = toScreen(pt.x, pt.y);
        ctx.beginPath();
        ctx.arc(x, y, tail ? 2.6 - tail * 0.4 : 3.6, 0, Math.PI * 2);
        ctx.fillStyle = tail ? css('--c-accent', 0.5 - tail * 0.1) : accent;
        if (!tail) {
          ctx.save();
          ctx.shadowColor = accent;
          ctx.shadowBlur = 14;
          ctx.fill();
          ctx.restore();
        } else ctx.fill();
      }
      return true;
    });
  };

  const stepReplay = (now: number): void => {
    const trace = graph.trace;
    if (!replay || !trace) return;
    while (replay.index < trace.events.length && now >= replay.start + replay.index * replay.gap) {
      const [, fromId, toId] = trace.events[replay.index++];
      const to = tree.byId.get(toId);
      if (!to) continue;
      const from = fromId ? tree.byId.get(fromId) : undefined;
      let link: Link | null = null;
      if (from && from !== to) {
        const key = `${from.id}>${to.id}`;
        link = traceLinks.get(key) ?? linkBetween(from, to);
        traceLinks.set(key, link);
      }
      pulses.push({ link, to, start: now });
    }
    if (replay.index >= trace.events.length && !pulses.length) finish();
  };

  const finish = (): void => {
    const trace = graph.trace;
    replay = null;
    isFinished = true;
    if (!trace) return;
    ran = new Map(Object.entries(trace.ran));
    const all = functions(tree.root);
    const ranCount = all.filter((f) => trace.ran[f.id]).length;
    const spot = spotlight().flatMap(functions);
    const spotRan = spot.filter((f) => trace.ran[f.id]).length;
    const summary = `${ranCount} of ${all.length} functions ran during ${trace.label}${trace.truncated ? ' (the recording was cut short; counts are complete)' : ''}.`;
    if (!spot.length) {
      verdict.textContent = summary;
      verdict.className = 'vb-verdict';
    } else {
      verdict.textContent = `${summary} The claim's code: ${spotRan} of ${spot.length} functions ran.`;
      verdict.className = `vb-verdict ${spotRan ? 'is-ok' : 'is-bad'}`;
      stamp.textContent = spotRan ? "The claim's code ran" : "The claim's code never ran";
      stamp.className = `vb-stamp ${spotRan ? 'is-ok' : 'is-bad'} is-shown`;
    }
    replayBtn.textContent = '▶ Replay the run';
  };

  const startReplay = (): void => {
    const trace = graph.trace;
    if (!trace) return;
    zoomTo(tree.root);
    ran = new Map();
    pulses = [];
    traceLinks.clear();
    isFinished = false;
    stamp.className = 'vb-stamp';
    verdict.textContent = `Replaying: ${trace.label}`;
    verdict.className = 'vb-verdict';
    if (!shouldAnimate) {
      finish();
      schedule();
      return;
    }
    replay = { start: performance.now() + 300, gap: Math.min(MAX_GAP_MS, Math.min(REPLAY_MAX_MS, Math.max(REPLAY_MS, trace.events.length * 4)) / Math.max(1, trace.events.length)), index: 0 };
    schedule();
  };

  const zoomTo = (node: TreeNode): void => {
    focus = node;
    backBtn.hidden = node === tree.root;
    const to = fitView(node);
    if (!shouldAnimate) {
      view = to;
      schedule();
      return;
    }
    zoom = { from: { ...view }, to, start: performance.now() };
    schedule();
  };

  const stepZoom = (now: number): void => {
    if (!zoom) return;
    const t = Math.min(1, (now - zoom.start) / ZOOM_MS);
    const e = ease(t);
    view = {
      x: zoom.from.x + (zoom.to.x - zoom.from.x) * e,
      y: zoom.from.y + (zoom.to.y - zoom.from.y) * e,
      k: zoom.from.k * (zoom.to.k / zoom.from.k) ** e,
    };
    if (t >= 1) zoom = null;
  };

  const draw = (now: number): void => {
    stepZoom(now);
    stepReplay(now);
    ctx.clearRect(0, 0, width, height);
    const lit = spotlitIds();
    drawNode(tree.root, now, lit);
    drawLinks();
    drawPulses(now);
    drawLabels(tree.root);
  };

  const isBusy = (now: number): boolean =>
    !!zoom || !!replay || pulses.length > 0 || [...flash.values()].some((t) => now - t < FLASH_MS) || (isFinished && spotlight().length > 0 && shouldAnimate);

  const loop = (now: number): void => {
    frame = 0;
    if (!root.isConnected || !isLoaded) return; // a fetched map can still be on its way
    draw(now);
    if (isBusy(now)) frame = requestAnimationFrame(loop);
  };
  function schedule(): void {
    if (!frame) frame = requestAnimationFrame(loop);
  }

  const nodeAt = (sx: number, sy: number): TreeNode | null => {
    if (!isLoaded) return null;
    const [x, y] = toWorld(sx, sy);
    if (Math.hypot(x - focus.x, y - focus.y) > focus.r) return null;
    let node = focus;
    for (;;) {
      const child = node.children.find((c) => Math.hypot(x - c.x, y - c.y) <= c.r);
      if (!child) return node;
      node = child;
    }
  };

  const showTip = (node: TreeNode | null, sx: number, sy: number): void => {
    if (!node) {
      tip.hidden = true;
      return;
    }
    const out = links.filter((l) => l.from === node).length;
    const into = links.filter((l) => l.to === node).length;
    const runs = graph.trace && isFinished ? graph.trace.ran[node.id] ?? 0 : null;
    const lines = [
      `<b>${node.name}</b> <span>${node.kind}${node.lines ? ` · ${node.lines} lines` : ''}</span>`,
      `<code>${shortPath(node.id)}</code>`,
      node.kind === 'function' ? `calls ${out} · called by ${into}${runs === null ? '' : ` · ran ${runs}×`}` : '',
    ].filter(Boolean);
    tip.innerHTML = lines.map((l) => `<div>${l}</div>`).join('');
    tip.hidden = false;
    const x = Math.min(sx + 14, width - tip.offsetWidth - 6);
    const y = Math.min(sy + 14, height - tip.offsetHeight - 6);
    tip.style.transform = `translate(${Math.max(6, x)}px, ${Math.max(6, y)}px)`;
  };

  const openFile = async (file: File): Promise<void> => {
    try {
      load(parseGraph(JSON.parse(await file.text())));
      startReplay();
    } catch (err) {
      errorEl.textContent = err instanceof SyntaxError ? "That file isn't valid JSON." : (err as Error).message;
    }
  };

  canvas.addEventListener('pointermove', (e) => {
    const rect = canvas.getBoundingClientRect();
    const sx = e.clientX - rect.left;
    const sy = e.clientY - rect.top;
    const node = nodeAt(sx, sy);
    const next = node === focus ? null : node;
    if (next !== hover) {
      hover = next;
      schedule();
    }
    showTip(hover, sx, sy);
  });
  canvas.addEventListener('pointerleave', () => {
    hover = null;
    tip.hidden = true;
    schedule();
  });
  canvas.addEventListener('click', (e) => {
    const rect = canvas.getBoundingClientRect();
    const node = nodeAt(e.clientX - rect.left, e.clientY - rect.top);
    if (!node || node === focus) {
      if (focus.up) zoomTo(focus.up);
      return;
    }
    let target: TreeNode = node.children.length ? node : node.up ?? node;
    while (target.up && target.up !== focus && target.kind === 'function') target = target.up;
    if (target !== focus) zoomTo(target);
  });
  backBtn.addEventListener('click', () => focus.up && zoomTo(focus.up));
  root.addEventListener('keydown', (e) => {
    if (e.key === 'Escape' && focus.up) zoomTo(focus.up);
  });
  replayBtn.addEventListener('click', startReplay);
  callsBox.addEventListener('change', schedule);
  fileInput.addEventListener('change', () => {
    const file = fileInput.files?.[0];
    if (file) void openFile(file);
    fileInput.value = '';
  });
  stage.addEventListener('dragover', (e) => {
    e.preventDefault();
    stage.classList.add('is-drop');
  });
  stage.addEventListener('dragleave', () => stage.classList.remove('is-drop'));
  stage.addEventListener('drop', (e) => {
    e.preventDefault();
    stage.classList.remove('is-drop');
    const file = e.dataTransfer?.files[0];
    if (file) void openFile(file);
  });
  if ('ResizeObserver' in window) {
    new ResizeObserver(() => {
      resize();
      schedule();
    }).observe(stage);
  }
  new MutationObserver(schedule).observe(document.documentElement, { attributes: true, attributeFilter: ['class', 'data-theme'] });

  const fetchJson = async (url: string): Promise<unknown> => {
    const res = await fetch(url);
    if (!res.ok) throw new Error(`Couldn't load ${url} (${res.status}).`);
    return res.json();
  };

  // Several recordings of one map: the map is packed once, and a button only
  // swaps the recording in and replays it.
  const runButtons = Array.from(root.querySelectorAll<HTMLButtonElement>('[data-run]'));
  const recordings = new Map<string, Promise<Trace>>();
  const playRun = async (btn: HTMLButtonElement): Promise<void> => {
    const url = btn.dataset.run ?? '';
    runButtons.forEach((b) => b.setAttribute('aria-pressed', String(b === btn)));
    if (!recordings.has(url)) recordings.set(url, fetchJson(url).then((d) => (d as { trace: Trace }).trace));
    verdict.textContent = 'Loading the recording…';
    try {
      const trace = await recordings.get(url);
      if (!trace || !Array.isArray(trace.events)) throw new Error(`${url} holds no recording.`);
      graph = { ...graph, trace };
      replayBtn.disabled = false;
      errorEl.textContent = '';
      startReplay();
    } catch (err) {
      errorEl.textContent = (err as Error).message;
    }
  };
  runButtons.forEach((btn) => btn.addEventListener('click', () => void playRun(btn)));

  let first: Graph;
  try {
    if (root.dataset.src) {
      verdict.textContent = 'Loading the map…';
      first = parseGraph(await fetchJson(root.dataset.src));
      delete first.trace;
    } else first = parseGraph(JSON.parse(root.dataset.graph ?? 'null'));
  } catch (err) {
    errorEl.textContent = (err as Error).message;
    verdict.textContent = '';
    return;
  }
  root.classList.add('is-live');
  root.querySelector('details.vb-list')?.removeAttribute('open');
  resize();
  load(first);
  callsBox.disabled = false;
  fileInput.disabled = false;
  runButtons.forEach((b) => (b.disabled = false));
  if (runButtons.length) window.setTimeout(() => void playRun(runButtons[0]), shouldAnimate ? 500 : 0);
  else if (first.trace && shouldAnimate) window.setTimeout(startReplay, 700);
  else startReplay();
}
