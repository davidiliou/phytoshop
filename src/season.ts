const FLAKES = [
  ['4%', '6%', '18s', '0s', '0.7'],
  ['8%', '28%', '22s', '-6s', '0.45'],
  ['12%', '58%', '16s', '-3s', '0.8'],
  ['16%', '78%', '24s', '-11s', '0.4'],
  ['22%', '18%', '19s', '-8s', '0.55'],
  ['28%', '46%', '21s', '-2s', '0.35'],
  ['36%', '84%', '17s', '-9s', '0.5'],
  ['48%', '10%', '23s', '-5s', '0.4'],
  ['57%', '70%', '20s', '-13s', '0.65'],
  ['64%', '24%', '15s', '-4s', '0.45'],
  ['72%', '52%', '25s', '-7s', '0.35'],
  ['78%', '86%', '18s', '-15s', '0.6'],
  ['84%', '14%', '19s', '-1s', '0.75'],
  ['88%', '40%', '16s', '-10s', '0.5'],
  ['92%', '66%', '22s', '-8s', '0.85'],
  ['96%', '22%', '21s', '-12s', '0.4'],
  ['3%', '90%', '24s', '-14s', '0.55'],
  ['97%', '92%', '18s', '-3s', '0.5'],
] as const;

const BULB_COLORS = ['#fde68a', '#93c5fd', '#ffffff', '#1d4ed8', '#e8b84a'];

function lights(count: number): string {
  const bulbs = Array.from({ length: count }, (_, index) => {
    const color = BULB_COLORS[index % BULB_COLORS.length];
    return `<i class="bulb" style="--i:${index};--c:${color}"></i>`;
  }).join('');
  return `<div class="lights" style="--n:${count}">${bulbs}</div>`;
}

function tree(): string {
  return `<svg class="deco deco-tree" viewBox="0 0 80 100" aria-hidden="true">
    <polygon points="40,4 68,38 56,38 78,66 14,66 32,38 12,38" fill="#1f6b45"/>
    <polygon points="40,16 60,42 20,42" fill="#2f8a58"/>
    <rect x="34" y="66" width="12" height="16" rx="2" fill="#7c4a2d"/>
    <circle cx="40" cy="28" r="4" fill="#e8b84a"/>
    <circle cx="28" cy="48" r="4" fill="#1d4ed8"/>
    <circle cx="52" cy="50" r="4" fill="#fff"/>
    <circle cx="40" cy="60" r="4" fill="#e11d48"/>
    <polygon points="40,0 43,8 40,6 37,8" fill="#fde68a"/>
  </svg>`;
}

function gifts(): string {
  return `<svg class="deco deco-gifts" viewBox="0 0 80 54" aria-hidden="true">
    <rect x="6" y="18" width="32" height="28" rx="3" fill="#1d4ed8"/>
    <rect x="19" y="18" width="6" height="28" fill="#fde68a"/>
    <rect x="6" y="28" width="32" height="6" fill="#fde68a"/>
    <path d="M22 18c-6-10-16-8-12 0h12c4-8-2-10-6-6" fill="none" stroke="#fde68a" stroke-width="2"/>
    <rect x="42" y="26" width="28" height="22" rx="3" fill="#e11d48"/>
    <rect x="53" y="26" width="5" height="22" fill="#fff"/>
    <rect x="42" y="34" width="28" height="5" fill="#fff"/>
  </svg>`;
}

function cane(): string {
  return `<svg class="deco deco-cane" viewBox="0 0 36 78" aria-hidden="true">
    <path d="M14 74 V22 a12 12 0 0 1 24 0" fill="none" stroke="#fff" stroke-width="10" stroke-linecap="round"/>
    <path d="M14 74 V22 a12 12 0 0 1 24 0" fill="none" stroke="#e11d48" stroke-width="10" stroke-linecap="round" stroke-dasharray="7 7"/>
  </svg>`;
}

function holly(): string {
  return `<svg class="deco deco-holly" viewBox="0 0 70 40" aria-hidden="true">
    <path d="M8 28c8-16 18-20 22-8 6-14 18-14 24 0 6-12 16-8 16 6-8 2-14 8-20 8s-12-6-18-8-14-4-24 2z" fill="#1f6b45"/>
    <circle cx="28" cy="24" r="3.2" fill="#e11d48"/>
    <circle cx="36" cy="28" r="3.2" fill="#e11d48"/>
    <circle cx="32" cy="20" r="2.6" fill="#b91c1c"/>
  </svg>`;
}

function star(): string {
  return `<svg class="deco deco-star" viewBox="0 0 40 40" aria-hidden="true">
    <polygon points="20,2 25,15 38,15 27,23 31,37 20,29 9,37 13,23 2,15 15,15" fill="#fde68a"/>
  </svg>`;
}

function rail(): string {
  return `${lights(16)}${star()}${holly()}${tree()}${cane()}${gifts()}`;
}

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
    <div class="side-rail side-rail-left">${rail()}</div>
    <div class="side-rail side-rail-right">${rail()}</div>
    <div class="garland garland-tl">${garland()}</div>
    <div class="garland garland-tr">${garland()}</div>
    <div class="garland garland-bl">${garland()}</div>
    <div class="garland garland-br">${garland()}</div>
    ${flakes()}
  `;
  document.body.prepend(layer);
}
