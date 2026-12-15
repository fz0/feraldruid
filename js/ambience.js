'use strict';

// One quiet, evolving loop of wind, open fifths and distant night calls.
// No audio context or audio data is created until the listener presses play.
(() => {
  const button = document.getElementById('sound');
  const Audio = window.AudioContext || window.webkitAudioContext;
  if (!Audio) {
    button.hidden = true;
    return;
  }

  const waveform = button.querySelector('.wave');
  for (const height of [4, 8, 14, 9, 18, 24, 11, 16, 23, 12, 6, 10, 16, 8, 4]) {
    const bar = document.createElement('i');
    bar.style.height = height + 'px';
    bar.style.animationDelay = -Math.random() * 2 + 's';
    bar.style.animationDuration = (.4 + Math.random() * .65) + 's';
    waveform.append(bar);
  }

  let context;
  let volume;
  let enabled = false;
  let callTimer;
  let pauseTimer;
  let purrUntil = 0;

  function oscillator(hz, amplitude, output) {
    const source = context.createOscillator();
    source.frequency.value = hz;
    const gain = context.createGain();
    gain.gain.value = amplitude;
    source.connect(gain).connect(output);
    source.start();
    return gain.gain;
  }

  function createForest() {
    context = new Audio();
    volume = context.createGain();
    volume.gain.value = 0;
    volume.connect(context.destination);

    const buffer = context.createBuffer(2, context.sampleRate * 6, context.sampleRate);
    for (let channel = 0; channel < 2; channel++) {
      const samples = buffer.getChannelData(channel);
      for (let i = 0; i < samples.length; i++) samples[i] = Math.random() * 2 - 1;
    }
    const wind = context.createBufferSource();
    wind.buffer = buffer;
    wind.loop = true;
    const breeze = context.createBiquadFilter();
    breeze.type = 'lowpass';
    breeze.frequency.value = 710;
    const rumble = context.createBiquadFilter();
    rumble.type = 'highpass';
    rumble.frequency.value = 125;
    const level = context.createGain();
    level.gain.value = .14;
    wind.connect(breeze).connect(rumble).connect(level).connect(volume);
    oscillator(.057, 270, breeze.frequency);
    wind.start();

    for (const [hz, peak, speed] of [[146.83, .026, .043], [220, .018, .065], [329.63, .009, .082]]) {
      const amplitude = oscillator(hz, peak, volume);
      oscillator(speed, peak * .72, amplitude);
    }
  }

  function nightCall() {
    const now = context.currentTime;
    const pitch = 1550 + Math.random() * 640;
    const count = 1 + Math.floor(Math.random() * 3);
    for (let i = 0; i < count; i++) {
      const start = now + i * .19;
      const bird = context.createOscillator();
      const level = context.createGain();
      bird.frequency.setValueAtTime(pitch, start);
      bird.frequency.exponentialRampToValueAtTime(pitch * .74, start + .16);
      level.gain.setValueAtTime(0, start);
      level.gain.linearRampToValueAtTime(.015, start + .025);
      level.gain.exponentialRampToValueAtTime(.0001, start + .19);
      bird.connect(level).connect(volume);
      bird.start(start);
      bird.stop(start + .2);
    }
    callTimer = setTimeout(nightCall, 7000 + Math.random() * 12000);
  }

  function purr() {
    if (!enabled || context?.state !== 'running' || context.currentTime < purrUntil) return;
    const now = context.currentTime;
    // A low, uneven pulse with enough upper harmonics to carry on small speakers.
    const throat = context.createOscillator();
    const tone = new Float32Array([0, .1, .24, .35, .28, .18, .1, .08, .05, .03]);
    throat.setPeriodicWave(context.createPeriodicWave(new Float32Array(tone.length), tone));
    throat.frequency.setValueAtTime(24, now);
    throat.frequency.linearRampToValueAtTime(28, now + .38);
    throat.frequency.linearRampToValueAtTime(23, now + 1.3);
    const breath = context.createGain();
    breath.gain.setValueCurveAtTime([0, .05, .075, .05, .023, .053, .04, .01, 0], now, 1.45);
    throat.connect(breath).connect(volume);
    throat.start(now);
    purrUntil = now + 1.46;
    throat.stop(purrUntil);
  }
  document.getElementById('cat-touch').addEventListener('click', purr);
  document.getElementById('pet').addEventListener('click', purr);

  function updateButton() {
    button.setAttribute('aria-pressed', enabled);
    button.setAttribute('aria-label', enabled ? '暂停林间夜曲' : '播放林间夜曲');
    button.querySelector('use').setAttribute('href', enabled ? '#pause' : '#play');
  }

  async function syncPlayback() {
    clearTimeout(pauseTimer);
    clearTimeout(callTimer);
    updateButton();
    const playing = enabled && !document.hidden;
    try {
      if (playing) {
        if (!context) createForest();
        await context.resume();
        if (!enabled || document.hidden) return;
        clearTimeout(callTimer);
        callTimer = setTimeout(nightCall, 2400);
      }
      volume.gain.cancelScheduledValues(context.currentTime);
      volume.gain.setTargetAtTime(playing ? .58 : 0, context.currentTime, playing ? .42 : .05);
      if (!playing) {
        if (document.hidden) await context.suspend();
        else pauseTimer = setTimeout(() => context.suspend(), 280);
      }
    } catch {
      enabled = false;
      updateButton();
      speak('暂时听不到林间夜曲，请检查浏览器的声音权限。');
    }
  }

  button.addEventListener('click', () => {
    enabled = !enabled;
    syncPlayback();
  });
  document.addEventListener('visibilitychange', () => {
    if (context) syncPlayback();
  });
})();
