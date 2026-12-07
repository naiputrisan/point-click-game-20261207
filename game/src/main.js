// Miso and the Midnight Lighthouse — a point and click adventure.
// Click a hotspot: Mira walks over, then looks, takes or uses it.
// Click an inventory object to hold it, then click a hotspot to use it
// there. Keys 1-4 hop between scenes you have unlocked; H repeats the hint.

import { ITEMS, LINES, SCENE_NAMES } from "./data.js";
import { paintScene, paintMira, paintItemIcon } from "./paint.js";

const canvas = document.getElementById("stage");
const ctx = canvas.getContext("2d");
const status = document.getElementById("status");

const state = {
  scene: "cottage",
  flags: { keyTaken: false, tinTaken: false, tinOpen: false, misoFound: false,
           shellTaken: false, oilGiven: false, lampOiled: false, lampClean: false,
           lampLit: false, won: false, metBram: false, readLetter: false },
  inventory: [],
  held: null,
  say: LINES.intro,
  speaker: "Mira",
  miraX: 300, miraY: 452, targetX: 300, pending: null, frame: 0,
  hover: null,
};

function say(text, speaker = "Mira") {
  state.say = text; state.speaker = speaker;
  status.textContent = speaker + ": " + text;
}
function give(id) { if (!state.inventory.includes(id)) state.inventory.push(id); }
function lose(id) { state.inventory = state.inventory.filter((i) => i !== id); if (state.held === id) state.held = null; }
function has(id) { return state.inventory.includes(id); }

// Hotspots: x, y, w, h, label, walk-to point, and what happens on arrival.
function hotspots() {
  const f = state.flags;
  const S = {
    cottage: [
      { id: "kettle", x: 405, y: 255, w: 80, h: 55, label: "Kettle", tx: 440, run() { say(LINES.kettle); } },
      { id: "letter", x: 495, y: 260, w: 70, h: 48, label: "Keeper's Letter", tx: 520, run() { f.readLetter = true; say(LINES.letter, "Note"); } },
      { id: "basket", x: 155, y: 340, w: 110, h: 70, label: "Cat Basket", tx: 230, run() { say(LINES.basket); } },
      { id: "cupboard", x: 640, y: 150, w: 130, h: 160, label: "Cupboard", tx: 700, run() {
          if (state.held === "opener") return say("Open the tin with it in my hands? Click the tin itself once I carry it.");
          if (f.tinTaken) return say("The cupboard is bare but for dust and a spider's shopping list.");
          f.tinTaken = true; give("tin"); say("Sardines! Miso's favourite. The tin is sealed tight, though.");
        } },
      { id: "drawer", x: 635, y: 295, w: 140, h: 45, label: "Drawer", tx: 705, run() {
          if (has("opener")) return say("Nothing else in the drawer but string and good intentions.");
          give("opener"); say("A tin opener! Heavy, trusty, and exactly what a sealed tin fears.");
        } },
      { id: "hook", x: 820, y: 145, w: 60, h: 70, label: "Key Hook", tx: 845, run() {
          if (f.keyTaken) return say("An empty hook. The key is with me now.");
          f.keyTaken = true; give("key"); say("The brass lighthouse key. Cold and heavy — a key with a job to do.");
        } },
      { id: "cloth", x: 575, y: 300, w: 45, h: 40, label: "Lens Cloth", tx: 590, run() {
          if (has("cloth")) return say("I already have the lens cloth.");
          give("cloth"); say("The lens cloth, folded by the table. The great lens will want a polish.");
        } },
      { id: "exit", x: 810, y: 130, w: 100, h: 280, label: "Door to the Garden", tx: 850, run() { go("garden"); } },
    ],
    garden: [
      { id: "bush", x: 735, y: 295, w: 115, h: 110, label: "Rustling Bush", tx: 770, run() {
          if (f.misoFound) return say("The bush is empty now. Its tenant rides on my shoulder.");
          if (state.held === "opentin") { f.misoFound = true; lose("opentin"); return say(LINES.misoJoins); }
          if (has("tin")) return say(LINES.bushNoFood + " If only this tin were open…");
          say(f.readLetter ? LINES.bushFirst : "Something rustles in the bush. Something small, with opinions.");
        } },
      { id: "shell", x: 478, y: 425, w: 56, h: 50, label: "Something Glinting", tx: 510, run() {
          if (f.shellTaken) return say("Just wet pebbles now.");
          f.shellTaken = true; give("shell"); say("A pearl shell, glinting like a tiny moon. Bram mentioned losing one of these…");
        } },
      { id: "shed", x: 60, y: 200, w: 260, h: 200, label: "Potting Shed", tx: 200, run() { say("Pots, twine, and last summer's brave tomato. Nothing for a dark lamp."); } },
      { id: "back", x: 20, y: 430, w: 90, h: 70, label: "Back to the Cottage", tx: 80, run() { go("cottage"); } },
      { id: "todock", x: 855, y: 430, w: 95, h: 70, label: "Down to the Dock", tx: 890, run() { go("dock"); } },
      { id: "totower", x: 240, y: 295, w: 75, h: 120, label: "Lighthouse Door", tx: 285, run() {
          if (!has("key")) return say(LINES.doorLocked);
          go("tower");
          say("The brass key turns like it was waiting all night. Up we go, Miso or no Miso.");
        } },
    ],
    dock: [
      { id: "bram", x: 385, y: 175, w: 130, h: 185, label: "Bram the Fisher", tx: 440, run() {
          if (f.oilGiven) return say(LINES.bramAfter, "Bram");
          if (state.held === "shell") { f.oilGiven = true; lose("shell"); give("oil"); return say(LINES.bramTrade, "Bram"); }
          f.metBram = true;
          say(has("shell") ? "Bram's eyes light up: 'Is that—? Hold it out to me, lass!' (Click Bram while holding the shell.)" : LINES.bramFirst, "Bram");
        } },
      { id: "crate", x: 115, y: 295, w: 100, h: 72, label: "Harbour Crate", tx: 170, run() {
          if (has("matches")) return say("The crate holds rope and tar now. The matches are mine.");
          give("matches"); say(LINES.crate);
        } },
      { id: "boat", x: 555, y: 145, w: 250, h: 225, label: "Bram's Boat", tx: 640, run() { say("The 'Second Chance'. She creaks like she is telling the sea a long story."); } },
      { id: "back", x: 20, y: 430, w: 90, h: 70, label: "Back to the Garden", tx: 80, run() { go("garden"); } },
    ],
    tower: [
      { id: "lamp", x: 415, y: 130, w: 135, h: 180, label: "The Great Lamp", tx: 480, run() {
          if (f.lampLit) return say("She burns! A long gold arm sweeping the water, keeping every ship honest.");
          if (state.held === "oil" && !f.lampOiled) { f.lampOiled = true; lose("oil"); return say(LINES.lampOiled); }
          if (state.held === "cloth" && !f.lampOiled) return say(LINES.lampCleanFirst);
          if (state.held === "cloth" && f.lampOiled && !f.lampClean) { f.lampClean = true; lose("cloth"); return say(LINES.lampClean); }
          if (state.held === "matches") {
            if (!f.lampOiled) return say(LINES.lampNeedOil);
            if (!f.lampClean) return say(LINES.lampNeedClean);
            f.lampLit = true; f.won = true; return say(LINES.ending, "Mira");
          }
          say(LINES.lampDry);
        } },
      { id: "store", x: 615, y: 325, w: 100, h: 100, label: "Oil Store", tx: 660, run() { say("Spare wicks, a funnel, and Keeper's spare spectacles. The oil I need travels with Bram's trade."); } },
      { id: "down", x: 30, y: 430, w: 100, h: 70, label: "Down to the Garden", tx: 85, run() { go("garden"); } },
    ],
  };
  return S[state.scene];
}

function go(scene) {
  state.scene = scene; state.miraX = 480; state.targetX = 480; state.hover = null;
  const arrivals = {
    garden: "The garden path. Left: home. Right: the dock. Ahead, the dark lighthouse — and something rustling.",
    dock: "The harbour dock. Gulls asleep, boats dreaming, and Bram mending nets by lantern light.",
    tower: "The lamp room. The great lamp waits, dry and salt-filmed, above a black sea.",
    cottage: "Home. Warm, lamplit, and missing one cat.",
  };
  say(arrivals[scene]);
}

// Inventory clicks: use a held item on itself first (tin + opener).
function clickInventory(index, x) {
  const id = state.inventory[index];
  if (!id) return;
  if (state.held === "opener" && id === "tin") {
    lose("tin"); give("opentin"); state.held = "opentin";
    return say("Click-clunk! The tin is open. The smell could raise the harbour. Now — find that cat.");
  }
  if (state.held === "tin" && id === "opener") {
    lose("tin"); give("opentin"); state.held = "opentin";
    return say("The opener bites, the lid curls — open sardines! Miso cannot resist this.");
  }
  state.held = state.held === id ? null : id;
  say(state.held ? ITEMS[id].name + " — held. " + ITEMS[id].hint + " Click where to use it." : "Put the " + ITEMS[id].name + " away.");
}

function pointerPos(e) {
  const r = canvas.getBoundingClientRect();
  return { x: (e.clientX - r.left) * 960 / r.width, y: (e.clientY - r.top) * 540 / r.height };
}

canvas.addEventListener("pointermove", (e) => {
  const p = pointerPos(e);
  state.hover = null;
  if (p.y > 468) { canvas.style.cursor = "pointer"; return; }
  for (const h of hotspots()) if (p.x >= h.x && p.x <= h.x + h.w && p.y >= h.y && p.y <= h.y + h.h) state.hover = h;
  canvas.style.cursor = state.hover ? "pointer" : "default";
});

canvas.addEventListener("pointerdown", (e) => {
  const p = pointerPos(e);
  if (state.flags.won) return;
  if (p.y > 468) { clickInventory(Math.floor((p.x - 250) / 58), p.x); return; }
  for (const h of hotspots()) {
    if (p.x >= h.x && p.x <= h.x + h.w && p.y >= h.y && p.y <= h.y + h.h) {
      state.targetX = h.tx; state.pending = h; return;
    }
  }
  state.targetX = p.x; state.pending = null;
});

addEventListener("keydown", (e) => {
  const map = { 1: "cottage", 2: "garden", 3: "dock", 4: "tower" };
  if (map[e.key]) { if (e.key !== "4" || state.flags.keyTaken) go(map[e.key]); else say(LINES.doorLocked); }
  if (e.key === "h" || e.key === "H") say("Hint: letter, key and cloth at home; open the tin for the bush; a shell trades for oil; the lamp wants oil, a wipe, then a match.");
});

function draw() {
  state.frame++;
  // Mira walks toward her target, then the pending action fires.
  const dx = state.targetX - state.miraX;
  if (Math.abs(dx) > 6) state.miraX += Math.sign(dx) * 5;
  else if (state.pending) { const h = state.pending; state.pending = null; h.run(); }

  paintScene(ctx, state.scene, state.flags);
  // Hotspot glows
  for (const h of hotspots()) {
    const hot = state.hover && state.hover.id === h.id;
    ctx.strokeStyle = hot ? "#ffd166" : "rgba(255,209,102,0.45)";
    ctx.lineWidth = hot ? 4 : 2;
    ctx.setLineDash([7, 6]); ctx.strokeRect(h.x, h.y, h.w, h.h); ctx.setLineDash([]);
    if (hot) { ctx.fillStyle = "#ffd166"; ctx.font = "bold 17px Georgia, serif"; ctx.textAlign = "center"; ctx.fillText(h.label, h.x + h.w / 2, h.y - 10); }
  }
  paintMira(ctx, state.miraX, state.miraY, state.flags, state.frame);

  // Scene title
  ctx.fillStyle = "rgba(16,19,31,0.75)"; ctx.fillRect(12, 10, 250, 34);
  ctx.fillStyle = "#f6ead0"; ctx.font = "bold 19px Georgia, serif"; ctx.textAlign = "left";
  ctx.fillText(SCENE_NAMES[state.scene], 24, 34);

  // Dialogue box
  ctx.fillStyle = "rgba(16,19,31,0.88)"; ctx.fillRect(12, 356, 936, 104);
  ctx.strokeStyle = "#ffd166"; ctx.lineWidth = 2; ctx.strokeRect(12, 356, 936, 104);
  ctx.fillStyle = "#ffd166"; ctx.font = "bold 16px Georgia, serif"; ctx.fillText(state.speaker, 26, 380);
  ctx.fillStyle = "#fff7dd"; ctx.font = "17px Georgia, serif";
  wrap(state.say, 26, 406, 905, 21);

  // Inventory strip
  ctx.fillStyle = "#241a30"; ctx.fillRect(0, 468, 960, 72);
  ctx.fillStyle = "#f6ead0"; ctx.font = "bold 15px Georgia, serif"; ctx.fillText("INVENTORY", 20, 510);
  state.inventory.forEach((id, i) => {
    const x = 250 + i * 58;
    ctx.fillStyle = state.held === id ? "#ffd166" : "#3a2c50";
    ctx.fillRect(x, 478, 52, 52); ctx.strokeStyle = "#1d1626"; ctx.strokeRect(x, 478, 52, 52);
    paintItemIcon(ctx, id, x + 26, 504);
  });
  if (state.flags.won) { ctx.fillStyle = "#ffd166"; ctx.font = "bold 20px Georgia, serif"; ctx.textAlign = "right"; ctx.fillText("You win — thanks for playing!", 940, 510); }
  requestAnimationFrame(draw);
}

function wrap(text, x, y, max, lh) {
  const words = text.split(" "); let line = "", yy = y;
  for (const w of words) {
    if (ctx.measureText(line + w).width > max && line) { ctx.fillText(line, x, yy); line = ""; yy += lh; }
    line += w + " ";
  }
  if (line) ctx.fillText(line, x, yy);
}

// Screenshot states for the maker's own renders (shots.json drives these).
const shot = new URLSearchParams(location.search).get("shot");
if (shot === "play") {
  state.scene = "garden"; state.flags.keyTaken = true; state.flags.tinTaken = true;
  state.inventory = ["key", "opentin"]; state.held = "opentin"; state.miraX = 640;
  say("Miso's eyes shine in the bush. Good thing this open tin smells like a fish market at dawn.");
} else if (shot === "end") {
  state.scene = "tower"; state.flags.misoFound = true; state.flags.lampLit = true; state.flags.won = true;
  state.inventory = ["key", "matches"]; state.miraX = 560;
  say(LINES.ending);
}
draw();
