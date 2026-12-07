// Small objects with memories attached: the spike of slips, the radio dial,
// the chipped blue bowl, the crate of noodles, and one yellow umbrella.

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

function softShadow(ctx, x, y, rx, ry, alpha = 0.28) {
  const shadow = ctx.createRadialGradient(x, y, 1, x, y, rx);
  shadow.addColorStop(0, `rgba(3, 7, 8, ${alpha})`);
  shadow.addColorStop(1, 'rgba(3, 7, 8, 0)');
  ctx.save();
  ctx.translate(x, y);
  ctx.scale(1, ry / rx);
  ctx.fillStyle = shadow;
  ctx.beginPath();
  ctx.arc(0, 0, rx, 0, Math.PI * 2);
  ctx.fill();
  ctx.restore();
}

export function drawPhoto(ctx, state, time) {
  const x = 558;
  const y = 308;
  const w = 128;
  const h = 113;
  softShadow(ctx, x + w / 2, y + h + 5, 70, 15, 0.45);

  // Dark frame and slightly warped backing.
  ctx.save();
  ctx.translate(x + w / 2, y + h / 2);
  ctx.rotate(-0.015);
  ctx.fillStyle = '#21100d';
  roundedRect(ctx, -w / 2, -h / 2, w, h, 3);
  ctx.fill();
  ctx.strokeStyle = 'rgba(216, 173, 108, 0.36)';
  ctx.lineWidth = 3;
  roundedRect(ctx, -w / 2 + 4, -h / 2 + 4, w - 8, h - 8, 1);
  ctx.stroke();
  ctx.fillStyle = '#8b765b';
  ctx.fillRect(-w / 2 + 12, -h / 2 + 12, w - 24, h - 24);

  // Sepia photo: two men, one awning, two bowls.
  const photo = ctx.createLinearGradient(0, -44, 0, 44);
  photo.addColorStop(0, '#4f4b3e');
  photo.addColorStop(0.52, '#75654e');
  photo.addColorStop(1, '#3a3329');
  ctx.fillStyle = photo;
  ctx.fillRect(-w / 2 + 13, -h / 2 + 13, w - 26, h - 26);
  ctx.fillStyle = 'rgba(28, 24, 20, 0.85)';
  ctx.beginPath();
  ctx.arc(-17, -18, 9, 0, Math.PI * 2);
  ctx.fill();
  ctx.fillRect(-32, -10, 31, 37);
  ctx.beginPath();
  ctx.arc(22, -13, 8, 0, Math.PI * 2);
  ctx.fill();
  ctx.fillRect(7, -5, 30, 34);
  ctx.fillStyle = 'rgba(154, 53, 40, 0.55)';
  ctx.fillRect(-39, 24, 34, 5);
  ctx.fillStyle = 'rgba(236, 207, 151, 0.56)';
  ctx.beginPath();
  ctx.arc(29, 25, 5, 0, Math.PI * 2);
  ctx.fill();
  ctx.strokeStyle = 'rgba(245, 229, 191, 0.2)';
  ctx.lineWidth = 1;
  ctx.beginPath();
  ctx.moveTo(-49, 35);
  ctx.lineTo(47, 35);
  ctx.stroke();

  // Glass shine, stronger when the photo has been studied.
  ctx.save();
  ctx.globalAlpha = state.flags.photoSeen ? 0.22 : 0.12;
  ctx.fillStyle = '#f8edc9';
  ctx.beginPath();
  ctx.moveTo(-50, -40);
  ctx.lineTo(-26, -40);
  ctx.lineTo(-56, 36);
  ctx.lineTo(-58, 14);
  ctx.closePath();
  ctx.fill();
  ctx.restore();
  ctx.restore();

  if (state.flags.photoSeen) {
    ctx.save();
    ctx.globalAlpha = 0.44 + Math.sin(time * 1.7) * 0.06;
    ctx.strokeStyle = '#ffbd6a';
    ctx.lineWidth = 2;
    roundedRect(ctx, x + 1, y + 1, w - 2, h - 2, 5);
    ctx.stroke();
    ctx.restore();
  }
}

export function drawRadio(ctx, state, time) {
  const x = 1004;
  const y = 300;
  softShadow(ctx, x + 57, y + 62, 58, 10, 0.38);
  ctx.fillStyle = '#2a1811';
  ctx.fillRect(x - 4, y + 58, 122, 8);
  ctx.fillStyle = 'rgba(178, 124, 71, 0.28)';
  ctx.fillRect(x - 2, y + 58, 118, 2);
  ctx.fillStyle = '#190f0b';
  ctx.fillRect(x + 8, y + 64, 7, 18);
  ctx.fillRect(x + 99, y + 64, 7, 18);
  ctx.save();
  ctx.fillStyle = '#2a1811';
  roundedRect(ctx, x, y, 114, 57, 7);
  ctx.fill();
  ctx.strokeStyle = 'rgba(231, 195, 135, 0.23)';
  ctx.lineWidth = 1.5;
  roundedRect(ctx, x + 2, y + 2, 110, 53, 6);
  ctx.stroke();

  // Speaker grille.
  ctx.fillStyle = '#14100d';
  ctx.fillRect(x + 10, y + 10, 54, 36);
  ctx.strokeStyle = 'rgba(186, 145, 92, 0.25)';
  ctx.lineWidth = 1;
  for (let row = 0; row < 7; row += 1) {
    ctx.beginPath();
    ctx.moveTo(x + 14, y + 13 + row * 4.5);
    ctx.lineTo(x + 59, y + 13 + row * 4.5);
    ctx.stroke();
  }

  // Tuning dial and little red needle.
  ctx.fillStyle = '#e0c697';
  roundedRect(ctx, x + 72, y + 11, 31, 21, 3);
  ctx.fill();
  ctx.strokeStyle = 'rgba(61, 38, 26, 0.55)';
  ctx.lineWidth = 1;
  for (let i = 0; i < 5; i += 1) {
    const dx = x + 77 + i * 5;
    ctx.beginPath();
    ctx.moveTo(dx, y + 15);
    ctx.lineTo(dx, y + 27);
    ctx.stroke();
  }
  const needle = state.flags.radioOn ? x + 93 : x + 82;
  ctx.strokeStyle = '#9f382e';
  ctx.lineWidth = 2;
  ctx.beginPath();
  ctx.moveTo(needle, y + 12);
  ctx.lineTo(needle, y + 31);
  ctx.stroke();

  // Knobs.
  for (const dx of [78, 94]) {
    ctx.fillStyle = '#17100d';
    ctx.beginPath();
    ctx.arc(x + dx, y + 45, 5, 0, Math.PI * 2);
    ctx.fill();
    ctx.strokeStyle = 'rgba(220, 175, 105, 0.24)';
    ctx.stroke();
  }

  if (state.flags.radioOn) {
    ctx.save();
    ctx.globalAlpha = 0.35 + Math.sin(time * 4.2) * 0.1;
    ctx.strokeStyle = '#ffbd6a';
    ctx.lineWidth = 1.4;
    for (let i = 0; i < 3; i += 1) {
      ctx.beginPath();
      ctx.arc(x + 97, y + 21, 7 + i * 6 + (time * 8) % 5, -0.55, 0.55);
      ctx.stroke();
    }
    ctx.restore();
  }
  ctx.restore();
}

export function drawShelf(ctx, state) {
  softShadow(ctx, 1072, 418, 128, 15, 0.32);
  ctx.fillStyle = '#24150f';
  ctx.fillRect(996, 410, 197, 9);
  ctx.fillStyle = 'rgba(176, 120, 69, 0.32)';
  ctx.fillRect(998, 410, 193, 2);

  drawBowlStack(ctx, 1004, 381);
  drawEggBasket(ctx, 1068, 385);
  drawOilBottles(ctx, 1118, 365, state);
}

export function drawBowlStack(ctx, x, y) {
  // Three bowls, the top one chipped at the lip.
  for (let i = 2; i >= 0; i -= 1) {
    const yy = y + i * 10;
    ctx.fillStyle = i === 0 ? '#426f88' : '#31566b';
    ctx.beginPath();
    ctx.ellipse(x + 31, yy + 6, 31, 9, 0, 0, Math.PI);
    ctx.fill();
    ctx.fillStyle = 'rgba(194, 222, 225, 0.45)';
    ctx.beginPath();
    ctx.ellipse(x + 31, yy + 4, 31, 7, 0, 0, Math.PI * 2);
    ctx.fill();
    ctx.fillStyle = i === 0 ? '#2f5469' : '#294b5c';
    ctx.beginPath();
    ctx.ellipse(x + 31, yy + 4, 25, 5, 0, 0, Math.PI * 2);
    ctx.fill();
  }
  ctx.strokeStyle = 'rgba(244, 239, 230, 0.48)';
  ctx.lineWidth = 1.2;
  ctx.beginPath();
  ctx.arc(x + 58, y + 1, 3.5, -0.8, 1.6);
  ctx.stroke();
  ctx.fillStyle = 'rgba(10, 19, 24, 0.75)';
  ctx.beginPath();
  ctx.moveTo(x + 57, y - 2);
  ctx.lineTo(x + 62, y + 1);
  ctx.lineTo(x + 57, y + 3);
  ctx.closePath();
  ctx.fill();
}

function drawEggBasket(ctx, x, y) {
  ctx.strokeStyle = 'rgba(200, 156, 92, 0.62)';
  ctx.lineWidth = 2;
  ctx.beginPath();
  ctx.ellipse(x + 28, y + 26, 28, 10, 0, 0, Math.PI * 2);
  ctx.stroke();
  ctx.beginPath();
  ctx.ellipse(x + 28, y + 26, 20, 7, 0, 0, Math.PI * 2);
  ctx.stroke();
  for (let i = 0; i < 4; i += 1) {
    const dx = x + 8 + i * 13;
    ctx.fillStyle = '#d7bb86';
    ctx.beginPath();
    ctx.ellipse(dx, y + 23, 8, 10, (i - 1.5) * 0.12, 0, Math.PI * 2);
    ctx.fill();
    ctx.strokeStyle = 'rgba(85, 59, 38, 0.24)';
    ctx.lineWidth = 0.8;
    ctx.stroke();
    ctx.fillStyle = 'rgba(255, 241, 208, 0.4)';
    ctx.beginPath();
    ctx.ellipse(dx - 3, y + 20, 2, 3, 0, 0, Math.PI * 2);
    ctx.fill();
  }
}

function drawOilBottles(ctx, x, y, state) {
  // Sesame oil: amber glass and a paper stopper.
  ctx.fillStyle = 'rgba(211, 155, 72, 0.75)';
  roundedRect(ctx, x, y + 13, 21, 34, 4);
  ctx.fill();
  ctx.fillStyle = '#be8a43';
  ctx.fillRect(x + 7, y + 4, 7, 12);
  ctx.fillStyle = '#e6d2a2';
  ctx.fillRect(x + 6, y, 9, 6);
  ctx.strokeStyle = 'rgba(255, 230, 169, 0.45)';
  ctx.lineWidth = 1;
  ctx.beginPath();
  ctx.moveTo(x + 4, y + 20);
  ctx.lineTo(x + 4, y + 40);
  ctx.stroke();
  if (state.flags.hasSesameOil) {
    ctx.strokeStyle = 'rgba(244, 239, 230, 0.5)';
    ctx.strokeRect(x + 7, y + 20, 7, 11);
  }

  // Red oil: squat jar with a dark paste and a red cloth tie.
  ctx.fillStyle = '#6e2a20';
  roundedRect(ctx, x + 28, y + 20, 28, 24, 5);
  ctx.fill();
  ctx.fillStyle = '#9d3426';
  ctx.beginPath();
  ctx.ellipse(x + 42, y + 20, 13, 4, 0, 0, Math.PI * 2);
  ctx.fill();
  ctx.fillStyle = '#2a100c';
  ctx.beginPath();
  ctx.ellipse(x + 42, y + 19, 10, 3, 0, 0, Math.PI * 2);
  ctx.fill();
  ctx.fillStyle = '#d65b3d';
  ctx.fillRect(x + 35, y + 16, 14, 3);
  ctx.fillStyle = 'rgba(242, 202, 139, 0.48)';
  ctx.font = '9px Georgia, serif';
  ctx.textAlign = 'center';
  ctx.fillText('辣', x + 42, y + 36);
  ctx.textAlign = 'left';
}

export function drawNoodleDrawer(ctx, state) {
  const x = 1062;
  const y = 469;
  softShadow(ctx, x + 59, y + 50, 68, 9, 0.38);
  ctx.fillStyle = '#382218';
  roundedRect(ctx, x, y, 119, 50, 4);
  ctx.fill();
  ctx.strokeStyle = 'rgba(221, 180, 113, 0.2)';
  ctx.lineWidth = 1.2;
  roundedRect(ctx, x + 3, y + 3, 113, 44, 3);
  ctx.stroke();
  // Brushy central handle and painted label.
  ctx.strokeStyle = '#b4834e';
  ctx.lineWidth = 3;
  ctx.beginPath();
  ctx.moveTo(x + 45, y + 25);
  ctx.lineTo(x + 74, y + 25);
  ctx.stroke();
  ctx.fillStyle = 'rgba(236, 216, 179, 0.62)';
  ctx.font = '11px "Songti SC", "STSong", Georgia, serif';
  ctx.textAlign = 'center';
  ctx.fillText('面', x + 59, y + 15);
  ctx.textAlign = 'left';

  if (!state.flags.hasNoodles) {
    ctx.save();
    ctx.globalAlpha = 0.55;
    ctx.strokeStyle = '#e1c17c';
    ctx.lineWidth = 1.4;
    for (let i = 0; i < 4; i += 1) {
      ctx.beginPath();
      ctx.moveTo(x + 17 + i * 5, y + 16);
      ctx.bezierCurveTo(x + 10 + i * 5, y + 22, x + 23 + i * 5, y + 28, x + 14 + i * 5, y + 37);
      ctx.stroke();
    }
    ctx.restore();
  }
}

export function drawPot(ctx, state, time) {
  softShadow(ctx, 281, 499, 112, 18, 0.48);
  ctx.save();
  ctx.translate(274, 468);
  // Steel body: wide belly and a dark base.
  const steel = ctx.createLinearGradient(-88, -58, 90, 39);
  steel.addColorStop(0, '#8d9b9d');
  steel.addColorStop(0.32, '#53696f');
  steel.addColorStop(0.62, '#293f46');
  steel.addColorStop(1, '#111f24');
  ctx.fillStyle = steel;
  ctx.beginPath();
  ctx.moveTo(-88, -45);
  ctx.bezierCurveTo(-96, -5, -78, 32, -48, 38);
  ctx.lineTo(51, 38);
  ctx.bezierCurveTo(83, 29, 98, -8, 84, -46);
  ctx.closePath();
  ctx.fill();
  ctx.strokeStyle = 'rgba(11, 22, 25, 0.8)';
  ctx.lineWidth = 3;
  ctx.beginPath();
  ctx.ellipse(0, -47, 88, 17, 0, 0, Math.PI * 2);
  ctx.stroke();

  // Lid rim and bamboo cap.
  ctx.fillStyle = '#b7b8ad';
  ctx.beginPath();
  ctx.ellipse(0, -47, 87, 14, 0, 0, Math.PI * 2);
  ctx.fill();
  ctx.fillStyle = '#82613a';
  ctx.beginPath();
  ctx.ellipse(0, -52, 79, 13, 0, 0, Math.PI * 2);
  ctx.fill();
  ctx.strokeStyle = 'rgba(235, 205, 153, 0.38)';
  ctx.lineWidth = 1;
  for (let i = -5; i <= 5; i += 1) {
    ctx.beginPath();
    ctx.moveTo(i * 13, -61);
    ctx.lineTo(i * 13 + 2, -43);
    ctx.stroke();
  }
  ctx.fillStyle = '#50351e';
  ctx.beginPath();
  ctx.ellipse(0, -62, 12, 7, 0, 0, Math.PI * 2);
  ctx.fill();
  ctx.strokeStyle = 'rgba(213, 176, 112, 0.45)';
  ctx.stroke();

  // Ladle hooked on the side.
  ctx.strokeStyle = 'rgba(23, 32, 33, 0.9)';
  ctx.lineWidth = 5;
  ctx.beginPath();
  ctx.moveTo(78, -37);
  ctx.quadraticCurveTo(115, -22, 104, 21);
  ctx.lineTo(87, 30);
  ctx.stroke();
  ctx.fillStyle = '#7d8e90';
  ctx.beginPath();
  ctx.ellipse(82, 29, 16, 7, -0.25, 0, Math.PI * 2);
  ctx.fill();

  // Rim light and a few brush marks.
  ctx.strokeStyle = 'rgba(226, 236, 229, 0.25)';
  ctx.lineWidth = 2;
  ctx.beginPath();
  ctx.moveTo(-83, -23);
  ctx.bezierCurveTo(-76, 6, -61, 23, -45, 31);
  ctx.stroke();
  ctx.restore();

  if (state.bowl.broth && state.flags.bowlInHand) {
    ctx.save();
    ctx.globalAlpha = 0.17;
    ctx.fillStyle = '#f4efe6';
    ctx.beginPath();
    ctx.ellipse(274, 424, 76, 13, 0, 0, Math.PI * 2);
    ctx.fill();
    ctx.restore();
  }
}

export function drawOrderSlips(ctx, state) {
  // A wooden spike and two rain-curled order slips.
  softShadow(ctx, 147, 540, 58, 10, 0.34);
  ctx.fillStyle = '#3a2417';
  roundedRect(ctx, 110, 522, 76, 12, 4);
  ctx.fill();
  ctx.strokeStyle = '#b6a58a';
  ctx.lineWidth = 3;
  ctx.beginPath();
  ctx.moveTo(148, 526);
  ctx.lineTo(148, 464);
  ctx.stroke();
  ctx.fillStyle = '#85796b';
  ctx.beginPath();
  ctx.arc(148, 461, 6, 0, Math.PI * 2);
  ctx.fill();

  // No. 7, closest to the player.
  ctx.save();
  ctx.translate(122, 471);
  ctx.rotate(-0.12);
  ctx.fillStyle = '#e7d7b5';
  ctx.beginPath();
  ctx.moveTo(0, 2);
  ctx.lineTo(48, 0);
  ctx.lineTo(45, 53);
  ctx.lineTo(4, 49);
  ctx.closePath();
  ctx.fill();
  ctx.fillStyle = 'rgba(85, 61, 43, 0.7)';
  ctx.font = 'bold 17px Georgia, serif';
  ctx.fillText('No. 7', 8, 20);
  ctx.strokeStyle = 'rgba(85, 61, 43, 0.5)';
  ctx.lineWidth = 1;
  ctx.beginPath();
  ctx.moveTo(8, 28);
  ctx.lineTo(37, 27);
  ctx.moveTo(8, 35);
  ctx.lineTo(34, 34);
  ctx.moveTo(8, 42);
  ctx.lineTo(31, 41);
  ctx.stroke();
  if (state.flags.meiServed) drawServedCheck(ctx, 11, 40);
  ctx.restore();

  // No. 3, older and darker at one corner.
  ctx.save();
  ctx.translate(151, 468);
  ctx.rotate(0.1);
  ctx.fillStyle = '#d8c6a3';
  ctx.beginPath();
  ctx.moveTo(0, 3);
  ctx.lineTo(45, 0);
  ctx.lineTo(48, 55);
  ctx.lineTo(3, 51);
  ctx.closePath();
  ctx.fill();
  ctx.fillStyle = 'rgba(143, 47, 39, 0.2)';
  ctx.beginPath();
  ctx.moveTo(30, 0);
  ctx.lineTo(45, 0);
  ctx.lineTo(48, 24);
  ctx.closePath();
  ctx.fill();
  ctx.fillStyle = 'rgba(85, 61, 43, 0.72)';
  ctx.font = 'bold 16px Georgia, serif';
  ctx.fillText('No. 3', 7, 19);
  ctx.strokeStyle = 'rgba(85, 61, 43, 0.48)';
  ctx.lineWidth = 1;
  ctx.beginPath();
  ctx.moveTo(8, 27);
  ctx.lineTo(36, 25);
  ctx.moveTo(8, 34);
  ctx.lineTo(32, 32);
  ctx.moveTo(8, 41);
  ctx.lineTo(29, 39);
  ctx.stroke();
  if (state.flags.chenServed) drawServedCheck(ctx, 27, 40);
  ctx.restore();

  if (!state.flags.readSlips) {
    ctx.save();
    ctx.globalAlpha = 0.44;
    ctx.strokeStyle = '#ffbd6a';
    ctx.lineWidth = 1.5;
    ctx.beginPath();
    ctx.arc(149, 493, 53, 0.1, 2.7);
    ctx.stroke();
    ctx.restore();
  }
}

function drawServedCheck(ctx, x, y) {
  // A red pencil check means the bowl went out.
  ctx.save();
  ctx.translate(x, y);
  ctx.strokeStyle = 'rgba(143, 47, 39, 0.82)';
  ctx.lineWidth = 2.4;
  ctx.lineCap = 'round';
  ctx.lineJoin = 'round';
  ctx.beginPath();
  ctx.moveTo(-2, 1);
  ctx.lineTo(4, 7);
  ctx.lineTo(14, -7);
  ctx.stroke();
  ctx.restore();
}

export function drawBlueBowl(ctx, x, y, state, scale = 1, contents = state.bowl) {
  ctx.save();
  ctx.translate(x, y);
  ctx.scale(scale, scale);
  softShadow(ctx, 0, 18, 49, 10, 0.4);
  const bowl = ctx.createLinearGradient(-42, -3, 42, 27);
  bowl.addColorStop(0, '#74a6ba');
  bowl.addColorStop(0.3, '#477c96');
  bowl.addColorStop(1, '#264d63');
  ctx.fillStyle = bowl;
  ctx.beginPath();
  ctx.moveTo(-47, 0);
  ctx.bezierCurveTo(-42, 24, -26, 34, 0, 35);
  ctx.bezierCurveTo(28, 34, 43, 22, 47, 0);
  ctx.closePath();
  ctx.fill();
  ctx.fillStyle = '#203f51';
  ctx.beginPath();
  ctx.ellipse(0, 0, 47, 9, 0, 0, Math.PI * 2);
  ctx.fill();
  ctx.fillStyle = contents.broth ? '#8b6d4c' : '#315a70';
  ctx.beginPath();
  ctx.ellipse(0, 0, 41, 7, 0, 0, Math.PI * 2);
  ctx.fill();
  if (contents.broth) {
    ctx.fillStyle = 'rgba(244, 239, 230, 0.27)';
    ctx.beginPath();
    ctx.ellipse(0, 0, 36, 5, 0, 0, Math.PI * 2);
    ctx.fill();
  }
  // Cream brushwork and the chip.
  ctx.strokeStyle = 'rgba(230, 229, 207, 0.7)';
  ctx.lineWidth = 2.2;
  ctx.beginPath();
  ctx.moveTo(-38, 10);
  ctx.quadraticCurveTo(-16, 21, 2, 22);
  ctx.quadraticCurveTo(23, 21, 38, 10);
  ctx.stroke();
  ctx.beginPath();
  ctx.moveTo(35, -3);
  ctx.lineTo(49, 0);
  ctx.stroke();
  ctx.fillStyle = '#1b303b';
  ctx.beginPath();
  ctx.moveTo(46, -2);
  ctx.lineTo(52, 1);
  ctx.lineTo(46, 3);
  ctx.closePath();
  ctx.fill();

  if (contents.noodles) {
    ctx.strokeStyle = '#e2c77e';
    ctx.lineWidth = 2;
    for (let i = 0; i < 5; i += 1) {
      ctx.beginPath();
      ctx.moveTo(-18 + i * 8, -2);
      ctx.bezierCurveTo(-23 + i * 8, 1, -7 + i * 8, 4, -13 + i * 8, 7);
      ctx.stroke();
    }
  }
  if (contents.toppings.includes('egg')) {
    ctx.fillStyle = '#f3e7cb';
    ctx.beginPath();
    ctx.ellipse(12, -1, 12, 7, 0.1, 0, Math.PI * 2);
    ctx.fill();
    ctx.fillStyle = '#e1a43f';
    ctx.beginPath();
    ctx.arc(12, -1, 4, 0, Math.PI * 2);
    ctx.fill();
  }
  if (contents.toppings.includes('redOil')) {
    ctx.fillStyle = 'rgba(188, 60, 34, 0.5)';
    ctx.beginPath();
    ctx.ellipse(-11, 0, 18, 5, -0.12, 0, Math.PI * 2);
    ctx.fill();
  }
  if (contents.toppings.includes('sesame')) {
    ctx.fillStyle = 'rgba(215, 171, 85, 0.38)';
    ctx.beginPath();
    ctx.ellipse(8, 0, 13, 4, 0.15, 0, Math.PI * 2);
    ctx.fill();
  }
  ctx.restore();
}

export function drawWorkBowl(ctx, state) {
  if (!state.flags.hasBowl) return;
  drawBlueBowl(ctx, 694, 493, state, 0.92);
}

const EMPTY_SERVED_BOWL = { broth: false, noodles: false, toppings: [] };

export function drawServedBowls(ctx, state) {
  // Each finished bowl stays on the counter where the next customer can see it.
  const slots = [
    { flag: 'meiServed', x: 430, y: 500, tilt: -0.04 },
    { flag: 'chenServed', x: 486, y: 505, tilt: 0.03 },
    { flag: 'girlServed', x: 542, y: 499, tilt: -0.02 },
  ];
  for (const slot of slots) {
    if (!state.flags[slot.flag]) continue;
    ctx.save();
    ctx.translate(slot.x, slot.y);
    ctx.rotate(slot.tilt);
    drawBlueBowl(ctx, 0, 0, state, 0.48, EMPTY_SERVED_BOWL);
    ctx.restore();
  }
}

export function drawPaperCrane(ctx, x, y, scale = 1) {
  ctx.save();
  ctx.translate(x, y);
  ctx.scale(scale, scale);
  ctx.rotate(-0.08);
  ctx.fillStyle = 'rgba(244, 239, 230, 0.94)';
  ctx.beginPath();
  ctx.moveTo(-18, 7);
  ctx.lineTo(0, -10);
  ctx.lineTo(22, 4);
  ctx.lineTo(7, 14);
  ctx.lineTo(-2, 2);
  ctx.closePath();
  ctx.fill();
  ctx.beginPath();
  ctx.moveTo(0, -10);
  ctx.lineTo(-4, -20);
  ctx.lineTo(7, -12);
  ctx.closePath();
  ctx.fill();
  ctx.strokeStyle = 'rgba(88, 70, 49, 0.35)';
  ctx.lineWidth = 0.9;
  ctx.beginPath();
  ctx.moveTo(-14, 4);
  ctx.lineTo(4, -4);
  ctx.lineTo(18, 5);
  ctx.stroke();
  ctx.restore();
}

export function drawKeepsake(ctx, state) {
  if (!state.paperCraneEarned) return;
  drawPaperCrane(ctx, 776, 493, 0.8);
}

export function drawUmbrella(ctx, x, y, scale = 1) {
  ctx.save();
  ctx.translate(x, y);
  ctx.scale(scale, scale);
  // Leaned against the counter, canopy folded to one side.
  ctx.rotate(0.18);
  ctx.fillStyle = '#c59b28';
  ctx.beginPath();
  ctx.moveTo(-58, -30);
  ctx.bezierCurveTo(-30, -74, 31, -81, 65, -34);
  ctx.bezierCurveTo(36, -44, 12, -28, -6, -9);
  ctx.bezierCurveTo(-28, -19, -46, -20, -58, -30);
  ctx.closePath();
  ctx.fill();
  ctx.strokeStyle = 'rgba(246, 218, 121, 0.6)';
  ctx.lineWidth = 2;
  for (let i = 0; i < 5; i += 1) {
    ctx.beginPath();
    ctx.moveTo(-16 + i * 14, -58 + i * 2);
    ctx.quadraticCurveTo(-10 + i * 15, -34 + i * 4, -2 + i * 13, -14 + i * 2);
    ctx.stroke();
  }
  ctx.strokeStyle = '#2a1b10';
  ctx.lineWidth = 5;
  ctx.beginPath();
  ctx.moveTo(4, -12);
  ctx.lineTo(-19, 93);
  ctx.stroke();
  ctx.strokeStyle = '#7a5a2a';
  ctx.lineWidth = 2.4;
  ctx.beginPath();
  ctx.moveTo(-19, 92);
  ctx.quadraticCurveTo(-36, 101, -43, 88);
  ctx.stroke();
  ctx.restore();
}

export function drawSteamSourceMarks(ctx, time) {
  // A very faint wet ring under the pot, to anchor the light.
  ctx.save();
  ctx.globalAlpha = 0.18;
  ctx.strokeStyle = '#f4efe6';
  ctx.lineWidth = 1;
  ctx.beginPath();
  ctx.ellipse(274, 503, 88, 12, 0, 0, Math.PI * 2);
  ctx.stroke();
  ctx.restore();
}

export function drawBackProps(ctx, state, time) {
  drawPhoto(ctx, state, time);
  drawRadio(ctx, state, time);
  drawShelf(ctx, state);
}

export function drawFrontProps(ctx, state, time) {
  drawOrderSlips(ctx, state);
  drawPot(ctx, state, time);
  drawServedBowls(ctx, state);
  drawWorkBowl(ctx, state);
  drawNoodleDrawer(ctx, state);
  drawKeepsake(ctx, state);
  if (state.flags.endingSeen && state.shotMode !== 'ending') {
    drawUmbrella(ctx, 1060, 458, 0.9);
  }
  drawSteamSourceMarks(ctx, time);
}
