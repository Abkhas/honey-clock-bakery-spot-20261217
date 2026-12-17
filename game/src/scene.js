// The twin storybook bakery street: twenty LARGE simple shapes, thick
// outlines, warm honey palette. Honest things turn with the sun dial
// (sun crosses, shadows slide, lanterns swing, smoke drifts, the cat's
// tail flicks); a forged lie stays frozen at dawn or carries its stamp.
import { ANCHORS } from "./catalogue.js";

const INK = "#4a2c17";
const lerp = (a, b, t) => a + (b - a) * t;

function sky(t) {
  // dawn peach -> noon cream-blue -> dusk plum, in two legs
  const stops = [[255, 205, 150], [170, 220, 240], [120, 90, 150]];
  const [a, b, u] = t < 0.5 ? [stops[0], stops[1], t * 2] : [stops[1], stops[2], (t - 0.5) * 2];
  const c = a.map((v, i) => Math.round(lerp(v, b[i], u)));
  return `rgb(${c[0]},${c[1]},${c[2]})`;
}

export function motion(t) {
  return {
    sunX: lerp(62, 310, t), sunY: 62 - Math.sin(t * Math.PI) * 26,
    shadow: lerp(-26, 30, t), swing: Math.sin(t * Math.PI * 2.2) * 16,
    smoke: lerp(0, 34, t), tail: Math.sin(t * Math.PI * 3) * 22,
    flap: Math.sin(t * Math.PI * 2) * 7, cloudX: lerp(0, 46, t),
    hands: lerp(-120, 140, t), ray: lerp(-58, 58, t),
  };
}

export function sceneSVG({ forged, plate, found, t, blink }) {
  const lies = {};
  if (forged) plate.lies.forEach((l) => { lies[l.anchor] = l; });
  const M = motion(t), D = motion(0.05); // D = dawn, where lies froze
  const lie = (id) => lies[id];
  const fam = (id) => (lies[id] ? lies[id].family : null);
  const kind = (id) => (lies[id] ? lies[id].kind : "");
  const mot = (id) => (fam(id) === "dial" ? D : M); // frozen anchors keep dawn motion
  const drop = (id) => fam(id) === "bram";
  const mirror = (id) => fam(id) === "ilse";
  const swap = (id, honest, forgedColour) => (fam(id) === "rosa" ? forgedColour : honest);
  const flip = (id, cx) => (mirror(id) ? ` transform="translate(${2 * cx},0) scale(-1,1)"` : "");

  const sunM = mot("sun"), cloudM = mot("cloud"), smokeM = mot("chimney");
  const catM = mot("cat"), clockM = mot("clock"), awnM = mot("awning");
  const lanL = mot("lanternL"), lanR = mot("lanternR");

  const parts = [];
  parts.push(`<rect width="372" height="452" fill="${sky(t)}"/>`);
  // sweeping ray wedge from the dial: honest light, both twins
  parts.push(`<polygon points="186,-30 ${186 + Math.tan((M.ray - 13) * Math.PI / 180) * 500},452 ${186 + Math.tan((M.ray + 13) * Math.PI / 180) * 500},452" fill="#ffd75e" opacity="0.20"/>`);
  // ground + street
  parts.push(`<rect y="356" width="372" height="96" fill="#8fbf6a"/><rect y="404" width="372" height="48" fill="#e8c184"/>`);
  parts.push(`<ellipse cx="${186 + M.shadow}" cy="410" rx="150" ry="14" fill="#000" opacity="0.10"/>`);

  // bunting banner across the top
  const bunt = ["#c9403d", "#f2a541", "#2e7d6b", "#31579e", "#e86aa8"];
  let flags = "";
  for (let i = 0; i < 9; i++) {
    if (drop("banner") && i === 4) continue;
    const x = 22 + i * 41, y = 14 + Math.sin(i / 8 * Math.PI) * 16;
    const c = fam("banner") === "rosa" ? bunt[(i + 2) % 5] : bunt[i % 5];
    flags += `<polygon points="${x},${y} ${x + 30},${y} ${x + 15},${y + 34}" fill="${c}" stroke="${INK}" stroke-width="2.5"/>`;
  }
  parts.push(`<path d="M8,10 Q186,58 364,10" fill="none" stroke="${INK}" stroke-width="3"/>${flags}`);
  if (mirror("banner")) parts.push(`<text x="186" y="34" font-size="15" font-weight="900" text-anchor="middle" fill="${INK}"${flip("banner", 186)}>BAKE</text>`);

  // sun disc with face + rays (big)
  const sunC = swap("sun", "#ffb52e", "#8e5aa8");
  let rays = "";
  for (let i = 0; i < 8; i++) {
    const a = (i / 8) * Math.PI * 2 + t * 0.9;
    rays += `<line x1="${sunM.sunX + Math.cos(a) * 35}" y1="${sunM.sunY + Math.sin(a) * 35}" x2="${sunM.sunX + Math.cos(a) * 47}" y2="${sunM.sunY + Math.sin(a) * 47}" stroke="#f28c28" stroke-width="7" stroke-linecap="round"/>`;
  }
  parts.push(`${rays}<circle cx="${sunM.sunX}" cy="${sunM.sunY}" r="31" fill="${sunC}" stroke="${INK}" stroke-width="3.5"/>
    <g${flip("sun", sunM.sunX)}><circle cx="${sunM.sunX - 12}" cy="${sunM.sunY - 6}" r="4.5" fill="${INK}"/><circle cx="${sunM.sunX + 12}" cy="${sunM.sunY - 6}" r="4.5" fill="${INK}"/>
    <path d="M${sunM.sunX - 13},${sunM.sunY + 9} Q${sunM.sunX},${sunM.sunY + 21} ${sunM.sunX + 13},${sunM.sunY + 9}" fill="none" stroke="${INK}" stroke-width="3.5" stroke-linecap="round"/>
    <circle cx="${sunM.sunX - 21}" cy="${sunM.sunY + 6}" r="6" fill="#f28c6b" opacity="0.8"/><circle cx="${sunM.sunX + 21}" cy="${sunM.sunY + 6}" r="6" fill="#f28c6b" opacity="0.8"/></g>`);

  // cloud (big puffs)
  const cloudC = swap("cloud", "#ffffff", "#f6b8d0");
  parts.push(`<g transform="translate(${cloudM.cloudX},0)" fill="${cloudC}" stroke="${INK}" stroke-width="3">
    <ellipse cx="252" cy="62" rx="42" ry="24"/><ellipse cx="282" cy="50" rx="34" ry="26"/>${drop("cloud") ? "" : `<ellipse cx="224" cy="52" rx="28" ry="20"/>`}</g>`);

  // clock tower top right
  parts.push(`<g><rect x="306" y="86" width="48" height="86" rx="6" fill="#f3e2c2" stroke="${INK}" stroke-width="3.5"/>
    <polygon points="300,88 330,58 360,88" fill="#c9403d" stroke="${INK}" stroke-width="3.5"/>
    <circle cx="330" cy="118" r="21" fill="${swap("clock", "#fff8ea", "#bfe3d8")}" stroke="${INK}" stroke-width="3.5"/>
    <g${flip("clock", 330)}><text x="330" y="106" font-size="11" font-weight="900" text-anchor="middle" fill="${INK}">12</text>
    <line x1="330" y1="118" x2="${330 + Math.sin(clockM.hands * Math.PI / 180) * 15}" y2="${118 - Math.cos(clockM.hands * Math.PI / 180) * 15}" stroke="${INK}" stroke-width="4" stroke-linecap="round"/>
    <line x1="330" y1="118" x2="${330 + Math.sin(clockM.hands * 2.4 * Math.PI / 180) * 11}" y2="${118 - Math.cos(clockM.hands * 2.4 * Math.PI / 180) * 11}" stroke="#c9403d" stroke-width="3.5" stroke-linecap="round"/></g></g>`);

  // bakery house: walls, roof, chimney smoke
  parts.push(`<rect x="92" y="168" width="188" height="196" rx="10" fill="#fff1d6" stroke="${INK}" stroke-width="4"/>`);
  const roofC = swap("roof", "#c9403d", "#31579e");
  parts.push(`<polygon points="78,176 186,96 294,176" fill="${roofC}" stroke="${INK}" stroke-width="4" stroke-linejoin="round"/>`);
  if (!drop("roof")) parts.push(`<path d="M112,152 L260,152 M136,130 L236,130" stroke="#00000033" stroke-width="7"/>`);
  parts.push(`<g${flip("roof", 186)}><line x1="186" y1="96" x2="186" y2="70" stroke="${INK}" stroke-width="4"/><polygon points="186,70 214,78 186,88" fill="#f2a541" stroke="${INK}" stroke-width="2.5"/></g>`);
  const smokeC = swap("chimney", "#ffffff", "#c9a8e8");
  parts.push(`<rect x="248" y="104" width="30" height="52" fill="#b06a4a" stroke="${INK}" stroke-width="3.5"/>
    <g fill="${smokeC}" stroke="${INK}" stroke-width="2.5" opacity="0.95">
    <circle cx="${263 + smokeM.smoke * 0.4}" cy="92" r="13"/><circle cx="${270 + smokeM.smoke * 0.7}" cy="72" r="17"/>${drop("chimney") ? "" : `<circle cx="${280 + smokeM.smoke}" cy="48" r="21"/>`}</g>`);

  // HONEY sign
  const signText = kind("sign").includes("HONYE") ? "HONYE" : "HONEY";
  parts.push(`<g><rect x="126" y="140" width="120" height="40" rx="10" fill="${swap("sign", "#7a4322", "#2e7d6b")}" stroke="${INK}" stroke-width="3.5"/>
    <text x="186" y="169" font-size="27" font-weight="900" letter-spacing="3" text-anchor="middle" fill="#ffe9b8"${flip("sign", 186)}>${signText}</text></g>`);

  // awning stripes over the shopfront
  const awnA = swap("awning", "#c9403d", "#31579e"), awnB = fam("awning") === "rosa" ? "#f2a541" : "#fff3da";
  let stripes = "";
  for (let i = 0; i < 6; i++) {
    if (drop("awning") && i === 3) continue;
    stripes += `<polygon points="${100 + i * 29},196 ${129 + i * 29},196 ${124 + i * 29},${232 + awnM.flap} ${95 + i * 29},${232 + awnM.flap}" fill="${i % 2 ? awnB : awnA}" stroke="${INK}" stroke-width="2.5"/>`;
  }
  parts.push(stripes);

  // round window with heart
  parts.push(`<circle cx="262" cy="262" r="30" fill="${swap("window", "#ffd75e", "#57c8c0")}" stroke="${INK}" stroke-width="4"/>
    ${drop("window") ? "" : `<path d="M262,232 L262,292 M232,262 L292,262" stroke="${INK}" stroke-width="4"/>`}
    <path d="M262,276 C244,260 252,244 262,254 C272,244 280,260 262,276" fill="#c9403d" stroke="${INK}" stroke-width="2.5"${flip("window", 262)}/>`);

  // door with OPEN sign
  parts.push(`<rect x="152" y="252" width="68" height="112" rx="30" fill="${swap("door", "#2e7d6b", "#8e5aa8")}" stroke="${INK}" stroke-width="4"/>
    ${drop("door") ? "" : `<circle cx="206" cy="312" r="7" fill="#ffd75e" stroke="${INK}" stroke-width="2.5"/>`}
    <rect x="162" y="272" width="48" height="24" rx="6" fill="#fff8ea" stroke="${INK}" stroke-width="2.5"/>
    <text x="186" y="290" font-size="15" font-weight="900" text-anchor="middle" fill="${INK}"${flip("door", 186)}>OPEN</text>`);

  // honey tree left, big
  const fruitC = swap("tree", "#f28c28", "#4a7fd6");
  let fruit = "";
  [[38, 196], [66, 182], [52, 224], [78, 214], [30, 232]].forEach(([x, y], i) => {
    if (drop("tree") && i > 2) return;
    fruit += `<circle cx="${x}" cy="${y}" r="10" fill="${fruitC}" stroke="${INK}" stroke-width="2.5"/>`;
  });
  parts.push(`<rect x="44" y="258" width="18" height="74" rx="7" fill="#7a4322" stroke="${INK}" stroke-width="3.5"/>
    <circle cx="53" cy="214" r="52" fill="#5da24e" stroke="${INK}" stroke-width="4"/>${fruit}
    <g${flip("tree", 53)}><rect x="30" y="300" width="46" height="22" rx="5" fill="#fff8ea" stroke="${INK}" stroke-width="2.5"/>
    <text x="53" y="317" font-size="14" font-weight="900" text-anchor="middle" fill="${INK}">HIVE</text></g>`);

  // lanterns on posts, swinging honestly
  const lantern = (id, x, mm) => {
    const c = swap(id, "#ffb52e", "#b678e8");
    return `<line x1="${x}" y1="118" x2="${x}" y2="330" stroke="${INK}" stroke-width="5"/>
      <g transform="rotate(${mm.swing} ${x} 124)"><line x1="${x}" y1="124" x2="${x}" y2="140" stroke="${INK}" stroke-width="3.5"/>
      <rect x="${x - 17}" y="140" width="34" height="44" rx="9" fill="${c}" stroke="${INK}" stroke-width="3.5"/>
      <circle cx="${x}" cy="162" r="9" fill="#fff3c4"/>${drop(id) ? "" : `<path d="M${x},184 l-6,16 M${x},184 l6,16" stroke="#c9403d" stroke-width="4" stroke-linecap="round"/>`}</g>`;
  };
  parts.push(lantern("lanternL", 34, lanL), lantern("lanternR", 338, lanR));

  // flower bed left
  const flowerC = swap("flowers", "#e86aa8", "#ffffff");
  let flowers = "";
  [[26, 306], [48, 296], [70, 308], [36, 326], [62, 328]].forEach(([x, y], i) => {
    if (drop("flowers") && i === 2) return;
    flowers += `<circle cx="${x}" cy="${y}" r="11" fill="${flowerC}" stroke="${INK}" stroke-width="2.5"/><circle cx="${x}" cy="${y}" r="4.5" fill="#ffd75e"/>`;
  });
  parts.push(`<ellipse cx="48" cy="332" rx="44" ry="20" fill="#5da24e" stroke="${INK}" stroke-width="3"/>${flowers}
    <g${flip("flowers", 48)}><text x="48" y="362" font-size="13" font-weight="900" text-anchor="middle" fill="${INK}">ROSES</text></g>`);

  // well right
  parts.push(`<g><polygon points="296,238 330,214 364,238" fill="${swap("well", "#c9403d", "#2e7d6b")}" stroke="${INK}" stroke-width="3.5" stroke-linejoin="round"/>
    <rect x="300" y="286" width="60" height="52" rx="8" fill="#c9b8a3" stroke="${INK}" stroke-width="3.5"/>
    <path d="M300,312 L360,312 M330,286 L330,338" stroke="#00000030" stroke-width="6"/>
    ${drop("well") ? "" : `<path d="M330,238 L330,262" stroke="${INK}" stroke-width="3.5"/><polygon points="316,262 344,262 338,286 322,286" fill="#7a4322" stroke="${INK}" stroke-width="3"/>`}
    <text x="330" y="332" font-size="17" font-weight="900" text-anchor="middle" fill="${INK}"${flip("well", 330)}>W</text></g>`);

  // Baker Rosa, big character left foreground
  parts.push(`<g>
    <ellipse cx="84" cy="402" rx="40" ry="10" fill="#000" opacity="0.12"/>
    <path d="M52,404 L60,330 L108,330 L116,404 Z" fill="#31579e" stroke="${INK}" stroke-width="3.5"/>
    <path d="M62,404 L68,338 L100,338 L106,404 Z" fill="${swap("baker", "#fff8ea", "#f6b8d0")}" stroke="${INK}" stroke-width="3"/>
    <text x="84" y="382" font-size="26" font-weight="900" text-anchor="middle" fill="#c9403d"${flip("baker", 84)}>R</text>
    <circle cx="84" cy="306" r="27" fill="#f2b98a" stroke="${INK}" stroke-width="3.5"/>
    <path d="M56,296 Q50,258 84,256 Q118,258 112,296 Q96,282 84,290 Q70,282 56,296" fill="#ffffff" stroke="${INK}" stroke-width="3.5"/>
    <circle cx="74" cy="306" r="3.6" fill="${INK}"/><circle cx="94" cy="306" r="3.6" fill="${INK}"/>
    <path d="M74,318 Q84,326 94,318" fill="none" stroke="${INK}" stroke-width="3" stroke-linecap="round"/>
    <circle cx="64" cy="316" r="6" fill="#f28c6b" opacity="0.75"/><circle cx="104" cy="316" r="6" fill="#f28c6b" opacity="0.75"/>
    ${drop("baker") ? "" : `<ellipse cx="122" cy="352" rx="19" ry="13" fill="#e8a04c" stroke="${INK}" stroke-width="3"/><path d="M110,346 q6,-6 12,0 M120,344 q6,-6 12,0" stroke="#b06a2a" stroke-width="3" fill="none"/>`}
    </g>`);

  // child with bun, right foreground
  parts.push(`<g>
    <ellipse cx="292" cy="404" rx="36" ry="9" fill="#000" opacity="0.12"/>
    <path d="M264,404 L272,340 L312,340 L320,404 Z" fill="#2e7d6b" stroke="${INK}" stroke-width="3.5"/>
    <path d="M268,352 Q292,366 316,352 L316,368 Q292,382 268,368 Z" fill="${swap("child", "#c9403d", "#57a83e")}" stroke="${INK}" stroke-width="3"${flip("child", 292)}/>
    <circle cx="292" cy="316" r="24" fill="#c98a5e" stroke="${INK}" stroke-width="3.5"/>
    <path d="M268,308 Q292,282 316,308 L316,296 Q292,276 268,296 Z" fill="#2b2118"/>
    <circle cx="283" cy="316" r="3.4" fill="${INK}"/><circle cx="301" cy="316" r="3.4" fill="${INK}"/>
    <path d="M283,327 Q292,334 301,327" fill="none" stroke="${INK}" stroke-width="3" stroke-linecap="round"/>
    ${drop("child") ? "" : `<circle cx="256" cy="362" r="15" fill="#e8a04c" stroke="${INK}" stroke-width="3"/><path d="M246,356 q10,-8 20,0" stroke="#b06a2a" stroke-width="3" fill="none"/>`}
    </g>`);

  // bakery cat centre foreground, tail flicks with the dial
  const catC = swap("cat", "#f28c28", "#9aa3ad");
  parts.push(`<g>
    <path d="M214,404 Q246,${392 - catM.tail} 238,${356 - catM.tail}" fill="none" stroke="${catC}" stroke-width="13" stroke-linecap="round"/>
    <ellipse cx="186" cy="404" rx="42" ry="30" fill="${catC}" stroke="${INK}" stroke-width="3.5"/>
    <circle cx="186" cy="366" r="26" fill="${catC}" stroke="${INK}" stroke-width="3.5"/>
    <polygon points="166,350 162,326 184,342" fill="${catC}" stroke="${INK}" stroke-width="3.5" stroke-linejoin="round"/>
    <polygon points="206,350 210,326 188,342" fill="${catC}" stroke="${INK}" stroke-width="3.5" stroke-linejoin="round"/>
    <circle cx="177" cy="364" r="3.6" fill="${INK}"/><circle cx="195" cy="364" r="3.6" fill="${INK}"/>
    <path d="M181,376 Q186,381 191,376" fill="none" stroke="${INK}" stroke-width="3" stroke-linecap="round"/>
    ${drop("cat") ? "" : `<circle cx="186" cy="392" r="8" fill="#ffd75e" stroke="${INK}" stroke-width="2.5"/>`}
    </g>`);

  // bread cart bottom left
  const cartText = kind("cart").includes("relettered") ? "BRAED" : "BREAD";
  parts.push(`<g><rect x="18" y="414" width="116" height="34" rx="8" fill="${swap("cart", "#b06a4a", "#31579e")}" stroke="${INK}" stroke-width="3.5"/>
    <text x="76" y="438" font-size="19" font-weight="900" letter-spacing="2" text-anchor="middle" fill="#ffe9b8">${cartText}</text>
    <circle cx="40" cy="452" r="0" fill="none"/><circle cx="42" cy="448" r="10" fill="#7a4322" stroke="${INK}" stroke-width="3"/><circle cx="110" cy="448" r="10" fill="#7a4322" stroke="${INK}" stroke-width="3"/>
    <ellipse cx="48" cy="406" rx="21" ry="13" fill="#e8a04c" stroke="${INK}" stroke-width="3"/>
    ${drop("cart") ? "" : `<ellipse cx="92" cy="402" rx="23" ry="14" fill="#d98a3a" stroke="${INK}" stroke-width="3"/>`}
    </g>`);

  // street oven bottom right
  const ovenText = kind("oven").includes("relettered") ? "HTO" : "HOT";
  parts.push(`<g><path d="M252,448 L252,398 Q300,368 348,398 L348,448 Z" fill="#c9b8a3" stroke="${INK}" stroke-width="3.5"/>
    ${drop("oven") ? "" : `<path d="M252,420 L348,420" stroke="#00000030" stroke-width="7"/>`}
    <path d="M274,448 L274,414 Q300,396 326,414 L326,448 Z" fill="#3a2415" stroke="${INK}" stroke-width="3"/>
    <path d="M300,444 Q282,424 294,408 Q300,420 306,408 Q318,424 300,444" fill="${swap("oven", "#f28c28", "#4a9fd6")}"/>
    <text x="300" y="392" font-size="16" font-weight="900" letter-spacing="2" text-anchor="middle" fill="${INK}">${ovenText}</text></g>`);

  // found rings: huge numbers on both twins
  if (forged || true) {
    plate.lies.forEach((l) => {
      if (!found.has(l.n)) return;
      const a = ANCHORS.find((x) => x.id === l.anchor);
      parts.push(`<circle cx="${a.x}" cy="${a.y}" r="${Math.min(a.r, 31)}" fill="none" stroke="#d81f26" stroke-width="5"/>
        <circle cx="${a.x + Math.min(a.r, 31) - 4}" cy="${a.y - Math.min(a.r, 31) + 4}" r="15" fill="#d81f26" stroke="#fff" stroke-width="3"/>
        <text x="${a.x + Math.min(a.r, 31) - 4}" y="${a.y - Math.min(a.r, 31) + 10}" font-size="17" font-weight="900" text-anchor="middle" fill="#fff">${l.n}</text>`);
    });
  }
  if (blink && forged) {
    plate.lies.forEach((l) => {
      if (found.has(l.n)) return;
      const a = ANCHORS.find((x) => x.id === l.anchor);
      parts.push(`<circle cx="${a.x}" cy="${a.y}" r="${Math.min(a.r, 31)}" fill="#ffd75e" opacity="0.45" stroke="#d81f26" stroke-width="4"/>`);
    });
  }
  return `<svg viewBox="0 0 372 452" width="372" height="452" role="img">${parts.join("")}</svg>`;
}
