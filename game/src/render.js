// Frame composition: the painted room, the people inside it, weather, light,
// and the quiet visual grammar that says which things can be touched.

import { WIDTH, HEIGHT, drawBackground, drawVignette } from './scene.js';
import { drawBackProps, drawFrontProps } from './props.js';
import { drawCook, drawMei, drawOldChen, drawGirl, drawSesame } from './characters.js';

function roundRect(ctx, x, y, w, h, r) {
  const radius = Math.min(r, w / 2, h / 2);
  ctx.beginPath();
  ctx.moveTo(x + radius, y);
  ctx.lineTo(x + w - radius, y);
  ctx.quadraticCurveTo(x + w, y, x + w, y + radius);
  ctx.lineTo(x + w, y + h - radius);
  ctx.quadraticCurveTo(x + w, y + h, x + w - radius, y + h);
  ctx.lineTo(x + radius, y + h);
  ctx.quadraticCurveTo(x, y + h, x, y + h - radius);
  ctx.lineTo(x, y + radius);
  ctx.quadraticCurveTo(x, y, x + radius, y);
  ctx.closePath();
}

function pseudoRandom(index, salt = 0) {
  const value = Math.sin(index * 127.1 + salt * 311.7) * 43758.5453;
  return value - Math.floor(value);
}

function cameraView(camera) {
  const scale = camera?.scale ?? 1;
  const halfW = WIDTH / (2 * scale);
  const halfH = HEIGHT / (2 * scale);
  return {
    scale,
    x: Math.min(WIDTH - halfW, Math.max(halfW, camera?.x ?? WIDTH / 2)),
    y: Math.min(HEIGHT - halfH, Math.max(halfH, camera?.y ?? HEIGHT / 2)),
  };
}

function applyCamera(ctx, camera) {
  const view = cameraView(camera);
  ctx.translate(WIDTH / 2, HEIGHT / 2);
  ctx.scale(view.scale, view.scale);
  ctx.translate(-view.x, -view.y);
}

function worldToScreen(camera, x, y) {
  const view = cameraView(camera);
  return {
    x: WIDTH / 2 + (x - view.x) * view.scale,
    y: HEIGHT / 2 + (y - view.y) * view.scale,
  };
}

export function drawSteam(ctx, time, x = 274, y = 422, count = 28) {
  ctx.save();
  ctx.globalCompositeOperation = 'lighter';
  for (let i = 0; i < count; i += 1) {
    const speed = 0.052 + pseudoRandom(i, 1) * 0.036;
    const phase = ((time * speed + pseudoRandom(i, 2)) % 1 + 1) % 1;
    const drift = Math.sin(time * 1.3 + i * 1.7) * (8 + phase * 22);
    const px = x + (pseudoRandom(i, 3) - 0.5) * 72 + drift;
    const py = y - phase * 178;
    const rx = 22 + pseudoRandom(i, 4) * 38 + phase * 18;
    const ry = 8 + pseudoRandom(i, 5) * 15;
    const alpha = (1 - phase) * (0.09 + pseudoRandom(i, 6) * 0.1);
    const steam = ctx.createRadialGradient(px, py, 1, px, py, rx);
    steam.addColorStop(0, `rgba(244, 239, 230, ${alpha})`);
    steam.addColorStop(0.55, `rgba(244, 239, 230, ${alpha * 0.45})`);
    steam.addColorStop(1, 'rgba(244, 239, 230, 0)');
    ctx.fillStyle = steam;
    ctx.beginPath();
    ctx.ellipse(px, py, rx, ry, Math.sin(i) * 0.12, 0, Math.PI * 2);
    ctx.fill();
  }
  ctx.restore();
}

export function drawRain(ctx, time, { soft = false } = {}) {
  const layers = [
    { count: 72, speed: 510, alpha: 0.14, width: 1.1, length: 14 },
    { count: 48, speed: 760, alpha: 0.2, width: 1.25, length: 22 },
  ];
  ctx.save();
  ctx.lineCap = 'round';
  for (let layer = 0; layer < layers.length; layer += 1) {
    const spec = layers[layer];
    ctx.strokeStyle = `rgba(188, 216, 218, ${spec.alpha * (soft ? 0.46 : 1)})`;
    ctx.lineWidth = spec.width;
    for (let i = 0; i < spec.count; i += 1) {
      const x = pseudoRandom(i + layer * 83, 7) * (WIDTH + 120) - 80;
      const base = pseudoRandom(i + layer * 83, 8) * 520;
      const y = (base + time * spec.speed * (0.4 + layer * 0.25)) % 620 - 40;
      const len = spec.length * (0.7 + pseudoRandom(i, 9) * 0.8);
      ctx.beginPath();
      ctx.moveTo(x, y);
      ctx.lineTo(x - len * 0.22, y + len);
      ctx.stroke();
    }
  }

  // Rain rings on the wet cobbles.
  ctx.strokeStyle = `rgba(159, 190, 195, ${soft ? 0.08 : 0.15})`;
  ctx.lineWidth = 1;
  for (let i = 0; i < 13; i += 1) {
    const phase = (time * 0.38 + pseudoRandom(i, 11)) % 1;
    const x = 140 + pseudoRandom(i, 12) * 1020;
    const y = 405 + pseudoRandom(i, 13) * 95;
    const r = 2 + phase * 11;
    ctx.globalAlpha = (1 - phase) * 0.7;
    ctx.beginPath();
    ctx.ellipse(x, y, r, r * 0.28, 0, 0, Math.PI * 2);
    ctx.stroke();
  }
  ctx.restore();
}

export function drawLightPools(ctx, time, { soft = false } = {}) {
  const pulse = 0.92 + Math.sin(time * 1.25) * 0.04;
  ctx.save();
  ctx.globalCompositeOperation = 'screen';
  for (const light of [
    { x: 363, y: 347, r: 205, color: '255, 189, 106', strength: 0.35 },
    { x: 923, y: 348, r: 224, color: '255, 179, 92', strength: 0.31 },
    { x: 1086, y: 124, r: 130, color: '255, 221, 164', strength: 0.14 },
  ]) {
    const glow = ctx.createRadialGradient(light.x, light.y, 2, light.x, light.y, light.r);
    const warm = light.strength * pulse * (soft ? 0.72 : 1);
    glow.addColorStop(0, `rgba(${light.color}, ${warm})`);
    glow.addColorStop(0.28, `rgba(${light.color}, ${warm * 0.42})`);
    glow.addColorStop(1, `rgba(${light.color}, 0)`);
    ctx.fillStyle = glow;
    ctx.fillRect(light.x - light.r, light.y - light.r, light.r * 2, light.r * 2);
  }

  // Pool of warm light over the waiting stool.
  const customerLight = ctx.createRadialGradient(884, 380, 10, 884, 380, 230);
  customerLight.addColorStop(0, `rgba(255, 189, 106, ${soft ? 0.09 : 0.12})`);
  customerLight.addColorStop(1, 'rgba(255, 189, 106, 0)');
  ctx.fillStyle = customerLight;
  ctx.fillRect(620, 155, 520, 420);
  ctx.restore();
}

export function drawHotspots(ctx, state, hotspots, time, camera = state.camera) {
  const emphasis = state.shotEmphasis.length > 0
    ? new Set(state.shotEmphasis)
    : new Set(
      hotspots
        .filter((spot) => spot.primary)
        .slice(0, 4)
        .map((spot) => spot.id),
    );
  const pulse = 0.5 + Math.sin(time * (Math.PI * 2 / 1.6)) * 0.14;
  const placedLabels = [];

  for (const spot of hotspots) {
    if (!spot.visible || spot.ui) continue;
    const topLeft = worldToScreen(camera, spot.x, spot.y);
    const bottomRight = worldToScreen(camera, spot.x + spot.w, spot.y + spot.h);
    const rect = {
      x: Math.min(topLeft.x, bottomRight.x),
      y: Math.min(topLeft.y, bottomRight.y),
      w: Math.abs(bottomRight.x - topLeft.x),
      h: Math.abs(bottomRight.y - topLeft.y),
    };
    if (rect.x + rect.w < -20 || rect.x > WIDTH + 20
      || rect.y + rect.h < -20 || rect.y > HEIGHT + 20) continue;
    const isEmphasis = emphasis.has(spot.id);
    const hovered = state.hoverId === spot.id;
    ctx.save();
    if (isEmphasis || hovered) {
      ctx.globalAlpha = hovered ? 0.22 : 0.055;
      ctx.fillStyle = '#ffbd6a';
      roundRect(ctx, rect.x, rect.y, rect.w, rect.h, Math.min(18, rect.h * 0.18));
      ctx.fill();
      ctx.globalAlpha = hovered ? 0.78 : pulse;
      ctx.strokeStyle = '#ffca82';
      ctx.lineWidth = hovered ? 2.7 : 2;
      roundRect(ctx, rect.x, rect.y, rect.w, rect.h, Math.min(18, rect.h * 0.18));
      ctx.stroke();
    } else {
      ctx.globalAlpha = 0.18 + pulse * 0.1;
      ctx.strokeStyle = '#ffca82';
      ctx.lineWidth = 1.5;
      roundRect(ctx, rect.x, rect.y, rect.w, rect.h, Math.min(18, rect.h * 0.18));
      ctx.stroke();
    }
    const marker = worldToScreen(
      camera,
      spot.markerX ?? spot.x + spot.w / 2,
      spot.markerY ?? spot.y + 6,
    );
    const dx = marker.x;
    const dy = marker.y;
    ctx.translate(dx, dy);
    ctx.rotate(Math.PI / 4);
    ctx.fillStyle = isEmphasis ? 'rgba(255, 202, 130, 0.88)' : 'rgba(255, 202, 130, 0.42)';
    ctx.fillRect(-3.1, -3.1, 6.2, 6.2);
    ctx.strokeStyle = 'rgba(44, 27, 18, 0.65)';
    ctx.lineWidth = 1;
    ctx.strokeRect(-3.1, -3.1, 6.2, 6.2);
    ctx.restore();
    if (isEmphasis && !hovered) {
      drawHotspotLabel(ctx, { ...spot, ...rect }, placedLabels);
    }
  }
}

const INVENTORY_LEFT = 1240 - (56 * 4 + 10 * 3);
const INVENTORY_TOP = 501;

function labelsOverlap(a, b) {
  return a.x < b.x + b.w && a.x + a.w > b.x && a.y < b.y + b.h && a.y + a.h > b.y;
}

function drawHotspotLabel(ctx, spot, placed) {
  const text = spot.label;
  if (!text) return;
  ctx.save();
  ctx.font = '13px Georgia, serif';
  const width = Math.min(280, Math.ceil(ctx.measureText(text).width) + 16);
  const height = 22;
  const x = Math.max(8, Math.min(WIDTH - width - 8, spot.x + spot.w / 2 - width / 2));
  let baseY = Math.min(HEIGHT - 158, spot.y + spot.h - 30);
  if (x + width > INVENTORY_LEFT - 8 && baseY + height > INVENTORY_TOP) {
    baseY = Math.min(baseY, INVENTORY_TOP - height - 2);
  }
  const candidates = [baseY, baseY - 26, baseY + 26, baseY - 52, baseY + 52];
  let y = baseY;
  for (const candidate of candidates) {
    const clamped = Math.max(8, Math.min(HEIGHT - 158, candidate));
    const rect = { x, y: clamped, w: width, h: height };
    if (!placed.some((other) => labelsOverlap(rect, other))) {
      y = clamped;
      break;
    }
  }
  placed.push({ x, y, w: width, h: height });

  ctx.globalAlpha = 0.9;
  ctx.fillStyle = 'rgba(14, 10, 8, 0.82)';
  roundRect(ctx, x, y, width, height, 6);
  ctx.fill();
  ctx.strokeStyle = 'rgba(255, 202, 130, 0.42)';
  ctx.lineWidth = 1;
  roundRect(ctx, x, y, width, height, 6);
  ctx.stroke();
  ctx.fillStyle = '#f4efe6';
  ctx.textAlign = 'center';
  ctx.textBaseline = 'middle';
  ctx.fillText(text, x + width / 2, y + height / 2 + 1);
  ctx.restore();
}

function drawWetCounterGlints(ctx, time) {
  ctx.save();
  ctx.globalCompositeOperation = 'screen';
  ctx.globalAlpha = 0.12 + Math.sin(time * 0.6) * 0.02;
  ctx.fillStyle = '#e7c082';
  for (let i = 0; i < 8; i += 1) {
    ctx.fillRect(98 + i * 145, 512 + (i % 3) * 2, 34 + (i % 4) * 16, 1.2);
  }
  ctx.restore();
}

function drawBrushGrain(ctx, time) {
  ctx.save();
  for (let i = 0; i < 720; i += 1) {
    const x = pseudoRandom(i, 21) * WIDTH;
    const y = pseudoRandom(i, 22) * HEIGHT;
    const warm = y > 285;
    ctx.globalAlpha = 0.018 + pseudoRandom(i, 23) * 0.022;
    ctx.fillStyle = warm
      ? (pseudoRandom(i, 24) > 0.42 ? '#f0c080' : '#160b08')
      : (pseudoRandom(i, 25) > 0.44 ? '#a7c2c1' : '#030b10');
    const wobble = Math.sin(time * 0.2 + i) * 0.08;
    ctx.beginPath();
    ctx.ellipse(
      x,
      y,
      0.8 + pseudoRandom(i, 26) * 8,
      0.5 + pseudoRandom(i, 27) * 2.1,
      wobble,
      0,
      Math.PI * 2,
    );
    ctx.fill();
  }
  ctx.restore();
}

function drawEndingLight(ctx) {
  const warm = ctx.createRadialGradient(670, 370, 20, 670, 370, 560);
  warm.addColorStop(0, 'rgba(255, 202, 130, 0.11)');
  warm.addColorStop(0.58, 'rgba(154, 95, 54, 0.06)');
  warm.addColorStop(1, 'rgba(9, 19, 22, 0.1)');
  ctx.fillStyle = warm;
  ctx.fillRect(0, 0, WIDTH, HEIGHT);
}

export function drawWorld(ctx, state, background, hotspots, time) {
  ctx.save();
  applyCamera(ctx, state.camera);
  drawBackground(ctx, background);
  drawBackProps(ctx, state, time);

  // People sit behind the counter. The clip keeps their lower bodies out of the
  // solid wood, while shoulders and faces remain in the warm room.
  ctx.save();
  ctx.beginPath();
  ctx.rect(0, 0, WIDTH, 485);
  ctx.clip();
  drawCook(ctx, state, time);
  drawMei(ctx, state, time);
  drawOldChen(ctx, state, time);
  drawGirl(ctx, state, time);
  ctx.restore();

  drawFrontProps(ctx, state, time);
  drawWetCounterGlints(ctx, time);

  const sesameOnCounter = state.shotMode === 'ending' || state.flags.endingSeen || (state.flags.girlServed && state.mode === 'ending');
  if (sesameOnCounter) {
    drawSesame(ctx, 766, 476, 0.9, time, state, { onCounter: true });
  } else {
    drawSesame(ctx, 930, 520, 0.62, time, state);
  }

  drawSteam(ctx, time, 274, 422, 28);
  drawLightPools(ctx, time, { soft: state.rainSoft });
  drawRain(ctx, time, { soft: state.rainSoft });
  drawBrushGrain(ctx, time);
  if (state.rainSoft || state.shotMode === 'ending') drawEndingLight(ctx);
  ctx.restore();

  drawVignette(ctx, state.rainSoft ? 0.74 : 1);
  drawHotspots(ctx, state, hotspots, time, state.camera);
}
