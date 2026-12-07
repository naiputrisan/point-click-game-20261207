// Painted scenery for Miso and the Midnight Lighthouse.
// Every scene is drawn with plain canvas paths — flat colour, thick ink
// outlines, a hand-drawn feel. No images, no fonts, nothing fetched.

function ink(ctx, x, y, w, h, fill) {
  ctx.fillStyle = fill;
  ctx.fillRect(x, y, w, h);
  ctx.strokeStyle = "#1d1626";
  ctx.lineWidth = 3;
  ctx.strokeRect(x, y, w, h);
}
function blob(ctx, cx, cy, r, fill) {
  ctx.beginPath();
  ctx.arc(cx, cy, r, 0, Math.PI * 2);
  ctx.fillStyle = fill;
  ctx.fill();
  ctx.strokeStyle = "#1d1626";
  ctx.lineWidth = 3;
  ctx.stroke();
}
function sky(ctx, top, bottom) {
  const g = ctx.createLinearGradient(0, 0, 0, 420);
  g.addColorStop(0, top);
  g.addColorStop(1, bottom);
  ctx.fillStyle = g;
  ctx.fillRect(0, 0, 960, 540);
}
function moon(ctx, x, y) {
  blob(ctx, x, y, 30, "#f6ead0");
  ctx.fillStyle = "#e8d5ae";
  ctx.beginPath(); ctx.arc(x - 10, y - 6, 6, 0, 7); ctx.fill();
  ctx.beginPath(); ctx.arc(x + 12, y + 10, 4, 0, 7); ctx.fill();
}
function stars(ctx, seed) {
  ctx.fillStyle = "#fff7dd";
  let s = seed;
  for (let i = 0; i < 42; i++) {
    s = (s * 1103515245 + 12345) % 2147483648;
    const x = s % 940 + 10, y = (s >> 8) % 180 + 8;
    ctx.fillRect(x, y, 3, 3);
  }
}

export function paintScene(ctx, scene, flags) {
  if (scene === "cottage") return cottage(ctx, flags);
  if (scene === "garden") return garden(ctx, flags);
  if (scene === "dock") return dock(ctx, flags);
  return tower(ctx, flags);
}

function cottage(ctx, flags) {
  sky(ctx, "#3a2c50", "#6b4a3f");
  ink(ctx, 0, 400, 960, 140, "#7a5238");            // floor
  ink(ctx, 60, 90, 840, 320, "#a9744f");            // wall panel
  ink(ctx, 110, 130, 170, 150, "#2c3e63");          // window
  moon(ctx, 195, 180);
  ink(ctx, 108, 202, 174, 10, "#1d1626");
  ink(ctx, 380, 300, 190, 110, "#5d3d27");          // table
  ink(ctx, 415, 262, 60, 40, "#cfd6dd");            // kettle
  ctx.fillStyle = "#1d1626"; ctx.fillRect(468, 272, 22, 8);
  ink(ctx, 500, 268, 58, 34, "#f3e5c3");            // letter
  ctx.strokeStyle = "#b03a2e"; ctx.beginPath(); ctx.moveTo(508, 282); ctx.lineTo(550, 282); ctx.stroke();
  ink(ctx, 640, 150, 130, 260, "#4c3421");          // cupboard
  ink(ctx, 656, 170, 44, 90, "#6b4a2f"); ink(ctx, 710, 170, 44, 90, "#6b4a2f");
  if (!flags.tinTaken) ink(ctx, 664, 216, 30, 20, "#c0c7ce"); // tin glint
  ink(ctx, 640, 300, 130, 14, "#33241a");            // drawer
  blob(ctx, 705, 330, 7, "#e9c46a");                // drawer knob
  ink(ctx, 815, 130, 90, 280, "#37455e");           // door
  blob(ctx, 830, 280, 6, "#e9c46a");
  if (!flags.keyTaken) {                            // key hook
    ctx.strokeStyle = "#e9c46a"; ctx.lineWidth = 5;
    ctx.beginPath(); ctx.arc(848, 168, 12, 0, 7); ctx.stroke();
    ctx.fillStyle = "#e9c46a"; ctx.fillRect(844, 178, 8, 26);
  }
  blob(ctx, 210, 392, 46, "#8e44ad");               // cat basket
  blob(ctx, 210, 386, 34, "#c39bd3");
}

function stormClouds(ctx, y) {
  ctx.fillStyle = "rgba(24,26,44,0.55)";
  for (const [cx, r] of [[120, 26], [210, 34], [330, 24], [700, 28], [810, 34]]) {
    ctx.beginPath(); ctx.arc(cx, y, r, 0, Math.PI * 2); ctx.fill();
  }
}

function garden(ctx, flags) {
  sky(ctx, "#1f2a52", "#3f5a50");
  stars(ctx, 7); moon(ctx, 850, 70); stormClouds(ctx, 18);
  ink(ctx, 0, 380, 960, 160, "#2e5339");            // grass
  ctx.fillStyle = "#c9b18c";                        // path
  ctx.beginPath(); ctx.moveTo(430, 540); ctx.lineTo(520, 380); ctx.lineTo(600, 380); ctx.lineTo(760, 540); ctx.closePath(); ctx.fill();
  ink(ctx, 60, 210, 260, 200, "#5d3d27");           // shed
  ink(ctx, 40, 180, 300, 34, "#33241a");
  ink(ctx, 250, 300, 56, 110, "#37455e");           // lighthouse door far path end
  for (const bx of [700, 790, 120]) blob(ctx, bx, 360, 52, "#274e2d"); // bushes
  if (!flags.misoFound) {                           // eyes in the bush
    ctx.fillStyle = "#7bf28a";
    ctx.beginPath(); ctx.arc(782, 348, 6, 0, 7); ctx.arc(806, 348, 6, 0, 7); ctx.fill();
  }
  if (!flags.shellTaken) {                          // pearl shell glint
    blob(ctx, 505, 452, 13, "#f7e8f0");
    ctx.strokeStyle = "#d48bb0"; ctx.beginPath(); ctx.arc(505, 452, 7, 0, 7); ctx.stroke();
  }
  blob(ctx, 150, 300, 20, "#e07a3f");               // pumpkins by the shed
  blob(ctx, 185, 312, 14, "#e07a3f");
}

function dock(ctx, flags) {
  sky(ctx, "#16233f", "#33526b");
  stars(ctx, 21); moon(ctx, 90, 66);
  ink(ctx, 0, 360, 960, 60, "#6b4a2f");             // pier boards
  ink(ctx, 0, 420, 960, 120, "#1d3550");            // sea
  ctx.strokeStyle = "#9fd8e8"; ctx.lineWidth = 3;
  for (let i = 0; i < 6; i++) { ctx.beginPath(); ctx.moveTo(60 + i * 150, 452 + (i % 3) * 22); ctx.lineTo(130 + i * 150, 452 + (i % 3) * 22); ctx.stroke(); }
  ink(ctx, 560, 240, 240, 130, "#274b63");          // boat hull
  ctx.fillStyle = "#f3e5c3"; ctx.fillRect(660, 150, 10, 95); // mast
  ctx.beginPath(); ctx.moveTo(670, 155); ctx.lineTo(730, 235); ctx.lineTo(670, 235); ctx.closePath(); ctx.fillStyle = "#e8e3d5"; ctx.fill(); ctx.stroke();
  ink(ctx, 120, 300, 90, 62, "#8a6a45");            // crate
  ctx.beginPath(); ctx.moveTo(120, 300); ctx.lineTo(210, 362); ctx.moveTo(210, 300); ctx.lineTo(120, 362); ctx.stroke();
  // Bram the fisher: coat, hat, lantern
  ink(ctx, 400, 238, 66, 118, "#b03a2e");
  blob(ctx, 433, 214, 24, "#e8b08a");
  ink(ctx, 398, 182, 70, 14, "#264653");
  blob(ctx, 486, 300, 12, "#ffd166");
}

function tower(ctx, flags) {
  sky(ctx, "#141c33", "#2c3e63");
  stars(ctx, 42); stormClouds(ctx, 6);
  ink(ctx, 0, 430, 960, 110, "#3b3b4f");            // rock floor
  ink(ctx, 330, 90, 300, 350, "#596275");           // lamp room wall
  ink(ctx, 360, 120, 240, 190, "#22304d");          // glass
  if (flags.lampLit) {                              // the great beam
    const g = ctx.createLinearGradient(480, 210, 960, 210);
    g.addColorStop(0, "rgba(255,225,140,0.95)"); g.addColorStop(1, "rgba(255,225,140,0.05)");
    ctx.fillStyle = g;
    ctx.beginPath(); ctx.moveTo(480, 210); ctx.lineTo(960, 110); ctx.lineTo(960, 320); ctx.closePath(); ctx.fill();
    blob(ctx, 480, 215, 42, "#ffd166");
  }
  blob(ctx, 480, 215, 30, flags.lampLit ? "#fff3b0" : "#8d99ae"); // lamp
  ink(ctx, 452, 300, 56, 130, "#33241a");           // lamp stand
  ink(ctx, 620, 330, 90, 90, "#4c3421");            // oil store cupboard
  if (flags.won) { ctx.fillStyle = "#ffd166"; ctx.font = "bold 44px Georgia, serif"; ctx.textAlign = "center"; ctx.fillText("THE LAMP IS LIT", 480, 60); }
}

// Mira, keeper's apprentice: yellow raincoat, bobble hat, boots.
// If Miso has joined, he rides on her shoulder.
export function paintMira(ctx, x, y, flags, frame) {
  const bob = Math.sin(frame / 6) * 2;
  ink(ctx, x - 17, y - 74 + bob, 34, 52, "#f4c542");       // coat
  blob(ctx, x, y - 92 + bob, 17, "#e8b08a");               // face
  ink(ctx, x - 18, y - 112 + bob, 36, 12, "#b03a2e");      // hat band
  blob(ctx, x, y - 116 + bob, 7, "#f6ead0");               // bobble
  ctx.fillStyle = "#1d1626";
  ctx.fillRect(x - 14, y - 22, 10, 22); ctx.fillRect(x + 5, y - 22, 10, 22); // boots
  ctx.beginPath(); ctx.arc(x - 6, y - 94 + bob, 2.6, 0, 7); ctx.arc(x + 7, y - 94 + bob, 2.6, 0, 7); ctx.fill();
  if (flags.misoFound) {                                   // Miso on shoulder
    blob(ctx, x + 24, y - 102 + bob, 11, "#5b5b66");
    ctx.fillStyle = "#5b5b66";
    ctx.beginPath(); ctx.moveTo(x + 16, y - 110 + bob); ctx.lineTo(x + 19, y - 122 + bob); ctx.lineTo(x + 23, y - 111 + bob); ctx.closePath(); ctx.fill();
    ctx.beginPath(); ctx.moveTo(x + 26, y - 111 + bob); ctx.lineTo(x + 31, y - 122 + bob); ctx.lineTo(x + 33, y - 109 + bob); ctx.closePath(); ctx.fill();
  }
}

// Little item icons for the inventory strip.
export function paintItemIcon(ctx, id, cx, cy) {
  ctx.save(); ctx.translate(cx, cy);
  ctx.strokeStyle = "#1d1626"; ctx.lineWidth = 2.5;
  if (id === "key") { ctx.strokeStyle = "#e9c46a"; ctx.lineWidth = 4; ctx.beginPath(); ctx.arc(-6, -4, 7, 0, 7); ctx.stroke(); ctx.beginPath(); ctx.moveTo(0, 2); ctx.lineTo(12, 12); ctx.moveTo(8, 8); ctx.lineTo(13, 4); ctx.stroke(); }
  else if (id === "opener") { ctx.fillStyle = "#c0c7ce"; ctx.fillRect(-12, -4, 24, 8); ctx.beginPath(); ctx.arc(12, 0, 6, 0, 7); ctx.fill(); }
  else if (id === "tin" || id === "opentin") { ctx.fillStyle = id === "tin" ? "#a8b6bf" : "#e07a3f"; ctx.fillRect(-11, -9, 22, 18); ctx.strokeRect(-11, -9, 22, 18); ctx.fillStyle = "#f3e5c3"; ctx.fillRect(-11, -3, 22, 6); }
  else if (id === "shell") { ctx.fillStyle = "#f7e8f0"; ctx.beginPath(); ctx.arc(0, 2, 11, Math.PI, 0); ctx.closePath(); ctx.fill(); ctx.stroke(); }
  else if (id === "oil") { ctx.fillStyle = "#7fb069"; ctx.fillRect(-7, -6, 14, 18); ctx.strokeRect(-7, -6, 14, 18); ctx.fillRect(-3, -13, 6, 7); }
  else if (id === "cloth") { ctx.fillStyle = "#a8dadc"; ctx.beginPath(); ctx.moveTo(-12, 6); ctx.lineTo(-4, -10); ctx.lineTo(6, -6); ctx.lineTo(12, 8); ctx.closePath(); ctx.fill(); ctx.stroke(); }
  else if (id === "matches") { ctx.fillStyle = "#e63946"; ctx.fillRect(-11, -8, 22, 16); ctx.strokeRect(-11, -8, 22, 16); ctx.fillStyle = "#fff"; ctx.fillRect(-11, -2, 22, 4); }
  ctx.restore();
}
