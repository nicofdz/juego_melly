/**
 * Motor principal RPG 2D Top-Down — "Nuestros 5 Años" (Nico & Melly)
 * Soporta celular (joystick virtual + tap para caminar + botón acción) y PC (WASD/flechas + Espacio).
 * 100% íconos pixel art (sin emojis Unicode).
 */
(function () {
  const WORLD_W = 704;
  const WORLD_H = 512;
  const SAVE_KEY = 'nuestros_5_anos_nico_melly_v1';
  const PLAYER_SPEED = 1.45;
  const INTERACT_RADIUS = 52;

  // Referencias DOM
  const titleScreen = document.getElementById('title-screen');
  const titleCanvas = document.getElementById('title-canvas');
  const btnStart = document.getElementById('btn-start');
  const btnContinue = document.getElementById('btn-continue');

  const canvas = document.getElementById('game-canvas');
  const ctx = canvas.getContext('2d');

  const hudYearPill = document.getElementById('hud-year-pill');
  const hudMapName = document.getElementById('hud-map-name');
  const hudCount = document.getElementById('hud-count');
  const btnAlbum = document.getElementById('btn-album');
  const btnMapSelect = document.getElementById('btn-map-select');
  const btnAudio = document.getElementById('btn-audio');
  const audioIconSlot = document.getElementById('audio-icon-slot');

  const chapterBanner = document.getElementById('chapter-banner');
  const chapterYearText = document.getElementById('chapter-year-text');
  const chapterTitleText = document.getElementById('chapter-title-text');
  const chapterSubText = document.getElementById('chapter-sub-text');
  const toastEl = document.getElementById('toast');
  const interactHint = document.getElementById('interact-hint');
  const interactHintText = document.getElementById('interact-hint-text');
  const fadeCurtain = document.getElementById('fade-curtain');

  const joystickZone = document.getElementById('joystick-zone');
  const joystickKnob = document.getElementById('joystick-knob');
  const btnAction = document.getElementById('btn-action');
  const actionLabel = document.getElementById('action-label');

  const dialogueBox = document.getElementById('dialogue-box');
  const dialoguePortrait = document.getElementById('dialogue-portrait');
  const dialogueSpeaker = document.getElementById('dialogue-speaker');
  const dialogueText = document.getElementById('dialogue-text');

  const memoryModal = document.getElementById('memory-modal');
  const polaroidFrame = document.getElementById('polaroid-frame');
  const polaroidBadge = document.getElementById('polaroid-badge');
  const polaroidImg = document.getElementById('polaroid-img');
  const btnPhotoPrev = document.getElementById('btn-photo-prev');
  const btnPhotoNext = document.getElementById('btn-photo-next');
  const polaroidCounter = document.getElementById('polaroid-counter');
  const polaroidPhotoCaption = document.getElementById('polaroid-photo-caption');
  const polaroidPlaceholder = document.getElementById('polaroid-placeholder');
  const placeholderIcon = document.getElementById('placeholder-icon');
  const placeholderCaption = document.getElementById('placeholder-caption');
  const polaroidDate = document.getElementById('polaroid-date');
  const polaroidLocation = document.getElementById('polaroid-location');
  const polaroidTitle = document.getElementById('polaroid-title');
  const polaroidText = document.getElementById('polaroid-text');
  const btnCloseMemory = document.getElementById('btn-close-memory');

  const photoLightbox = document.getElementById('photo-lightbox');
  const lightboxImg = document.getElementById('lightbox-img');
  const lightboxCaption = document.getElementById('lightbox-caption');
  const btnCloseLightbox = document.getElementById('btn-close-lightbox');

  const albumModal = document.getElementById('album-modal');
  const albumSubtitle = document.getElementById('album-subtitle');
  const albumGrid = document.getElementById('album-grid');
  const btnCloseAlbum = document.getElementById('btn-close-album');

  const mapModal = document.getElementById('map-modal');
  const mapList = document.getElementById('map-list');
  const btnCloseMap = document.getElementById('btn-close-map');

  const letterModal = document.getElementById('letter-modal');
  const letterDate = document.getElementById('letter-date');
  const letterTitle = document.getElementById('letter-title');
  const letterBody = document.getElementById('letter-body');
  const letterSignature = document.getElementById('letter-signature');
  const btnCloseLetter = document.getElementById('btn-close-letter');
  const btnLetterAlbum = document.getElementById('btn-letter-album');

  // Inicializar todos los íconos pixel art estáticos del DOM
  function hydratePixelIcons() {
    document.querySelectorAll('[data-px-icon]').forEach((el) => {
      const iconName = el.getAttribute('data-px-icon');
      const size = Number(el.getAttribute('data-px-size') || 18);
      el.innerHTML = window.PixelIcons.toSvg(iconName, size);
    });
  }

  // Estado del juego
  const state = {
    started: false,
    tick: 0,
    year: 1,
    mapKey: 1,
    maxYearUnlocked: 1,
    foundMemories: new Set(),
    greetedYears: new Set(),
    dominosDone: false,
    celebrating: false,
    player: {
      x: 112,
      y: 290,
      dir: 'down',
      walkFrame: 0,
      stepTimer: 0,
      tapTarget: null,
      tapInteract: null
    },
    camera: { x: 0, y: 0, scale: 1.5 },
    keys: {},
    joy: { active: false, pointerId: null, dx: 0, dy: 0, cx: 0, cy: 0 },
    nearbyTarget: null,
    dialogue: {
      active: false,
      lines: [],
      index: 0,
      charIndex: 0,
      speaker: 'Nico',
      onFinish: null,
      timer: null
    },
    particles: [],
    fireworks: []
  };

  let toastTimeout = null;
  let bannerTimeout = null;

  // ==================== GUARDADO LOCAL ====================
  function loadSave() {
    try {
      const raw = localStorage.getItem(SAVE_KEY);
      if (!raw) return false;
      const data = JSON.parse(raw);
      if (Array.isArray(data.foundMemories)) {
        state.foundMemories = new Set(data.foundMemories);
      }
      if (typeof data.maxYearUnlocked === 'number') {
        state.maxYearUnlocked = Math.min(5, Math.max(1, data.maxYearUnlocked));
      }
      if (typeof data.year === 'number' && window.MAPAS[data.year]) {
        state.year = data.year;
        state.mapKey = data.year;
      }
      if (Array.isArray(data.greetedYears)) {
        state.greetedYears = new Set(data.greetedYears);
      }
      if (typeof data.dominosDone === 'boolean') {
        state.dominosDone = data.dominosDone;
      } else if (state.foundMemories.has('a1_dominos')) {
        state.dominosDone = true;
      }
      return state.foundMemories.size > 0 || state.year > 1;
    } catch (_) {
      return false;
    }
  }

  function saveProgress() {
    try {
      localStorage.setItem(
        SAVE_KEY,
        JSON.stringify({
          year: state.year,
          maxYearUnlocked: state.maxYearUnlocked,
          foundMemories: Array.from(state.foundMemories),
          greetedYears: Array.from(state.greetedYears),
          dominosDone: state.dominosDone
        })
      );
    } catch (_) {}
  }

  // ==================== HELPERS DE MAPA Y PROGRESO ====================
  function currentMap() {
    return window.MAPAS[state.mapKey] || window.MAPAS[state.year];
  }

  function getYearStats(year) {
    const ids = Object.keys(window.HISTORIA.recuerdos).filter(
      (id) => window.HISTORIA.recuerdos[id].anio === year
    );
    const total = ids.length;
    const found = ids.filter((id) => state.foundMemories.has(id)).length;
    return { found, total, complete: found >= total };
  }

  function isUiBlocked() {
    return (
      !state.started ||
      state.dialogue.active ||
      (window.DominosGame && window.DominosGame.isOpen()) ||
      !memoryModal.classList.contains('hidden') ||
      !albumModal.classList.contains('hidden') ||
      !mapModal.classList.contains('hidden') ||
      !letterModal.classList.contains('hidden')
    );
  }

  function showToast(msg, ms = 2800) {
    toastEl.textContent = msg;
    toastEl.classList.remove('hidden');
    clearTimeout(toastTimeout);
    toastTimeout = setTimeout(() => {
      toastEl.classList.add('hidden');
    }, ms);
  }

  function showChapterBanner(map) {
    const songTitle = window.AudioEngine.getTrackTitle(map.anio);
    chapterYearText.textContent = `AÑO ${map.anio}`;
    chapterTitleText.textContent = map.nombre;
    chapterSubText.textContent = songTitle ? `${map.subtitulo}  •  Sonando: ${songTitle}` : map.subtitulo;
    chapterBanner.classList.remove('hidden');
    clearTimeout(bannerTimeout);
    bannerTimeout = setTimeout(() => {
      chapterBanner.classList.add('hidden');
    }, 3400);
  }

  function updateHud() {
    const map = currentMap();
    const stats = getYearStats(state.year);
    hudYearPill.textContent = map.tituloPill;
    hudMapName.textContent = map.nombre;
    hudCount.textContent = `${stats.found}/${stats.total}`;
  }

  // ==================== PARTÍCULAS Y CLIMA ====================
  function initWeatherParticles(weather) {
    state.particles = [];
    if (!weather || weather === 'none') return;
    const count = weather === 'rain' ? 68 : weather === 'snow' ? 58 : 38;
    for (let i = 0; i < count; i++) {
      state.particles.push({
        x: Math.random() * WORLD_W,
        y: Math.random() * WORLD_H,
        vx: weather === 'rain' ? -1.4 : (Math.random() - 0.5) * 0.45,
        vy: weather === 'rain' ? 5.2 + Math.random() * 2 : weather === 'snow' ? 0.55 + Math.random() * 0.85 : (Math.random() - 0.5) * 0.35,
        size: weather === 'snow' ? 2 + Math.random() * 2 : 2,
        phase: Math.random() * Math.PI * 2,
        color:
          weather === 'concert_bmth'
            ? (i % 2 === 0 ? '#ff4d7d' : '#c77dff')
            : weather === 'oasis'
            ? (i % 2 === 0 ? '#72efdd' : '#ffd166')
            : '#fff5cc'
      });
    }
  }

  function spawnFirework(x, y) {
    const palette = ['#ff6b8b', '#ffd166', '#6bd3ff', '#9bf6ff', '#ffadad', '#caffbf'];
    const baseColor = palette[Math.floor(Math.random() * palette.length)];
    for (let i = 0; i < 22; i++) {
      const ang = (Math.PI * 2 * i) / 22 + Math.random() * 0.2;
      const spd = 1.2 + Math.random() * 2.6;
      state.fireworks.push({
        x,
        y,
        vx: Math.cos(ang) * spd,
        vy: Math.sin(ang) * spd,
        life: 48 + Math.random() * 24,
        maxLife: 72,
        color: i % 4 === 0 ? '#ffffff' : baseColor
      });
    }
  }

  // ==================== CARGAR MAPA / INTERIOR ====================
  function enterMap(mapKey, customSpawn = null, withFade = true) {
    const doSwitch = () => {
      const targetMap = window.MAPAS[mapKey];
      if (!targetMap) return;
      state.mapKey = mapKey;
      state.year = targetMap.anio;
      if (state.year > state.maxYearUnlocked) state.maxYearUnlocked = state.year;

      state.player.x = customSpawn ? customSpawn.x : targetMap.spawn.x;
      state.player.y = customSpawn ? customSpawn.y : targetMap.spawn.y;
      state.player.dir = targetMap.esInterior ? 'up' : 'down';
      state.player.tapTarget = null;
      state.player.tapInteract = null;
      state.celebrating = false;
      initWeatherParticles(targetMap.weather);
      updateHud();
      saveProgress();
      window.AudioEngine.setYear(state.year);
      showChapterBanner(targetMap);

      if (mapKey === 'dominos_interior' && !state.dominosDone) {
        setTimeout(() => {
          if (state.mapKey === 'dominos_interior' && !isUiBlocked()) {
            openDialogue('Nico', [
              "¡Llegamos al Domino's Pizza de Osorno!",
              'Acércate al mesón con el pizzero para armar nuestra pizza con palitos de ajo y bebida. Yo te espero en nuestra mesita.'
            ]);
          }
        }, 700);
      } else if (!targetMap.esInterior && !state.greetedYears.has(state.year)) {
        state.greetedYears.add(state.year);
        saveProgress();
        setTimeout(() => {
          if (state.mapKey === state.year && !isUiBlocked()) {
            const dlg = window.HISTORIA.dialogosNico[state.year];
            if (dlg && dlg.bienvenida) {
              openDialogue('Nico', dlg.bienvenida);
            }
          }
        }, 1250);
      }
    };

    if (!withFade) {
      doSwitch();
      return;
    }

    fadeCurtain.classList.add('active');
    setTimeout(() => {
      doSwitch();
      setTimeout(() => {
        fadeCurtain.classList.remove('active');
      }, 180);
    }, 320);
  }

  function loadYear(year, withFade = true) {
    enterMap(year, null, withFade);
  }

  // ==================== DIÁLOGOS ESTILO RPG ====================
  function openDialogue(speaker, lines, onFinish = null) {
    state.dialogue.active = true;
    state.dialogue.speaker = speaker;
    state.dialogue.lines = Array.isArray(lines) ? lines : [lines];
    state.dialogue.index = 0;
    state.dialogue.onFinish = onFinish;
    state.player.tapTarget = null;

    dialogueSpeaker.textContent = speaker;
    window.Sprites.drawPortrait(dialoguePortrait, speaker);
    dialogueBox.classList.remove('hidden');
    startTypingLine();
  }

  function startTypingLine() {
    clearInterval(state.dialogue.timer);
    const full = state.dialogue.lines[state.dialogue.index] || '';
    state.dialogue.charIndex = 0;
    dialogueText.textContent = '';

    state.dialogue.timer = setInterval(() => {
      state.dialogue.charIndex++;
      dialogueText.textContent = full.slice(0, state.dialogue.charIndex);
      if (state.dialogue.charIndex % 3 === 0) {
        window.AudioEngine.sfxBlip(state.dialogue.speaker === 'Nico');
      }
      if (state.dialogue.charIndex >= full.length) {
        clearInterval(state.dialogue.timer);
        state.dialogue.timer = null;
      }
    }, 22);
  }

  function advanceDialogue() {
    if (!state.dialogue.active) return;
    const full = state.dialogue.lines[state.dialogue.index] || '';
    if (state.dialogue.charIndex < full.length) {
      clearInterval(state.dialogue.timer);
      state.dialogue.timer = null;
      state.dialogue.charIndex = full.length;
      dialogueText.textContent = full;
      return;
    }

    state.dialogue.index++;
    if (state.dialogue.index < state.dialogue.lines.length) {
      startTypingLine();
    } else {
      clearInterval(state.dialogue.timer);
      state.dialogue.active = false;
      dialogueBox.classList.add('hidden');
      const cb = state.dialogue.onFinish;
      state.dialogue.onFinish = null;
      if (typeof cb === 'function') cb();
    }
  }

  dialogueBox.addEventListener('click', advanceDialogue);

  // ==================== MODAL POLAROID + CARRUSEL DE FOTOS ====================
  const carousel = {
    fotos: [],
    index: 0,
    touchStartX: 0
  };

  function hideCarouselControls() {
    btnPhotoPrev.classList.add('hidden');
    btnPhotoNext.classList.add('hidden');
    polaroidCounter.classList.add('hidden');
    polaroidPhotoCaption.classList.add('hidden');
  }

  function showCarouselSlide(idx) {
    if (!carousel.fotos.length) return;
    carousel.index = (idx + carousel.fotos.length) % carousel.fotos.length;
    const item = carousel.fotos[carousel.index];
    const src = typeof item === 'string' ? item : item.src;
    const caption = typeof item === 'string' ? '' : (item.caption || '');

    polaroidImg.src = encodeURI(src);
    polaroidImg.classList.remove('hidden');
    polaroidPlaceholder.classList.add('hidden');

    if (carousel.fotos.length > 1) {
      btnPhotoPrev.classList.remove('hidden');
      btnPhotoNext.classList.remove('hidden');
      polaroidCounter.textContent = `${carousel.index + 1} / ${carousel.fotos.length}`;
      polaroidCounter.classList.remove('hidden');
      // Precargar la foto siguiente para que deslizar sea instantáneo
      const nextItem = carousel.fotos[(carousel.index + 1) % carousel.fotos.length];
      const nextSrc = typeof nextItem === 'string' ? nextItem : nextItem.src;
      if (nextSrc) {
        const preload = new Image();
        preload.src = encodeURI(nextSrc);
      }
    } else {
      btnPhotoPrev.classList.add('hidden');
      btnPhotoNext.classList.add('hidden');
      polaroidCounter.classList.add('hidden');
    }

    if (caption) {
      polaroidPhotoCaption.textContent = caption;
      polaroidPhotoCaption.classList.remove('hidden');
    } else {
      polaroidPhotoCaption.classList.add('hidden');
    }
  }

  function loadPhotoWithFallback(rec) {
    polaroidImg.classList.add('hidden');
    polaroidPlaceholder.classList.remove('hidden');
    hideCarouselControls();
    placeholderIcon.innerHTML = window.PixelIcons.toSvg(rec.icon || 'heart', 64);
    placeholderCaption.textContent = rec.titulo;
    carousel.fotos = [];
    carousel.index = 0;

    // 1) Si el recuerdo tiene arreglo `fotos` (carrusel real)
    if (Array.isArray(rec.fotos) && rec.fotos.length > 0) {
      carousel.fotos = rec.fotos;
      showCarouselSlide(0);
      return;
    }

    // 2) Fallback por nombre base único (para años sin carpeta aún)
    if (!rec.fotoBase) return;
    const exts = ['.jpg', '.jpeg', '.png', '.webp', '.JPG', '.PNG'];
    let idx = 0;

    function tryNext() {
      if (idx >= exts.length) return;
      const src = rec.fotoBase + exts[idx++];
      const probe = new Image();
      probe.onload = () => {
        carousel.fotos = [{ src, caption: '' }];
        showCarouselSlide(0);
      };
      probe.onerror = tryNext;
      probe.src = encodeURI(src);
    }
    tryNext();
  }

  btnPhotoPrev.addEventListener('click', (e) => {
    e.stopPropagation();
    window.AudioEngine.sfxBlip(false);
    showCarouselSlide(carousel.index - 1);
  });

  btnPhotoNext.addEventListener('click', (e) => {
    e.stopPropagation();
    window.AudioEngine.sfxBlip(true);
    showCarouselSlide(carousel.index + 1);
  });

  polaroidFrame.addEventListener('touchstart', (e) => {
    if (e.touches && e.touches.length === 1) {
      carousel.touchStartX = e.touches[0].clientX;
    }
  }, { passive: true });

  polaroidFrame.addEventListener('touchend', (e) => {
    if (carousel.fotos.length <= 1 || !e.changedTouches || !e.changedTouches.length) return;
    const dx = e.changedTouches[0].clientX - carousel.touchStartX;
    if (Math.abs(dx) > 36) {
      window.AudioEngine.sfxBlip(dx < 0);
      showCarouselSlide(carousel.index + (dx < 0 ? 1 : -1));
    }
  }, { passive: true });

  polaroidImg.addEventListener('click', () => {
    if (!polaroidImg.src || polaroidImg.classList.contains('hidden')) return;
    lightboxImg.src = polaroidImg.src;
    lightboxCaption.textContent = polaroidPhotoCaption.textContent || polaroidTitle.textContent;
    photoLightbox.classList.remove('hidden');
  });

  function closeLightbox() {
    photoLightbox.classList.add('hidden');
  }

  btnCloseLightbox.addEventListener('click', closeLightbox);
  photoLightbox.addEventListener('click', (e) => {
    if (e.target === photoLightbox) closeLightbox();
  });

  function openMemoryModal(memoryId, fromAlbum = false) {
    const rec = window.HISTORIA.recuerdos[memoryId];
    if (!rec) return;

    const wasNew = !state.foundMemories.has(memoryId);
    if (wasNew && !fromAlbum) {
      state.foundMemories.add(memoryId);
      saveProgress();
      updateHud();
      window.AudioEngine.sfxMemory();
    }

    polaroidBadge.textContent = rec.etiqueta;
    polaroidDate.textContent = rec.fecha;
    polaroidLocation.textContent = rec.lugar;
    polaroidTitle.textContent = rec.titulo;
    polaroidText.textContent = rec.texto;
    loadPhotoWithFallback(rec);

    memoryModal.dataset.justCompletedYear = '';
    if (wasNew && !fromAlbum) {
      const stats = getYearStats(state.year);
      if (stats.complete) {
        memoryModal.dataset.justCompletedYear = String(state.year);
      }
    }

    memoryModal.classList.remove('hidden');
  }

  function closeMemoryModal() {
    memoryModal.classList.add('hidden');
    const completedYear = Number(memoryModal.dataset.justCompletedYear || 0);
    memoryModal.dataset.justCompletedYear = '';

    if (completedYear && completedYear === state.year) {
      const yearMap = window.MAPAS[state.year];
      if (yearMap && yearMap.portal) {
        if (yearMap.portal.nextYear > state.maxYearUnlocked) {
          state.maxYearUnlocked = yearMap.portal.nextYear;
          saveProgress();
        }
        window.AudioEngine.sfxPortal();
        const extra = currentMap().esInterior ? " Sal del local y cruza" : ' Se abrió';
        showToast(`¡Año ${state.year} completado!${extra} el portal al Año ${yearMap.portal.nextYear} ->`, 4200);
      } else if (state.year === 5) {
        window.AudioEngine.sfxPortal();
        showToast('¡Juntaste todos los recuerdos! Habla con Nico para abrir tu carta final.', 4500);
      }
    }
  }

  btnCloseMemory.addEventListener('click', closeMemoryModal);

  // ==================== ÁLBUM DE RECUERDOS ====================
  function openAlbum() {
    const allIds = Object.keys(window.HISTORIA.recuerdos);
    albumSubtitle.textContent = `${state.foundMemories.size} de ${allIds.length} recuerdos descubiertos`;
    albumGrid.innerHTML = '';

    allIds.forEach((id) => {
      const rec = window.HISTORIA.recuerdos[id];
      const found = state.foundMemories.has(id);
      const card = document.createElement('button');
      card.type = 'button';
      card.className = `album-item ${found ? 'found' : 'locked'}`;
      const firstFoto = found && Array.isArray(rec.fotos) && rec.fotos.length > 0
        ? (typeof rec.fotos[0] === 'string' ? rec.fotos[0] : rec.fotos[0].src)
        : '';
      const mediaHtml = firstFoto
        ? `<div class="album-thumb"><img src="${encodeURI(firstFoto)}" alt="${rec.titulo}" loading="lazy" />${rec.fotos.length > 1 ? `<span class="album-photo-count">${rec.fotos.length} fotos</span>` : ''}</div>`
        : `<div class="album-emoji">${window.PixelIcons.toSvg(found ? rec.icon : 'lock', 34)}</div>`;
      card.innerHTML = `
        ${mediaHtml}
        <div class="album-year">Año ${rec.anio}</div>
        <div class="album-name">${found ? rec.titulo : 'Por descubrir...'}</div>
      `;
      if (found) {
        card.addEventListener('click', () => {
          albumModal.classList.add('hidden');
          openMemoryModal(id, true);
        });
      }
      albumGrid.appendChild(card);
    });

    albumModal.classList.remove('hidden');
  }

  btnAlbum.addEventListener('click', openAlbum);
  btnCloseAlbum.addEventListener('click', () => albumModal.classList.add('hidden'));

  // ==================== SELECTOR DE AÑOS ====================
  function openMapSelector() {
    mapList.innerHTML = '';
    for (let y = 1; y <= 5; y++) {
      const map = window.MAPAS[y];
      const stats = getYearStats(y);
      const unlocked = y <= state.maxYearUnlocked;
      const row = document.createElement('button');
      row.type = 'button';
      row.className = `map-row ${y === state.year ? 'current' : ''} ${unlocked ? '' : 'locked'}`;
      const statusSvg = window.PixelIcons.toSvg(unlocked ? 'sparkle' : 'lock', 18);
      const starSvg = window.PixelIcons.toSvg('star', 14);
      row.innerHTML = `
        <div>
          <div class="map-row-title title-with-icon">${statusSvg}<span>${map.tituloPill} — ${map.nombre}</span></div>
          <div class="map-row-sub">${unlocked ? map.subtitulo : 'Completa el año anterior para desbloquear'}</div>
        </div>
        <div class="map-row-badge btn-with-icon"><span>${stats.found}/${stats.total}</span>${starSvg}</div>
      `;
      if (unlocked) {
        row.addEventListener('click', () => {
          mapModal.classList.add('hidden');
          if (y !== state.mapKey) loadYear(y, true);
        });
      }
      mapList.appendChild(row);
    }
    mapModal.classList.remove('hidden');
  }

  btnMapSelect.addEventListener('click', openMapSelector);
  btnCloseMap.addEventListener('click', () => mapModal.classList.add('hidden'));

  // ==================== CARTA FINAL ====================
  function openLetterModal() {
    const c = window.HISTORIA.cartaFinal;
    letterDate.textContent = c.fecha;
    letterTitle.textContent = c.titulo;
    letterBody.textContent = c.cuerpo;
    letterSignature.textContent = c.firma;
    letterModal.classList.remove('hidden');
  }

  btnCloseLetter.addEventListener('click', () => letterModal.classList.add('hidden'));
  btnLetterAlbum.addEventListener('click', () => {
    letterModal.classList.add('hidden');
    openAlbum();
  });

  // ==================== AUDIO BOTÓN ====================
  btnAudio.addEventListener('click', () => {
    window.AudioEngine.unlock();
    const isMuted = window.AudioEngine.toggleMute();
    audioIconSlot.innerHTML = window.PixelIcons.toSvg(isMuted ? 'sound_off' : 'sound_on', 20);
  });

  // ==================== INTERACCIÓN ====================
  function findNearbyTarget() {
    const map = currentMap();
    const px = state.player.x;
    const py = state.player.y;
    let best = null;
    let bestDist = INTERACT_RADIUS;

    for (const r of map.recuerdos) {
      const d = Math.hypot(px - r.x, py - r.y);
      if (d < bestDist) {
        bestDist = d;
        best = { type: 'memory', data: r, dist: d, label: 'VER', hint: 'Toca VER para abrir este recuerdo' };
      }
    }

    if (map.counterTrigger) {
      const dCtr = Math.hypot(px - map.counterTrigger.x, py - map.counterTrigger.y);
      if (dCtr < bestDist + 10) {
        bestDist = dCtr;
        best = {
          type: 'dominos_counter',
          data: map.counterTrigger,
          dist: dCtr,
          label: map.counterTrigger.label,
          hint: map.counterTrigger.hint
        };
      }
    }

    if (Array.isArray(map.doors)) {
      for (const door of map.doors) {
        const dDoor = Math.hypot(px - door.x, py - door.y);
        if (dDoor < bestDist + 6) {
          bestDist = dDoor;
          best = {
            type: 'door',
            data: door,
            dist: dDoor,
            label: door.label,
            hint: door.hint
          };
        }
      }
    }

    const dNico = Math.hypot(px - map.nico.x, py - map.nico.y);
    if (dNico < bestDist) {
      bestDist = dNico;
      best = { type: 'nico', data: map.nico, dist: dNico, label: 'HABLAR', hint: 'Toca HABLAR para conversar con Nico' };
    }

    if (map.portal) {
      const dPortal = Math.hypot(px - map.portal.x, py - map.portal.y);
      if (dPortal < bestDist + 8) {
        const stats = getYearStats(state.year);
        best = {
          type: 'portal',
          data: map.portal,
          dist: dPortal,
          label: 'IR',
          hint: stats.complete ? `Toca IR para viajar al Año ${map.portal.nextYear}` : 'Encuentra todos los recuerdos primero'
        };
      }
    }

    return best;
  }

  function triggerInteraction(target = null) {
    if (state.dialogue.active) {
      advanceDialogue();
      return;
    }
    if (isUiBlocked()) return;

    const t = target || state.nearbyTarget;
    if (!t) return;

    if (t.type === 'memory') {
      openMemoryModal(t.data.id, false);
    } else if (t.type === 'door') {
      window.AudioEngine.sfxPortal();
      enterMap(t.data.targetMap, { x: t.data.spawnX, y: t.data.spawnY }, true);
    } else if (t.type === 'dominos_counter') {
      openDialogue(
        'Pizzero',
        [
          state.dominosDone
            ? "¡Hola de nuevo! ¿Quieren armar otra pizza con palitos de ajo y bebida en Domino's Osorno?"
            : "¡Bienvenidos a Domino's Pizza Osorno! Arma tu pizza, prepara los palitos de ajo y sirve tu bebida."
        ],
        () => {
          window.DominosGame.open((summary) => {
            const wasFirst = !state.dominosDone;
            state.dominosDone = true;
            saveProgress();
            window.AudioEngine.sfxCelebration();
            const ingredientesTxt = summary.toppings.join(', ');
            openDialogue(
              'Nico',
              wasFirst
                ? [
                    `¡Qué rica se ve esa pizza con ${ingredientesTxt}, palitos de ajo calentitos y ${summary.drink}!`,
                    'Entre risas, pizza y conversación en esta mesita me armé de valor y te pregunté si querías pololear conmigo...',
                    '¡Y dijiste que sí! Ese día cambió mi vida para siempre.'
                  ]
                : [
                    `¡Otra tremenda pizza con ${ingredientesTxt}, palitos de ajo y ${summary.drink}! Nunca falla nuestro panorama en el Domino's.`
                  ],
              () => {
                openMemoryModal('a1_dominos', !wasFirst);
              }
            );
          });
        }
      );
    } else if (t.type === 'nico') {
      if (state.mapKey === 'dominos_interior') {
        if (state.dominosDone) {
          openDialogue(
            'Nico',
            ['¡Nuestra primera cita en el Domino\'s con pizza, palitos de ajo y bebida! ¿Quieres volver a ver este recuerdo?'],
            () => openMemoryModal('a1_dominos', true)
          );
        } else {
          openDialogue('Nico', [
            'Acércate al mesón de arriba para armar nuestra pizza con palitos de ajo y bebida. ¡Aquí te espero en la mesita!'
          ]);
        }
        return;
      }
      const stats = getYearStats(state.year);
      const dlg = window.HISTORIA.dialogosNico[state.year];
      if (stats.complete) {
        if (state.year === 5) {
          state.celebrating = true;
          window.AudioEngine.sfxCelebration();
          spawnFirework(270, 140);
          spawnFirework(430, 140);
          spawnFirework(352, 110);
          openDialogue('Nico', dlg.completo, () => {
            openLetterModal();
          });
        } else {
          openDialogue('Nico', dlg.completo);
        }
      } else {
        openDialogue('Nico', dlg.faltan);
      }
    } else if (t.type === 'portal') {
      const stats = getYearStats(state.year);
      if (stats.complete || t.data.nextYear <= state.maxYearUnlocked) {
        window.AudioEngine.sfxPortal();
        loadYear(t.data.nextYear, true);
      } else {
        showToast(`Te faltan ${stats.total - stats.found} recuerdos en este año para abrir el portal.`);
      }
    }
  }

  btnAction.addEventListener('click', () => {
    window.AudioEngine.unlock();
    triggerInteraction();
  });

  // ==================== CONTROLES TECLADO ====================
  window.addEventListener('keydown', (e) => {
    const k = e.key.toLowerCase();
    if (['arrowup', 'arrowdown', 'arrowleft', 'arrowright', ' '].includes(k)) {
      e.preventDefault();
    }
    if (k === 'escape') {
      if (!photoLightbox.classList.contains('hidden')) closeLightbox();
      else if (window.DominosGame && window.DominosGame.isOpen()) window.DominosGame.close();
      else if (!memoryModal.classList.contains('hidden')) closeMemoryModal();
      else if (!albumModal.classList.contains('hidden')) albumModal.classList.add('hidden');
      else if (!mapModal.classList.contains('hidden')) mapModal.classList.add('hidden');
      else if (!letterModal.classList.contains('hidden')) letterModal.classList.add('hidden');
      return;
    }
    if (!memoryModal.classList.contains('hidden') && carousel.fotos.length > 1) {
      if (k === 'arrowleft') {
        window.AudioEngine.sfxBlip(false);
        showCarouselSlide(carousel.index - 1);
        return;
      }
      if (k === 'arrowright') {
        window.AudioEngine.sfxBlip(true);
        showCarouselSlide(carousel.index + 1);
        return;
      }
    }
    if (k === ' ' || k === 'enter' || k === 'e') {
      window.AudioEngine.unlock();
      if (!memoryModal.classList.contains('hidden')) {
        closeMemoryModal();
      } else {
        triggerInteraction();
      }
      return;
    }
    state.keys[k] = true;
    state.player.tapTarget = null;
  });

  window.addEventListener('keyup', (e) => {
    state.keys[e.key.toLowerCase()] = false;
  });

  // ==================== JOYSTICK VIRTUAL MÓVIL ====================
  function updateJoystick(clientX, clientY) {
    const maxR = 36;
    const dx = clientX - state.joy.cx;
    const dy = clientY - state.joy.cy;
    const dist = Math.hypot(dx, dy);
    const clamped = Math.min(maxR, dist);
    const ang = Math.atan2(dy, dx);
    const kx = Math.cos(ang) * clamped;
    const ky = Math.sin(ang) * clamped;
    joystickKnob.style.transform = `translate(${kx}px, ${ky}px)`;
    state.joy.dx = dist > 6 ? kx / maxR : 0;
    state.joy.dy = dist > 6 ? ky / maxR : 0;
  }

  joystickZone.addEventListener('pointerdown', (e) => {
    e.preventDefault();
    window.AudioEngine.unlock();
    joystickZone.setPointerCapture(e.pointerId);
    const rect = joystickZone.getBoundingClientRect();
    state.joy.active = true;
    state.joy.pointerId = e.pointerId;
    state.joy.cx = rect.left + rect.width / 2;
    state.joy.cy = rect.top + rect.height / 2;
    state.player.tapTarget = null;
    updateJoystick(e.clientX, e.clientY);
  });

  joystickZone.addEventListener('pointermove', (e) => {
    if (!state.joy.active || e.pointerId !== state.joy.pointerId) return;
    e.preventDefault();
    updateJoystick(e.clientX, e.clientY);
  });

  function resetJoystick(e) {
    if (!state.joy.active || (e && e.pointerId !== state.joy.pointerId)) return;
    state.joy.active = false;
    state.joy.pointerId = null;
    state.joy.dx = 0;
    state.joy.dy = 0;
    joystickKnob.style.transform = 'translate(0px, 0px)';
  }

  joystickZone.addEventListener('pointerup', resetJoystick);
  joystickZone.addEventListener('pointercancel', resetJoystick);

  // ==================== TAP EN EL CANVAS PARA CAMINAR / INTERACTUAR ====================
  canvas.addEventListener('pointerdown', (e) => {
    window.AudioEngine.unlock();
    if (state.dialogue.active) {
      advanceDialogue();
      return;
    }
    if (isUiBlocked()) return;

    const rect = canvas.getBoundingClientRect();
    const sx = e.clientX - rect.left;
    const sy = e.clientY - rect.top;
    const wx = sx / state.camera.scale + state.camera.x;
    const wy = sy / state.camera.scale + state.camera.y;

    const map = currentMap();
    let clickedInteract = null;

    for (const r of map.recuerdos) {
      if (Math.hypot(wx - r.x, wy - r.y) < 34) {
        clickedInteract = { type: 'memory', data: r };
        break;
      }
    }
    if (!clickedInteract && map.counterTrigger && Math.hypot(wx - map.counterTrigger.x, wy - (map.counterTrigger.y - 26)) < 44) {
      clickedInteract = { type: 'dominos_counter', data: map.counterTrigger };
    }
    if (!clickedInteract && Array.isArray(map.doors)) {
      for (const door of map.doors) {
        if (Math.hypot(wx - door.x, wy - door.y) < 34) {
          clickedInteract = { type: 'door', data: door };
          break;
        }
      }
    }
    if (!clickedInteract && Math.hypot(wx - map.nico.x, wy - (map.nico.y - 12)) < 34) {
      clickedInteract = { type: 'nico', data: map.nico };
    }
    if (!clickedInteract && map.portal && Math.hypot(wx - map.portal.x, wy - (map.portal.y - 10)) < 36) {
      clickedInteract = { type: 'portal', data: map.portal };
    }

    state.player.tapTarget = {
      x: Math.max(20, Math.min(WORLD_W - 20, wx)),
      y: Math.max(30, Math.min(WORLD_H - 16, wy))
    };
    state.player.tapInteract = clickedInteract;
  });

  // ==================== COLISIONES Y MOVIMIENTO ====================
  function collides(x, y) {
    if (x < 16 || x > WORLD_W - 16 || y < 28 || y > WORLD_H - 12) return true;
    const map = currentMap();
    const r = 9;
    for (const c of map.colliders) {
      if (x + r > c.x && x - r < c.x + c.w && y + 4 > c.y && y - 10 < c.y + c.h) {
        return true;
      }
    }
    return false;
  }

  function updateMovement() {
    if (isUiBlocked()) return;

    let vx = 0;
    let vy = 0;

    if (state.keys['arrowleft'] || state.keys['a']) vx -= 1;
    if (state.keys['arrowright'] || state.keys['d']) vx += 1;
    if (state.keys['arrowup'] || state.keys['w']) vy -= 1;
    if (state.keys['arrowdown'] || state.keys['s']) vy += 1;

    if (state.joy.active && (Math.abs(state.joy.dx) > 0.05 || Math.abs(state.joy.dy) > 0.05)) {
      vx = state.joy.dx;
      vy = state.joy.dy;
    } else if (vx === 0 && vy === 0 && state.player.tapTarget) {
      const dx = state.player.tapTarget.x - state.player.x;
      const dy = state.player.tapTarget.y - state.player.y;
      const dist = Math.hypot(dx, dy);

      if (state.player.tapInteract && dist < INTERACT_RADIUS - 12) {
        const target = state.player.tapInteract;
        state.player.tapTarget = null;
        state.player.tapInteract = null;
        triggerInteraction(target);
        return;
      }

      if (dist > 6) {
        vx = dx / dist;
        vy = dy / dist;
      } else {
        state.player.tapTarget = null;
        state.player.tapInteract = null;
      }
    }

    const mag = Math.hypot(vx, vy);
    if (mag > 0.05) {
      const norm = mag > 1 ? 1 / mag : 1;
      const mx = vx * norm * PLAYER_SPEED;
      const my = vy * norm * PLAYER_SPEED;

      if (Math.abs(mx) > Math.abs(my)) {
        state.player.dir = mx < 0 ? 'left' : 'right';
      } else {
        state.player.dir = my < 0 ? 'up' : 'down';
      }

      let moved = false;
      if (!collides(state.player.x + mx, state.player.y)) {
        state.player.x += mx;
        moved = true;
      }
      if (!collides(state.player.x, state.player.y + my)) {
        state.player.y += my;
        moved = true;
      }

      if (!moved && state.player.tapTarget) {
        state.player.tapTarget = null;
      }

      state.player.stepTimer++;
      if (state.player.stepTimer % 12 === 0) {
        state.player.walkFrame = (state.player.walkFrame + 1) % 4;
      }
      if (state.player.stepTimer % 26 === 0 && moved) {
        window.AudioEngine.sfxStep();
      }
    } else {
      state.player.walkFrame = 0;
    }

    state.nearbyTarget = findNearbyTarget();
    if (state.nearbyTarget) {
      btnAction.classList.add('ready');
      actionLabel.textContent = state.nearbyTarget.label;
      interactHintText.textContent = state.nearbyTarget.hint;
      interactHint.classList.remove('hidden');
    } else {
      btnAction.classList.remove('ready');
      actionLabel.textContent = 'VER';
      interactHint.classList.add('hidden');
    }
  }

  // ==================== CÁMARA Y RENDERIZADO ====================
  function resizeCanvas() {
    const dpr = Math.min(window.devicePixelRatio || 1, 2);
    const w = window.innerWidth;
    const h = window.innerHeight;
    canvas.width = Math.floor(w * dpr);
    canvas.height = Math.floor(h * dpr);
    canvas.style.width = `${w}px`;
    canvas.style.height = `${h}px`;
    ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    ctx.imageSmoothingEnabled = false;

    const minSide = Math.min(w, h);
    state.camera.scale = Math.max(1.15, Math.min(2.15, minSide / 290));
  }

  window.addEventListener('resize', resizeCanvas);

  function updateCamera() {
    const viewW = window.innerWidth / state.camera.scale;
    const viewH = window.innerHeight / state.camera.scale;

    let targetX = state.player.x - viewW / 2;
    let targetY = state.player.y - viewH / 2;

    if (viewW >= WORLD_W) {
      targetX = (WORLD_W - viewW) / 2;
    } else {
      targetX = Math.max(0, Math.min(WORLD_W - viewW, targetX));
    }

    if (viewH >= WORLD_H) {
      targetY = (WORLD_H - viewH) / 2;
    } else {
      targetY = Math.max(0, Math.min(WORLD_H - viewH, targetY));
    }

    state.camera.x += (targetX - state.camera.x) * 0.14;
    state.camera.y += (targetY - state.camera.y) * 0.14;
  }

  function drawWeather(map) {
    const weather = map.weather;
    ctx.save();
    for (const p of state.particles) {
      p.x += p.vx;
      p.y += p.vy;
      if (p.x < 0) p.x = WORLD_W;
      if (p.x > WORLD_W) p.x = 0;
      if (p.y < 0) p.y = WORLD_H;
      if (p.y > WORLD_H) p.y = 0;

      if (weather === 'rain') {
        ctx.strokeStyle = 'rgba(180, 222, 255, 0.55)';
        ctx.lineWidth = 1.2;
        ctx.beginPath();
        ctx.moveTo(p.x, p.y);
        ctx.lineTo(p.x - 3, p.y + 9);
        ctx.stroke();
      } else if (weather === 'snow') {
        ctx.fillStyle = 'rgba(255, 255, 255, 0.88)';
        ctx.fillRect(Math.round(p.x), Math.round(p.y), Math.round(p.size), Math.round(p.size));
      } else {
        const a = 0.35 + Math.sin(state.tick * 0.08 + p.phase) * 0.45;
        ctx.fillStyle = p.color;
        ctx.globalAlpha = Math.max(0.1, a);
        ctx.fillRect(Math.round(p.x), Math.round(p.y), p.size, p.size);
      }
    }
    ctx.globalAlpha = 1;

    if (state.celebrating && state.tick % 42 === 0) {
      spawnFirework(190 + Math.random() * 320, 70 + Math.random() * 110);
    }
    for (let i = state.fireworks.length - 1; i >= 0; i--) {
      const f = state.fireworks[i];
      f.x += f.vx;
      f.y += f.vy;
      f.vy += 0.03;
      f.life--;
      ctx.globalAlpha = Math.max(0, f.life / f.maxLife);
      ctx.fillStyle = f.color;
      ctx.fillRect(Math.round(f.x), Math.round(f.y), 3, 3);
      if (f.life <= 0) state.fireworks.splice(i, 1);
    }
    ctx.restore();
  }

  function renderGame() {
    const w = window.innerWidth;
    const h = window.innerHeight;
    ctx.fillStyle = '#0d0a18';
    ctx.fillRect(0, 0, w, h);

    const map = currentMap();
    const stats = getYearStats(state.year);

    ctx.save();
    ctx.scale(state.camera.scale, state.camera.scale);
    ctx.translate(-Math.round(state.camera.x), -Math.round(state.camera.y));

    // 1. Suelo y fondo texturizado 16-bit
    map.bgDraw(ctx, WORLD_W, WORLD_H, state.tick);

    // 2. Edificios / Landmarks
    for (const lm of map.landmarks) {
      if (lm.kind === 'dominos_room') {
        window.Sprites.drawLandmark(ctx, { ...lm, orderDone: state.dominosDone }, state.tick);
      } else {
        window.Sprites.drawLandmark(ctx, lm, state.tick);
      }
    }

    // 2b. Puertas interactivas (ENTRAR / SALIR) y pizzero de Domino's
    if (Array.isArray(map.doors)) {
      for (const door of map.doors) {
        window.Sprites.drawDoorMarker(ctx, door, state.tick);
      }
    }
    if (map.pizzero) {
      window.Sprites.drawPizzero(ctx, map.pizzero.x, map.pizzero.y, state.tick);
      if (map.counterTrigger) {
        const bob = Math.round(Math.sin(state.tick * 0.1) * 2);
        ctx.fillStyle = '#161026';
        ctx.fillRect(map.pizzero.x - 30, map.pizzero.y - 48 + bob, 60, 14);
        ctx.fillStyle = '#e31837';
        ctx.fillRect(map.pizzero.x - 29, map.pizzero.y - 47 + bob, 58, 12);
        ctx.fillStyle = '#fff9f0';
        ctx.font = 'bold 8px Fredoka, sans-serif';
        ctx.textAlign = 'center';
        ctx.fillText('PEDIR AQUI', map.pizzero.x, map.pizzero.y - 38 + bob);
        ctx.textAlign = 'left';
      }
    }

    // 3. Indicador pixel art de destino si tocó el mapa para caminar
    if (state.player.tapTarget) {
      const tx = Math.round(state.player.tapTarget.x);
      const ty = Math.round(state.player.tapTarget.y);
      const r = 5 + Math.round(Math.sin(state.tick * 0.2) * 2);
      ctx.strokeStyle = 'rgba(255, 209, 102, 0.85)';
      ctx.lineWidth = 1.5;
      ctx.strokeRect(tx - r, ty - r, r * 2, r * 2);
    }

    // 4. Entidades ordenadas por profundidad Y
    const drawList = [];

    if (Array.isArray(map.lamps)) {
      for (const lp of map.lamps) {
        drawList.push({
          y: lp.y,
          draw: () => window.Sprites.drawLamp(ctx, lp.x, lp.y, state.tick)
        });
      }
    }

    for (const tr of map.trees) {
      drawList.push({
        y: tr.y,
        draw: () => window.Sprites.drawTree(ctx, tr.x, tr.y, tr.type, state.tick)
      });
    }

    if (map.portal) {
      const unlocked = stats.complete || map.portal.nextYear <= state.maxYearUnlocked;
      drawList.push({
        y: map.portal.y,
        draw: () => window.Sprites.drawPortal(ctx, map.portal.x, map.portal.y, state.tick, unlocked, map.portal.nextYear)
      });
    }

    for (const r of map.recuerdos) {
      const rec = window.HISTORIA.recuerdos[r.id];
      const collected = state.foundMemories.has(r.id);
      drawList.push({
        y: r.y,
        draw: () => window.Sprites.drawMemoryOrb(ctx, r.x, r.y, state.tick, collected, rec ? rec.icon : 'star')
      });
    }

    let nicoDir = 'down';
    const dnx = state.player.x - map.nico.x;
    const dny = state.player.y - map.nico.y;
    if (Math.hypot(dnx, dny) < 110) {
      nicoDir = Math.abs(dnx) > Math.abs(dny) ? (dnx < 0 ? 'left' : 'right') : (dny < 0 ? 'up' : 'down');
    }

    drawList.push({
      y: map.nico.y,
      draw: () => {
        window.Sprites.drawNico(ctx, map.nico.x, map.nico.y, nicoDir, state.tick, 1);
        ctx.fillStyle = 'rgba(20, 15, 38, 0.85)';
        ctx.fillRect(map.nico.x - 16, map.nico.y - 45, 32, 12);
        ctx.fillStyle = '#ffd166';
        ctx.font = 'bold 8px Fredoka, sans-serif';
        ctx.textAlign = 'center';
        ctx.fillText('Nico', map.nico.x, map.nico.y - 36);
        ctx.textAlign = 'left';
        if (state.year === 5 && stats.complete) {
          window.PixelIcons.drawOnCanvas(ctx, 'heart', map.nico.x, map.nico.y - 54 + Math.sin(state.tick * 0.12) * 2, 1);
        }
      }
    });

    drawList.push({
      y: state.player.y,
      draw: () => {
        window.Sprites.drawMelly(ctx, state.player.x, state.player.y, state.player.dir, state.player.walkFrame, 1);
      }
    });

    drawList.sort((a, b) => a.y - b.y);
    for (const item of drawList) item.draw();

    // 5. Clima y fuegos artificiales
    drawWeather(map);

    ctx.restore();
  }

  // ==================== BUCLE PRINCIPAL ====================
  function loop() {
    state.tick++;

    if (!state.started) {
      window.Sprites.drawTitleAvatars(titleCanvas, state.tick);
    } else {
      updateMovement();
      updateCamera();
      renderGame();
    }

    requestAnimationFrame(loop);
  }

  // ==================== INICIO ====================
  function beginGame(continueSaved) {
    window.AudioEngine.unlock();
    if (!continueSaved) {
      state.year = 1;
      state.mapKey = 1;
      state.maxYearUnlocked = 1;
      state.foundMemories = new Set();
      state.greetedYears = new Set();
      state.dominosDone = false;
      saveProgress();
    } else {
      state.mapKey = state.year;
    }
    state.started = true;
    titleScreen.classList.add('fade-out');
    setTimeout(() => titleScreen.classList.add('hidden'), 550);
    loadYear(state.year, false);
  }

  btnStart.addEventListener('click', () => beginGame(false));
  btnContinue.addEventListener('click', () => beginGame(true));

  hydratePixelIcons();
  resizeCanvas();
  const hasSave = loadSave();
  if (hasSave) {
    btnContinue.classList.remove('hidden');
  }
  loop();
})();
