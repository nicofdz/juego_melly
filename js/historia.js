/**
 * ============================================================
 *  NUESTROS 5 AÑOS — NICO & MELLY
 *  ★ ARCHIVO PRINCIPAL DE HISTORIA, TEXTOS Y FOTOS ★
 * ============================================================
 *
 *  ¿Cómo agregar tus fotos?
 *  1. Copia tus fotos dentro de la carpeta:  fotos/
 *  2. Ponles el nombre indicado en `fotoBase` (por ejemplo: anio1_dominos.jpg)
 *     Acepta automáticamente: .jpg, .jpeg, .png o .webp
 *  3. Si algún recuerdo todavía no tiene foto, el juego muestra una
 *     tarjeta bonita con su ícono automáticamente (nunca se verá rota).
 *
 *  También puedes editar cualquier texto, fecha o la carta final aquí mismo.
 */

window.HISTORIA = {
  personajes: {
    jugadora: 'Melly',
    companero: 'Nico'
  },

  /**
   * Carta final que se abre al terminar el Año 5 junto al árbol de Navidad.
   * ¡Personalízala todo lo que quieras!
   */
  cartaFinal: {
    fecha: 'Osorno, 25/12/2026',
    titulo: 'Para mi Melly, por estos casi 5 años juntos',
    cuerpo:
`Amor,

Quise hacerte este pequeño juego para que pudiéramos volver a caminar juntos por nuestra historia, desde esa noche mirando las estrellas en la playa y nuestra primera cita en el Domino's Pizza, hasta hoy, viviendo juntos en nuestra propia cabañita en Osorno.

En estos casi 5 años nos hemos reído, hemos llorado, nos hemos enojado y siempre hemos elegido volver a abrazarnos y arreglar todo. Me llena de orgullo verte crecer en tu carrera de Fonoaudiología, haber saltado juntos en Bring Me The Horizon, haber cumplido el sueño de ver a Oasis contigo, remar juntos en el rafting y tenerte a mi lado cuando me titulé.

Gracias por acompañarme en mis turnos de noche al principio, por llegar a mi vida y por hacer que cualquier lugar se sienta como hogar cuando estás conmigo.

Feliz Navidad, mi vida. Que vengan muchísimos años, conciertos, viajes y Navidades más de la mano.`,
    firma: 'Te amo muchísimo, Nico ♥'
  },

  /**
   * Recuerdos de cada año (5 mapas, 1 por año).
   * Cada recuerdo está vinculado por su `id` a un objeto brillante del mapa.
   */
  recuerdos: {
    // ==================== AÑO 1 (2022) ====================
    a1_playa: {
      anio: 1,
      etiqueta: 'Año 1 • El Comienzo',
      fecha: 'Verano 2022',
      lugar: 'En la playa, bajo las estrellas',
      emoji: '🌌',
      fotoBase: 'fotos/anio1_playa',
      titulo: 'Recostados viendo las estrellas',
      texto:
        'La primera vez que pasamos un momento realmente especial juntos. Nos quedamos hasta tarde recostados en la arena mirando las estrellas y fumando, sin saber todavía que ahí empezaba la historia más linda de mi vida.'
    },
    a1_instagram: {
      anio: 1,
      etiqueta: 'Año 1 • Madrugadas',
      fecha: '2022',
      lugar: 'Mensajes por Instagram',
      emoji: '📱',
      fotoBase: 'fotos/anio1_instagram',
      titulo: 'Acompañándome en los turnos de noche',
      texto:
        'Después de esa noche empezamos a hablar por Instagram mientras yo trabajaba de noche. Tú te quedabas despierta acompañándome hasta tarde, y cada mensaje tuyo me hacía esperar el siguiente turno solo para seguir hablando contigo.'
    },
    a1_dominos: {
      anio: 1,
      etiqueta: 'Año 1 • Primera Cita',
      fecha: '2022',
      lugar: "Domino's Pizza, Osorno",
      emoji: '🍕',
      fotoBase: 'fotos/anio1_dominos',
      titulo: "Domino's Pizza y el 'Sí'",
      texto:
        'Me animé a invitarte a salir a Osorno y fuimos al Domino\'s Pizza. Nos reímos, conversamos sin parar y al final me lancé y te pedí pololeo. ¡Dijiste que sí! Después caminamos de la mano felices antes de volver cada uno a su casa en bus.'
    },
    a1_familia: {
      anio: 1,
      etiqueta: 'Año 1 • En Familia',
      fecha: '2022',
      lugar: 'Casa y salida al mar',
      emoji: '🌊',
      fotoBase: 'fotos/anio1_familia',
      titulo: 'Mi casa, mis papás y un día en el mar',
      texto:
        'Llegaste por primera vez a mi casa, conociste a mis papás, dormimos juntos por primera vez y hasta nos fuimos al mar con mis papás y la familia de mi tía. Desde ahí ya eras parte de mi mundo.'
    },
    a1_navidad: {
      anio: 1,
      etiqueta: 'Año 1 • Fiestas',
      fecha: '25/12/2022',
      lugar: 'Primera Navidad y Año Nuevo',
      emoji: '🎄',
      fotoBase: 'fotos/anio1_navidad',
      titulo: 'Nuestra primera Navidad juntos',
      texto:
        'Cerramos nuestro primer año celebrando nuestra primera Navidad y Año Nuevo juntos. El primero de muchos brindis deseando seguir de la mano.'
    },

    // ==================== AÑO 2 (2023) ====================
    a2_fono: {
      anio: 2,
      etiqueta: 'Año 2 • Orgullo',
      fecha: 'Marzo 2023',
      lugar: 'Universidad • Fonoaudiología',
      emoji: '🎓',
      fotoBase: 'fotos/anio2_fono',
      titulo: 'Comienzo de Fonoaudiología',
      texto:
        'Este año empezaste tu carrera universitaria de Fonoaudiología. No sabes el orgullo gigante que sentí al verte dar ese paso y perseguir tu sueño. Siempre voy a ser tu fan número uno.'
    },
    a2_juntos: {
      anio: 2,
      etiqueta: 'Año 2 • Siempre Unidos',
      fecha: '2023',
      lugar: 'Entre lluvia y abrazos',
      emoji: '☔',
      fotoBase: 'fotos/anio2_juntos',
      titulo: 'Reímos, lloramos y siempre lo arreglamos',
      texto:
        'No todo es perfecto, y este año también tuvimos risas, lágrimas y peleas. Pero lo que más amo de nosotros es que nunca nos rendimos: siempre conversamos, arreglamos todo y salimos más fuertes.'
    },
    a2_familia: {
      anio: 2,
      etiqueta: 'Año 2 • Momentos',
      fecha: '2023',
      lugar: 'Salidas en familia',
      emoji: '🚗',
      fotoBase: 'fotos/anio2_familia',
      titulo: 'Más paseos y recuerdos en familia',
      texto:
        'Seguimos compartiendo salidas con mis padres, almuerzos, risas y tardes largas. Cada salida contigo se volvía automáticamente mi panorama favorito.'
    },
    a2_navidad: {
      anio: 2,
      etiqueta: 'Año 2 • Fiestas',
      fecha: '25/12/2023',
      lugar: 'Navidad y Año Nuevo',
      emoji: '✨',
      fotoBase: 'fotos/anio2_navidad',
      titulo: 'Segunda Navidad y Año Nuevo',
      texto:
        'Otro año cerrándolo juntos, abrazados en Navidad y recibiendo el Año Nuevo con más cariño y complicidad que nunca.'
    },

    // ==================== AÑO 3 (2024) ====================
    a3_bmth: {
      anio: 3,
      etiqueta: 'Año 3 • Concierto',
      fecha: '2024',
      lugar: 'Bring Me The Horizon Live',
      emoji: '🤘',
      fotoBase: 'fotos/anio3_bmth',
      titulo: 'Nuestro primer concierto: BMTH',
      texto:
        '¡Nuestro primer concierto juntos! Fuimos a ver a Bring Me The Horizon y la pasamos increíble. Saltar, cantar y vivir esa energía contigo fue inolvidable.'
    },
    a3_casas: {
      anio: 3,
      etiqueta: 'Año 3 • Nosotros',
      fecha: '2024',
      lugar: 'De tu casa a la mía',
      emoji: '🏡',
      fotoBase: 'fotos/anio3_casas',
      titulo: 'Idas y vueltas por vernos',
      texto:
        'Un año entero saliendo, yendo yo a tu casa y tú a la mía. No importaba el viaje ni la hora, cualquier ratito juntos valía todo el esfuerzo.'
    },
    a3_salidas: {
      anio: 3,
      etiqueta: 'Año 3 • Citas',
      fecha: '2024',
      lugar: 'Nuestras salidas',
      emoji: '🎟️',
      fotoBase: 'fotos/anio3_salidas',
      titulo: 'Coleccionando panoramas',
      texto:
        'Entre conciertos, comida rica y risas interminables, en el tercer año confirmé que contigo hasta el día más normal se siente especial.'
    },
    a3_navidad: {
      anio: 3,
      etiqueta: 'Año 3 • Fiestas',
      fecha: '25/12/2024',
      lugar: 'Tercera Navidad juntos',
      emoji: '🎄',
      fotoBase: 'fotos/anio3_navidad',
      titulo: 'Tercera Navidad y Año Nuevo',
      texto:
        'Ya era nuestra tradición favorita: terminar el año juntos, agradeciendo por todo lo vivido y soñando con lo que venía.'
    },

    // ==================== AÑO 4 (2025) ====================
    a4_rafting: {
      anio: 4,
      etiqueta: 'Año 4 • Aventura',
      fecha: 'Verano 2025',
      lugar: 'Rafting en el río',
      emoji: '🚣',
      fotoBase: 'fotos/anio4_rafting',
      titulo: 'Rafting de verano los dos juntos',
      texto:
        '¡Qué tremenda aventura! Nos lanzamos al río a hacer rafting en pleno verano, remando entre las olas, mojándonos enteros y muertos de la risa. El mejor equipo dentro y fuera del agua.'
    },
    a4_oasis: {
      anio: 4,
      etiqueta: 'Año 4 • Sueño Cumplido',
      fecha: '2025',
      lugar: 'OASIS Live',
      emoji: '🎸',
      fotoBase: 'fotos/anio4_oasis',
      titulo: 'El concierto de OASIS',
      texto:
        'El concierto que más esperaba en mi vida y del que estaba más emocionado… y tuve la suerte de vivirlo contigo al lado. Cantar esos temazos abrazados es un recuerdo que me voy a llevar para siempre.'
    },
    a4_emocion: {
      anio: 4,
      etiqueta: 'Año 4 • Música',
      fecha: '2025',
      lugar: 'Noche inolvidable',
      emoji: '🌟',
      fotoBase: 'fotos/anio4_emocion',
      titulo: 'Viviendo sueños de la mano',
      texto:
        'Cuatro años cumpliendo metas, aventuras y conciertos soñados. Contigo cada sueño se siente el doble de grande y el doble de feliz.'
    },
    a4_navidad: {
      anio: 4,
      etiqueta: 'Año 4 • Fiestas',
      fecha: '25/12/2025',
      lugar: 'Rumbo al quinto año',
      emoji: '🎆',
      fotoBase: 'fotos/anio4_navidad',
      titulo: 'Antes de nuestro gran paso',
      texto:
        'Otra Navidad y Año Nuevo juntos, ya sabiendo en el fondo que pronto empezaríamos la etapa más linda de todas.'
    },

    // ==================== AÑO 5 (2026) ====================
    a5_cabanita: {
      anio: 5,
      etiqueta: 'Año 5 • Nuestro Hogar',
      fecha: '2026',
      lugar: 'Nuestra cabañita en Osorno',
      emoji: '🔑',
      fotoBase: 'fotos/anio5_cabanita',
      titulo: 'Nos mudamos juntos a Osorno',
      texto:
        '¡Lo logramos! Nos mudamos a vivir juntos en pareja a nuestra cabañita en Osorno. Despertar contigo cada día y armar nuestro propio hogar es el sueño más lindo que hemos cumplido.'
    },
    a5_titulo: {
      anio: 5,
      etiqueta: 'Año 5 • Gran Logro',
      fecha: '2026',
      lugar: 'Mi Titulación',
      emoji: '🎓',
      fotoBase: 'fotos/anio5_titulo',
      titulo: 'Me titulé y estuviste ahí para mí',
      texto:
        'Este año me titulé, y tenerte ahí apoyándome, celebrando conmigo y creyendo en mí hizo que ese logro significara el mundo entero. Gracias por estar siempre.'
    },
    a5_siempre: {
      anio: 5,
      etiqueta: 'Año 5 • Casi 5 Años',
      fecha: '2026',
      lugar: 'Nuestra historia',
      emoji: '❤️',
      fotoBase: 'fotos/anio5_siempre',
      titulo: 'Hemos pasado de todo, siempre juntos',
      texto:
        'Ya casi cumplimos 5 años. Hemos pasado de todo, pero aquí seguimos: eligiéndonos cada día, riéndonos como en el Domino\'s y construyendo una vida juntos.'
    },
    a5_navidad: {
      anio: 5,
      etiqueta: 'Año 5 • Navidad en Casa',
      fecha: '25/12/2026',
      lugar: 'Nuestra cabañita, Osorno',
      emoji: '🎄',
      fotoBase: 'fotos/anio5_navidad',
      titulo: 'Navidad y Año Nuevo en nuestra cabañita',
      texto:
        'Esta Navidad y Año Nuevo tienen un sabor distinto: los celebramos en nuestro propio rinconcito en Osorno. ¡Acércate a Nico junto al árbol de Navidad para tu sorpresa final!'
    }
  },

  /**
   * Diálogos de Nico en cada año (antes y después de juntar los recuerdos del mapa).
   */
  dialogosNico: {
    1: {
      bienvenida: [
        '¡Hola, Melly! Bienvenida a nuestro pequeño viaje por estos casi 5 años juntos ♥',
        'Estamos en el Año 1: nuestra noche de estrellas en la playa y el Domino\'s Pizza de Osorno donde te pedí pololeo.',
        'Recorre el mapa y toca los 5 recuerdos brillantes. Cuando los juntes todos, se abrirá el portal al Año 2.'
      ],
      faltan: [
        'Todavía quedan recuerdos brillando en nuestro Año 1. ¡Explora la playa, el Domino\'s y la casita!'
      ],
      completo: [
        '¡Juntaste todos los recuerdos del Año 1! Qué lindo acordarse de ese comienzo en la playa y el Domino\'s 🍕♥',
        'El portal dorado de la derecha ya está abierto. ¡Vamos al Año 2!'
      ]
    },
    2: {
      bienvenida: [
        '¡Llegamos al Año 2! Aquí empezó tu carrera de Fonoaudiología, uno de los momentos en que más orgulloso me sentí de ti.',
        'También tuvimos lluvia, risas, lágrimas y peleas… pero siempre lo arreglamos todo. ¡Encuentra los 4 recuerdos!'
      ],
      faltan: [
        'Aún faltan algunos recuerdos del Año 2 por descubrir. Pasa por la facultad de Fonoaudiología y la banquita bajo la lluvia.'
      ],
      completo: [
        '¡Completaste el Año 2! Cada etapa contigo nos hizo más fuertes. ¡Cruza el portal al Año 3 que se viene el rock! 🤘'
      ]
    },
    3: {
      bienvenida: [
        '¡Bienvenida al Año 3! ¿Escuchas eso? ¡Es nuestro primer concierto juntos: Bring Me The Horizon! 🎸🔥',
        'Entre ir de tu casa a la mía y saltar en BMTH, este año fue increíble. Junta los 4 recuerdos para seguir.'
      ],
      faltan: [
        '¡Faltan recuerdos en el Año 3! Revisa frente al escenario de BMTH y el camino entre nuestras casas.'
      ],
      completo: [
        '¡Qué conciertazo fue BMTH contigo! Ya se abrió el portal al Año 4: prepárate para el río… y para el concierto más esperado.'
      ]
    },
    4: {
      bienvenida: [
        '¡Año 4! A la izquierda está nuestro rafting de verano en el río, y a la derecha… ¡el escenario de OASIS! 🎸✨',
        'No sabes lo feliz que me hizo vivir ese concierto contigo. Explora los 4 recuerdos de este año.'
      ],
      faltan: [
        'Todavía quedan recuerdos por recoger entre la balsa de rafting y el estadio de OASIS.'
      ],
      completo: [
        '¡Completaste el Año 4! Rafting y OASIS juntos… qué nivel de año. Ahora cruza el portal hacia nuestro lugar favorito: el Año 5 🏡'
      ]
    },
    5: {
      bienvenida: [
        '¡Bienvenida a nuestra cabañita en Osorno, amor! ♥ Aquí estamos cumpliendo casi 5 años juntos.',
        'Recorre los 4 recuerdos de este año (nuestra mudanza, mi titulación y nuestra Navidad aquí) y luego vuelve a hablar conmigo junto al árbol.'
      ],
      faltan: [
        'Recoge primero los 4 recuerdos de nuestra cabañita en Osorno y vuelve conmigo junto al árbol de Navidad para abrir tu carta ♥'
      ],
      completo: [
        '¡Encontraste todos los recuerdos de nuestros casi 5 años, Melly! 🎄✨',
        'Desde esa noche mirando las estrellas hasta hoy en nuestra cabañita en Osorno… gracias por caminar cada paso conmigo.',
        'Feliz Navidad, amor. Aquí tienes mi carta para ti ♥'
      ]
    }
  }
};
