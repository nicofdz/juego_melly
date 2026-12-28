/**
 * ============================================================
 *  NUESTROS 5 AÑOS — NICO & MELLY
 *  ARCHIVO PRINCIPAL DE HISTORIA, TEXTOS Y FOTOS
 * ============================================================
 *
 *  ¿Cómo agregar tus fotos?
 *  1. Copia tus fotos dentro de la carpeta:  fotos/
 *  2. Ponles el nombre indicado en `fotoBase` (por ejemplo: anio1_dominos.jpg)
 *     Acepta automáticamente: .jpg, .jpeg, .png o .webp
 *  3. Si algún recuerdo todavía no tiene foto, el juego muestra una
 *     tarjeta con su ícono pixel art automáticamente.
 */

window.HISTORIA = {
  personajes: {
    jugadora: 'Melly',
    companero: 'Nico'
  },

  /**
   * Carta final de Aniversario N° 5 (15/01/2027).
   * ¡Personalízala todo lo que quieras!
   */
  cartaFinal: {
    fecha: 'Osorno, 15/01/2027',
    titulo: 'Para mi Melly, por nuestros 5 años juntos',
    cuerpo:
`Amor,

Quise hacerte este pequeño juego para que pudiéramos volver a caminar juntos por nuestra historia, desde esa noche mirando las estrellas en la playa y nuestra primera cita en el Domino's Pizza, hasta hoy, celebrando 5 años viviendo juntos en nuestra propia cabañita en Osorno.

En estos 5 años nos hemos reído, hemos llorado, nos hemos enojado y siempre hemos elegido volver a abrazarnos y arreglar todo. Me llena de orgullo verte crecer en tu carrera de Fonoaudiología, haber saltado juntos en Bring Me The Horizon, haber cumplido el sueño de ver a Oasis contigo, remar juntos en el rafting y tenerte a mi lado cuando me titulé.

Gracias por acompañarme en mis turnos de noche al principio, por llegar a mi vida y por hacer que cualquier lugar se sienta como hogar cuando estás conmigo.

Feliz quinto aniversario, mi vida. Que vengan muchísimos años, conciertos, viajes y aventuras más de la mano.`,
    firma: 'Te amo muchísimo, Nico'
  },

  /**
   * Recuerdos de cada año (5 mapas, 1 por año).
   * `icon` referencia un ícono pixel art 12x12 en js/pixel_icons.js (sin emojis).
   */
  recuerdos: {
    // ==================== AÑO 1 (2022) ====================
    a1_playa: {
      anio: 1,
      etiqueta: 'Año 1 • El Comienzo',
      fecha: 'Verano 2022',
      lugar: 'En la playa, bajo las estrellas',
      icon: 'stars',
      fotos: [
        { src: 'fotos/2022/Noche_playa/1.JPG', caption: 'Noche en la playa (1/3)' },
        { src: 'fotos/2022/Noche_playa/2.jpg', caption: 'Noche en la playa (2/3)' },
        { src: 'fotos/2022/Noche_playa/3.jpg', caption: 'Noche en la playa (3/3)' }
      ],
      titulo: 'Recostados viendo las estrellas',
      texto:
        'La primera vez que pasamos un momento realmente especial juntos. Nos quedamos hasta tarde recostados en la arena mirando las estrellas y fumando, sin saber todavía que ahí empezaba la historia más linda de mi vida.'
    },
    a1_instagram: {
      anio: 1,
      etiqueta: 'Año 1 • Madrugadas',
      fecha: '2022',
      lugar: 'Mensajes por Instagram',
      icon: 'phone',
      fotoBase: 'fotos/anio1_instagram',
      titulo: 'Acompañándome en los turnos de noche',
      texto:
        'Después de esa noche empezamos a hablar por Instagram mientras yo trabajaba de noche. Tú te quedabas despierta acompañándome hasta tarde, y cada mensaje tuyo me hacía esperar el siguiente turno solo para seguir hablando contigo.'
    },
    a1_dominos: {
      anio: 1,
      etiqueta: 'Año 1 • Primera Cita',
      fecha: '15/01/2022',
      lugar: "Domino's Pizza, Osorno",
      icon: 'pizza',
      fotos: [
        { src: 'fotos/2022/Cita_osorno_dominos/1.JPG', caption: "Nuestra cita en Domino's (1/4)" },
        { src: 'fotos/2022/Cita_osorno_dominos/2.jpg', caption: "Nuestra cita en Domino's (2/4)" },
        { src: 'fotos/2022/Cita_osorno_dominos/3.jpg', caption: "Nuestra cita en Domino's (3/4)" },
        { src: 'fotos/2022/Cita_osorno_dominos/4.jpg', caption: "Nuestra cita en Domino's (4/4)" }
      ],
      titulo: "Domino's Pizza y el 'Sí'",
      texto:
        "Me animé a invitarte a salir a Osorno y fuimos al Domino's Pizza. Nos reímos, conversamos sin parar y al final me lancé y te pedí pololeo. ¡Dijiste que sí! Después caminamos de la mano felices antes de volver cada uno a su casa en bus."
    },
    a1_mi_casa: {
      anio: 1,
      etiqueta: 'Año 1 • Mi Casa',
      fecha: '2022',
      lugar: 'Tu primera vez en mi casa',
      icon: 'house',
      fotos: [
        { src: 'fotos/2022/mi_casa/1.jpg', caption: 'En mi casa juntos (1/4)' },
        { src: 'fotos/2022/mi_casa/2.jpg', caption: 'En mi casa juntos (2/4)' },
        { src: 'fotos/2022/mi_casa/3.jpg', caption: 'En mi casa juntos (3/4)' },
        { src: 'fotos/2022/mi_casa/4.jpg', caption: 'En mi casa juntos (4/4)' }
      ],
      titulo: 'Tu primera vez en mi casa',
      texto:
        'Llegaste por primera vez a mi casa, conociste a mis papás y dormimos juntos por primera vez. Desde ese día sentí que ya eras parte de mi familia y de mi mundo.'
    },
    a1_familia: {
      anio: 1,
      etiqueta: 'Año 1 • En Familia',
      fecha: '2022',
      lugar: 'Primera salida al mar con mi familia',
      icon: 'wave',
      fotos: [
        { src: 'fotos/2022/primera_salida_con_mi_familia/1.jpg', caption: 'Salida al mar en familia (1/4)' },
        { src: 'fotos/2022/primera_salida_con_mi_familia/2.jpg', caption: 'Salida al mar en familia (2/4)' },
        { src: 'fotos/2022/primera_salida_con_mi_familia/3.jpg', caption: 'Salida al mar en familia (3/4)' },
        { src: 'fotos/2022/primera_salida_con_mi_familia/4.JPG', caption: 'Salida al mar en familia (4/4)' }
      ],
      titulo: 'Un día en el mar con mi familia',
      texto:
        'Nuestra primera salida juntos al mar con mis papás y la familia de mi tía. Ver lo bien que encajaste con todos y disfrutar ese día contigo fue inolvidable.'
    },
    a1_trapi: {
      anio: 1,
      etiqueta: 'Año 1 • Paseo',
      fecha: '2022',
      lugar: 'Tarde en Trapi',
      icon: 'flower',
      fotos: [
        { src: 'fotos/2022/Tarde_trapi/1.jpg', caption: 'Tarde en Trapi (1/3)' },
        { src: 'fotos/2022/Tarde_trapi/2.jpg', caption: 'Tarde en Trapi (2/3)' },
        { src: 'fotos/2022/Tarde_trapi/3.jpg', caption: 'Tarde en Trapi (3/3)' }
      ],
      titulo: 'Nuestra tarde en Trapi',
      texto:
        'Una tarde preciosa paseando juntos en Trapi. De esos momentos simples y felices del 2022 que uno guarda para siempre.'
    },
    a1_navidad: {
      anio: 1,
      etiqueta: 'Año 1 • Galería 2022 y Fiestas',
      fecha: '25/12/2022',
      lugar: 'Recuerdos del 2022 y Primera Navidad',
      icon: 'tree_xmas',
      fotos: [
        { src: 'fotos/2022/recuerdos_2022/1_gillbert.jpg', caption: 'Gilbert (1/20)' },
        { src: 'fotos/2022/recuerdos_2022/2_kuki.JPG', caption: 'Kuki (2/20)' },
        { src: 'fotos/2022/recuerdos_2022/3.jpg', caption: 'Recuerdo 2022 (3/20)' },
        { src: 'fotos/2022/recuerdos_2022/4.jpg', caption: 'Recuerdo 2022 (4/20)' },
        { src: 'fotos/2022/recuerdos_2022/5.jpg', caption: 'Recuerdo 2022 (5/20)' },
        { src: 'fotos/2022/recuerdos_2022/6.jpg', caption: 'Recuerdo 2022 (6/20)' },
        { src: 'fotos/2022/recuerdos_2022/7.JPG', caption: 'Recuerdo 2022 (7/20)' },
        { src: 'fotos/2022/recuerdos_2022/8.JPG', caption: 'Recuerdo 2022 (8/20)' },
        { src: 'fotos/2022/recuerdos_2022/9.jpg', caption: 'Recuerdo 2022 (9/20)' },
        { src: 'fotos/2022/recuerdos_2022/10.jpg', caption: 'Recuerdo 2022 (10/20)' },
        { src: 'fotos/2022/recuerdos_2022/11.JPG', caption: 'Recuerdo 2022 (11/20)' },
        { src: 'fotos/2022/recuerdos_2022/12.jpg', caption: 'Recuerdo 2022 (12/20)' },
        { src: 'fotos/2022/recuerdos_2022/13.jpg', caption: 'Recuerdo 2022 (13/20)' },
        { src: 'fotos/2022/recuerdos_2022/14.jpg', caption: 'Recuerdo 2022 (14/20)' },
        { src: 'fotos/2022/recuerdos_2022/15.jpg', caption: 'Recuerdo 2022 (15/20)' },
        { src: 'fotos/2022/recuerdos_2022/16.jpg', caption: 'Recuerdo 2022 (16/20)' },
        { src: 'fotos/2022/recuerdos_2022/17.jpg', caption: 'Recuerdo 2022 (17/20)' },
        { src: 'fotos/2022/recuerdos_2022/18.jpg', caption: 'Recuerdo 2022 (18/20)' },
        { src: 'fotos/2022/recuerdos_2022/19.jpg', caption: 'Recuerdo 2022 (19/20)' },
        { src: 'fotos/2022/recuerdos_2022/20.JPG', caption: 'Recuerdo 2022 (20/20)' }
      ],
      titulo: 'Nuestros recuerdos del 2022 y primera Navidad',
      texto:
        'Desliza para recorrer 20 momentos inolvidables de nuestro primer año juntos (¡con Gilbert y Kuki incluidos!) hasta cerrar celebrando nuestra primera Navidad y Año Nuevo de la mano.'
    },

    // ==================== AÑO 2 (2023) ====================
    a2_fono: {
      anio: 2,
      etiqueta: 'Año 2 • Orgullo',
      fecha: 'Marzo 2023',
      lugar: 'Universidad • Fonoaudiología',
      icon: 'gradcap',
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
      icon: 'umbrella',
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
      icon: 'car',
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
      icon: 'sparkle',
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
      icon: 'rock',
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
      icon: 'house',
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
      icon: 'ticket',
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
      icon: 'tree_xmas',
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
      icon: 'raft',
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
      icon: 'guitar',
      fotoBase: 'fotos/anio4_oasis',
      titulo: 'El concierto de OASIS',
      texto:
        'El concierto que más esperaba en mi vida y del que estaba más emocionado... y tuve la suerte de vivirlo contigo al lado. Cantar esos temazos abrazados es un recuerdo que me voy a llevar para siempre.'
    },
    a4_emocion: {
      anio: 4,
      etiqueta: 'Año 4 • Música',
      fecha: '2025',
      lugar: 'Noche inolvidable',
      icon: 'star',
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
      icon: 'firework',
      fotoBase: 'fotos/anio4_navidad',
      titulo: 'Antes de nuestro gran paso',
      texto:
        'Otra Navidad y Año Nuevo juntos, ya sabiendo en el fondo que pronto empezaríamos la etapa más linda de todas.'
    },

    // ==================== AÑO 5 (2026-2027) ====================
    a5_cabanita: {
      anio: 5,
      etiqueta: 'Año 5 • Nuestro Hogar',
      fecha: '2026',
      lugar: 'Nuestra cabañita en Osorno',
      icon: 'key',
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
      icon: 'gradcap',
      fotoBase: 'fotos/anio5_titulo',
      titulo: 'Me titulé y estuviste ahí para mí',
      texto:
        'Este año me titulé, y tenerte ahí apoyándome, celebrando conmigo y creyendo en mí hizo que ese logro significara el mundo entero. Gracias por estar siempre.'
    },
    a5_siempre: {
      anio: 5,
      etiqueta: 'Año 5 • 5 Años Juntos',
      fecha: '15/01/2027',
      lugar: 'Nuestra historia',
      icon: 'heart',
      fotoBase: 'fotos/anio5_siempre',
      titulo: 'Hemos pasado de todo, siempre juntos',
      texto:
        "Ya cumplimos 5 años juntos. Hemos pasado de todo, pero aquí seguimos: eligiéndonos cada día, riéndonos como en el Domino's y construyendo una vida juntos."
    },
    a5_navidad: {
      anio: 5,
      etiqueta: 'Año 5 • Aniversario en Casa',
      fecha: '15/01/2027',
      lugar: 'Nuestra cabañita, Osorno',
      icon: 'cake',
      fotoBase: 'fotos/anio5_navidad',
      titulo: 'Celebrando en nuestra cabañita',
      texto:
        'Pasamos Navidad, Año Nuevo y ahora nuestros 5 años juntos en nuestro propio rinconcito en Osorno. ¡Acércate a hablar con Nico para abrir tu carta final!'
    }
  },

  /**
   * Diálogos de Nico en cada año (sin emojis Unicode).
   */
  dialogosNico: {
    1: {
      bienvenida: [
        '¡Hola, Melly! Bienvenida a nuestro pequeño viaje por estos 5 años juntos.',
        "Estamos en el Año 1: nuestra noche de estrellas en la playa y el Domino's Pizza de Osorno donde te pedí pololeo.",
        "Recorre el mapa para juntar los recuerdos brillantes y entra al Domino's Pizza para hacer nuestro pedido juntos."
      ],
      faltan: [
        "Todavía quedan recuerdos en nuestro Año 1. ¡Explora la playa, entra al Domino's Pizza a pedir nuestra pizza y pasa por la casita!"
      ],
      completo: [
        "¡Juntaste todos los recuerdos del Año 1! Qué lindo acordarse de esa pizza con palitos de ajo en el Domino's.",
        'El portal dorado de la derecha ya está abierto. ¡Vamos al Año 2!'
      ]
    },
    2: {
      bienvenida: [
        '¡Llegamos al Año 2! Aquí empezó tu carrera de Fonoaudiología, uno de los momentos en que más orgulloso me sentí de ti.',
        'También tuvimos lluvia, risas, lágrimas y peleas... pero siempre lo arreglamos todo. ¡Encuentra los 4 recuerdos!'
      ],
      faltan: [
        'Aún faltan algunos recuerdos del Año 2 por descubrir. Pasa por la facultad de Fonoaudiología y la banquita bajo la lluvia.'
      ],
      completo: [
        '¡Completaste el Año 2! Cada etapa contigo nos hizo más fuertes. ¡Cruza el portal al Año 3 que se viene el concierto!'
      ]
    },
    3: {
      bienvenida: [
        '¡Bienvenida al Año 3! ¿Escuchas esa canción? ¡Es nuestro primer concierto juntos: Bring Me The Horizon!',
        'Entre ir de tu casa a la mía y saltar en BMTH, este año fue increíble. Junta los 4 recuerdos para seguir.'
      ],
      faltan: [
        '¡Faltan recuerdos en el Año 3! Revisa frente al escenario de BMTH y el camino entre nuestras casas.'
      ],
      completo: [
        '¡Qué conciertazo fue BMTH contigo! Ya se abrió el portal al Año 4: prepárate para el río... y para el concierto más esperado.'
      ]
    },
    4: {
      bienvenida: [
        '¡Año 4! A la izquierda está nuestro rafting de verano en el río, y a la derecha... ¡el escenario de OASIS!',
        'No sabes lo feliz que me hizo vivir ese concierto contigo. Explora los 4 recuerdos de este año.'
      ],
      faltan: [
        'Todavía quedan recuerdos por recoger entre la balsa de rafting y el estadio de OASIS.'
      ],
      completo: [
        '¡Completaste el Año 4! Rafting y OASIS juntos... qué nivel de año. Ahora cruza el portal hacia nuestro lugar favorito: el Año 5.'
      ]
    },
    5: {
      bienvenida: [
        '¡Bienvenida a nuestra cabañita en Osorno, amor! Aquí estamos celebrando nuestros 5 años juntos.',
        'Recorre los 4 recuerdos de este año (nuestra mudanza, mi titulación y nuestra historia aquí) y luego vuelve a hablar conmigo.'
      ],
      faltan: [
        'Recoge primero los 4 recuerdos de nuestra cabañita en Osorno y vuelve a hablar conmigo para abrir tu carta de aniversario.'
      ],
      completo: [
        '¡Encontraste todos los recuerdos de nuestros 5 años, Melly!',
        'Desde esa noche mirando las estrellas hasta hoy en nuestra cabañita en Osorno... gracias por caminar cada paso conmigo.',
        'Felices 5 años juntos, amor. Aquí tienes mi carta para ti.'
      ]
    }
  }
};
