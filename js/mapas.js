/**
 * Definición de los 5 mapas (1 escenario único por cada año de la relación)
 * con texturas 16-bit (Textures.fillPattern), faroles, bordes detallados y colisiones.
 * Tamaño del mundo por mapa: 704 x 512 px.
 */
window.MAPAS = {
  1: {
    anio: 1,
    tituloPill: 'Año 1 • 2022',
    nombre: "De las Estrellas al Domino's",
    subtitulo: "La playa nocturna, Instagram, Domino's Pizza y nuestra primera Navidad",
    spawn: { x: 112, y: 290 },
    nico: { x: 200, y: 270 },
    portal: { x: 642, y: 270, nextYear: 2 },
    weather: 'stars',
    bgDraw(ctx, w, h, tick) {
      // Mitad izquierda: Arena nocturna texturizada + mar con reflejo estrellado
      window.Textures.fillPattern(ctx, 'sand_night', 0, 160, 270, h - 160);

      // Mar nocturno con gradiente profundo y olas suaves
      const seaGrad = ctx.createLinearGradient(0, 0, 0, 172);
      seaGrad.addColorStop(0, '#0c1833');
      seaGrad.addColorStop(0.65, '#173061');
      seaGrad.addColorStop(1, '#26538d');
      ctx.fillStyle = seaGrad;
      ctx.fillRect(0, 0, 268, 172);

      // Olas y reflejo de luna/estrellas sobre el agua
      for (let i = 0; i < 12; i++) {
        const wx = 10 + i * 21 + Math.sin(tick * 0.045 + i) * 5;
        const wy = 24 + (i % 4) * 34;
        ctx.fillStyle = i % 3 === 0 ? 'rgba(255, 244, 196, 0.45)' : 'rgba(122, 184, 255, 0.35)';
        ctx.fillRect(Math.round(wx), wy, 16, 3);
      }
      // Orilla con espuma pixel art
      for (let sx = 0; sx < 268; sx += 16) {
        const oy = 164 + Math.round(Math.sin(tick * 0.07 + sx * 0.1) * 3);
        ctx.fillStyle = '#a5d8ff';
        ctx.fillRect(sx, oy - 3, 14, 4);
        ctx.fillStyle = '#eef8ff';
        ctx.fillRect(sx + 2, oy, 12, 4);
      }

      // Mitad derecha: Osorno nocturno (pasto nocturno 16-bit)
      window.Textures.fillPattern(ctx, 'grass_night', 265, 0, w - 265, h);

      // Borde suave entre arena y pasto (pasarela de madera)
      ctx.fillStyle = '#8d5524';
      ctx.fillRect(256, 246, 28, 60);
      for (let py = 248; py < 304; py += 6) {
        ctx.fillStyle = '#b07542';
        ctx.fillRect(258, py, 24, 4);
      }

      // Camino de adoquines conectando playa -> Domino's -> Portal
      ctx.fillStyle = '#5c524b';
      ctx.fillRect(190, 246, w - 210, 60);
      window.Textures.fillPattern(ctx, 'cobble_path', 190, 248, w - 210, 56);
      // Desvío hacia Domino's y la Casita
      window.Textures.fillPattern(ctx, 'cobble_path', 392, 144, 52, 108);
      window.Textures.fillPattern(ctx, 'cobble_path', 562, 152, 46, 100);

      // Calle de asfalto texturizado de Osorno (bus)
      ctx.fillStyle = '#b8b0a4'; // vereda/solera
      ctx.fillRect(306, 322, 348, 70);
      window.Textures.fillPattern(ctx, 'asphalt', 310, 326, 340, 62);
      ctx.fillStyle = '#ffd166';
      for (let rx = 325; rx < 630; rx += 38) {
        ctx.fillRect(rx, 355, 20, 4);
      }
    },
    landmarks: [
      { kind: 'beach_blanket', x: 74, y: 204 },
      { kind: 'dominos', x: 355, y: 66 },
      { kind: 'bus_stop', x: 465, y: 344 },
      { kind: 'house_small', x: 545, y: 92, roofColor: '#b5465a', label: 'CASA' }
    ],
    lamps: [
      { x: 334, y: 244 },
      { x: 520, y: 244 },
      { x: 325, y: 324 }
    ],
    trees: [
      { x: 295, y: 120, type: 'pine' },
      { x: 315, y: 455, type: 'pine' },
      { x: 605, y: 430, type: 'christmas' },
      { x: 48, y: 445, type: 'pine' }
    ],
    colliders: [
      { x: 0, y: 0, w: 255, h: 162 },
      { x: 355, y: 66, w: 136, h: 78 },
      { x: 545, y: 100, w: 76, h: 56 }
    ],
    doors: [
      {
        x: 423,
        y: 152,
        label: 'ENTRAR',
        badge: 'ENTRAR',
        hint: "Toca ENTRAR para pasar al Domino's Pizza",
        targetMap: 'dominos_interior',
        spawnX: 352,
        spawnY: 394
      }
    ],
    recuerdos: [
      { id: 'a1_playa', x: 106, y: 224 },
      { id: 'a1_familia', x: 108, y: 342 },
      { id: 'a1_instagram', x: 196, y: 406 },
      { id: 'a1_trapi', x: 316, y: 214 },
      { id: 'a1_mi_casa', x: 584, y: 184 },
      { id: 'a1_navidad', x: 565, y: 432 }
    ]
  },

  dominos_interior: {
    anio: 1,
    esInterior: true,
    tituloPill: "Año 1 • Domino's Pizza",
    nombre: "Domino's Pizza Osorno",
    subtitulo: 'Acércate al mesón para armar tu pizza, palitos de ajo y bebida',
    spawn: { x: 352, y: 394 },
    nico: { x: 438, y: 294 },
    pizzero: { x: 352, y: 164 },
    counterTrigger: {
      x: 352,
      y: 212,
      label: 'PEDIR',
      hint: 'Toca PEDIR para armar tu pizza, palitos de ajo y bebida'
    },
    portal: null,
    weather: 'none',
    bgDraw(ctx, w, h) {
      ctx.fillStyle = '#120d21';
      ctx.fillRect(0, 0, w, h);
    },
    landmarks: [
      { kind: 'dominos_room', x: 112, y: 64 }
    ],
    lamps: [],
    trees: [],
    colliders: [
      { x: 0, y: 0, w: 704, h: 164 },     // Borde norte + pared trasera + horno/dispensador
      { x: 0, y: 0, w: 126, h: 512 },     // Pared oeste
      { x: 578, y: 0, w: 126, h: 512 },   // Pared este
      { x: 0, y: 426, w: 310, h: 90 },    // Pared sur izquierda
      { x: 394, y: 426, w: 310, h: 90 },  // Pared sur derecha
      { x: 244, y: 162, w: 224, h: 36 },  // Mesón de pedidos
      { x: 152, y: 266, w: 80, h: 46 },   // Mesa izquierda arriba
      { x: 152, y: 348, w: 80, h: 46 },   // Mesa izquierda abajo
      { x: 454, y: 266, w: 82, h: 46 }    // Mesa derecha (mesa de Nico y Melly)
    ],
    doors: [
      {
        x: 352,
        y: 420,
        label: 'SALIR',
        badge: 'SALIR',
        hint: 'Toca SALIR para volver a Osorno',
        targetMap: 1,
        spawnX: 423,
        spawnY: 172
      }
    ],
    recuerdos: []
  },

  2: {
    anio: 2,
    tituloPill: 'Año 2 • 2023',
    nombre: 'Fonoaudiología y Lluvia Sureña',
    subtitulo: 'Tu inicio en la U, salidas en familia y siempre elegirnos',
    spawn: { x: 86, y: 278 },
    nico: { x: 172, y: 266 },
    portal: { x: 642, y: 270, nextYear: 3 },
    weather: 'rain',
    bgDraw(ctx, w, h, tick) {
      // Parque universitario otoñal lluvioso con textura 16-bit
      window.Textures.fillPattern(ctx, 'grass_autumn', 0, 0, w, h);

      // Senderos de adoquín con bordes de piedra
      ctx.fillStyle = '#5c544d';
      ctx.fillRect(44, 246, w - 76, 62);
      ctx.fillRect(283, 163, 72, 254);
      ctx.fillRect(493, 163, 62, 254);
      window.Textures.fillPattern(ctx, 'cobble_path', 46, 248, w - 80, 58);
      window.Textures.fillPattern(ctx, 'cobble_path', 285, 165, 68, 250);
      window.Textures.fillPattern(ctx, 'cobble_path', 495, 165, 58, 250);

      // Charquitos de lluvia con ondas animadas
      const puddles = [[170, 366, 30, 12], [432, 358, 26, 10]];
      puddles.forEach(([px, py, rx, ry], idx) => {
        ctx.fillStyle = 'rgba(116, 178, 218, 0.52)';
        ctx.beginPath();
        ctx.ellipse(px, py, rx, ry, 0, 0, Math.PI * 2);
        ctx.fill();
        const rip = ((tick + idx * 18) % 36) / 36;
        ctx.strokeStyle = `rgba(220, 242, 255, ${0.65 * (1 - rip)})`;
        ctx.lineWidth = 1;
        ctx.beginPath();
        ctx.ellipse(px, py, 3 + rip * 14, 1 + rip * 5, 0, 0, Math.PI * 2);
        ctx.stroke();
      });
    },
    landmarks: [
      { kind: 'university', x: 235, y: 68 },
      { kind: 'bench_rain', x: 118, y: 390 },
      { kind: 'house_small', x: 482, y: 84, roofColor: '#3a6ea5', label: 'FAMILIA' }
    ],
    lamps: [
      { x: 266, y: 244 },
      { x: 478, y: 244 },
      { x: 102, y: 382 }
    ],
    trees: [
      { x: 75, y: 130, type: 'autumn' },
      { x: 165, y: 145, type: 'pine' },
      { x: 440, y: 140, type: 'autumn' },
      { x: 635, y: 135, type: 'pine' },
      { x: 385, y: 440, type: 'autumn' },
      { x: 565, y: 425, type: 'christmas' }
    ],
    colliders: [
      { x: 235, y: 68, w: 168, h: 86 },
      { x: 482, y: 92, w: 76, h: 56 }
    ],
    recuerdos: [
      { id: 'a2_fono', x: 319, y: 186 },
      { id: 'a2_juntos', x: 148, y: 426 },
      { id: 'a2_familia', x: 520, y: 184 },
      { id: 'a2_navidad', x: 524, y: 430 }
    ]
  },

  3: {
    anio: 3,
    tituloPill: 'Año 3 • 2024',
    nombre: 'Bring Me The Horizon & Destino',
    subtitulo: 'Nuestro primer concierto juntos y mil viajes entre nuestras casas',
    spawn: { x: 86, y: 310 },
    nico: { x: 165, y: 300 },
    portal: { x: 642, y: 300, nextYear: 4 },
    weather: 'concert_bmth',
    bgDraw(ctx, w, h) {
      // Izquierda: Recinto de concierto nocturno con textura 16-bit
      window.Textures.fillPattern(ctx, 'concert_bmth', 0, 0, 412, h);
      // Borde luminoso de cancha
      ctx.strokeStyle = 'rgba(255, 46, 99, 0.35)';
      ctx.lineWidth = 2;
      ctx.strokeRect(42, 48, 358, 290);

      // Derecha: Barrio nocturno donde conectan sus dos casas
      window.Textures.fillPattern(ctx, 'grass_night', 412, 0, w - 412, h);

      // Camino de adoquines uniendo el concierto y las dos casas
      ctx.fillStyle = '#4c4154';
      ctx.fillRect(58, 280, 594, 52);
      ctx.fillRect(506, 138, 48, 264);
      window.Textures.fillPattern(ctx, 'cobble_path', 60, 282, 590, 48);
      window.Textures.fillPattern(ctx, 'cobble_path', 508, 140, 44, 260);
    },
    landmarks: [
      { kind: 'bmth_stage', x: 112, y: 66 },
      { kind: 'house_small', x: 492, y: 74, roofColor: '#b5465a', label: 'TU CASA' },
      { kind: 'house_small', x: 492, y: 372, roofColor: '#2d6a8e', label: 'MI CASA' }
    ],
    lamps: [
      { x: 470, y: 278 },
      { x: 576, y: 278 }
    ],
    trees: [
      { x: 64, y: 145, type: 'pine' },
      { x: 375, y: 145, type: 'pine' },
      { x: 635, y: 138, type: 'pine' },
      { x: 120, y: 435, type: 'christmas' },
      { x: 390, y: 440, type: 'pine' }
    ],
    colliders: [
      { x: 112, y: 66, w: 220, h: 102 },
      { x: 492, y: 82, w: 76, h: 56 },
      { x: 492, y: 380, w: 76, h: 56 }
    ],
    recuerdos: [
      { id: 'a3_bmth', x: 222, y: 218 },
      { id: 'a3_casas', x: 530, y: 240 },
      { id: 'a3_salidas', x: 330, y: 392 },
      { id: 'a3_navidad', x: 162, y: 432 }
    ]
  },

  4: {
    anio: 4,
    tituloPill: 'Año 4 • 2025',
    nombre: 'Rafting de Verano y OASIS',
    subtitulo: 'Aventura en el río y el concierto más soñado de mi vida',
    spawn: { x: 84, y: 300 },
    nico: { x: 158, y: 294 },
    portal: { x: 642, y: 300, nextYear: 5 },
    weather: 'oasis',
    bgDraw(ctx, w, h, tick) {
      // Izquierda: Valle verde soleado de verano 16-bit
      window.Textures.fillPattern(ctx, 'grass_summer', 0, 0, 326, h);

      // Riberas rocosas y río caudaloso turquesa
      ctx.fillStyle = '#7a6f66';
      ctx.fillRect(154, 0, 130, h);
      const riverGrad = ctx.createLinearGradient(160, 0, 278, 0);
      riverGrad.addColorStop(0, '#168aad');
      riverGrad.addColorStop(0.5, '#2ec4d6');
      riverGrad.addColorStop(1, '#168aad');
      ctx.fillStyle = riverGrad;
      ctx.fillRect(160, 0, 118, h);

      // Rápidos y espuma blanca animada bajando por el río
      for (let i = 0; i < 20; i++) {
        const ry = ((i * 34 + tick * 2.2) % (h + 40)) - 20;
        const rx = 168 + (i % 4) * 26;
        ctx.fillStyle = i % 2 === 0 ? '#9ef0ff' : '#e0fbff';
        ctx.fillRect(rx, Math.round(ry), 14, 5);
      }
      // Piedritas de río
      ctx.fillStyle = '#5c677d';
      ctx.fillRect(172, 224, 14, 10);
      ctx.fillRect(244, 384, 16, 12);
      ctx.fillStyle = '#e0fbff';
      ctx.fillRect(172, 233, 14, 3);
      ctx.fillRect(244, 395, 16, 3);

      // Derecha: Estadio de OASIS con textura 16-bit
      window.Textures.fillPattern(ctx, 'concert_oasis', 326, 0, w - 326, h);
      ctx.strokeStyle = 'rgba(107, 211, 255, 0.35)';
      ctx.lineWidth = 2;
      ctx.strokeRect(352, 56, 300, 310);

      // Puente de madera detallado con barandas y clavos
      ctx.fillStyle = 'rgba(0, 0, 0, 0.28)';
      ctx.fillRect(134, 330, 218, 9);
      ctx.fillStyle = '#9c6644';
      ctx.fillRect(130, 272, 225, 58);
      for (let bx = 132; bx < 354; bx += 12) {
        ctx.fillStyle = (bx / 12) % 2 === 0 ? '#a87049' : '#945f3b';
        ctx.fillRect(bx, 276, 10, 50);
        ctx.fillStyle = '#582f0e';
        ctx.fillRect(bx + 10, 276, 2, 50);
      }
      // Barandas del puente
      ctx.fillStyle = '#582f0e';
      ctx.fillRect(130, 270, 225, 6);
      ctx.fillRect(130, 326, 225, 6);
      ctx.fillStyle = '#c68642';
      ctx.fillRect(130, 271, 225, 2);
      ctx.fillRect(130, 327, 225, 2);
    },
    landmarks: [
      { kind: 'raft', x: 184, y: 122 },
      { kind: 'oasis_stage', x: 392, y: 66 }
    ],
    lamps: [
      { x: 356, y: 266 },
      { x: 618, y: 266 }
    ],
    trees: [
      { x: 68, y: 118, type: 'pine' },
      { x: 105, y: 190, type: 'pine' },
      { x: 78, y: 425, type: 'pine' },
      { x: 300, y: 125, type: 'pine' },
      { x: 300, y: 430, type: 'pine' },
      { x: 625, y: 432, type: 'christmas' }
    ],
    colliders: [
      { x: 162, y: 0, w: 114, h: 266 },
      { x: 162, y: 334, w: 114, h: 180 },
      { x: 392, y: 66, w: 216, h: 102 }
    ],
    recuerdos: [
      { id: 'a4_rafting', x: 134, y: 168 },
      { id: 'a4_oasis', x: 500, y: 216 },
      { id: 'a4_emocion', x: 430, y: 382 },
      { id: 'a4_navidad', x: 575, y: 432 }
    ]
  },

  5: {
    anio: 5,
    tituloPill: 'Año 5 • 2026-2027',
    nombre: 'Nuestra Cabañita en Osorno',
    subtitulo: 'Nuestro hogar, mi titulación y nuestros 5 años juntos',
    spawn: { x: 352, y: 454 },
    nico: { x: 388, y: 238 },
    portal: null,
    weather: 'snow',
    bgDraw(ctx, w, h) {
      // Fondo nocturno sureño + patio nevado 16-bit
      window.Textures.fillPattern(ctx, 'night_garden', 0, 0, w, 332);
      window.Textures.fillPattern(ctx, 'snow_ground', 0, 326, w, h - 326);

      // Caminito de adoquines cálido hacia la puerta de la cabañita
      ctx.fillStyle = '#5c4d42';
      ctx.fillRect(318, 310, 68, 180);
      window.Textures.fillPattern(ctx, 'cobble_path', 320, 310, 64, 178);

      // Resplandor cálido saliendo desde la cabañita
      const glow = ctx.createRadialGradient(352, 220, 40, 352, 220, 270);
      glow.addColorStop(0, 'rgba(255, 198, 109, 0.28)');
      glow.addColorStop(1, 'rgba(255, 198, 109, 0)');
      ctx.fillStyle = glow;
      ctx.fillRect(0, 0, w, h);
    },
    landmarks: [
      { kind: 'cabin_interior', x: 176, y: 94 }
    ],
    lamps: [
      { x: 300, y: 342 },
      { x: 404, y: 342 }
    ],
    trees: [
      { x: 75, y: 145, type: 'snow' },
      { x: 112, y: 268, type: 'snow' },
      { x: 82, y: 412, type: 'snow' },
      { x: 625, y: 150, type: 'snow' },
      { x: 590, y: 270, type: 'snow' },
      { x: 620, y: 415, type: 'snow' },
      { x: 344, y: 234, type: 'christmas' }
    ],
    colliders: [
      { x: 176, y: 94, w: 352, h: 30 },
      { x: 176, y: 94, w: 16, h: 224 },
      { x: 512, y: 94, w: 16, h: 224 },
      { x: 176, y: 302, w: 134, h: 16 },
      { x: 394, y: 302, w: 134, h: 16 }
    ],
    recuerdos: [
      { id: 'a5_cabanita', x: 240, y: 256 },
      { id: 'a5_titulo', x: 462, y: 184 },
      { id: 'a5_siempre', x: 242, y: 178 },
      { id: 'a5_navidad', x: 462, y: 266 }
    ]
  }
};
