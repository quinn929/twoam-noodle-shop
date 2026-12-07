// Every click lands somewhere. Hotspots advertise themselves with a warm
// outline and a verb; inventory choices change that verb before the click.

import {
  ITEMS,
  addItem,
  advanceDialogue,
  createState,
  hasItem,
  removeItem,
  selectItem,
  setFlag,
  startDialogue,
  syncInventoryFlags,
} from './state.js';
import {
  ORDERS,
  catLines,
  chenTalk,
  customerLook,
  endingLines,
  girlTalk,
  meiTalk,
  photoLines,
  radioLines,
  serveLines,
  slipLines,
} from './story.js';
import {
  addTopping,
  cookNoodles,
  fillBowl,
  matchOrder,
  serveBowl,
} from './cooking.js';
import { hitInventory, hitPlayAgain } from './ui.js';
import {
  playChime,
  playKnife,
  playLadle,
  setRadioSound,
  unlockAudio,
} from './audio.js';

function itemLabel(state) {
  return state.selectedItem ? ITEMS[state.selectedItem].short : '';
}

function useVerb(state, fallback) {
  return state.selectedItem ? `Use the ${itemLabel(state)} on this` : fallback;
}

function customerVisible(state, who) {
  if (who === 'mei') return !state.flags.meiServed || state.shotMode === 'cover' || state.shotMode === 'order';
  if (who === 'chen') return state.flags.meiServed && !state.flags.chenServed;
  if (who === 'girl') {
    return (state.flags.chenServed && !state.flags.girlServed)
      || state.shotMode === 'ending'
      || (state.flags.girlServed && state.mode === 'ending');
  }
  return false;
}

function potLabel(state) {
  if (state.selectedItem === 'bowl') return 'Use the blue bowl on the pot';
  if (state.selectedItem === 'noodles') return 'Cook the noodles in the pot';
  if (state.selectedItem === 'egg') return 'Add the soft egg to the bowl';
  if (state.selectedItem === 'sesame') return 'Add the sesame oil to the bowl';
  return 'Look at the steaming pot';
}

function personLabel(state, who) {
  const name = who === 'mei' ? 'Mei' : who === 'chen' ? 'Old Chen' : 'the girl';
  if (state.selectedItem === 'bowl') return `Give the bowl to ${name}`;
  if (state.selectedItem) return `Use the ${itemLabel(state)} on ${name}`;
  return `Talk to ${name}`;
}

function buildHotspots(state) {
  const catOnCounter = state.shotMode === 'ending' || state.flags.endingSeen || (state.flags.girlServed && state.mode === 'ending');
  return [
    {
      id: 'slips',
      label: useVerb(state, 'Look at the order slips'),
      look: 'The two paper slips flutter on their spike.',
      x: 78, y: 442, w: 116, h: 103,
      markerX: 147, markerY: 454,
      visible: true,
      primary: !state.flags.readSlips,
    },
    {
      id: 'mei',
      label: personLabel(state, 'mei'),
      look: 'Mei sits with her raincoat still on.',
      x: 790, y: 294, w: 200, h: 197,
      markerX: 884, markerY: 300,
      visible: customerVisible(state, 'mei'),
      primary: !state.flags.meiServed,
    },
    {
      id: 'chen',
      label: personLabel(state, 'chen'),
      look: 'Old Chen turns his thermos in both hands.',
      x: 778, y: 290, w: 215, h: 201,
      markerX: 880, markerY: 296,
      visible: customerVisible(state, 'chen'),
      primary: !state.flags.chenServed,
    },
    {
      id: 'girl',
      label: personLabel(state, 'girl'),
      look: 'The girl watches the rain run off her umbrella.',
      x: 778, y: 285, w: 225, h: 206,
      markerX: 878, markerY: 291,
      visible: customerVisible(state, 'girl'),
      primary: state.flags.chenServed && !state.flags.girlServed,
    },
    {
      id: 'pot',
      label: potLabel(state),
      look: 'The broth trembles under the bamboo lid.',
      x: 176, y: 374, w: 205, h: 160,
      markerX: 274, markerY: 387,
      visible: true,
      primary: Boolean(state.selectedItem) || state.flags.bowlInHand,
    },
    {
      id: 'photo',
      label: useVerb(state, 'Look at the old photo'),
      look: 'A photograph of Old Zhou and Old Chen under this awning.',
      x: 548, y: 298, w: 146, h: 132,
      markerX: 686, markerY: 303,
      visible: true,
      primary: !state.flags.chenServed && state.flags.meiServed,
    },
    {
      id: 'radio',
      label: state.selectedItem ? useVerb(state, 'Use the radio') : (state.flags.radioOn ? 'Turn off the radio' : 'Turn on the radio'),
      look: 'The radio is held together with tape and habit.',
      x: 994, y: 296, w: 132, h: 76,
      markerX: 1116, markerY: 302,
      visible: true,
      primary: !state.flags.radioOn && state.flags.meiServed,
    },
    {
      id: 'bowls',
      label: state.selectedItem ? useVerb(state, 'Use the bowl stack') : 'Take a chipped blue bowl',
      look: 'A short stack of blue bowls. The top one is chipped.',
      x: 994, y: 370, w: 80, h: 45,
      markerX: 1004, markerY: 377,
      visible: true,
      primary: !state.flags.hasBowl,
    },
    {
      id: 'eggs',
      label: state.selectedItem ? useVerb(state, 'Use the egg basket') : 'Take a soft egg',
      look: 'Four eggs in a straw basket, still warm from the kitchen.',
      x: 1058, y: 375, w: 72, h: 45,
      markerX: 1068, markerY: 382,
      visible: true,
      primary: false,
    },
    {
      id: 'sesame',
      label: state.selectedItem ? useVerb(state, 'Use the sesame oil') : 'Take the sesame oil',
      look: 'A small bottle of sesame oil, stoppered with a paper twist.',
      x: 1130, y: 360, w: 26, h: 54,
      markerX: 1137, markerY: 366,
      visible: true,
      primary: false,
    },
    {
      id: 'redOil',
      label: state.selectedItem === 'bowl' ? 'Spoon red oil into the bowl' : 'Look at the red oil',
      look: 'A squat jar of red oil. The label is painted with a single pepper.',
      x: 1157, y: 378, w: 28, h: 39,
      markerX: 1164, markerY: 383,
      visible: true,
      primary: state.selectedItem === 'bowl' && state.flags.meiServed && !state.flags.chenServed,
    },
    {
      id: 'noodles',
      label: state.selectedItem ? useVerb(state, 'Use the noodle drawer') : 'Open the noodle drawer',
      look: 'The noodle drawer is warm from the kitchen below.',
      x: 1052, y: 458, w: 138, h: 75,
      markerX: 1065, markerY: 464,
      visible: true,
      primary: !state.flags.hasNoodles,
    },
    {
      id: 'cat',
      label: useVerb(state, 'Pet Sesame'),
      look: 'Sesame is pretending not to watch the pot.',
      x: catOnCounter ? 722 : 890,
      y: catOnCounter ? 432 : 482,
      w: catOnCounter ? 112 : 94,
      h: catOnCounter ? 78 : 66,
      markerX: catOnCounter ? 734 : 902,
      markerY: catOnCounter ? 438 : 488,
      visible: true,
      primary: false,
    },
    {
      id: 'umbrella',
      label: 'Look at the yellow umbrella',
      look: 'The umbrella is still wet. It has been left for whoever opens tomorrow.',
      x: 995, y: 407, w: 105, h: 145,
      markerX: 1085, markerY: 418,
      visible: state.flags.endingSeen && state.shotMode !== 'ending',
      primary: false,
    },
  ];
}

export function getHotspots(state) {
  return buildHotspots(state);
}

export function hitTest(state, x, y) {
  const hotspots = buildHotspots(state);
  for (const spot of hotspots) {
    if (!spot.visible) continue;
    if (x >= spot.x && x <= spot.x + spot.w && y >= spot.y && y <= spot.y + spot.h) {
      return spot;
    }
  }
  return null;
}

export function updateHover(state, x, y) {
  state.pointer.x = x;
  state.pointer.y = y;
  state.pointer.inside = true;
  state.hoverId = null;
  if (state.mode === 'title') {
    state.hoverLabel = 'Open the shutters';
    return;
  }
  if (state.mode === 'ending-card') {
    state.hoverLabel = hitPlayAgain(x, y) ? 'Play another night' : '';
    return;
  }
  if (state.dialogue) {
    state.hoverLabel = 'Continue';
    return;
  }
  const item = hitInventory(state, x, y);
  if (item) {
    state.hoverId = `item:${item}`;
    state.hoverLabel = state.selectedItem === item ? `Put away ${ITEMS[item].name}` : `Take ${ITEMS[item].name}`;
    return;
  }
  const spot = hitTest(state, x, y);
  if (spot) {
    state.hoverId = spot.id;
    state.hoverLabel = spot.label;
  } else {
    state.hoverLabel = '';
  }
}

function beginGame(state) {
  state.mode = 'play';
  state.status = 'The shutters are open. The first customer waits.';
  unlockAudio(state);
  startDialogue(state, [
    { speaker: 'THE COOK', text: 'Old Zhou left the key under the blue bowl and the shutters half open.' },
    { speaker: 'THE COOK', text: 'Three stools. One cat. Rain in the alley.' },
    { speaker: 'THE COOK', text: 'The first customer is already at the counter.' },
  ]);
}

function restartNight(state) {
  const audioStarted = state.audioStarted;
  const pointer = { ...state.pointer };
  Object.assign(state, createState());
  state.audioStarted = audioStarted;
  state.pointer = pointer;
  beginGame(state);
}

function appendServiceLines(state, customer, result) {
  const lines = [...result.lines];
  if (customer === 'mei') {
    lines.push(
      { speaker: 'THE COOK', text: 'The door chimes. A taxi driver folds his umbrella at the threshold.' },
      { speaker: 'OLD CHEN', text: 'One seat. The rain is paying for the whole street tonight.' },
    );
  } else if (customer === 'chen') {
    lines.push(
      { speaker: 'THE COOK', text: 'The bell rings again. A yellow umbrella leans into the warm light.' },
      { speaker: 'THE GIRL', text: 'Is this where Old Zhou used to stand?' },
    );
  }
  if (customer === 'girl') {
    state.rainSoft = true;
    state.pendingEnding = true;
    setFlag(state, 'endingSeen', true);
    lines.push(...endingLines(state));
    playChime(state);
  }
  return lines;
}

function serveCustomer(state, customer) {
  if (customer === 'chen' && !state.chenOrderKnown) {
    startDialogue(state, state.flags.readSlips
      ? [
        { speaker: 'OLD CHEN', text: 'The slip gives the pieces. I want the bowl the rain used to make.' },
        { speaker: 'THE COOK', text: 'Let me check the radio or the photo first.' },
      ]
      : [
        { speaker: 'OLD CHEN', text: 'Before you cook that: do you know what I ordered?' },
        { speaker: 'THE COOK', text: 'Not yet. The radio or the photo might tell me.' },
      ]);
    return;
  }
  if (customer === 'girl' && state.girlTalks < 2) {
    startDialogue(state, [
      { speaker: 'THE GIRL', text: 'Do you know what my father would make for me?' },
      { speaker: 'THE COOK', text: 'Tell me. I would rather listen than guess.' },
    ]);
    return;
  }
  const result = serveBowl(state, customer);
  if (Array.isArray(result)) {
    startDialogue(state, result);
    return;
  }
  const lines = appendServiceLines(state, customer, result);
  startDialogue(state, lines);
  state.status = result.matched
    ? `Served ${customer}: the remembered bowl.`
    : `Served ${customer}: warm, but the memory slipped.`;
  playLadle(state);
}

function finishIfEnding(state) {
  if (!state.pendingEnding || state.dialogue) return;
  state.pendingEnding = false;
  state.mode = 'ending-card';
  state.endingLine = state.bowlsRemembered === 3
    ? 'All three bowls were remembered.'
    : 'The rain softens over the alley.';
  state.status = 'Ending. Thank you for keeping the counter open.';
  playChime(state);
}

function useOnHotspot(state, spot) {
  const item = state.selectedItem;
  if (!item) return false;
  if (spot.id === 'pot') {
    let lines;
    if (item === 'bowl') {
      lines = fillBowl(state);
      playLadle(state);
    } else if (item === 'noodles') {
      lines = cookNoodles(state);
      playKnife(state);
    } else if (item === 'egg') {
      lines = addTopping(state, 'egg');
      playKnife(state);
    } else if (item === 'sesame') {
      lines = addTopping(state, 'sesame');
      playLadle(state);
    } else {
      lines = [{ speaker: 'THE COOK', text: `The ${ITEMS[item].name} does not belong in the pot.` }];
    }
    startDialogue(state, lines);
    return true;
  }
  if (spot.id === 'mei' || spot.id === 'chen' || spot.id === 'girl') {
    if (item === 'bowl') {
      serveCustomer(state, spot.id);
    } else {
      startDialogue(state, [{
        speaker: 'THE COOK',
        text: `I keep the ${ITEMS[item].name} for the bowl.`,
      }]);
    }
    return true;
  }
  if (spot.id === 'redOil' && item === 'bowl') {
    const lines = addTopping(state, 'redOil');
    startDialogue(state, lines);
    playLadle(state);
    return true;
  }
  startDialogue(state, [
    { speaker: 'THE COOK', text: `There is no good place to use the ${ITEMS[item].name} there.` },
  ]);
  return true;
}

function defaultAction(state, spot) {
  switch (spot.id) {
    case 'slips':
      startDialogue(state, slipLines(state));
      break;
    case 'mei':
      startDialogue(state, meiTalk(state));
      break;
    case 'chen':
      startDialogue(state, chenTalk(state));
      break;
    case 'girl':
      startDialogue(state, girlTalk(state));
      break;
    case 'pot':
      startDialogue(state, [
        { speaker: 'THE COOK', text: 'Steam lifts from the pot. The bamboo lid taps once.' },
        { speaker: 'THE COOK', text: 'A bowl, broth, noodles. The rest is listening.' },
      ]);
      break;
    case 'photo':
      startDialogue(state, photoLines(state));
      break;
    case 'radio':
      startDialogue(state, radioLines(state));
      setRadioSound(state, state.flags.radioOn);
      break;
    case 'bowls':
      if (hasItem(state, 'bowl')) {
        startDialogue(state, [{
          speaker: 'THE COOK',
          text: 'The bowl in my hands is chipped in the same place as the ones on the shelf.',
        }]);
      } else if (addItem(state, 'bowl')) {
        startDialogue(state, [{
          speaker: 'THE COOK',
          text: 'The top bowl is cool and blue, with a chip at the lip like a small moon.',
        }]);
      } else {
        startDialogue(state, [{ speaker: 'THE COOK', text: 'My hands are full. I should put something down first.' }]);
      }
      break;
    case 'eggs':
      if (hasItem(state, 'egg')) {
        startDialogue(state, [{ speaker: 'THE COOK', text: 'One soft egg is enough to carry at a time.' }]);
      } else if (addItem(state, 'egg')) {
        startDialogue(state, [{ speaker: 'THE COOK', text: 'The egg is warm and freckled. It fits in one hand.' }]);
      } else {
        startDialogue(state, [{ speaker: 'THE COOK', text: 'No room in my hands. The egg can wait in its basket.' }]);
      }
      break;
    case 'sesame':
      if (hasItem(state, 'sesame')) {
        startDialogue(state, [{ speaker: 'THE COOK', text: 'The sesame oil is already in the counter kit.' }]);
      } else if (addItem(state, 'sesame')) {
        startDialogue(state, [{ speaker: 'THE COOK', text: 'The bottle is small. One drop smells like the whole kitchen.' }]);
      } else {
        startDialogue(state, [{ speaker: 'THE COOK', text: 'My hands are full. I leave the bottle for now.' }]);
      }
      break;
    case 'redOil':
      startDialogue(state, [{
        speaker: 'THE COOK',
        text: 'Red oil, dark as a tail light. It wants a bowl under it before it goes anywhere.',
      }]);
      break;
    case 'noodles':
      if (hasItem(state, 'noodles')) {
        startDialogue(state, [{ speaker: 'THE COOK', text: 'The noodle bundle is already in the counter kit.' }]);
      } else if (addItem(state, 'noodles')) {
        startDialogue(state, [{ speaker: 'THE COOK', text: 'A bundle of fresh noodles, cool and slight in the hand.' }]);
      } else {
        startDialogue(state, [{ speaker: 'THE COOK', text: 'No room. The noodles can stay in their drawer a moment longer.' }]);
      }
      break;
    case 'cat':
      startDialogue(state, catLines(state));
      break;
    case 'umbrella':
      startDialogue(state, [{
        speaker: 'THE COOK',
        text: 'Yellow, wet, and still holding the shape of the door. She will come back for it.',
      }]);
      break;
    default:
      startDialogue(state, customerLook(state, spot.id));
  }
}

export function handleClick(state, x, y) {
  updateHover(state, x, y);
  if (state.mode === 'title') {
    unlockAudio(state);
    beginGame(state);
    return 'start';
  }
  if (state.mode === 'ending-card') {
    if (hitPlayAgain(x, y)) {
      restartNight(state);
      return 'replay';
    }
    return null;
  }
  if (state.dialogue) {
    const stillTalking = advanceDialogue(state);
    state.hoverLabel = stillTalking ? 'Continue' : '';
    finishIfEnding(state);
    return 'dialogue';
  }
  const item = hitInventory(state, x, y);
  if (item) {
    selectItem(state, item);
    return 'item';
  }
  const spot = hitTest(state, x, y);
  if (!spot) return null;
  if (state.selectedItem) {
    useOnHotspot(state, spot);
    return 'use';
  }
  defaultAction(state, spot);
  return 'action';
}

export function handleKey(state, key) {
  if (key !== ' ' && key !== 'Enter') return false;
  if (state.mode === 'title') {
    unlockAudio(state);
    beginGame(state);
    return true;
  }
  if (state.mode === 'ending-card') {
    restartNight(state);
    return true;
  }
  if (state.dialogue) {
    const talking = advanceDialogue(state);
    if (!talking) finishIfEnding(state);
    return true;
  }
  return false;
}

export function inspectOrder(state) {
  return ORDERS[state.flags.meiServed ? (state.flags.chenServed ? 'girl' : 'chen') : 'mei'];
}
