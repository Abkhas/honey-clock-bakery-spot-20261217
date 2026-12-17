// The clue log strip under the twins: every exposed lie named by kind
// and by the hand that signed it, so the accusation reads off the cover.
import { SUSPECTS } from "./catalogue.js";

const OWNER = { rosa: "ROSA", bram: "BRAM", ilse: "ILSE", dial: "FROZEN AT DAWN" };
const CHIP = { rosa: "#c9403d", bram: "#2e7d6b", ilse: "#31579e", dial: "#7a4a12" };

export function clueLogHTML(plate, found) {
  const chips = plate.lies.filter((l) => found.has(l.n)).map((l) =>
    `<span class="chip" style="border-color:${CHIP[l.family]}"><b>${l.n}</b> ${l.kind} ·<b>${OWNER[l.family]}</b></span>`).join("");
  const hidden = plate.lies.length - found.size;
  return `<div class="clueLog">
    <span class="clueTitle">CLUE LOG${hidden ? ` · ${hidden} hidden` : ""}</span>${chips || `<span class="chip dim">turn the dial, click a lie — its maker's hand signs here</span>`}
  </div>`;
}
export { SUSPECTS };
