// Datos de ejemplo ficticios. Incluyen borradores y retirados a propósito
// para comprobar que nunca llegan a las vistas públicas.
import { asset } from "../asset.ts";
import type { Athlete, Media, NewsPost, Result, Sponsor, SponsorLevel, TeamEvent, TeamInfo } from "./types";


export const team: TeamInfo = {
  brand: {
    logo: { src: asset("/brand/engaro-logo.webp"), alt: "Logotipo de Proyecto Engaro", width: 360, height: 382 },
    emblem: { src: asset("/brand/engaro-emblem.webp"), alt: "Emblema de Engaro", width: 161, height: 128 },
  },
  hero: {
    titleLines: ["Corremos juntos.", "Llegamos más lejos."],
    intro: "Somos Engaro: un equipo que comparte entrenamientos, retos y la pasión por correr.",
    photo: { src: asset("/images/hero/entrenamiento-nocturno.webp"), alt: "Integrantes de Proyecto Engaro en la pista después de un entrenamiento nocturno", width: 1600, height: 1200 },
    videoSrc: undefined, // p. ej. asset("/video/hero.mp4")
  },
  history: "Engaro nació en Calkiní como un grupo de amigos que salía a correr al amanecer. Hoy es un equipo que entrena y compite en toda la península.",
  philosophy: "Correr juntos, mejorar cada semana y representar a Calkiní con orgullo.",
  values: [
    { title: "Constancia", description: "Cada entrenamiento suma." },
    { title: "Comunidad", description: "Nadie corre solo." },
    { title: "Respeto", description: "Por el rival, el camino y uno mismo." },
  ],
  about: {
    clubName: "Kilómetro Club",
    titleLines: ["Corremos por nosotros.", "Avanzamos juntos."],
    description:
      "Somos una comunidad que comparte kilómetros, madrugadas y ganas de superarse. Entrenamos juntos, a nuestro ritmo, para llegar más lejos dentro y fuera de la ruta.",
    imageSrc: asset("/images/club/grupo-entrenamiento.webp"),
    imageAlt: "Integrantes del club sentados en la grada después de un entrenamiento nocturno",
    videoUrl: undefined, // p. ej. "https://www.youtube-nocookie.com/embed/ID_DEL_VIDEO"
    videoLabel: "Conoce al club",
    videoDuration: "3 min",
    metrics: [
      { value: "2019", description: "Compartiendo kilómetros desde nuestro primer entrenamiento." },
      { value: "120+", description: "Runners que hacen de cada salida un encuentro." },
      { value: "3", description: "Entrenamientos semanales para avanzar juntos." },
    ],
  },
  milestones: [
    { year: 2019, title: "Primer entrenamiento grupal", description: "Seis corredores se reúnen al amanecer en la unidad deportiva. Así empieza Engaro." },
    { year: 2021, title: "Nace el nombre Engaro", description: "El grupo crece, adopta nombre e identidad y fija sus horarios de entrenamiento." },
    { year: 2022, title: "Primera competencia como equipo", description: "Corremos juntos nuestro primer 10K fuera de Calkiní, con uniforme propio." },
    { year: 2024, title: "Veinte integrantes", description: "El equipo suma corredores de todas las edades y abre su proceso de ingreso." },
    { year: 2025, title: "Primer podio en medio maratón", description: "Una atleta del equipo sube al podio de su categoría en un medio maratón regional." },
  ],
  coach: {
    name: "Enrique Garcia",
    role: "Entrenador en jefe",
    photo: { src: asset("/images/entrenador/enrique-garcia-retrato.webp"), alt: "Enrique Garcia durante una carrera", width: 480, height: 480 },
    bio: "Biografía de ejemplo: corredor de fondo con más de diez años de experiencia, dedicado a formar atletas en Calkiní.",
    stats: [
      { value: "10+", label: "Años entrenando" },
      { value: "40", label: "Atletas formados" },
      { value: "60", label: "Competencias" },
    ],
    followUrl: "https://www.facebook.com/profile.php?id=100012250202529",
    career: [
      { company: "Engaro", role: "Entrenador en jefe", location: "Calkiní, Campeche", period: "2019 – hoy", description: "Planifica los entrenamientos semanales, prepara a cada atleta para sus competencias y acompaña al equipo en carrera." },
      { company: "Club deportivo de ejemplo", role: "Entrenador auxiliar", location: "Campeche, Campeche", period: "2015 – 2019", description: "Diseñó planes de medio fondo y coordinó los entrenamientos de pista del grupo juvenil." },
      { company: "Liga estatal de atletismo", role: "Atleta de fondo", location: "Campeche", period: "2010 – 2015", description: "Compitió en 10K y medio maratón en eventos estatales y regionales." },
    ],
  },
  contact: {
    email: "contacto@example.com",
    address: "Calkiní, Campeche, México",
    socials: [{ label: "Facebook", url: "https://www.facebook.com/profile.php?id=61568580668858" }],
  },
  trainingSchedule: [
    { place: "Unidad deportiva", days: "Lunes, miércoles y viernes", time: "6:00" },
    { place: "Ruta del centro", days: "Sábados", time: "6:30" },
  ],
  // Requisitos de ingreso sin definir todavía (P-06): la página lo dice en vez de inventarlos.
  // Las respuestas solo usan lo documentado en RF-09; los horarios se leen de trainingSchedule.
  join: {
    requirements: [],
    places: [{ name: "Unidad deportiva" }, { name: "Ruta del centro" }],
    faq: [
      { question: "¿Cómo solicito unirme al club?", answer: "Responde la prueba breve de esta página y deja tu nombre y al menos un medio de contacto: correo electrónico o teléfono." },
      { question: "¿Qué pasa después de enviar mi solicitud?", answer: "El club revisa tu solicitud y se pone en contacto contigo para explicarte el siguiente paso. Enviar la solicitud no equivale a quedar inscrito: la decisión de ingreso corresponde al equipo." },
    ],
  },
};

// Atletas ficticios: nombres "Ejemplo" a propósito, sin fotos ni marcas reales.
// Juvenil + Maratón no tiene a nadie: sirve para probar el estado vacío del directorio.
// Diego no tiene marcas ni preparaciones y Marta solo una marca: prueban los estados vacíos del perfil.
const D = { personalBests: [], preparations: [] };
export const athletes: Athlete[] = [
  // Nombre y foto reales; marcas, especialidad y objetivos pendientes.
  { slug: "alan-can", featured: true, name: "Alan Can", photo: { src: asset("/images/atletas/alan-can.webp"), alt: "Alan Can con su medalla después de una carrera en Campeche", width: 1200, height: 1600 }, specialties: ["10k"], category: "libre", status: "published", description: "Corredor de Proyecto Engaro. Pronto compartiremos sus marcas y objetivos.", ...D },
  { slug: "jesus", featured: true, name: "Jesús", photo: { src: asset("/images/atletas/jesus.webp"), alt: "Jesús sonriendo con su medalla junto al arco de salida", width: 1066, height: 1600 }, specialties: ["10k"], category: "libre", status: "published", description: "Corredor de Proyecto Engaro. Pronto compartiremos sus marcas y objetivos.", ...D },
  {
    slug: "ana-ejemplo", featured: true, name: "Ana Ejemplo", specialties: ["10k", "21k"], category: "libre", status: "published",
    currentGoal: "Preparando mi próximo medio maratón",
    description: "Disfruto los entrenamientos al amanecer y las carreras en equipo. Mi objetivo es seguir mejorando en distancias de fondo y disfrutar cada kilómetro.",
    about: "Empecé a correr con el club en 2021 en las salidas de los sábados. Hoy combino el trabajo de ritmo entre semana con tiradas largas el fin de semana.",
    achievements: [{ year: 2025, title: "1.er lugar categoría, 10K" }],
    personalBests: [
      { id: "ana-21k", eventLabel: "Medio maratón", distanceMeters: 21097, timeSeconds: 6135, raceName: "Medio maratón de ejemplo", achievedAt: "2025-11-16", featured: true },
      { id: "ana-5k", eventLabel: "5 km", distanceMeters: 5000, timeSeconds: 1305, raceName: "Carrera nocturna de ejemplo", achievedAt: "2025-06-07", featured: true },
      { id: "ana-10k", eventLabel: "10 km", distanceMeters: 10000, timeSeconds: 2730, raceName: "Carrera de primavera", achievedAt: "2026-04-12", featured: true },
    ],
    preparations: [
      { id: "ana-p2", title: "10 km de fin de año", distanceLabel: "10 km", targetDate: "2026-12-13", status: "planned" },
      { id: "ana-p1", title: "Medio maratón de primavera", distanceLabel: "21,1 km", targetDate: "2027-03-14", goal: "Completar la distancia con un ritmo constante.", status: "active" },
      { id: "ana-p0", title: "Carrera de primavera", distanceLabel: "10 km", targetDate: "2026-04-12", goal: "Bajar de 46 minutos.", status: "completed" },
    ],
  },
  {
    slug: "luis-ejemplo", featured: true, name: "Luis Ejemplo", specialties: ["21k", "42k"], category: "libre", status: "published",
    currentGoal: "Bajar de 3 h 30 min en maratón",
    description: "Corredor de fondo que encontró en el maratón una forma de conocer ciudades nuevas, siempre acompañado por compañeros del club que entrenan conmigo durante toda la temporada.",
    personalBests: [
      { id: "luis-42k", eventLabel: "Maratón", distanceMeters: 42195, timeSeconds: 12930, raceName: "Maratón internacional de ejemplo con un nombre bastante largo", achievedAt: "2025-12-07" },
      { id: "luis-21k", eventLabel: "Medio maratón", distanceMeters: 21097, timeSeconds: 5880 },
    ],
    preparations: [{ id: "luis-p1", title: "Maratón de ejemplo", distanceLabel: "42,195 km", targetDate: "2027-01-17", goal: "Bajar de 3 h 30 min.", status: "active" }],
  },
  {
    slug: "sofia-ejemplo", featured: true, name: "Sofía Ejemplo", specialties: ["trail"], category: "master", status: "published",
    currentGoal: "Terminar mi primer ultra de montaña",
    description: "Prefiero la terracería y las subidas a la pista. Cada salida al monte es una excusa para explorar.",
    personalBests: [
      { id: "sofia-t2", eventLabel: "Trail Sierra de ejemplo", distanceMeters: 25000, timeSeconds: 11520, elevationGainMeters: 1200, achievedAt: "2025-09-21" },
      { id: "sofia-t1", eventLabel: "Trail Cenotes de ejemplo", distanceMeters: 12000, timeSeconds: 4410, elevationGainMeters: 180 },
    ],
    preparations: [{ id: "sofia-p1", title: "Ultra de montaña de ejemplo", distanceLabel: "50 km", goal: "Terminar dentro del tiempo límite.", status: "planned" }],
  },
  { slug: "diego-ejemplo", featured: true, name: "Diego Ejemplo", specialties: ["5k"], category: "juvenil", status: "published", currentGoal: "Mejorar mi marca en 5 km", description: "Corro desde la secundaria y me gusta la velocidad de las distancias cortas.", ...D },
  {
    slug: "marta-ejemplo", name: "Marta Ejemplo", specialties: ["5k", "10k"], category: "juvenil", status: "published",
    description: "Me uní al club para correr acompañada y ahora no me pierdo un entrenamiento.",
    personalBests: [{ id: "marta-5k", eventLabel: "5 km", distanceMeters: 5000, timeSeconds: 1530 }],
    preparations: [],
  },
  { slug: "raul-ejemplo", name: "Raúl Ejemplo", specialties: ["21k"], category: "veteranos", status: "published", description: "El medio maratón es mi distancia favorita.", ...D },
  { slug: "paula-ejemplo", featured: true, name: "Paula Ejemplo", specialties: ["10k"], category: "libre", status: "published", currentGoal: "Subir al podio de mi categoría", description: "Entreno en el club desde su primera temporada.", ...D },
  { slug: "borrador-ejemplo", featured: true, name: "Borrador Ejemplo", specialties: ["10k"], category: "libre", status: "draft", description: "", ...D },
  { slug: "retirado-ejemplo", name: "Retirado Ejemplo", specialties: ["5k"], category: "libre", status: "retired", description: "", ...D },
];

export const results: Result[] = [
  { id: "r1", athleteSlug: "ana-ejemplo", competition: "10K de ejemplo", date: "2025-11-16T07:00:00-06:00", distanceKm: 10, timeSeconds: 2585, overallPosition: 12, categoryPosition: 1, status: "published" },
  { id: "r2", athleteSlug: "luis-ejemplo", competition: "Medio maratón de ejemplo", date: "2026-03-08T06:30:00-06:00", distanceKm: 21.0975, timeSeconds: 5520, status: "published" },
  { id: "r3", athleteSlug: "sofia-ejemplo", competition: "10K de ejemplo", date: "2026-11-15T07:00:00-06:00", distanceKm: 10, timeSeconds: 3010, categoryPosition: 3, status: "published" },
  { id: "r4", athleteSlug: "retirado-ejemplo", competition: "5K de ejemplo", date: "2026-02-01T07:00:00-06:00", distanceKm: 5, timeSeconds: 1200, status: "published" },
  { id: "r5", athleteSlug: "ana-ejemplo", competition: "Resultado en borrador", date: "2026-10-01T07:00:00-06:00", distanceKm: 5, timeSeconds: 1190, status: "draft" },
];

// Noticias ficticias de demostración. Incluyen un borrador y una programada a futuro que no deben verse.
export const news: NewsPost[] = [
  {
    slug: "cronica-10k", title: "Crónica del 10K de ejemplo: una mañana para recordar", category: "carreras", featured: true,
    author: { name: "Ana Ejemplo" },
    excerpt: "Salimos antes del amanecer, corrimos juntos los diez kilómetros y cerramos la mañana con un desayuno en equipo.",
    publishedAt: "2026-11-17T10:00:00-06:00", status: "published",
    body: `Texto de ejemplo. El domingo, veinte integrantes del club tomamos la salida del 10K de ejemplo. El clima acompañó y el ambiente en la meta fue inmejorable.

## Cómo se vivió la carrera

Los primeros kilómetros fueron rápidos. A partir del kilómetro seis el grupo se estiró y cada quien encontró su ritmo, siempre con porras de los compañeros que esperaban en la ruta.

- Veinte integrantes en la salida.
- Seis corredores debutaron en la distancia.
- Todos cruzaron la meta.

## Lo que sigue

Ahora preparamos el cierre de temporada. Consulta las fechas en el [calendario del club](/calendario/) y escríbenos si quieres sumarte a los entrenamientos.`,
  },
  {
    slug: "resultados-medio-maraton", title: "Resultados de ejemplo del medio maratón regional", category: "resultados",
    excerpt: "Tres podios por categoría y cinco marcas personales nuevas en la última competencia de la temporada.",
    publishedAt: "2026-11-03T18:30:00-06:00", status: "published",
    body: `Texto de ejemplo con resultados ficticios.

1. Primer lugar de categoría para Luis Ejemplo.
2. Segundo lugar de categoría para Paula Ejemplo.
3. Tercer lugar de categoría para Raúl Ejemplo.

Felicidades a todo el equipo por **el esfuerzo de la temporada**.`,
  },
  {
    slug: "nuevo-horario", title: "Nuevo horario de entrenamiento los sábados", category: "club",
    author: { name: "Coordinación del club (ejemplo)" },
    excerpt: "A partir de noviembre, la salida de los sábados se adelanta media hora para evitar el calor.",
    publishedAt: "2026-10-02T09:00:00-06:00", status: "published",
    body: "Texto de ejemplo del aviso. Desde el primer sábado de noviembre la salida será a las 5:30 a. m. desde el punto de reunión de siempre.",
  },
  {
    slug: "rodada-solidaria", title: "Rodada solidaria de ejemplo por la biblioteca municipal", category: "comunidad",
    excerpt: "Corrimos cinco kilómetros y reunimos libros para la biblioteca del municipio.",
    publishedAt: "2026-09-14T08:00:00-06:00", status: "published",
    body: "Texto de ejemplo. Gracias a todas las personas que se sumaron a la rodada y donaron libros.",
  },
  {
    slug: "calendario-fin-de-ano", title: "Las carreras que preparamos para cerrar el año", category: "carreras",
    excerpt: "Repasamos las competencias de noviembre y diciembre en las que participará el club.",
    publishedAt: "2026-08-28T12:00:00-06:00", status: "published",
    body: "Texto de ejemplo con el resumen de carreras de fin de año.",
  },
  {
    slug: "bienvenida-integrantes", title: "Damos la bienvenida a nuevos integrantes", category: "club",
    excerpt: "Doce personas se unieron al club este verano. Te contamos cómo fueron sus primeras semanas.",
    publishedAt: "2026-07-20T10:00:00-06:00", status: "published",
    body: "Texto de ejemplo sobre los nuevos integrantes del club.",
  },
  {
    slug: "limpieza-parque", title: "Jornada de limpieza de ejemplo en el parque", category: "comunidad",
    excerpt: "Antes del entrenamiento dedicamos una hora a limpiar la ruta donde corremos cada semana.",
    publishedAt: "2026-06-08T07:30:00-06:00", status: "published",
    body: "Texto de ejemplo de la jornada de limpieza.",
  },
  { slug: "noticia-borrador", title: "Noticia en borrador", category: "club", excerpt: "No debe verse.", body: "—", publishedAt: "2026-12-01T09:00:00-06:00", status: "draft" },
  { slug: "noticia-programada", title: "Noticia programada", category: "club", excerpt: "No debe verse antes de su fecha.", body: "—", publishedAt: "2027-06-01T09:00:00-06:00", status: "published" },
];

// Eventos ficticios. Cada uno prueba un caso: con imagen y CTA válido; sin hora, lugar ni participantes
// y URL relativa; pasado con URL javascript:; otra zona horaria con usuario embebido en la URL.
export const events: TeamEvent[] = [
  {
    slug: "carrera-navidena-2026", name: "Carrera navideña de ejemplo", kind: "competencia", status: "published",
    startsAt: "2026-12-20T07:00:00-06:00", endsAt: "2026-12-20T10:00:00-06:00",
    locationName: "Parque principal de Calkiní (ejemplo)", address: "Calle 20 s/n, Centro, Calkiní, Campeche",
    photo: { src: asset("/placeholders/evento-ejemplo.svg"), alt: "Ilustración de ejemplo de una ruta de carrera; no es una foto del evento", width: 1200, height: 800 },
    description: `Texto de ejemplo. Cerramos el año corriendo juntos por las calles del centro.

- Salida y meta en el parque principal.
- Habrá abastecimiento en la meta.

Más información en la [página del organizador](https://example.com/inscripcion).`,
    participantSlugs: ["ana-ejemplo", "luis-ejemplo", "sofia-ejemplo", "retirado-ejemplo", "borrador-ejemplo", "diego-ejemplo", "paula-ejemplo", "no-existe"],
    registrationUrl: "https://example.com/inscripcion",
  },
  { slug: "entrenamiento-largo", name: "Entrenamiento largo de ejemplo", kind: "entrenamiento", status: "published", startsAt: "2027-01-09", participantSlugs: [], registrationUrl: "/unete" },
  {
    slug: "10k-noviembre-2026", name: "10K de ejemplo", kind: "competencia", status: "published",
    description: "Competencia pasada de ejemplo.", startsAt: "2026-11-15T07:00:00-06:00", locationName: "Campeche (ejemplo)",
    participantSlugs: ["ana-ejemplo", "sofia-ejemplo"], registrationUrl: "javascript:alert(1)",
  },
  {
    slug: "medio-maraton-cancun-2027", name: "Medio maratón de ejemplo en Cancún", kind: "competencia", status: "published",
    description: "Evento de ejemplo en otra zona horaria: la hora se muestra como se anuncia en Cancún.",
    startsAt: "2027-02-14T06:00:00-05:00", timeZone: "America/Cancun", locationName: "Zona hotelera (ejemplo)",
    participantSlugs: ["luis-ejemplo"], registrationUrl: "https://usuario:clave@example.com/inscripcion",
  },
  {
    slug: "carrera-del-pavito-2026", name: "Carrera del Pavito", kind: "competencia", status: "published",
    startsAt: "2026-12-13T08:30:00-06:00", timeZone: "America/Merida",
    photo: { src: asset("/images/eventos/carrera-del-pavito.webp"), alt: "Cartel de la Carrera del Pavito: 13 de diciembre, salida a las 8:30 a.m. y categorías infantiles de 4 a 14 años", width: 1280, height: 1600 },
    description: `Carrera infantil de la XXXIV Carrera del Pavo CUME, organizada por Eventos Volaré.

- Salida: 8:30 a.m.
- Huevitos: 4 a 5 años.
- Polluelos: 6 a 8 años.
- Pavitos: 9 a 11 años.
- Pavitos en fuga: 12 a 14 años.`,
    participantSlugs: [],
    registrationUrl: "https://eventosvolare.com",
  },
  { slug: "evento-borrador", name: "Evento en borrador", kind: "actividad", status: "draft", startsAt: "2027-03-01", participantSlugs: [] },
];

// shortcut: sin fotos ni videos de ejemplo hasta construir la Galería (3.7).
// Ilustraciones de ejemplo (no son fotos ni videos del club). g99 no existe a propósito: prueba el estado de error.
// Los ids de YouTube son ficticios: el reproductor mostrará "video no disponible".
const pic = (n: string, w: number, h: number, alt: string) => ({ src: asset(`/placeholders/galeria/${n}.svg`), alt, width: w, height: h });
const M = { athleteSlugs: [] as string[], status: "published" as const };
// Fotos reales del club. shortcut: sin fecha exacta usan la fecha en que se agregaron (2026-12-06); corregir cuando se conozca.
const real = (path: string, w: number, h: number, alt: string) => ({ src: asset(`/images/${path}.webp`), alt, width: w, height: h });
export const media: Media[] = [
  { ...M, id: "r01", type: "photo", date: "2026-12-06", season: 2026, image: real("galeria/posada-2026", 1260, 974, "Foto grupal de la Posada Proyecto EnGaRo 2026") },
  { ...M, id: "r02", type: "photo", date: "2026-12-06", season: 2026, image: real("hero/entrenamiento-nocturno", 1600, 1200, "Integrantes del club en la pista después de un entrenamiento nocturno") },
  { ...M, id: "r03", type: "photo", date: "2026-12-06", season: 2026, image: real("galeria/podio", 1600, 900, "Corredores en el podio de una carrera en Yucatán con los brazos en alto") },
  { ...M, id: "r04", type: "photo", date: "2026-12-06", season: 2026, athleteSlugs: ["jesus"], image: real("galeria/jesus-pista", 1600, 1588, "Jesús entrenando de noche en la pista") },
  { ...M, id: "r05", type: "photo", date: "2026-12-06", season: 2026, image: real("club/grupo-entrenamiento", 1600, 1200, "Integrantes del club sentados en la grada después de entrenar") },
  { ...M, id: "r06", type: "photo", date: "2026-12-06", season: 2026, image: real("entrenador/enrique-garcia", 1260, 1250, "El entrenador Enrique Garcia corriendo por una calle empedrada") },
  { ...M, id: "m01", type: "photo", date: "2026-11-15", eventSlug: "10k-noviembre-2026", season: 2026, image: pic("g01", 1200, 800, "Ejemplo: grupo del club en la salida del 10K"), credit: "Ilustración de ejemplo" },
  { ...M, id: "m02", type: "photo", date: "2026-11-15", eventSlug: "10k-noviembre-2026", season: 2026, image: pic("g02", 800, 1200, "Ejemplo: corredora cruzando la meta con los brazos en alto") },
  { ...M, id: "m03", type: "video", provider: "youtube", youtubeId: "ejemplo0001", date: "2026-11-15", eventSlug: "10k-noviembre-2026", season: 2026, title: "Ejemplo: resumen en video del 10K", poster: pic("v01", 1280, 720, "Ejemplo: resumen en video del 10K") },
  { ...M, id: "m04", type: "photo", date: "2026-11-15", eventSlug: "10k-noviembre-2026", season: 2026, image: pic("g03", 1200, 900, "Ejemplo: abastecimiento de agua en el kilómetro cinco") },
  { ...M, id: "m05", type: "photo", date: "2026-10-03", season: 2026, image: pic("g04", 900, 1125, "Ejemplo: estiramientos después del entrenamiento del sábado"), credit: "Ilustración de ejemplo" },
  { ...M, id: "m06", type: "photo", date: "2026-09-14", season: 2026, image: pic("g05", 1600, 900, "Ejemplo: rodada solidaria por las calles del centro") },
  { ...M, id: "m07", type: "photo", date: "2026-08-02", season: 2026, image: { src: asset("/placeholders/galeria/g99.svg"), alt: "Ejemplo: foto que no se puede cargar", width: 1200, height: 800 } },
  { ...M, id: "m08", type: "photo", date: "2025-12-14", season: 2025, image: pic("g06", 1000, 1000, "Ejemplo: medallas del cierre de temporada 2025") },
  { ...M, id: "m09", type: "photo", date: "2025-11-16", season: 2025, image: pic("g07", 800, 1200, "Ejemplo: corredor en el último kilómetro del medio maratón") },
  { ...M, id: "m10", type: "video", provider: "youtube", youtubeId: "ejemplo0002", date: "2025-10-05", season: 2025, title: "Ejemplo: entrenamiento de series en la pista", poster: pic("v02", 1280, 720, "Ejemplo: entrenamiento de series en la pista") },
  { ...M, id: "m11", type: "photo", date: "2025-06-07", season: 2025, image: pic("g08", 1200, 800, "Ejemplo: carrera nocturna con el grupo completo") },
  { ...M, id: "m12", type: "photo", date: "2025-03-09", season: 2025, eventSlug: "evento-borrador", image: pic("g09", 1200, 900, "Ejemplo: foto asociada a un evento en borrador; la asociación no debe verse") },
  { ...M, id: "m13", type: "photo", date: "2025-02-01", season: 2025, image: pic("g10", 900, 1125, "Ejemplo: foto en borrador"), status: "draft" },
];

// Niveles y patrocinadores ficticios (marcas inventadas, logotipos de ejemplo). "aliados" no tiene
// publicados y no debe aparecer; s9 apunta a un nivel inexistente y tampoco.
export const sponsorLevels: SponsorLevel[] = [
  { id: "colaboradores", name: "Colaboradores", description: "Negocios y organizaciones locales que nos echan la mano.", order: 3 },
  { id: "principal", name: "Patrocinador principal", description: "Hace posible la temporada completa del club.", order: 1, featured: true },
  { id: "aliados", name: "Aliados", order: 4 },
  { id: "oficiales", name: "Patrocinadores oficiales", order: 2 },
];
const sponsorLogo = (n: string, name: string, width: number, height: number) => ({ src: asset(`/placeholders/patrocinadores/${n}.svg`), alt: `Logotipo de ${name}`, width, height });
export const sponsors: Sponsor[] = [
  { id: "rio-deportes", name: "Río Deportes (ejemplo)", logo: sponsorLogo("rio-deportes", "Río Deportes", 480, 160), description: "Tienda deportiva de ejemplo que equipa al club con uniformes y calzado para la temporada.", url: "https://example.com/rio-deportes", levelId: "principal", order: 1, status: "published" },
  { id: "clinica-paso", name: "Clínica Paso (ejemplo)", logo: sponsorLogo("clinica-paso", "Clínica Paso", 400, 120), description: "Fisioterapia de ejemplo para la prevención y recuperación de lesiones de los atletas.", url: "https://example.com/clinica-paso", levelId: "oficiales", order: 2, status: "published" },
  { id: "hidrata", name: "Hidrata (ejemplo)", logo: sponsorLogo("hidrata", "Hidrata", 300, 120), description: "Bebidas de ejemplo para los abastecimientos de nuestras carreras y entrenamientos largos.", url: "/hidrata", levelId: "oficiales", order: 1, status: "published" },
  { id: "panaderia-alba", name: "Panadería Alba (ejemplo)", logo: sponsorLogo("panaderia-alba", "Panadería Alba", 240, 240), description: "Pan dulce de ejemplo para el desayuno después de cada carrera.", url: "https://example.com/alba", levelId: "colaboradores", order: 1, status: "published" },
  { id: "ferreteria-centro", name: "Ferretería Centro (ejemplo)", logo: sponsorLogo("ferreteria-centro", "Ferretería Centro", 360, 140), description: "Apoya con material para señalizar las rutas de entrenamiento.", url: "javascript:alert(1)", levelId: "colaboradores", order: 2, status: "published" },
  { id: "papeleria-sol", name: "Papelería Sol (ejemplo)", description: "Imprime de cortesía los números de corredor de nuestras carreras internas. Sin logotipo a propósito.", levelId: "colaboradores", order: 3, status: "published" },
  { id: "s7", name: "Patrocinador en borrador", description: "No debe verse.", levelId: "oficiales", order: 3, status: "draft" },
  { id: "s8", name: "Aliado en borrador", description: "No debe verse.", levelId: "aliados", order: 1, status: "draft" },
  { id: "s9", name: "Patrocinador sin nivel válido", description: "No debe verse.", levelId: "no-existe", order: 1, status: "published" },
];
