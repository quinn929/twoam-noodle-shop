// Paint the empty stall once. Everything living (rain, steam, people, the cat)
// is composed over this offscreen painting by render.js.

export const WIDTH = 1280;
export const HEIGHT = 720;

function seededRandom(seed) {
  let value = seed >>> 0;
  return () => {
    value = (value * 1664525 + 1013904223) >>> 0;
    return value / 4294967296;
  };
}

function roundedRect(ctx, x, y, w, h, r) {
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

function fillPolygon(ctx, points, fill) {
  ctx.beginPath();
  ctx.moveTo(points[0][0], points[0][1]);
  for (let i = 1; i < points.length; i += 1) {
    ctx.lineTo(points[i][0], points[i][1]);
  }
  ctx.closePath();
  ctx.fillStyle = fill;
  ctx.fill();
}

function brushLine(ctx, x1, y1, x2, y2, width, color, alpha = 1) {
  ctx.save();
  ctx.globalAlpha = alpha;
  ctx.strokeStyle = color;
  ctx.lineWidth = width;
  ctx.lineCap = 'round';
  ctx.beginPath();
  ctx.moveTo(x1, y1);
  ctx.quadraticCurveTo((x1 + x2) / 2, (y1 + y2) / 2 + (x1 % 7) - 3, x2, y2);
  ctx.stroke();
  ctx.restore();
}

export function drawAlley(ctx, random) {
  const sky = ctx.createLinearGradient(0, 0, 0, 445);
  sky.addColorStop(0, '#071117');
  sky.addColorStop(0.5, '#0d2028');
  sky.addColorStop(1, '#17333b');
  ctx.fillStyle = sky;
  ctx.fillRect(0, 0, WIDTH, 470);

  // Distant tenements on both sides of the alley.
  fillPolygon(ctx, [[0, 0], [196, 0], [214, 468], [0, 468]], '#0a171e');
  fillPolygon(ctx, [[1084, 0], [1280, 0], [1280, 466], [1068, 466]], '#0b1a21');
  ctx.fillStyle = 'rgba(2, 8, 11, 0.45)';
  for (let row = 0; row < 8; row += 1) {
    for (let col = 0; col < 3; col += 1) {
      const x = 58 + col * 53;
      const y = 48 + row * 47;
      ctx.fillRect(x, y, 20, 27);
    }
    for (let col = 0; col < 2; col += 1) {
      const x = 1129 + col * 58;
      const y = 45 + row * 49;
      ctx.fillRect(x, y, 19, 25);
    }
  }
  ctx.fillStyle = 'rgba(255, 189, 106, 0.17)';
  ctx.fillRect(64, 141, 12, 18);
  ctx.fillRect(118, 329, 10, 15);
  ctx.fillRect(1147, 190, 11, 17);

  // The alley mouth and its wet, descending perspective.
  ctx.beginPath();
  ctx.moveTo(201, 188);
  ctx.lineTo(1082, 188);
  ctx.lineTo(1007, 476);
  ctx.lineTo(277, 476);
  ctx.closePath();
  const alley = ctx.createLinearGradient(0, 188, 0, 478);
  alley.addColorStop(0, '#10242c');
  alley.addColorStop(0.55, '#16303a');
  alley.addColorStop(1, '#0b1c23');
  ctx.fillStyle = alley;
  ctx.fill();

  // Service doors and shuttered windows behind the stall.
  ctx.fillStyle = 'rgba(7, 16, 20, 0.8)';
  ctx.fillRect(327, 242, 116, 227);
  ctx.fillRect(845, 239, 127, 230);
  ctx.strokeStyle = 'rgba(105, 138, 143, 0.15)';
  ctx.lineWidth = 2;
  for (let y = 255; y < 420; y += 18) {
    ctx.beginPath();
    ctx.moveTo(333, y);
    ctx.lineTo(437, y);
    ctx.stroke();
  }
  ctx.strokeStyle = 'rgba(255, 189, 106, 0.11)';
  ctx.strokeRect(862, 255, 94, 147);
  ctx.beginPath();
  ctx.moveTo(909, 255);
  ctx.lineTo(909, 402);
  ctx.stroke();

  // Street lamp with a small, far halo.
  const lampX = 1086;
  const lampY = 124;
  ctx.strokeStyle = '#0d1619';
  ctx.lineWidth = 8;
  ctx.beginPath();
  ctx.moveTo(1099, 230);
  ctx.lineTo(1090, 126);
  ctx.lineTo(1083, 119);
  ctx.stroke();
  const halo = ctx.createRadialGradient(lampX, lampY, 2, lampX, lampY, 108);
  halo.addColorStop(0, 'rgba(255, 224, 166, 0.55)');
  halo.addColorStop(0.2, 'rgba(255, 196, 112, 0.22)');
  halo.addColorStop(1, 'rgba(255, 196, 112, 0)');
  ctx.fillStyle = halo;
  ctx.fillRect(966, 5, 240, 240);
  ctx.fillStyle = '#ffd594';
  ctx.beginPath();
  ctx.ellipse(lampX, lampY, 10, 14, 0.1, 0, Math.PI * 2);
  ctx.fill();
  ctx.fillStyle = 'rgba(255, 242, 205, 0.95)';
  ctx.beginPath();
  ctx.ellipse(lampX - 2, lampY - 2, 4, 7, 0.1, 0, Math.PI * 2);
  ctx.fill();

  // Bicycle, leaning into the blue wall.
  drawBicycle(ctx, 132, 318);

  // Wet cobblestones: bands, seams, puddles, and long vertical light.
  const ground = ctx.createLinearGradient(0, 365, 0, 505);
  ground.addColorStop(0, 'rgba(20, 50, 58, 0.8)');
  ground.addColorStop(1, 'rgba(5, 15, 19, 0.96)');
  ctx.fillStyle = ground;
  ctx.beginPath();
  ctx.moveTo(205, 364);
  ctx.lineTo(1075, 364);
  ctx.lineTo(1187, 510);
  ctx.lineTo(92, 510);
  ctx.closePath();
  ctx.fill();

  ctx.save();
  ctx.strokeStyle = 'rgba(104, 135, 139, 0.13)';
  ctx.lineWidth = 2;
  const stoneRows = [384, 409, 438, 470, 501];
  for (const y of stoneRows) {
    ctx.beginPath();
    ctx.moveTo(132, y);
    ctx.lineTo(1150, y + ((y - 384) * 0.04));
    ctx.stroke();
  }
  for (let i = 0; i < 18; i += 1) {
    const x = 144 + i * 61;
    ctx.beginPath();
    ctx.moveTo(x + (i % 2) * 12, 381 + (i % 3) * 8);
    ctx.lineTo(x - 6 + (i % 2) * 8, 505);
    ctx.stroke();
  }
  ctx.restore();

  // Puddles catch the red awning and the two shop bulbs.
  ctx.save();
  ctx.globalCompositeOperation = 'screen';
  for (const puddle of [
    [248, 460, 106, 17],
    [518, 482, 145, 22],
    [934, 478, 116, 18],
    [1125, 432, 62, 12],
  ]) {
    const glow = ctx.createRadialGradient(
      puddle[0], puddle[1], 0,
      puddle[0], puddle[1], puddle[2],
    );
    glow.addColorStop(0, 'rgba(255, 189, 106, 0.12)');
    glow.addColorStop(0.55, 'rgba(143, 47, 39, 0.08)');
    glow.addColorStop(1, 'rgba(255, 189, 106, 0)');
    ctx.fillStyle = glow;
    ctx.beginPath();
    ctx.ellipse(puddle[0], puddle[1], puddle[2], puddle[3], -0.04, 0, Math.PI * 2);
    ctx.fill();
  }
  ctx.restore();

  // Warm vertical reflections under the stall.
  ctx.save();
  ctx.globalAlpha = 0.18;
  ctx.fillStyle = '#ffbd6a';
  ctx.fillRect(356, 443, 8, 61);
  ctx.fillRect(921, 430, 7, 77);
  ctx.fillStyle = '#8f2f27';
  ctx.fillRect(880, 436, 4, 70);
  ctx.restore();

  // Sparse rain haze and distant chimney.
  ctx.fillStyle = 'rgba(75, 110, 119, 0.14)';
  for (let i = 0; i < 38; i += 1) {
    const x = 250 + random() * 760;
    const y = 105 + random() * 240;
    ctx.beginPath();
    ctx.ellipse(x, y, 28 + random() * 48, 2 + random() * 4, -0.1, 0, Math.PI * 2);
    ctx.fill();
  }
}

function drawBicycle(ctx, x, y) {
  ctx.save();
  ctx.translate(x, y);
  ctx.strokeStyle = 'rgba(6, 13, 16, 0.9)';
  ctx.lineWidth = 5;
  ctx.lineCap = 'round';
  ctx.beginPath();
  ctx.arc(0, 0, 33, 0, Math.PI * 2);
  ctx.stroke();
  ctx.beginPath();
  ctx.arc(92, 0, 33, 0, Math.PI * 2);
  ctx.stroke();
  ctx.beginPath();
  ctx.moveTo(0, 0);
  ctx.lineTo(31, -32);
  ctx.lineTo(59, -31);
  ctx.lineTo(92, 0);
  ctx.lineTo(48, 0);
  ctx.closePath();
  ctx.stroke();
  ctx.beginPath();
  ctx.moveTo(48, 0);
  ctx.lineTo(35, -52);
  ctx.lineTo(20, -61);
  ctx.stroke();
  ctx.beginPath();
  ctx.moveTo(59, -31);
  ctx.lineTo(64, -62);
  ctx.lineTo(82, -62);
  ctx.stroke();
  ctx.fillStyle = 'rgba(181, 116, 72, 0.32)';
  ctx.fillRect(30, -38, 17, 7);
  ctx.strokeStyle = 'rgba(205, 166, 114, 0.12)';
  ctx.lineWidth = 1.5;
  ctx.beginPath();
  ctx.arc(0, 0, 28, 0.7, 5.2);
  ctx.stroke();
  ctx.beginPath();
  ctx.arc(92, 0, 28, 0.7, 5.2);
  ctx.stroke();
  ctx.restore();
}

export function drawWall(ctx) {
  // Wall behind the stall, with planks and damp bloom.
  const wall = ctx.createLinearGradient(0, 284, 0, 506);
  wall.addColorStop(0, '#2e2019');
  wall.addColorStop(0.4, '#3b281d');
  wall.addColorStop(1, '#231712');
  ctx.fillStyle = wall;
  ctx.beginPath();
  ctx.moveTo(97, 292);
  ctx.lineTo(1180, 292);
  ctx.lineTo(1208, 514);
  ctx.lineTo(70, 514);
  ctx.closePath();
  ctx.fill();

  ctx.save();
  ctx.globalAlpha = 0.22;
  ctx.strokeStyle = '#0d0b09';
  ctx.lineWidth = 2;
  for (let y = 316; y < 500; y += 19) {
    ctx.beginPath();
    ctx.moveTo(91, y);
    ctx.lineTo(1189, y + ((y % 4) - 2));
    ctx.stroke();
  }
  ctx.globalAlpha = 0.12;
  for (let i = 0; i < 28; i += 1) {
    const x = 110 + i * 39;
    ctx.beginPath();
    ctx.moveTo(x, 304);
    ctx.lineTo(x + 7, 502);
    ctx.stroke();
  }
  ctx.restore();

  // Soot above the pot, and the old hand-painted menu.
  const soot = ctx.createRadialGradient(287, 346, 4, 287, 346, 142);
  soot.addColorStop(0, 'rgba(5, 8, 8, 0.42)');
  soot.addColorStop(1, 'rgba(5, 8, 8, 0)');
  ctx.fillStyle = soot;
  ctx.fillRect(122, 236, 340, 264);

  ctx.fillStyle = 'rgba(232, 214, 177, 0.68)';
  ctx.fillRect(438, 318, 112, 129);
  ctx.fillStyle = 'rgba(70, 44, 30, 0.8)';
  ctx.fillRect(443, 323, 102, 119);
  ctx.strokeStyle = 'rgba(239, 220, 184, 0.42)';
  ctx.lineWidth = 1;
  for (let y = 340; y < 424; y += 15) {
    ctx.beginPath();
    ctx.moveTo(454, y);
    ctx.lineTo(533, y + 1);
    ctx.stroke();
  }
  ctx.fillStyle = 'rgba(239, 220, 184, 0.82)';
  ctx.font = '13px "Songti SC", "STSong", Georgia, serif';
  ctx.textAlign = 'center';
  ctx.fillText('牛 肉 面', 494, 343);
  ctx.font = '10px "Songti SC", "STSong", Georgia, serif';
  ctx.fillText('热 汤 · 细 面', 494, 359);
  ctx.textAlign = 'left';

  // Kitchen shelf on the right, where the dry goods live.
  ctx.fillStyle = '#1d130f';
  ctx.fillRect(915, 410, 276, 11);
  ctx.fillStyle = 'rgba(166, 112, 65, 0.26)';
  ctx.fillRect(916, 409, 275, 3);
  ctx.fillStyle = 'rgba(12, 8, 7, 0.7)';
  ctx.fillRect(944, 353, 212, 55);
  ctx.strokeStyle = 'rgba(219, 179, 116, 0.2)';
  ctx.strokeRect(949, 358, 202, 45);

  // Tiny hanging good-luck strip. A worn edge, not a clean rectangle.
  ctx.fillStyle = 'rgba(143, 47, 39, 0.78)';
  fillPolygon(ctx, [[780, 322], [814, 319], [811, 393], [784, 397]], '#74251f');
  ctx.strokeStyle = 'rgba(244, 239, 230, 0.32)';
  ctx.lineWidth = 2;
  ctx.beginPath();
  ctx.moveTo(793, 341);
  ctx.lineTo(800, 370);
  ctx.lineTo(792, 377);
  ctx.stroke();
}

export function drawAwning(ctx) {
  // Support posts.
  ctx.fillStyle = '#1b100c';
  ctx.fillRect(92, 226, 13, 290);
  ctx.fillRect(1171, 226, 14, 290);
  ctx.fillStyle = 'rgba(185, 126, 72, 0.14)';
  ctx.fillRect(95, 228, 3, 278);
  ctx.fillRect(1175, 228, 3, 276);

  // The main red canopy, slightly uneven along the bottom edge.
  const awning = ctx.createLinearGradient(0, 220, 0, 326);
  awning.addColorStop(0, '#7d2923');
  awning.addColorStop(0.62, '#8f2f27');
  awning.addColorStop(1, '#5b211d');
  fillPolygon(ctx, [
    [76, 226], [1200, 218], [1214, 281], [1198, 305],
    [1114, 298], [1022, 309], [921, 300], [820, 311],
    [716, 300], [611, 310], [509, 300], [407, 310],
    [307, 300], [206, 308], [101, 296], [62, 281],
  ], '#8f2f27');
  ctx.fillStyle = awning;
  ctx.fill();

  // Faded cream stripe and hand-painted stitching.
  ctx.save();
  ctx.globalAlpha = 0.58;
  ctx.fillStyle = '#d9c6a0';
  ctx.beginPath();
  ctx.moveTo(81, 250);
  ctx.lineTo(1202, 242);
  ctx.lineTo(1206, 261);
  ctx.lineTo(84, 270);
  ctx.closePath();
  ctx.fill();
  ctx.restore();
  ctx.save();
  ctx.strokeStyle = 'rgba(244, 239, 230, 0.18)';
  ctx.lineWidth = 1;
  ctx.setLineDash([5, 8]);
  ctx.beginPath();
  ctx.moveTo(86, 281);
  ctx.lineTo(1206, 273);
  ctx.stroke();
  ctx.restore();

  // A dark wooden name board under the awning.
  roundedRect(ctx, 184, 233, 228, 59, 5);
  ctx.fillStyle = '#2d1812';
  ctx.fill();
  ctx.strokeStyle = 'rgba(211, 172, 112, 0.28)';
  ctx.lineWidth = 2;
  ctx.stroke();
  ctx.fillStyle = '#e8d9b9';
  ctx.font = '31px "Songti SC", "STSong", Georgia, serif';
  ctx.textAlign = 'center';
  ctx.fillText('深 夜 面 馆', 298, 272);
  ctx.font = '11px Georgia, serif';
  ctx.fillStyle = 'rgba(232, 217, 185, 0.55)';
  ctx.fillText('TWO A.M. NOODLE SHOP', 298, 286);
  ctx.textAlign = 'left';

  // Hanging bulbs and cords. The halo is drawn again in render.js.
  ctx.strokeStyle = 'rgba(14, 8, 6, 0.92)';
  ctx.lineWidth = 2;
  ctx.beginPath();
  ctx.moveTo(365, 297);
  ctx.quadraticCurveTo(364, 319, 363, 333);
  ctx.stroke();
  ctx.beginPath();
  ctx.moveTo(920, 297);
  ctx.quadraticCurveTo(921, 319, 923, 334);
  ctx.stroke();
  drawBulbShell(ctx, 363, 345, 1);
  drawBulbShell(ctx, 923, 346, 0.92);

  // Scalloped valance shadows.
  ctx.save();
  ctx.globalAlpha = 0.2;
  ctx.fillStyle = '#150a08';
  for (let i = 0; i < 10; i += 1) {
    ctx.beginPath();
    ctx.arc(125 + i * 116, 303, 55, 0, Math.PI);
    ctx.fill();
  }
  ctx.restore();
}

function drawBulbShell(ctx, x, y, scale = 1) {
  ctx.save();
  ctx.translate(x, y);
  ctx.scale(scale, scale);
  ctx.fillStyle = 'rgba(28, 16, 10, 0.7)';
  ctx.beginPath();
  ctx.arc(0, -15, 7, Math.PI, 0);
  ctx.lineTo(6, -12);
  ctx.closePath();
  ctx.fill();
  const bulb = ctx.createRadialGradient(-2, -1, 1, 0, 0, 20);
  bulb.addColorStop(0, 'rgba(255, 248, 216, 1)');
  bulb.addColorStop(0.35, 'rgba(255, 189, 106, 0.98)');
  bulb.addColorStop(1, 'rgba(255, 137, 52, 0)');
  ctx.fillStyle = bulb;
  ctx.beginPath();
  ctx.ellipse(0, 0, 15, 19, 0, 0, Math.PI * 2);
  ctx.fill();
  ctx.fillStyle = '#fff2ca';
  ctx.beginPath();
  ctx.ellipse(-2, -3, 3.5, 5.5, 0, 0, Math.PI * 2);
  ctx.fill();
  ctx.restore();
}

export function drawCounter(ctx) {
  // Deep counter face first, then the thick worn top.
  const face = ctx.createLinearGradient(0, 540, 0, 720);
  face.addColorStop(0, '#4a2d1f');
  face.addColorStop(0.42, '#3b2419');
  face.addColorStop(1, '#1a0f0c');
  ctx.fillStyle = face;
  ctx.beginPath();
  ctx.moveTo(49, 532);
  ctx.lineTo(1228, 525);
  ctx.lineTo(1254, 720);
  ctx.lineTo(20, 720);
  ctx.closePath();
  ctx.fill();

  ctx.save();
  ctx.globalAlpha = 0.32;
  ctx.strokeStyle = '#160c09';
  ctx.lineWidth = 3;
  for (let x = 112; x < 1205; x += 74) {
    ctx.beginPath();
    ctx.moveTo(x, 552);
    ctx.lineTo(x - 8 + (x % 19), 720);
    ctx.stroke();
  }
  ctx.globalAlpha = 0.16;
  ctx.strokeStyle = '#b37a4b';
  ctx.lineWidth = 1.5;
  for (let y = 580; y < 710; y += 28) {
    ctx.beginPath();
    ctx.moveTo(54, y);
    ctx.lineTo(1222, y - 5);
    ctx.stroke();
  }
  ctx.restore();

  // Chipped front lip and the top slab.
  fillPolygon(ctx, [
    [38, 505], [65, 489], [1201, 482], [1242, 501],
    [1233, 535], [1204, 548], [44, 546], [24, 529],
  ], '#2c1b14');
  const top = ctx.createLinearGradient(0, 487, 0, 541);
  top.addColorStop(0, '#744b31');
  top.addColorStop(0.38, '#5a3a26');
  top.addColorStop(1, '#39241a');
  fillPolygon(ctx, [
    [44, 503], [86, 484], [1186, 476], [1235, 498],
    [1225, 522], [1185, 540], [75, 543], [32, 525],
  ], '#5a3a26');
  ctx.fillStyle = top;
  ctx.fill();

  ctx.save();
  ctx.globalAlpha = 0.35;
  ctx.strokeStyle = '#c9955d';
  ctx.lineWidth = 1.3;
  for (let i = 0; i < 13; i += 1) {
    const y = 494 + i * 3;
    ctx.beginPath();
    ctx.moveTo(70 + i * 2, y);
    ctx.bezierCurveTo(380, y + 3, 760, y - 2, 1198, y + 4);
    ctx.stroke();
  }
  ctx.restore();

  // Worn cream line at the front edge, uneven from years of elbows.
  ctx.save();
  ctx.strokeStyle = 'rgba(230, 215, 187, 0.22)';
  ctx.lineWidth = 2.2;
  ctx.beginPath();
  ctx.moveTo(54, 539);
  ctx.bezierCurveTo(330, 532, 654, 543, 884, 531);
  ctx.bezierCurveTo(1012, 527, 1120, 533, 1215, 525);
  ctx.stroke();
  ctx.restore();

  // Lower stool rail, just visible beneath the dialogue panel later.
  ctx.strokeStyle = 'rgba(13, 8, 6, 0.8)';
  ctx.lineWidth = 8;
  ctx.beginPath();
  ctx.moveTo(971, 625);
  ctx.lineTo(1093, 620);
  ctx.stroke();
  ctx.lineWidth = 6;
  ctx.beginPath();
  ctx.moveTo(973, 624);
  ctx.lineTo(962, 706);
  ctx.moveTo(1088, 621);
  ctx.lineTo(1101, 705);
  ctx.stroke();
}

export function drawPaintTexture(ctx, random) {
  // Small dry-brush marks and pigment grain over the whole painting.
  ctx.save();
  for (let i = 0; i < 480; i += 1) {
    const x = random() * WIDTH;
    const y = random() * HEIGHT;
    const warm = y > 280;
    ctx.globalAlpha = 0.025 + random() * 0.035;
    ctx.fillStyle = warm ? (random() > 0.5 ? '#d7a26a' : '#140b08') : (random() > 0.5 ? '#8bb1b3' : '#061014');
    ctx.beginPath();
    ctx.ellipse(x, y, 1 + random() * 12, 0.6 + random() * 2.8, random() * Math.PI, 0, Math.PI * 2);
    ctx.fill();
  }
  ctx.globalAlpha = 0.04;
  for (let i = 0; i < 1100; i += 1) {
    const x = random() * WIDTH;
    const y = random() * HEIGHT;
    ctx.fillStyle = random() > 0.5 ? '#f4efe6' : '#000000';
    ctx.fillRect(x, y, 1.2, 1.2);
  }
  ctx.restore();
}

export function createBackground(seed = 20261207) {
  const canvas = document.createElement('canvas');
  canvas.width = WIDTH;
  canvas.height = HEIGHT;
  const ctx = canvas.getContext('2d');
  const random = seededRandom(seed);
  drawAlley(ctx, random);
  drawWall(ctx);
  drawAwning(ctx);
  drawCounter(ctx);
  drawPaintTexture(ctx, random);
  return canvas;
}

export function drawBackground(ctx, background) {
  ctx.drawImage(background, 0, 0, WIDTH, HEIGHT);
}

export function drawVignette(ctx, strength = 1) {
  const vignette = ctx.createRadialGradient(640, 330, 250, 640, 350, 760);
  vignette.addColorStop(0, 'rgba(2, 7, 9, 0)');
  vignette.addColorStop(0.62, `rgba(2, 7, 9, ${0.1 * strength})`);
  vignette.addColorStop(1, `rgba(1, 4, 6, ${0.56 * strength})`);
  ctx.fillStyle = vignette;
  ctx.fillRect(0, 0, WIDTH, HEIGHT);
}
