/**
 * Minijuego Pixel Art del Interior de Domino's Pizza Osorno (Año 1).
 * 3 pasos interactivos:
 *   1) Arma tu Pizza (salsa, queso y al menos 2 ingredientes).
 *   2) Prepara y hornea los Palitos de Ajo (4 toques para pincelar ajo y dorarlos).
 *   3) Elige y sirve tu Bebida en la máquina dispensadora hasta llenar el vaso.
 * 100% pixel art (sin emojis Unicode) y totalmente adaptable a celular y PC.
 */
window.DominosGame = (function () {
  const TOPPINGS = [
    { id: 'pepperoni', label: 'Pepperoni', color: '#d62828', accent: '#ff758f' },
    { id: 'jamon',     label: 'Jamón',     color: '#f28482', accent: '#ffc2c7' },
    { id: 'champi',    label: 'Champiñón', color: '#e5d5c5', accent: '#9c8978' },
    { id: 'choclo',    label: 'Choclo',    color: '#ffd166', accent: '#fff3b0' },
    { id: 'aceituna',  label: 'Aceitunas', color: '#2b2d42', accent: '#6c757d' },
    { id: 'extraq',    label: 'Extra Queso', color: '#ffe66d', accent: '#fff9d6' }
  ];

  const DRINKS = [
    { id: 'cola',   label: 'Coca-Cola', color: '#3b1d14', foam: '#8d5b4c' },
    { id: 'sprite', label: 'Sprite',    color: '#9bf6ff', foam: '#ffffff' },
    { id: 'fanta',  label: 'Fanta',     color: '#fb8500', foam: '#ffd166' },
    { id: 'pap',    label: 'Pap / Bilz', color: '#facc15', foam: '#fef08a' }
  ];

  // Posiciones fijas en el disco de la pizza para que los ingredientes queden ordenados
  const TOPPING_SPOTS = {
    pepperoni: [[-20, -14], [14, -18], [-12, 16], [18, 12], [0, -2], [-24, 4], [4, 22]],
    jamon:     [[-10, -22], [20, -6], [-22, -4], [6, 14], [-4, -8], [14, -16]],
    champi:    [[4, -22], [-18, 10], [22, 4], [-8, -6], [10, 20], [-20, -16]],
    choclo:    [[-16, -20], [10, -12], [-24, 12], [18, -16], [0, 18], [24, -2], [-6, 6], [12, 6]],
    aceituna:  [[-14, 0], [14, -4], [0, -18], [0, 14], [-10, -14], [12, 16]],
    extraq:    [[-18, -10], [8, -20], [18, 8], [-14, 18], [2, 2], [-22, 2]]
  };

  let modalEl = null;
  let canvasEl = null;
  let ctx = null;
  let stepBadgeEl = null;
  let controlsEl = null;
  let nextBtnEl = null;
  let closeBtnEl = null;

  let onCompleteCb = null;
  let animId = null;
  let pourInterval = null;
  let tick = 0;

  const order = {
    step: 1, // 1 = pizza, 2 = palitos de ajo, 3 = bebida
    sauce: false,
    cheese: false,
    toppings: new Set(),
    garlicStage: 0, // 0..4
    drinkId: 'cola',
    drinkFill: 0 // 0..100
  };

  function px(x, y, w, h, color) {
    ctx.fillStyle = color;
    ctx.fillRect(Math.round(x), Math.round(y), Math.round(w), Math.round(h));
  }

  function initDom() {
    if (modalEl) return;
    modalEl = document.getElementById('dominos-modal');
    canvasEl = document.getElementById('dominos-canvas');
    ctx = canvasEl.getContext('2d');
    ctx.imageSmoothingEnabled = false;
    stepBadgeEl = document.getElementById('dominos-step-badge');
    controlsEl = document.getElementById('dominos-controls');
    nextBtnEl = document.getElementById('btn-dominos-next');
    closeBtnEl = document.getElementById('btn-close-dominos');

    closeBtnEl.addEventListener('click', close);
    nextBtnEl.addEventListener('click', handleNextStep);
  }

  function resetOrder() {
    order.step = 1;
    order.sauce = false;
    order.cheese = false;
    order.toppings = new Set();
    order.garlicStage = 0;
    order.drinkId = 'cola';
    order.drinkFill = 0;
    stopPouring();
  }

  function stopPouring() {
    if (pourInterval) {
      clearInterval(pourInterval);
      pourInterval = null;
    }
  }

  function canAdvance() {
    if (order.step === 1) {
      return order.sauce && order.cheese && order.toppings.size >= 2;
    }
    if (order.step === 2) {
      return order.garlicStage >= 4;
    }
    if (order.step === 3) {
      return order.drinkFill >= 75;
    }
    return false;
  }

  function updateNextButton() {
    const ready = canAdvance();
    nextBtnEl.disabled = !ready;
    if (order.step === 1) {
      nextBtnEl.textContent = ready
        ? 'Listo: preparar palitos de ajo ->'
        : 'Agrega salsa, queso y 2+ ingredientes';
    } else if (order.step === 2) {
      nextBtnEl.textContent = ready
        ? 'Listo: elegir y servir bebida ->'
        : `Pincela y hornea los palitos (${order.garlicStage}/4)`;
    } else {
      nextBtnEl.textContent = ready
        ? 'Llevar pedido a la mesa con Nico'
        : `Llena el vaso de bebida (${Math.round(order.drinkFill)}%)`;
    }
  }

  function renderControls() {
    stopPouring();
    stepBadgeEl.textContent =
      order.step === 1
        ? 'PASO 1 DE 3 • ARMA TU PIZZA'
        : order.step === 2
        ? 'PASO 2 DE 3 • PALITOS DE AJO'
        : 'PASO 3 DE 3 • SIRVE TU BEBIDA';

    if (order.step === 1) {
      let html = `
        <div class="dom-group-title">1. Base obligatoria</div>
        <div class="dom-chip-grid two">
          <button type="button" class="dom-chip ${order.sauce ? 'active' : ''}" data-base="sauce">Salsa de Tomate</button>
          <button type="button" class="dom-chip ${order.cheese ? 'active' : ''}" data-base="cheese">Queso Mozzarella</button>
        </div>
        <div class="dom-group-title">2. Elige al menos 2 ingredientes (${order.toppings.size} elegidos)</div>
        <div class="dom-chip-grid three">
      `;
      TOPPINGS.forEach((t) => {
        const active = order.toppings.has(t.id) ? 'active' : '';
        html += `<button type="button" class="dom-chip ${active}" data-top="${t.id}">
          <span class="dom-swatch" style="background:${t.color};"></span>${t.label}
        </button>`;
      });
      html += '</div>';
      controlsEl.innerHTML = html;

      controlsEl.querySelectorAll('[data-base]').forEach((btn) => {
        btn.addEventListener('click', () => {
          const b = btn.getAttribute('data-base');
          order[b] = !order[b];
          window.AudioEngine.sfxBlip(false);
          renderControls();
        });
      });

      controlsEl.querySelectorAll('[data-top]').forEach((btn) => {
        btn.addEventListener('click', () => {
          const id = btn.getAttribute('data-top');
          if (order.toppings.has(id)) order.toppings.delete(id);
          else order.toppings.add(id);
          window.AudioEngine.sfxBlip(true);
          renderControls();
        });
      });
    } else if (order.step === 2) {
      const stagesText = [
        'Masa lista. Toca para pincelar mantequilla de ajo.',
        'Mantequilla de ajo aplicada. Toca para agregar orégano y queso.',
        'Al horno de ladrillo. Toca para dorar los palitos.',
        'Casi listos... un último toque para sacarlos calentitos.',
        '¡Palitos de ajo doraditos con salsa listos!'
      ];
      const pct = (order.garlicStage / 4) * 100;
      controlsEl.innerHTML = `
        <div class="dom-group-title">${stagesText[order.garlicStage]}</div>
        <div class="dom-meter"><div class="dom-meter-fill" style="width:${pct}%"></div></div>
        <button type="button" id="btn-garlic-action" class="btn-secondary dom-action-big" ${order.garlicStage >= 4 ? 'disabled' : ''}>
          ${order.garlicStage >= 4 ? 'Palitos de ajo listos' : 'Pincelar ajo y hornear (' + order.garlicStage + '/4)'}
        </button>
      `;
      const gBtn = document.getElementById('btn-garlic-action');
      if (gBtn) {
        gBtn.addEventListener('click', () => {
          if (order.garlicStage < 4) {
            order.garlicStage++;
            if (order.garlicStage === 4) window.AudioEngine.sfxMemory();
            else window.AudioEngine.sfxBlip(false);
            renderControls();
          }
        });
      }
    } else if (order.step === 3) {
      let html = `
        <div class="dom-group-title">1. Elige tu bebida favorita</div>
        <div class="dom-chip-grid two">
      `;
      DRINKS.forEach((d) => {
        const active = order.drinkId === d.id ? 'active' : '';
        html += `<button type="button" class="dom-chip ${active}" data-drink="${d.id}">
          <span class="dom-swatch" style="background:${d.color};"></span>${d.label}
        </button>`;
      });
      html += `
        </div>
        <div class="dom-group-title">2. Mantén presionado (o toca varias veces) para servir</div>
        <div class="dom-meter"><div class="dom-meter-fill drink-fill" id="dom-drink-bar" style="width:${order.drinkFill}%"></div></div>
        <button type="button" id="btn-pour-drink" class="btn-secondary dom-action-big">
          ${order.drinkFill >= 100 ? 'Vaso lleno y heladito' : 'Mantener presionado para servir bebida'}
        </button>
      `;
      controlsEl.innerHTML = html;

      controlsEl.querySelectorAll('[data-drink]').forEach((btn) => {
        btn.addEventListener('click', () => {
          order.drinkId = btn.getAttribute('data-drink');
          window.AudioEngine.sfxBlip(true);
          renderControls();
        });
      });

      const pourBtn = document.getElementById('btn-pour-drink');
      const barEl = document.getElementById('dom-drink-bar');

      const addLiquid = (amount) => {
        if (order.drinkFill >= 100) return;
        const prevReady = order.drinkFill >= 75;
        order.drinkFill = Math.min(100, order.drinkFill + amount);
        if (barEl) barEl.style.width = `${order.drinkFill}%`;
        if (!prevReady && order.drinkFill >= 75) {
          window.AudioEngine.sfxMemory();
        }
        if (order.drinkFill >= 100 && pourBtn) {
          pourBtn.textContent = 'Vaso lleno y heladito';
        }
        updateNextButton();
      };

      if (pourBtn) {
        pourBtn.addEventListener('pointerdown', (e) => {
          e.preventDefault();
          addLiquid(12);
          window.AudioEngine.sfxBlip(false);
          stopPouring();
          pourInterval = setInterval(() => {
            addLiquid(5);
            if (order.drinkFill >= 100) stopPouring();
          }, 85);
        });
        pourBtn.addEventListener('pointerup', stopPouring);
        pourBtn.addEventListener('pointerleave', stopPouring);
        pourBtn.addEventListener('pointercancel', stopPouring);
      }
    }

    updateNextButton();
  }

  function handleNextStep() {
    if (!canAdvance()) return;
    if (order.step < 3) {
      order.step++;
      window.AudioEngine.sfxMemory();
      renderControls();
    } else {
      const selectedDrink = DRINKS.find((d) => d.id === order.drinkId) || DRINKS[0];
      const summary = {
        toppings: Array.from(order.toppings).map((id) => {
          const found = TOPPINGS.find((t) => t.id === id);
          return found ? found.label : id;
        }),
        drink: selectedDrink.label
      };
      const cb = onCompleteCb;
      close();
      if (typeof cb === 'function') cb(summary);
    }
  }

  function drawScene() {
    if (!ctx) return;
    const w = canvasEl.width;
    const h = canvasEl.height;

    // Fondo mesón azul/madera cálida de Domino's
    px(0, 0, w, h, '#231936');
    px(6, 6, w - 12, h - 12, '#8d5524');
    px(10, 10, w - 20, h - 20, '#b07542');
    for (let y = 18; y < h - 10; y += 12) {
      px(10, y, w - 20, 1, '#945d31');
    }

    // ==================== 1. PIZZA EN BANDEJA (IZQUIERDA) ====================
    const cx = 74;
    const cy = 78;

    // Caja/bandeja de Domino's
    px(18, 22, 112, 112, '#1b1226');
    px(20, 24, 108, 108, '#f4e6d2');
    px(24, 28, 100, 100, '#e8d4b7');
    // Mini logo dominó en esquina de la caja
    px(24, 24, 6, 6, '#e31837');
    px(30, 24, 6, 6, '#0078ae');

    // Disco de masa pixel art
    const drawPixelCircle = (centerX, centerY, radius, color) => {
      ctx.fillStyle = color;
      for (let dy = -radius; dy <= radius; dy += 2) {
        for (let dx = -radius; dx <= radius; dx += 2) {
          if (dx * dx + dy * dy <= radius * radius) {
            ctx.fillRect(centerX + dx, centerY + dy, 2, 2);
          }
        }
      }
    };

    drawPixelCircle(cx, cy, 42, '#c68642'); // borde corteza
    drawPixelCircle(cx, cy, 38, '#e6b87d'); // masa interior

    if (order.sauce) {
      drawPixelCircle(cx, cy, 34, '#c1121f'); // salsa de tomate
      drawPixelCircle(cx, cy, 30, '#d62828');
    }
    if (order.cheese) {
      drawPixelCircle(cx, cy, 31, '#f4c553'); // queso derretido
      drawPixelCircle(cx, cy, 27, '#ffe07d');
      // Cortes de porciones sutiles
      px(cx - 32, cy, 64, 1, 'rgba(180, 110, 30, 0.35)');
      px(cx, cy - 32, 1, 64, 'rgba(180, 110, 30, 0.35)');
    }

    // Ingredientes pixel art elegidos
    order.toppings.forEach((id) => {
      const def = TOPPINGS.find((t) => t.id === id);
      const spots = TOPPING_SPOTS[id] || [];
      if (!def) return;
      spots.forEach(([sx, sy]) => {
        if (id === 'pepperoni') {
          px(cx + sx - 4, cy + sy - 4, 8, 8, '#9b1d20');
          px(cx + sx - 3, cy + sy - 3, 6, 6, def.color);
          px(cx + sx - 2, cy + sy - 2, 2, 2, def.accent);
        } else if (id === 'aceituna') {
          px(cx + sx - 3, cy + sy - 3, 6, 6, def.color);
          px(cx + sx - 1, cy + sy - 1, 2, 2, '#f4c553');
        } else if (id === 'champi') {
          px(cx + sx - 3, cy + sy - 3, 6, 4, def.color);
          px(cx + sx - 1, cy + sy + 1, 3, 3, def.accent);
        } else if (id === 'choclo') {
          px(cx + sx - 2, cy + sy - 2, 4, 4, def.color);
          px(cx + sx - 1, cy + sy - 2, 2, 2, def.accent);
        } else {
          px(cx + sx - 3, cy + sy - 2, 6, 5, def.color);
          px(cx + sx - 2, cy + sy - 1, 3, 2, def.accent);
        }
      });
    });

    // ==================== 2. PALITOS DE AJO (ARRIBA DERECHA) ====================
    const gx = 142;
    const gy = 22;
    px(gx - 2, gy - 2, 82, 54, '#1b1226');
    px(gx, gy, 78, 50, '#fff8ee');
    px(gx + 3, gy + 3, 72, 44, '#ebd9c2');

    // Color según progreso de horneado
    const stickColors = ['#f0dec4', '#f2cf7e', '#e6a84c', '#d98a32', '#cf7b27'];
    const stickTop = stickColors[order.garlicStage];

    for (let i = 0; i < 4; i++) {
      const sy = gy + 7 + i * 9;
      px(gx + 7, sy, 44, 7, '#6f4122');
      px(gx + 8, sy + 1, 42, 5, stickTop);
      if (order.garlicStage >= 1) {
        // Mantequilla de ajo brillante
        px(gx + 10, sy + 2, 36, 2, '#ffe88a');
      }
      if (order.garlicStage >= 2) {
        // Puntitos de orégano/perejil
        px(gx + 14 + (i * 5) % 20, sy + 2, 2, 2, '#2d936c');
        px(gx + 32 - (i * 3), sy + 3, 2, 2, '#2d936c');
      }
    }
    // Pote de salsa marinara al lado de los palitos
    px(gx + 56, gy + 16, 16, 18, '#1b1226');
    px(gx + 57, gy + 17, 14, 16, '#fff8ee');
    px(gx + 59, gy + 19, 10, 12, '#d62828');
    px(gx + 61, gy + 21, 3, 3, '#ff758f');

    // Vaporcito pixel art cuando ya están horneados
    if (order.garlicStage >= 3) {
      const stOff = (tick % 24) * 0.4;
      ctx.fillStyle = 'rgba(255, 255, 255, 0.75)';
      px(gx + 18, gy + 4 - stOff, 2, 5, 'rgba(255,255,255,0.75)');
      px(gx + 34, gy + 2 - stOff, 2, 5, 'rgba(255,255,255,0.75)');
    }

    // ==================== 3. VASO DE BEBIDA (ABAJO DERECHA) ====================
    const dx = 166;
    const dy = 86;
    const drinkDef = DRINKS.find((d) => d.id === order.drinkId) || DRINKS[0];

    // Bombilla roja y blanca
    px(dx + 17, dy - 10, 4, 14, '#e63946');
    px(dx + 17, dy - 7, 4, 2, '#ffffff');
    px(dx + 17, dy - 3, 4, 2, '#ffffff');

    // Cuerpo del vaso Domino's
    px(dx - 2, dy, 36, 50, '#1b1226');
    px(dx, dy + 2, 32, 46, '#e2f1ff');
    px(dx + 2, dy + 4, 28, 42, '#cce5ff');

    // Líquido subiendo según drinkFill
    const fillH = Math.round((order.drinkFill / 100) * 40);
    if (fillH > 0) {
      px(dx + 2, dy + 46 - fillH, 28, fillH, drinkDef.color);
      px(dx + 2, dy + 46 - fillH, 28, 3, drinkDef.foam);
      // Burbujitas animadas
      if (fillH > 10) {
        const b1 = (tick % 20);
        const b2 = ((tick + 10) % 20);
        px(dx + 8, dy + 44 - Math.min(fillH - 4, b1), 2, 2, '#ffffff');
        px(dx + 20, dy + 44 - Math.min(fillH - 4, b2), 2, 2, '#ffffff');
      }
    }

    // Tapa del vaso y línea guía verde (75%)
    px(dx - 4, dy - 2, 40, 5, '#005b85');
    px(dx - 2, dy + 14, 4, 2, '#22c55e');
    px(dx + 30, dy + 14, 4, 2, '#22c55e');

    // Resaltar visualmente la zona del paso actual
    ctx.strokeStyle = Math.sin(tick * 0.16) > 0 ? '#ffd166' : '#ff6b8b';
    ctx.lineWidth = 2;
    if (order.step === 1) ctx.strokeRect(16, 20, 116, 116);
    else if (order.step === 2) ctx.strokeRect(gx - 4, gy - 4, 86, 58);
    else ctx.strokeRect(dx - 6, dy - 4, 44, 56);
  }

  function loop() {
    tick++;
    drawScene();
    animId = requestAnimationFrame(loop);
  }

  function open(onComplete) {
    initDom();
    onCompleteCb = onComplete;
    resetOrder();
    renderControls();
    modalEl.classList.remove('hidden');
    if (animId) cancelAnimationFrame(animId);
    loop();
  }

  function close() {
    stopPouring();
    if (animId) {
      cancelAnimationFrame(animId);
      animId = null;
    }
    if (modalEl) modalEl.classList.add('hidden');
  }

  return {
    open,
    close,
    isOpen() {
      return Boolean(modalEl && !modalEl.classList.contains('hidden'));
    }
  };
})();
