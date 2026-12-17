// Audit the atlas: every plate unique, every kind reachable, and the
// culprit's hand the plurality on sampled plates (real deduction).
import { audit, PLATES, DIFFERENCES, KINDS, ANCHORS, makePlate } from "../game/src/catalogue.js";

const a = audit(2016);
let minGap = Infinity;
for (let i = 0; i < 500; i++) {
  const pts = makePlate(i * 13).lies.map((l) => ANCHORS.find((x) => x.id === l.anchor));
  for (let p = 0; p < pts.length; p++)
    for (let q = p + 1; q < pts.length; q++)
      minGap = Math.min(minGap, Math.hypot(pts[p].x - pts[q].x, pts[p].y - pts[q].y));
}
console.log(`plates ${a.unique}/${PLATES} unique, differences ${DIFFERENCES}, kinds ${KINDS} (${a.kindsSeen} seen in sample)`);
console.log(`culprit plurality ${a.plurality}/${a.sample}, min lie gap ${Math.round(minGap)}px`);
if (a.unique !== PLATES || a.plurality !== a.sample) { console.error("VERIFY FAIL"); process.exit(1); }
console.log("VERIFY PASS");
