'use strict';

(() => {
  const button = document.getElementById('sound');
  const trackUrl = 'audio/nocturne.mp3';
  const embedded = document.getElementById('nocturne-audio');
  const music = new Audio();
  music.preload = 'none';
  music.loop = true;
  music.volume = .7;

  const waveform = button.querySelector('.wave');
  for (const height of [4, 8, 14, 9, 18, 24, 11, 16, 23, 12, 6, 10, 16, 8, 4]) {
    const bar = document.createElement('i');
    bar.style.height = height + 'px';
    bar.style.animationDelay = -Math.random() * 2 + 's';
    bar.style.animationDuration = (.4 + Math.random() * .65) + 's';
    waveform.append(bar);
  }

  const AudioContext = window.AudioContext || window.webkitAudioContext;
  let useBuffer = Boolean(embedded && AudioContext);
  let context;
  let decoding;
  let loop;
  let activePurr;
  let requested = false;
  let playbackId = 0;

  function purr() {
    if (button.getAttribute('aria-pressed') !== 'true' || activePurr || !AudioContext || document.hidden) return;
    if (!context) context = new AudioContext();
    if (context.state === 'suspended') context.resume().catch(() => {});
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
    throat.connect(breath).connect(context.destination);
    activePurr = throat;
    throat.onended = () => {
      activePurr = null;
      if (!useBuffer) context.suspend();
    };
    throat.start(now);
    throat.stop(now + 1.46);
  }
  document.getElementById('cat-touch').addEventListener('click', purr);
  document.getElementById('pet').addEventListener('click', purr);

  function updateButton(playing) {
    button.setAttribute('aria-pressed', playing);
    button.setAttribute('aria-label', playing ? '暂停林间夜曲' : '播放林间夜曲');
    button.querySelector('use').setAttribute('href', playing ? '#pause' : '#play');
  }

  // An offline preview carries the exact MP3 bytes. For a host that rejects
  // media range requests, fall back to an ordinary, single file download.
  async function loadTrack() {
    let bytes;
    if (embedded) {
      const binary = atob(embedded.textContent.trim());
      const data = new Uint8Array(binary.length);
      for (let i = 0; i < data.length; i++) data[i] = binary.charCodeAt(i);
      bytes = data.buffer;
    } else {
      const response = await fetch(trackUrl);
      if (!response.ok) throw new Error('Audio HTTP ' + response.status);
      bytes = await response.arrayBuffer();
    }
    return context.decodeAudioData(bytes);
  }

  async function playBuffer(id) {
    if (!context) context = new AudioContext();
    // Resume inside the click, before decoding, so the gesture is still active.
    const resumed = context.resume();
    if (!decoding) {
      decoding = loadTrack().catch(error => {
        decoding = null;
        throw error;
      });
    }
    const [, buffer] = await Promise.all([resumed, decoding]);
    if (id !== playbackId || loop) return;
    const gain = context.createGain();
    gain.gain.value = .7;
    gain.connect(context.destination);
    loop = context.createBufferSource();
    loop.buffer = buffer;
    loop.loop = true;
    loop.connect(gain);
    loop.start();
  }

  function playbackFailed(error) {
    console.warn('Nocturne playback', error.name, music.error?.code);
    requested = false;
    syncPlayback();
    if (error.name === 'NotAllowedError' || error.name === 'SecurityError') {
      speak('当前窗口限制了声音播放，请在浏览器中打开并允许播放。');
    } else if (error.name === 'EncodingError' || error.name === 'NotSupportedError') {
      speak('当前浏览器无法解码这首曲子，请换个浏览器再试。');
    } else {
      speak('没能读取《林间夜曲》，请稍后再试。');
    }
  }

  async function syncPlayback() {
    // A later pause or tab change supersedes any pending play() promise.
    const id = ++playbackId;
    if (!requested || document.hidden) {
      music.pause();
      activePurr?.stop();
      if (useBuffer) context?.suspend();
      updateButton(false);
      return;
    }
    try {
      if (!useBuffer) {
        if (!music.src || music.error) {
          music.src = embedded ? 'data:audio/mpeg;base64,' + embedded.textContent.trim() : trackUrl;
        }
        await music.play();
      } else {
        await playBuffer(id);
      }
      if (id === playbackId) updateButton(true);
    } catch (error) {
      if (id !== playbackId) return;
      if (!useBuffer && AudioContext && (music.error || error.name === 'NotSupportedError')) {
        useBuffer = true;
        return syncPlayback();
      }
      playbackFailed(error);
    }
  }

  button.addEventListener('click', () => {
    requested = !requested;
    syncPlayback();
  });
  music.addEventListener('pause', () => {
    if (useBuffer || music.error || !music.paused || document.hidden || !requested) return;
    requested = false;
    syncPlayback();
  });
  music.addEventListener('error', () => {
    // Errors during startup are handled by the play() promise.
    if (useBuffer || !requested || button.getAttribute('aria-pressed') !== 'true') return;
    if (!AudioContext) return playbackFailed(music.error);
    useBuffer = true;
    syncPlayback();
  });
  document.addEventListener('visibilitychange', syncPlayback);
})();
