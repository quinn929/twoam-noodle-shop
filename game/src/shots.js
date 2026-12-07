// Four deterministic frames for the making-of screenshots. They use the same
// renderer as play; only state, camera and timestamp are pinned.

export const SHOT_NAMES = ['cover', 'order', 'cook', 'ending'];

function pinDialogue(state, speaker, text) {
  state.dialogue = {
    lines: [{ speaker, text }],
    index: 0,
    chars: text.length,
    elapsed: 1.8,
    instant: true,
  };
}

function baseNight(state) {
  state.mode = 'play';
  state.time = 4.2;
  state.rainSoft = false;
  state.pendingEnding = false;
  state.selectedItem = null;
  state.hoverId = null;
  state.hoverLabel = '';
  state.pointer.inside = false;
}

export function applyShot(state, name) {
  if (!SHOT_NAMES.includes(name)) return false;
  baseNight(state);
  state.shotMode = name;

  if (name === 'cover') {
    state.camera = { scale: 1.07, x: 640, y: 384 };
    state.flags.readSlips = true;
    state.flags.metMei = true;
    state.flags.meiOrderKnown = true;
    state.flags.hasBowl = true;
    state.flags.bowlInHand = true;
    state.inventory = ['slip', 'bowl'];
    state.bowl = { broth: false, noodles: false, extraNoodles: false, toppings: [] };
    pinDialogue(state, 'THE COOK', "The rain hasn't let up. Neither have the regulars.");
    state.shotEmphasis = ['slips', 'mei', 'pot'];
    state.pointer = { x: 326, y: 462, inside: true };
    state.hoverId = 'pot';
    state.hoverLabel = 'Look at the steaming pot';
    state.time = 4.8;
  } else if (name === 'order') {
    state.camera = { scale: 1.25, x: 570, y: 372 };
    state.flags.readSlips = true;
    state.flags.metMei = true;
    state.flags.meiOrderKnown = true;
    state.flags.hasBowl = true;
    state.flags.bowlInHand = true;
    state.inventory = ['slip', 'bowl'];
    state.bowl = { broth: false, noodles: false, extraNoodles: false, toppings: [] };
    pinDialogue(state, 'THE COOK', 'No. 7. Clear broth, no scallion, extra noodles.');
    state.shotEmphasis = ['slips', 'mei'];
    state.time = 5.2;
  } else if (name === 'cook') {
    state.camera = { scale: 1.31, x: 418, y: 397 };
    state.flags.readSlips = true;
    state.flags.metMei = true;
    state.flags.meiOrderKnown = true;
    state.flags.hasBowl = true;
    state.flags.hasNoodles = true;
    state.flags.bowlInHand = true;
    state.flags.bowlFilled = true;
    state.flags.bowlTopped = true;
    state.inventory = ['bowl', 'noodles'];
    state.bowl = {
      broth: true,
      noodles: true,
      extraNoodles: true,
      toppings: [],
    };
    pinDialogue(state, 'THE COOK', 'Clear broth. No scallion. Extra noodles.');
    state.shotEmphasis = ['pot', 'bowls', 'noodles'];
    state.time = 5.6;
  } else if (name === 'ending') {
    state.camera = { scale: 1.2, x: 820, y: 405 };
    state.flags.readSlips = true;
    state.flags.metMei = true;
    state.flags.meiOrderKnown = true;
    state.flags.meiServed = true;
    state.flags.chenServed = true;
    state.flags.girlServed = true;
    state.flags.radioOn = true;
    state.flags.photoSeen = true;
    state.flags.pettedCat = true;
    state.girlTalks = 2;
    state.metGirl = true;
    state.girlOrderKnown = true;
    state.paperCraneEarned = true;
    state.bowlsRemembered = 3;
    state.rainSoft = true;
    state.inventory = ['crane'];
    state.bowl = { broth: false, noodles: false, extraNoodles: false, toppings: [] };
    pinDialogue(state, 'THE GIRL', 'One bowl. The way he made it for me.');
    state.shotEmphasis = ['girl', 'cat'];
    state.time = 6.4;
  }

  state.status = `Screenshot scene: ${name}.`;
  return true;
}
