// TURN THE SUN DIAL: one big brass wheel, sun face on one half, moon
// on the other, rays around the rim and a knob handle you drag round.
// It is a wheel, not a slider: honest shadows, lanterns, smoke and the
// cat's tail all turn with it; forged lies stay frozen at dawn.
export function dialSVG(t) {
  const ang = -120 + t * 240; // dawn left, noon top, dusk right
  let rays = "";
  for (let i = 0; i < 12; i++) {
    const a = (i / 12) * Math.PI * 2 + (ang * Math.PI) / 180;
    const long = i % 3 === 0;
    rays += `<line x1="${84 + Math.cos(a) * 62}" y1="${84 + Math.sin(a) * 62}" x2="${84 + Math.cos(a) * (long ? 80 : 72)}" y2="${84 + Math.sin(a) * (long ? 80 : 72)}" stroke="#b97a1e" stroke-width="${long ? 8 : 5}" stroke-linecap="round"/>`;
  }
  const knobA = ((ang - 90) * Math.PI) / 180;
  const kx = 84 + Math.cos(knobA) * 58, ky = 84 + Math.sin(knobA) * 58;
  const label = t < 0.22 ? "DAWN" : t < 0.45 ? "MORNING" : t < 0.62 ? "NOON" : t < 0.85 ? "AFTERNOON" : "DUSK";
  return `<svg viewBox="0 0 168 168" width="86" height="86" id="dialSvg" role="slider" aria-label="sun dial">
    ${rays}
    <circle cx="84" cy="84" r="62" fill="#f7c948" stroke="#7a4a12" stroke-width="6"/>
    <path d="M84,22 A62,62 0 0 1 84,146 Z" fill="#31579e" transform="rotate(${ang} 84 84)"/>
    <g transform="rotate(${ang} 84 84)">
      <circle cx="58" cy="74" r="5" fill="#4a2c17"/><circle cx="58" cy="98" r="5" fill="#4a2c17" opacity="0"/>
      <circle cx="56" cy="78" r="4.6" fill="#4a2c17"/>
      <path d="M44,94 Q56,104 68,94" fill="none" stroke="#4a2c17" stroke-width="4" stroke-linecap="round"/>
      <circle cx="42" cy="90" r="7" fill="#f28c6b" opacity="0.85"/>
      <path d="M118,58 A30,30 0 1 0 118,110 A23,23 0 1 1 118,58" fill="#ffe9b8"/>
      <circle cx="126" cy="66" r="3.4" fill="#ffe9b8"/><circle cx="134" cy="92" r="2.8" fill="#ffe9b8"/>
    </g>
    <circle cx="84" cy="84" r="13" fill="#b97a1e" stroke="#7a4a12" stroke-width="4"/>
    <circle cx="84" cy="24" r="12" fill="#c9403d" stroke="#fff8ea" stroke-width="4" transform="rotate(${ang} 84 84)"/><polygon points="76,2 92,2 84,16" fill="#7a4322"/>
    <text x="84" y="163" font-size="14" font-weight="900" letter-spacing="2" text-anchor="middle" fill="#7a4a12">${label}</text>
  </svg>`;
}
export const dialLabel = (t) => (t < 0.22 ? "DAWN" : t < 0.45 ? "MORNING" : t < 0.62 ? "NOON" : t < 0.85 ? "AFTERNOON" : "DUSK");
