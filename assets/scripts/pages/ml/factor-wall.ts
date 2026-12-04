// {{< ml/factor-wall >}}: the public RSA records appear year by year, then the
// view pulls back to show RSA-2048. Heights are log10 of the standard rough
// number-field-sieve work estimate relative to RSA-896, the same formula as
// scripts/ml/factor-wall.py, which writes the data and the JS-off SVG.

interface FactorRecord {
  name: string;
  bits: number;
  year: number;
  rel: number;
}
interface View {
  x0: number;
  x1: number;
  y0: number;
  y1: number;
}

const CLOSE: View = { x0: 300, x1: 930, y0: -9.5, y1: 1.2 };
// Same view as the JS-off SVG in layouts/shortcodes/ml/factor-wall.html; change both.
const WIDE: View = { x0: 300, x1: 2120, y0: -9.5, y1: 11.8 };
const RECORDS_MS = 4200;
const HOLD_MS = 700;
const ZOOM_MS = 2600;
const TOTAL_MS = RECORDS_MS + HOLD_MS + ZOOM_MS;
const PULSE_MS = 4000; // the RSA-2048 ring keeps pulsing this long after the zoom
const GNFS_CONSTANT = (64 / 9) ** (1 / 3);
const LABELLED = new Set(['RSA-100', 'RSA-768', 'RSA-896']);
const SUPERSCRIPT = '⁰¹²³⁴⁵⁶⁷⁸⁹';
const ALERT_RGB = '220 38 38';

const ease = (t: number): number => (t < 0.5 ? 4 * t * t * t : 1 - (-2 * t + 2) ** 3 / 2);
const lerp = (from: number, to: number, t: number): number => from + (to - from) * t;
const log10Work = (bits: number): number => {
  const lnN = bits * Math.LN2;
  return (GNFS_CONSTANT * lnN ** (1 / 3) * Math.log(lnN) ** (2 / 3)) / Math.LN10;
};
const toSuperscript = (power: number): string =>
  `${power < 0 ? '⁻' : ''}${String(Math.abs(power)).split('').map((ch) => SUPERSCRIPT[Number(ch)]).join('')}`;

export function initFactorWall(root: HTMLElement): void {
  const records = JSON.parse(root.dataset.records ?? '[]') as FactorRecord[];
  const target = JSON.parse(root.dataset.target ?? 'null') as FactorRecord | null;
  const ratio = Number(root.dataset.ratio ?? 0);
  const stage = root.querySelector<HTMLElement>('.mli-fw-stage');
  const canvas = root.querySelector<HTMLCanvasElement>('.mli-fw-canvas');
  const readoutEl = root.querySelector<HTMLElement>('.mli-fw-readout');
  const bigEl = root.querySelector<HTMLElement>('#mli-fw-big');
  const subEl = root.querySelector<HTMLElement>('#mli-fw-sub');
  const play = root.querySelector<HTMLButtonElement>('#mli-fw-play');
  const ctx = canvas?.getContext('2d');
  if (!records.length || !target || !stage || !canvas || !readoutEl || !bigEl || !subEl || !play || !ctx) return;
  const shouldAnimate = window.matchMedia('(prefers-reduced-motion: no-preference)').matches;
  const base = log10Work(896);
  let startedAt = 0;
  let frame = 0;

  const rgb = (name: string, alpha = 1): string => `rgb(${getComputedStyle(root).getPropertyValue(name).trim()} / ${alpha})`;
  const zoomAt = (elapsedMs: number): number => ease(Math.max(0, Math.min(1, (elapsedMs - RECORDS_MS - HOLD_MS) / ZOOM_MS)));

  const readout = (elapsedMs: number): void => {
    if (elapsedMs < RECORDS_MS + HOLD_MS) {
      const shown = records.filter((_, i) => elapsedMs >= (i / records.length) * RECORDS_MS);
      const latest = shown[shown.length - 1] ?? records[0];
      bigEl.textContent = String(latest.year);
      subEl.textContent = `${latest.name} factored · ${latest.bits} bits`;
      return;
    }
    const value = 10 ** (zoomAt(elapsedMs) * Math.log10(ratio));
    bigEl.textContent = value < 1e9 ? `${Math.round(value).toLocaleString('en-US')}×` : `≈${Math.round(value / 1e9)} billion×`;
    subEl.textContent = "RSA-896's work, to factor RSA-2048";
  };

  const draw = (elapsedMs: number): void => {
    const pixelRatio = Math.min(window.devicePixelRatio || 1, 2);
    const width = stage.clientWidth;
    const height = Math.round(Math.max(250, width * 0.5));
    if (canvas.width !== Math.round(width * pixelRatio) || canvas.height !== Math.round(height * pixelRatio)) {
      canvas.width = Math.round(width * pixelRatio);
      canvas.height = Math.round(height * pixelRatio);
      canvas.style.height = `${height}px`;
    }
    ctx.setTransform(pixelRatio, 0, 0, pixelRatio, 0, 0);
    ctx.clearRect(0, 0, width, height);
    const zoomProgress = zoomAt(elapsedMs);
    const view: View = {
      x0: lerp(CLOSE.x0, WIDE.x0, zoomProgress),
      x1: lerp(CLOSE.x1, WIDE.x1, zoomProgress),
      y0: lerp(CLOSE.y0, WIDE.y0, zoomProgress),
      y1: lerp(CLOSE.y1, WIDE.y1, zoomProgress),
    };
    const box = { left: 46, right: width - 16, top: 12, bottom: height - 28 };
    const toX = (bits: number): number => box.left + ((bits - view.x0) / (view.x1 - view.x0)) * (box.right - box.left);
    const toY = (rel: number): number => box.bottom - ((rel - view.y0) / (view.y1 - view.y0)) * (box.bottom - box.top);
    const mono = getComputedStyle(root).getPropertyValue('--font-mono') || 'monospace';

    // Gridlines every 10^5 of work, labelled against RSA-896.
    ctx.font = `10px ${mono}`;
    ctx.textAlign = 'right';
    ctx.lineWidth = 1;
    for (let power = -5; power <= 10; power += 5) {
      const y = toY(power);
      if (y < box.top - 2 || y > box.bottom + 2) continue;
      ctx.strokeStyle = rgb('--c-border', power === 0 ? 0.9 : 0.5);
      ctx.beginPath();
      ctx.moveTo(box.left, y);
      ctx.lineTo(box.right, y);
      ctx.stroke();
      ctx.fillStyle = rgb('--c-muted');
      ctx.fillText(power === 0 ? '1×' : `10${toSuperscript(power)}×`, box.left - 6, y + 3);
    }
    ctx.textAlign = 'left';
    ctx.fillText(`${Math.round(view.x0)} bits`, box.left, height - 10);
    ctx.textAlign = 'right';
    ctx.fillText(`${Math.round(view.x1).toLocaleString('en-US')} bits`, box.right, height - 10);

    // The estimate as a curve: up to RSA-896 at once, beyond it as the view opens.
    const reach = 896 + (target.bits - 896) * zoomProgress;
    ctx.strokeStyle = rgb('--c-accent', 0.85);
    ctx.lineWidth = 2;
    ctx.setLineDash([]);
    ctx.beginPath();
    for (let bits = 330; bits <= 896; bits += 8) (bits === 330 ? ctx.moveTo : ctx.lineTo).call(ctx, toX(bits), toY(log10Work(bits) - base));
    ctx.stroke();
    if (zoomProgress > 0) {
      ctx.setLineDash([5, 5]);
      ctx.beginPath();
      ctx.moveTo(toX(896), toY(0));
      for (let bits = 896; bits <= reach; bits += 8) ctx.lineTo(toX(bits), toY(log10Work(bits) - base));
      ctx.stroke();
      ctx.setLineDash([]);
    }

    // The records, one per beat of the first phase.
    records.forEach((record, i) => {
      const appearsAt = (i / records.length) * RECORDS_MS;
      if (elapsedMs < appearsAt) return;
      const pop = Math.min(1, (elapsedMs - appearsAt) / 260);
      ctx.fillStyle = rgb('--c-accent', 0.35 + 0.65 * pop);
      ctx.beginPath();
      ctx.arc(toX(record.bits), toY(record.rel), 4 + 6 * (1 - pop), 0, Math.PI * 2);
      ctx.fill();
      if (zoomProgress < 0.4 && LABELLED.has(record.name)) {
        const isLast = record.name === 'RSA-896';
        ctx.fillStyle = rgb('--c-fg', 1 - zoomProgress * 2.5);
        ctx.font = `11px ${mono}`;
        ctx.textAlign = isLast ? 'right' : 'left';
        ctx.fillText(`${record.name} · ${record.year}`, toX(record.bits) + (isLast ? -10 : 9), toY(record.rel) - 8);
      }
    });

    // RSA-2048: a ring that arrives with the zoom and keeps pulsing.
    if (zoomProgress > 0.55) {
      const fade = Math.min(1, (zoomProgress - 0.55) / 0.3);
      const pulse = shouldAnimate ? 0.5 + 0.5 * Math.sin(elapsedMs / 260) : 1;
      const targetX = toX(target.bits);
      const targetY = toY(target.rel);
      ctx.strokeStyle = `rgb(${ALERT_RGB} / ${fade})`;
      ctx.lineWidth = 2.5;
      ctx.beginPath();
      ctx.arc(targetX, targetY, 8 + 4 * pulse, 0, Math.PI * 2);
      ctx.stroke();
      ctx.fillStyle = `rgb(${ALERT_RGB} / ${fade})`;
      ctx.font = `bold 12px ${mono}`;
      ctx.textAlign = 'right';
      ctx.fillText('RSA-2048 · not factored', targetX - 18, targetY + 4);
    }
  };

  const loop = (now: number): void => {
    frame = 0;
    if (!root.isConnected) return;
    const elapsedMs = now - startedAt;
    draw(elapsedMs);
    readout(elapsedMs);
    if (elapsedMs < TOTAL_MS + PULSE_MS) {
      frame = requestAnimationFrame(loop);
      return;
    }
    play.disabled = false;
  };

  const run = (): void => {
    if (!shouldAnimate) {
      draw(TOTAL_MS);
      readout(TOTAL_MS);
      return;
    }
    // Quiet for screen readers while the numbers tick; the final value is announced.
    readoutEl.setAttribute('aria-live', 'off');
    window.setTimeout(() => readoutEl.setAttribute('aria-live', 'polite'), TOTAL_MS - 200);
    play.disabled = true;
    startedAt = performance.now();
    if (!frame) frame = requestAnimationFrame(loop);
  };

  root.classList.add('is-live');
  play.addEventListener('click', run);
  if ('ResizeObserver' in window) new ResizeObserver(() => { if (!frame) draw(TOTAL_MS); }).observe(stage);
  play.disabled = false;
  run();
}
