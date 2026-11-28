// {{< ml/zeta-zeros >}}: Riemann's explicit formula, live. The staircase is
// Chebyshev's psi(x), which climbs by log p at every prime power p^k. The curve
// is x - log(2 pi) - 1/2 log(1 - x^-2) minus one wave per zero; the same sum as
// scripts/ml/zeta-zeros.py, which draws the JS-off SVG. Keep the two in step.

const X_MIN = 1.5;
const Y_MAX = 52;
const T_MAX = 240; // top of the zero column, just above the 100th zero (236.5)
const PLAY_MS = 7000;

function primePowers(limit: number): Array<{ at: number; jump: number; isPrime: boolean }> {
  const out: Array<{ at: number; jump: number; isPrime: boolean }> = [];
  for (let p = 2; p <= limit; p++) {
    let isPrime = true;
    for (let q = 2; q * q <= p; q++) if (p % q === 0) isPrime = false;
    if (!isPrime) continue;
    for (let n = p; n <= limit; n *= p) out.push({ at: n, jump: Math.log(p), isPrime: n === p });
  }
  return out.sort((a, b) => a.at - b.at);
}

// One zero 1/2 + it and its mirror image contribute -2 Re(x^rho / rho).
function wave(x: number, t: number): number {
  const lx = Math.log(x);
  return (-2 * Math.sqrt(x) * (0.5 * Math.cos(t * lx) + t * Math.sin(t * lx))) / (0.25 + t * t);
}

// A fractional count fades the next zero in, so the curve morphs smoothly.
function explicit(x: number, heights: number[], count: number): number {
  let total = x - Math.log(2 * Math.PI) - 0.5 * Math.log(1 - x ** -2);
  for (let k = 0; k < heights.length && k < count; k++) total += Math.min(1, count - k) * wave(x, heights[k]);
  return total;
}

export function initZetaZeros(root: HTMLElement): void {
  const heights = JSON.parse(root.dataset.heights ?? '[]') as number[];
  const xMax = Number(root.dataset.xmax ?? 50);
  const stage = root.querySelector<HTMLElement>('.mli-zz-stage');
  const canvas = root.querySelector<HTMLCanvasElement>('.mli-zz-canvas');
  const countEl = root.querySelector<HTMLElement>('#mli-zz-n');
  const play = root.querySelector<HTMLButtonElement>('#mli-zz-play');
  const range = root.querySelector<HTMLInputElement>('#mli-zz-r');
  const ctx = canvas?.getContext('2d');
  if (!heights.length || !stage || !canvas || !countEl || !play || !range || !ctx) return;
  const shouldAnimate = window.matchMedia('(prefers-reduced-motion: no-preference)').matches;
  const steps = primePowers(xMax);
  let count = heights.length;
  let frame = 0;

  const rgb = (name: string, alpha = 1): string => `rgb(${getComputedStyle(root).getPropertyValue(name).trim()} / ${alpha})`;

  const draw = (): void => {
    const dpr = Math.min(window.devicePixelRatio || 1, 2);
    const w = stage.clientWidth;
    const h = Math.round(Math.max(240, w * 0.5));
    if (canvas.width !== Math.round(w * dpr) || canvas.height !== Math.round(h * dpr)) {
      canvas.width = Math.round(w * dpr);
      canvas.height = Math.round(h * dpr);
      canvas.style.height = `${h}px`;
    }
    ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    ctx.clearRect(0, 0, w, h);
    const box = { left: 30, right: w - 58, top: 12, bottom: h - 26 };
    const colX = w - 26;
    const X = (x: number): number => box.left + ((x - X_MIN) / (xMax - X_MIN)) * (box.right - box.left);
    const Y = (y: number): number => box.bottom - (Math.max(-4, Math.min(Y_MAX, y)) / Y_MAX) * (box.bottom - box.top);
    const mono = getComputedStyle(root).getPropertyValue('--font-mono') || 'monospace';
    ctx.font = `10px ${mono}`;

    ctx.strokeStyle = rgb('--c-border', 0.6);
    ctx.lineWidth = 1;
    ctx.fillStyle = rgb('--c-muted');
    ctx.textAlign = 'right';
    for (let y = 10; y <= 50; y += 10) {
      ctx.beginPath();
      ctx.moveTo(box.left, Y(y));
      ctx.lineTo(box.right, Y(y));
      ctx.stroke();
      ctx.fillText(String(y), box.left - 6, Y(y) + 3);
    }

    ctx.textAlign = 'center';
    let lastLabel = -Infinity;
    for (const s of steps) {
      if (!s.isPrime || X(s.at) - lastLabel < 16) continue;
      ctx.fillText(String(s.at), X(s.at), box.bottom + 15);
      lastLabel = X(s.at);
    }

    ctx.beginPath();
    let level = 0;
    ctx.moveTo(X(X_MIN), Y(0));
    for (const s of steps) {
      ctx.lineTo(X(s.at), Y(level));
      level += s.jump;
      ctx.lineTo(X(s.at), Y(level));
    }
    ctx.lineTo(X(xMax), Y(level));
    ctx.strokeStyle = rgb('--c-fg', 0.5);
    ctx.lineWidth = 2;
    ctx.stroke();

    const samples = Math.round(box.right - box.left);
    ctx.beginPath();
    for (let i = 0; i <= samples; i++) {
      const x = X_MIN + ((xMax - X_MIN) * i) / samples;
      const y = Y(explicit(x, heights, count));
      if (i === 0) ctx.moveTo(X(x), y);
      else ctx.lineTo(X(x), y);
    }
    ctx.save();
    ctx.shadowColor = rgb('--c-accent', 0.55);
    ctx.shadowBlur = 10;
    ctx.strokeStyle = rgb('--c-accent');
    ctx.lineWidth = 2.4;
    ctx.stroke();
    ctx.restore();

    // The newest zero's own wave, magnified, along the floor of the plot.
    const newest = Math.ceil(count) - 1;
    if (newest >= 0) {
      const floor = box.bottom - 10;
      ctx.beginPath();
      for (let i = 0; i <= samples; i++) {
        const x = X_MIN + ((xMax - X_MIN) * i) / samples;
        const y = floor - 9 * wave(x, heights[newest]);
        if (i === 0) ctx.moveTo(X(x), y);
        else ctx.lineTo(X(x), y);
      }
      ctx.strokeStyle = rgb('--c-accent', 0.35);
      ctx.lineWidth = 1.2;
      ctx.stroke();
    }

    ctx.strokeStyle = rgb('--c-accent', 0.45);
    ctx.beginPath();
    ctx.moveTo(colX, box.top);
    ctx.lineTo(colX, box.bottom);
    ctx.stroke();
    ctx.fillStyle = rgb('--c-muted');
    ctx.fillText('zeros', colX, box.bottom + 15);
    heights.forEach((t, k) => {
      const y = box.bottom - (t / T_MAX) * (box.bottom - box.top);
      const isNewest = k === newest;
      ctx.beginPath();
      ctx.arc(colX, y, isNewest ? 4.5 : k < count ? 2.4 : 1.6, 0, Math.PI * 2);
      ctx.fillStyle = k < count ? rgb('--c-accent', isNewest ? 1 : 0.85) : rgb('--c-border');
      if (isNewest) {
        ctx.save();
        ctx.shadowColor = rgb('--c-accent', 0.8);
        ctx.shadowBlur = 12;
        ctx.fill();
        ctx.restore();
      } else ctx.fill();
    });

    countEl.textContent = String(Math.round(count));
    range.value = String(Math.round(count));
  };

  const run = (): void => {
    cancelAnimationFrame(frame);
    if (!shouldAnimate) {
      count = heights.length;
      draw();
      return;
    }
    const start = performance.now();
    const tick = (now: number): void => {
      if (!root.isConnected) return;
      const progress = Math.min(1, (now - start) / PLAY_MS);
      // Ease in: the first few zeros change the curve most, so they get the most time.
      count = heights.length * progress * progress;
      draw();
      if (progress < 1) frame = requestAnimationFrame(tick);
      else play.textContent = '▶ Replay';
    };
    frame = requestAnimationFrame(tick);
  };

  root.classList.add('is-live');
  play.disabled = false;
  range.disabled = false;
  play.addEventListener('click', run);
  range.addEventListener('input', () => {
    cancelAnimationFrame(frame);
    count = Number(range.value);
    draw();
  });
  if ('ResizeObserver' in window) new ResizeObserver(draw).observe(stage);
  new MutationObserver(draw).observe(document.documentElement, { attributes: true, attributeFilter: ['class', 'data-theme'] });
  window.matchMedia('(prefers-color-scheme: dark)').addEventListener('change', draw);
  if (shouldAnimate) run();
  else draw();
}
