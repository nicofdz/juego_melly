/**
 * Dibujador Pixel Art 16-bit (estilo Stardew Valley / SNES) para Melly, Nico,
 * edificios, árboles, faroles, portales y recuerdos con íconos 100% pixel art (sin emojis).
 */
window.Sprites = (function () {
  function px(ctx, x, y, w, h, color) {
    ctx.fillStyle = color;
    ctx.fillRect(Math.round(x), Math.round(y), Math.round(w), Math.round(h));
  }

  /**
   * Dibuja a Melly: contorno oscuro 16-bit, pelo largo negro con brillo índigo y chasquilla,
   * polerón rosado con capucha/cordones y zapatillas claras.
   */
  function drawMelly(ctx, x, y, dir = 'down', walkFrame = 0, scale = 1) {
    ctx.save();
    ctx.translate(Math.round(x), Math.round(y));
    ctx.scale(scale, scale);

    const bob = walkFrame % 2 === 1 ? -1 : 0;
    const stepL = walkFrame === 1 ? -2 : walkFrame === 3 ? 2 : 0;
    const stepR = -stepL;
    const outline = '#1b1226';

    // Sombra suave en el suelo
    ctx.fillStyle = 'rgba(12, 8, 22, 0.34)';
    ctx.beginPath();
    ctx.ellipse(0, 1, 10, 4, 0, 0, Math.PI * 2);
    ctx.fill();

    // Pelo largo trasero (contorno + relleno + brillo)
    if (dir === 'down') {
      px(ctx, -10, -26 + bob, 20, 19, outline);
      px(ctx, -9, -25 + bob, 18, 17, '#191424');
      px(ctx, -8, -12 + bob, 4, 5, '#251e36');
      px(ctx, 4, -12 + bob, 4, 5, '#251e36');
    } else if (dir === 'left') {
      px(ctx, -5, -26 + bob, 15, 20, outline);
      px(ctx, -4, -25 + bob, 13, 18, '#191424');
      px(ctx, 2, -19 + bob, 6, 11, '#261f38');
    } else if (dir === 'right') {
      px(ctx, -10, -26 + bob, 15, 20, outline);
      px(ctx, -9, -25 + bob, 13, 18, '#191424');
      px(ctx, -8, -19 + bob, 6, 11, '#261f38');
    }

    // Piernas (jeans oscuros) y zapatillas con contorno
    px(ctx, -6, -8 + Math.min(0, stepL), 6, 8, outline);
    px(ctx, 0, -8 + Math.min(0, stepR), 6, 8, outline);
    px(ctx, -5, -7 + Math.min(0, stepL), 4, 5, '#353e5e');
    px(ctx, 1, -7 + Math.min(0, stepR), 4, 5, '#353e5e');
    px(ctx, -5, -2 + Math.min(0, stepL), 4, 2, '#f8f2fa');
    px(ctx, 1, -2 + Math.min(0, stepR), 4, 2, '#f8f2fa');

    // Polerón rosado sombreado con contorno
    px(ctx, -8, -17 + bob, 16, 11, outline);
    px(ctx, -7, -16 + bob, 14, 9, '#d94d78');
    px(ctx, -6, -16 + bob, 12, 7, '#f27298');
    px(ctx, -5, -15 + bob, 10, 2, '#ff9bb8'); // luz hombro
    // Cordones blancos del polerón
    px(ctx, -2, -15 + bob, 1, 4, '#fff2f6');
    px(ctx, 1, -15 + bob, 1, 4, '#fff2f6');
    // Brazos animados
    px(ctx, -10, -16 + bob + Math.round(stepR * 0.4), 4, 9, outline);
    px(ctx, 6, -16 + bob + Math.round(stepL * 0.4), 4, 9, outline);
    px(ctx, -9, -15 + bob + Math.round(stepR * 0.4), 2, 6, '#e65b86');
    px(ctx, 7, -15 + bob + Math.round(stepL * 0.4), 2, 6, '#e65b86');
    px(ctx, -9, -9 + bob + Math.round(stepR * 0.4), 2, 2, '#f9d2ba');
    px(ctx, 7, -9 + bob + Math.round(stepL * 0.4), 2, 2, '#f9d2ba');

    // Cabeza con contorno
    px(ctx, -8, -29 + bob, 16, 13, outline);
    px(ctx, -7, -28 + bob, 14, 11, '#f9d2ba');
    px(ctx, -6, -18 + bob, 12, 1, '#e8b599'); // sombra mentón

    if (dir === 'up') {
      px(ctx, -10, -31 + bob, 20, 24, outline);
      px(ctx, -9, -30 + bob, 18, 22, '#181322');
      px(ctx, -7, -29 + bob, 14, 18, '#251e36');
      px(ctx, -5, -27 + bob, 3, 10, '#3a3054'); // brillo pelo negro
      px(ctx, 2, -26 + bob, 2, 8, '#3a3054');
    } else if (dir === 'down') {
      // Ojos expresivos + rubor + sonrisa
      px(ctx, -4, -22 + bob, 2, 3, '#1e1428');
      px(ctx, 2, -22 + bob, 2, 3, '#1e1428');
      px(ctx, -4, -22 + bob, 1, 1, '#ffffff');
      px(ctx, 2, -22 + bob, 1, 1, '#ffffff');
      px(ctx, -6, -19 + bob, 2, 1, '#ff9aa8');
      px(ctx, 4, -19 + bob, 2, 1, '#ff9aa8');
      px(ctx, -1, -19 + bob, 2, 1, '#c96b78');

      // Pelo superior + CHASQUILLA negra bien definida
      px(ctx, -9, -31 + bob, 18, 7, outline);
      px(ctx, -8, -30 + bob, 16, 5, '#191424');
      px(ctx, -6, -29 + bob, 12, 2, '#352c4d'); // brillo corona
      // Chasquilla con mechones
      px(ctx, -6, -26 + bob, 12, 3, '#191424');
      px(ctx, -5, -23 + bob, 2, 1, '#191424');
      px(ctx, -1, -23 + bob, 3, 1, '#191424');
      px(ctx, 3, -23 + bob, 2, 1, '#191424');
      // Mechones laterales largos
      px(ctx, -8, -25 + bob, 2, 13, '#191424');
      px(ctx, 6, -25 + bob, 2, 13, '#191424');
    } else if (dir === 'left') {
      px(ctx, -5, -22 + bob, 2, 3, '#1e1428');
      px(ctx, -5, -22 + bob, 1, 1, '#ffffff');
      px(ctx, -6, -19 + bob, 2, 1, '#ff9aa8');
      px(ctx, -9, -31 + bob, 18, 7, outline);
      px(ctx, -8, -30 + bob, 16, 5, '#191424');
      px(ctx, -5, -29 + bob, 9, 2, '#352c4d');
      px(ctx, -8, -26 + bob, 5, 3, '#191424'); // chasquilla perfil
      px(ctx, -1, -26 + bob, 9, 17, '#1d172a');
    } else if (dir === 'right') {
      px(ctx, 3, -22 + bob, 2, 3, '#1e1428');
      px(ctx, 4, -22 + bob, 1, 1, '#ffffff');
      px(ctx, 4, -19 + bob, 2, 1, '#ff9aa8');
      px(ctx, -9, -31 + bob, 18, 7, outline);
      px(ctx, -8, -30 + bob, 16, 5, '#191424');
      px(ctx, -4, -29 + bob, 9, 2, '#352c4d');
      px(ctx, 3, -26 + bob, 5, 3, '#191424'); // chasquilla perfil
      px(ctx, -8, -26 + bob, 9, 17, '#1d172a');
    }

    ctx.restore();
  }

  /**
   * Dibuja a Nico: pelo corto castaño con MULLET bien marcado, chaqueta azul petróleo y polera blanca.
   */
  function drawNico(ctx, x, y, dir = 'down', animTick = 0, scale = 1) {
    ctx.save();
    ctx.translate(Math.round(x), Math.round(y));
    ctx.scale(scale, scale);

    const bob = Math.sin(animTick * 0.07) > 0.5 ? -1 : 0;
    const outline = '#1b1226';

    // Sombra suave
    ctx.fillStyle = 'rgba(12, 8, 22, 0.34)';
    ctx.beginPath();
    ctx.ellipse(0, 1, 10, 4, 0, 0, Math.PI * 2);
    ctx.fill();

    // Parte trasera del MULLET castaño
    if (dir === 'down') {
      px(ctx, -9, -23 + bob, 18, 11, outline);
      px(ctx, -8, -22 + bob, 16, 9, '#5e3c23');
      px(ctx, -9, -18 + bob, 3, 5, '#4c2f1a');
      px(ctx, 6, -18 + bob, 3, 5, '#4c2f1a');
    } else if (dir === 'left') {
      px(ctx, 1, -25 + bob, 9, 14, outline);
      px(ctx, 2, -24 + bob, 7, 12, '#5e3c23');
      px(ctx, 5, -15 + bob, 5, 4, '#4c2f1a');
    } else if (dir === 'right') {
      px(ctx, -10, -25 + bob, 9, 14, outline);
      px(ctx, -9, -24 + bob, 7, 12, '#5e3c23');
      px(ctx, -10, -15 + bob, 5, 4, '#4c2f1a');
    }

    // Piernas y zapatillas
    px(ctx, -6, -8, 6, 8, outline);
    px(ctx, 0, -8, 6, 8, outline);
    px(ctx, -5, -7, 4, 5, '#2b344a');
    px(ctx, 1, -7, 4, 5, '#2b344a');
    px(ctx, -5, -2, 4, 2, '#e2e8f0');
    px(ctx, 1, -2, 4, 2, '#e2e8f0');

    // Chaqueta azul petróleo + polera blanca
    px(ctx, -8, -18 + bob, 16, 12, outline);
    px(ctx, -7, -17 + bob, 14, 10, '#275470');
    px(ctx, -6, -17 + bob, 12, 3, '#387094'); // brillo hombro
    px(ctx, -2, -17 + bob, 4, 9, '#f1f5f9'); // polera
    px(ctx, -10, -17 + bob, 4, 10, outline);
    px(ctx, 6, -17 + bob, 4, 10, outline);
    px(ctx, -9, -16 + bob, 2, 7, '#224961');
    px(ctx, 7, -16 + bob, 2, 7, '#224961');
    px(ctx, -9, -9 + bob, 2, 2, '#f4c7a7');
    px(ctx, 7, -9 + bob, 2, 2, '#f4c7a7');

    // Cabeza
    px(ctx, -8, -30 + bob, 16, 13, outline);
    px(ctx, -7, -29 + bob, 14, 11, '#f4c7a7');
    px(ctx, -6, -19 + bob, 12, 1, '#dfa886');

    if (dir === 'up') {
      px(ctx, -9, -32 + bob, 18, 19, outline);
      px(ctx, -7, -31 + bob, 14, 9, '#734b2e');
      px(ctx, -5, -30 + bob, 10, 3, '#8c5d3b');
      px(ctx, -8, -22 + bob, 16, 8, '#5e3c23');
      px(ctx, -6, -15 + bob, 12, 3, '#4c2f1a');
    } else if (dir === 'down') {
      px(ctx, -4, -23 + bob, 2, 3, '#1c1824');
      px(ctx, 2, -23 + bob, 2, 3, '#1c1824');
      px(ctx, -4, -23 + bob, 1, 1, '#ffffff');
      px(ctx, 2, -23 + bob, 1, 1, '#ffffff');
      px(ctx, -2, -20 + bob, 4, 1, '#b56a5b');

      // Pelo corto castaño arriba con flequillo texturizado
      px(ctx, -8, -32 + bob, 16, 7, outline);
      px(ctx, -7, -31 + bob, 14, 5, '#6e472c');
      px(ctx, -5, -30 + bob, 10, 2, '#8d5f3d'); // brillo castaño
      px(ctx, -6, -27 + bob, 4, 2, '#5e3c23');
      px(ctx, 2, -27 + bob, 4, 2, '#5e3c23');
    } else if (dir === 'left') {
      px(ctx, -5, -23 + bob, 2, 3, '#1c1824');
      px(ctx, -5, -23 + bob, 1, 1, '#ffffff');
      px(ctx, -8, -32 + bob, 16, 7, outline);
      px(ctx, -7, -31 + bob, 14, 5, '#6e472c');
      px(ctx, -5, -30 + bob, 8, 2, '#8d5f3d');
      px(ctx, -7, -27 + bob, 4, 2, '#5e3c23');
    } else if (dir === 'right') {
      px(ctx, 3, -23 + bob, 2, 3, '#1c1824');
      px(ctx, 4, -23 + bob, 1, 1, '#ffffff');
      px(ctx, -8, -32 + bob, 16, 7, outline);
      px(ctx, -7, -31 + bob, 14, 5, '#6e472c');
      px(ctx, -3, -30 + bob, 8, 2, '#8d5f3d');
      px(ctx, 3, -27 + bob, 4, 2, '#5e3c23');
    }

    ctx.restore();
  }

  function drawPortrait(canvas, who) {
    const ctx = canvas.getContext('2d');
    ctx.imageSmoothingEnabled = false;
    ctx.clearRect(0, 0, canvas.width, canvas.height);
    const grad = ctx.createLinearGradient(0, 0, 0, canvas.height);
    if (who === 'Nico') {
      grad.addColorStop(0, '#2a4a6e');
      grad.addColorStop(1, '#18243d');
    } else if (who === 'Pizzero') {
      grad.addColorStop(0, '#006491');
      grad.addColorStop(1, '#0b2540');
    } else {
      grad.addColorStop(0, '#73294d');
      grad.addColorStop(1, '#36162b');
    }
    ctx.fillStyle = grad;
    ctx.fillRect(0, 0, canvas.width, canvas.height);
    px(ctx, 6, 8, 2, 2, 'rgba(255,240,180,0.5)');
    px(ctx, 46, 12, 2, 2, 'rgba(255,240,180,0.5)');

    if (who === 'Nico') {
      drawNico(ctx, 28, 63, 'down', 0, 1.8);
    } else if (who === 'Pizzero') {
      ctx.save();
      ctx.translate(28, 63);
      ctx.scale(1.8, 1.8);
      drawPizzero(ctx, 0, 0, 0);
      ctx.restore();
    } else {
      drawMelly(ctx, 28, 63, 'down', 0, 1.8);
    }
  }

  function drawTitleAvatars(canvas, tick) {
    const ctx = canvas.getContext('2d');
    ctx.imageSmoothingEnabled = false;
    ctx.clearRect(0, 0, canvas.width, canvas.height);
    drawMelly(ctx, 52, 62, 'right', Math.floor(tick / 18) % 2, 1.85);
    drawNico(ctx, 108, 62, 'left', tick, 1.85);

    const hy = 22 + Math.sin(tick * 0.09) * 3;
    window.PixelIcons.drawOnCanvas(ctx, 'heart', 80, hy, 1.5);
  }

  /**
   * Punto de recuerdo brillante: medallón pixel art + ícono 12x12 pixel art (cero emojis).
   */
  function drawMemoryOrb(ctx, x, y, tick, collected, iconKey) {
    const floatY = Math.sin(tick * 0.08 + x * 0.05) * 3;
    const cy = Math.round(y - 9 + floatY);

    ctx.save();
    // Sombra/halo en el suelo
    ctx.fillStyle = collected ? 'rgba(122, 229, 130, 0.24)' : 'rgba(255, 209, 102, 0.34)';
    ctx.beginPath();
    ctx.ellipse(x, y + 6, 13 + Math.sin(tick * 0.1) * 1.5, 5, 0, 0, Math.PI * 2);
    ctx.fill();

    // Resplandor radial cálido
    const grad = ctx.createRadialGradient(x, cy, 3, x, cy, 20);
    if (collected) {
      grad.addColorStop(0, 'rgba(140, 245, 165, 0.55)');
      grad.addColorStop(1, 'rgba(122, 229, 130, 0)');
    } else {
      grad.addColorStop(0, 'rgba(255, 232, 135, 0.75)');
      grad.addColorStop(0.55, 'rgba(255, 112, 148, 0.35)');
      grad.addColorStop(1, 'rgba(255, 112, 148, 0)');
    }
    ctx.fillStyle = grad;
    ctx.beginPath();
    ctx.arc(x, cy, 20, 0, Math.PI * 2);
    ctx.fill();

    // Medallón pixel art octogonal
    const borderCol = collected ? '#7ae582' : '#ffd166';
    const bgCol = collected ? '#1c3b2c' : '#25173d';
    px(ctx, x - 11, cy - 11, 22, 22, '#160f24');
    px(ctx, x - 10, cy - 10, 20, 20, borderCol);
    px(ctx, x - 8, cy - 8, 16, 16, bgCol);

    // Ícono pixel art dentro del medallón
    window.PixelIcons.drawOnCanvas(ctx, iconKey || 'star', x, cy, 1.25);

    // Chispitas pixel art orbitando si aún no se recolecta
    if (!collected) {
      const sp = Math.floor(tick / 12) % 4;
      const sx = sp % 2 === 0 ? x - 14 : x + 12;
      const sy = sp < 2 ? cy - 13 : cy + 9;
      px(ctx, sx, sy, 2, 2, '#fff7cc');
    } else {
      // Badge verde pixel art con check
      px(ctx, x + 5, cy - 14, 10, 10, '#160f24');
      px(ctx, x + 6, cy - 13, 8, 8, '#239b56');
      px(ctx, x + 7, cy - 9, 2, 2, '#ffffff');
      px(ctx, x + 9, cy - 8, 1, 2, '#ffffff');
      px(ctx, x + 10, cy - 10, 2, 2, '#ffffff');
      px(ctx, x + 11, cy - 12, 2, 2, '#ffffff');
    }

    ctx.restore();
  }

  /**
   * Portal pixel art con columnas, vórtice animado y candado pixel art (sin emojis).
   */
  function drawPortal(ctx, x, y, tick, unlocked, targetYear) {
    ctx.save();
    // Sombra base
    ctx.fillStyle = 'rgba(0, 0, 0, 0.35)';
    ctx.beginPath();
    ctx.ellipse(x, y + 6, 22, 7, 0, 0, Math.PI * 2);
    ctx.fill();

    // Arco exterior con contorno y relieve
    px(ctx, x - 20, y - 34, 40, 40, '#171026');
    px(ctx, x - 18, y - 32, 36, 36, unlocked ? '#d9a441' : '#4a425e');
    px(ctx, x - 16, y - 30, 32, 34, unlocked ? '#ffd166' : '#655c7d');
    px(ctx, x - 13, y - 27, 26, 31, unlocked ? '#1e1038' : '#241e33');

    if (unlocked) {
      // Vórtice pixel art por anillos
      const phase = Math.floor(tick / 6) % 3;
      const cols = ['#7b2cbf', '#ff6b8b', '#ffd166'];
      px(ctx, x - 11, y - 25, 22, 27, cols[phase % 3]);
      px(ctx, x - 8, y - 21, 16, 19, cols[(phase + 1) % 3]);
      px(ctx, x - 4, y - 16, 8, 10, '#fff7cc');

      // Cartelito pixel art encima
      const tagY = Math.round(y - 48 + Math.sin(tick * 0.1) * 2);
      px(ctx, x - 26, tagY, 52, 13, '#171026');
      px(ctx, x - 25, tagY + 1, 50, 11, '#2b1b4a');
      ctx.fillStyle = '#ffd166';
      ctx.font = 'bold 8px Fredoka, sans-serif';
      ctx.textAlign = 'center';
      ctx.fillText(`ANO ${targetYear} >`, x, tagY + 9);
    } else {
      window.PixelIcons.drawOnCanvas(ctx, 'lock', x, y - 12, 1.35);
    }
    ctx.restore();
  }

  /**
   * Farol cálido pixel art con halo de luz nocturna.
   */
  function drawLamp(ctx, x, y, tick) {
    ctx.save();
    const flicker = 0.24 + Math.sin(tick * 0.11 + x) * 0.04;
    const glow = ctx.createRadialGradient(x, y - 24, 3, x, y - 24, 48);
    glow.addColorStop(0, `rgba(255, 220, 120, ${flicker + 0.18})`);
    glow.addColorStop(0.5, `rgba(255, 190, 90, ${flicker})`);
    glow.addColorStop(1, 'rgba(255, 190, 90, 0)');
    ctx.fillStyle = glow;
    ctx.beginPath();
    ctx.arc(x, y - 24, 48, 0, Math.PI * 2);
    ctx.fill();

    // Poste
    px(ctx, x - 3, y - 2, 6, 4, '#242938');
    px(ctx, x - 1, y - 26, 3, 25, '#3b4259');
    px(ctx, x - 4, y - 31, 9, 7, '#1b1f2b');
    px(ctx, x - 3, y - 30, 7, 5, '#ffe588');
    px(ctx, x - 2, y - 29, 5, 3, '#fff9db');
    px(ctx, x - 5, y - 33, 11, 2, '#242938');
    ctx.restore();
  }

  /**
   * Árboles 16-bit detallados (pino, otoño, nevado, Navidad/celebración).
   */
  function drawTree(ctx, x, y, type, tick) {
    ctx.save();
    // Sombra proyectada
    ctx.fillStyle = 'rgba(10, 8, 20, 0.30)';
    ctx.beginPath();
    ctx.ellipse(x + 2, y + 6, 16, 6, 0, 0, Math.PI * 2);
    ctx.fill();

    // Tronco con corteza sombreada
    px(ctx, x - 5, y - 5, 10, 12, '#1b1226');
    px(ctx, x - 4, y - 4, 8, 10, '#6e4226');
    px(ctx, x - 3, y - 4, 3, 9, '#8a5534');

    const palettes = {
      pine:      ['#154c33', '#1e6b47', '#2f8f5e'],
      snow:      ['#174a42', '#21695c', '#338a78'],
      autumn:    ['#8f3822', '#bf532c', '#e68c3a'],
      christmas: ['#144c32', '#1f7049', '#2f9662']
    };
    const pal = palettes[type] || palettes.pine;

    // 4 capas con contorno oscuro y luces pixel art
    const layers = [
      [-16, -15, 32, 11],
      [-13, -25, 26, 11],
      [-9, -34, 18, 10],
      [-5, -41, 10, 8]
    ];
    layers.forEach(([lx, ly, lw, lh], i) => {
      px(ctx, x + lx - 1, y + ly - 1, lw + 2, lh + 2, '#131d1b');
      px(ctx, x + lx, y + ly, lw, lh, pal[0]);
      px(ctx, x + lx + 2, y + ly, lw - 4, lh - 3, pal[1]);
      px(ctx, x + lx + 3, y + ly + 1, Math.max(4, lw - 10), 3, pal[2]);
    });

    if (type === 'snow') {
      px(ctx, x - 13, y - 15, 26, 3, '#e6f2ff');
      px(ctx, x - 10, y - 25, 20, 3, '#eff7ff');
      px(ctx, x - 6, y - 34, 12, 3, '#ffffff');
      px(ctx, x - 3, y - 41, 6, 3, '#ffffff');
    }

    if (type === 'christmas') {
      // Estrella pixel art arriba
      const starCol = Math.sin(tick * 0.14) > 0 ? '#fff6a6' : '#ffd166';
      px(ctx, x - 1, y - 47, 2, 7, starCol);
      px(ctx, x - 4, y - 44, 8, 2, starCol);
      px(ctx, x - 2, y - 45, 4, 4, '#ffffff');

      // Guirnalda de lucecitas
      const colors = ['#ff5c8a', '#ffd166', '#5ce1e6', '#8aff80'];
      const pts = [
        [-10, -10], [0, -9], [8, -11],
        [-7, -20], [5, -21], [-2, -29], [3, -32]
      ];
      pts.forEach((p, idx) => {
        const col = colors[(idx + Math.floor(tick / 16)) % colors.length];
        px(ctx, x + p[0], y + p[1], 3, 3, col);
      });

      // Regalitos detallados
      px(ctx, x - 16, y, 10, 9, '#1b1226');
      px(ctx, x - 15, y + 1, 8, 7, '#e63946');
      px(ctx, x - 12, y + 1, 2, 7, '#ffd166');
      px(ctx, x - 15, y + 4, 8, 2, '#ffd166');

      px(ctx, x + 6, y + 1, 10, 8, '#1b1226');
      px(ctx, x + 7, y + 2, 8, 6, '#3a86ff');
      px(ctx, x + 10, y + 2, 2, 6, '#fff8ee');
    }
    ctx.restore();
  }

  /**
   * Edificios y elementos icónicos de cada año en pixel art 16-bit.
   */
  function drawLandmark(ctx, lm, tick) {
    const { x, y, kind } = lm;
    ctx.save();

    if (kind === 'dominos') {
      // Sombra proyectada del edificio
      ctx.fillStyle = 'rgba(0,0,0,0.28)';
      ctx.fillRect(x + 4, y + 76, 134, 8);

      // Fachada de ladrillo/estuco cálido con contorno
      px(ctx, x - 2, y - 2, 140, 82, '#1b1226');
      px(ctx, x, y, 136, 78, '#ede0d1');
      // Líneas sutiles de ladrillo
      for (let by = y + 26; by < y + 76; by += 6) {
        px(ctx, x + 2, by, 132, 1, '#dfd0be');
      }
      // Techo azul Domino's + franja roja
      px(ctx, x, y, 136, 20, '#005b85');
      px(ctx, x, y, 136, 4, '#0078ae');
      px(ctx, x, y + 18, 136, 5, '#e31837');

      // Cartel iluminado DOMINO'S + ficha dominó
      px(ctx, x + 12, y + 3, 112, 13, '#082238');
      px(ctx, x + 16, y + 5, 8, 8, '#e31837');
      px(ctx, x + 24, y + 5, 8, 8, '#0078ae');
      px(ctx, x + 19, y + 8, 2, 2, '#fff');
      px(ctx, x + 26, y + 6, 2, 2, '#fff');
      px(ctx, x + 29, y + 10, 2, 2, '#fff');
      ctx.fillStyle = '#ffffff';
      ctx.font = 'bold 9px "Press Start 2P", monospace';
      ctx.fillText("DOMINO'S", x + 38, y + 13);

      // Toldo a rayas rojo y blanco sobre ventanas
      for (let ax = 0; ax < 136; ax += 8) {
        px(ctx, x + ax, y + 23, 8, 6, (ax / 8) % 2 === 0 ? '#e31837' : '#fff8ee');
      }

      // Ventanas cálidas con reflejo y luz interior
      [x + 10, x + 86].forEach((wx) => {
        px(ctx, wx - 1, y + 33, 42, 28, '#2d2336');
        px(ctx, wx, y + 34, 40, 26, '#ffb85c');
        px(ctx, wx + 2, y + 36, 36, 22, '#ffe59e');
        px(ctx, wx + 5, y + 38, 6, 16, 'rgba(255,255,255,0.45)');
        // Silueta mesón interior
        px(ctx, wx + 2, y + 52, 36, 6, '#c4814b');
      });

      // Puerta con vidrio iluminado
      px(ctx, x + 56, y + 38, 24, 40, '#2d1c16');
      px(ctx, x + 58, y + 40, 20, 38, '#663c27');
      px(ctx, x + 61, y + 43, 14, 18, '#b5e8ff');
      px(ctx, x + 63, y + 45, 3, 12, '#e8f9ff');
      px(ctx, x + 74, y + 58, 2, 4, '#ffd166');

      // Luz cálida derramándose a la vereda
      const spill = ctx.createRadialGradient(x + 68, y + 82, 6, x + 68, y + 82, 62);
      spill.addColorStop(0, 'rgba(255, 215, 130, 0.34)');
      spill.addColorStop(1, 'rgba(255, 215, 130, 0)');
      ctx.fillStyle = spill;
      ctx.fillRect(x, y + 72, 136, 48);

      // Mesita exterior con mantel a cuadros + caja abierta con PIZZA pixel art + 2 bebidas
      px(ctx, x + 14, y + 85, 42, 24, '#1b1226');
      px(ctx, x + 15, y + 86, 40, 22, '#fff8ee');
      for (let mx = 0; mx < 40; mx += 8) {
        for (let my = 0; my < 22; my += 6) {
          if (((mx / 8) + (my / 6)) % 2 === 0) {
            px(ctx, x + 15 + mx, y + 86 + my, 8, 6, '#e63946');
          }
        }
      }
      // Caja de pizza abierta + pizza pixel art
      px(ctx, x + 23, y + 89, 18, 15, '#e8dcc8');
      px(ctx, x + 25, y + 91, 14, 11, '#f4c56a');
      px(ctx, x + 28, y + 93, 2, 2, '#d62828');
      px(ctx, x + 33, y + 95, 2, 2, '#d62828');
      px(ctx, x + 29, y + 98, 2, 2, '#d62828');
      // Dos vasitos de bebida
      px(ctx, x + 44, y + 90, 5, 6, '#3a86ff');
      px(ctx, x + 45, y + 89, 3, 2, '#fff');
      px(ctx, x + 44, y + 99, 5, 6, '#e63946');
      px(ctx, x + 45, y + 98, 3, 2, '#fff');
      // Sillas de madera
      px(ctx, x + 6, y + 90, 7, 14, '#7f4f24');
      px(ctx, x + 57, y + 90, 7, 14, '#7f4f24');
    } else if (kind === 'bus_stop') {
      // Cono de luz de los focos del bus
      ctx.fillStyle = 'rgba(255, 238, 150, 0.25)';
      ctx.beginPath();
      ctx.moveTo(x + 76, y + 18);
      ctx.lineTo(x + 116, y + 6);
      ctx.lineTo(x + 116, y + 36);
      ctx.lineTo(x + 76, y + 26);
      ctx.fill();

      // Bus detallado de Osorno
      px(ctx, x - 1, y - 1, 78, 38, '#1b1226');
      px(ctx, x, y, 76, 34, '#1f5ec4');
      px(ctx, x + 2, y + 2, 72, 26, '#3b82f6');
      px(ctx, x, y + 22, 76, 4, '#ffd166'); // franja amarilla
      // Ventanas con reflejo diagonal
      [7, 25, 43, 60].forEach((vx, idx) => {
        const vw = idx === 3 ? 12 : 14;
        px(ctx, x + vx, y + 6, vw, 12, '#1e3a5f');
        px(ctx, x + vx + 1, y + 7, vw - 2, 10, '#bfeaff');
        px(ctx, x + vx + 2, y + 8, 3, 7, '#eefaff');
      });
      // Ruedas con llanta
      [11, 53].forEach((rx) => {
        px(ctx, x + rx, y + 29, 13, 10, '#16161f');
        px(ctx, x + rx + 3, y + 31, 7, 6, '#94a3b8');
        px(ctx, x + rx + 5, y + 33, 3, 2, '#475569');
      });
      // Foco delantero
      px(ctx, x + 70, y + 21, 6, 5, '#fff3a1');
      // Letrero paradero al lado
      px(ctx, x - 16, y + 4, 3, 30, '#cbd5e1');
      px(ctx, x - 22, y - 4, 15, 11, '#1d4ed8');
      px(ctx, x - 20, y - 2, 11, 7, '#ffffff');
      px(ctx, x - 18, y, 7, 3, '#1d4ed8');
    } else if (kind === 'beach_blanket') {
      // Manta playera tejida con flecos + farolito cálido
      px(ctx, x - 2, y + 2, 68, 42, 'rgba(0,0,0,0.22)');
      px(ctx, x, y, 64, 42, '#b83d60');
      px(ctx, x + 3, y + 3, 58, 36, '#e86f7c');
      px(ctx, x + 3, y + 12, 58, 6, '#f6bd60');
      px(ctx, x + 3, y + 24, 58, 6, '#f6bd60');
      px(ctx, x + 3, y + 18, 58, 2, '#fff1d0');
      // Flecos laterales
      for (let fy = y + 3; fy < y + 39; fy += 5) {
        px(ctx, x - 3, fy, 3, 2, '#fff1d0');
        px(ctx, x + 64, fy, 3, 2, '#fff1d0');
      }
      // Almohadas
      px(ctx, x + 9, y + 5, 17, 9, '#fff8f0');
      px(ctx, x + 11, y + 7, 13, 5, '#f2e2d4');
      px(ctx, x + 37, y + 5, 17, 9, '#fff8f0');
      px(ctx, x + 39, y + 7, 13, 5, '#f2e2d4');
      // Farolito encendido al borde de la manta
      const lg = ctx.createRadialGradient(x + 74, y + 28, 2, x + 74, y + 28, 30);
      lg.addColorStop(0, 'rgba(255, 224, 130, 0.55)');
      lg.addColorStop(1, 'rgba(255, 224, 130, 0)');
      ctx.fillStyle = lg;
      ctx.beginPath();
      ctx.arc(x + 74, y + 28, 30, 0, Math.PI * 2);
      ctx.fill();
      px(ctx, x + 70, y + 22, 8, 10, '#2a2233');
      px(ctx, x + 72, y + 24, 4, 6, Math.sin(tick * 0.2) > 0 ? '#ffe66d' : '#ffb703');
    } else if (kind === 'university') {
      // Facultad de Fonoaudiología en ladrillo y piedra
      ctx.fillStyle = 'rgba(0,0,0,0.25)';
      ctx.fillRect(x + 4, y + 84, 166, 8);
      px(ctx, x - 2, y - 2, 172, 90, '#1b1226');
      px(ctx, x, y, 168, 86, '#dfd3c3');
      // Textura piedra/ladrillo
      for (let uy = y + 24; uy < y + 82; uy += 8) {
        px(ctx, x + 2, uy, 164, 1, '#cbbca9');
      }
      // Techo pizarra + cartel
      px(ctx, x - 5, y - 2, 178, 21, '#362b54');
      px(ctx, x - 3, y, 174, 4, '#54457d');
      px(ctx, x + 10, y + 3, 148, 13, '#1f1833');
      ctx.fillStyle = '#ffd166';
      ctx.font = 'bold 9px Fredoka, sans-serif';
      ctx.textAlign = 'center';
      ctx.fillText('FONOAUDIOLOGIA', x + 84, y + 13);
      ctx.textAlign = 'left';

      // Ventanas con marco y luz cálida
      for (let i = 0; i < 4; i++) {
        const vx = x + 13 + i * 39;
        px(ctx, vx - 1, y + 26, 26, 26, '#362b54');
        px(ctx, vx, y + 27, 24, 24, '#ffe194');
        px(ctx, vx + 2, y + 29, 20, 20, '#fff2c2');
        px(ctx, vx + 11, y + 27, 2, 24, '#362b54');
        px(ctx, vx, y + 38, 24, 2, '#362b54');
      }
      // Puerta doble + escalones de piedra
      px(ctx, x + 66, y + 54, 36, 32, '#2d1c16');
      px(ctx, x + 68, y + 56, 15, 30, '#704530');
      px(ctx, x + 85, y + 56, 15, 30, '#704530');
      px(ctx, x + 81, y + 70, 2, 3, '#ffd166');
      px(ctx, x + 86, y + 70, 2, 3, '#ffd166');
      px(ctx, x + 56, y + 86, 56, 5, '#c4b8aa');
      px(ctx, x + 52, y + 91, 64, 5, '#a89c8e');
    } else if (kind === 'bench_rain') {
      // Banca de madera detallada + paraguas rojo pixel art
      px(ctx, x + 2, y + 22, 54, 5, 'rgba(0,0,0,0.22)');
      px(ctx, x - 1, y - 1, 58, 19, '#1b1226');
      px(ctx, x, y, 56, 6, '#9c6644');
      px(ctx, x, y + 7, 56, 5, '#7f4f24');
      px(ctx, x, y + 13, 56, 4, '#6b3e1b');
      px(ctx, x + 4, y + 17, 5, 9, '#2b2d42');
      px(ctx, x + 47, y + 17, 5, 9, '#2b2d42');
      // Paraguas rojo con gajos
      px(ctx, x + 27, y - 8, 2, 18, '#334155');
      px(ctx, x + 13, y - 10, 30, 5, '#b91c1c');
      px(ctx, x + 16, y - 15, 24, 5, '#e63946');
      px(ctx, x + 20, y - 19, 16, 4, '#ff6b6b');
      px(ctx, x + 26, y - 21, 4, 2, '#e63946');
    } else if (kind === 'bmth_stage') {
      // Mega escenario Bring Me The Horizon
      px(ctx, x - 2, y - 2, 224, 100, '#0c0817');
      px(ctx, x, y, 220, 96, '#171129');
      // Torres de estructura truss
      px(ctx, x, y, 220, 12, '#342b4d');
      px(ctx, x, y, 12, 96, '#342b4d');
      px(ctx, x + 208, y, 12, 96, '#342b4d');
      for (let ty = y + 14; ty < y + 90; ty += 12) {
        px(ctx, x + 2, ty, 8, 2, '#514475');
        px(ctx, x + 210, ty, 8, 2, '#514475');
      }
      // Pantalla LED trasera con ecualizador animado
      px(ctx, x + 48, y + 16, 124, 58, '#0c0817');
      for (let b = 0; b < 12; b++) {
        const bh = 6 + Math.round(Math.abs(Math.sin(tick * 0.22 + b * 0.9)) * 18);
        px(ctx, x + 54 + b * 9, y + 72 - bh, 6, bh, b % 2 === 0 ? '#ff2e63' : '#9d4edd');
      }
      // Parlantes pulsantes con conos
      const beat = Math.sin(tick * 0.26) > 0 ? 1 : 0;
      [x + 15, x + 177].forEach((sx) => {
        px(ctx, sx - beat, y + 26, 28 + beat * 2, 56, '#27203b');
        px(ctx, sx + 5, y + 32, 18, 18, '#100c1c');
        px(ctx, sx + 9, y + 36, 10, 10, '#443963');
        px(ctx, sx + 5, y + 56, 18, 18, '#100c1c');
        px(ctx, sx + 9, y + 60, 10, 10, '#443963');
      });
      // Cartel neón BMTH
      const neon = Math.sin(tick * 0.16) > 0 ? '#ff2e63' : '#ff7597';
      ctx.fillStyle = neon;
      ctx.font = 'bold 17px "Press Start 2P", monospace';
      ctx.textAlign = 'center';
      ctx.fillText('BMTH', x + 110, y + 42);
      ctx.font = 'bold 8px Fredoka, sans-serif';
      ctx.fillStyle = '#f3e8ff';
      ctx.fillText('BRING ME THE HORIZON - LIVE', x + 110, y + 56);
      ctx.textAlign = 'left';

      // Haces de luces de concierto
      ctx.globalAlpha = 0.23;
      const sway = Math.sin(tick * 0.08) * 34;
      ctx.fillStyle = '#ff2e63';
      ctx.beginPath();
      ctx.moveTo(x + 42, y + 12);
      ctx.lineTo(x + 8 + sway, y + 148);
      ctx.lineTo(x + 86 + sway, y + 148);
      ctx.fill();
      ctx.fillStyle = '#9d4edd';
      ctx.beginPath();
      ctx.moveTo(x + 178, y + 12);
      ctx.lineTo(x + 134 - sway, y + 148);
      ctx.lineTo(x + 212 - sway, y + 148);
      ctx.fill();
      ctx.globalAlpha = 1;

      // Valla y público saltando con poleras variadas
      px(ctx, x + 8, y + 98, 204, 3, '#64748b');
      const shirts = ['#2b2240', '#7f1d1d', '#3b2d5c', '#1e293b', '#581c87'];
      for (let i = 0; i < 11; i++) {
        const jump = Math.round(Math.abs(Math.sin(tick * 0.2 + i * 1.1)) * 5);
        const cx = x + 18 + i * 18;
        const cy = y + 110 - jump;
        px(ctx, cx - 1, cy - 6, 10, 15, '#120d1f');
        px(ctx, cx, cy, 8, 8, shirts[i % shirts.length]);
        px(ctx, cx + 1, cy - 5, 6, 5, '#e8bc9f');
        px(ctx, cx + 1, cy - 6, 6, 2, i % 3 === 0 ? '#5c3b24' : '#181422');
      }
    } else if (kind === 'oasis_stage') {
      // Estadio OASIS con rig britpop y luces doradas/celestes
      px(ctx, x - 2, y - 2, 220, 102, '#0d1629');
      px(ctx, x, y, 216, 98, '#17294d');
      px(ctx, x, y, 216, 12, '#5bc0eb');
      px(ctx, x, y, 10, 98, '#2b4778');
      px(ctx, x + 206, y, 10, 98, '#2b4778');

      // Amplificadores laterales estilo estadio
      [x + 14, x + 174].forEach((ax) => {
        px(ctx, ax, y + 34, 28, 48, '#141720');
        px(ctx, ax + 3, y + 38, 22, 18, '#292e3d');
        px(ctx, ax + 3, y + 60, 22, 18, '#292e3d');
        px(ctx, ax + 4, y + 40, 20, 2, '#ffd166');
      });

      // Caja icónica negra y blanca de OASIS
      px(ctx, x + 52, y + 18, 112, 36, '#090a0f');
      ctx.strokeStyle = '#ffffff';
      ctx.lineWidth = 2;
      ctx.strokeRect(x + 54, y + 20, 108, 32);
      ctx.fillStyle = '#ffffff';
      ctx.font = 'bold 17px "Press Start 2P", monospace';
      ctx.textAlign = 'center';
      ctx.fillText('oasis', x + 108, y + 43);
      ctx.font = 'bold 8px Fredoka, sans-serif';
      ctx.fillStyle = '#ffd166';
      ctx.fillText('LIVE FOREVER - TOUR', x + 108, y + 68);
      ctx.textAlign = 'left';

      // Silueta guitarra + batería en el escenario
      px(ctx, x + 98, y + 76, 20, 14, '#cbd5e1');
      px(ctx, x + 102, y + 79, 12, 8, '#1e293b');

      // Haces celestes y dorados
      ctx.globalAlpha = 0.22;
      const sway = Math.sin(tick * 0.06) * 28;
      ctx.fillStyle = '#6bd3ff';
      ctx.beginPath();
      ctx.moveTo(x + 42, y + 12);
      ctx.lineTo(x + 14 + sway, y + 142);
      ctx.lineTo(x + 92 + sway, y + 142);
      ctx.fill();
      ctx.fillStyle = '#ffd166';
      ctx.beginPath();
      ctx.moveTo(x + 174, y + 12);
      ctx.lineTo(x + 124 - sway, y + 142);
      ctx.lineTo(x + 206 - sway, y + 142);
      ctx.fill();
      ctx.globalAlpha = 1;

      // Valla y multitud
      px(ctx, x + 8, y + 100, 200, 3, '#94a3b8');
      for (let i = 0; i < 10; i++) {
        const wave = Math.round(Math.abs(Math.sin(tick * 0.14 + i * 0.8)) * 4);
        const cx = x + 18 + i * 19;
        const cy = y + 111 - wave;
        px(ctx, cx - 1, cy - 6, 10, 15, '#10192b');
        px(ctx, cx, cy, 8, 8, i % 2 === 0 ? '#2b4c7e' : '#415a77');
        px(ctx, cx + 1, cy - 5, 6, 5, '#efc1a2');
        px(ctx, cx + 1, cy - 6, 6, 2, i % 2 === 0 ? '#5c3b24' : '#1b1624');
      }
    } else if (kind === 'raft') {
      // Balsa de rafting detallada con espuma animada
      const bob = Math.round(Math.sin(tick * 0.12) * 2.5);
      // Espuma rodeando la balsa
      ctx.fillStyle = 'rgba(235, 252, 255, 0.72)';
      px(ctx, x - 4, y + 6 + bob, 76, 24, 'rgba(225, 250, 255, 0.45)');
      // Balsa inflable amarilla con sombreado
      px(ctx, x - 1, y - 1 + bob, 70, 38, '#1b1226');
      px(ctx, x, y + bob, 68, 36, '#e09f00');
      px(ctx, x + 2, y + 2 + bob, 64, 30, '#f4b400');
      px(ctx, x + 5, y + 4 + bob, 58, 6, '#ffe066'); // brillo tubo superior
      px(ctx, x + 11, y + 10 + bob, 46, 16, '#1e4e79');
      px(ctx, x + 13, y + 12 + bob, 42, 12, '#2b6cb0');
      // Asientos inflables
      px(ctx, x + 24, y + 10 + bob, 5, 16, '#f4b400');
      px(ctx, x + 39, y + 10 + bob, 5, 16, '#f4b400');
      // Remos con palas rojas
      px(ctx, x + 16, y - 8 + bob, 3, 52, '#6f452d');
      px(ctx, x + 49, y - 8 + bob, 3, 52, '#6f452d');
      px(ctx, x + 13, y - 11 + bob, 9, 7, '#e63946');
      px(ctx, x + 46, y + 40 + bob, 9, 7, '#e63946');
    } else if (kind === 'house_small') {
      // Casita 16-bit con tejado con tejas, chimenea con humo y ventanas iluminadas
      ctx.fillStyle = 'rgba(0,0,0,0.24)';
      ctx.fillRect(x + 3, y + 62, 74, 7);
      // Chimenea + humito animado
      px(ctx, x + 56, y - 8, 11, 14, '#1b1226');
      px(ctx, x + 57, y - 7, 9, 12, '#8d5524');
      const sy = (tick % 48) * 0.35;
      ctx.fillStyle = `rgba(240, 245, 255, ${Math.max(0, 0.5 - sy / 36)})`;
      ctx.fillRect(x + 59 + Math.sin(tick * 0.1) * 2, y - 12 - sy, 5, 4);

      // Cuerpo
      px(ctx, x - 1, y + 15, 78, 50, '#1b1226');
      px(ctx, x, y + 16, 76, 48, '#f0dec6');
      px(ctx, x, y + 58, 76, 6, '#c4b29c'); // zócalo piedra
      // Techo con franjas de tejas
      const roof = lm.roofColor || '#b5465a';
      px(ctx, x - 7, y - 1, 90, 24, '#1b1226');
      px(ctx, x - 6, y, 88, 22, roof);
      px(ctx, x - 6, y + 7, 88, 2, 'rgba(0,0,0,0.18)');
      px(ctx, x - 6, y + 14, 88, 2, 'rgba(0,0,0,0.18)');

      // Ventanas cálidas + maceteros
      [x + 9, x + 49].forEach((wx) => {
        px(ctx, wx - 1, y + 27, 20, 18, '#3b2820');
        px(ctx, wx, y + 28, 18, 16, '#ffe08a');
        px(ctx, wx + 8, y + 28, 2, 16, '#5c3c2e');
        px(ctx, wx, y + 35, 18, 2, '#5c3c2e');
        px(ctx, wx + 1, y + 44, 16, 4, '#2d8a57'); // plantitas
      });
      // Puerta
      px(ctx, x + 31, y + 36, 14, 28, '#5c3621');
      px(ctx, x + 33, y + 38, 10, 10, '#9bd8f5');
      px(ctx, x + 42, y + 51, 2, 2, '#ffd166');

      if (lm.label) {
        px(ctx, x + 12, y + 5, 52, 11, 'rgba(20, 14, 34, 0.72)');
        ctx.fillStyle = '#fff9f0';
        ctx.font = 'bold 8px Fredoka, sans-serif';
        ctx.textAlign = 'center';
        ctx.fillText(lm.label, x + 38, y + 13);
        ctx.textAlign = 'left';
      }
    } else if (kind === 'cabin_interior') {
      // Gran Cabañita abierta de madera en Osorno (Año 5)
      // Sombra exterior
      ctx.fillStyle = 'rgba(0,0,0,0.34)';
      ctx.fillRect(x + 4, y + 220, 348, 10);

      // Piso de madera con veta realista (textura 16-bit)
      window.Textures.fillPattern(ctx, 'cabin_wood', x + 12, y + 22, 328, 194);

      // Paredes de troncos con textura de madera y esquinas encastradas
      const drawLogWall = (wx, wy, ww, wh) => {
        px(ctx, wx - 1, wy - 1, ww + 2, wh + 2, '#1b110a');
        px(ctx, wx, wy, ww, wh, '#5c3214');
        px(ctx, wx + 2, wy + 2, ww - 4, Math.max(2, wh - 6), '#75421d');
      };
      drawLogWall(x, y, 352, 28);           // Pared norte
      drawLogWall(x, y, 16, 224);           // Pared oeste
      drawLogWall(x + 336, y, 16, 224);     // Pared este
      drawLogWall(x, y + 208, 134, 16);     // Pared sur izq
      drawLogWall(x + 218, y + 208, 134, 16); // Pared sur der

      // Guirnalda cálida de luces en la pared superior
      const lightCols = ['#ff5c8a', '#ffd166', '#5ce1e6', '#8aff80'];
      px(ctx, x + 18, y + 22, 316, 1, '#2d1a0d');
      for (let i = 0; i < 14; i++) {
        const lx = x + 26 + i * 23;
        const col = lightCols[(i + Math.floor(tick / 16)) % lightCols.length];
        px(ctx, lx, y + 22, 5, 5, col);
      }

      // Letrero de madera "NUESTRA CABANITA - OSORNO"
      px(ctx, x + 92, y + 4, 168, 15, '#2b1608');
      ctx.fillStyle = '#ffe599';
      ctx.font = 'bold 8px Fredoka, sans-serif';
      ctx.textAlign = 'center';
      ctx.fillText('NUESTRA CABANITA - OSORNO', x + 176, y + 14);
      ctx.textAlign = 'left';

      // Chimenea de piedra con fuego animado de 3 capas + halo de luz naranja
      const fireGlow = ctx.createRadialGradient(x + 61, y + 58, 8, x + 61, y + 58, 110);
      fireGlow.addColorStop(0, `rgba(255, 160, 60, ${0.32 + Math.sin(tick * 0.2) * 0.05})`);
      fireGlow.addColorStop(1, 'rgba(255, 160, 60, 0)');
      ctx.fillStyle = fireGlow;
      ctx.fillRect(x + 16, y + 24, 175, 140);

      px(ctx, x + 32, y + 18, 58, 44, '#1b1226');
      px(ctx, x + 34, y + 20, 54, 40, '#64748b');
      px(ctx, x + 34, y + 28, 54, 2, '#475569');
      px(ctx, x + 34, y + 38, 54, 2, '#475569');
      px(ctx, x + 42, y + 32, 38, 28, '#1e1b24');
      // Leños
      px(ctx, x + 48, y + 53, 26, 5, '#5c3214');
      // Fuego 3 capas
      const fH = 14 + Math.round(Math.sin(tick * 0.25) * 3);
      px(ctx, x + 49, y + 56 - fH, 24, fH, '#e85d04');
      px(ctx, x + 53, y + 56 - Math.round(fH * 0.75), 16, Math.round(fH * 0.75), '#faa307');
      px(ctx, x + 57, y + 56 - Math.round(fH * 0.45), 8, Math.round(fH * 0.45), '#fff3b0');

      // Alfombra tejida acogedora con bordes y dibujo geométrico
      px(ctx, x + 108, y + 84, 136, 84, '#7a1f36');
      px(ctx, x + 112, y + 88, 128, 76, '#b53852');
      px(ctx, x + 118, y + 94, 116, 64, '#e07a5f');
      px(ctx, x + 126, y + 102, 100, 48, '#f4d3a1');
      px(ctx, x + 132, y + 108, 88, 36, '#d95d77');

      // Sillón cómodo con cojines
      px(ctx, x + 122, y + 48, 88, 30, '#1b1226');
      px(ctx, x + 124, y + 50, 84, 26, '#335275');
      px(ctx, x + 130, y + 56, 34, 16, '#4c75a1');
      px(ctx, x + 168, y + 56, 34, 16, '#4c75a1');
      px(ctx, x + 134, y + 58, 10, 8, '#ff85a1'); // cojín rosado
      px(ctx, x + 188, y + 58, 10, 8, '#ffd166'); // cojín dorado

      // Escritorio de Titulación (diploma + birrete + notebook)
      px(ctx, x + 252, y + 38, 70, 34, '#1b1226');
      px(ctx, x + 254, y + 40, 66, 30, '#754629');
      px(ctx, x + 256, y + 42, 62, 24, '#8c5635');
      // Diploma enrollado / enmarcado
      px(ctx, x + 260, y + 45, 22, 16, '#fff8ee');
      px(ctx, x + 263, y + 48, 16, 2, '#cbd5e1');
      px(ctx, x + 263, y + 52, 12, 2, '#cbd5e1');
      px(ctx, x + 276, y + 55, 4, 4, '#e63946'); // sello
      // Birrete + laptop
      px(ctx, x + 290, y + 45, 22, 16, '#334155');
      px(ctx, x + 292, y + 47, 18, 10, '#7dd3fc');

      // Cajas de mudanza con cinta adhesiva
      px(ctx, x + 26, y + 140, 34, 28, '#1b1226');
      px(ctx, x + 27, y + 141, 32, 26, '#d4a373');
      px(ctx, x + 27, y + 151, 32, 4, '#b07d4f');
      px(ctx, x + 41, y + 141, 4, 26, '#f4e1c1');
      px(ctx, x + 64, y + 148, 28, 24, '#1b1226');
      px(ctx, x + 65, y + 149, 26, 22, '#e6ccb2');
      px(ctx, x + 65, y + 158, 26, 3, '#c2a384');

      // Alfombrilla de entrada en la puerta
      px(ctx, x + 150, y + 206, 52, 16, '#8d5524');
      px(ctx, x + 154, y + 209, 44, 10, '#c68642');
    } else if (kind === 'dominos_room') {
      // Interior completo del Domino's Pizza Osorno (x: 112, y: 64, w: 480, h: 376)
      // Sombra exterior y paredes perimetrales
      px(ctx, x - 4, y - 4, 488, 384, '#0f0c1c');
      // Piso ajedrezado
      window.Textures.fillPattern(ctx, 'dominos_floor', x + 14, y + 66, 452, 296);

      // Pared trasera del local (estuco crema + franja azul y roja de Domino's)
      px(ctx, x + 14, y + 12, 452, 54, '#efe4d6');
      px(ctx, x + 14, y + 12, 452, 14, '#005b85');
      px(ctx, x + 14, y + 26, 452, 4, '#e31837');
      // Paredes laterales e inferior con salida al centro
      px(ctx, x, y, 480, 14, '#1b263b');
      px(ctx, x, y, 14, 376, '#1b263b');
      px(ctx, x + 466, y, 14, 376, '#1b263b');
      px(ctx, x, y + 362, 198, 14, '#1b263b');
      px(ctx, x + 282, y + 362, 198, 14, '#1b263b');

      // Cartel Menú iluminado en la pared trasera
      px(ctx, x + 152, y + 32, 176, 28, '#122238');
      px(ctx, x + 154, y + 34, 172, 24, '#1b3556');
      // Logo dominó en el menú
      px(ctx, x + 160, y + 40, 8, 8, '#e31837');
      px(ctx, x + 168, y + 40, 8, 8, '#0078ae');
      px(ctx, x + 163, y + 43, 2, 2, '#fff');
      px(ctx, x + 170, y + 41, 2, 2, '#fff');
      px(ctx, x + 173, y + 45, 2, 2, '#fff');
      ctx.fillStyle = '#ffd166';
      ctx.font = 'bold 8px Fredoka, sans-serif';
      ctx.fillText("DOMINO'S OSORNO", x + 182, y + 44);
      ctx.fillStyle = '#e2f1ff';
      ctx.font = '7px Fredoka, sans-serif';
      ctx.fillText('PIZZA - PALITOS DE AJO - BEBIDA', x + 182, y + 54);

      // Horno de pizzas a ladrillo con fuego animado (arriba-izquierda)
      px(ctx, x + 28, y + 34, 96, 54, '#24171a');
      px(ctx, x + 30, y + 36, 92, 50, '#9c4235');
      for (let hy = y + 44; hy < y + 82; hy += 8) {
        px(ctx, x + 30, hy, 92, 1, '#752d23');
      }
      px(ctx, x + 46, y + 54, 60, 28, '#1a1114');
      const ovenF = 10 + Math.round(Math.sin(tick * 0.22) * 3);
      px(ctx, x + 54, y + 80 - ovenF, 44, ovenF, '#e85d04');
      px(ctx, x + 62, y + 80 - Math.round(ovenF * 0.7), 28, Math.round(ovenF * 0.7), '#ffd166');
      // Brillo cálido del horno
      const og = ctx.createRadialGradient(x + 76, y + 72, 4, x + 76, y + 72, 62);
      og.addColorStop(0, 'rgba(255, 165, 70, 0.25)');
      og.addColorStop(1, 'rgba(255, 165, 70, 0)');
      ctx.fillStyle = og;
      ctx.fillRect(x + 14, y + 32, 130, 100);

      // Máquina dispensadora de bebidas (arriba-derecha)
      px(ctx, x + 364, y + 34, 82, 54, '#1b1e2e');
      px(ctx, x + 366, y + 36, 78, 50, '#cbd5e1');
      px(ctx, x + 370, y + 40, 70, 16, '#005b85');
      // 4 dispensadores de colores (Cola, Sprite, Fanta, Pap)
      const sodas = ['#3b1d14', '#4ade80', '#fb923c', '#facc15'];
      sodas.forEach((sc, idx) => {
        px(ctx, x + 374 + idx * 16, y + 44, 12, 8, sc);
        px(ctx, x + 378 + idx * 16, y + 58, 4, 8, '#334155');
      });
      px(ctx, x + 370, y + 74, 70, 8, '#475569');

      // Mesón principal azul/blanco de pedidos
      px(ctx, x + 132, y + 98, 224, 34, '#161b2e');
      px(ctx, x + 134, y + 100, 220, 12, '#e2e8f0'); // cubierta mesón
      px(ctx, x + 134, y + 112, 220, 18, '#005b85'); // frente azul
      px(ctx, x + 134, y + 112, 220, 3, '#e31837');  // franja roja
      // Caja registradora + pila de cajas de pizza
      px(ctx, x + 150, y + 90, 26, 18, '#334155');
      px(ctx, x + 154, y + 93, 18, 7, '#7dd3fc');
      // Pila de cajas de Domino's
      for (let c = 0; c < 3; c++) {
        px(ctx, x + 310, y + 96 - c * 4, 28, 12, '#fff8ee');
        px(ctx, x + 310, y + 106 - c * 4, 28, 2, '#cbd5e1');
        px(ctx, x + 318, y + 99 - c * 4, 6, 4, '#e31837');
        px(ctx, x + 324, y + 99 - c * 4, 6, 4, '#0078ae');
      }

      // Mesas de comedor con manteles a cuadros (izquierda y derecha - la mesa de Nico y Melly!)
      const drawDiningTable = (tx, ty, hasOrder) => {
        // Bancos / sillas
        px(ctx, tx - 14, ty + 8, 12, 26, '#7f4f24');
        px(ctx, tx - 12, ty + 10, 8, 22, '#c83e4d');
        px(ctx, tx + 66, ty + 8, 12, 26, '#7f4f24');
        px(ctx, tx + 68, ty + 10, 8, 22, '#c83e4d');
        // Mesa
        px(ctx, tx - 2, ty - 2, 68, 44, '#1b1226');
        px(ctx, tx, ty, 64, 40, '#fff8ee');
        for (let mx = 0; mx < 64; mx += 8) {
          for (let my = 0; my < 40; my += 8) {
            if (((mx / 8) + (my / 8)) % 2 === 0) {
              px(ctx, tx + mx, ty + my, 8, 8, '#e63946');
            }
          }
        }
        // Si ya armó su pedido, mostrar la pizza + palitos de ajo + bebida sobre la mesa
        if (hasOrder) {
          // Caja con pizza
          px(ctx, tx + 8, ty + 6, 26, 26, '#f4e6d2');
          px(ctx, tx + 11, ty + 9, 20, 20, '#f4c56a');
          px(ctx, tx + 14, ty + 12, 3, 3, '#d62828');
          px(ctx, tx + 22, ty + 14, 3, 3, '#d62828');
          px(ctx, tx + 17, ty + 20, 3, 3, '#d62828');
          // Palitos de ajo
          px(ctx, tx + 38, ty + 7, 20, 14, '#fff8ee');
          px(ctx, tx + 40, ty + 9, 16, 3, '#e09f3e');
          px(ctx, tx + 40, ty + 13, 16, 3, '#e09f3e');
          px(ctx, tx + 40, ty + 17, 16, 3, '#e09f3e');
          // Bebida
          px(ctx, tx + 44, ty + 24, 9, 11, '#3a86ff');
          px(ctx, tx + 46, ty + 22, 5, 3, '#ffffff');
          px(ctx, tx + 48, ty + 19, 2, 4, '#e63946');
        }
      };

      drawDiningTable(x + 48, y + 204, false);
      drawDiningTable(x + 350, y + 204, Boolean(lm.orderDone));
      drawDiningTable(x + 48, y + 286, false);

      // Alfombrilla de SALIDA abajo al centro
      px(ctx, x + 200, y + 354, 80, 20, '#9e2a2b');
      px(ctx, x + 204, y + 357, 72, 14, '#e63946');
      ctx.fillStyle = '#fff8ee';
      ctx.font = 'bold 8px Fredoka, sans-serif';
      ctx.textAlign = 'center';
      ctx.fillText('SALIR', x + 240, y + 367);
      ctx.textAlign = 'left';
    }

    ctx.restore();
  }

  /**
   * Dibuja al pizzero de Domino's detrás del mesón (gorra azul + polera Domino's).
   */
  function drawPizzero(ctx, x, y, tick) {
    ctx.save();
    ctx.translate(Math.round(x), Math.round(y));
    const bob = Math.sin(tick * 0.08) > 0.5 ? -1 : 0;
    const outline = '#1b1226';

    // Cuerpo uniforme azul Domino's + delantal blanco
    px(ctx, -8, -17 + bob, 16, 12, outline);
    px(ctx, -7, -16 + bob, 14, 10, '#006491');
    px(ctx, -4, -14 + bob, 8, 8, '#f8fafc');
    px(ctx, -2, -12 + bob, 2, 2, '#e31837');
    px(ctx, 0, -12 + bob, 2, 2, '#0078ae');

    // Cabeza + sonrisa
    px(ctx, -7, -29 + bob, 14, 12, outline);
    px(ctx, -6, -28 + bob, 12, 10, '#f4c7a7');
    px(ctx, -4, -23 + bob, 2, 3, '#1e1428');
    px(ctx, 2, -23 + bob, 2, 3, '#1e1428');
    px(ctx, -2, -20 + bob, 4, 1, '#b56a5b');

    // Gorra azul Domino's con visera roja
    px(ctx, -8, -33 + bob, 16, 6, outline);
    px(ctx, -7, -32 + bob, 14, 4, '#006491');
    px(ctx, -7, -28 + bob, 14, 2, '#e31837');
    px(ctx, -2, -31 + bob, 4, 2, '#ffffff');
    ctx.restore();
  }

  /**
   * Dibuja una marca/puerta interactiva en el suelo (ENTRAR / SALIR).
   */
  function drawDoorMarker(ctx, door, tick) {
    const { x, y, badge } = door;
    ctx.save();
    const bob = Math.round(Math.sin(tick * 0.1) * 2);
    // Tapete brillante
    ctx.fillStyle = 'rgba(255, 209, 102, 0.34)';
    ctx.fillRect(x - 16, y - 6, 32, 12);
    // Cartelito pixel art encima
    px(ctx, x - 28, y - 26 + bob, 56, 14, '#161026');
    px(ctx, x - 27, y - 25 + bob, 54, 12, '#005b85');
    px(ctx, x - 27, y - 25 + bob, 54, 2, '#ffd166');
    ctx.fillStyle = '#fff9f0';
    ctx.font = 'bold 8px Fredoka, sans-serif';
    ctx.textAlign = 'center';
    ctx.fillText(badge || 'ENTRAR', x, y - 16 + bob);
    ctx.restore();
  }

  return {
    drawMelly,
    drawNico,
    drawPizzero,
    drawDoorMarker,
    drawPortrait,
    drawTitleAvatars,
    drawMemoryOrb,
    drawPortal,
    drawLamp,
    drawTree,
    drawLandmark
  };
})();
