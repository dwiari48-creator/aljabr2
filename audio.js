// Web Audio API Sound Synthesizer for Aljabar Fishing
// Menghasilkan efek suara ringan tanpa file audio eksternal

const SoundFX = (() => {
  let ctx = null;
  let muted = false;

  const getCtx = () => {
    if (muted) return null;
    if (!ctx && typeof window !== 'undefined') {
      const AudioCtx = window.AudioContext || window.webkitAudioContext;
      if (AudioCtx) {
        ctx = new AudioCtx();
      }
    }
    if (ctx && ctx.state === 'suspended') {
      ctx.resume().catch(() => {});
    }
    return ctx;
  };

  const playTone = (freq, type = 'sine', duration = 0.15, volume = 0.15, slideTo = null, delay = 0) => {
    const c = getCtx();
    if (!c) return;
    try {
      const now = c.currentTime + delay;
      const osc = c.createOscillator();
      const gain = c.createGain();
      osc.type = type;
      osc.frequency.setValueAtTime(freq, now);
      if (slideTo) {
        osc.frequency.exponentialRampToValueAtTime(Math.max(20, slideTo), now + duration);
      }
      gain.gain.setValueAtTime(0.001, now);
      gain.gain.linearRampToValueAtTime(volume, now + 0.015);
      gain.gain.exponentialRampToValueAtTime(0.001, now + duration);
      osc.connect(gain);
      gain.connect(c.destination);
      osc.start(now);
      osc.stop(now + duration + 0.02);
    } catch (_) {}
  };

  const playNoise = (duration = 0.25, volume = 0.12) => {
    const c = getCtx();
    if (!c) return;
    try {
      const bufferSize = Math.floor(c.sampleRate * duration);
      const buffer = c.createBuffer(1, bufferSize, c.sampleRate);
      const data = buffer.getChannelData(0);
      for (let i = 0; i < bufferSize; i++) {
        data[i] = (Math.random() * 2 - 1) * Math.exp(-i / (bufferSize * 0.4));
      }
      const noise = c.createBufferSource();
      noise.buffer = buffer;

      const filter = c.createBiquadFilter();
      filter.type = 'bandpass';
      filter.frequency.setValueAtTime(750, c.currentTime);
      filter.Q.setValueAtTime(1.2, c.currentTime);

      const gain = c.createGain();
      gain.gain.setValueAtTime(volume, c.currentTime);
      gain.gain.exponentialRampToValueAtTime(0.001, c.currentTime + duration);

      noise.connect(filter);
      filter.connect(gain);
      gain.connect(c.destination);
      noise.start();
    } catch (_) {}
  };

  return {
    setMuted: (val) => { muted = Boolean(val); },
    isMuted: () => muted,

    cast: () => {
      playTone(520, 'triangle', 0.18, 0.12, 180);
    },
    splash: () => {
      playNoise(0.32, 0.18);
      playTone(220, 'sine', 0.14, 0.08, 120, 0.04);
    },
    bite: () => {
      playTone(440, 'square', 0.08, 0.08, 660);
      playTone(660, 'square', 0.1, 0.09, 880, 0.09);
    },
    reel: () => {
      playTone(320, 'triangle', 0.08, 0.07, 480);
    },
    correct: () => {
      playTone(523.25, 'triangle', 0.14, 0.15, null, 0);
      playTone(659.25, 'triangle', 0.14, 0.15, null, 0.1);
      playTone(783.99, 'triangle', 0.18, 0.16, null, 0.2);
      playTone(1046.5, 'sine', 0.32, 0.16, null, 0.32);
    },
    wrong: () => {
      playTone(240, 'sawtooth', 0.16, 0.1, 160, 0);
      playTone(170, 'sawtooth', 0.22, 0.1, 120, 0.14);
    },
    zeroPair: () => {
      playTone(600, 'sine', 0.09, 0.1, 900, 0);
      playTone(900, 'sine', 0.12, 0.08, 1200, 0.06);
    },
    coin: () => {
      playTone(987.77, 'sine', 0.08, 0.12, null, 0);
      playTone(1318.51, 'sine', 0.2, 0.12, null, 0.07);
    },
    click: () => {
      playTone(520, 'sine', 0.05, 0.06);
    }
  };
})();

window.SoundFX = SoundFX;
