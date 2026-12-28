/**
 * Librería de íconos 100% Pixel Art (12x12) — CERO emojis Unicode.
 * Permite dibujar cada ícono nítidamente tanto en el Canvas del juego
 * como en formato <svg shape-rendering="crispEdges"> para toda la interfaz HTML.
 */
window.PixelIcons = (function () {
  const PALETTE = {
    '.': null,
    'k': '#1b1326', // contorno oscuro cálido
    'w': '#fff9f0', // blanco crema
    'g': '#ffd166', // dorado brillante
    'o': '#f4a261', // naranja cálido
    'y': '#ffe66d', // amarillo luz
    'r': '#e63946', // rojo vibrante
    'p': '#ff6b8b', // rosado corazón
    'd': '#a62646', // rojo oscuro / sombra
    'b': '#3a86ff', // azul brillante
    'c': '#5ce1e6', // celeste / agua clara
    'n': '#1d3557', // azul noche
    'v': '#2ec4b6', // turquesa
    'e': '#2d936c', // verde esmeralda
    'l': '#7ae582', // verde lima claro
    'm': '#8d5524', // café madera
    't': '#c68642', // café claro / corteza
    's': '#94a3b8', // gris plata
    'a': '#475569', // gris acero oscuro
    'u': '#9d4edd', // morado neón
    'f': '#f1c27d'  // beige / queso
  };

  // Cada ícono es una matriz exacta de 12x12 caracteres
  const ICONS = {
    heart: [
      '............',
      '.kkk....kkk.',
      'kpppk..kpppk',
      'kpwpk..kpppk',
      'kppppkkppppk',
      'kppppppppppk',
      '.kppppppppk.',
      '..kppddppk..',
      '...kddddk...',
      '....kddk....',
      '.....kk.....',
      '............'
    ],
    star: [
      '.....kk.....',
      '....kggk....',
      '....kgyk....',
      '.kkkkgykkkk.',
      'kggggyyggggk',
      '.kggyyyyggk.',
      '..kggyyggk..',
      '..kggggggk..',
      '.kggk..kggk.',
      '.kook..kook.',
      '.kkk....kkk.',
      '............'
    ],
    stars: [
      '.kkkkkkkkkk.',
      'knnnnnnnnnnk',
      'knynnwnnnnyk',
      'knnnnnngnnnk',
      'knwnnngygnnk',
      'knnnnnngnnnk',
      'knnynnnnnwnk',
      'kccnnnnnncck',
      'kbbccccccbbk',
      'kbbbbbbbbbbk',
      '.kkkkkkkkkk.',
      '............'
    ],
    phone: [
      '...kkkkkk...',
      '..kssssssk..',
      '..kknnnnkk..',
      '..knnnnnnk..',
      '..knpkpnnk..',
      '..knpppnkk..',
      '..knnpnnnk..',
      '..knnnnnnk..',
      '..kknnnnkk..',
      '..ksswwssk..',
      '...kkkkkk...',
      '............'
    ],
    pizza: [
      '.....kk.....',
      '....kffk....',
      '....kfrk....',
      '...kffffk...',
      '...kfrffk...',
      '..kffffrfk..',
      '..kfrffffk..',
      '.kffffrfffk.',
      '.kttttttttk.',
      '.kmmmmmmmmk.',
      '..kkkkkkkk..',
      '............'
    ],
    wave: [
      '............',
      '....kkkk....',
      '..kkwwwwkk..',
      '.kwwccccwwk.',
      '.kcccvvccck.',
      'kccvvbbvvcck',
      'kwwbbbbbbwwk',
      'kccbbbbbbcck',
      'kbbbbbbbbbbk',
      'knnnnnnnnnnk',
      '.kkkkkkkkkk.',
      '............'
    ],
    tree_xmas: [
      '.....kk.....',
      '....kgyk....',
      '....kggk....',
      '...keeeeek..',
      '..keereleek.',
      '..keeeeeeek.',
      '.keebeegeek.',
      '.keeeeepeek.',
      'keeeeeeeeeek',
      'kkkkkmmkkkkk',
      '....kmmk....',
      '....kkkk....'
    ],
    gradcap: [
      '............',
      '....kkkk....',
      '..kkaaaakk..',
      'kkaaaaaaaaak',
      'kssssssssssk',
      'kkaaaaaaaaak',
      '..kkakkakg..',
      '..kaaaaakg..',
      '..kaaaaakg..',
      '...kkkkk.k..',
      '............',
      '............'
    ],
    umbrella: [
      '.....kk.....',
      '...kkrrkk...',
      '..krrwwrrk..',
      '.krrrddrrrk.',
      'krrrrddrrrrk',
      'kkkkkkkkkkkk',
      '..c..kk..c..',
      '.....kk.....',
      '.c...kk...c.',
      '.....kk.k...',
      '.....kkk....',
      '............'
    ],
    car: [
      '............',
      '............',
      '...kkkkkk...',
      '..krrwwrrk..',
      '.krccccccrk.',
      'krrrrrrrrrrk',
      'kyrrrrrrrryk',
      'krrrrrrrrrrk',
      'kkaaakkaaakk',
      '.kssskksssk.',
      '..kkk..kkk..',
      '............'
    ],
    sparkle: [
      '.....kk.....',
      '....kyyk....',
      '....kwwk....',
      '...kgyygk...',
      'kkkgwwwwgkkk',
      'kyywwwwwwyyk',
      'kkkgwwwwgkkk',
      '...kgyygk...',
      '....kwwk....',
      '....kyyk....',
      '.....kk.....',
      '............'
    ],
    rock: [
      '....kk......',
      '...krpk.....',
      '..krpppk....',
      '..kuuuuk.kk.',
      '...kuuukkrk.',
      '....kukkrrk.',
      '...krrkrrk..',
      '..krrrrrk...',
      '.krrwwrrk...',
      '.krrrrrk....',
      '..kkkkk.....',
      '............'
    ],
    house: [
      '.....kk.....',
      '....krrk....',
      '...krrrrk...',
      '..krrrrrrk..',
      '.krrrrrrrrk.',
      'kkkkkkkkkkkk',
      '.kwwwwwwwwk.',
      '.kwccwwccwk.',
      '.kwwwmmwwwk.',
      '.kwwwmmwwwk.',
      '.kkkkkkkkkk.',
      '............'
    ],
    ticket: [
      '............',
      '.kkkkkkkkkk.',
      'kggggggggggk',
      'kgwwwwwwwwgk',
      '.kwrggggwrk.',
      '.kwggggggwk.',
      '.kwrggggwrk.',
      'kgwwwwwwwwgk',
      'kggggggggggk',
      '.kkkkkkkkkk.',
      '............',
      '............'
    ],
    raft: [
      '....kk......',
      '...krrk.....',
      '....kmk.....',
      '.kkkkmkkkk..',
      'kggggmggggk.',
      'kgbbbmbbbgk.',
      'kgbbbmbbbgk.',
      'kggggmggggk.',
      '.kkkkmkkkk..',
      '.....kmk....',
      '....krrk....',
      '.....kk.....'
    ],
    guitar: [
      '........kkk.',
      '.......kmmk.',
      '......kmmk..',
      '.....kmmk...',
      '...kkmmk....',
      '..koook.....',
      '.koyyook....',
      '.koykkok....',
      '.koooook....',
      '..koook.....',
      '...kkk......',
      '............'
    ],
    firework: [
      '..k..kk..k..',
      '..k.kppk.k..',
      'kk..kggk..kk',
      '....kwwk....',
      '.kggwwwwggk.',
      '.kppwwwwppk.',
      '....kwwk....',
      'kk..kcck..kk',
      '..k.kggk.k..',
      '..k..kk..k..',
      '............',
      '............'
    ],
    key: [
      '............',
      '..kkkk......',
      '.kggggk.....',
      '.kgkkgkkkkk.',
      '.kgggggggggk',
      '.kgggggggggk',
      '..kkkkkkgggk',
      '.......kg.gk',
      '.......kk.kk',
      '............',
      '............',
      '............'
    ],
    cake: [
      '.....kk.....',
      '....koyk....',
      '....kwwk....',
      '..kkkkkkkk..',
      '.kppppppppk.',
      '.kwwwwwwwwk.',
      'kppppppppppk',
      'kffffffffffk',
      'kppppppppppk',
      'kttttttttttk',
      '.kkkkkkkkkk.',
      '............'
    ],
    camera: [
      '............',
      '....kkkk....',
      '..kkaaaakk..',
      '.kaaaaaaggk.',
      '.kaakcckaak.',
      '.kakcwwckak.',
      '.kakcccckak.',
      '.kaakcckaak.',
      '.kaaaaaaaak.',
      '..kkkkkkkk..',
      '............',
      '............'
    ],
    map: [
      '............',
      '.kkk.kk.kkk.',
      'kfffkttkfffk',
      'kfeekttkffek',
      'kfeekttkffek',
      'kffrkrrkfffk',
      'kfffkttkccfk',
      'kfffkttkccfk',
      'kfffkttkfffk',
      '.kkk.kk.kkk.',
      '............',
      '............'
    ],
    sound_on: [
      '............',
      '.....kk.....',
      '....kssk.k..',
      '..kksssk..k.',
      '.ksssssk.k.k',
      '.ksssssk.k.k',
      '.ksssssk.k.k',
      '..kksssk..k.',
      '....kssk.k..',
      '.....kk.....',
      '............',
      '............'
    ],
    sound_off: [
      '............',
      '.....kk.....',
      '....kssk....',
      '..kksssk.r.r',
      '.ksssssk..r.',
      '.ksssssk.r.r',
      '.ksssssk....',
      '..kksssk....',
      '....kssk....',
      '.....kk.....',
      '............',
      '............'
    ],
    lock: [
      '............',
      '...kkkkkk...',
      '..ksskkssk..',
      '..ksk..ksk..',
      '.kkkkkkkkkk.',
      '.kggggggggk.',
      '.kgggkggggk.',
      '.kgggkggggk.',
      '.kgoooooogk.',
      '.kkkkkkkkkk.',
      '............',
      '............'
    ],
    envelope: [
      '............',
      '............',
      '.kkkkkkkkkk.',
      'kwwwwwwwwwwk',
      'kwkwwwwwwkwk',
      'kwwkppppkwwk',
      'kwwwkppkwwwk',
      'kwwkwwwwkwwk',
      'kwwwwwwwwwwk',
      '.kkkkkkkkkk.',
      '............',
      '............'
    ],
    play: [
      '............',
      '...kk.......',
      '...kwwk.....',
      '...kwwwk....',
      '...kwwwwk...',
      '...kwwwwwk..',
      '...kwwwwk...',
      '...kwwwk....',
      '...kwwk.....',
      '...kk.......',
      '............',
      '............'
    ],
    check: [
      '............',
      '.........kk.',
      '........kllk',
      '.......kllk.',
      '..kk..kllk..',
      '.kllkkllk...',
      '..kllllk....',
      '...kllk.....',
      '....kk......',
      '............',
      '............',
      '............'
    ],
    flower: [
      '....kkkk....',
      '...kppppk...',
      '.kkkpggpkkk.',
      'kpppgyygpppk',
      'kpppgyygpppk',
      '.kkkpggpkkk.',
      '...kpkkpk...',
      '....keek....',
      '..kkeekekk..',
      '...keeeeek..',
      '....keek....',
      '.....kk.....'
    ]
  };

  const svgCache = {};

  function drawOnCanvas(ctx, name, cx, cy, pxSize = 1.5) {
    const grid = ICONS[name] || ICONS.star;
    const h = grid.length;
    const w = grid[0].length;
    const startX = Math.round(cx - (w * pxSize) / 2);
    const startY = Math.round(cy - (h * pxSize) / 2);

    for (let row = 0; row < h; row++) {
      const line = grid[row];
      for (let col = 0; col < w; col++) {
        const ch = line[col];
        const color = PALETTE[ch];
        if (!color) continue;
        ctx.fillStyle = color;
        ctx.fillRect(
          Math.round(startX + col * pxSize),
          Math.round(startY + row * pxSize),
          Math.ceil(pxSize),
          Math.ceil(pxSize)
        );
      }
    }
  }

  function toSvg(name, sizePx = 20, extraClass = '') {
    const key = `${name}_${sizePx}_${extraClass}`;
    if (svgCache[key]) return svgCache[key];

    const grid = ICONS[name] || ICONS.star;
    const h = grid.length;
    const w = grid[0].length;
    let rects = '';

    for (let row = 0; row < h; row++) {
      const line = grid[row];
      for (let col = 0; col < w; col++) {
        const color = PALETTE[line[col]];
        if (color) {
          rects += `<rect x="${col}" y="${row}" width="1" height="1" fill="${color}"/>`;
        }
      }
    }

    const cls = extraClass ? ` class="px-icon ${extraClass}"` : ' class="px-icon"';
    const svg = `<svg${cls} width="${sizePx}" height="${sizePx}" viewBox="0 0 ${w} ${h}" shape-rendering="crispEdges" aria-hidden="true">${rects}</svg>`;
    svgCache[key] = svg;
    return svg;
  }

  return {
    drawOnCanvas,
    toSvg,
    has(name) {
      return Boolean(ICONS[name]);
    }
  };
})();
