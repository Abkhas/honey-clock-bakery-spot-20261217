// The Honey Clock Bakery catalogue: streets, suspects, anchors, stamps.
// Scale is derived, never typed twice: 36 streets x 24 dial stops x
// 14 mornings = 12,096 plates; 12 lies a plate = 145,152 differences.
// Kinds are counted from the anchor stamp table below.
export const STREETS = 36, DIAL_STOPS = 24, MORNINGS = 14, LIES = 12;
export const PLATES = STREETS * DIAL_STOPS * MORNINGS;
export const DIFFERENCES = PLATES * LIES;

export const SUSPECTS = [
  { id: "rosa", name: "Rosa Marmalade", hand: "colour swaps", colour: "#c9403d", skin: "#f2b98a", hair: "#7a2d1d" },
  { id: "bram", name: "Bram Crumb", hand: "adds / drops", colour: "#2e7d6b", skin: "#c98a5e", hair: "#2b2118" },
  { id: "ilse", name: "Ilse Letter", hand: "reletters", colour: "#31579e", skin: "#f6cfa8", hair: "#e8c85a" },
];

// 20 big storybook anchors. x,y in a 372x452 twin; r = click radius.
// stamps: [family, kind label] -- family is the suspect whose hand it signs,
// or "dial" for a lie frozen at dawn while honest things turn with the dial.
export const ANCHORS = [
  { id: "sun", name: "sun disc", x: 62, y: 62, r: 44, stamps: [["rosa", "sun turned plum"], ["dial", "sun frozen at dawn"], ["ilse", "sun face mirrored"]] },
  { id: "cloud", name: "cloud", x: 268, y: 56, r: 46, stamps: [["bram", "cloud puff dropped"], ["dial", "cloud frozen at dawn"], ["rosa", "cloud turned pink"]] },
  { id: "roof", name: "bakery roof", x: 186, y: 118, r: 58, stamps: [["rosa", "roof tiles recoloured"], ["bram", "roof tile row dropped"], ["ilse", "roof weathervane mirrored"]] },
  { id: "sign", name: "HONEY sign", x: 186, y: 166, r: 52, stamps: [["ilse", "sign relettered HONYE"], ["ilse", "sign mirrored"], ["rosa", "sign paint turned teal"]] },
  { id: "awning", name: "awning", x: 128, y: 214, r: 52, stamps: [["rosa", "awning stripes swapped"], ["dial", "awning flap frozen"], ["bram", "awning stripe dropped"]] },
  { id: "window", name: "round window", x: 262, y: 212, r: 40, stamps: [["rosa", "window glow turned teal"], ["bram", "window cross dropped"], ["ilse", "window heart mirrored"]] },
  { id: "door", name: "bakery door", x: 186, y: 300, r: 48, stamps: [["rosa", "door painted plum"], ["ilse", "door OPEN sign flipped"], ["bram", "door knob dropped"]] },
  { id: "chimney", name: "chimney smoke", x: 296, y: 108, r: 42, stamps: [["bram", "smoke curl dropped"], ["dial", "smoke frozen at dawn"], ["rosa", "smoke turned violet"]] },
  { id: "tree", name: "honey tree", x: 52, y: 238, r: 56, stamps: [["rosa", "tree fruit turned blue"], ["bram", "fruit cluster dropped"], ["ilse", "tree sign mirrored"]] },
  { id: "baker", name: "Baker Rosa", x: 84, y: 348, r: 52, stamps: [["rosa", "apron recoloured"], ["ilse", "apron R mirrored"], ["bram", "baker bun dropped"]] },
  { id: "child", name: "child with bun", x: 292, y: 352, r: 48, stamps: [["rosa", "scarf turned green"], ["bram", "bun dropped"], ["ilse", "child scarf mirrored"]] },
  { id: "cat", name: "bakery cat", x: 186, y: 392, r: 46, stamps: [["rosa", "cat turned grey"], ["dial", "cat tail frozen"], ["bram", "cat bell dropped"]] },
  { id: "cart", name: "bread cart", x: 76, y: 420, r: 50, stamps: [["bram", "loaf dropped from cart"], ["rosa", "cart cloth recoloured"], ["ilse", "cart BREAD relettered"]] },
  { id: "oven", name: "street oven", x: 300, y: 424, r: 50, stamps: [["rosa", "oven fire turned blue"], ["bram", "oven brick row dropped"], ["ilse", "oven HOT relettered"]] },
  { id: "lanternL", name: "left lantern", x: 34, y: 150, r: 38, stamps: [["dial", "lantern swing frozen"], ["rosa", "lantern turned violet"], ["bram", "lantern tassel dropped"]] },
  { id: "lanternR", name: "right lantern", x: 338, y: 150, r: 38, stamps: [["dial", "lantern swing frozen"], ["bram", "lantern tassel dropped"], ["rosa", "lantern turned violet"]] },
  { id: "well", name: "village well", x: 330, y: 282, r: 44, stamps: [["bram", "well bucket dropped"], ["ilse", "well W mirrored"], ["rosa", "well roof recoloured"]] },
  { id: "flowers", name: "flower bed", x: 48, y: 300, r: 44, stamps: [["rosa", "flowers turned white"], ["bram", "flower head dropped"], ["ilse", "flower sign mirrored"]] },
  { id: "clock", name: "clock tower", x: 330, y: 66, r: 40, stamps: [["dial", "clock hands frozen"], ["ilse", "clock numerals mirrored"], ["rosa", "clock face recoloured"]] },
  { id: "banner", name: "bunting banner", x: 186, y: 40, r: 52, stamps: [["rosa", "bunting colours swapped"], ["bram", "bunting flag dropped"], ["ilse", "banner letters mirrored"]] },
];
export const KINDS = ANCHORS.reduce((n, a) => n + a.stamps.length, 0);

function rng(seed) {
  let s = seed >>> 0;
  return () => { s = (s * 1664525 + 1013904223) >>> 0; return s / 4294967296; };
}

// One plate: a culprit, 12 lies on 12 distinct anchors. Seven lies sign
// the culprit's hand, so the clue tally is a real deduction; the other
// five scatter across the remaining families and the frozen-dial family.
export function makePlate(index) {
  const rand = rng(0x9e3779b9 ^ (index * 2654435761));
  const culprit = SUSPECTS[Math.floor(rand() * 3)];
  const pool = [...ANCHORS];
  for (let i = pool.length - 1; i > 0; i--) {
    const j = Math.floor(rand() * (i + 1));
    [pool[i], pool[j]] = [pool[j], pool[i]];
  }
  const lies = [];
  const take = (wantFamily) => {
    const at = pool.findIndex((a) => a.stamps.some((s) => s[0] === wantFamily));
    if (at < 0) return false;
    const [anchor] = pool.splice(at, 1);
    const stamp = anchor.stamps.find((s) => s[0] === wantFamily);
    lies.push({ anchor: anchor.id, name: anchor.name, family: stamp[0], kind: stamp[1] });
    return true;
  };
  for (let i = 0; i < 7; i++) take(culprit.id);
  const others = SUSPECTS.filter((s) => s.id !== culprit.id).map((s) => s.id);
  take(others[0]); take(others[1]); take("dial"); take(others[0]); take("dial");
  while (lies.length < LIES && pool.length) {
    const anchor = pool.shift();
    const stamp = anchor.stamps[Math.floor(rand() * anchor.stamps.length)];
    lies.push({ anchor: anchor.id, name: anchor.name, family: stamp[0], kind: stamp[1] });
  }
  lies.forEach((lie, i) => { lie.n = i + 1; });
  return { index, culprit: culprit.id, lies };
}

export function audit(sample = 2016) {
  const seen = new Set();
  let plurality = 0, kindsSeen = new Set();
  for (let i = 0; i < PLATES; i++) {
    const plate = makePlate(i);
    seen.add((i % STREETS) + "/" + (Math.floor(i / STREETS) % DIAL_STOPS) + "/" + Math.floor(i / (STREETS * DIAL_STOPS)) + "|" + plate.lies.map((l) => l.anchor + ":" + l.kind).sort().join("|"));
  }
  for (let i = 0; i < sample; i++) {
    const plate = makePlate((i * 37) % PLATES);
    const tally = {};
    plate.lies.forEach((l) => { tally[l.family] = (tally[l.family] || 0) + 1; kindsSeen.add(l.kind); });
    const best = Math.max(...Object.entries(tally).filter(([f]) => f !== "dial").map(([, v]) => v));
    if (tally[plate.culprit] === best && tally[plate.culprit] >= 6) plurality++;
  }
  return { plates: PLATES, unique: seen.size, kinds: KINDS, kindsSeen: kindsSeen.size, plurality, sample };
}
