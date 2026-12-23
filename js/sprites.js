/**
 * Dibujador Pixel Art procedural para Melly, Nico, retratos y objetos de cada año.
 * Todo se dibuja nítidamente sobre el canvas a 32x32 píxeles por tile.
 */
window.Sprites = (function () {
  function px(ctx, x, y, w, h, color) {
    ctx.fillStyle = color;
    ctx.fillRect(Math.round(x), Math.round(y), Math.round(w), Math.round(h));
  }

  /**
   * Dibuja a Melly: pelo largo negro con chasquilla (bangs), polerón rosado/vino acogedor.
   * @param {CanvasRenderingContext2D} ctx
   * @param {number} x - centro X en píxeles de mundo
   * @param {number} y - base de los pies Y en píxeles de mundo
   * @param {string} dir - 'down' | 'up' | 'left' | 'right'
   * @param {number} walkFrame - 0..3
   * @param {number} scale - escala (1 en mapa, >1 en título)
   */
  function drawMelly(ctx, x, y, dir = 'down', walkFrame = 0, scale = 1) {
    ctx.save();
    ctx.translate(Math.round(x), Math.round(y));
    ctx.scale(scale, scale);

    const bob = walkFrame % 2 === 1 ? -1 : 0;
    const stepL = walkFrame === 1 ? -2 : walkFrame === 3 ? 2 : 0;
    const stepR = -stepL;

    // Sombra en el suelo
    ctx.fillStyle = 'rgba(0, 0, 0, 0.28)';
    ctx.beginPath();
    ctx.ellipse(0, 0, 9, 4, 0, 0, Math.PI * 2);
    ctx.fill();

    // Pelo largo trasero (visible desde todos los ángulos)
    if (dir === 'down') {
      px(ctx, -9, -25 + bob, 18, 17, '#15121d');
      px(ctx, -10, -22 + bob, 20, 12, '#1d1828');
      px(ctx, -8, -10 + bob, 4, 4, '#15121d');
      px(ctx, 4, -10 + bob, 4, 4, '#15121d');
    } else if (dir === 'left') {
      px(ctx, -4, -25 + bob, 13, 18, '#15121d');
      px(ctx, 2, -16 + bob, 7, 10, '#1f1a2b');
    } else if (dir === 'right') {
      px(ctx, -9, -25 + bob, 13, 18, '#15121d');
      px(ctx, -9, -16 + bob, 7, 10, '#1f1a2b');
    }

    // Piernas y zapatillas
    px(ctx, -5, -7 + Math.min(0, stepL), 4, 6, '#363d5c');
    px(ctx, 1, -7 + Math.min(0, stepR), 4, 6, '#363d5c');
    px(ctx, -5, -2 + Math.min(0, stepL), 4, 2, '#f5eef6');
    px(ctx, 1, -2 + Math.min(0, stepR), 4, 2, '#f5eef6');

    // Polerón rosado / frambuesa lindo
    px(ctx, -7, -16 + bob, 14, 10, '#e85d88');
    px(ctx, -6, -15 + bob, 12, 8, '#f47ca0');
    // Cuellito / corazoncito en el polerón
    px(ctx, -2, -13 + bob, 4, 2, '#ffd6e2');
    // Brazos
    px(ctx, -9, -15 + bob + Math.round(stepR * 0.4), 3, 7, '#e85d88');
    px(ctx, 6, -15 + bob + Math.round(stepL * 0.4), 3, 7, '#e85d88');
    px(ctx, -9, -9 + bob + Math.round(stepR * 0.4), 3, 2, '#f7cdb4');
    px(ctx, 6, -9 + bob + Math.round(stepL * 0.4), 3, 2, '#f7cdb4');

    // Cabeza
    px(ctx, -7, -28 + bob, 14, 12, '#f7cdb4');

    if (dir === 'up') {
      // Espalda: todo el pelo largo negro cae sobre la espalda
      px(ctx, -9, -30 + bob, 18, 22, '#15121d');
      px(ctx, -7, -29 + bob, 14, 18, '#231d32');
      px(ctx, -5, -27 + bob, 3, 12, '#312945'); // brillo sutil
    } else if (dir === 'down') {
      // Ojos tiernos + rubor
      px(ctx, -4, -21 + bob, 2, 3, '#1e1626');
      px(ctx, 2, -21 + bob, 2, 3, '#1e1626');
      px(ctx, -4, -21 + bob, 1, 1, '#ffffff');
      px(ctx, 2, -21 + bob, 1, 1, '#ffffff');
      px(ctx, -6, -19 + bob, 2, 1, '#ff9aa8');
      px(ctx, 4, -19 + bob, 2, 1, '#ff9aa8');
      // Sonrisita
      px(ctx, -1, -18 + bob, 2, 1, '#c96f7c');

      // Pelo arriba + CHASQUILLA (bangs) negra bien marcada
      px(ctx, -8, -30 + bob, 16, 6, '#15121d');
      px(ctx, -7, -29 + bob, 14, 4, '#221c30');
      // Mechones de chasquilla sobre la frente
      px(ctx, -6, -25 + bob, 12, 3, '#15121d');
      px(ctx, -5, -23 + bob, 2, 1, '#15121d');
      px(ctx, -1, -23 + bob, 3, 1, '#15121d');
      px(ctx, 3, -23 + bob, 2, 1, '#15121d');
      // Mechones laterales largos cayendo al frente
      px(ctx, -8, -25 + bob, 2, 13, '#15121d');
      px(ctx, 6, -25 + bob, 2, 13, '#15121d');
    } else if (dir === 'left') {
      px(ctx, -5, -21 + bob, 2, 3, '#1e1626');
      px(ctx, -5, -21 + bob, 1, 1, '#ffffff');
      px(ctx, -6, -19 + bob, 2, 1, '#ff9aa8');
      // Pelo + chasquilla de perfil izquierdo
      px(ctx, -8, -30 + bob, 16, 6, '#15121d');
      px(ctx, -8, -25 + bob, 5, 3, '#15121d'); // chasquilla
      px(ctx, -1, -26 + bob, 9, 17, '#1b1627');
    } else if (dir === 'right') {
      px(ctx, 3, -21 + bob, 2, 3, '#1e1626');
      px(ctx, 4, -21 + bob, 1, 1, '#ffffff');
      px(ctx, 4, -19 + bob, 2, 1, '#ff9aa8');
      // Pelo + chasquilla de perfil derecho
      px(ctx, -8, -30 + bob, 16, 6, '#15121d');
      px(ctx, 3, -25 + bob, 5, 3, '#15121d'); // chasquilla
      px(ctx, -8, -26 + bob, 9, 17, '#1b1627');
    }

    ctx.restore();
  }

  /**
   * Dibuja a Nico: pelo corto castaño con MULLET, chaqueta casual azul petróleo/oscura.
   */
  function drawNico(ctx, x, y, dir = 'down', animTick = 0, scale = 1) {
    ctx.save();
    ctx.translate(Math.round(x), Math.round(y));
    ctx.scale(scale, scale);

    const bob = Math.sin(animTick * 0.07) > 0.5 ? -1 : 0;

    // Sombra
    ctx.fillStyle = 'rgba(0, 0, 0, 0.28)';
    ctx.beginPath();
    ctx.ellipse(0, 0, 9, 4, 0, 0, Math.PI * 2);
    ctx.fill();

    // Parte trasera del MULLET castaño (asomando por detrás del cuello/orejas!)
    if (dir === 'down') {
      px(ctx, -8, -22 + bob, 16, 9, '#5c3b24');
      px(ctx, -9, -18 + bob, 3, 5, '#4b2f1c');
      px(ctx, 6, -18 + bob, 3, 5, '#4b2f1c');
    } else if (dir === 'left') {
      // Mullet cayendo bien notorio atrás hacia la derecha
      px(ctx, 2, -24 + bob, 7, 12, '#5c3b24');
      px(ctx, 5, -15 + bob, 5, 4, '#4b2f1c');
    } else if (dir === 'right') {
      // Mullet cayendo atrás hacia la izquierda
      px(ctx, -9, -24 + bob, 7, 12, '#5c3b24');
      px(ctx, -10, -15 + bob, 5, 4, '#4b2f1c');
    }

    // Piernas (jeans oscuros + zapatillas)
    px(ctx, -5, -7, 4, 6, '#2b3347');
    px(ctx, 1, -7, 4, 6, '#2b3347');
    px(ctx, -5, -2, 4, 2, '#d8dde8');
    px(ctx, 1, -2, 4, 2, '#d8dde8');

    // Chaqueta/polerón azul petróleo + polera blanca
    px(ctx, -7, -17 + bob, 14, 11, '#2d5c78');
    px(ctx, -2, -16 + bob, 4, 9, '#e9eef4');
    px(ctx, -9, -16 + bob, 3, 8, '#244b63');
    px(ctx, 6, -16 + bob, 3, 8, '#244b63');
    px(ctx, -9, -9 + bob, 3, 2, '#f2c2a2');
    px(ctx, 6, -9 + bob, 3, 2, '#f2c2a2');

    // Cabeza
    px(ctx, -7, -29 + bob, 14, 12, '#f2c2a2');

    if (dir === 'up') {
      // Vista trasera del mullet castaño (cortito arriba y más larguito en la nuca)
      px(ctx, -7, -31 + bob, 14, 9, '#6c462b');
      px(ctx, -8, -22 + bob, 16, 8, '#5c3b24');
      px(ctx, -6, -15 + bob, 12, 3, '#4b2f1c');
    } else if (dir === 'down') {
      // Ojos + sonrisa cálida
      px(ctx, -4, -22 + bob, 2, 3, '#1c1824');
      px(ctx, 2, -22 + bob, 2, 3, '#1c1824');
      px(ctx, -4, -22 + bob, 1, 1, '#ffffff');
      px(ctx, 2, -22 + bob, 1, 1, '#ffffff');
      px(ctx, -2, -19 + bob, 4, 1, '#b96d5e');

      // Pelo corto castaño arriba con flequillo desenfadado + laterales cortos (estilo mullet)
      px(ctx, -7, -31 + bob, 14, 6, '#6c462b');
      px(ctx, -5, -30 + bob, 10, 3, '#805535'); // brillo castaño
      px(ctx, -6, -26 + bob, 4, 2, '#5c3b24');
      px(ctx, 2, -26 + bob, 4, 2, '#5c3b24');
    } else if (dir === 'left') {
      px(ctx, -5, -22 + bob, 2, 3, '#1c1824');
      px(ctx, -5, -22 + bob, 1, 1, '#ffffff');
      px(ctx, -7, -31 + bob, 14, 6, '#6c462b');
      px(ctx, -7, -26 + bob, 4, 2, '#5c3b24');
    } else if (dir === 'right') {
      px(ctx, 3, -22 + bob, 2, 3, '#1c1824');
      px(ctx, 4, -22 + bob, 1, 1, '#ffffff');
      px(ctx, -7, -31 + bob, 14, 6, '#6c462b');
      px(ctx, 3, -26 + bob, 4, 2, '#5c3b24');
    }

    ctx.restore();
  }

  /**
   * Dibuja un retrato en el canvas de diálogo (56x56).
   */
  function drawPortrait(canvas, who) {
    const ctx = canvas.getContext('2d');
    ctx.clearRect(0, 0, canvas.width, canvas.height);
    // Fondo cálido
    const grad = ctx.createLinearGradient(0, 0, 0, canvas.height);
    if (who === 'Nico') {
      grad.addColorStop(0, '#2a4365');
      grad.addColorStop(1, '#1a243d');
    } else {
      grad.addColorStop(0, '#6b2949');
      grad.addColorStop(1, '#36182c');
    }
    ctx.fillStyle = grad;
    ctx.fillRect(0, 0, canvas.width, canvas.height);

    if (who === 'Nico') {
      drawNico(ctx, 28, 62, 'down', 0, 1.8);
    } else {
      drawMelly(ctx, 28, 62, 'down', 0, 1.8);
    }
  }

  /**
   * Dibuja los dos personajes en la pantalla de título con un corazón flotando.
   */
  function drawTitleAvatars(canvas, tick) {
    const ctx = canvas.getContext('2d');
    ctx.clearRect(0, 0, canvas.width, canvas.height);
    drawMelly(ctx, 54, 62, 'right', Math.floor(tick / 18) % 2, 1.85);
    drawNico(ctx, 106, 62, 'left', tick, 1.85);

    // Corazón flotando entre los dos
    const hy = 18 + Math.sin(tick * 0.09) * 3;
    ctx.fillStyle = '#ff6b8b';
    px(ctx, 76, hy, 3, 3, '#ff6b8b');
    px(ctx, 81, hy, 3, 3, '#ff6b8b');
    px(ctx, 75, hy + 2, 10, 4, '#ff6b8b');
    px(ctx, 77, hy + 6, 6, 2, '#ff6b8b');
    px(ctx, 79, hy + 8, 2, 2, '#ff6b8b');
    px(ctx, 77, hy + 2, 2, 2, '#ffc2d1');
  }

  /**
   * Dibuja un punto de recuerdo brillante (corazón/estrella flotante).
   */
  function drawMemoryOrb(ctx, x, y, tick, collected, emoji) {
    const floatY = Math.sin(tick * 0.08 + x) * 3.5;

    // Halo en el suelo
    ctx.save();
    ctx.fillStyle = collected ? 'rgba(122, 229, 130, 0.22)' : 'rgba(255, 209, 102, 0.32)';
    ctx.beginPath();
    ctx.ellipse(x, y + 6, 13 + Math.sin(tick * 0.1) * 2, 6, 0, 0, Math.PI * 2);
    ctx.fill();

    // Brillo pulsante
    const r = collected ? 10 : 12 + Math.sin(tick * 0.12) * 1.8;
    const grad = ctx.createRadialGradient(x, y - 6 + floatY, 2, x, y - 6 + floatY, r + 6);
    if (collected) {
      grad.addColorStop(0, 'rgba(155, 255, 175, 0.85)');
      grad.addColorStop(1, 'rgba(122, 229, 130, 0)');
    } else {
      grad.addColorStop(0, 'rgba(255, 232, 145, 0.95)');
      grad.addColorStop(0.55, 'rgba(255, 118, 152, 0.55)');
      grad.addColorStop(1, 'rgba(255, 118, 152, 0)');
    }
    ctx.fillStyle = grad;
    ctx.beginPath();
    ctx.arc(x, y - 6 + floatY, r + 6, 0, Math.PI * 2);
    ctx.fill();

    // Ícono del recuerdo
    ctx.font = '18px "Segoe UI Emoji", "Apple Color Emoji", sans-serif';
    ctx.textAlign = 'center';
    ctx.textBaseline = 'middle';
    ctx.fillText(emoji || '★', x, y - 6 + floatY);

    // Mini check si ya fue descubierto
    if (collected) {
      px(ctx, x + 6, y - 18 + floatY, 9, 9, '#239b56');
      ctx.fillStyle = '#ffffff';
      ctx.font = 'bold 8px sans-serif';
      ctx.fillText('✓', x + 10.5, y - 13 + floatY);
    }
    ctx.restore();
  }

  /**
   * Dibuja el portal hacia el siguiente año.
   */
  function drawPortal(ctx, x, y, tick, unlocked, targetYear) {
    ctx.save();
    // Base del arco
    px(ctx, x - 18, y - 30, 36, 36, unlocked ? '#ffd166' : '#524968');
    px(ctx, x - 14, y - 26, 28, 32, unlocked ? '#241445' : '#262036');

    if (unlocked) {
      // Remolino brillante
      const pulse = 0.65 + Math.sin(tick * 0.12) * 0.35;
      const grad = ctx.createRadialGradient(x, y - 10, 2, x, y - 10, 16);
      grad.addColorStop(0, `rgba(255, 250, 200, ${pulse})`);
      grad.addColorStop(0.5, 'rgba(255, 115, 155, 0.85)');
      grad.addColorStop(1, 'rgba(105, 65, 210, 0.25)');
      ctx.fillStyle = grad;
      ctx.fillRect(x - 13, y - 25, 26, 30);

      // Etiqueta flotante
      ctx.fillStyle = '#fff5cc';
      ctx.font = 'bold 9px Fredoka, sans-serif';
      ctx.textAlign = 'center';
      ctx.fillText(`AÑO ${targetYear} →`, x, y - 34 + Math.sin(tick * 0.1) * 2);
    } else {
      ctx.fillStyle = '#b4a8cc';
      ctx.font = '13px sans-serif';
      ctx.textAlign = 'center';
      ctx.fillText('🔒', x, y - 7);
    }
    ctx.restore();
  }

  /**
   * Dibuja un árbol de pino o árbol de Navidad con luces parpadeando.
   */
  function drawTree(ctx, x, y, type, tick) {
    // Sombra
    ctx.fillStyle = 'rgba(0,0,0,0.25)';
    ctx.beginPath();
    ctx.ellipse(x, y + 6, 14, 5, 0, 0, Math.PI * 2);
    ctx.fill();

    // Tronco
    px(ctx, x - 4, y - 4, 8, 10, '#6b4226');

    const c1 = type === 'snow' ? '#1e5b4f' : type === 'autumn' ? '#b85332' : '#1f6a44';
    const c2 = type === 'snow' ? '#2c7a69' : type === 'autumn' ? '#d97a38' : '#2d8a57';

    // Capas de hojas
    px(ctx, x - 14, y - 14, 28, 11, c1);
    px(ctx, x - 11, y - 24, 22, 11, c2);
    px(ctx, x - 7, y - 33, 14, 10, c1);
    px(ctx, x - 3, y - 38, 6, 6, c2);

    if (type === 'snow') {
      px(ctx, x - 11, y - 15, 22, 3, '#eef6ff');
      px(ctx, x - 8, y - 25, 16, 3, '#eef6ff');
      px(ctx, x - 4, y - 34, 8, 3, '#ffffff');
    }

    if (type === 'christmas') {
      // Estrella dorada arriba
      const starGlow = Math.sin(tick * 0.14) > 0 ? '#fff28c' : '#ffd166';
      px(ctx, x - 3, y - 44, 6, 6, starGlow);
      px(ctx, x - 5, y - 42, 10, 2, starGlow);
      // Lucecitas de colores parpadeantes
      const colors = ['#ff5c8a', '#ffd166', '#5ce1e6', '#8aff80'];
      const pts = [
        [-8, -10], [5, -11], [-2, -16],
        [-6, -21], [4, -22], [0, -29]
      ];
      pts.forEach((p, idx) => {
        const col = colors[(idx + Math.floor(tick / 18)) % colors.length];
        px(ctx, x + p[0], y + p[1], 3, 3, col);
      });
      // Regalitos abajo
      px(ctx, x - 14, y + 1, 8, 7, '#e63946');
      px(ctx, x - 11, y + 1, 2, 7, '#ffd166');
      px(ctx, x + 6, y + 2, 8, 6, '#3a86ff');
      px(ctx, x + 9, y + 2, 2, 6, '#ffffff');
    }
  }

  /**
   * Dibuja edificios / escenarios icónicos de cada mapa.
   */
  function drawLandmark(ctx, lm, tick) {
    const { x, y, kind } = lm;
    ctx.save();

    if (kind === 'dominos') {
      // Edificio Domino's Pizza Osorno
      px(ctx, x, y, 136, 78, '#f0e7dc');
      px(ctx, x, y, 136, 20, '#006491'); // techo azul Domino's
      px(ctx, x, y + 18, 136, 5, '#e31837'); // franja roja Domino's
      // Cartel iluminado DOMINO'S
      px(ctx, x + 16, y + 3, 104, 13, '#0b2d4a');
      // Ficha de dominó pixel art
      px(ctx, x + 21, y + 5, 8, 8, '#e31837');
      px(ctx, x + 29, y + 5, 8, 8, '#0078ae');
      px(ctx, x + 24, y + 8, 2, 2, '#fff');
      px(ctx, x + 31, y + 6, 2, 2, '#fff');
      px(ctx, x + 34, y + 10, 2, 2, '#fff');
      ctx.fillStyle = '#ffffff';
      ctx.font = 'bold 9px Fredoka, sans-serif';
      ctx.fillText("DOMINO'S", x + 43, y + 12);
      // Ventanas cálidas
      px(ctx, x + 12, y + 32, 38, 26, '#ffd27d');
      px(ctx, x + 15, y + 35, 32, 20, '#ffe8aa');
      px(ctx, x + 86, y + 32, 38, 26, '#ffd27d');
      px(ctx, x + 89, y + 35, 32, 20, '#ffe8aa');
      // Puerta
      px(ctx, x + 58, y + 40, 20, 38, '#5a3a29');
      px(ctx, x + 61, y + 43, 14, 18, '#a8e4ff');
      px(ctx, x + 73, y + 58, 2, 4, '#ffd166');
      // Mesita afuera con caja de pizza
      px(ctx, x + 16, y + 86, 36, 20, '#8d5524');
      px(ctx, x + 25, y + 89, 16, 12, '#fff5e6');
      px(ctx, x + 28, y + 92, 10, 6, '#e31837');
      // Sillas
      px(ctx, x + 8, y + 90, 6, 12, '#c84b31');
      px(ctx, x + 54, y + 90, 6, 12, '#c84b31');
    } else if (kind === 'bus_stop') {
      // Paradero y Bus de Osorno
      px(ctx, x, y, 74, 34, '#2a6fdb');
      px(ctx, x + 3, y + 3, 68, 26, '#488ff7');
      px(ctx, x + 8, y + 7, 14, 11, '#d7f3ff');
      px(ctx, x + 26, y + 7, 14, 11, '#d7f3ff');
      px(ctx, x + 44, y + 7, 18, 11, '#d7f3ff');
      px(ctx, x + 10, y + 30, 12, 8, '#1e1c26');
      px(ctx, x + 50, y + 30, 12, 8, '#1e1c26');
      px(ctx, x + 66, y + 20, 6, 5, '#ffe66d');
      ctx.fillStyle = '#fff';
      ctx.font = 'bold 7px sans-serif';
      ctx.fillText('BUS', x + 26, y + 27);
    } else if (kind === 'beach_blanket') {
      // Manta en la playa + fogatita suave
      px(ctx, x, y, 64, 42, '#c94c6d');
      px(ctx, x + 4, y + 4, 56, 34, '#f28482');
      px(ctx, x + 4, y + 14, 56, 6, '#f6bd60');
      px(ctx, x + 4, y + 26, 56, 6, '#f6bd60');
      // Almohaditas
      px(ctx, x + 10, y + 7, 16, 8, '#fff8f0');
      px(ctx, x + 36, y + 7, 16, 8, '#fff8f0');
    } else if (kind === 'university') {
      // Facultad de Fonoaudiología
      px(ctx, x, y, 168, 86, '#dfd5c9');
      px(ctx, x - 4, y, 176, 18, '#4a3d6b');
      px(ctx, x + 10, y + 3, 148, 12, '#2d2347');
      ctx.fillStyle = '#ffd166';
      ctx.font = 'bold 9px Fredoka, sans-serif';
      ctx.textAlign = 'center';
      ctx.fillText('FONOAUDIOLOGÍA', x + 84, y + 12);
      ctx.textAlign = 'left';
      // Columnas y ventanas
      for (let i = 0; i < 4; i++) {
        px(ctx, x + 14 + i * 38, y + 28, 22, 22, '#9fd8f5');
        px(ctx, x + 14 + i * 38, y + 38, 22, 2, '#5e507a');
      }
      // Puerta principal + escaleras
      px(ctx, x + 68, y + 54, 32, 32, '#6b4532');
      px(ctx, x + 58, y + 86, 52, 8, '#b8aea2');
    } else if (kind === 'bench_rain') {
      // Banca sureña con paraguas
      px(ctx, x, y, 56, 18, '#7f4f24');
      px(ctx, x, y + 12, 56, 4, '#582f0e');
      px(ctx, x + 4, y + 16, 5, 10, '#3d2516');
      px(ctx, x + 47, y + 16, 5, 10, '#3d2516');
      // Paraguas rojo
      ctx.fillStyle = '#e63946';
      ctx.beginPath();
      ctx.arc(x + 28, y - 6, 16, Math.PI, 0);
      ctx.fill();
      px(ctx, x + 27, y - 6, 2, 16, '#444');
    } else if (kind === 'bmth_stage') {
      // Escenario Bring Me The Horizon
      px(ctx, x, y, 220, 96, '#141022');
      px(ctx, x + 4, y + 4, 212, 88, '#1e1633');
      // Estructura metálica
      px(ctx, x, y, 220, 12, '#342c4c');
      px(ctx, x, y, 10, 96, '#342c4c');
      px(ctx, x + 210, y, 10, 96, '#342c4c');
      // Parlantes gigantes vibrando
      const beat = Math.sin(tick * 0.25) > 0 ? 1 : 0;
      px(ctx, x + 14 - beat, y + 28, 28 + beat * 2, 52, '#2a223d');
      px(ctx, x + 178 - beat, y + 28, 28 + beat * 2, 52, '#2a223d');
      px(ctx, x + 20, y + 36, 16, 16, '#120d1d');
      px(ctx, x + 20, y + 58, 16, 16, '#120d1d');
      px(ctx, x + 184, y + 36, 16, 16, '#120d1d');
      px(ctx, x + 184, y + 58, 16, 16, '#120d1d');
      // Cartel neón BMTH
      const neon = Math.sin(tick * 0.16) > 0 ? '#ff2e63' : '#ff6b9d';
      ctx.fillStyle = neon;
      ctx.font = 'bold 18px "Press Start 2P", monospace';
      ctx.textAlign = 'center';
      ctx.fillText('BMTH', x + 110, y + 44);
      ctx.font = 'bold 8px Fredoka, sans-serif';
      ctx.fillStyle = '#e8d8ff';
      ctx.fillText('BRING ME THE HORIZON • LIVE', x + 110, y + 60);
      ctx.textAlign = 'left';
      // Haces de luces animadas
      ctx.globalAlpha = 0.22;
      const sway = Math.sin(tick * 0.08) * 35;
      ctx.fillStyle = '#ff2e63';
      ctx.beginPath();
      ctx.moveTo(x + 40, y + 12);
      ctx.lineTo(x + 10 + sway, y + 140);
      ctx.lineTo(x + 85 + sway, y + 140);
      ctx.fill();
      ctx.fillStyle = '#a64dff';
      ctx.beginPath();
      ctx.moveTo(x + 180, y + 12);
      ctx.lineTo(x + 135 - sway, y + 140);
      ctx.lineTo(x + 210 - sway, y + 140);
      ctx.fill();
      ctx.globalAlpha = 1;
      // Público saltando en pixel art
      for (let i = 0; i < 11; i++) {
        const jump = Math.abs(Math.sin(tick * 0.2 + i * 1.1)) * 5;
        const cx = x + 18 + i * 18;
        const cy = y + 108 - jump;
        px(ctx, cx, cy, 8, 8, i % 2 === 0 ? '#2b2240' : '#3a2d57');
        px(ctx, cx + 1, cy - 5, 6, 5, '#e5b89c');
      }
    } else if (kind === 'oasis_stage') {
      // Estadio de OASIS
      px(ctx, x, y, 216, 98, '#162447');
      px(ctx, x + 4, y + 4, 208, 90, '#1f3461');
      // Borde luminoso celeste/blanco
      px(ctx, x, y, 216, 12, '#6bd3ff');
      // Cartel estilo caja negra y blanca icónica de OASIS
      px(ctx, x + 52, y + 20, 112, 34, '#0c0d12');
      ctx.strokeStyle = '#ffffff';
      ctx.lineWidth = 2;
      ctx.strokeRect(x + 54, y + 22, 108, 30);
      ctx.fillStyle = '#ffffff';
      ctx.font = 'bold 17px "Press Start 2P", monospace';
      ctx.textAlign = 'center';
      ctx.fillText('oasis', x + 108, y + 44);
      ctx.font = 'bold 8px Fredoka, sans-serif';
      ctx.fillStyle = '#ffd166';
      ctx.fillText('LIVE FOREVER • TOUR', x + 108, y + 68);
      ctx.textAlign = 'left';
      // Haces celestes y dorados
      ctx.globalAlpha = 0.22;
      const sway = Math.sin(tick * 0.06) * 28;
      ctx.fillStyle = '#6bd3ff';
      ctx.beginPath();
      ctx.moveTo(x + 42, y + 12);
      ctx.lineTo(x + 15 + sway, y + 135);
      ctx.lineTo(x + 90 + sway, y + 135);
      ctx.fill();
      ctx.fillStyle = '#ffd166';
      ctx.beginPath();
      ctx.moveTo(x + 174, y + 12);
      ctx.lineTo(x + 125 - sway, y + 135);
      ctx.lineTo(x + 205 - sway, y + 135);
      ctx.fill();
      ctx.globalAlpha = 1;
      // Público con brazos arriba
      for (let i = 0; i < 10; i++) {
        const wave = Math.abs(Math.sin(tick * 0.14 + i * 0.8)) * 4;
        const cx = x + 18 + i * 19;
        const cy = y + 108 - wave;
        px(ctx, cx, cy, 8, 8, i % 2 === 0 ? '#2b4c7e' : '#3d5a80');
        px(ctx, cx + 1, cy - 5, 6, 5, '#efc1a2');
      }
    } else if (kind === 'raft') {
      // Balsa amarilla de Rafting sobre el río
      const bob = Math.sin(tick * 0.12) * 2.5;
      px(ctx, x, y + bob, 68, 36, '#f4b400');
      px(ctx, x + 6, y + 6 + bob, 56, 24, '#ffd54f');
      px(ctx, x + 12, y + 10 + bob, 44, 16, '#2b6cb0');
      // Remos
      px(ctx, x + 14, y - 6 + bob, 4, 48, '#7f4f24');
      px(ctx, x + 48, y - 6 + bob, 4, 48, '#7f4f24');
      px(ctx, x + 12, y - 8 + bob, 8, 6, '#e63946');
      px(ctx, x + 46, y + 38 + bob, 8, 6, '#e63946');
    } else if (kind === 'house_small') {
      // Casita acogedora
      px(ctx, x, y + 16, 76, 48, '#f1dfc8');
      px(ctx, x - 6, y, 88, 22, lm.roofColor || '#b5465a');
      px(ctx, x + 10, y + 28, 18, 16, '#ffe599');
      px(ctx, x + 48, y + 28, 18, 16, '#ffe599');
      px(ctx, x + 31, y + 36, 14, 28, '#6f452d');
      if (lm.label) {
        ctx.fillStyle = '#fff';
        ctx.font = 'bold 8px Fredoka, sans-serif';
        ctx.textAlign = 'center';
        ctx.fillText(lm.label, x + 38, y + 14);
        ctx.textAlign = 'left';
      }
    } else if (kind === 'cabin_interior') {
      // Gran Cabañita abierta de madera en Osorno (Año 5)
      // Suelo de madera cálida
      px(ctx, x, y, 352, 224, '#9c6644');
      for (let ry = 0; ry < 224; ry += 16) {
        px(ctx, x, y + ry, 352, 2, '#7f4f24');
      }
      // Paredes de troncos (con entrada abajo al centro)
      px(ctx, x, y, 352, 28, '#582f0e');
      px(ctx, x, y, 16, 224, '#582f0e');
      px(ctx, x + 336, y, 16, 224, '#582f0e');
      px(ctx, x, y + 208, 134, 16, '#582f0e');
      px(ctx, x + 218, y + 208, 134, 16, '#582f0e');

      // Guirnalda de luces navideñas en la pared superior
      const lightCols = ['#ff5c8a', '#ffd166', '#5ce1e6', '#8aff80'];
      for (let i = 0; i < 14; i++) {
        const lx = x + 26 + i * 23;
        const col = lightCols[(i + Math.floor(tick / 16)) % lightCols.length];
        px(ctx, lx, y + 20, 5, 5, col);
      }

      // Letrero "NUESTRA CABAÑITA • OSORNO"
      px(ctx, x + 98, y + 4, 156, 14, '#3a1f0b');
      ctx.fillStyle = '#ffe599';
      ctx.font = 'bold 8px Fredoka, sans-serif';
      ctx.textAlign = 'center';
      ctx.fillText('NUESTRA CABAÑITA • OSORNO', x + 176, y + 14);
      ctx.textAlign = 'left';

      // Chimenea con fuego animado (pared norte izquierda)
      px(ctx, x + 34, y + 18, 54, 42, '#6c757d');
      px(ctx, x + 42, y + 32, 38, 28, '#212529');
      const fH = 14 + Math.sin(tick * 0.25) * 4;
      px(ctx, x + 49, y + 58 - fH, 24, fH, '#f77f00');
      px(ctx, x + 54, y + 58 - fH * 0.7, 14, fH * 0.7, '#fcbf49');

      // Alfombra cálida central
      px(ctx, x + 110, y + 84, 132, 80, '#b53852');
      px(ctx, x + 118, y + 92, 116, 64, '#d95d77');
      px(ctx, x + 126, y + 100, 100, 48, '#f4a261');

      // Sillón cómodo frente a la alfombra
      px(ctx, x + 124, y + 52, 84, 26, '#3d5a80');
      px(ctx, x + 130, y + 58, 72, 16, '#5c7fa3');

      // Escritorio con birrete/diploma (esquina derecha)
      px(ctx, x + 256, y + 40, 64, 30, '#6f452d');
      px(ctx, x + 266, y + 46, 22, 16, '#fff8ee'); // diploma
      px(ctx, x + 294, y + 48, 16, 12, '#1d1e2c'); // birrete

      // Cajas de mudanza (esquina izquierda abajo)
      px(ctx, x + 28, y + 142, 32, 26, '#d4a373');
      px(ctx, x + 28, y + 152, 32, 3, '#a98467');
      px(ctx, x + 64, y + 150, 26, 22, '#e6ccb2');
    }

    ctx.restore();
  }

  return {
    drawMelly,
    drawNico,
    drawPortrait,
    drawTitleAvatars,
    drawMemoryOrb,
    drawPortal,
    drawTree,
    drawLandmark
  };
})();
