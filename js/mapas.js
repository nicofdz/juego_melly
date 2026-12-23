/**
 * Definición de los 5 mapas (1 escenario único por cada año de la relación).
 * Tamaño del mundo por mapa: 704 x 512 px (22 x 16 tiles de 32 px).
 */
window.MAPAS = {
  1: {
    anio: 1,
    tituloPill: 'Año 1 • 2022',
    nombre: "De las Estrellas al Domino's",
    subtitulo: 'La playa nocturna, Instagram, Domino\'s Pizza y nuestra primera Navidad',
    spawn: { x: 112, y: 290 },
    nico: { x: 200, y: 270 },
    portal: { x: 642, y: 270, nextYear: 2 },
    weather: 'stars',
    bgDraw(ctx, w, h, tick) {
      // Mitad izquierda: Playa de noche + mar animado
      ctx.fillStyle = '#1b264f';
      ctx.fillRect(0, 0, 270, h);
      // Agua animada arriba-izquierda
      ctx.fillStyle = '#14213d';
      ctx.fillRect(0, 0, 240, 170);
      ctx.fillStyle = '#274690';
      for (let i = 0; i < 10; i++) {
        const wx = 12 + i * 22 + Math.sin(tick * 0.05 + i) * 5;
        const wy = 40 + (i % 3) * 42;
        ctx.fillRect(wx, wy, 18, 4);
      }
      // Arena nocturna cálida
      ctx.fillStyle = '#c8aa7e';
      ctx.fillRect(0, 168, 265, h - 168);
      // Espuma de la orilla
      ctx.fillStyle = '#e5f4ff';
      for (let i = 0; i < 14; i++) {
        ctx.fillRect(i * 20, 165 + Math.sin(tick * 0.07 + i) * 3, 14, 5);
      }

      // Mitad derecha: Osorno nocturno (césped oscuro + vereda)
      ctx.fillStyle = '#284b3e';
      ctx.fillRect(265, 0, w - 265, h);
      // Camino de madera/piedra conectando playa con Osorno
      ctx.fillStyle = '#b59d84';
      ctx.fillRect(190, 248, w - 210, 56);
      // Calle de Osorno frente al Domino's y el bus
      ctx.fillStyle = '#3c3e4d';
      ctx.fillRect(310, 326, 340, 62);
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
    trees: [
      { x: 295, y: 120, type: 'pine' },
      { x: 315, y: 455, type: 'pine' },
      { x: 605, y: 430, type: 'christmas' },
      { x: 48, y: 445, type: 'pine' }
    ],
    colliders: [
      { x: 0, y: 0, w: 255, h: 162 },     // Mar
      { x: 355, y: 66, w: 136, h: 78 },   // Edificio Domino's
      { x: 545, y: 100, w: 76, h: 56 }    // Casita
    ],
    recuerdos: [
      { id: 'a1_playa', x: 106, y: 224 },
      { id: 'a1_instagram', x: 196, y: 392 },
      { id: 'a1_dominos', x: 410, y: 178 },
      { id: 'a1_familia', x: 584, y: 186 },
      { id: 'a1_navidad', x: 565, y: 432 }
    ]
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
    bgDraw(ctx, w, h) {
      // Parque universitario lluvioso del sur
      ctx.fillStyle = '#335946';
      ctx.fillRect(0, 0, w, h);
      // Senderos de adoquín
      ctx.fillStyle = '#9e9589';
      ctx.fillRect(46, 248, w - 80, 58);
      ctx.fillRect(285, 165, 68, 250);
      ctx.fillRect(495, 165, 58, 250);
      // Charquitos de lluvia reflejando el cielo
      ctx.fillStyle = 'rgba(132, 189, 224, 0.45)';
      ctx.beginPath();
      ctx.ellipse(165, 368, 28, 11, 0, 0, Math.PI * 2);
      ctx.ellipse(435, 360, 24, 9, 0, 0, Math.PI * 2);
      ctx.fill();
    },
    landmarks: [
      { kind: 'university', x: 235, y: 68 },
      { kind: 'bench_rain', x: 118, y: 390 },
      { kind: 'house_small', x: 482, y: 84, roofColor: '#3a6ea5', label: 'FAMILIA' }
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
      // Noche de concierto + zona de barrio
      ctx.fillStyle = '#1b142e';
      ctx.fillRect(0, 0, w, h);
      // Cancha / recinto de concierto (izquierda-centro)
      ctx.fillStyle = '#291f42';
      ctx.fillRect(42, 48, 360, 290);
      // Zona tranquila derecha (nuestras casas)
      ctx.fillStyle = '#253d38';
      ctx.fillRect(410, 0, w - 410, h);
      // Camino con corazones entre las dos casas
      ctx.fillStyle = '#8b7b8f';
      ctx.fillRect(60, 282, 590, 48);
      ctx.fillRect(508, 140, 44, 260);
    },
    landmarks: [
      { kind: 'bmth_stage', x: 112, y: 66 },
      { kind: 'house_small', x: 492, y: 74, roofColor: '#b5465a', label: 'TU CASA' },
      { kind: 'house_small', x: 492, y: 372, roofColor: '#2d6a8e', label: 'MI CASA' }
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
      // Izquierda: Valle verde de verano + río turquesa de rafting
      ctx.fillStyle = '#3b7a4a';
      ctx.fillRect(0, 0, 325, h);

      // Río caudaloso vertical con espuma animada
      ctx.fillStyle = '#1ca3c7';
      ctx.fillRect(160, 0, 118, h);
      ctx.fillStyle = '#53d2ec';
      for (let i = 0; i < 16; i++) {
        const ry = (i * 38 + tick * 2.4) % (h + 40) - 20;
        const rx = 172 + (i % 3) * 32;
        ctx.fillRect(rx, ry, 18, 6);
      }

      // Derecha: Estadio nocturno/atardecer de OASIS
      ctx.fillStyle = '#1c2a48';
      ctx.fillRect(325, 0, w - 325, h);
      ctx.fillStyle = '#253961';
      ctx.fillRect(352, 56, 300, 310);

      // Puente de madera cruzando el río hacia el estadio
      ctx.fillStyle = '#9c6644';
      ctx.fillRect(130, 272, 225, 58);
      ctx.fillStyle = '#6f452d';
      for (let bx = 138; bx < 350; bx += 18) {
        ctx.fillRect(bx, 272, 4, 58);
      }
      ctx.fillRect(130, 272, 225, 5);
      ctx.fillRect(130, 325, 225, 5);
    },
    landmarks: [
      { kind: 'raft', x: 184, y: 122 },
      { kind: 'oasis_stage', x: 392, y: 66 }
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
      { x: 162, y: 0, w: 114, h: 266 },     // Río arriba del puente
      { x: 162, y: 334, w: 114, h: 180 },   // Río abajo del puente
      { x: 392, y: 66, w: 216, h: 102 }     // Escenario OASIS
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
    tituloPill: 'Año 5 • 2026',
    nombre: 'Nuestra Cabañita en Osorno',
    subtitulo: 'Nuestro hogar, mi titulación y nuestra Navidad juntos ♥',
    spawn: { x: 352, y: 454 },
    nico: { x: 388, y: 238 },
    portal: null, // Final del viaje: hablar con Nico junto al árbol
    weather: 'snow',
    bgDraw(ctx, w, h) {
      // Noche nevada mágica en Osorno
      ctx.fillStyle = '#1b2b44';
      ctx.fillRect(0, 0, w, h);
      // Patio nevado
      ctx.fillStyle = '#dbe8f5';
      ctx.fillRect(0, 326, w, h - 326);
      // Caminito cálido a la puerta de la cabañita
      ctx.fillStyle = '#a98467';
      ctx.fillRect(320, 310, 64, 175);
      // Brillo cálido saliendo de la cabañita
      const glow = ctx.createRadialGradient(352, 210, 40, 352, 210, 260);
      glow.addColorStop(0, 'rgba(255, 198, 109, 0.25)');
      glow.addColorStop(1, 'rgba(255, 198, 109, 0)');
      ctx.fillStyle = glow;
      ctx.fillRect(0, 0, w, h);
    },
    landmarks: [
      { kind: 'cabin_interior', x: 176, y: 94 }
    ],
    trees: [
      { x: 75, y: 145, type: 'snow' },
      { x: 112, y: 268, type: 'snow' },
      { x: 82, y: 412, type: 'snow' },
      { x: 625, y: 150, type: 'snow' },
      { x: 590, y: 270, type: 'snow' },
      { x: 620, y: 415, type: 'snow' },
      { x: 344, y: 234, type: 'christmas' } // ¡El Gran Árbol de Navidad dentro de la cabañita!
    ],
    colliders: [
      // Paredes de la cabañita con abertura en la puerta (x: 310..394)
      { x: 176, y: 94, w: 352, h: 30 },     // Pared norte
      { x: 176, y: 94, w: 16, h: 224 },     // Pared oeste
      { x: 512, y: 94, w: 16, h: 224 },     // Pared este
      { x: 176, y: 302, w: 134, h: 16 },    // Pared sur izq
      { x: 394, y: 302, w: 134, h: 16 }     // Pared sur der
    ],
    recuerdos: [
      { id: 'a5_cabanita', x: 240, y: 256 },
      { id: 'a5_titulo', x: 462, y: 184 },
      { id: 'a5_siempre', x: 242, y: 178 },
      { id: 'a5_navidad', x: 462, y: 266 }
    ]
  }
};
