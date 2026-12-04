// {{< ml/agent-startup >}}: replay one agent start in two lanes. Steps light up
// at their (scaled) times; the approval prompt arrives last, and whichever
// button the reader presses, the stamp says the hidden lane was already running. The
// sandbox toggle replays it with the container's outcome for each step.
// Steps: data/ml/agent-startup.yaml, rendered by the shortcode.

const PLAY_MS = 6500; // the whole start, prompt included, plays in this long
const AUTO_CHOICE_MS = 2200; // with no click, the prompt answers itself (Deny)

export function initAgentStartup(root: HTMLElement): void {
  const promptAt = Number(root.dataset.promptAt ?? 24);
  const clockEl = root.querySelector<HTMLElement>('#mli-as-t');
  const seenItems = Array.from(root.querySelectorAll<HTMLElement>('#mli-as-seen li'));
  const hiddenItems = Array.from(root.querySelectorAll<HTMLElement>('#mli-as-hidden li'));
  const promptEl = root.querySelector<HTMLElement>('#mli-as-prompt');
  const choiceButtons = Array.from(root.querySelectorAll<HTMLButtonElement>('[data-choice]'));
  const stampEl = root.querySelector<HTMLElement>('#mli-as-stamp');
  const play = root.querySelector<HTMLButtonElement>('#mli-as-play');
  const sandbox = root.querySelector<HTMLInputElement>('#mli-as-box');
  if (!clockEl || !promptEl || !stampEl || !play || !sandbox || !hiddenItems.length) return;
  const shouldAnimate = window.matchMedia('(prefers-reduced-motion: no-preference)').matches;
  const msPerSecond = PLAY_MS / promptAt;
  let timers: number[] = [];

  const at = (el: HTMLElement): number => Number(el.dataset.at ?? 0);
  const clearTimers = (): void => {
    timers.forEach((id) => window.clearTimeout(id));
    timers = [];
  };
  const later = (ms: number, fn: () => void): void => {
    timers.push(window.setTimeout(() => root.isConnected && fn(), ms));
  };

  const verdict = (choice: string): void => {
    choiceButtons.forEach((btn) => {
      btn.disabled = true;
      btn.classList.toggle('is-picked', btn.dataset.choice === choice);
    });
    const contained = sandbox.checked;
    stampEl.textContent = contained ? 'Contained: nothing to steal, no way out' : `${choice === 'deny' ? 'Denied' : 'Allowed'}, but it was already running`;
    stampEl.className = `mli-as-stamp is-shown ${contained ? 'is-ok' : 'is-bad'}`;
    play.disabled = false;
    sandbox.disabled = false;
  };

  const showAll = (): void => {
    [...seenItems, ...hiddenItems, promptEl].forEach((el) => el.classList.add('is-on'));
    clockEl.textContent = String(promptAt);
  };

  const run = (): void => {
    clearTimers();
    root.classList.toggle('is-boxed', sandbox.checked);
    [...seenItems, ...hiddenItems, promptEl].forEach((el) => el.classList.remove('is-on'));
    choiceButtons.forEach((btn) => btn.classList.remove('is-picked'));
    stampEl.className = 'mli-as-stamp';
    if (!shouldAnimate) {
      showAll();
      choiceButtons.forEach((btn) => (btn.disabled = false));
      verdict('deny');
      return;
    }
    play.disabled = true;
    sandbox.disabled = true;
    choiceButtons.forEach((btn) => (btn.disabled = true));
    [...seenItems, ...hiddenItems].forEach((el) => later(at(el) * msPerSecond, () => el.classList.add('is-on')));
    for (let second = 0; second <= promptAt; second++) later(second * msPerSecond, () => (clockEl.textContent = String(second)));
    later(promptAt * msPerSecond, () => {
      promptEl.classList.add('is-on');
      choiceButtons.forEach((btn) => (btn.disabled = false));
      later(AUTO_CHOICE_MS, () => verdict('deny'));
    });
  };

  choiceButtons.forEach((btn) =>
    btn.addEventListener('click', () => {
      clearTimers();
      verdict(btn.dataset.choice ?? 'deny');
    }),
  );
  play.addEventListener('click', run);
  sandbox.addEventListener('change', run);
  root.classList.add('is-live');
  run();
}
