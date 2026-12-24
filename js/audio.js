/**
 * Motor de audio retro 8-bit / 16-bit (MP3 real + respaldo sintetizado Web Audio API).
 *
 * - Usa un único elemento <audio> persistente para evitar bloqueos de autoplay en celulares (iOS/Android)
 *   al cambiar de mapa entre años, con fade-in suave en cada transición.
 * - Reproduce los MP3 reales de audios/2022, audios/2023 y audios/2024.
 * - Si falta un MP3 (ej. 2025 o 2026 mientras los agregas), cae automáticamente al sintetizador 8-bit.
 */
window.AudioEngine = (function () {
  let ctx = null;
  let muted = false;
  let currentYear = 1;
  let musicTimer = null;
  let stepIndex = 0;
  let fadeTimer = null;
  let activeMode = 'none'; // 'mp3' | 'synth' | 'none'
  let loadSeq = 0;

  const BGM_VOLUME = 0.40;
  const FADE_MS = 700;

  // Único reproductor persistente (clave para iOS Safari / Android al cambiar de mapa)
  const bgmAudio = new Audio();
  bgmAudio.loop = true;
  bgmAudio.preload = 'auto';

  function midiToFreq(m) {
    return 440 * Math.pow(2, (m - 69) / 12);
  }

  // Configuración musical por año (MP3 real + respaldo 8-bit sintetizado)
  const TRACKS = {
    1: {
      title: 'One Direction — Little Things (8-bit)',
      mp3: 'audios/2022/One Direction - Little Things (8 bit COVER).mp3',
      tempo: 295,
      leadWave: 'triangle',
      leadVol: 0.055,
      arpWave: 'sine',
      arpVol: 0.025,
      melody: [
        71, 74, 74, 74, 76, 74, 71, 69,
        67, null, 69, 71, 71, 69, 67, null,
        64, 67, 71, null, 69, 67, null, null,
        67, 69, 71, 74, 72, 71, 69, null
      ],
      harmony: [
        55, 59, 62, 59, 55, 59, 62, 59,
        52, 55, 59, 55, 52, 55, 59, 55,
        48, 52, 55, 52, 50, 54, 57, 54,
        55, 59, 62, 59, 50, 54, 57, 54
      ],
      bass: [
        43, null, null, null, 43, null, null, null,
        40, null, null, null, 40, null, null, null,
        48, null, null, null, 50, null, null, null,
        43, null, null, null, 50, null, null, null
      ]
    },
    2: {
      title: 'One Direction — If I Could Fly (8-bit)',
      mp3: 'audios/2023/One Direction - If I Could Fly (8-bit instrumental).mp3',
      tempo: 280,
      leadWave: 'triangle',
      leadVol: 0.052,
      arpWave: 'sine',
      arpVol: 0.024,
      melody: [
        69, 72, 76, 74, 72, 69, 67, null,
        65, 69, 72, 71, 69, 67, 64, null,
        69, 72, 76, 74, 72, 69, 71, null,
        69, 67, 64, null, 67, 69, null, null
      ],
      harmony: [
        57, 60, 64, 60, 57, 60, 64, 60,
        53, 57, 60, 57, 55, 59, 62, 59,
        57, 60, 64, 60, 52, 55, 59, 55,
        53, 57, 60, 57, 55, 59, 62, 59
      ],
      bass: [
        45, null, null, null, 45, null, null, null,
        41, null, null, null, 43, null, null, null,
        45, null, null, null, 40, null, null, null,
        41, null, null, null, 43, null, null, null
      ]
    },
    3: {
      title: 'Bring Me The Horizon — Follow You (8-bit)',
      mp3: 'audios/2024/Bring Me The Horizon - Follow You (8 bits).mp3',
      tempo: 235,
      leadWave: 'square',
      leadVol: 0.03,
      arpWave: 'triangle',
      arpVol: 0.025,
      melody: [
        67, 70, 72, 70, 67, 65, 63, null,
        63, 65, 67, 70, 67, null, null, null,
        67, 70, 72, 70, 67, 65, 63, 65,
        67, 65, 63, null, 62, 63, null, null
      ],
      harmony: [
        60, 63, 67, 63, 60, 63, 67, 63,
        63, 67, 70, 67, 63, 67, 70, 67,
        56, 60, 63, 60, 56, 60, 63, 60,
        58, 62, 65, 62, 58, 62, 65, 62
      ],
      bass: [
        48, null, 48, null, 48, null, 48, null,
        51, null, 51, null, 51, null, 51, null,
        44, null, 44, null, 44, null, 44, null,
        46, null, 46, null, 46, null, 46, null
      ]
    },
    4: {
      title: 'Año 4 — 2025 (8-bit)',
      // Cuando agregues el MP3 de 2025 (ej. Oasis 8-bit), ponlo aquí o en audios/2025/musica.mp3:
      mp3: 'audios/2025/musica.mp3',
      tempo: 210,
      leadWave: 'square',
      leadVol: 0.032,
      arpWave: 'triangle',
      arpVol: 0.026,
      melody: [
        74, 74, 74, 74, 74, 72, 70, null,
        72, 72, 72, 72, 72, 70, 69, null,
        70, 70, 70, 70, 72, 74, 70, null,
        67, 70, 72, 74, 72, 70, 67, null,
        77, 77, 77, 74, 72, 70, 74, 72,
        70, 70, 72, 74, 72, 70, 69, null,
        74, 74, 74, 72, 70, 67, 70, 72,
        70, null, 72, 74, 72, 70, null, null
      ],
      harmony: [
        58, 62, 65, 62, 58, 62, 65, 62,
        53, 57, 60, 57, 53, 57, 60, 57,
        55, 58, 62, 58, 55, 58, 62, 58,
        51, 55, 58, 55, 53, 57, 60, 57,
        58, 62, 65, 62, 53, 57, 60, 57,
        55, 58, 62, 58, 53, 57, 60, 57,
        51, 55, 58, 55, 53, 57, 60, 57,
        58, 62, 65, 62, 58, 62, 65, null
      ],
      bass: [
        46, 46, null, 46, 46, null, 46, null,
        41, 41, null, 41, 41, null, 41, null,
        43, 43, null, 43, 43, null, 43, null,
        39, 39, null, 39, 41, null, 41, null,
        46, null, 46, null, 41, null, 41, null,
        43, null, 43, null, 41, null, 41, null,
        39, null, 39, null, 41, null, 41, null,
        46, null, 46, null, 46, null, null, null
      ]
    },
    5: {
      title: 'Año 5 — 2026/2027 (8-bit)',
      // Cuando agregues el MP3 de 2026/2027, ponlo aquí o en audios/2026/musica.mp3:
      mp3: 'audios/2026/musica.mp3',
      tempo: 270,
      leadWave: 'triangle',
      leadVol: 0.056,
      arpWave: 'sine',
      arpVol: 0.028,
      bellShimmer: true,
      melody: [
        72, 75, 75, 75, 73, 72, 70, 68,
        null, 72, 75, 75, 73, 72, 70, 68,
        73, 73, 73, 72, 70, 68, 70, 72,
        75, 73, 72, 70, 68, null, null, null,
        72, 75, 75, 77, 75, 73, 72, 70,
        68, 72, 75, 73, 72, 70, 68, null,
        73, 72, 70, 68, 70, 72, 73, 75,
        72, 70, 68, null, 68, 72, 75, null
      ],
      harmony: [
        56, 60, 63, 60, 56, 60, 63, 60,
        53, 56, 60, 56, 53, 56, 60, 56,
        61, 65, 68, 65, 61, 65, 68, 65,
        63, 67, 70, 67, 56, 60, 63, 60,
        56, 60, 63, 60, 53, 56, 60, 56,
        53, 56, 60, 56, 56, 60, 63, 60,
        61, 65, 68, 65, 63, 67, 70, 67,
        56, 60, 63, 68, 63, 60, 56, null
      ],
      bass: [
        44, null, null, 44, 44, null, null, null,
        41, null, null, 41, 41, null, null, null,
        49, null, null, 49, 49, null, null, null,
        51, null, null, 51, 44, null, null, null,
        44, null, null, 44, 41, null, null, null,
        41, null, null, 41, 44, null, null, null,
        49, null, null, 49, 51, null, null, null,
        44, null, null, null, 44, null, null, null
      ]
    }
  };

  function ensureContext() {
    if (!ctx) {
      const AC = window.AudioContext || window.webkitAudioContext;
      if (AC) ctx = new AC();
    }
    if (ctx && ctx.state === 'suspended') {
      ctx.resume().catch(() => {});
    }
    return ctx;
  }

  function playTone(freq, duration, type = 'triangle', volume = 0.05, delay = 0) {
    if (muted || !freq) return;
    const ac = ensureContext();
    if (!ac) return;
    const now = ac.currentTime + delay;
    const osc = ac.createOscillator();
    const gain = ac.createGain();
    osc.type = type;
    osc.frequency.setValueAtTime(freq, now);
    gain.gain.setValueAtTime(0.0001, now);
    gain.gain.exponentialRampToValueAtTime(volume, now + 0.018);
    gain.gain.exponentialRampToValueAtTime(0.0001, now + duration);
    osc.connect(gain);
    gain.connect(ac.destination);
    osc.start(now);
    osc.stop(now + duration + 0.025);
  }

  function clearFade() {
    if (fadeTimer) {
      clearInterval(fadeTimer);
      fadeTimer = null;
    }
  }

  function fadeInBgm() {
    clearFade();
    if (muted) {
      bgmAudio.volume = 0;
      return;
    }
    bgmAudio.volume = 0.01;
    const steps = 14;
    const stepMs = Math.max(20, Math.round(FADE_MS / steps));
    let n = 0;
    fadeTimer = setInterval(() => {
      n++;
      if (muted || activeMode !== 'mp3') {
        clearFade();
        bgmAudio.volume = muted ? 0 : BGM_VOLUME;
        return;
      }
      bgmAudio.volume = Math.min(BGM_VOLUME, (BGM_VOLUME * n) / steps);
      if (n >= steps) clearFade();
    }, stepMs);
  }

  function stopSynth() {
    if (musicTimer) {
      clearInterval(musicTimer);
      musicTimer = null;
    }
  }

  function stopMp3() {
    clearFade();
    bgmAudio.onerror = null;
    bgmAudio.onplaying = null;
    bgmAudio.pause();
    try {
      bgmAudio.currentTime = 0;
    } catch (_) {}
  }

  function stopAllMusic() {
    stopSynth();
    stopMp3();
    activeMode = 'none';
  }

  function startSynth(year) {
    stopSynth();
    activeMode = 'synth';
    stepIndex = 0;
    const track = TRACKS[year] || TRACKS[1];
    const stepSec = track.tempo / 1000;

    musicTimer = setInterval(() => {
      if (muted || activeMode !== 'synth' || !ctx || ctx.state !== 'running') return;
      const idx = stepIndex % track.melody.length;
      const mNote = track.melody[idx];
      const hNote = track.harmony ? track.harmony[idx] : null;
      const bNote = track.bass ? track.bass[idx] : null;

      if (mNote) {
        playTone(midiToFreq(mNote), stepSec * 0.92, track.leadWave, track.leadVol);
        if (track.bellShimmer && idx % 2 === 0) {
          playTone(midiToFreq(mNote + 12), stepSec * 0.7, 'sine', 0.014);
        }
      }
      if (hNote) {
        playTone(midiToFreq(hNote), stepSec * 0.75, track.arpWave, track.arpVol);
      }
      if (bNote) {
        playTone(midiToFreq(bNote), stepSec * 1.15, 'triangle', 0.036);
      }
      stepIndex++;
    }, track.tempo);
  }

  function startMusic(year) {
    currentYear = year || 1;
    const seq = ++loadSeq;
    stopAllMusic();
    const track = TRACKS[currentYear] || TRACKS[1];

    if (track.mp3) {
      activeMode = 'mp3';
      bgmAudio.volume = muted ? 0 : 0.01;
      bgmAudio.src = encodeURI(track.mp3);

      bgmAudio.onerror = () => {
        if (seq !== loadSeq) return;
        stopMp3();
        startSynth(currentYear);
      };

      bgmAudio.onplaying = () => {
        if (seq !== loadSeq) return;
        fadeInBgm();
      };

      const playPromise = bgmAudio.play();
      if (playPromise && typeof playPromise.catch === 'function') {
        playPromise.catch(() => {
          // Si falló porque no existe el archivo, onerror activa el sintetizador;
          // si fue bloqueo de autoplay, unlock() lo reanudará al primer toque.
        });
      }
    } else {
      startSynth(currentYear);
    }
  }

  return {
    unlock() {
      ensureContext();
      if (activeMode === 'mp3' && !muted && bgmAudio.paused && bgmAudio.src) {
        bgmAudio.play().catch(() => {});
      }
    },
    setYear(year) {
      if (currentYear !== year || activeMode === 'none') {
        startMusic(year);
      }
    },
    getTrackTitle(year) {
      const t = TRACKS[year || currentYear];
      return t ? t.title : '';
    },
    toggleMute() {
      muted = !muted;
      clearFade();
      if (!muted) ensureContext();
      if (activeMode === 'mp3') {
        bgmAudio.volume = muted ? 0 : BGM_VOLUME;
        if (!muted && bgmAudio.paused && bgmAudio.src) {
          bgmAudio.play().catch(() => {});
        }
      }
      return muted;
    },
    isMuted() {
      return muted;
    },
    sfxStep() {
      playTone(175 + Math.random() * 35, 0.04, 'triangle', 0.014);
    },
    sfxBlip(isNico) {
      playTone(isNico ? 330 : 470, 0.04, 'square', 0.015);
    },
    sfxMemory() {
      [523.25, 659.25, 783.99, 1046.5].forEach((f, i) => {
        playTone(f, 0.28, 'triangle', 0.06, i * 0.07);
      });
    },
    sfxPortal() {
      [440, 554.37, 659.25, 880, 1108.73].forEach((f, i) => {
        playTone(f, 0.24, 'sine', 0.055, i * 0.06);
      });
    },
    sfxCelebration() {
      const notes = [523.25, 659.25, 783.99, 1046.5, 987.77, 1046.5, 1318.5];
      notes.forEach((f, i) => {
        playTone(f, 0.35, 'triangle', 0.065, i * 0.09);
      });
    }
  };
})();
