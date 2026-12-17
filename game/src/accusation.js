// ACCUSE 1 BAKER: the priced second deduction. Every exposed lie signs
// its maker's hand in the clue log; the tally under each portrait points
// at one baker. Wrong costs 45 seconds and 2 lanterns, right wins 60.
import { SUSPECTS } from "./catalogue.js";

export function tallyOf(plate, found) {
  const tally = { rosa: 0, bram: 0, ilse: 0, dial: 0 };
  plate.lies.forEach((l) => { if (found.has(l.n)) tally[l.family]++; });
  return tally;
}

export function portrait(s, size = 44) {
  return `<svg viewBox="0 0 60 60" width="${size}" height="${size}">
    <circle cx="30" cy="30" r="28" fill="${s.colour}"/>
    <circle cx="30" cy="34" r="17" fill="${s.skin}"/>
    <path d="M12,32 Q14,12 30,12 Q46,12 48,32 Q40,22 30,26 Q20,22 12,32" fill="${s.hair}"/>
    <circle cx="24" cy="34" r="2.6" fill="#2b2118"/><circle cx="36" cy="34" r="2.6" fill="#2b2118"/>
    <path d="M24,43 Q30,48 36,43" fill="none" stroke="#2b2118" stroke-width="2.6" stroke-linecap="round"/>
    <path d="M14,58 Q30,46 46,58 L46,60 L14,60 Z" fill="#fff8ea"/></svg>`;
}

export function accusationHTML(plate, found, accused) {
  const tally = tallyOf(plate, found);
  const rows = SUSPECTS.map((s) => `
    <button class="suspect ${accused === s.id ? "picked" : ""}" data-accuse="${s.id}">
      ${portrait(s, 34)}
      <span><span class="sname">${s.name}</span><span class="shand">${s.hand}</span></span>
      <span class="stally">${tally[s.id]} clue${tally[s.id] === 1 ? "" : "s"}</span>
    </button>`).join("");
  return `<div class="card accuse">
    <div class="cardTitle">ACCUSE 1 BAKER <span class="price">wrong −45s −2 lanterns · right +60s</span></div>
    ${rows}
  </div>`;
}
