// The hand-painted interface: a dialogue panel that keeps the scene visible,
// four counter-kit slots, a drawn cursor, and the two quiet title cards.

import { ITEMS, currentLine, dialogueComplete } from './state.js';
import { ambientLine } from './story.js';

const WIDTH = 1280;
const HEIGHT = 720;
export const DIALOGUE = { x: 34, y: 570, w: 1212, h: 144 };
export const SLOT = 56;
export const SLOT_GAP = 10;
export const INVENTORY_X = 1240 - (SLOT * 4 + SLOT_GAP * 3);
export const INVENTORY_Y = 501;
export const PLAY_AGAIN = { x: 520, y: 488, w: 240, h: 54 };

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

function wrapLines(ctx, text, maxWidth) {
  const words = text.split(/\s+/);
  const lines = [];
  let line = '';
  for (const word of words) {
    const test = line ? `${line} ${word}` : word;
    if (ctx.measureText(test).width > maxWidth && line) {
      lines.push(line);
      line = word;
    } else {
      line = test;
    }
  }
  if (line) lines.push(line);
  return lines;
}

function drawPanelWood(ctx, x, y, w, h) {
  const panel = ctx.createLinearGradient(0, y, 0, y + h);
  panel.addColorStop(0, 'rgba(44, 27, 19, 0.97)');
  panel.addColorStop(0.5, 'rgba(31, 19, 14, 0.965)');
  panel.addColorStop(1, 'rgba(18, 11, 9, 0.98)');
  ctx.fillStyle = panel;
  roundedRect(ctx, x, y, w, h, 6);
  ctx.fill();

  ctx.save();
  ctx.globalAlpha = 0.2;
  ctx.strokeStyle = '#b37a4b';
  ctx.lineWidth = 1;
  for (let yy = y + 13; yy < y + h; yy += 18) {
    ctx.beginPath();
    ctx.moveTo(x + 6, yy);
    ctx.bezierCurveTo(x + w * 0.3, yy + 2, x + w * 0.7, yy - 2, x + w - 6, yy + 1);
    ctx.stroke();
  }
  ctx.restore();

  ctx.strokeStyle = 'rgba(244, 239, 230, 0.58)';
  ctx.lineWidth = 1.4;
  ctx.beginPath();
  ctx.moveTo(x + 8, y + 1);
  ctx.lineTo(x + w - 8, y + 1);
  ctx.stroke();
  ctx.strokeStyle = 'rgba(8, 5, 4, 0.7)';
  ctx.lineWidth = 2;
  roundedRect(ctx, x + 1, y + 1, w - 2, h - 2, 6);
  ctx.stroke();
}

function drawSpeakerMark(ctx, x, y, time) {
  ctx.save();
  ctx.translate(x, y);
  ctx.rotate(Math.PI / 4);
  ctx.fillStyle = `rgba(255, 189, 106, ${0.68 + Math.sin(time * 2.2) * 0.12})`;
  ctx.fillRect(-3.5, -3.5, 7, 7);
  ctx.strokeStyle = 'rgba(20, 12, 9, 0.6)';
  ctx.lineWidth = 1;
  ctx.strokeRect(-3.5, -3.5, 7, 7);
  ctx.restore();
}

export function drawDialogue(ctx, state, time) {
  if (state.mode === 'title' || state.mode === 'ending-card') return;
  const { x, y, w, h } = DIALOGUE;
  drawPanelWood(ctx, x, y, w, h);

  let line = currentLine(state);
  let speaker;
  let text;
  let typed = true;
  if (line) {
    speaker = line.speaker;
    const count = Math.floor(state.dialogue.chars);
    text = line.text.slice(0, count);
    typed = count >= line.text.length;
  } else {
    const ambient = ambientLine(state)[0];
    speaker = ambient.speaker;
    text = ambient.text;
  }
  const cleanSpeaker = String(speaker || 'THE COOK').toUpperCase();
  drawSpeakerMark(ctx, x + 24, y + 29, time);
  ctx.fillStyle = '#d9b37c';
  ctx.font = '600 14px Georgia, "Times New Roman", serif';
  ctx.letterSpacing = '1.5px';
  ctx.fillText(cleanSpeaker, x + 38, y + 34);
  ctx.letterSpacing = '0px';

  ctx.fillStyle = '#f4efe6';
  ctx.font = '26px Georgia, "Songti SC", "STSong", serif';
  ctx.shadowColor = 'rgba(0, 0, 0, 0.35)';
  ctx.shadowBlur = 3;
  const lines = wrapLines(ctx, text, w - 92);
  const shown = lines.slice(0, 3);
  shown.forEach((part, index) => {
    ctx.fillText(part, x + 38, y + 72 + index * 31);
  });
  ctx.shadowBlur = 0;

  // Small decorative rule and blinking advance triangle.
  ctx.strokeStyle = 'rgba(244, 239, 230, 0.16)';
  ctx.lineWidth = 1;
  ctx.beginPath();
  ctx.moveTo(x + 38, y + h - 17);
  ctx.lineTo(x + w - 100, y + h - 17);
  ctx.stroke();
  ctx.fillStyle = 'rgba(244, 239, 230, 0.36)';
  ctx.font = '11px Georgia, serif';
  ctx.textAlign = 'right';
  ctx.fillText(line ? 'CLICK · SPACE' : 'THE SHOP IS OPEN', x + w - 38, y + h - 19);
  ctx.textAlign = 'left';

  const blink = Math.sin(time * 5.2) > -0.05;
  if (blink) {
    ctx.fillStyle = typed ? '#d9b37c' : 'rgba(217, 179, 124, 0.4)';
    ctx.beginPath();
    ctx.moveTo(x + w - 28, y + h - 28);
    ctx.lineTo(x + w - 16, y + h - 28);
    ctx.lineTo(x + w - 22, y + h - 19);
    ctx.closePath();
    ctx.fill();
  }
}

export function drawTopBar(ctx, state) {
  if (state.mode !== 'play') return;
  const bar = ctx.createLinearGradient(0, 0, 0, 52);
  bar.addColorStop(0, 'rgba(4, 9, 11, 0.9)');
  bar.addColorStop(1, 'rgba(4, 9, 11, 0.32)');
  ctx.fillStyle = bar;
  ctx.fillRect(0, 0, WIDTH, 52);
  ctx.strokeStyle = 'rgba(217, 179, 124, 0.22)';
  ctx.lineWidth = 1;
  ctx.beginPath();
  ctx.moveTo(0, 52);
  ctx.lineTo(WIDTH, 52);
  ctx.stroke();

  ctx.save();
  ctx.translate(20, 26);
  ctx.rotate(Math.PI / 4);
  ctx.fillStyle = 'rgba(217, 179, 124, 0.82)';
  ctx.fillRect(-3, -3, 6, 6);
  ctx.restore();
  ctx.fillStyle = '#e8d9b9';
  ctx.font = '16px Georgia, "Songti SC", serif';
  ctx.fillText('深夜面馆  ·  Two A.M. Noodle Shop', 34, 33);

  ctx.fillStyle = 'rgba(244, 239, 230, 0.66)';
  ctx.font = '12px Georgia, serif';
  ctx.textAlign = 'center';
  ctx.fillText('Three orders before the rain stops.', 640, 32);

  ctx.textAlign = 'right';
  ctx.fillStyle = '#d9b37c';
  ctx.fillText(`${state.bowlsRemembered ?? 0} / 3 BOWLS REMEMBERED`, 1256, 32);
  ctx.textAlign = 'left';
}

function drawItemIcon(ctx, id, cx, cy, time) {
  ctx.save();
  ctx.translate(cx, cy);
  if (id === 'slip') {
    ctx.rotate(-0.08);
    ctx.fillStyle = '#e6d6b2';
    ctx.beginPath();
    ctx.moveTo(-15, -20);
    ctx.lineTo(16, -18);
    ctx.lineTo(14, 21);
    ctx.lineTo(-13, 18);
    ctx.closePath();
    ctx.fill();
    ctx.fillStyle = '#6f5037';
    ctx.font = 'bold 11px Georgia, serif';
    ctx.fillText('No. 7', -11, -5);
    ctx.strokeStyle = 'rgba(90, 62, 42, 0.55)';
    ctx.lineWidth = 1;
    ctx.beginPath();
    ctx.moveTo(-9, 3);
    ctx.lineTo(8, 4);
    ctx.moveTo(-9, 9);
    ctx.lineTo(5, 10);
    ctx.stroke();
  } else if (id === 'bowl') {
    ctx.fillStyle = '#4f86a4';
    ctx.beginPath();
    ctx.moveTo(-21, -7);
    ctx.bezierCurveTo(-18, 10, -8, 17, 0, 18);
    ctx.bezierCurveTo(10, 17, 19, 9, 21, -7);
    ctx.closePath();
    ctx.fill();
    ctx.fillStyle = '#2d5368';
    ctx.beginPath();
    ctx.ellipse(0, -7, 21, 5, 0, 0, Math.PI * 2);
    ctx.fill();
    ctx.strokeStyle = '#e0ddc8';
    ctx.lineWidth = 2;
    ctx.beginPath();
    ctx.moveTo(-16, 1);
    ctx.quadraticCurveTo(0, 9, 16, 0);
    ctx.stroke();
  } else if (id === 'noodles') {
    ctx.strokeStyle = '#d9ba6c';
    ctx.lineWidth = 2.4;
    for (let i = 0; i < 5; i += 1) {
      ctx.beginPath();
      ctx.moveTo(-18 + i * 8, -19);
      ctx.bezierCurveTo(-25 + i * 8, -8, -9 + i * 8, 2, -17 + i * 8, 17);
      ctx.stroke();
    }
    ctx.strokeStyle = '#8d5c35';
    ctx.lineWidth = 2;
    ctx.beginPath();
    ctx.moveTo(-19, 5);
    ctx.lineTo(18, 3);
    ctx.stroke();
  } else if (id === 'egg') {
    ctx.fillStyle = '#f0dfba';
    ctx.beginPath();
    ctx.ellipse(0, 1, 16, 20, -0.15, 0, Math.PI * 2);
    ctx.fill();
    ctx.fillStyle = '#e1a33d';
    ctx.beginPath();
    ctx.arc(7, 1, 6, 0, Math.PI * 2);
    ctx.fill();
    ctx.fillStyle = 'rgba(255, 250, 226, 0.55)';
    ctx.beginPath();
    ctx.ellipse(-5, -7, 4, 7, -0.2, 0, Math.PI * 2);
    ctx.fill();
  } else if (id === 'sesame') {
    ctx.fillStyle = '#c58b3f';
    roundedRect(ctx, -11, -16, 22, 33, 5);
    ctx.fill();
    ctx.fillStyle = '#d4b987';
    ctx.fillRect(-6, -22, 12, 8);
    ctx.strokeStyle = 'rgba(255, 232, 176, 0.48)';
    ctx.lineWidth = 1.5;
    ctx.beginPath();
    ctx.moveTo(-7, -8);
    ctx.lineTo(-7, 10);
    ctx.stroke();
    ctx.fillStyle = 'rgba(72, 42, 22, 0.55)';
    ctx.font = '9px Georgia, serif';
    ctx.textAlign = 'center';
    ctx.fillText('香', 0, 6);
    ctx.textAlign = 'left';
  } else if (id === 'crane') {
    const flap = Math.sin(time * 1.8) * 2;
    ctx.rotate(-0.04);
    ctx.fillStyle = '#f4efe6';
    ctx.beginPath();
    ctx.moveTo(-19, 8);
    ctx.lineTo(0, -11);
    ctx.lineTo(21, 5);
    ctx.lineTo(6, 14);
    ctx.lineTo(-2, 2);
    ctx.closePath();
    ctx.fill();
    ctx.beginPath();
    ctx.moveTo(0, -11);
    ctx.lineTo(-4 - flap, -23);
    ctx.lineTo(8, -13);
    ctx.closePath();
    ctx.fill();
    ctx.strokeStyle = 'rgba(88, 70, 49, 0.4)';
    ctx.lineWidth = 1;
    ctx.beginPath();
    ctx.moveTo(-14, 5);
    ctx.lineTo(4, -5);
    ctx.lineTo(18, 5);
    ctx.stroke();
  }
  ctx.restore();
}

function slotRect(index) {
  return {
    x: INVENTORY_X + index * (SLOT + SLOT_GAP),
    y: INVENTORY_Y,
    w: SLOT,
    h: SLOT,
  };
}

export function visibleInventory(state) {
  const food = state.inventory.filter((id) => id !== 'crane');
  const slots = food.slice(0, 4);
  if (slots.length < 4 && state.inventory.includes('crane')) slots.push('crane');
  return slots;
}

export function drawInventory(ctx, state, time) {
  if (state.mode === 'title' || state.mode === 'ending-card') return;
  const items = visibleInventory(state);
  ctx.save();
  ctx.fillStyle = 'rgba(217, 179, 124, 0.7)';
  ctx.font = '11px Georgia, serif';
  ctx.textAlign = 'right';
  ctx.fillText('COUNTER KIT', INVENTORY_X + SLOT * 4 + SLOT_GAP * 3, INVENTORY_Y - 9);
  ctx.textAlign = 'left';

  for (let i = 0; i < 4; i += 1) {
    const rect = slotRect(i);
    const id = items[i];
    const selected = id && state.selectedItem === id;
    ctx.fillStyle = selected ? 'rgba(76, 45, 27, 0.96)' : 'rgba(19, 13, 11, 0.88)';
    roundedRect(ctx, rect.x, rect.y, rect.w, rect.h, 5);
    ctx.fill();
    ctx.strokeStyle = selected
      ? `rgba(255, 202, 130, ${0.82 + Math.sin(time * 3) * 0.1})`
      : 'rgba(232, 217, 191, 0.42)';
    ctx.lineWidth = selected ? 2 : 1.25;
    roundedRect(ctx, rect.x + 1, rect.y + 1, rect.w - 2, rect.h - 2, 4);
    ctx.stroke();
    ctx.strokeStyle = 'rgba(255, 255, 255, 0.05)';
    ctx.beginPath();
    ctx.moveTo(rect.x + 5, rect.y + 6);
    ctx.lineTo(rect.x + rect.w - 5, rect.y + 6);
    ctx.stroke();
    if (id) {
      drawItemIcon(ctx, id, rect.x + rect.w / 2, rect.y + rect.h / 2, time);
    } else {
      ctx.strokeStyle = 'rgba(232, 217, 191, 0.15)';
      ctx.lineWidth = 1;
      ctx.beginPath();
      ctx.moveTo(rect.x + 19, rect.y + 28);
      ctx.lineTo(rect.x + 37, rect.y + 28);
      ctx.stroke();
    }
  }

  // A keepsake hangs just outside the four working slots.
  if (state.inventory.includes('crane') && !items.includes('crane')) {
    ctx.strokeStyle = 'rgba(232, 217, 191, 0.32)';
    ctx.lineWidth = 1;
    ctx.beginPath();
    ctx.moveTo(INVENTORY_X - 3, INVENTORY_Y + 7);
    ctx.quadraticCurveTo(INVENTORY_X - 20, INVENTORY_Y + 22, INVENTORY_X - 12, INVENTORY_Y + 48);
    ctx.stroke();
    drawItemIcon(ctx, 'crane', INVENTORY_X - 22, INVENTORY_Y + 31, time);
    ctx.fillStyle = 'rgba(217, 179, 124, 0.62)';
    ctx.font = '9px Georgia, serif';
    ctx.textAlign = 'right';
    ctx.fillText('keepsake', INVENTORY_X - 4, INVENTORY_Y + 68);
    ctx.textAlign = 'left';
  }
  ctx.restore();
}

export function drawCursor(ctx, state) {
  if (!state.pointer.inside) return;
  const { x, y } = state.pointer;
  ctx.save();

  // A little brush-drawn arrow with a wobbling ink outline.
  ctx.translate(x, y);
  ctx.fillStyle = '#f1e6cb';
  ctx.strokeStyle = '#2b1a12';
  ctx.lineWidth = 1.5;
  ctx.beginPath();
  ctx.moveTo(0, 0);
  ctx.lineTo(3.5, 22);
  ctx.lineTo(9.2, 15.6);
  ctx.lineTo(15.4, 24);
  ctx.lineTo(19.8, 20.6);
  ctx.lineTo(13.8, 12.4);
  ctx.lineTo(21.8, 11.4);
  ctx.closePath();
  ctx.fill();
  ctx.stroke();

  if (state.hoverLabel) {
    ctx.font = '14px Georgia, serif';
    const width = Math.min(430, ctx.measureText(state.hoverLabel).width + 24);
    // The context is already translated to the cursor, so these are local.
    const lx = Math.min(20, 1280 - width - 8 - x);
    const ly = y + 57 > 720 ? -37 : 27;
    ctx.fillStyle = 'rgba(18, 12, 9, 0.93)';
    roundedRect(ctx, lx, ly, width, 30, 4);
    ctx.fill();
    ctx.strokeStyle = 'rgba(255, 202, 130, 0.42)';
    ctx.lineWidth = 1;
    roundedRect(ctx, lx + 0.5, ly + 0.5, width - 1, 29, 4);
    ctx.stroke();
    ctx.fillStyle = '#f4efe6';
    ctx.fillText(state.hoverLabel, lx + 11, ly + 20);
  }
  ctx.restore();
}

function drawHangingCords(ctx) {
  ctx.strokeStyle = 'rgba(16, 9, 6, 0.85)';
  ctx.lineWidth = 2;
  ctx.beginPath();
  ctx.moveTo(486, 148);
  ctx.lineTo(476, 182);
  ctx.moveTo(795, 148);
  ctx.lineTo(805, 182);
  ctx.stroke();
}

export function drawTitle(ctx, state, time) {
  if (state.mode !== 'title') return;
  const overlay = ctx.createLinearGradient(0, 0, 0, HEIGHT);
  overlay.addColorStop(0, 'rgba(3, 9, 12, 0.5)');
  overlay.addColorStop(0.45, 'rgba(4, 11, 14, 0.18)');
  overlay.addColorStop(1, 'rgba(2, 7, 9, 0.76)');
  ctx.fillStyle = overlay;
  ctx.fillRect(0, 0, WIDTH, HEIGHT);

  drawHangingCords(ctx);
  const board = ctx.createLinearGradient(0, 174, 0, 354);
  board.addColorStop(0, 'rgba(52, 29, 20, 0.98)');
  board.addColorStop(1, 'rgba(25, 14, 10, 0.98)');
  ctx.fillStyle = board;
  roundedRect(ctx, 402, 178, 476, 176, 7);
  ctx.fill();
  ctx.strokeStyle = 'rgba(217, 179, 124, 0.4)';
  ctx.lineWidth = 2;
  roundedRect(ctx, 407, 183, 466, 166, 5);
  ctx.stroke();
  ctx.strokeStyle = 'rgba(8, 5, 4, 0.7)';
  ctx.lineWidth = 2;
  roundedRect(ctx, 402, 178, 476, 176, 7);
  ctx.stroke();

  // The title itself, in cream on dark wood.
  ctx.textAlign = 'center';
  ctx.fillStyle = '#f0e2c3';
  ctx.font = '56px "Songti SC", "STSong", Georgia, serif';
  ctx.fillText('深 夜 面 馆', 640, 259);
  ctx.strokeStyle = 'rgba(217, 179, 124, 0.32)';
  ctx.lineWidth = 1;
  ctx.beginPath();
  ctx.moveTo(500, 279);
  ctx.lineTo(780, 279);
  ctx.stroke();
  ctx.fillStyle = '#d9b37c';
  ctx.font = '27px Georgia, "Times New Roman", serif';
  ctx.fillText('Two A.M. Noodle Shop', 640, 315);
  ctx.fillStyle = 'rgba(240, 226, 195, 0.62)';
  ctx.font = '12px Georgia, serif';
  ctx.fillText('A LATE-NIGHT STORY IN THREE BOWLS', 640, 338);

  const pulse = 0.62 + Math.sin(time * 2.1) * 0.18;
  ctx.fillStyle = `rgba(244, 239, 230, ${pulse})`;
  ctx.font = '20px Georgia, "Songti SC", serif';
  ctx.fillText('Click to open the shutters', 640, 524);
  ctx.fillStyle = 'rgba(217, 179, 124, 0.55)';
  ctx.font = '11px Georgia, serif';
  ctx.fillText('CLICK  ·  SPACE  ·  ENTER', 640, 551);
  ctx.fillStyle = 'rgba(244, 239, 230, 0.34)';
  ctx.font = '11px Georgia, serif';
  ctx.fillText('An original game for make.fun  ·  2026', 640, 674);
  ctx.textAlign = 'left';
}

export function drawEndingCard(ctx, state, time) {
  if (state.mode !== 'ending-card') return;
  ctx.fillStyle = 'rgba(4, 10, 12, 0.48)';
  ctx.fillRect(0, 0, WIDTH, HEIGHT);
  const card = ctx.createLinearGradient(0, 148, 0, 562);
  card.addColorStop(0, 'rgba(47, 30, 21, 0.94)');
  card.addColorStop(1, 'rgba(24, 15, 11, 0.97)');
  ctx.fillStyle = card;
  roundedRect(ctx, 294, 142, 692, 422, 9);
  ctx.fill();
  ctx.strokeStyle = 'rgba(217, 179, 124, 0.36)';
  ctx.lineWidth = 1.5;
  roundedRect(ctx, 301, 149, 678, 408, 7);
  ctx.stroke();

  ctx.textAlign = 'center';
  ctx.fillStyle = '#d9b37c';
  ctx.font = '12px Georgia, serif';
  ctx.fillText('THE SHUTTERS STAY OPEN', 640, 192);
  ctx.fillStyle = '#f4efe6';
  ctx.font = '34px Georgia, "Songti SC", serif';
  const finalLine = state.endingLine || 'The rain softens over the alley.';
  ctx.fillText(finalLine, 640, 247);
  ctx.fillStyle = 'rgba(244, 239, 230, 0.78)';
  ctx.font = '22px Georgia, "Songti SC", serif';
  ctx.fillText('Thank you for keeping the counter open', 640, 316);
  ctx.fillStyle = 'rgba(244, 239, 230, 0.45)';
  ctx.font = '15px Georgia, serif';
  ctx.fillText(state.flags.pettedCat
    ? 'Sesame is asleep against your hand. She remembers who listened.'
    : 'Sesame is asleep by the blue bowl, just out of reach.', 640, 356);
  ctx.fillText(state.paperCraneEarned
    ? 'The paper crane stays by the bowl. The umbrella is still by the door.'
    : 'The umbrella is still by the door. The radio has one more song in it.', 640, 381);
  ctx.fillStyle = '#d9b37c';
  ctx.font = '600 11px Georgia, serif';
  ctx.letterSpacing = '1.5px';
  ctx.fillText(`${state.bowlsRemembered} OF 3 BOWLS REMEMBERED`, 640, 414);
  ctx.letterSpacing = '0px';

  const hover = state.pointer.x >= PLAY_AGAIN.x
    && state.pointer.x <= PLAY_AGAIN.x + PLAY_AGAIN.w
    && state.pointer.y >= PLAY_AGAIN.y
    && state.pointer.y <= PLAY_AGAIN.y + PLAY_AGAIN.h;
  ctx.fillStyle = hover ? 'rgba(104, 61, 34, 0.96)' : 'rgba(63, 38, 24, 0.96)';
  roundedRect(ctx, PLAY_AGAIN.x, PLAY_AGAIN.y, PLAY_AGAIN.w, PLAY_AGAIN.h, 5);
  ctx.fill();
  ctx.strokeStyle = hover ? `rgba(255, 202, 130, ${0.8 + Math.sin(time * 4) * 0.1})` : 'rgba(232, 217, 191, 0.5)';
  ctx.lineWidth = hover ? 2 : 1.2;
  roundedRect(ctx, PLAY_AGAIN.x, PLAY_AGAIN.y, PLAY_AGAIN.w, PLAY_AGAIN.h, 5);
  ctx.stroke();
  ctx.fillStyle = '#f4efe6';
  ctx.font = '20px Georgia, serif';
  ctx.fillText('Play again', 640, 522);

  ctx.fillStyle = 'rgba(217, 179, 124, 0.45)';
  ctx.font = '10px Georgia, serif';
  ctx.fillText('Two A.M. Noodle Shop  ·  深夜面馆', 640, 629);
  ctx.textAlign = 'left';
}

export function hitInventory(state, x, y) {
  const items = visibleInventory(state);
  for (let i = 0; i < 4; i += 1) {
    const rect = slotRect(i);
    if (x >= rect.x && x <= rect.x + rect.w && y >= rect.y && y <= rect.y + rect.h) {
      return items[i] ?? null;
    }
  }
  return null;
}

export function hitPlayAgain(x, y) {
  return x >= PLAY_AGAIN.x && x <= PLAY_AGAIN.x + PLAY_AGAIN.w
    && y >= PLAY_AGAIN.y && y <= PLAY_AGAIN.y + PLAY_AGAIN.h;
}
