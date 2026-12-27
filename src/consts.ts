import { madridDate } from './lib/calendar'

/**
 * Colores oficiales de Le Tigre Running Community.
 * Muestreados del logo de la camiseta (lima hue 79° sobre negro).
 * Escala completa disponible como utilidades Tailwind en `src/styles/global.css`.
 */
export const COLORS = {
  /** Lima principal del logo. Contraste 15.5:1 sobre `ink` */
  brand: '#B9F731',
  /** Lima oscuro — único usable como texto sobre blanco (7.1:1) */
  brandStrong: '#446105',
  /** Negro de la camiseta */
  ink: '#06030B'
} as const

export const SITE = {
  name: 'Run with Le Tigre',
  shortName: 'Le Tigre Run',
  /** Nombre completo de la comunidad (`alternateName` en los datos estructurados) */
  legalName: 'Le Tigre Running Community',
  /** ≤ 60 caracteres: Google corta los títulos más largos */
  title: 'Club de running en El Prat de Llobregat | Le Tigre',
  /** ≤ 155 caracteres: Google corta las descripciones más largas */
  description:
    'Club de running gratis en El Prat de Llobregat. Sábados a las 8:00 desde Le Tigré Cakes, a 5:30-5:45 min/km, con café antes y croissants a la vuelta.'
} as const

export const CLUB = {
  day: 'Sábados',
  time: '8:00',
  meetingPoint: 'Le Tigré Cakes',
  street: 'Passatge Fermí Marimon, 3',
  postalCode: '08820',
  city: 'El Prat de Llobregat',
  /** Sin artículo, para frases del tipo «del Prat de Llobregat» */
  cityShort: 'Prat de Llobregat',
  pace: '5:30 - 5:45',
  paceUnit: 'min/km',
  /** Coordenadas de la cafetería, punto de salida */
  coords: { lat: 41.3290122, lng: 2.0939926 }
} as const

export const LINKS = {
  instagram: 'https://www.instagram.com/run_with_letigre/',
  whatsapp: 'https://chat.whatsapp.com/B6AK3FQ1uRVLn1DNdku4zQ',
  strava: 'https://www.strava.com/clubs/1670299',
  /** Ficha del punto de encuentro en Google Maps */
  maps: 'https://maps.app.goo.gl/daj5PYf6BCS9gUDp6',
  /** Abre la navegación paso a paso hacia la cafetería */
  directions:
    'https://www.google.com/maps/dir/?api=1&destination=41.3290122,2.0939926&destination_place_id=ChIJw0kJ8MSepBIR6qSOKT__c4I'
} as const

export interface SpecialRun {
  /** `YYYY-MM-DD` */
  date: string
  /** `HH:MM`. Si se omite se usa la hora habitual del club */
  time?: string
  title: string
  /** Aviso que se muestra bajo el título */
  note?: string
  /** Punto de encuentro distinto al habitual */
  place?: string
}

/**
 * Salidas que se salen de lo normal (otra hora, otro sitio, ruta especial).
 * Tienen prioridad sobre el sábado de siempre si caen antes.
 */
export const SPECIAL_RUNS: SpecialRun[] = []

/** Sábados en los que NO hay salida (puentes, vacaciones, carrera del grupo) */
export const SKIPPED_RUNS: { date: string; reason?: string }[] = []

export interface Race {
  /** Fecha de la carrera en formato ISO (YYYY-MM-DD) */
  date: string
  name: string
  /** Distancia en kilómetros */
  km: number
  /** Ciudad o pueblo donde se corre */
  place: string
  /** Una frase que explique qué tiene de especial */
  blurb: string
  /** Fondo local de la tarjeta. Cada carrera debe usar una imagen distinta. */
  image: string
  url: string
}

export const BARCELONA = {
  date: '2027-03-14',
  name: 'Zurich Marató de Barcelona',
  km: 42.195,
  place: 'Barcelona',
  url: 'https://zurichmaratobarcelona.es/es/',
  blurb: 'El objetivo de marzo. Calcula tu ritmo y apunta los tiempos de paso antes de salir a por los 42,195 km.',
  image: '/images/races/barcelona.svg'
} satisfies Race

export const RACES: Race[] = [
  {
    date: '2026-12-31',
    name: 'Cursa dels Nassos',
    km: 10,
    place: 'Barcelona',
    url: 'https://cursadenassos.barcelona/es/la-carrera/reglamento2',
    blurb: 'Despedimos el año a orillas del mar. Diez kilómetros antes de las uvas para dejar una última marca en el reloj.',
    image: '/images/races/cursa-dels-nassos.webp'
  },
  {
    date: '2027-01-24',
    name: 'La Mitja de Granollers',
    km: 21.0975,
    place: 'Granollers',
    url: 'https://lamitja.cat/la-mitja-ja-te-data-24-de-gener-de-2027/',
    blurb: 'De Granollers a la Garriga y vuelta por les Franqueses. Guarda piernas para la segunda mitad.',
    image: '/videos/web/letgire-running-2.webp'
  },
  {
    date: '2027-01-31',
    name: 'Cursa Moritz Sant Antoni',
    km: 10,
    place: 'Barcelona',
    url: 'https://cursasantantoni.cat/10k/',
    blurb: 'Un 10K por el Eixample para medir cómo va el invierno. También hay un 5K en la misma mañana.',
    image: '/videos/web/hero.webp'
  },
  {
    date: '2027-02-14',
    name: 'Mitja Marató de Barcelona',
    km: 21.0975,
    place: 'Barcelona',
    url: 'https://www.mitjamarato.barcelona/es/',
    blurb: 'A cuatro semanas de la Marató, una buena ocasión para probar las zapatillas y los avituallamientos de marzo.',
    image: '/images/playa/playa-420.webp'
  },
  BARCELONA,
  {
    date: '2027-12-05',
    name: 'Maratón Valencia',
    km: 42.195,
    place: 'Valencia',
    url: 'https://www.valenciaciudaddelrunning.com/evento/maraton-valencia/',
    blurb: 'Para quienes prefieran los 42 km en otoño. El premio final es cruzar la pasarela azul de la Ciudad de las Artes.',
    image: '/images/races/valencia-marathon.webp'
  }
]

export interface FaqItem {
  question: string
  answer: string
}

export const FAQ: FaqItem[] = [
  {
    question: '¿Hace falta apuntarse antes?',
    answer:
      'No. Puedes aparecer el sábado sin avisar. Si es tu primera vez, conviene decirlo en el grupo de WhatsApp para que alguien vaya contigo.'
  },
  {
    question: '¿Hay cuota o hay que ser socio?',
    answer:
      'No. Sin cuotas, sin fichas y sin dorsales. Solo hay que aparecer.'
  },
  {
    question: '¿A qué hora hay que llegar?',
    answer:
      'La salida es a las 8:00. Conviene llegar un poco antes para el café, presentarte y dejar la ropa si la traes.'
  },
  {
    question: '¿Qué llevo?',
    answer:
      'Zapatillas de running, ropa cómoda y, si quieres, un bidón. El café de antes y los croissants de después corren de la casa.'
  },
  {
    question: '¿Solo corréis los sábados?',
    answer:
      'La salida fija es el sábado. Todos los domingos un grupo sale para hacer la tirada larga y siempre lo comentan en el grupo de WhatsApp, además de otras salidas especiales (montaña, bici, viajes a carreras…).'
  },
  {
    question: '¿Cuántos kilómetros se hacen?',
    answer:
      'Alrededor de 10 km, dependiendo de la ruta. Como máximo se hacen 12 km y como mínimo 9.'
  },
  {
    question: '¿Qué rutas se hacen?',
    answer:
      'Tenemos varias rutas que vamos tomando según el día: hacia la playa del Prat, el Delta del Llobregat y los campos cerca del río hacia Cornellà.'
  },
  {
    question: '¿Hacéis montaña?',
    answer:
      'De vez en cuando hay salidas especiales para hacer montaña, pero las salidas semanales son en plano.'
  },
  {
    question: '¿Se corre en serie o se puede ir charlando?',
    answer:
      'El ritmo (5:30–5:45 min/km) está pensado para ir hablando. No es un entreno de series: es una salida social.'
  },
  {
    question: '¿Y si voy más lento?',
    answer:
      '¡No pasa nada! Siempre intentamos adaptarnos a todos los ritmos. Alguien te acompañará o te esperaremos en los puntos acordados.'
  },
  {
    question: '¿Hay grupos por nivel?',
    answer:
      'No solemos partir en packs rígidos. Intentamos que nadie se quede solo y nos reagrupamos en los puntos de espera.'
  },
  {
    question: '¿Sirve si empiezo ahora o vuelvo de lesión?',
    answer:
      'Sí, siempre que puedas mantener un trote suave alrededor de 10 km. Si dudas, avisa en el grupo y te orientamos.'
  },
  {
    question: '¿Se para para beber?',
    answer:
      'Siempre, como mínimo, hacemos una parada y en algunas ocasiones dos y hasta tres. Siempre hay una parada en una fuente aproximadamente a mitad del recorrido, para que puedas hidratarte.'
  },
  {
    question: '¿Se puede dejar la ropa o algo?',
    answer:
      'Sí, totalmente gratis puedes dejar al llegar tus cosas en Le Tigré Cakes y recogerlas cuando volvamos (máximo una prenda o mochila). Ten en cuenta que no nos podemos responsabilizar si traes objetos de valor.'
  },
  {
    question: '¿Hay baño antes o después?',
    answer:
      'Sí, en la cafetería: es el punto de encuentro y también donde volvemos al terminar.'
  },
  {
    question: '¿Los croissants y el café son siempre gratis?',
    answer:
      'Sí. Si vienes a la salida del club, el café de especialidad de antes y los croissants de la vuelta son cortesía de la casa.'
  },
  {
    question: '¿Se cancela si llueve?',
    answer:
      'Nunca hemos cancelado por lluvia. Si algún día pasara, avisaremos por el grupo de WhatsApp y por las stories de Instagram antes de la salida.'
  },
  {
    question: '¿Dónde se aparca / cómo se llega?',
    answer:
      'Quedamos en Le Tigré Cakes (Passatge Fermí Marimon, 3, El Prat de Llobregat). En la web tienes el enlace a Google Maps con la ruta paso a paso.'
  },
  {
    question: '¿Hay que estar en el grupo de WhatsApp o de Strava?',
    answer:
      'No es obligatorio para venir a correr, pero el WhatsApp es donde se avisan cambios, tiradas del domingo y se organizan las carreras. Strava es opcional.'
  },
  {
    question: '¿Puedo venir solo o sola la primera vez?',
    answer:
      'Sí, y es lo habitual. Si avisas en el grupo, alguien te echa un cable para que no te sientas perdido.'
  },
  {
    question: '¿Hacéis carreras o solo salidas de sábado?',
    answer:
      'Las dos cosas: la salida semanal del sábado y un calendario de carreras en grupo (medias, 10K, clásicas…). Si te animas a alguna, lo dices en el WhatsApp y nos organizamos.'
  }
]

/** Carreras que aún no han pasado, ordenadas por fecha. */
export function upcomingRaces(now = new Date()): Race[] {
  const today = madridDate(now)
  return RACES.filter((race) => race.date >= today).sort((a, b) =>
    a.date.localeCompare(b.date)
  )
}

const MONTHS = [
  'ene',
  'feb',
  'mar',
  'abr',
  'may',
  'jun',
  'jul',
  'ago',
  'sep',
  'oct',
  'nov',
  'dic'
]

/** `2026-08-30` -> `{ day: '30', month: 'ago' }` */
export function formatRaceDate(date: string) {
  const [, month, day] = date.split('-')
  return { day, month: MONTHS[Number(month) - 1] }
}
