// Bowl rules stay small and literal: broth, noodles, toppings, then compare with
// the order that belongs to the customer waiting at the counter.

import {
  ORDERS,
  orderFor,
  serveLines,
  wrongToppingLine,
} from './story.js';
import {
  hasBowl,
  hasItem,
  removeItem,
  resetBowl,
  setFlag,
  startDialogue,
  syncInventoryFlags,
} from './state.js';

export function fillBowl(state) {
  if (!hasBowl(state)) {
    return [{ speaker: 'THE COOK', text: 'A bowl first. There are clean ones on the shelf.' }];
  }
  if (state.bowl.broth) {
    return [{ speaker: 'THE COOK', text: 'The broth is already in. A little more would only make it slosh.' }];
  }
  state.bowl.broth = true;
  setFlag(state, 'bowlFilled', true);
  return [
    { speaker: 'THE COOK', text: 'The ladle goes in. Clear broth, steam curling over the blue rim.' },
    { speaker: 'SESAME', text: 'Sesame lifts her nose, then remembers she is pretending not to care.' },
  ];
}

export function cookNoodles(state) {
  if (!hasBowl(state)) {
    return [{ speaker: 'THE COOK', text: 'I need a bowl before the noodles have somewhere to land.' }];
  }
  if (!state.bowl.broth) {
    return [{ speaker: 'THE COOK', text: 'Broth first. The noodles would stick to an empty bowl.' }];
  }
  if (state.bowl.noodles) {
    return [{ speaker: 'THE COOK', text: 'The noodles are already in. They need a moment, not another bundle.' }];
  }
  state.bowl.noodles = true;
  state.bowl.extraNoodles = orderFor(state).noodles === 'extra';
  setFlag(state, 'bowlTopped', true);
  removeItem(state, 'noodles');
  syncInventoryFlags(state);
  return [
    { speaker: 'THE COOK', text: 'The noodles go into the basket. A hiss, a stir, then they soften.' },
    { speaker: 'THE COOK', text: state.bowl.extraNoodles
      ? 'One extra handful, the way No. 7 asks.'
      : 'One handful, folded into the broth.' },
  ];
}

export function addTopping(state, topping) {
  if (!hasBowl(state)) {
    return [{ speaker: 'THE COOK', text: 'I need the bowl in hand before I top it.' }];
  }
  if (!state.bowl.broth) {
    return [{ speaker: 'THE COOK', text: 'The broth is not in yet. Toppings would sit at the bottom and sulk.' }];
  }
  const customer = !state.flags.meiServed ? 'mei' : !state.flags.chenServed ? 'chen' : 'girl';
  const order = ORDERS[customer];
  const allowed = order.toppings.includes(topping);
  if (!allowed) {
    return wrongToppingLine(topping, customer);
  }
  if (state.bowl.toppings.includes(topping)) {
    return [{ speaker: 'THE COOK', text: 'That topping is already in the bowl.' }];
  }
  state.bowl.toppings.push(topping);
  if (topping === 'egg') removeItem(state, 'egg');
  if (topping === 'sesame') removeItem(state, 'sesame');
  syncInventoryFlags(state);
  const text = topping === 'egg'
    ? 'The egg slips in whole. Its yolk stays soft under the broth.'
    : topping === 'redOil'
      ? 'A spoon of red oil blooms across the surface, bright as a lantern.'
      : 'One drop of sesame oil. The smell is small and certain.';
  return [{ speaker: 'THE COOK', text }];
}

export function bowlIsFinished(state) {
  return Boolean(state.bowl.broth && state.bowl.noodles);
}

export function matchOrder(state, customer) {
  const order = ORDERS[customer];
  if (!order) return false;
  if (!state.bowl.broth || !state.bowl.noodles) return false;
  const have = [...state.bowl.toppings].sort();
  const want = [...order.toppings].sort();
  return have.length === want.length && have.every((value, index) => value === want[index]);
}

export function serveBowl(state, customer) {
  if (!hasBowl(state)) {
    return [{ speaker: 'THE COOK', text: 'There is no bowl in my hands to serve.' }];
  }
  if (!state.bowl.broth) {
    return [{ speaker: 'THE COOK', text: 'That is an empty bowl. Even a night cook has standards.' }];
  }
  const matched = matchOrder(state, customer);
  if (matched) state.bowlsRemembered += 1;
  removeItem(state, 'bowl');
  resetBowl(state);
  syncInventoryFlags(state);
  if (customer === 'mei') {
    state.flags.meiServed = true;
    state.flags.meiOrderKnown = true;
    if (matched) {
      state.paperCraneEarned = true;
      if (!hasItem(state, 'crane')) {
        state.inventory.push('crane');
      }
    }
  } else if (customer === 'chen') {
    state.flags.chenServed = true;
  } else if (customer === 'girl') {
    state.flags.girlServed = true;
  }
  return {
    matched,
    lines: serveLines(customer, matched),
  };
}

export function offerBowl(state, customer) {
  const result = serveBowl(state, customer);
  if (Array.isArray(result)) {
    startDialogue(state, result);
    return result;
  }
  startDialogue(state, result.lines);
  state.status = result.matched
    ? `Served ${customer}: the order matched.`
    : `Served ${customer}: warm, but not the remembered bowl.`;
  return result.lines;
}

export function bowlDescription(state) {
  if (!hasBowl(state)) return 'No bowl in hand.';
  const parts = [];
  parts.push(state.bowl.broth ? 'clear broth' : 'empty bowl');
  if (state.bowl.noodles) parts.push(state.bowl.extraNoodles ? 'extra noodles' : 'noodles');
  for (const topping of state.bowl.toppings) {
    parts.push(topping === 'egg' ? 'soft egg' : topping === 'redOil' ? 'red oil' : 'sesame oil');
  }
  return parts.join(', ');
}
