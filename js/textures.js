/**
 * Generador de texturas 16-bit en pixel art pre-renderizadas (offscreen canvas patterns).
 * Se construyen una sola vez al iniciar para lograr nivel visual tipo Stardew Valley / SNES a 60 FPS.
 */
window.Textures = (function () {
  const cache = {};

  function createTile(w, h, drawFn) {
    const c = document.createElement('canvas');
    c.width = w;
    c.height = h;
    const g = c.getContext('2d');
    g.imageSmoothingEnabled = false;
    drawFn(g, w, h);
    return c;
  }

  function hash(x, y, seed) {
    let n = (x * 374761393 + y * 668265263 + seed * 1442695041) | 0;
    n = (n ^ (n >> 13)) * 1274126177;
    return ((n ^ (n >> 16)) >>> 0) / 4294967295;
  }

  function buildAll() {
    // 1. Arena de playa nocturna con dithering, conchitas y piedritas
    cache.sand_night = createTile(64, 64, (g, w, h) => {
      g.fillStyle = '#c4a678';
      g.fillRect(0, 0, w, h);
      for (let y = 0; y < h; y += 2) {
        for (let x = 0; x < w; x += 2) {
          const r = hash(x, y, 11);
          if (r < 0.16) { g.fillStyle = '#b49464'; g.fillRect(x, y, 2, 2); }
          else if (r > 0.86) { g.fillStyle = '#d6ba8e'; g.fillRect(x, y, 2, 2); }
        }
      }
      // Conchita pixel art y estrellita de mar diminuta
      g.fillStyle = '#f4e4c9';
      g.fillRect(14, 22, 4, 3);
      g.fillStyle = '#d8b68c';
      g.fillRect(15, 24, 2, 1);
      g.fillStyle = '#e07a5f';
      g.fillRect(46, 46, 3, 1);
      g.fillRect(47, 45, 1, 3);
    });

    // 2. Pasto nocturno (Osorno noche - Año 1 & 3)
    cache.grass_night = createTile(64, 64, (g, w, h) => {
      g.fillStyle = '#244639';
      g.fillRect(0, 0, w, h);
      for (let y = 0; y < h; y += 2) {
        for (let x = 0; x < w; x += 2) {
          const r = hash(x, y, 21);
          if (r < 0.20) { g.fillStyle = '#1d392e'; g.fillRect(x, y, 2, 2); }
          else if (r > 0.84) { g.fillStyle = '#2d5646'; g.fillRect(x, y, 2, 2); }
        }
      }
      // Briznas de pasto y florecita nocturna
      const tufts = [[10, 12], [38, 18], [22, 46], [52, 52]];
      tufts.forEach(([tx, ty]) => {
        g.fillStyle = '#386b56';
        g.fillRect(tx, ty, 2, 4);
        g.fillRect(tx + 3, ty + 1, 2, 3);
        g.fillStyle = '#183026';
        g.fillRect(tx + 1, ty + 4, 4, 1);
      });
      g.fillStyle = '#ffd166';
      g.fillRect(46, 14, 2, 2);
      g.fillStyle = '#ff99b8';
      g.fillRect(16, 48, 2, 2);
    });

    // 3. Pasto lluvioso otoñal (Año 2 - Universidad en el sur)
    cache.grass_autumn = createTile(64, 64, (g, w, h) => {
      g.fillStyle = '#2e5942';
      g.fillRect(0, 0, w, h);
      for (let y = 0; y < h; y += 2) {
        for (let x = 0; x < w; x += 2) {
          const r = hash(x, y, 31);
          if (r < 0.18) { g.fillStyle = '#254a36'; g.fillRect(x, y, 2, 2); }
          else if (r > 0.83) { g.fillStyle = '#396b50'; g.fillRect(x, y, 2, 2); }
        }
      }
      // Hojitas otoñales caídas
      g.fillStyle = '#d97a38';
      g.fillRect(12, 18, 3, 2);
      g.fillRect(48, 42, 3, 2);
      g.fillStyle = '#e9b44c';
      g.fillRect(34, 12, 2, 2);
      g.fillRect(20, 52, 3, 2);
      g.fillStyle = '#b84a32';
      g.fillRect(54, 16, 2, 2);
    });

    // 4. Pasto soleado de verano (Año 4 - Valle de Rafting)
    cache.grass_summer = createTile(64, 64, (g, w, h) => {
      g.fillStyle = '#3f834c';
      g.fillRect(0, 0, w, h);
      for (let y = 0; y < h; y += 2) {
        for (let x = 0; x < w; x += 2) {
          const r = hash(x, y, 41);
          if (r < 0.18) { g.fillStyle = '#347140'; g.fillRect(x, y, 2, 2); }
          else if (r > 0.82) { g.fillStyle = '#529b5b'; g.fillRect(x, y, 2, 2); }
        }
      }
      // Margaritas de verano
      [[14, 14], [44, 30], [22, 50]].forEach(([fx, fy]) => {
        g.fillStyle = '#fff9f0';
        g.fillRect(fx - 1, fy, 4, 2);
        g.fillRect(fx, fy - 1, 2, 4);
        g.fillStyle = '#ffd166';
        g.fillRect(fx, fy, 2, 2);
      });
    });

    // 5. Camino de adoquines / piedra sureña con bordes y musgo
    cache.cobble_path = createTile(32, 32, (g, w, h) => {
      g.fillStyle = '#7c7168'; // mortero
      g.fillRect(0, 0, w, h);
      const stones = [
        [1, 1, 14, 13, '#b4a596'],
        [17, 1, 14, 13, '#a8998a'],
        [1, 16, 9, 14, '#a69688'],
        [12, 16, 19, 14, '#b8a99a']
      ];
      stones.forEach(([x, y, sw, sh, col]) => {
        g.fillStyle = col;
        g.fillRect(x, y, sw, sh);
        g.fillStyle = '#cfc2b4'; // brillo superior
        g.fillRect(x, y, sw, 2);
        g.fillStyle = '#8f8175'; // sombra inferior
        g.fillRect(x, y + sh - 2, sw, 2);
      });
      g.fillStyle = '#5b8266'; // toquecito de musgo
      g.fillRect(15, 14, 2, 2);
    });

    // 6. Asfalto texturizado de Osorno
    cache.asphalt = createTile(32, 32, (g, w, h) => {
      g.fillStyle = '#363946';
      g.fillRect(0, 0, w, h);
      for (let y = 0; y < h; y += 2) {
        for (let x = 0; x < w; x += 2) {
          const r = hash(x, y, 61);
          if (r < 0.22) { g.fillStyle = '#2d303c'; g.fillRect(x, y, 2, 2); }
          else if (r > 0.85) { g.fillStyle = '#454959'; g.fillRect(x, y, 2, 2); }
        }
      }
    });

    // 7. Piso de concierto nocturno (BMTH)
    cache.concert_bmth = createTile(32, 32, (g, w, h) => {
      g.fillStyle = '#231a38';
      g.fillRect(0, 0, w, h);
      g.fillStyle = '#1b132d';
      g.fillRect(0, 0, w, 1);
      g.fillRect(0, 0, 1, h);
      for (let y = 2; y < h; y += 4) {
        for (let x = 2; x < w; x += 4) {
          const r = hash(x, y, 71);
          if (r > 0.84) { g.fillStyle = '#332452'; g.fillRect(x, y, 2, 2); }
          else if (r < 0.1) { g.fillStyle = '#451f40'; g.fillRect(x, y, 2, 2); }
        }
      }
    });

    // 8. Piso de estadio nocturno (OASIS)
    cache.concert_oasis = createTile(32, 32, (g, w, h) => {
      g.fillStyle = '#1e3054';
      g.fillRect(0, 0, w, h);
      g.fillStyle = '#182745';
      g.fillRect(0, 0, w, 1);
      g.fillRect(0, 0, 1, h);
      for (let y = 2; y < h; y += 4) {
        for (let x = 2; x < w; x += 4) {
          const r = hash(x, y, 81);
          if (r > 0.83) { g.fillStyle = '#294270'; g.fillRect(x, y, 2, 2); }
          else if (r < 0.12) { g.fillStyle = '#243a63'; g.fillRect(x, y, 2, 2); }
        }
      }
    });

    // 9. Nieve mágica de Osorno (patio Año 5)
    cache.snow_ground = createTile(64, 64, (g, w, h) => {
      g.fillStyle = '#d7e6f5';
      g.fillRect(0, 0, w, h);
      for (let y = 0; y < h; y += 2) {
        for (let x = 0; x < w; x += 2) {
          const r = hash(x, y, 91);
          if (r < 0.18) { g.fillStyle = '#c1d6ec'; g.fillRect(x, y, 2, 2); }
          else if (r > 0.84) { g.fillStyle = '#eef6ff'; g.fillRect(x, y, 2, 2); }
        }
      }
      // Ondulaciones suaves de nieve
      g.fillStyle = '#b4cce6';
      g.fillRect(8, 22, 16, 2);
      g.fillRect(38, 48, 18, 2);
      g.fillStyle = '#ffffff';
      g.fillRect(10, 20, 12, 2);
      g.fillRect(40, 46, 14, 2);
    });

    // 10. Tablas de madera cálida para la cabañita en Osorno
    cache.cabin_wood = createTile(64, 32, (g, w, h) => {
      g.fillStyle = '#a46c44';
      g.fillRect(0, 0, w, h);
      for (let row = 0; row < 4; row++) {
        const y = row * 8;
        const base = row % 2 === 0 ? '#a87047' : '#9b633c';
        g.fillStyle = base;
        g.fillRect(0, y, w, 7);
        // Veta de madera sutil
        g.fillStyle = '#b88055';
        g.fillRect(4 + (row * 11) % 30, y + 2, 18, 1);
        g.fillStyle = '#875330';
        g.fillRect(22 + (row * 7) % 24, y + 4, 14, 1);
        // Junta horizontal y vertical de tabla + clavito
        g.fillStyle = '#6f4122';
        g.fillRect(0, y + 7, w, 1);
        const seamX = (row * 27 + 16) % 56;
        g.fillRect(seamX, y, 1, 8);
        g.fillStyle = '#4e2c15';
        g.fillRect(seamX + 2, y + 2, 1, 1);
        g.fillRect(seamX + 2, y + 5, 1, 1);
      }
    });

    // 11. Cielo / bosque nocturno profundo para borde norte del Año 5
    cache.night_garden = createTile(64, 64, (g, w, h) => {
      g.fillStyle = '#1c3048';
      g.fillRect(0, 0, w, h);
      for (let y = 0; y < h; y += 2) {
        for (let x = 0; x < w; x += 2) {
          const r = hash(x, y, 105);
          if (r < 0.18) { g.fillStyle = '#152538'; g.fillRect(x, y, 2, 2); }
          else if (r > 0.88) { g.fillStyle = '#294362'; g.fillRect(x, y, 2, 2); }
        }
      }
      g.fillStyle = '#dbe8f5';
      g.fillRect(14, 18, 2, 2);
      g.fillRect(48, 38, 2, 2);
    });

    // 12. Piso ajedrezado cálido interior Domino's Pizza
    cache.dominos_floor = createTile(32, 32, (g, w, h) => {
      g.fillStyle = '#f2e6d8';
      g.fillRect(0, 0, w, h);
      g.fillStyle = '#d9c5b2';
      g.fillRect(0, 0, 16, 16);
      g.fillRect(16, 16, 16, 16);
      // Brillo sutil y junta de cerámica
      g.fillStyle = '#fff5ea';
      g.fillRect(17, 1, 14, 2);
      g.fillRect(1, 17, 14, 2);
      g.fillStyle = 'rgba(70, 45, 35, 0.16)';
      g.fillRect(0, 15, w, 1);
      g.fillRect(15, 0, 1, h);
    });
  }

  buildAll();

  function fillPattern(ctx, name, x, y, w, h) {
    const tile = cache[name];
    if (!tile) return;
    const pat = ctx.createPattern(tile, 'repeat');
    ctx.save();
    ctx.fillStyle = pat;
    ctx.fillRect(x, y, w, h);
    ctx.restore();
  }

  return {
    fillPattern
  };
})();
