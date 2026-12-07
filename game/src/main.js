// Boot the shop, scale the 1280x720 painting into any desktop window, and keep
// one animation loop for steam, rain, typewriter text and the hand cursor.

import { createState, updateState } from './state.js';
import { createBackground } from './scene.js';
import { drawWorld } from './render.js';
import { drawCursor, drawDialogue, drawEndingCard, drawInventory, drawTitle } from './ui.js';
import { getHotspots, handleClick, handleKey, updateHover } from './input.js';
import { applyShot } from './shots.js';

const WIDTH = 1280;
const HEIGHT = 720;
const canvas = document.querySelector('#game');
const statusNode = document.querySelector('#status');
const ctx = canvas.getContext('2d', { alpha: false });
const state = createState();
const background = createBackground(20261207);

const params = new URLSearchParams(window.location.search);
const requestedShot = params.get('shot');
if (requestedShot && applyShot(state, requestedShot)) {
  state.shotMode = requestedShot;
} else {
  state.mode = 'title';
}

let view = { scale: 1, offsetX: 0, offsetY: 0, dpr: 1 };
let lastFrame = performance.now();

function resize() {
  const dpr = Math.min(window.devicePixelRatio || 1, 2);
  const cssWidth = window.innerWidth;
  const cssHeight = window.innerHeight;
  canvas.width = Math.max(1, Math.round(cssWidth * dpr));
  canvas.height = Math.max(1, Math.round(cssHeight * dpr));
  canvas.style.width = `${cssWidth}px`;
  canvas.style.height = `${cssHeight}px`;
  const scale = Math.min(cssWidth / WIDTH, cssHeight / HEIGHT);
  view = {
    scale,
    offsetX: (cssWidth - WIDTH * scale) / 2,
    offsetY: (cssHeight - HEIGHT * scale) / 2,
    dpr,
  };
}

function logicalPoint(event) {
  const rect = canvas.getBoundingClientRect();
  const cssX = event.clientX - rect.left;
  const cssY = event.clientY - rect.top;
  return {
    x: (cssX - view.offsetX) / view.scale,
    y: (cssY - view.offsetY) / view.scale,
  };
}

function speakStatus() {
  if (state.status === state.lastStatus) return;
  state.lastStatus = state.status;
  statusNode.textContent = state.status;
}

function frame(now) {
  const dt = Math.min(0.05, Math.max(0, (now - lastFrame) / 1000));
  lastFrame = now;
  if (!state.shotMode) updateState(state, dt);

  ctx.setTransform(1, 0, 0, 1, 0, 0);
  ctx.fillStyle = '#04090b';
  ctx.fillRect(0, 0, canvas.width, canvas.height);
  ctx.setTransform(
    view.dpr * view.scale,
    0,
    0,
    view.dpr * view.scale,
    view.dpr * view.offsetX,
    view.dpr * view.offsetY,
  );
  ctx.save();
  ctx.beginPath();
  ctx.rect(0, 0, WIDTH, HEIGHT);
  ctx.clip();

  const hotspots = state.shotMode
    ? (state.shotMode === 'cover'
      ? getHotspots(state).filter((spot) => state.shotEmphasis.includes(spot.id))
      : [])
    : (state.mode === 'play' || state.mode === 'title' ? getHotspots(state) : []);
  drawWorld(ctx, state, background, state.mode === 'title' ? [] : hotspots, state.time);
  drawDialogue(ctx, state, state.time);
  drawInventory(ctx, state, state.time);
  drawTitle(ctx, state, state.time);
  drawEndingCard(ctx, state, state.time);
  drawCursor(ctx, state);
  ctx.restore();

  speakStatus();
  requestAnimationFrame(frame);
}

canvas.addEventListener('pointermove', (event) => {
  if (state.shotMode) return;
  const point = logicalPoint(event);
  updateHover(state, point.x, point.y);
});

canvas.addEventListener('pointerleave', () => {
  state.pointer.inside = false;
  state.hoverLabel = '';
  state.hoverId = null;
});

canvas.addEventListener('pointerdown', (event) => {
  event.preventDefault();
  if (state.shotMode) return;
  const point = logicalPoint(event);
  handleClick(state, point.x, point.y);
});

window.addEventListener('keydown', (event) => {
  if (event.key !== ' ' && event.key !== 'Enter') return;
  if (state.shotMode) return;
  event.preventDefault();
  const point = state.pointer.inside ? state.pointer : { x: -10, y: -10 };
  updateHover(state, point.x, point.y);
  handleKey(state, event.key);
});

window.addEventListener('resize', resize);
window.addEventListener('blur', () => {
  state.pointer.inside = false;
});

resize();
requestAnimationFrame(frame);
