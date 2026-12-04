const FLAKES = [
  ['6%', '8%', '18s', '0s', '0.7'],
  ['14%', '22%', '22s', '-6s', '0.45'],
  ['23%', '64%', '16s', '-3s', '0.85'],
  ['31%', '40%', '24s', '-11s', '0.55'],
  ['44%', '12%', '19s', '-8s', '0.4'],
  ['53%', '78%', '21s', '-2s', '0.75'],
  ['62%', '30%', '17s', '-9s', '0.5'],
  ['71%', '55%', '23s', '-5s', '0.9'],
  ['80%', '16%', '20s', '-13s', '0.45'],
  ['88%', '70%', '15s', '-4s', '0.65'],
  ['94%', '36%', '25s', '-7s', '0.35'],
  ['38%', '88%', '18s', '-15s', '0.6'],
] as const;

function garland(): string {
  return `<svg viewBox="0 0 240 150" aria-hidden="true">
    <path d="M8 18c40 8 70 46 96 78" fill="none" stroke="#1f6b45" stroke-width="7" stroke-linecap="round"/>
    <path d="M20 28c28 18 48 48 58 78" fill="none" stroke="#2f8a58" stroke-width="5" stroke-linecap="round"/>
    <path d="M36 14c18 28 24 58 16 92" fill="none" stroke="#174d32" stroke-width="4" stroke-linecap="round"/>
    <circle cx="78" cy="58" r="8" fill="#1d4ed8"/>
    <circle cx="112" cy="96" r="7" fill="#e8eef8" stroke="#93c5fd"/>
    <circle cx="48" cy="36" r="6" fill="#e8b84a"/>
  </svg>`;
}

function flakes(): string {
  return FLAKES.map(
    ([x, y, duration, delay, scale]) =>
      `<span class="flake" style="--x:${x};--y:${y};--d:${duration};--delay:${delay};--s:${scale}"></span>`,
  ).join('');
}

/** Pose le décor une fois. `null` retire tout. Ne capte pas les clics. */
export function mountSeason(theme: 'noel' | null): void {
  document.querySelector('.season')?.remove();
  document.body.classList.toggle('season-noel', theme === 'noel');
  if (theme !== 'noel') return;

  const layer = document.createElement('div');
  layer.className = 'season';
  layer.setAttribute('aria-hidden', 'true');
  layer.innerHTML = `
    <div class="garland garland-tl">${garland()}</div>
    <div class="garland garland-tr">${garland()}</div>
    <div class="garland garland-bl">${garland()}</div>
    <div class="garland garland-br">${garland()}</div>
    ${flakes()}
  `;
  document.body.prepend(layer);
}
