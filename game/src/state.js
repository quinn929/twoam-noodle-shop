// The whole night lives in one plain object: story flags, the held bowl, and the
// current line of conversation. Nothing here draws or touches the DOM.

export const SAVE_VERSION = 1;

export const FLAG_NAMES = [
  'readSlips',
  'metMei',
  'meiOrderKnown',
  'meiServed',
  'chenServed',
  'girlServed',
  'hasBowl',
  'hasNoodles',
  'hasEgg',
  'hasSesameOil',
  'bowlInHand',
  'bowlFilled',
  'bowlTopped',
  'radioOn',
  'photoSeen',
  'pettedCat',
  'endingSeen',
];

export const ITEMS = {
  slip: {
    name: 'order slip',
    short: 'order slip',
    color: '#e7d7b5',
  },
  bowl: {
    name: 'chipped blue bowl',
    short: 'bowl',
    color: '#4f86a4',
  },
  noodles: {
    name: 'noodle bundle',
    short: 'noodles',
    color: '#e6c77c',
  },
  egg: {
    name: 'soft egg',
    short: 'egg',
    color: '#f2d7a0',
  },
  sesame: {
    name: 'sesame oil',
    short: 'sesame oil',
    color: '#d39b48',
  },
  crane: {
    name: 'paper crane',
    short: 'crane',
    color: '#f4efe6',
  },
};

export const EMPTY_BOWL = Object.freeze({
  broth: false,
  noodles: false,
  extraNoodles: false,
  toppings: Object.freeze([]),
});

function freshFlags() {
  return Object.fromEntries(FLAG_NAMES.map((name) => [name, false]));
}

export function createState() {
  return {
    version: SAVE_VERSION,
    mode: 'title',
    flags: freshFlags(),
    inventory: [],
    selectedItem: null,
    bowl: { ...EMPTY_BOWL, toppings: [] },
    dialogue: null,
    hoverId: null,
    hoverLabel: '',
    pointer: { x: 640, y: 360, inside: false },
    time: 0,
    dt: 0,
    girlTalks: 0,
    bowlsRemembered: 0,
    chenOrderKnown: false,
    metGirl: false,
    girlOrderKnown: false,
    paperCraneEarned: false,
    endingLine: '',
    rainSoft: false,
    closing: false,
    camera: { scale: 1, x: 640, y: 360 },
    shotMode: null,
    shotEmphasis: [],
    status: 'Title screen. Click to open the shutters.',
    lastStatus: '',
    audioStarted: false,
    audio: null,
  };
}

export function hasFlag(state, name) {
  return Boolean(state.flags[name]);
}

export function setFlag(state, name, value = true) {
  if (!(name in state.flags)) state.flags[name] = false;
  state.flags[name] = Boolean(value);
  return state.flags[name];
}

export function hasItem(state, id) {
  return state.inventory.includes(id);
}

export function addItem(state, id, { silent = false } = {}) {
  if (!ITEMS[id] || hasItem(state, id)) return false;
  const workingItems = state.inventory.filter((item) => item !== 'crane').length;
  if (workingItems >= 4 && id !== 'crane') return false;
  state.inventory.push(id);
  syncInventoryFlags(state);
  if (!silent) state.status = `Added ${ITEMS[id].name} to the counter kit.`;
  return true;
}

export function removeItem(state, id) {
  const at = state.inventory.indexOf(id);
  if (at === -1) return false;
  state.inventory.splice(at, 1);
  if (state.selectedItem === id) state.selectedItem = null;
  syncInventoryFlags(state);
  return true;
}

export function selectItem(state, id) {
  if (id === null || !hasItem(state, id)) {
    state.selectedItem = null;
    state.status = 'Hands empty.';
    return;
  }
  state.selectedItem = state.selectedItem === id ? null : id;
  state.status = state.selectedItem
    ? `Selected ${ITEMS[id].name}. Choose what to use it on.`
    : 'Hands empty.';
}

export function selectedName(state) {
  return state.selectedItem ? ITEMS[state.selectedItem].short : '';
}

export function syncInventoryFlags(state) {
  setFlag(state, 'hasBowl', hasItem(state, 'bowl'));
  setFlag(state, 'hasNoodles', hasItem(state, 'noodles'));
  setFlag(state, 'hasEgg', hasItem(state, 'egg'));
  setFlag(state, 'hasSesameOil', hasItem(state, 'sesame'));
  setFlag(state, 'bowlInHand', hasItem(state, 'bowl'));
  setFlag(state, 'bowlFilled', hasItem(state, 'bowl') && state.bowl.broth);
  setFlag(state, 'bowlTopped', hasItem(state, 'bowl') && state.bowl.noodles);
}

export function resetBowl(state) {
  state.bowl = { ...EMPTY_BOWL, toppings: [] };
  setFlag(state, 'bowlFilled', false);
  setFlag(state, 'bowlTopped', false);
}

export function hasBowl(state) {
  return hasItem(state, 'bowl');
}

export function currentCustomer(state) {
  if (!state.flags.meiServed) return 'mei';
  if (!state.flags.chenServed) return 'chen';
  if (!state.flags.girlServed) return 'girl';
  return null;
}

export function startDialogue(state, lines, { instant = false } = {}) {
  const clean = lines
    .filter(Boolean)
    .map((line) => {
      if (typeof line === 'string') return { speaker: 'THE COOK', text: line };
      return { speaker: line.speaker ?? 'THE COOK', text: String(line.text ?? '') };
    });
  if (clean.length === 0) return;
  state.dialogue = {
    lines: clean,
    index: 0,
    chars: instant ? clean[0].text.length : 0,
    elapsed: 0,
    instant,
  };
  state.status = `${clean[0].speaker}: ${clean[0].text}`;
}

export function currentLine(state) {
  if (!state.dialogue) return null;
  return state.dialogue.lines[state.dialogue.index] ?? null;
}

export function dialogueComplete(state) {
  const line = currentLine(state);
  if (!line || !state.dialogue) return true;
  return state.dialogue.chars >= line.text.length;
}

export function advanceDialogue(state) {
  if (!state.dialogue) return false;
  const line = currentLine(state);
  if (!line) {
    state.dialogue = null;
    return false;
  }
  if (state.dialogue.chars < line.text.length) {
    state.dialogue.chars = line.text.length;
    return true;
  }
  if (state.dialogue.index < state.dialogue.lines.length - 1) {
    state.dialogue.index += 1;
    state.dialogue.chars = 0;
    state.dialogue.elapsed = 0;
    const next = currentLine(state);
    state.status = next ? `${next.speaker}: ${next.text}` : state.status;
    return true;
  }
  state.dialogue = null;
  return false;
}

export function updateState(state, dt) {
  state.dt = dt;
  state.time += dt;
  if (!state.dialogue) return;
  state.dialogue.elapsed += dt;
  const line = currentLine(state);
  if (!line) return;
  if (!state.dialogue.instant) {
    state.dialogue.chars = Math.min(
      line.text.length,
      state.dialogue.chars + dt * (state.rainSoft ? 26 : 34),
    );
  }
}

export function makeCoverState(base) {
  const state = base ?? createState();
  state.mode = 'play';
  state.flags.readSlips = true;
  state.flags.meiOrderKnown = true;
  state.flags.metMei = true;
  state.flags.hasBowl = true;
  state.flags.bowlInHand = true;
  state.inventory = ['slip', 'bowl'];
  state.dialogue = {
    lines: [{
      speaker: 'THE COOK',
      text: "The rain hasn't let up. Neither have the regulars.",
    }],
    index: 0,
    chars: 53,
    elapsed: 2,
    instant: true,
  };
  return state;
}
