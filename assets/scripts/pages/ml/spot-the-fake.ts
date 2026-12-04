// {{< ml/spot-the-fake >}}: first replays the agent's pick (the two cards
// Claude Code surfaced get their badges), then the reader marks each listing
// Install or Skip;
// each card flips to its verdict, and the last pick shows the score.
// Cards: data/ml/spot-the-fake.yaml.

export function initSpotTheFake(root: HTMLElement): void {
  const cards = Array.from(root.querySelectorAll<HTMLElement>('.mli-sf-card'));
  const scoreEl = root.querySelector<HTMLElement>('#mli-sf-score');
  if (!cards.length || !scoreEl) return;
  let decided = 0;
  let correct = 0;

  cards.forEach((card) => {
    const isFake = card.dataset.fake === 'true';
    const buttons = Array.from(card.querySelectorAll<HTMLButtonElement>('[data-pick]'));
    buttons.forEach((btn) => {
      btn.disabled = false;
      btn.addEventListener('click', () => {
        const installed = btn.dataset.pick === 'install';
        const wasRight = installed !== isFake;
        buttons.forEach((b) => {
          b.disabled = true;
          b.classList.toggle('is-picked', b === btn);
        });
        card.classList.add('is-revealed', wasRight ? 'is-right' : 'is-wrong');
        decided += 1;
        if (wasRight) correct += 1;
        if (decided === cards.length) {
          scoreEl.textContent = `${correct} of ${cards.length} right. ${cards.filter((c) => c.dataset.fake === 'true').length} of the ${cards.length} were malware.`;
          scoreEl.classList.add('is-shown');
        }
      });
    });
  });
  root.classList.add('is-live');
  const badges = Array.from(root.querySelectorAll<HTMLElement>('.mli-sf-agent'));
  const reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  badges.forEach((badge, i) => {
    if (reduce) { badge.classList.add('is-on'); return; }
    window.setTimeout(() => badge.classList.add('is-on'), 500 + i * 900);
  });
}
