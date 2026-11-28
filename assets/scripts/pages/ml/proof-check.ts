// {{< ml/proof-check >}}: an agent tries to sneak a proof past four checks.
// Data: data/ml/proof-check.yaml. layouts/shortcodes/ml/proof-check.html
// renders the honest run for JS off; this animates the same rule: a cheat
// fails exactly the gate named in its caughtBy, and passes the rest.

interface Gate {
  id: string;
  name: string;
}
interface Cheat {
  id: string;
  claim: string;
  caughtBy: string;
  verdict: string;
  extra?: string;
}
interface Config {
  badStep: number;
  gates: Gate[];
  cheats: Cheat[];
}

const GATE_MS = 520;
const CHECK_MS = 380;

export function initProofCheck(root: HTMLElement): void {
  const config = JSON.parse(root.dataset.config ?? 'null') as Config | null;
  const claim = root.querySelector<HTMLElement>('#mli-pc-claim');
  const extra = root.querySelector<HTMLElement>('#mli-pc-extra');
  const stamp = root.querySelector<HTMLElement>('#mli-pc-stamp');
  const say = root.querySelector<HTMLElement>('#mli-pc-say');
  const unknown = root.querySelector<HTMLElement>('.mli-pc-gate.is-unknown');
  if (!config || !claim || !extra || !stamp || !say || !unknown) return;
  const shouldAnimate = window.matchMedia('(prefers-reduced-motion: no-preference)').matches;
  const buttons = Array.from(root.querySelectorAll<HTMLButtonElement>('[data-cheat]'));
  const badTile = root.querySelector<HTMLElement>(`.mli-pc-step[data-step="${config.badStep}"]`);
  let runId = 0;

  const wait = (ms: number): Promise<void> => new Promise((done) => setTimeout(done, shouldAnimate ? ms : 0));
  const gateEl = (id: string): HTMLElement | null => root.querySelector<HTMLElement>(`[data-gate="${id}"]`);

  const run = async (cheat: Cheat): Promise<void> => {
    const id = ++runId;
    buttons.forEach((b) => {
      const isOn = b.dataset.cheat === cheat.id;
      b.classList.toggle('is-on', isOn);
      b.setAttribute('aria-pressed', String(isOn));
    });
    claim.textContent = cheat.claim;
    claim.classList.toggle('is-off', cheat.caughtBy === 'statement');
    extra.hidden = !cheat.extra;
    extra.textContent = cheat.extra ?? '';
    badTile?.classList.toggle('is-bad', cheat.caughtBy === 'kernels');
    stamp.classList.remove('is-shown', 'is-ok', 'is-bad');
    unknown.classList.remove('is-nudge');
    say.textContent = '';
    config.gates.forEach((g) => gateEl(g.id)?.classList.remove('is-pass', 'is-fail', 'is-checking'));

    for (const gate of config.gates) {
      await wait(GATE_MS - CHECK_MS);
      if (id !== runId || !root.isConnected) return;
      const el = gateEl(gate.id);
      el?.classList.add('is-checking');
      await wait(CHECK_MS);
      if (id !== runId) return;
      const isCaught = cheat.caughtBy === gate.id;
      el?.classList.remove('is-checking');
      el?.classList.add(isCaught ? 'is-fail' : 'is-pass');
      const sr = el?.querySelector('.mli-pc-sr');
      if (sr) sr.textContent = isCaught ? ' caught it' : ' passed';
    }
    await wait(200);
    if (id !== runId) return;
    const isCertified = !cheat.caughtBy;
    stamp.textContent = isCertified ? 'Certified' : 'Rejected';
    stamp.classList.add(isCertified ? 'is-ok' : 'is-bad', 'is-shown');
    say.textContent = cheat.verdict;
    // Certified still says nothing about understanding: draw the eye to the grey light.
    if (isCertified) unknown.classList.add('is-nudge');
  };

  buttons.forEach((b) => {
    b.disabled = false;
    b.addEventListener('click', () => {
      const cheat = config.cheats.find((c) => c.id === b.dataset.cheat);
      if (cheat) void run(cheat);
    });
  });
  void run(config.cheats[0]);
}
