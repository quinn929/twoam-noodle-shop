// People are built from layered silhouettes, a few facial marks, and a warm
// rim light. At 768x480 the cap, shoulders, towel and umbrella do the reading.

function softShadow(ctx, x, y, rx, ry, alpha = 0.25) {
  const shadow = ctx.createRadialGradient(x, y, 1, x, y, rx);
  shadow.addColorStop(0, `rgba(2, 7, 8, ${alpha})`);
  shadow.addColorStop(1, 'rgba(2, 7, 8, 0)');
  ctx.save();
  ctx.translate(x, y);
  ctx.scale(1, ry / rx);
  ctx.fillStyle = shadow;
  ctx.beginPath();
  ctx.arc(0, 0, rx, 0, Math.PI * 2);
  ctx.fill();
  ctx.restore();
}

function faceWarmth(ctx, x, y, r) {
  const glow = ctx.createRadialGradient(x, y, 2, x, y, r);
  glow.addColorStop(0, 'rgba(255, 211, 155, 0.16)');
  glow.addColorStop(1, 'rgba(255, 189, 106, 0)');
  ctx.fillStyle = glow;
  ctx.fillRect(x - r, y - r, r * 2, r * 2);
}

export function drawCook(ctx, state, time) {
  const x = 684;
  const bob = Math.sin(time * 1.4) * 1.3;
  ctx.save();
  ctx.translate(x, 148 + bob);
  faceWarmth(ctx, 0, 178, 116);

  // Shoulders and rolled sleeves.
  const shirt = ctx.createLinearGradient(-120, 165, 105, 260);
  shirt.addColorStop(0, '#171c1c');
  shirt.addColorStop(0.55, '#27423e');
  shirt.addColorStop(1, '#12211f');
  ctx.fillStyle = shirt;
  ctx.beginPath();
  ctx.moveTo(-112, 250);
  ctx.bezierCurveTo(-106, 206, -76, 184, -45, 174);
  ctx.bezierCurveTo(-20, 166, 36, 166, 61, 174);
  ctx.bezierCurveTo(91, 184, 111, 207, 116, 250);
  ctx.lineTo(126, 322);
  ctx.lineTo(-126, 322);
  ctx.closePath();
  ctx.fill();

  // Apron and neck strap.
  const apron = ctx.createLinearGradient(-64, 185, 70, 320);
  apron.addColorStop(0, '#b5a887');
  apron.addColorStop(0.5, '#91866d');
  apron.addColorStop(1, '#5f5a4c');
  ctx.fillStyle = apron;
  ctx.beginPath();
  ctx.moveTo(-50, 198);
  ctx.bezierCurveTo(-66, 235, -82, 278, -88, 321);
  ctx.lineTo(84, 321);
  ctx.bezierCurveTo(75, 274, 66, 232, 51, 198);
  ctx.bezierCurveTo(24, 212, -25, 212, -50, 198);
  ctx.closePath();
  ctx.fill();
  ctx.strokeStyle = 'rgba(58, 54, 44, 0.6)';
  ctx.lineWidth = 2;
  ctx.beginPath();
  ctx.moveTo(-35, 190);
  ctx.lineTo(-37, 224);
  ctx.moveTo(35, 190);
  ctx.lineTo(38, 223);
  ctx.stroke();
  ctx.strokeStyle = 'rgba(60, 54, 43, 0.45)';
  ctx.lineWidth = 1.4;
  ctx.beginPath();
  ctx.moveTo(-58, 240);
  ctx.quadraticCurveTo(-31, 250, -6, 247);
  ctx.moveTo(15, 247);
  ctx.quadraticCurveTo(41, 250, 65, 239);
  ctx.moveTo(-51, 279);
  ctx.quadraticCurveTo(-28, 288, -4, 285);
  ctx.stroke();
  ctx.strokeStyle = 'rgba(72, 65, 51, 0.65)';
  ctx.lineWidth = 2;
  ctx.beginPath();
  ctx.moveTo(-24, 258);
  ctx.lineTo(35, 258);
  ctx.lineTo(34, 292);
  ctx.quadraticCurveTo(4, 300, -24, 291);
  ctx.closePath();
  ctx.stroke();
  ctx.fillStyle = 'rgba(238, 224, 191, 0.35)';
  ctx.fillRect(-27, 292, 55, 2);
  ctx.strokeStyle = 'rgba(255, 189, 106, 0.18)';
  ctx.lineWidth = 1.6;
  ctx.beginPath();
  ctx.moveTo(76, 260);
  ctx.quadraticCurveTo(86, 290, 83, 318);
  ctx.stroke();

  // Neck and head, a three-quarter turn toward the pot.
  ctx.fillStyle = '#c58e68';
  ctx.beginPath();
  ctx.moveTo(-18, 156);
  ctx.lineTo(-13, 190);
  ctx.quadraticCurveTo(4, 202, 23, 188);
  ctx.lineTo(17, 154);
  ctx.closePath();
  ctx.fill();

  const skin = ctx.createRadialGradient(-8, 112, 2, 1, 122, 66);
  skin.addColorStop(0, '#f1c79b');
  skin.addColorStop(0.38, '#e0ae82');
  skin.addColorStop(0.78, '#b87c5a');
  skin.addColorStop(1, '#81513d');
  ctx.fillStyle = skin;
  ctx.beginPath();
  ctx.ellipse(-1, 117, 39, 49, -0.05, 0, Math.PI * 2);
  ctx.fill();
  ctx.beginPath();
  ctx.moveTo(-32, 101);
  ctx.quadraticCurveTo(-31, 139, -22, 155);
  ctx.quadraticCurveTo(1, 170, 26, 153);
  ctx.quadraticCurveTo(36, 128, 31, 99);
  ctx.closePath();
  ctx.fill();

  // Short hair and sideburn.
  ctx.fillStyle = '#171311';
  ctx.beginPath();
  ctx.moveTo(-39, 113);
  ctx.bezierCurveTo(-43, 82, -20, 67, 8, 69);
  ctx.bezierCurveTo(34, 69, 44, 84, 42, 110);
  ctx.bezierCurveTo(27, 98, 11, 93, -4, 96);
  ctx.bezierCurveTo(-18, 99, -30, 103, -39, 113);
  ctx.closePath();
  ctx.fill();
  ctx.beginPath();
  ctx.moveTo(-37, 105);
  ctx.quadraticCurveTo(-43, 125, -35, 136);
  ctx.lineTo(-29, 113);
  ctx.closePath();
  ctx.fill();
  ctx.fillStyle = 'rgba(236, 185, 135, 0.35)';
  ctx.beginPath();
  ctx.ellipse(-21, 104, 12, 5, -0.12, 0, Math.PI * 2);
  ctx.fill();

  // Features: eyes lowered toward the pot, a small nose, a quiet mouth.
  ctx.strokeStyle = '#4e3128';
  ctx.lineWidth = 2;
  ctx.beginPath();
  ctx.moveTo(-23, 117);
  ctx.quadraticCurveTo(-17, 114, -10, 118);
  ctx.moveTo(7, 117);
  ctx.quadraticCurveTo(14, 113, 21, 117);
  ctx.stroke();
  ctx.fillStyle = '#3a251d';
  ctx.beginPath();
  ctx.arc(-15, 119, 1.7, 0, Math.PI * 2);
  ctx.arc(15, 118, 1.7, 0, Math.PI * 2);
  ctx.fill();
  ctx.strokeStyle = 'rgba(90, 50, 38, 0.7)';
  ctx.lineWidth = 1.5;
  ctx.beginPath();
  ctx.moveTo(1, 118);
  ctx.quadraticCurveTo(-2, 130, 4, 131);
  ctx.stroke();
  ctx.strokeStyle = '#72433b';
  ctx.beginPath();
  ctx.moveTo(-9, 144);
  ctx.quadraticCurveTo(1, 147, 12, 142);
  ctx.stroke();

  // Towel over the left shoulder, with a tail.
  ctx.fillStyle = 'rgba(232, 221, 191, 0.94)';
  ctx.beginPath();
  ctx.moveTo(-82, 169);
  ctx.quadraticCurveTo(-62, 158, -42, 170);
  ctx.lineTo(-55, 251);
  ctx.quadraticCurveTo(-69, 266, -79, 250);
  ctx.lineTo(-69, 199);
  ctx.closePath();
  ctx.fill();
  ctx.strokeStyle = 'rgba(121, 101, 73, 0.35)';
  ctx.lineWidth = 1.5;
  ctx.beginPath();
  ctx.moveTo(-65, 190);
  ctx.lineTo(-62, 241);
  ctx.stroke();

  // Forearms on the counter, hands near the work bowl.
  ctx.fillStyle = '#d3a078';
  ctx.beginPath();
  ctx.moveTo(-117, 277);
  ctx.lineTo(-68, 282);
  ctx.quadraticCurveTo(-51, 288, -53, 300);
  ctx.lineTo(-105, 302);
  ctx.quadraticCurveTo(-125, 295, -117, 277);
  ctx.closePath();
  ctx.fill();
  ctx.beginPath();
  ctx.moveTo(105, 274);
  ctx.lineTo(62, 286);
  ctx.quadraticCurveTo(49, 294, 55, 305);
  ctx.lineTo(98, 300);
  ctx.quadraticCurveTo(119, 293, 105, 274);
  ctx.closePath();
  ctx.fill();

  // Warm rim from the bulb at the right.
  ctx.strokeStyle = 'rgba(255, 189, 106, 0.5)';
  ctx.lineWidth = 2.4;
  ctx.beginPath();
  ctx.moveTo(36, 96);
  ctx.quadraticCurveTo(47, 115, 39, 145);
  ctx.stroke();
  ctx.strokeStyle = 'rgba(255, 189, 106, 0.23)';
  ctx.beginPath();
  ctx.moveTo(105, 187);
  ctx.quadraticCurveTo(121, 250, 123, 304);
  ctx.stroke();
  ctx.restore();
}

export function drawMei(ctx, state, time) {
  if (state.flags.meiServed && state.shotMode !== 'cover' && state.shotMode !== 'order') return;
  const x = 884;
  const bob = Math.sin(time * 1.1 + 1.2) * 0.8;
  ctx.save();
  ctx.translate(x, 214 + bob);
  softShadow(ctx, 2, 321, 111, 17, 0.33);
  faceWarmth(ctx, -36, 96, 105);

  // Seat and raincoat shoulder, leaning in from the right.
  const coat = ctx.createLinearGradient(-106, 132, 94, 327);
  coat.addColorStop(0, '#183e45');
  coat.addColorStop(0.48, '#285f68');
  coat.addColorStop(1, '#122b32');
  ctx.fillStyle = coat;
  ctx.beginPath();
  ctx.moveTo(-93, 326);
  ctx.bezierCurveTo(-97, 237, -76, 173, -36, 145);
  ctx.bezierCurveTo(-12, 130, 40, 134, 67, 153);
  ctx.bezierCurveTo(89, 171, 98, 236, 96, 326);
  ctx.closePath();
  ctx.fill();
  ctx.strokeStyle = 'rgba(255, 189, 106, 0.23)';
  ctx.lineWidth = 2;
  ctx.beginPath();
  ctx.moveTo(-74, 177);
  ctx.quadraticCurveTo(-91, 225, -88, 315);
  ctx.stroke();
  // Raincoat lapels, buttons and the creases made by sitting too long.
  ctx.fillStyle = 'rgba(17, 48, 55, 0.82)';
  ctx.beginPath();
  ctx.moveTo(-40, 146);
  ctx.lineTo(-17, 162);
  ctx.lineTo(-32, 211);
  ctx.lineTo(-55, 171);
  ctx.closePath();
  ctx.fill();
  ctx.beginPath();
  ctx.moveTo(43, 153);
  ctx.lineTo(20, 163);
  ctx.lineTo(32, 211);
  ctx.lineTo(57, 176);
  ctx.closePath();
  ctx.fill();
  ctx.strokeStyle = 'rgba(150, 199, 201, 0.2)';
  ctx.lineWidth = 1.3;
  ctx.beginPath();
  ctx.moveTo(-59, 167);
  ctx.quadraticCurveTo(-78, 198, -72, 238);
  ctx.moveTo(64, 169);
  ctx.quadraticCurveTo(80, 208, 72, 249);
  ctx.moveTo(-7, 167);
  ctx.quadraticCurveTo(-16, 214, -10, 259);
  ctx.stroke();
  ctx.fillStyle = '#a6b6aa';
  for (let i = 0; i < 3; i += 1) {
    ctx.beginPath();
    ctx.arc(1, 187 + i * 24, 2.6, 0, Math.PI * 2);
    ctx.fill();
  }
  ctx.fillStyle = 'rgba(221, 239, 235, 0.28)';
  ctx.beginPath();
  ctx.ellipse(-50, 178, 2, 7, 0.3, 0, Math.PI * 2);
  ctx.ellipse(47, 188, 1.6, 6, -0.4, 0, Math.PI * 2);
  ctx.fill();

  // Neck and tired face.
  ctx.fillStyle = '#b77a5c';
  ctx.beginPath();
  ctx.moveTo(-19, 124);
  ctx.lineTo(-15, 151);
  ctx.quadraticCurveTo(2, 163, 20, 148);
  ctx.lineTo(16, 118);
  ctx.closePath();
  ctx.fill();
  const skin = ctx.createRadialGradient(-8, 81, 3, 0, 86, 53);
  skin.addColorStop(0, '#e8b98f');
  skin.addColorStop(0.65, '#c98d6d');
  skin.addColorStop(1, '#8a5948');
  ctx.fillStyle = skin;
  ctx.beginPath();
  ctx.ellipse(0, 84, 31, 39, 0.04, 0, Math.PI * 2);
  ctx.fill();

  // Canvas cap with a soft brim.
  ctx.fillStyle = '#b6a37d';
  ctx.beginPath();
  ctx.moveTo(-40, 70);
  ctx.bezierCurveTo(-32, 35, 21, 29, 38, 57);
  ctx.lineTo(27, 76);
  ctx.bezierCurveTo(3, 63, -19, 68, -40, 70);
  ctx.closePath();
  ctx.fill();
  ctx.fillStyle = '#8b775c';
  ctx.beginPath();
  ctx.ellipse(-26, 69, 34, 8, 0.12, 0, Math.PI * 2);
  ctx.fill();
  ctx.strokeStyle = 'rgba(239, 215, 167, 0.4)';
  ctx.lineWidth = 1.2;
  ctx.beginPath();
  ctx.moveTo(-30, 58);
  ctx.quadraticCurveTo(-3, 45, 24, 57);
  ctx.stroke();
  ctx.fillStyle = '#3b2b22';
  ctx.beginPath();
  ctx.moveTo(-30, 82);
  ctx.quadraticCurveTo(-37, 98, -31, 110);
  ctx.lineTo(-24, 86);
  ctx.closePath();
  ctx.fill();
  ctx.beginPath();
  ctx.moveTo(29, 80);
  ctx.quadraticCurveTo(37, 98, 30, 113);
  ctx.lineTo(23, 86);
  ctx.closePath();
  ctx.fill();

  // Tired eyes, small nose, rain on one cheek.
  ctx.strokeStyle = '#38241f';
  ctx.lineWidth = 2.2;
  ctx.beginPath();
  ctx.moveTo(-20, 88);
  ctx.quadraticCurveTo(-14, 84, -8, 88);
  ctx.moveTo(7, 87);
  ctx.quadraticCurveTo(14, 83, 21, 88);
  ctx.stroke();
  ctx.fillStyle = '#261913';
  ctx.beginPath();
  ctx.arc(-14, 90, 2.1, 0, Math.PI * 2);
  ctx.arc(14, 89, 2.1, 0, Math.PI * 2);
  ctx.fill();
  ctx.strokeStyle = 'rgba(99, 60, 47, 0.78)';
  ctx.lineWidth = 1.7;
  ctx.beginPath();
  ctx.moveTo(0, 91);
  ctx.quadraticCurveTo(-2, 101, 3, 103);
  ctx.stroke();
  ctx.strokeStyle = '#713b36';
  ctx.lineWidth = 2;
  ctx.beginPath();
  ctx.moveTo(-7, 112);
  ctx.quadraticCurveTo(1, 115, 10, 110);
  ctx.stroke();
  ctx.fillStyle = 'rgba(165, 82, 70, 0.13)';
  ctx.beginPath();
  ctx.ellipse(-19, 102, 8, 4.2, -0.14, 0, Math.PI * 2);
  ctx.fill();
  ctx.fillStyle = 'rgba(255, 189, 106, 0.15)';
  ctx.beginPath();
  ctx.ellipse(20, 96, 5, 13, 0.08, 0, Math.PI * 2);
  ctx.fill();
  ctx.fillStyle = 'rgba(220, 239, 236, 0.56)';
  ctx.beginPath();
  ctx.ellipse(24, 101, 1.4, 3, 0.2, 0, Math.PI * 2);
  ctx.fill();

  // Paper bag on the counter.
  ctx.fillStyle = '#b49c73';
  ctx.beginPath();
  ctx.moveTo(-83, 244);
  ctx.lineTo(-50, 238);
  ctx.lineTo(-43, 301);
  ctx.lineTo(-89, 302);
  ctx.closePath();
  ctx.fill();
  ctx.fillStyle = 'rgba(61, 45, 30, 0.35)';
  ctx.fillRect(-75, 264, 26, 2);
  ctx.fillRect(-76, 272, 22, 2);
  ctx.restore();
}

export function drawOldChen(ctx, state, time) {
  if (!state.flags.meiServed || state.flags.chenServed || state.shotMode === 'cover' || state.shotMode === 'order') return;
  const x = 880;
  const bob = Math.sin(time * 0.8 + 2) * 0.7;
  ctx.save();
  ctx.translate(x, 214 + bob);
  softShadow(ctx, 0, 322, 121, 18, 0.35);
  faceWarmth(ctx, -38, 103, 108);

  // Wide jacket, a blunt rectangle softened by brushy edges.
  const jacket = ctx.createLinearGradient(-116, 170, 102, 325);
  jacket.addColorStop(0, '#323331');
  jacket.addColorStop(0.42, '#4a493f');
  jacket.addColorStop(1, '#1d211f');
  ctx.fillStyle = jacket;
  ctx.beginPath();
  ctx.moveTo(-115, 326);
  ctx.bezierCurveTo(-118, 243, -100, 184, -58, 160);
  ctx.lineTo(-15, 147);
  ctx.lineTo(32, 150);
  ctx.bezierCurveTo(83, 171, 109, 234, 112, 326);
  ctx.closePath();
  ctx.fill();
  ctx.strokeStyle = 'rgba(213, 176, 113, 0.2)';
  ctx.lineWidth = 2;
  ctx.beginPath();
  ctx.moveTo(-106, 190);
  ctx.quadraticCurveTo(-119, 250, -110, 314);
  ctx.stroke();
  ctx.strokeStyle = 'rgba(8, 11, 10, 0.55)';
  ctx.beginPath();
  ctx.moveTo(17, 169);
  ctx.lineTo(18, 317);
  ctx.stroke();
  // Wide lapels and the worn line of a driver's jacket.
  ctx.fillStyle = 'rgba(25, 28, 26, 0.64)';
  ctx.beginPath();
  ctx.moveTo(-46, 159);
  ctx.lineTo(-17, 189);
  ctx.lineTo(-44, 249);
  ctx.lineTo(-73, 184);
  ctx.closePath();
  ctx.fill();
  ctx.beginPath();
  ctx.moveTo(43, 164);
  ctx.lineTo(18, 188);
  ctx.lineTo(44, 247);
  ctx.lineTo(68, 181);
  ctx.closePath();
  ctx.fill();
  ctx.strokeStyle = 'rgba(205, 176, 122, 0.17)';
  ctx.lineWidth = 1.4;
  ctx.beginPath();
  ctx.moveTo(-82, 202);
  ctx.quadraticCurveTo(-58, 211, -27, 208);
  ctx.moveTo(28, 211);
  ctx.quadraticCurveTo(59, 213, 82, 203);
  ctx.stroke();
  ctx.fillStyle = 'rgba(15, 16, 14, 0.65)';
  for (let i = 0; i < 3; i += 1) {
    ctx.beginPath();
    ctx.arc(1, 196 + i * 26, 3, 0, Math.PI * 2);
    ctx.fill();
  }

  // Collar, neck, head.
  ctx.fillStyle = '#c28c67';
  ctx.beginPath();
  ctx.moveTo(-21, 128);
  ctx.lineTo(-17, 166);
  ctx.quadraticCurveTo(0, 177, 22, 162);
  ctx.lineTo(18, 126);
  ctx.closePath();
  ctx.fill();
  const skin = ctx.createRadialGradient(-11, 88, 2, 0, 92, 54);
  skin.addColorStop(0, '#dbb08b');
  skin.addColorStop(0.66, '#b77a5a');
  skin.addColorStop(1, '#765040');
  ctx.fillStyle = skin;
  ctx.beginPath();
  ctx.ellipse(0, 91, 36, 44, -0.03, 0, Math.PI * 2);
  ctx.fill();

  // Grey hair, heavy brows, a driver's cap tucked under one arm? We use hair.
  ctx.fillStyle = '#6d6b62';
  ctx.beginPath();
  ctx.moveTo(-38, 83);
  ctx.bezierCurveTo(-35, 49, 2, 39, 35, 57);
  ctx.bezierCurveTo(45, 65, 40, 82, 36, 88);
  ctx.bezierCurveTo(11, 73, -13, 72, -38, 83);
  ctx.closePath();
  ctx.fill();
  ctx.fillStyle = 'rgba(223, 210, 183, 0.32)';
  ctx.beginPath();
  ctx.moveTo(-28, 57);
  ctx.quadraticCurveTo(-6, 47, 24, 54);
  ctx.strokeStyle = 'rgba(223, 210, 183, 0.32)';
  ctx.lineWidth = 2;
  ctx.stroke();

  // Heavier face: brows, eyes, nose, moustache.
  ctx.strokeStyle = '#45362c';
  ctx.lineWidth = 2.5;
  ctx.beginPath();
  ctx.moveTo(-24, 84);
  ctx.lineTo(-9, 82);
  ctx.moveTo(8, 82);
  ctx.lineTo(25, 85);
  ctx.stroke();
  ctx.fillStyle = '#32251f';
  ctx.beginPath();
  ctx.arc(-17, 90, 1.8, 0, Math.PI * 2);
  ctx.arc(17, 90, 1.8, 0, Math.PI * 2);
  ctx.fill();
  ctx.strokeStyle = '#744638';
  ctx.lineWidth = 1.6;
  ctx.beginPath();
  ctx.moveTo(0, 91);
  ctx.quadraticCurveTo(-3, 105, 4, 107);
  ctx.stroke();
  ctx.fillStyle = 'rgba(74, 58, 47, 0.78)';
  ctx.beginPath();
  ctx.ellipse(2, 118, 19, 4.2, 0.03, 0, Math.PI * 2);
  ctx.fill();
  ctx.strokeStyle = '#5b3a31';
  ctx.beginPath();
  ctx.moveTo(-8, 127);
  ctx.quadraticCurveTo(1, 130, 11, 126);
  ctx.stroke();

  // Thermos on the counter.
  ctx.fillStyle = '#745b45';
  ctx.fillRect(-86, 251, 27, 70);
  ctx.fillStyle = '#4c3c2e';
  ctx.fillRect(-91, 243, 36, 12);
  ctx.fillStyle = '#bba880';
  ctx.fillRect(-84, 267, 23, 4);
  ctx.strokeStyle = 'rgba(243, 225, 188, 0.25)';
  ctx.lineWidth = 1.2;
  ctx.beginPath();
  ctx.moveTo(-82, 271);
  ctx.lineTo(-82, 312);
  ctx.stroke();
  ctx.restore();
}

export function drawGirl(ctx, state, time) {
  const visible = (state.flags.chenServed && !state.flags.girlServed)
    || state.shotMode === 'ending'
    || (state.flags.girlServed && state.mode === 'ending');
  if (!visible) return;
  const x = state.shotMode === 'ending' ? 878 : 908;
  const bob = Math.sin(time * 1.05 + 0.3) * 0.9;
  ctx.save();
  ctx.translate(x, 214 + bob);
  softShadow(ctx, 0, 323, 112, 16, 0.33);
  faceWarmth(ctx, -34, 101, 108);

  // An open yellow umbrella held above the right shoulder. It is drawn first so
  // the girl's silhouette reads against it; the shaft returns after her coat.
  ctx.save();
  ctx.rotate(-0.025);
  const canopy = ctx.createLinearGradient(-10, 72, 186, 153);
  canopy.addColorStop(0, '#a77f22');
  canopy.addColorStop(0.45, '#d4ad39');
  canopy.addColorStop(1, '#8f6b1e');
  ctx.fillStyle = canopy;
  ctx.beginPath();
  ctx.moveTo(-12, 152);
  ctx.bezierCurveTo(-8, 104, 26, 76, 80, 74);
  ctx.bezierCurveTo(135, 73, 172, 104, 186, 154);
  ctx.bezierCurveTo(162, 139, 143, 127, 121, 119);
  ctx.bezierCurveTo(102, 146, 52, 151, 35, 118);
  ctx.bezierCurveTo(13, 125, -1, 138, -12, 152);
  ctx.closePath();
  ctx.fill();
  ctx.strokeStyle = 'rgba(249, 222, 126, 0.48)';
  ctx.lineWidth = 1.7;
  for (let i = 0; i < 6; i += 1) {
    const x = -2 + i * 36;
    ctx.beginPath();
    ctx.moveTo(79, 77);
    ctx.quadraticCurveTo((79 + x) / 2, 99, x, 132 + (i % 2) * 4);
    ctx.stroke();
  }
  ctx.strokeStyle = 'rgba(62, 41, 14, 0.44)';
  ctx.lineWidth = 2;
  ctx.beginPath();
  ctx.moveTo(-12, 152);
  ctx.quadraticCurveTo(75, 128, 186, 154);
  ctx.stroke();
  ctx.fillStyle = '#6e521d';
  ctx.beginPath();
  ctx.arc(79, 72, 3.5, 0, Math.PI * 2);
  ctx.fill();
  ctx.restore();

  // Dark coat, slight frame, both hands near the counter.
  const coat = ctx.createLinearGradient(-86, 150, 85, 325);
  coat.addColorStop(0, '#282a2c');
  coat.addColorStop(0.5, '#3c4145');
  coat.addColorStop(1, '#171c20');
  ctx.fillStyle = coat;
  ctx.beginPath();
  ctx.moveTo(-77, 326);
  ctx.bezierCurveTo(-78, 237, -60, 181, -31, 157);
  ctx.bezierCurveTo(-10, 141, 26, 143, 45, 160);
  ctx.bezierCurveTo(70, 183, 79, 247, 77, 326);
  ctx.closePath();
  ctx.fill();
  ctx.strokeStyle = '#2a1b10';
  ctx.lineWidth = 4;
  ctx.beginPath();
  ctx.moveTo(78, 140);
  ctx.lineTo(51, 303);
  ctx.stroke();
  ctx.strokeStyle = 'rgba(243, 216, 121, 0.35)';
  ctx.lineWidth = 1;
  ctx.beginPath();
  ctx.moveTo(76, 142);
  ctx.lineTo(49, 300);
  ctx.stroke();
  ctx.strokeStyle = 'rgba(255, 189, 106, 0.18)';
  ctx.lineWidth = 1.8;
  ctx.beginPath();
  ctx.moveTo(-64, 186);
  ctx.quadraticCurveTo(-76, 246, -70, 316);
  ctx.stroke();
  // A small collar, old buttons, and the wet sheen on one shoulder.
  ctx.fillStyle = 'rgba(24, 26, 29, 0.8)';
  ctx.beginPath();
  ctx.moveTo(-32, 159);
  ctx.lineTo(-7, 178);
  ctx.lineTo(-31, 218);
  ctx.lineTo(-51, 178);
  ctx.closePath();
  ctx.fill();
  ctx.beginPath();
  ctx.moveTo(37, 161);
  ctx.lineTo(14, 178);
  ctx.lineTo(34, 219);
  ctx.lineTo(56, 181);
  ctx.closePath();
  ctx.fill();
  ctx.strokeStyle = 'rgba(214, 222, 219, 0.16)';
  ctx.lineWidth = 1.3;
  ctx.beginPath();
  ctx.moveTo(-49, 178);
  ctx.quadraticCurveTo(-65, 219, -60, 269);
  ctx.moveTo(58, 181);
  ctx.quadraticCurveTo(69, 224, 63, 282);
  ctx.stroke();
  ctx.fillStyle = '#6e7274';
  for (let i = 0; i < 3; i += 1) {
    ctx.beginPath();
    ctx.arc(1, 199 + i * 25, 2.4, 0, Math.PI * 2);
    ctx.fill();
  }
  ctx.fillStyle = 'rgba(236, 220, 184, 0.24)';
  ctx.beginPath();
  ctx.ellipse(-40, 188, 2, 8, 0.45, 0, Math.PI * 2);
  ctx.fill();

  // Neck and young face.
  ctx.fillStyle = '#d29b75';
  ctx.beginPath();
  ctx.moveTo(-14, 126);
  ctx.lineTo(-11, 153);
  ctx.quadraticCurveTo(1, 160, 15, 151);
  ctx.lineTo(12, 123);
  ctx.closePath();
  ctx.fill();
  const skin = ctx.createRadialGradient(-7, 82, 2, 0, 86, 50);
  skin.addColorStop(0, '#f0c69b');
  skin.addColorStop(0.62, '#d4a078');
  skin.addColorStop(1, '#95644d');
  ctx.fillStyle = skin;
  ctx.beginPath();
  ctx.ellipse(0, 87, 29, 37, 0.03, 0, Math.PI * 2);
  ctx.fill();

  // Dark hair, tied back. A small wet strand on one cheek.
  ctx.fillStyle = '#171313';
  ctx.beginPath();
  ctx.moveTo(-34, 82);
  ctx.bezierCurveTo(-37, 50, -11, 38, 18, 44);
  ctx.bezierCurveTo(39, 48, 43, 70, 34, 87);
  ctx.bezierCurveTo(23, 76, 5, 69, -10, 72);
  ctx.bezierCurveTo(-21, 73, -27, 77, -34, 82);
  ctx.closePath();
  ctx.fill();
  ctx.beginPath();
  ctx.moveTo(-32, 82);
  ctx.quadraticCurveTo(-39, 105, -31, 120);
  ctx.lineTo(-25, 91);
  ctx.closePath();
  ctx.fill();
  ctx.beginPath();
  ctx.moveTo(32, 82);
  ctx.quadraticCurveTo(40, 106, 33, 126);
  ctx.lineTo(25, 93);
  ctx.closePath();
  ctx.fill();
  ctx.strokeStyle = '#514035';
  ctx.lineWidth = 1.5;
  ctx.beginPath();
  ctx.moveTo(-18, 89);
  ctx.quadraticCurveTo(-11, 85, -5, 90);
  ctx.moveTo(7, 89);
  ctx.quadraticCurveTo(14, 85, 21, 90);
  ctx.stroke();
  ctx.fillStyle = '#30231e';
  ctx.beginPath();
  ctx.arc(-12, 91, 1.6, 0, Math.PI * 2);
  ctx.arc(13, 91, 1.6, 0, Math.PI * 2);
  ctx.fill();
  ctx.strokeStyle = 'rgba(91, 56, 44, 0.65)';
  ctx.lineWidth = 1.3;
  ctx.beginPath();
  ctx.moveTo(0, 92);
  ctx.quadraticCurveTo(-2, 101, 3, 103);
  ctx.stroke();
  ctx.strokeStyle = '#7b463f';
  ctx.beginPath();
  ctx.moveTo(-6, 112);
  ctx.quadraticCurveTo(2, 115, 9, 111);
  ctx.stroke();

  // Hands on the counter, one still holding the umbrella handle.
  ctx.fillStyle = '#d9a37c';
  ctx.beginPath();
  ctx.ellipse(-58, 300, 22, 8, -0.2, 0, Math.PI * 2);
  ctx.fill();
  ctx.beginPath();
  ctx.ellipse(52, 302, 21, 8, 0.16, 0, Math.PI * 2);
  ctx.fill();
  ctx.restore();
}

export function drawSesame(ctx, x, y, scale, time, state, { onCounter = false } = {}) {
  ctx.save();
  ctx.translate(x, y);
  ctx.scale(scale, scale);
  const tail = Math.sin(time * 1.7) * 0.16;
  softShadow(ctx, 12, 15, 34, 7, 0.32);
  ctx.strokeStyle = '#5a5d57';
  ctx.lineWidth = 10;
  ctx.lineCap = 'round';
  ctx.beginPath();
  ctx.moveTo(28, 2);
  ctx.bezierCurveTo(55, 8, 47, 25, 66, 19 + tail * 16);
  ctx.stroke();
  ctx.strokeStyle = '#343a39';
  ctx.lineWidth = 3;
  ctx.beginPath();
  ctx.moveTo(49, 15);
  ctx.quadraticCurveTo(58, 20, 65, 18);
  ctx.stroke();

  const fur = ctx.createLinearGradient(-28, -28, 32, 20);
  fur.addColorStop(0, '#8c8d83');
  fur.addColorStop(0.48, '#6c706b');
  fur.addColorStop(1, '#3f4745');
  ctx.fillStyle = fur;
  ctx.beginPath();
  ctx.ellipse(0, 0, 33, 22, -0.05, 0, Math.PI * 2);
  ctx.fill();
  ctx.beginPath();
  ctx.arc(-22, -15, 16, 0, Math.PI * 2);
  ctx.fill();
  // Ears.
  ctx.beginPath();
  ctx.moveTo(-34, -24);
  ctx.lineTo(-29, -43);
  ctx.lineTo(-20, -27);
  ctx.closePath();
  ctx.fill();
  ctx.beginPath();
  ctx.moveTo(-17, -27);
  ctx.lineTo(-8, -41);
  ctx.lineTo(-4, -24);
  ctx.closePath();
  ctx.fill();
  ctx.fillStyle = 'rgba(212, 162, 154, 0.45)';
  ctx.beginPath();
  ctx.moveTo(-30, -28);
  ctx.lineTo(-28, -37);
  ctx.lineTo(-23, -29);
  ctx.fill();

  // Tabby stripes.
  ctx.strokeStyle = 'rgba(42, 48, 47, 0.65)';
  ctx.lineWidth = 3;
  for (let i = 0; i < 4; i += 1) {
    ctx.beginPath();
    ctx.moveTo(-1 + i * 10, -18);
    ctx.quadraticCurveTo(4 + i * 10, -10, 0 + i * 10, -4);
    ctx.stroke();
  }
  ctx.strokeStyle = 'rgba(67, 72, 69, 0.6)';
  ctx.beginPath();
  ctx.moveTo(-27, -23);
  ctx.lineTo(-20, -20);
  ctx.moveTo(-29, -18);
  ctx.lineTo(-21, -15);
  ctx.stroke();
  // Face: closed, content eyes.
  ctx.strokeStyle = '#1c2322';
  ctx.lineWidth = 1.8;
  if (state.flags.pettedCat) {
    ctx.beginPath();
    ctx.arc(-27, -16, 3.2, 0.2, Math.PI - 0.2);
    ctx.arc(-17, -16, 3.2, 0.2, Math.PI - 0.2);
    ctx.stroke();
  } else {
    ctx.fillStyle = '#cfbf6d';
    ctx.beginPath();
    ctx.ellipse(-27, -16, 2.4, 3.2, 0, 0, Math.PI * 2);
    ctx.ellipse(-16, -16, 2.4, 3.2, 0, 0, Math.PI * 2);
    ctx.fill();
    ctx.fillStyle = '#121817';
    ctx.fillRect(-27.5, -18, 1, 4);
    ctx.fillRect(-16.5, -18, 1, 4);
  }
  ctx.fillStyle = '#bd7772';
  ctx.beginPath();
  ctx.moveTo(-4, -20);
  ctx.lineTo(1, -17);
  ctx.lineTo(-4, -15);
  ctx.closePath();
  ctx.fill();
  ctx.strokeStyle = 'rgba(244, 239, 230, 0.45)';
  ctx.lineWidth = 1.2;
  ctx.beginPath();
  ctx.moveTo(2, -19);
  ctx.lineTo(20, -22);
  ctx.moveTo(2, -17);
  ctx.lineTo(18, -13);
  ctx.stroke();
  // Front paws.
  ctx.fillStyle = '#5c615d';
  ctx.beginPath();
  ctx.ellipse(-16, 19, 10, 4, 0, 0, Math.PI * 2);
  ctx.ellipse(15, 20, 10, 4, 0, 0, Math.PI * 2);
  ctx.fill();
  if (!onCounter) {
    ctx.fillStyle = 'rgba(10, 15, 16, 0.2)';
    ctx.beginPath();
    ctx.ellipse(0, 26, 36, 6, 0, 0, Math.PI * 2);
    ctx.fill();
  }
  ctx.restore();
}

export function drawCookNameCard(ctx) {
  ctx.save();
  ctx.globalAlpha = 0.42;
  ctx.fillStyle = '#e6d8b8';
  ctx.font = '12px Georgia, serif';
  ctx.textAlign = 'center';
  ctx.fillText('THE COOK', 684, 451);
  ctx.textAlign = 'left';
  ctx.restore();
}
