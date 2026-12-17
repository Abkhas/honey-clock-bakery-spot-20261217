// Codex + atlas + riddle: the depth screens. The atlas maps all 36
// streets, the codex lists every kind of lie by maker's hand, and the
// audit re-runs live so the scale numbers are proved, not claimed.
import { ANCHORS, PLATES, DIFFERENCES, KINDS, STREETS, DIAL_STOPS, MORNINGS, SUSPECTS, audit } from "./catalogue.js";
import { portrait } from "./accusation.js";

export function depthStripHTML(street) {
  let dots = "";
  for (let i = 0; i < STREETS; i++) dots += `<span class="dot ${i === street ? "here" : ""}"></span>`;
  return `<div class="card depth">
    <div class="depthRow"><b>ATLAS</b> street ${street + 1}/${STREETS} <span class="dots">${dots}</span></div>
    <div class="depthRow"><b>CODEX</b> ${KINDS} kinds · <b>STREAK</b> +5s a find</div>
    <div class="riddle">RIDDLE: hands that cannot clap? The dial — frozen hands lie.</div>
  </div>`;
}

export function codexHTML(plate) {
  const a = audit(2016);
  const byHand = { rosa: [], bram: [], ilse: [], dial: [] };
  ANCHORS.forEach((an) => an.stamps.forEach(([fam, kind]) => byHand[fam].push(`${an.name}: ${kind}`)));
  const cols = SUSPECTS.map((s) => `<div class="codexCol"><div class="codexHead">${portrait(s, 40)}<b>${s.name}</b><span>${s.hand}</span></div>
    ${byHand[s.id].slice(0, 8).map((k) => `<div class="kind">${k}</div>`).join("")}</div>`).join("");
  let atlas = "";
  for (let i = 0; i < STREETS; i++) atlas += `<span class="street ${i === plate.index % STREETS ? "here" : ""}">${i + 1}</span>`;
  return `<div class="overlay"><div class="sheet">
    <h2>THE BAKERS' CODEX — ${KINDS} kinds of lie, signed by hand</h2>
    <div class="codexCols">${cols}<div class="codexCol"><div class="codexHead"><b>FROZEN AT DAWN</b><span>turn the dial to expose</span></div>
    ${byHand.dial.slice(0, 8).map((k) => `<div class="kind">${k}</div>`).join("")}</div></div>
    <div class="atlas"><b>ATLAS — ${STREETS} streets × ${DIAL_STOPS} dial stops × ${MORNINGS} mornings</b><div>${atlas}</div></div>
    <div class="audit">LIVE AUDIT: ${a.unique.toLocaleString()}/${a.plates.toLocaleString()} plates unique · ${DIFFERENCES.toLocaleString()} differences · culprit's hand is the plurality on ${a.plurality.toLocaleString()}/${a.sample.toLocaleString()} sampled plates — the accusation is a deduction, not a guess.</div>
    <div class="riddle big">RIDDLE OF THE DAY: what has hands but cannot clap? The Honey Clock dial — and frozen hands lie. Press C to return.</div>
  </div></div>`;
}

export function resultsHTML(plate, found, accused, secondsLeft) {
  const culprit = SUSPECTS.find((s) => s.id === plate.culprit);
  const right = accused === plate.culprit;
  const rows = plate.lies.map((l) => `<span class="chip"><b>${l.n}</b> ${l.name} · ${l.kind}</span>`).join("");
  return `<div class="overlay"><div class="sheet results">
    <h2>${right ? `BAKERY SAVED — ${culprit.name.toUpperCase()} CONFESSES` : `WRONG HAND — ${culprit.name.toUpperCase()} SLIPS AWAY`}</h2>
    <div class="confess">${portrait(culprit, 72)}<p>${right
      ? `"I forged the right-hand street at dawn and hoped the dial would never turn. Every lie signed my hand — ${culprit.hand} — and your clue log read me like a recipe." Mayor Brindle keeps the bakery open past dusk: +60s.`
      : `The clue tally pointed at ${culprit.name} (${culprit.hand}). The wrong accusation costs 45s and 2 lanterns — read the log before you point.`}</p></div>
    <div class="resultStats">FOUND ${found.size}/12 · ${Math.max(0, secondsLeft)}s LEFT · ${PLATES.toLocaleString()} plates in the atlas</div>
    <div class="resultLies">${rows}</div>
    <div class="riddle big">N next street · R replay · C codex</div>
  </div></div>`;
}
