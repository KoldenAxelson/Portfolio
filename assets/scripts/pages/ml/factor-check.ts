// {{< ml/factor-check >}}: multiply RSA-896's published factors in the browser
// and light the product up digit by digit against the challenge number; let
// the reader try their own factor of RSA-2048. Numbers: data/ml/factor-check.yaml.

const REVEAL_MS = 1600;

const formatMs = (ms: number): string => (ms < 0.1 ? 'under 0.1' : ms.toFixed(2));

export function initFactorCheck(root: HTMLElement): void {
  const { n: rsa896Text = '', p: pText = '', q: qText = '', rsa2048: rsa2048Text = '' } = root.dataset;
  const numberEl = root.querySelector<HTMLElement>('#mli-fc-n');
  const verdictEl = root.querySelector<HTMLElement>('#mli-fc-ok');
  const timeEl = root.querySelector<HTMLElement>('#mli-fc-time');
  const form = root.querySelector<HTMLFormElement>('#mli-fc-form');
  const input = root.querySelector<HTMLInputElement>('#mli-fc-in');
  const resultEl = root.querySelector<HTMLElement>('#mli-fc-res');
  const play = root.querySelector<HTMLButtonElement>('#mli-fc-play');
  if (!rsa896Text || !rsa2048Text || !numberEl || !verdictEl || !timeEl || !form || !input || !resultEl || !play || typeof BigInt === 'undefined') return;
  const shouldAnimate = window.matchMedia('(prefers-reduced-motion: no-preference)').matches;
  const rsa2048 = BigInt(rsa2048Text);
  const factorDigits = Math.ceil(rsa2048Text.length / 2);

  // One span per digit, so the product can light the number up as it arrives.
  numberEl.textContent = '';
  const digitEls = Array.from(rsa896Text, (ch) => {
    const span = document.createElement('span');
    span.textContent = ch;
    numberEl.append(span);
    return span;
  });

  const check = (): void => {
    const startedAt = performance.now();
    const product = (BigInt(pText) * BigInt(qText)).toString();
    const matches = product === rsa896Text;
    timeEl.textContent = `Multiplied in ${formatMs(performance.now() - startedAt)} ms on your device.`;
    verdictEl.classList.remove('is-shown');
    digitEls.forEach((el) => el.classList.remove('is-lit', 'is-wrong'));
    const light = (upTo: number): void => {
      for (let i = 0; i < upTo; i++) digitEls[i].classList.add(product[i] === rsa896Text[i] ? 'is-lit' : 'is-wrong');
    };
    const finish = (): void => {
      verdictEl.textContent = matches ? '✓ p × q matches' : '✗ p × q does not match';
      verdictEl.classList.toggle('is-ok', matches);
      verdictEl.classList.toggle('is-bad', !matches);
      verdictEl.classList.add('is-shown');
      play.disabled = false;
    };
    if (!shouldAnimate) {
      light(digitEls.length);
      finish();
      return;
    }
    play.disabled = true;
    const revealStart = performance.now();
    const step = (now: number): void => {
      if (!root.isConnected) return;
      const upTo = Math.min(digitEls.length, Math.floor(((now - revealStart) / REVEAL_MS) * digitEls.length));
      light(upTo);
      if (upTo < digitEls.length) requestAnimationFrame(step);
      else finish();
    };
    requestAnimationFrame(step);
  };

  form.addEventListener('submit', (event) => {
    event.preventDefault();
    const raw = input.value.replace(/[\s,_]/g, '');
    resultEl.className = 'mli-fc-result';
    if (!/^\d+$/.test(raw)) {
      resultEl.textContent = 'Digits only, please.';
      return;
    }
    const guess = BigInt(raw);
    if (guess === rsa2048) {
      resultEl.textContent = "That's RSA-2048 itself. The prize is for something smaller.";
      return;
    }
    if (guess <= BigInt(1) || guess > rsa2048) {
      resultEl.textContent = 'Pick something between 2 and RSA-2048.';
      return;
    }
    const startedAt = performance.now();
    const remainder = rsa2048 % guess;
    const elapsed = formatMs(performance.now() - startedAt);
    if (remainder === BigInt(0)) {
      resultEl.textContent = 'It divides. Publish it: you just broke RSA-2048.';
      resultEl.classList.add('is-ok');
      return;
    }
    resultEl.textContent = `Not a factor (checked in ${elapsed} ms). Only two numbers work, each about ${factorDigits} digits long.`;
    resultEl.classList.add('is-bad');
  });

  root.classList.add('is-live');
  play.addEventListener('click', check);
  check();
}
