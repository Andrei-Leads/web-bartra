import { fechaResena, formatearHorario, type SiteConfig } from "@andrei-leads/core";

/**
 * Textos fijos de la web en castellano y catalán (ysst, 9-dic-2026). Sin imports de Next: lo pueden
 * usar también los componentes de cliente. El idioma de la petición lo da `lib/idioma.ts`.
 */
export const IDIOMAS = ["es", "ca"] as const;
export type Idioma = (typeof IDIOMAS)[number];
export const COOKIE_IDIOMA = "idioma";

export function esIdioma(valor: unknown): valor is Idioma {
  return typeof valor === "string" && (IDIOMAS as readonly string[]).includes(valor);
}

export function textosDe(i: Idioma) {
  return TEXTOS[i];
}

export type Textos = typeof ES;

const ES = {
  saltar: "Saltar al contenido",
  inicio: "Inicio",
  obras: "Obras",
  servicios: "Servicios",
  elTaller: "El taller",
  contacto: "Contacto",
  menu: "Menú",
  cerrar: "Cerrar",
  principal: "Principal",
  migas: "Migas de pan",
  llamar: "Llamar",
  al: "al",
  whatsapp: "WhatsApp",
  contactoRapido: "Contacto rápido",
  cuentanos: "Cuéntanos qué necesitas",
  escribenos: "Escríbenos por WhatsApp",
  llamarAlTaller: "Llamar al taller",
  desde: "Desde",
  desdeMin: "desde",
  en: "en",
  enGoogle: "en Google",
  resena: "reseña",
  resenas: "reseñas",
  anioTaller: "año de taller",
  aniosTaller: "años de taller",
  personasTaller: "personas en el taller",
  municipio: "municipio",
  municipios: "municipios",
  locale: "es-ES",
  // Selector de idioma
  idiomaEtiqueta: "Idioma",
  // Inicio
  obrasRecientes: "Obras recientes",
  loUltimo: "Lo último que ha salido del taller",
  // 404
  noEncontradaTitulo: "Página no encontrada",
  noEncontradaSello: "Esta pieza no está en el taller",
  noEncontradaH1: "No encontramos esta página",
  noEncontradaTexto: "Puede que la dirección esté mal escrita o que la página ya no exista. Te dejamos por dónde seguir.",
  enlaces: "Enlaces",
  // Contacto
  contactoEntradaWa: "Escríbenos por WhatsApp o llámanos al taller.",
  contactoEntradaDir: "Llámanos o pásate por la tienda.",
  contactoEntradaEmail: "Llámanos al taller o escríbenos un email.",
  datosContacto: "Datos de contacto",
  mandanosFotos: "Mándanos fotos y te decimos algo",
  escribirWa: "Escribir por WhatsApp",
  telefono: "Teléfono",
  email: "Email",
  escribirEmail: "Escribir un email",
  comoLlegar: "Cómo llegar",
  horario: "Horario",
  // Empresa
  anio: "año",
  anios: "años",
  enElMismoOficio: "en el mismo oficio",
  seAbreElTaller: "Se abre el taller",
  hoy: "Hoy",
  fotosDelTaller: "Fotos del taller",
  // Servicios
  serviciosEntrada: "Todo lo que hacemos en el taller y en tu casa. Elige uno para ver qué incluye.",
  pedirPresupuesto: "Pedir presupuesto",
  detalleServicio: "Detalle del servicio",
  queIncluye: "Qué incluye",
  masFotos: "Más fotos",
  trabajosDelServicio: "Trabajos de este servicio",
  listaServicios: "Lista de servicios",
  loQueHacemos: "Lo que hacemos en el taller",
  verServicio: "Ver servicio →",
  // Trabajos
  trabajosEntrada: "Trabajos terminados que han salido de nuestro taller.",
  trabajosEntradaGaleria: "Fotos de trabajos que han salido de nuestro taller.",
  donde: "Dónde",
  anioCampo: "Año",
  tamano: "Tamaño",
  plazo: "Plazo",
  precio: "Precio",
  datosObra: "Datos de la obra",
  arrastra: "Arrastra para comparar antes y después",
  servicio: "Servicio",
  masFotosObra: "Más fotos de la obra",
  quieroParecido: "Quiero algo parecido",
  pedirParecido: "Pedir algo parecido",
  verTodasObras: "Ver todas las obras →",
  verTodasFotos: "Ver todas las fotos →",
  antes: "Antes",
  despues: "Después",
  compararAntesDespues: "Comparar antes y después",
  porcientoAntes: "antes",
  // Pie
  pie: "Pie",
  paginas: "Páginas",
  legalRedes: "Legal y redes",
  dondeEstamos: "Dónde estamos",
  mapa: "Mapa",
  verMapa: "Ver mapa interactivo",
  // CTA final
  pasamos: "¿Pasamos a verlo?",
  ctaWa: "Mándanos un par de fotos por WhatsApp o llámanos.",
  ctaSinWa: "Llámanos y cuéntanos qué necesitas.",
  // El taller
  trabajamosCon: "Trabajamos con",
  tallerCifras: "El taller en cifras",
  quienHace: "Quién hace tu trabajo",
  cifrasTaller: "Cifras del taller",
  hablaConNosotros: "Habla con nosotros",
  conoceTaller: "Conoce el taller →",
  equipo: "El equipo",
  marcasAcreditaciones: "Marcas y acreditaciones",
  // Garantías
  garantias: "Garantías",
  nuestrasGarantias: "Nuestras garantías",
  // Proceso
  comoTrabajamos: "Cómo trabajamos",
  asiTrabajamos: "Así trabajamos, paso a paso",
  paso: "Paso",
  // Reseñas
  resenasTitulo: "Reseñas",
  tablon: "El tablón del taller",
  de5: "de 5",
  estrellas: "estrellas",
  verTodasGoogle: "Ver todas en Google →",
  // Zonas y preguntas
  zonas: "Zonas",
  dondeTrabajamos: "Dónde trabajamos",
  trabajamosEn: "Trabajamos en",
  siEstasCerca: "Si estás cerca y no ves tu municipio, pregúntanos.",
  preguntasFrecuentes: "Preguntas frecuentes",
  // Configurador
  pidePresupuesto: "Pide presupuesto",
  tresToques: "Cuéntanos qué necesitas en tres toques",
  preparamos: "Preparamos el mensaje por ti y lo envías por WhatsApp. No te pedimos datos.",
  prefieroLlamar: "Prefiero llamar",
  dondes: ["un piso", "un local o comercio", "una comunidad", "una casa"],
  cuandos: ["esta semana", "este mes", "sin prisa"],
  pasoDe3: (n: number) => `Paso ${n} de 3`,
  queNecesitas: "¿Qué necesitas?",
  dondePregunta: "¿Dónde?",
  paraCuando: "¿Para cuándo?",
  tuMensaje: "Tu mensaje",
  que: "Qué",
  cuando: "Cuándo",
  cambiar: "Cambiar",
  asiLlegara: "Así llegará a",
  enviarA: "Enviar a",
  enviarWa: "Enviar por WhatsApp",
  pasoAnterior: "← Paso anterior",
  mensajeConfigurador: (que: string, donde: string, cuando: string) =>
    `Hola, os escribo desde vuestra web. Necesito ${que} para ${donde}, ${cuando}. ¿Cuándo podéis pasar a verlo?`,
  // Mapa interactivo
  acercar: "Acercar",
  alejar: "Alejar",
  pantallaCompleta: "Pantalla completa",
  // Legales (las páginas siguen en castellano)
  avisoLegal: "Aviso legal",
  privacidad: "Política de privacidad",
  cookies: "Política de cookies",
  // Mensajes de WhatsApp
  mensajeGeneral: "Hola, os escribo desde vuestra web.",
  mensajeNoEncontrada: "Hola, he llegado a una página de vuestra web que no existe. Quería preguntaros:",
  mensajeServicio: (t: string) => `Hola, quiero información sobre ${t}.`,
  mensajeTrabajo: (t: string) => `Hola, he visto el trabajo «${t}» y quiero algo parecido.`,
};

const CA: Textos = {
  saltar: "Vés al contingut",
  inicio: "Inici",
  obras: "Obres",
  servicios: "Serveis",
  elTaller: "El taller",
  contacto: "Contacte",
  menu: "Menú",
  cerrar: "Tancar",
  principal: "Principal",
  migas: "Fil d'Ariadna",
  llamar: "Trucar",
  al: "al",
  whatsapp: "WhatsApp",
  contactoRapido: "Contacte ràpid",
  cuentanos: "Explica'ns què necessites",
  escribenos: "Escriu-nos per WhatsApp",
  llamarAlTaller: "Trucar al taller",
  desde: "Des de",
  desdeMin: "des de",
  en: "a",
  enGoogle: "a Google",
  resena: "ressenya",
  resenas: "ressenyes",
  anioTaller: "any de taller",
  aniosTaller: "anys de taller",
  personasTaller: "persones al taller",
  municipio: "municipi",
  municipios: "municipis",
  locale: "ca-ES",
  idiomaEtiqueta: "Idioma",
  obrasRecientes: "Obres recents",
  loUltimo: "El més nou que ha sortit del taller",
  noEncontradaTitulo: "Pàgina no trobada",
  noEncontradaSello: "Aquesta peça no és al taller",
  noEncontradaH1: "No trobem aquesta pàgina",
  noEncontradaTexto: "Potser l'adreça està mal escrita o la pàgina ja no existeix. Et deixem per on continuar.",
  enlaces: "Enllaços",
  contactoEntradaWa: "Escriu-nos per WhatsApp o truca'ns al taller.",
  contactoEntradaDir: "Truca'ns o passa per la botiga.",
  contactoEntradaEmail: "Truca'ns al taller o escriu-nos un correu.",
  datosContacto: "Dades de contacte",
  mandanosFotos: "Envia'ns fotos i et direm alguna cosa",
  escribirWa: "Escriure per WhatsApp",
  telefono: "Telèfon",
  email: "Correu electrònic",
  escribirEmail: "Escriure un correu",
  comoLlegar: "Com arribar-hi",
  horario: "Horari",
  anio: "any",
  anios: "anys",
  enElMismoOficio: "en el mateix ofici",
  seAbreElTaller: "S'obre el taller",
  hoy: "Avui",
  fotosDelTaller: "Fotos del taller",
  serviciosEntrada: "Tot el que fem al taller i a casa teva. Tria'n un per veure què inclou.",
  pedirPresupuesto: "Demanar pressupost",
  detalleServicio: "Detall del servei",
  queIncluye: "Què inclou",
  masFotos: "Més fotos",
  trabajosDelServicio: "Treballs d'aquest servei",
  listaServicios: "Llista de serveis",
  loQueHacemos: "El que fem al taller",
  verServicio: "Veure el servei →",
  trabajosEntrada: "Treballs acabats que han sortit del nostre taller.",
  trabajosEntradaGaleria: "Fotos de treballs que han sortit del nostre taller.",
  donde: "On",
  anioCampo: "Any",
  tamano: "Mida",
  plazo: "Termini",
  precio: "Preu",
  datosObra: "Dades de l'obra",
  arrastra: "Arrossega per comparar l'abans i el després",
  servicio: "Servei",
  masFotosObra: "Més fotos de l'obra",
  quieroParecido: "Vull una cosa semblant",
  pedirParecido: "Demanar una cosa semblant",
  verTodasObras: "Veure totes les obres →",
  verTodasFotos: "Veure totes les fotos →",
  antes: "Abans",
  despues: "Després",
  compararAntesDespues: "Comparar l'abans i el després",
  porcientoAntes: "abans",
  pie: "Peu de pàgina",
  paginas: "Pàgines",
  legalRedes: "Legal i xarxes",
  dondeEstamos: "On som",
  mapa: "Mapa",
  verMapa: "Veure el mapa interactiu",
  pasamos: "Passem a veure-ho?",
  ctaWa: "Envia'ns un parell de fotos per WhatsApp o truca'ns.",
  ctaSinWa: "Truca'ns i explica'ns què necessites.",
  trabajamosCon: "Treballem amb",
  tallerCifras: "El taller en xifres",
  quienHace: "Qui fa la teva feina",
  cifrasTaller: "Xifres del taller",
  hablaConNosotros: "Parla amb nosaltres",
  conoceTaller: "Coneix el taller →",
  equipo: "L'equip",
  marcasAcreditaciones: "Marques i acreditacions",
  garantias: "Garanties",
  nuestrasGarantias: "Les nostres garanties",
  comoTrabajamos: "Com treballem",
  asiTrabajamos: "Així treballem, pas a pas",
  paso: "Pas",
  resenasTitulo: "Ressenyes",
  tablon: "El tauler del taller",
  de5: "de 5",
  estrellas: "estrelles",
  verTodasGoogle: "Veure-les totes a Google →",
  zonas: "Zones",
  dondeTrabajamos: "On treballem",
  trabajamosEn: "Treballem a",
  siEstasCerca: "Si ets a prop i no hi veus el teu municipi, pregunta'ns.",
  preguntasFrecuentes: "Preguntes freqüents",
  pidePresupuesto: "Demana pressupost",
  tresToques: "Explica'ns què necessites en tres tocs",
  preparamos: "Et preparem el missatge i tu l'envies per WhatsApp. No et demanem dades.",
  prefieroLlamar: "Prefereixo trucar",
  dondes: ["un pis", "un local o comerç", "una comunitat", "una casa"],
  cuandos: ["aquesta setmana", "aquest mes", "sense pressa"],
  pasoDe3: (n: number) => `Pas ${n} de 3`,
  queNecesitas: "Què necessites?",
  dondePregunta: "On?",
  paraCuando: "Per a quan?",
  tuMensaje: "El teu missatge",
  que: "Què",
  cuando: "Quan",
  cambiar: "Canviar",
  asiLlegara: "Així li arribarà a",
  enviarA: "Enviar a",
  enviarWa: "Enviar per WhatsApp",
  pasoAnterior: "← Pas anterior",
  mensajeConfigurador: (que: string, donde: string, cuando: string) =>
    `Hola, us escric des del vostre web. Necessito ${que} per a ${donde}, ${cuando}. Quan podríeu passar a veure-ho?`,
  acercar: "Apropa",
  alejar: "Allunya",
  pantallaCompleta: "Pantalla completa",
  avisoLegal: "Avís legal",
  privacidad: "Política de privacitat",
  cookies: "Política de galetes",
  mensajeGeneral: "Hola, us escric des del vostre web.",
  mensajeNoEncontrada: "Hola, he arribat a una pàgina del vostre web que no existeix. Us volia preguntar:",
  mensajeServicio: (t: string) => `Hola, voldria informació sobre ${t}.`,
  mensajeTrabajo: (t: string) => `Hola, he vist el treball «${t}» i en vull un de semblant.`,
};

const TEXTOS: Record<Idioma, Textos> = { es: ES, ca: CA };

/** Enlaces legales del pie con el texto en el idioma de la página (las páginas siguen en castellano). */
export function enlacesLegalesDe(i: Idioma) {
  const tx = TEXTOS[i];
  return [
    { href: "/aviso-legal", texto: tx.avisoLegal },
    { href: "/privacidad", texto: tx.privacidad },
    { href: "/cookies", texto: tx.cookies },
  ] as const;
}

const DIAS_CA: Record<string, string> = {
  lunes: "dilluns",
  martes: "dimarts",
  miércoles: "dimecres",
  jueves: "dijous",
  viernes: "divendres",
  sábado: "dissabte",
  domingo: "diumenge",
};

/**
 * `formatearHorario` de core (en castellano) y, en catalán, su traducción: días, « a » → «De … a …»
 * y « y » → « i ».
 */
export function horarioDe(horario: SiteConfig["contacto"]["horario"], i: Idioma) {
  const lineas = formatearHorario(horario);
  if (i === "es") return lineas;
  return lineas.map(({ dias, horas }) => {
    let d = dias.toLowerCase().replace(/[a-záéíóú]+/g, (p) => DIAS_CA[p] ?? p).replace(/ y /g, " i ");
    if (/^\S+ a \S+$/.test(d)) d = `de ${d}`;
    return { dias: d.charAt(0).toUpperCase() + d.slice(1), horas: horas.replace(/ y /g, " i ") };
  });
}

/** Pasos por defecto de tipo proyecto (los de core, en catalán). */
export const PASOS_PROYECTO_CA = [
  { titulo: "Ens expliques què necessites", texto: "Ens truques o ens escrius i veiem què vols fer." },
  { titulo: "Prenem mides", texto: "Venim a veure-ho i prenem les mides reals." },
  { titulo: "Pressupost per escrit", texto: "Amb el detall del que inclou." },
  { titulo: "Ho fem", texto: "I ho deixem acabat i net." },
];

const MESES_CA = ["gener", "febrer", "març", "abril", "maig", "juny", "juliol", "agost", "setembre", "octubre", "novembre", "desembre"];

/** «marzo de 2026» / «març de 2026» (mes y año, sin preposición delante del mes). */
export function fechaResenaDe(fecha: string, i: Idioma): string {
  if (i === "es") return fechaResena(fecha);
  const [anio, mes] = fecha.split("-");
  const nombre = MESES_CA[Number(mes) - 1];
  return anio && nombre ? `${nombre} de ${anio}` : fecha;
}
