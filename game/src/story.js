// Orders are little memories. Each one names what the customer cannot quite ask for.

export const ORDERS = {
  mei: {
    ticket: 'No. 7',
    title: 'Mei · the usual',
    broth: 'clear',
    noodles: 'extra',
    toppings: [],
    spoken: 'No. 7. Clear broth, no scallion, extra noodles.',
  },
  chen: {
    ticket: 'No. 3',
    title: 'Old Chen · rainy-night special',
    broth: 'clear',
    noodles: 'regular',
    toppings: ['egg', 'redOil'],
    spoken: 'Red oil. One soft egg. The bowl Old Zhou made when it rained.',
  },
  girl: {
    ticket: '—',
    title: 'The girl · one bowl',
    broth: 'plain',
    noodles: 'regular',
    toppings: ['sesame'],
    spoken: 'Plain broth. A drop of sesame oil. No meat.',
  },
};

export function orderFor(state) {
  if (!state.flags.meiServed) return ORDERS.mei;
  if (!state.flags.chenServed) return ORDERS.chen;
  return ORDERS.girl;
}

export function meiTalk(state) {
  if (!state.flags.metMei) {
    state.flags.metMei = true;
    if (state.flags.meiOrderKnown) {
      state.flags.meiOrderKnown = true;
      return [
        { speaker: 'MEI', text: "The usual, please. If it's not too much trouble." },
        { speaker: 'THE COOK', text: 'No. 7. Clear broth, no scallion, extra noodles.' },
        { speaker: 'MEI', text: 'You read the slips. Old Zhou would have liked that.' },
        { speaker: 'MEI', text: 'Long shift. I keep hearing rain even when I close my eyes.' },
      ];
    }
    return [
      { speaker: 'MEI', text: "Whatever's easy. I'm too tired to be particular." },
      { speaker: 'THE COOK', text: 'I should look at the order slips before I guess.' },
    ];
  }
  if (state.flags.meiServed) {
    return [{
      speaker: 'MEI',
      text: state.paperCraneEarned
        ? 'The paper crane is still by your bowl. Keep it.'
        : 'The bowl was warm. On a night like this, that matters.',
    }];
  }
  if (!state.flags.meiOrderKnown) {
    return [
      { speaker: 'MEI', text: "The usual, if you can find it. No hurry." },
      { speaker: 'SESAME', text: 'Mrrp.' },
    ];
  }
  return [
    { speaker: 'MEI', text: 'No. 7, remember. Clear broth, no scallion, extra noodles.' },
    { speaker: 'THE COOK', text: 'I remember.' },
  ];
}

export function chenTalk(state) {
  if (!state.flags.chenServed && state.flags.meiServed) {
    if (!state.chenOrderKnown) {
      if (state.flags.radioOn) {
        state.chenOrderKnown = true;
        return [
          { speaker: 'OLD CHEN', text: 'Whatever Old Zhou made when it rained.' },
          { speaker: 'RADIO', text: '...and for the late drivers: a little red oil, one soft egg...' },
          { speaker: 'THE COOK', text: 'Red oil. One egg. I heard it on the radio.' },
          { speaker: 'OLD CHEN', text: "That's the one. The rain always knew my order." },
        ];
      }
      if (state.flags.photoSeen) {
        state.chenOrderKnown = true;
        return [
          { speaker: 'OLD CHEN', text: 'Whatever Old Zhou made when it rained.' },
          { speaker: 'THE COOK', text: 'The photo behind the counter. Red oil, one soft egg.' },
          { speaker: 'OLD CHEN', text: 'You looked close. Most people only see an old man and a taxi.' },
        ];
      }
      if (state.flags.readSlips) {
        return [
          { speaker: 'OLD CHEN', text: 'The slip says No. 3. Red oil, one egg. But rain was the real recipe.' },
          { speaker: 'THE COOK', text: 'Then the radio or the photo should tell me the rest.' },
        ];
      }
      return [
        { speaker: 'OLD CHEN', text: 'Whatever Old Zhou made when it rained.' },
        { speaker: 'OLD CHEN', text: 'The answer is in the shop somewhere. He never wrote it plainly.' },
        { speaker: 'THE COOK', text: 'The radio, maybe. Or the photo behind the counter.' },
      ];
    }
    return [
      { speaker: 'OLD CHEN', text: 'Red oil, one soft egg. No scallion talk tonight.' },
      { speaker: 'THE COOK', text: 'No scallion talk.' },
    ];
  }
  return [{ speaker: 'OLD CHEN', text: 'Rain makes a man honest and hungry.' }];
}

export function girlTalk(state) {
  state.girlTalks += 1;
  state.metGirl = true;
  if (state.girlTalks === 1) {
    return [
      { speaker: 'THE GIRL', text: 'One bowl, please.' },
      { speaker: 'THE COOK', text: 'What would you like in it?' },
      { speaker: 'THE GIRL', text: "The way he made it for me. You don't know me yet." },
    ];
  }
  if (state.girlTalks === 2) {
    state.girlOrderKnown = true;
    return [
      { speaker: 'THE GIRL', text: 'Old Zhou was my father.' },
      { speaker: 'THE GIRL', text: 'Plain broth. A drop of sesame oil. No meat.' },
      { speaker: 'THE GIRL', text: 'He said rain made the broth sweeter. I never believed him.' },
      { speaker: 'THE COOK', text: 'Plain broth. Sesame oil. Nothing else.' },
    ];
  }
  if (state.flags.girlServed) {
    return [
      { speaker: 'THE GIRL', text: 'He always left the umbrella. I think the shop is yours now.' },
    ];
  }
  return [
    { speaker: 'THE GIRL', text: 'Plain broth. A drop of sesame oil. No meat.' },
    { speaker: 'THE COOK', text: 'I have it.' },
  ];
}

export function customerLook(state, who) {
  if (who === 'mei') {
    if (state.flags.meiServed) {
      return [{
        speaker: 'THE COOK',
        text: state.paperCraneEarned
          ? 'The stool is still warm. Her paper crane sits by the bowl.'
          : 'The stool is still warm. The rain has not washed it clean yet.',
      }];
    }
    return [
      { speaker: 'THE COOK', text: 'Mei. Night nurse at the hospital. Raincoat still dripping.' },
      { speaker: 'THE COOK', text: 'She comes in after the last bus, like the rain brought her.' },
    ];
  }
  if (who === 'chen') {
    return [
      { speaker: 'THE COOK', text: 'Old Chen. Taxi driver. His thermos has a dent shaped like 1998.' },
      { speaker: 'THE COOK', text: 'He watches the door as if the street might ask him for a fare.' },
    ];
  }
  if (who === 'girl') {
    return [
      { speaker: 'THE COOK', text: 'The girl holds the yellow umbrella with both hands.' },
      { speaker: 'THE COOK', text: "She hasn't ordered yet. She keeps looking at Old Zhou's stool." },
    ];
  }
  return [];
}

export function slipLines(state) {
  if (!state.flags.readSlips) {
    state.flags.readSlips = true;
    state.flags.meiOrderKnown = true;
    return [
      { speaker: 'THE COOK', text: 'Two slips on the spike. The ink has run a little.' },
      { speaker: 'THE COOK', text: 'No. 7 — clear broth, no scallion, extra noodles. Mei\'s usual.' },
      { speaker: 'THE COOK', text: 'No. 3 — rainy-night bowl. Red oil, one soft egg.' },
      { speaker: 'SESAME', text: 'Sesame flicks her tail at the second slip.' },
    ];
  }
  return [
    { speaker: 'THE COOK', text: 'No. 7 for Mei. No. 3 for the rain. The spike holds both.' },
  ];
}

export function radioLines(state) {
  if (!state.flags.radioOn) {
    state.flags.radioOn = true;
    if (!state.flags.chenServed) state.chenOrderKnown = true;
    return [
      { speaker: 'THE COOK', text: 'The old radio clicks. A voice swims through the static.' },
      { speaker: 'RADIO', text: '...rain all night, and a bowl for the drivers: red oil, one soft egg...' },
      { speaker: 'THE COOK', text: 'Red oil. One soft egg. Old Zhou left the answer on the dial.' },
    ];
  }
  state.flags.radioOn = false;
  return [
    { speaker: 'THE COOK', text: 'The radio sinks back into a low, warm hum.' },
  ];
}

export function photoLines(state) {
  state.flags.photoSeen = true;
  if (!state.flags.chenServed) state.chenOrderKnown = true;
  return [
    { speaker: 'THE COOK', text: 'A photograph: Old Zhou and a younger Old Chen under this awning.' },
    { speaker: 'THE COOK', text: 'One bowl is red at the rim. A soft egg floats in the broth.' },
    { speaker: 'THE COOK', text: 'On the back, in pencil: "Rain. Red oil. One egg."' },
  ];
}

export function catLines(state) {
  state.flags.pettedCat = true;
  return [
    { speaker: 'SESAME', text: 'Sesame leans into your hand, then pretends she did not.' },
    { speaker: 'THE COOK', text: 'Her purr sounds like a pot coming to a boil.' },
    { speaker: 'SESAME', text: 'She remembers who listened.' },
  ];
}

export function wrongToppingLine(topping, customer) {
  const name = topping === 'egg' ? 'egg' : topping === 'redOil' ? 'red oil' : 'sesame oil';
  if (customer === 'mei') {
    return [{ speaker: 'MEI', text: `Not for me, thanks. The ${name} would drown the broth.` }];
  }
  if (customer === 'chen') {
    return [{ speaker: 'OLD CHEN', text: `Close, but the ${name} is not what the rain ordered.` }];
  }
  return [{ speaker: 'THE GIRL', text: `Not that. The ${name} is too much for this bowl.` }];
}

export function serveLines(customer, matched) {
  if (customer === 'mei') {
    if (matched) {
      return [
        { speaker: 'THE COOK', text: 'Clear broth. No scallion. Extra noodles.' },
        { speaker: 'MEI', text: 'You listened. That is the whole recipe.' },
        { speaker: 'MEI', text: 'She folds her receipt into a paper crane and leaves it by the bowl.' },
        { speaker: 'THE COOK', text: 'The crane has tiny wings. One is bent the wrong way.' },
      ];
    }
    return [
      { speaker: 'THE COOK', text: 'Here. I did my best.' },
      { speaker: 'MEI', text: 'It is warm. That counts for something.' },
      { speaker: 'THE COOK', text: 'Not the bowl she asked for. I will listen better next time.' },
    ];
  }
  if (customer === 'chen') {
    if (matched) {
      return [
        { speaker: 'OLD CHEN', text: 'Red oil. One egg. The rain tastes like it used to.' },
        { speaker: 'OLD CHEN', text: 'Old Zhou would leave the egg yolk just soft enough to break with the spoon.' },
        { speaker: 'THE COOK', text: 'I left it just soft enough.' },
      ];
    }
    return [
      { speaker: 'OLD CHEN', text: "Hm. Not the rain bowl. But a man shouldn't argue with a hot supper." },
      { speaker: 'THE COOK', text: 'I will get it right next time.' },
    ];
  }
  if (matched) {
    return [
      { speaker: 'THE GIRL', text: 'Plain broth. A drop of sesame oil.' },
      { speaker: 'THE GIRL', text: 'It tastes like our kitchen before he opened the shop.' },
      { speaker: 'THE COOK', text: 'Sit as long as you like. The rain is not in a hurry.' },
    ];
  }
  return [
    { speaker: 'THE GIRL', text: 'It is not his bowl. But it is warm, and I am tired.' },
    { speaker: 'THE COOK', text: 'Then stay for the warmth.' },
  ];
}

export function endingLines(state) {
  const catLine = state.flags.pettedCat
    ? 'Sesame settles on the counter beside your hand. She remembers who listened.'
    : 'Sesame settles on the counter, just out of reach, and closes her eyes.';
  return [
    { speaker: 'RADIO', text: 'The closing song crackles: three notes, then a woman singing about the sea.' },
    { speaker: 'THE COOK', text: 'The girl leaves her yellow umbrella by the door.' },
    { speaker: 'THE COOK', text: catLine },
    { speaker: 'THE COOK', text: 'The rain softens over the alley. The shutters stay open a little longer.' },
    { speaker: 'SESAME', text: 'Mrrp.' },
  ];
}

export function ambientLine(state) {
  if (!state.flags.readSlips) {
    return [{ speaker: 'THE COOK', text: 'The order slips move in the draft. Best read them before Mei asks.' }];
  }
  if (!state.flags.meiServed) {
    return [{ speaker: 'THE COOK', text: 'Mei is waiting. The pot is hot. The night is quiet.' }];
  }
  if (!state.flags.chenServed) {
    return [{ speaker: 'THE COOK', text: 'Old Chen has not ordered yet. The radio and the photo are both within reach.' }];
  }
  if (!state.flags.girlServed) {
    return [{ speaker: 'THE COOK', text: 'The girl is still by the counter. She looks like she has one more question.' }];
  }
  return [{ speaker: 'THE COOK', text: 'The rain settles into the alley. The shop is still open.' }];
}
