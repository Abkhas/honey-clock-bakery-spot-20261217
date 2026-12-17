// The Honey Clock Bakery hunt: turn the dial, click lies in either
// twin, read the clue log, accuse one baker before dusk. Wrong clicks
// cost 8s and the streak; hint/blink/pause are numbered and priced.
import { ANCHORS, PLATES, DIFFERENCES, KINDS, makePlate } from "./catalogue.js";
import { sceneSVG } from "./scene.js";
import { dialSVG } from "./dial.js";
import { accusationHTML } from "./accusation.js";
import { clueLogHTML } from "./clue-log.js";
import { depthStripHTML, codexHTML, resultsHTML } from "./codex.js";

const shot = new URLSearchParams(location.search).get("shot");
const state = {
  plateIndex: 7, plate: null, found: new Set(), dial: 0.68,
  seconds: 161, streak: 5, lanterns: 3, accused: null,
  overlay: null, blink: false, paused: false, message: "",
};
state.plate = makePlate(state.plateIndex);
// cover plate: a Rosa plate so the tally reads 3 / 1 / 1 on the cover
while (state.plate.culprit !== "rosa") { state.plateIndex++; state.plate = makePlate(state.plateIndex); }

function seedFound(count) {
  const lies = [...state.plate.lies].sort((a, b) => (ANCHORS.find((x) => x.id === a.anchor).y < 130) - (ANCHORS.find((x) => x.id === b.anchor).y < 130));
  const pick = [
    ...lies.filter((l) => l.family === state.plate.culprit).slice(0, 3),
    ...lies.filter((l) => l.family !== state.plate.culprit && l.family !== "dial").slice(0, 1),
    ...lies.filter((l) => l.family === "dial").slice(0, 1),
    ...lies.filter((l) => l.family === state.plate.culprit).slice(3),
    ...lies.filter((l) => l.family !== state.plate.culprit),
  ];
  state.found = new Set([...new Map(pick.map((l) => [l.n, l])).values()].slice(0, count).map((l) => l.n));
}
if (shot === "cover") seedFound(5);
if (shot === "hunt2") { seedFound(9); state.dial = 0.88; state.seconds = 74; state.streak = 9; }
if (shot === "codex") { seedFound(5); state.overlay = "codex"; }
if (shot === "results") { seedFound(12); state.accused = state.plate.culprit; state.overlay = "results"; state.seconds = 96; }

const stage = document.getElementById("stage");
const side = document.getElementById("side");
const foot = document.getElementById("foot");
const mmss = (s) => `${Math.floor(Math.max(0, s) / 60)}:${String(Math.max(0, s) % 60).padStart(2, "0")}`;

function render() {
  const left = state.plate.lies.length - state.found.size;
  stage.innerHTML = `
    <div class="twins">
      <div class="twin" data-twin="honest"><span class="tag">HONEST STREET · turns with the dial ↻</span>${sceneSVG({ forged: false, plate: state.plate, found: state.found, t: state.dial })}</div>
      <div class="twin forged" data-twin="forged"><span class="tag">FORGED AT DAWN · lies stay frozen</span>${sceneSVG({ forged: true, plate: state.plate, found: state.found, t: state.dial, blink: state.blink })}</div>
    </div>
    <div class="medallion"><div class="found">LEFT</div><div class="left">${left}</div><div class="found">${state.found.size}/12 FOUND</div></div>
    ${clueLogHTML(state.plate, state.found)}
    ${state.overlay === "codex" ? codexHTML(state.plate) : ""}
    ${state.overlay === "results" ? resultsHTML(state.plate, state.found, state.accused, state.seconds) : ""}`;
  side.innerHTML = `
    <div class="card dialCard">
      <div class="cardTitle">↻ TURN THE SUN DIAL</div>
      <div id="dialWrap">${dialSVG(state.dial)}</div>
      <div class="hint">drag the red knob · dawn → dusk</div>
    </div>
    <div class="card stats"><span class="timer">${mmss(state.seconds)}</span>
      <span>STREAK ×${state.streak}</span><span>LANTERNS ${state.lanterns}</span></div>
    ${accusationHTML(state.plate, state.found, state.accused)}
    <div class="tools">
      <button class="tool" data-tool="hint">1 HINT<span>−20s</span></button>
      <button class="tool" data-tool="blink">2 BLINK<span>−30s</span></button>
      <button class="tool" data-tool="pause">3 ${state.paused ? "RESUME" : "PAUSE"}<span>free</span></button>
    </div>
    ${depthStripHTML(state.plateIndex % 36)}`;
  foot.innerHTML = `<span class="scale"><b>${PLATES.toLocaleString()}</b> plates · <b>${DIFFERENCES.toLocaleString()}</b> differences · <b>${KINDS}</b> kinds of lie · 36 streets × 24 dial stops × 14 mornings</span>
    <span>${state.message || "click a lie"}</span>`;
  bind();
}

function bind() {
  stage.querySelectorAll(".twin").forEach((el) => el.addEventListener("click", (ev) => {
    if (state.overlay) return;
    const r = el.getBoundingClientRect();
    const x = (ev.clientX - r.left) * (372 / r.width), y = (ev.clientY - r.top) * (452 / r.height);
    const hit = state.plate.lies.find((l) => {
      const a = ANCHORS.find((z) => z.id === l.anchor);
      return !state.found.has(l.n) && Math.hypot(x - a.x, y - a.y) <= a.r;
    });
    if (hit) {
      state.found.add(hit.n); state.streak++; state.seconds += 5;
      state.message = `lie ${hit.n}: ${hit.kind} — signed ${hit.family === "dial" ? "FROZEN AT DAWN" : hit.family.toUpperCase()}`;
      if (state.found.size === 12) state.message = "all 12 lies exposed — now accuse the baker!";
    } else {
      state.seconds -= 8; state.streak = 0; state.message = "not a lie — −8s, streak lost";
      el.classList.add("shake");
    }
    render();
  }));
  const wrap = document.getElementById("dialWrap");
  const turn = (ev) => {
    const r = wrap.getBoundingClientRect();
    const a = Math.atan2(ev.clientY - (r.top + r.height / 2), ev.clientX - (r.left + r.width / 2)) * 180 / Math.PI;
    state.dial = Math.min(1, Math.max(0, ((a + 210) % 360) / 240));
    render();
  };
  wrap.addEventListener("pointerdown", (ev) => {
    turn(ev);
    const move = (e) => turn(e);
    const up = () => { removeEventListener("pointermove", move); removeEventListener("pointerup", up); };
    addEventListener("pointermove", move); addEventListener("pointerup", up);
  });
  side.querySelectorAll("[data-accuse]").forEach((b) => b.addEventListener("click", () => {
    state.accused = b.dataset.accuse;
    if (state.accused === state.plate.culprit) { state.seconds += 60; state.overlay = "results"; }
    else {
      state.seconds -= 45; state.lanterns = Math.max(0, state.lanterns - 2);
      state.message = "wrong hand! −45s −2 lanterns — read the clue log";
      if (state.lanterns === 0 || state.seconds <= 0) state.overlay = "results";
    }
    render();
  }));
  side.querySelectorAll("[data-tool]").forEach((b) => b.addEventListener("click", () => {
    if (b.dataset.tool === "hint") {
      const l = state.plate.lies.find((z) => !state.found.has(z.n));
      if (l) { state.seconds -= 20; state.message = `hint: look at the ${l.name}`; }
    }
    if (b.dataset.tool === "blink") {
      state.seconds -= 30; state.blink = true; render();
      setTimeout(() => { state.blink = false; render(); }, 900); return;
    }
    if (b.dataset.tool === "pause") state.paused = !state.paused;
    render();
  }));
}

addEventListener("keydown", (ev) => {
  const k = ev.key.toLowerCase();
  if (k === "arrowleft") { state.dial = Math.max(0, state.dial - 0.04); render(); }
  if (k === "arrowright") { state.dial = Math.min(1, state.dial + 0.04); render(); }
  if (k === "c") { state.overlay = state.overlay === "codex" ? null : "codex"; render(); }
  if (k === "n") { state.plateIndex++; state.plate = makePlate(state.plateIndex); state.found = new Set(); state.accused = null; state.overlay = null; state.seconds = 180; state.lanterns = 3; render(); }
  if (k === "r") { state.found = new Set(); state.accused = null; state.overlay = null; state.seconds = 180; state.lanterns = 3; render(); }
  if (k === "1" || k === "2" || k === "3") side.querySelectorAll("[data-tool]")[Number(k) - 1]?.click();
});

if (!shot) setInterval(() => {
  if (state.paused || state.overlay) return;
  state.seconds--;
  if (state.seconds <= 0) { state.overlay = "results"; }
  render();
}, 1000);

render();
