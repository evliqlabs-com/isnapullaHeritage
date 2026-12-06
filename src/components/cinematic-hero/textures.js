import * as THREE from "three";

const TAU = Math.PI * 2;

function makeCanvas(w, h = w) {
  const canvas = document.createElement("canvas");
  canvas.width = w;
  canvas.height = h;
  return canvas;
}

function toTexture(canvas, { aniso = 4, repeat = true, srgb = true } = {}) {
  const texture = new THREE.CanvasTexture(canvas);
  texture.colorSpace = srgb ? THREE.SRGBColorSpace : THREE.NoColorSpace;
  if (repeat) {
    texture.wrapS = THREE.RepeatWrapping;
    texture.wrapT = THREE.RepeatWrapping;
  }
  texture.anisotropy = aniso;
  return texture;
}

function speckle(ctx, size, rng, count, dark = 0.1, light = 0.06) {
  for (let i = 0; i < count; i++) {
    const x = rng() * size;
    const y = rng() * size;
    const r = 0.6 + rng() * 1.8;
    ctx.fillStyle =
      rng() < 0.55
        ? `rgba(0,0,0,${dark * rng()})`
        : `rgba(255,236,205,${light * rng()})`;
    ctx.fillRect(x, y, r, r);
  }
}

function blotches(ctx, size, rng, count, minR, maxR) {
  for (let i = 0; i < count; i++) {
    const x = rng() * size;
    const y = rng() * size;
    const r = minR + rng() * (maxR - minR);
    const g = ctx.createRadialGradient(x, y, 0, x, y, r);
    g.addColorStop(0, rng() < 0.5 ? "rgba(0,0,0,0.07)" : "rgba(255,230,190,0.05)");
    g.addColorStop(1, "rgba(0,0,0,0)");
    ctx.fillStyle = g;
    ctx.fillRect(x - r, y - r, r * 2, r * 2);
  }
}

/** Warm sandstone ashlar with mortar joints + a matching bump map. */
export function makeStone(rng, size, aniso) {
  const color = makeCanvas(size);
  const bump = makeCanvas(size);
  const ctx = color.getContext("2d");
  const bctx = bump.getContext("2d");
  ctx.fillStyle = "#4a3c2c";
  ctx.fillRect(0, 0, size, size);
  bctx.fillStyle = "#000";
  bctx.fillRect(0, 0, size, size);

  const rows = 11;
  const rowH = size / rows;
  const gap = Math.max(2, size / 220);
  for (let r = 0; r < rows; r++) {
    let x = -rng() * rowH * 2;
    while (x < size) {
      const w = rowH * (1.6 + rng() * 1.5);
      const hue = 30 + rng() * 10;
      const sat = 24 + rng() * 14;
      const lig = 50 + rng() * 16;
      for (const ox of [0, -size]) {
        const bx = x + ox;
        const by = r * rowH;
        const g = ctx.createLinearGradient(0, by, 0, by + rowH);
        g.addColorStop(0, `hsl(${hue},${sat}%,${lig + 5}%)`);
        g.addColorStop(1, `hsl(${hue},${sat}%,${lig - 7}%)`);
        ctx.fillStyle = g;
        ctx.fillRect(bx + gap, by + gap, w - gap * 2, rowH - gap * 2);
        const v = (120 + rng() * 90) | 0;
        bctx.fillStyle = `rgb(${v},${v},${v})`;
        bctx.fillRect(bx + gap, by + gap, w - gap * 2, rowH - gap * 2);
      }
      x += w;
    }
  }
  speckle(ctx, size, rng, size * 5, 0.16, 0.08);
  blotches(ctx, size, rng, 60, 20, 80);
  return {
    map: toTexture(color, { aniso }),
    bump: toTexture(bump, { aniso, srgb: false }),
  };
}

/** Timber grain; `planks` > 0 makes floorboards, `vertical` rotates the grain. */
export function makeWood(rng, size, aniso, { base = [72, 43, 24], planks = 0, vertical = false } = {}) {
  const canvas = makeCanvas(size);
  const ctx = canvas.getContext("2d");
  ctx.save();
  if (vertical) {
    ctx.translate(size, 0);
    ctx.rotate(Math.PI / 2);
  }
  const [r, g, b] = base;
  ctx.fillStyle = `rgb(${r},${g},${b})`;
  ctx.fillRect(0, 0, size, size);

  const count = planks || 1;
  const ph = size / count;
  for (let i = 0; i < count; i++) {
    const k = 0.82 + rng() * 0.36;
    ctx.fillStyle = `rgb(${(r * k) | 0},${(g * k) | 0},${(b * k) | 0})`;
    ctx.fillRect(0, i * ph, size, ph);
    if (planks) {
      const segs = 2 + ((rng() * 2) | 0);
      let sx = (rng() * size) / segs;
      for (let s = 0; s < segs; s++) {
        ctx.fillStyle = "rgba(0,0,0,0.55)";
        ctx.fillRect(sx, i * ph, 2, ph);
        sx += (size / segs) * (0.7 + rng() * 0.6);
      }
      ctx.fillStyle = "rgba(0,0,0,0.6)";
      ctx.fillRect(0, i * ph, size, 2);
    }
  }
  for (let i = 0; i < size * 0.9; i++) {
    const y = rng() * size;
    const amp = 0.6 + rng() * 2.4;
    const phase = rng() * TAU;
    ctx.strokeStyle =
      rng() < 0.7
        ? `rgba(0,0,0,${0.04 + rng() * 0.12})`
        : `rgba(255,220,170,${0.02 + rng() * 0.06})`;
    ctx.lineWidth = 0.5 + rng() * 1.4;
    ctx.beginPath();
    for (let x = 0; x <= size; x += 16) {
      const yy = y + Math.sin(x * 0.02 + phase) * amp;
      if (x === 0) ctx.moveTo(x, yy);
      else ctx.lineTo(x, yy);
    }
    ctx.stroke();
  }
  ctx.restore();
  speckle(ctx, size, rng, size * 1.2, 0.1, 0.04);
  return toTexture(canvas, { aniso });
}

/** Clay roof tiles in offset courses. */
export function makeRoofTiles(rng, size, aniso) {
  const canvas = makeCanvas(size);
  const ctx = canvas.getContext("2d");
  ctx.fillStyle = "#2c1712";
  ctx.fillRect(0, 0, size, size);
  const cols = 12;
  const rows = 12;
  const tw = size / cols;
  const th = size / rows;
  for (let r = 0; r < rows; r++) {
    for (let c = 0; c < cols; c++) {
      const x = c * tw + (r % 2 ? tw / 2 : 0);
      const y = r * th;
      const hue = 12 + rng() * 10;
      const lig = 30 + rng() * 12;
      for (const ox of [0, -size]) {
        const g = ctx.createLinearGradient(0, y, 0, y + th);
        g.addColorStop(0, `hsl(${hue},48%,${lig + 6}%)`);
        g.addColorStop(1, `hsl(${hue},52%,${lig - 8}%)`);
        ctx.fillStyle = g;
        ctx.beginPath();
        ctx.roundRect(x + ox + 2, y + 1, tw - 4, th + 3, [2, 2, tw * 0.45, tw * 0.45]);
        ctx.fill();
        const hl = ctx.createLinearGradient(x + ox, 0, x + ox + tw, 0);
        hl.addColorStop(0, "rgba(0,0,0,0.28)");
        hl.addColorStop(0.5, "rgba(255,210,170,0.14)");
        hl.addColorStop(1, "rgba(0,0,0,0.3)");
        ctx.fillStyle = hl;
        ctx.fillRect(x + ox + 2, y + 1, tw - 4, th);
      }
    }
  }
  speckle(ctx, size, rng, size * 3, 0.18, 0.05);
  return toTexture(canvas, { aniso });
}

export function makePaving(rng, size, aniso) {
  const canvas = makeCanvas(size);
  const ctx = canvas.getContext("2d");
  ctx.fillStyle = "#24201d";
  ctx.fillRect(0, 0, size, size);
  const cells = 4;
  const cs = size / cells;
  for (let y = 0; y < cells; y++) {
    for (let x = 0; x < cells; x++) {
      ctx.fillStyle = `hsl(${28 + rng() * 10},${6 + rng() * 8}%,${33 + rng() * 11}%)`;
      ctx.fillRect(x * cs + 2, y * cs + 2, cs - 4, cs - 4);
    }
  }
  speckle(ctx, size, rng, size * 6, 0.2, 0.07);
  blotches(ctx, size, rng, 40, 30, 110);
  return toTexture(canvas, { aniso });
}

export function makeGround(rng, size, aniso) {
  const canvas = makeCanvas(size);
  const ctx = canvas.getContext("2d");
  ctx.fillStyle = "#18211a";
  ctx.fillRect(0, 0, size, size);
  for (let i = 0; i < size * 14; i++) {
    const x = rng() * size;
    const y = rng() * size;
    const h = 95 + rng() * 25;
    ctx.fillStyle = `hsla(${h},${28 + rng() * 18}%,${12 + rng() * 14}%,0.55)`;
    ctx.fillRect(x, y, 1 + rng() * 2, 2 + rng() * 5);
  }
  speckle(ctx, size, rng, size * 3, 0.2, 0.03);
  return toTexture(canvas, { aniso });
}

export function makePlaster(rng, size, aniso) {
  const canvas = makeCanvas(size);
  const ctx = canvas.getContext("2d");
  ctx.fillStyle = "#c9b28b";
  ctx.fillRect(0, 0, size, size);
  blotches(ctx, size, rng, 90, 30, 120);
  speckle(ctx, size, rng, size * 2, 0.08, 0.05);
  return toTexture(canvas, { aniso });
}

export function makeTrunk(rng, aniso) {
  const w = 128;
  const h = 256;
  const canvas = makeCanvas(w, h);
  const ctx = canvas.getContext("2d");
  ctx.fillStyle = "#5a4936";
  ctx.fillRect(0, 0, w, h);
  for (let y = 0; y < h; y += 11) {
    ctx.fillStyle = "rgba(0,0,0,0.38)";
    ctx.fillRect(0, y, w, 2.5);
    ctx.fillStyle = "rgba(255,225,180,0.08)";
    ctx.fillRect(0, y + 3, w, 2);
  }
  for (let i = 0; i < 160; i++) {
    ctx.fillStyle = `rgba(0,0,0,${0.04 + rng() * 0.12})`;
    ctx.fillRect(rng() * w, 0, 1 + rng() * 2, h);
  }
  return toTexture(canvas, { aniso });
}

/** Leafy canopy colour used by shrubs and the distant tree line. */
export function makeFoliage(rng, size, aniso) {
  const canvas = makeCanvas(size);
  const ctx = canvas.getContext("2d");
  ctx.fillStyle = "#1f3320";
  ctx.fillRect(0, 0, size, size);
  for (let i = 0; i < size * 5; i++) {
    const x = rng() * size;
    const y = rng() * size;
    const h = 90 + rng() * 40;
    ctx.fillStyle = `hsla(${h},${30 + rng() * 25}%,${12 + rng() * 26}%,0.8)`;
    ctx.beginPath();
    ctx.ellipse(x, y, 2 + rng() * 5, 1 + rng() * 2.5, rng() * TAU, 0, TAU);
    ctx.fill();
  }
  return toTexture(canvas, { aniso });
}

/** Pinnate palm frond on a transparent background (used with alphaTest). */
export function makeFrond(rng, aniso) {
  const w = 256;
  const h = 512;
  const canvas = makeCanvas(w, h);
  const ctx = canvas.getContext("2d");
  const bx = w / 2;
  const by = h - 6;
  const rib = (t) => {
    const x = bx + 14 * t * t * 6 - 8 * t;
    const y = by - t * (h - 30);
    return [x, y];
  };
  const leaflets = 38;
  for (let i = 0; i < leaflets; i++) {
    const t = 0.06 + (i / leaflets) * 0.94;
    const [rx, ry] = rib(t);
    const len = 118 * (1 - t * 0.78) * (0.62 + 0.38 * Math.sin(Math.PI * Math.min(1, t * 1.5)));
    for (const side of [-1, 1]) {
      const spread = 0.95 - t * 0.35 + (rng() - 0.5) * 0.12;
      const ex = rx + side * Math.sin(spread) * len;
      const ey = ry - Math.cos(spread) * len * 0.55 + len * 0.35;
      const g = ctx.createLinearGradient(rx, ry, ex, ey);
      const hue = 98 + rng() * 22;
      g.addColorStop(0, `hsl(${hue},48%,16%)`);
      g.addColorStop(1, `hsl(${hue},52%,${28 + rng() * 10}%)`);
      ctx.strokeStyle = g;
      ctx.lineWidth = 5.4 - t * 3;
      ctx.lineCap = "round";
      ctx.beginPath();
      ctx.moveTo(rx, ry);
      ctx.quadraticCurveTo(rx + side * len * 0.55, ry - len * 0.1, ex, ey);
      ctx.stroke();
    }
  }
  ctx.strokeStyle = "#2c4a1c";
  ctx.lineWidth = 5;
  ctx.beginPath();
  for (let i = 0; i <= 24; i++) {
    const [x, y] = rib(i / 24);
    if (i === 0) ctx.moveTo(x, y);
    else ctx.lineTo(x, y);
  }
  ctx.stroke();
  return toTexture(canvas, { aniso, repeat: false });
}

export function makeSky() {
  const canvas = makeCanvas(8, 512);
  const ctx = canvas.getContext("2d");
  const g = ctx.createLinearGradient(0, 0, 0, 512);
  g.addColorStop(0, "#090b10");
  g.addColorStop(0.38, "#141a26");
  g.addColorStop(0.6, "#2a2a33");
  g.addColorStop(0.74, "#5a3d2c");
  g.addColorStop(0.8, "#8a5a33");
  g.addColorStop(0.84, "#3a2a22");
  g.addColorStop(1, "#14110f");
  ctx.fillStyle = g;
  ctx.fillRect(0, 0, 8, 512);
  const texture = toTexture(canvas, { repeat: false });
  texture.minFilter = THREE.LinearFilter;
  return texture;
}

export function makeGlow() {
  const canvas = makeCanvas(256);
  const ctx = canvas.getContext("2d");
  const g = ctx.createRadialGradient(128, 150, 6, 128, 128, 170);
  g.addColorStop(0, "#ffd9a0");
  g.addColorStop(0.45, "#ee9a45");
  g.addColorStop(1, "#6a3512");
  ctx.fillStyle = g;
  ctx.fillRect(0, 0, 256, 256);
  return toTexture(canvas, { repeat: false });
}

/**
 * Restaurant signage. Two canvases: the lit board and a matching emissive map
 * so only the lettering and border glow. Re-drawn once web fonts are ready.
 */
export function makeSign(aniso) {
  const W = 2048;
  const H = 512;
  const color = makeCanvas(W, H);
  const glow = makeCanvas(W, H);
  const map = toTexture(color, { aniso, repeat: false });
  const emissive = toTexture(glow, { aniso, repeat: false });

  function paint(ctx, lit, serif, sans) {
    ctx.clearRect(0, 0, W, H);
    if (lit) {
      ctx.fillStyle = "#000";
      ctx.fillRect(0, 0, W, H);
    } else {
      const g = ctx.createLinearGradient(0, 0, 0, H);
      g.addColorStop(0, "#2b1c11");
      g.addColorStop(1, "#190f09");
      ctx.fillStyle = g;
      ctx.fillRect(0, 0, W, H);
    }
    ctx.strokeStyle = lit ? "#c67a22" : "#b88a3e";
    ctx.lineWidth = 8;
    ctx.strokeRect(28, 28, W - 56, H - 56);
    ctx.lineWidth = 2;
    ctx.strokeRect(54, 54, W - 108, H - 108);

    ctx.textAlign = "center";
    ctx.textBaseline = "middle";
    const title = "ISNAPULLA HERITAGE";
    const target = 1540;
    let px = 120;
    ctx.letterSpacing = "12px";
    ctx.font = `600 ${px}px ${serif}`;
    const measured = ctx.measureText(title).width;
    px = Math.floor((px * target) / measured);
    ctx.font = `600 ${px}px ${serif}`;
    if (lit) {
      ctx.fillStyle = "#ffa84a";
    } else {
      const g = ctx.createLinearGradient(0, H * 0.25, 0, H * 0.6);
      g.addColorStop(0, "#f6dfa6");
      g.addColorStop(1, "#c9984a");
      ctx.fillStyle = g;
    }
    ctx.fillText(title, W / 2 + 6, H * 0.4);

    ctx.letterSpacing = "20px";
    ctx.font = `500 58px ${sans}`;
    ctx.fillStyle = lit ? "#e68a2e" : "#d8c08c";
    ctx.fillText("FAMILY RESTAURANT", W / 2 + 10, H * 0.73);

    ctx.fillStyle = lit ? "#c67a22" : "#b88a3e";
    for (const dx of [-560, 560]) {
      ctx.beginPath();
      ctx.moveTo(W / 2 + dx - 14, H * 0.73);
      ctx.lineTo(W / 2 + dx, H * 0.73 - 14);
      ctx.lineTo(W / 2 + dx + 14, H * 0.73);
      ctx.lineTo(W / 2 + dx, H * 0.73 + 14);
      ctx.closePath();
      ctx.fill();
    }
  }

  function redraw(serif, sans) {
    paint(color.getContext("2d"), false, serif, sans);
    paint(glow.getContext("2d"), true, serif, sans);
    map.needsUpdate = true;
    emissive.needsUpdate = true;
  }

  redraw("system-ui, -apple-system, 'Segoe UI', sans-serif", "system-ui, -apple-system, 'Segoe UI', sans-serif");
  return { map, emissive, redraw };
}
