// Every sound is made in the browser: rain through a low-pass filter, a radio
// hum with a slow wobble, a ladle knock, knife taps, and the closing chime.

function ensureAudio(state) {
  if (state.audio?.context) {
    if (state.audio.context.state === 'suspended') state.audio.context.resume();
    return state.audio;
  }
  const AudioCtor = window.AudioContext || window.webkitAudioContext;
  if (!AudioCtor) return null;
  try {
    const context = new AudioCtor();
    const master = context.createGain();
    master.gain.value = 0.7;
    master.connect(context.destination);

    const noiseBuffer = context.createBuffer(1, context.sampleRate * 2, context.sampleRate);
    const channel = noiseBuffer.getChannelData(0);
    let last = 0;
    for (let i = 0; i < channel.length; i += 1) {
      const white = Math.random() * 2 - 1;
      last = last * 0.985 + white * 0.015;
      channel[i] = white * 0.7 + last * 0.3;
    }

    const rainSource = context.createBufferSource();
    rainSource.buffer = noiseBuffer;
    rainSource.loop = true;
    const rainFilter = context.createBiquadFilter();
    rainFilter.type = 'lowpass';
    rainFilter.frequency.value = 1150;
    rainFilter.Q.value = 0.4;
    const rainGain = context.createGain();
    rainGain.gain.value = 0.028;
    rainSource.connect(rainFilter).connect(rainGain).connect(master);
    rainSource.start();

    const roomTone = context.createOscillator();
    roomTone.type = 'sine';
    roomTone.frequency.value = 61;
    const roomGain = context.createGain();
    roomGain.gain.value = 0.009;
    roomTone.connect(roomGain).connect(master);
    roomTone.start();

    const radioHum = context.createOscillator();
    radioHum.type = 'sawtooth';
    radioHum.frequency.value = 108;
    const radioFilter = context.createBiquadFilter();
    radioFilter.type = 'lowpass';
    radioFilter.frequency.value = 440;
    const radioGain = context.createGain();
    radioGain.gain.value = 0;
    radioHum.connect(radioFilter).connect(radioGain).connect(master);
    radioHum.start();
    const wobble = context.createOscillator();
    wobble.type = 'sine';
    wobble.frequency.value = 0.37;
    const wobbleDepth = context.createGain();
    wobbleDepth.gain.value = 2.5;
    wobble.connect(wobbleDepth).connect(radioHum.frequency);
    wobble.start();

    state.audio = {
      context,
      master,
      noiseBuffer,
      rainGain,
      radioGain,
    };
  } catch {
    state.audio = null;
  }
  return state.audio;
}

export function unlockAudio(state) {
  state.audioStarted = true;
  const audio = ensureAudio(state);
  if (audio && audio.context.state === 'suspended') audio.context.resume();
}

function noiseBurst(state, { duration = 0.12, frequency = 900, q = 0.8, gain = 0.08 } = {}) {
  const audio = ensureAudio(state);
  if (!audio) return;
  const { context, noiseBuffer, master } = audio;
  const source = context.createBufferSource();
  source.buffer = noiseBuffer;
  const filter = context.createBiquadFilter();
  filter.type = 'bandpass';
  filter.frequency.value = frequency;
  filter.Q.value = q;
  const envelope = context.createGain();
  const now = context.currentTime;
  envelope.gain.setValueAtTime(gain, now);
  envelope.gain.exponentialRampToValueAtTime(0.0001, now + duration);
  source.connect(filter).connect(envelope).connect(master);
  source.start(now);
  source.stop(now + duration + 0.02);
}

export function playLadle(state) {
  const audio = ensureAudio(state);
  if (!audio) return;
  noiseBurst(state, { duration: 0.16, frequency: 620, q: 1.1, gain: 0.075 });
  const { context, master } = audio;
  const now = context.currentTime;
  const osc = context.createOscillator();
  osc.type = 'triangle';
  osc.frequency.setValueAtTime(330, now);
  osc.frequency.exponentialRampToValueAtTime(176, now + 0.18);
  const envelope = context.createGain();
  envelope.gain.setValueAtTime(0.045, now);
  envelope.gain.exponentialRampToValueAtTime(0.0001, now + 0.2);
  osc.connect(envelope).connect(master);
  osc.start(now);
  osc.stop(now + 0.22);
}

export function playKnife(state) {
  noiseBurst(state, { duration: 0.075, frequency: 2100, q: 2.2, gain: 0.035 });
}

export function setRadioSound(state, on) {
  const audio = ensureAudio(state);
  if (!audio) return;
  const now = audio.context.currentTime;
  audio.radioGain.gain.cancelScheduledValues(now);
  audio.radioGain.gain.setTargetAtTime(on ? 0.018 : 0.0001, now, 0.25);
}

export function playChime(state) {
  const audio = ensureAudio(state);
  if (!audio) return;
  const { context, master } = audio;
  const now = context.currentTime + 0.03;
  const notes = [
    { at: 0, frequency: 293.66 },
    { at: 0.34, frequency: 392.0 },
    { at: 0.72, frequency: 440.0 },
    { at: 1.16, frequency: 587.33 },
  ];
  for (const note of notes) {
    const osc = context.createOscillator();
    osc.type = 'sine';
    osc.frequency.value = note.frequency;
    const overtone = context.createOscillator();
    overtone.type = 'triangle';
    overtone.frequency.value = note.frequency * 2.01;
    const envelope = context.createGain();
    const start = now + note.at;
    envelope.gain.setValueAtTime(0.0001, start);
    envelope.gain.exponentialRampToValueAtTime(0.06, start + 0.025);
    envelope.gain.exponentialRampToValueAtTime(0.0001, start + 0.9);
    const overtoneGain = context.createGain();
    overtoneGain.gain.value = 0.11;
    osc.connect(envelope).connect(master);
    overtone.connect(overtoneGain).connect(envelope);
    osc.start(start);
    overtone.start(start);
    osc.stop(start + 0.95);
    overtone.stop(start + 0.95);
  }
}

export function softenRain(state) {
  const audio = ensureAudio(state);
  if (!audio) return;
  const now = audio.context.currentTime;
  audio.rainGain.gain.cancelScheduledValues(now);
  audio.rainGain.gain.setTargetAtTime(0.014, now, 1.4);
}
