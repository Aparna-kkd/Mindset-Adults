// Web Audio API Synthesizer for ambient soundscapes & chime cues

let audioCtx: AudioContext | null = null;

function getAudioContext(): AudioContext {
  if (!audioCtx) {
    const AudioContextClass = window.AudioContext || (window as unknown as { webkitAudioContext: typeof AudioContext }).webkitAudioContext;
    audioCtx = new AudioContextClass();
  }
  if (audioCtx.state === 'suspended') {
    audioCtx.resume();
  }
  return audioCtx;
}

// Master Gain
let masterGainNode: GainNode | null = null;

function getMasterGain(ctx: AudioContext): GainNode {
  if (!masterGainNode) {
    masterGainNode = ctx.createGain();
    masterGainNode.gain.setValueAtTime(0.8, ctx.currentTime);
    masterGainNode.connect(ctx.destination);
  }
  return masterGainNode;
}

// Track Nodes Map
interface ActiveTrack {
  gainNode: GainNode;
  stop: () => void;
}

const activeTracks = new Map<string, ActiveTrack>();

// Helper: Generate Buffer Noise
function createNoiseBuffer(ctx: AudioContext, seconds = 5): AudioBuffer {
  const bufferSize = ctx.sampleRate * seconds;
  const buffer = ctx.createBuffer(2, bufferSize, ctx.sampleRate);
  for (let channel = 0; channel < 2; channel++) {
    const data = buffer.getChannelData(channel);
    let lastOut = 0.0;
    for (let i = 0; i < bufferSize; i++) {
      // Pink/Brownish noise synthesis
      const white = Math.random() * 2 - 1;
      data[i] = (lastOut + 0.02 * white) / 1.02;
      lastOut = data[i];
      data[i] *= 3.5; // Boost
    }
  }
  return buffer;
}

// Start Rain Synthesizer
export function startRainSound(volume = 0.5): ActiveTrack {
  const ctx = getAudioContext();
  const master = getMasterGain(ctx);
  const gain = ctx.createGain();
  gain.gain.setValueAtTime(volume, ctx.currentTime);

  const buffer = createNoiseBuffer(ctx);
  const source = ctx.createBufferSource();
  source.buffer = buffer;
  source.loop = true;

  // Bandpass filter for rain effect
  const filter = ctx.createBiquadFilter();
  filter.type = 'bandpass';
  filter.frequency.setValueAtTime(1000, ctx.currentTime);
  filter.Q.setValueAtTime(0.5, ctx.currentTime);

  source.connect(filter);
  filter.connect(gain);
  gain.connect(master);
  source.start();

  return {
    gainNode: gain,
    stop: () => {
      try { source.stop(); } catch {}
    }
  };
}

// Start Ocean Waves Synthesizer
export function startOceanSound(volume = 0.5): ActiveTrack {
  const ctx = getAudioContext();
  const master = getMasterGain(ctx);
  const gain = ctx.createGain();
  gain.gain.setValueAtTime(volume, ctx.currentTime);

  const buffer = createNoiseBuffer(ctx);
  const source = ctx.createBufferSource();
  source.buffer = buffer;
  source.loop = true;

  const filter = ctx.createBiquadFilter();
  filter.type = 'lowpass';
  filter.frequency.setValueAtTime(400, ctx.currentTime);

  // Modulate filter frequency with LFO for rolling wave swell
  const lfo = ctx.createOscillator();
  lfo.frequency.setValueAtTime(0.1, ctx.currentTime); // Wave every 10 sec
  const lfoGain = ctx.createGain();
  lfoGain.gain.setValueAtTime(300, ctx.currentTime);

  lfo.connect(lfoGain);
  lfoGain.connect(filter.frequency);

  source.connect(filter);
  filter.connect(gain);
  gain.connect(master);

  source.start();
  lfo.start();

  return {
    gainNode: gain,
    stop: () => {
      try { source.stop(); lfo.stop(); } catch {}
    }
  };
}

// Start Forest Wind Synthesizer
export function startWindSound(volume = 0.5): ActiveTrack {
  const ctx = getAudioContext();
  const master = getMasterGain(ctx);
  const gain = ctx.createGain();
  gain.gain.setValueAtTime(volume, ctx.currentTime);

  const buffer = createNoiseBuffer(ctx);
  const source = ctx.createBufferSource();
  source.buffer = buffer;
  source.loop = true;

  const filter = ctx.createBiquadFilter();
  filter.type = 'lowpass';
  filter.frequency.setValueAtTime(250, ctx.currentTime);

  const lfo = ctx.createOscillator();
  lfo.frequency.setValueAtTime(0.08, ctx.currentTime);
  const lfoGain = ctx.createGain();
  lfoGain.gain.setValueAtTime(180, ctx.currentTime);

  lfo.connect(lfoGain);
  lfoGain.connect(filter.frequency);

  source.connect(filter);
  filter.connect(gain);
  gain.connect(master);

  source.start();
  lfo.start();

  return {
    gainNode: gain,
    stop: () => {
      try { source.stop(); lfo.stop(); } catch {}
    }
  };
}

// Start Brown Noise
export function startBrownNoise(volume = 0.5): ActiveTrack {
  const ctx = getAudioContext();
  const master = getMasterGain(ctx);
  const gain = ctx.createGain();
  gain.gain.setValueAtTime(volume, ctx.currentTime);

  const buffer = createNoiseBuffer(ctx);
  const source = ctx.createBufferSource();
  source.buffer = buffer;
  source.loop = true;

  const filter = ctx.createBiquadFilter();
  filter.type = 'lowpass';
  filter.frequency.setValueAtTime(200, ctx.currentTime);

  source.connect(filter);
  filter.connect(gain);
  gain.connect(master);
  source.start();

  return {
    gainNode: gain,
    stop: () => {
      try { source.stop(); } catch {}
    }
  };
}

// Start Binaural Alpha Beats (10Hz difference for calm focus)
export function startBinauralBeats(volume = 0.4): ActiveTrack {
  const ctx = getAudioContext();
  const master = getMasterGain(ctx);
  const gain = ctx.createGain();
  gain.gain.setValueAtTime(volume * 0.3, ctx.currentTime); // keep binaural subtle

  const oscLeft = ctx.createOscillator();
  const oscRight = ctx.createOscillator();

  oscLeft.frequency.setValueAtTime(200, ctx.currentTime); // Base tone
  oscRight.frequency.setValueAtTime(210, ctx.currentTime); // 10Hz Alpha beat

  const merger = ctx.createChannelMerger(2);

  oscLeft.connect(merger, 0, 0); // Left channel
  oscRight.connect(merger, 0, 1); // Right channel

  merger.connect(gain);
  gain.connect(master);

  oscLeft.start();
  oscRight.start();

  return {
    gainNode: gain,
    stop: () => {
      try { oscLeft.stop(); oscRight.stop(); } catch {}
    }
  };
}

// Toggle track on or off
export function setTrackState(id: string, play: boolean, volume = 0.5) {
  if (!play) {
    if (activeTracks.has(id)) {
      activeTracks.get(id)?.stop();
      activeTracks.delete(id);
    }
    return;
  }

  if (activeTracks.has(id)) {
    // Already running, update volume
    const track = activeTracks.get(id);
    if (track && audioCtx) {
      track.gainNode.gain.setValueAtTime(volume, audioCtx.currentTime);
    }
    return;
  }

  // Create new active track
  let track: ActiveTrack | null = null;
  switch (id) {
    case 'rain':
      track = startRainSound(volume);
      break;
    case 'ocean':
      track = startOceanSound(volume);
      break;
    case 'wind':
      track = startWindSound(volume);
      break;
    case 'brown-noise':
      track = startBrownNoise(volume);
      break;
    case 'binaural-alpha':
      track = startBinauralBeats(volume);
      break;
  }

  if (track) {
    activeTracks.set(id, track);
  }
}

export function updateTrackVolume(id: string, volume: number) {
  if (activeTracks.has(id) && audioCtx) {
    const track = activeTracks.get(id);
    if (track) {
      track.gainNode.gain.setValueAtTime(volume, audioCtx.currentTime);
    }
  }
}

export function stopAllTracks() {
  activeTracks.forEach(t => t.stop());
  activeTracks.clear();
}

// Play gentle meditation bowl chime sound for breathing transitions
export function playZenChime(freq = 432, duration = 2.5) {
  try {
    const ctx = getAudioContext();
    const osc = ctx.createOscillator();
    const gain = ctx.createGain();

    osc.type = 'sine';
    osc.frequency.setValueAtTime(freq, ctx.currentTime);

    // Exponential decay bell envelope
    gain.gain.setValueAtTime(0.001, ctx.currentTime);
    gain.gain.exponentialRampToValueAtTime(0.3, ctx.currentTime + 0.05);
    gain.gain.exponentialRampToValueAtTime(0.0001, ctx.currentTime + duration);

    osc.connect(gain);
    gain.connect(ctx.destination);

    osc.start(ctx.currentTime);
    osc.stop(ctx.currentTime + duration);
  } catch (err) {
    console.warn('Audio playback not ready:', err);
  }
}
