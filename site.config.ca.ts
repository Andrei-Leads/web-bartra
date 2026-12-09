// Demo para Carpintería de Aluminio Bartra (Horta-Guinardó, Barcelona), template «Taller de siempre».
// Datos públicos de su ficha de Google (nombre, dirección, teléfono, horario, reseñas).
// PROVISIONAL (marcado abajo): razón social, NIF y email. WhatsApp 691 634 885 (dado por ysst, 8-dic).
// Fotos: de su ficha de Google, con permiso del negocio (ysst, 8-dic-2026).
// VERSIÓN EN CATALÁN (traducción de site.config.ts, 9-dic-2026). Misma estructura, slugs y rutas que la
// versión en español (los slugs ya estaban explícitos en todos los servicios y trabajos).
// Las reseñas (`resenas`) NO se traducen: son reseñas reales de Google, tal cual.
import { defineSiteConfig } from "@andrei-leads/core";

export default defineSiteConfig({
  negocio: {
    nombre: "Aluminios Bartra",
    nombreLegal: "Carpintería de Aluminio Bartra", // PROVISIONAL: razón social real sin confirmar
    nif: "B00000000", // PROVISIONAL
    sector: "Fusteria d'alumini",
    descripcionCorta: "Fusteria d'alumini de barri a Horta-Guinardó: finestres a mida, portes, reixes, mosquiteres i tendals. Prenem mides, fabriquem i instal·lem.",
    tipoSchema: ["HomeAndConstructionBusiness"],
  },
  contacto: {
    telefono: "+34933582528",
    whatsapp: "+34691634885",
    email: "info@aluminiosbartra.example", // PROVISIONAL
    direccion: { calle: "Passatge de Vila i Rosell, 10", cp: "08032", ciudad: "Barcelona", provincia: "Barcelona" },
    horario: [
      { dias: ["lunes", "martes", "miercoles", "jueves", "viernes"], abre: "10:00", cierra: "14:00" },
      { dias: ["lunes", "martes", "miercoles", "jueves", "viernes"], abre: "17:00", cierra: "20:00" },
    ],
    coordenadas: { lat: 41.42925, lng: 2.160571 },
    urgencias24h: false,
    fichaGoogle: "https://maps.google.com/?cid=6505605914004659360",
  },
  zonas: [],
  valoracion: { media: 4.9, total: 76 },
  imagenesHero: [
    { src: "/fotos/tienda-fachada.jpg", alt: "Façana de la botiga d'Aluminios Bartra al Passatge de Vila i Rosell", origen: "ficha-google" },
    { src: "/fotos/ventana-reja.jpg", alt: "Finestra d'alumini amb reixa vista des de dins", origen: "ficha-google" },
  ],
  servicios: [
    {
      titulo: "Finestres d'alumini", slug: "ventanas-aluminio",
      descripcion: "Finestres a mida, correderes o practicables, per canviar les velles sense deixar la paret feta un desastre.",
      contenido: [
        "Passem per casa a prendre mides, t'expliquem les opcions i et donem el pressupost abans de començar.",
        "Fabriquem cada finestra a la mida del forat i la instal·lem nosaltres. En acabar, retirem la finestra vella i la runa i ho deixem tot net.",
      ],
      incluye: ["Presa de mides a casa", "Finestra a mida", "Instal·lació pels nostres muntadors", "Retirada de la finestra vella i neteja"],
      imagenes: [{ src: "/fotos/ventana-reja.jpg", alt: "Finestra d'alumini amb reixa vista des de dins", origen: "ficha-google" }],
      preguntas: [],
    },
    {
      titulo: "Portes d'alumini", slug: "puertas",
      descripcion: "Portes d'entrada, de balcó i de comunitat, fetes a mida i instal·lades per nosaltres.",
      contenido: [
        "Fem portes exteriors per a pisos, plantes baixes i comunitats de veïns.",
        "Si la instal·lació es complica, no marxem fins que la porta tanca com ha de tancar.",
      ],
      incluye: ["Presa de mides", "Fabricació a mida", "Instal·lació", "Ajust final"],
      imagenes: [{ src: "/fotos/tienda-interior.jpg", alt: "Exposició de portes i finestres d'alumini a la botiga", origen: "ficha-google" }],
      preguntas: [],
    },
    {
      titulo: "Ballestes", slug: "ballestas",
      descripcion: "Reixes extensibles (ballestes) per a portes, finestres i terrasses: es pleguen a un costat quan no calen.",
      contenido: [
        "Fem ballestes a la mida de cada forat, per a plantes baixes, terrasses i locals.",
        "Quan no les necessites, es recullen a un costat i deixen el pas lliure; tancades, protegeixen la porta o la finestra.",
      ],
      incluye: ["Presa de mides", "Ballesta a mida", "Instal·lació"],
      imagenes: [{ src: "/fotos/reja-extensible-1.jpg", alt: "Reixa extensible plegada davant d'una porta de terrassa", origen: "ficha-google" }, { src: "/fotos/reja-extensible-2.jpg", alt: "Reixes extensibles tancades a la porta i la finestra de la terrassa", origen: "ficha-google" }],
      preguntas: [],
    },
    {
      titulo: "Reixes de ferro", slug: "rejas-hierro",
      descripcion: "Reixes de ferro fixes o amb fulles que s'obren, per a finestres i balcons.",
      contenido: [
        "Fem reixes de ferro a la mida de cada finestra o balcó, fixes o amb fulles practicables per poder-les obrir des de dins.",
      ],
      incluye: ["Presa de mides", "Reixa a mida", "Instal·lació"],
      imagenes: [{ src: "/fotos/reja-fija.jpg", alt: "Finestra amb reixa fixa en una façana de maó", origen: "ficha-google" }],
      preguntas: [],
    },
    {
      titulo: "Venecianes de seguretat", slug: "venecianas-seguridad",
      descripcion: "Persianes venecianes de seguretat: deixen passar la llum i l'aire i protegeixen la finestra.",
      contenido: [
        "Instal·lem venecianes de seguretat a la mida de cada finestra o porta de balcó.",
        "T'expliquem les opcions a la botiga o a casa i et donem el pressupost abans de començar.",
      ],
      incluye: ["Presa de mides", "Veneciana a mida", "Instal·lació"],
      imagenes: [],
      preguntas: [],
    },
    {
      titulo: "Mallorquines d'alumini", slug: "mallorquinas-aluminio",
      descripcion: "Persianes mallorquines d'alumini a mida per a finestres i balcons.",
      contenido: [
        "Fem mallorquines d'alumini a la mida de cada forat, per fer ombra i ventilar sense obrir del tot.",
      ],
      incluye: ["Presa de mides", "Mallorquina a mida", "Instal·lació"],
      imagenes: [],
      preguntas: [],
    },
    {
      titulo: "Mampares de bany", slug: "mamparas-bano",
      descripcion: "Mampares per a dutxa i banyera, a la mida del teu bany.",
      contenido: [
        "Prenem mides del plat de dutxa o de la banyera i t'instal·lem la mampara a mida.",
      ],
      incluye: ["Presa de mides", "Mampara a mida", "Instal·lació"],
      imagenes: [],
      preguntas: [],
    },
    {
      titulo: "Falsos sostres", slug: "falsos-techos",
      descripcion: "Falsos sostres d'alumini per a cuines, banys i locals.",
      contenido: [
        "Instal·lem falsos sostres d'alumini a cuines, banys i locals. Et donem el pressupost abans de començar.",
      ],
      incluye: ["Presa de mides", "Fals sostre a mida", "Instal·lació"],
      imagenes: [],
      preguntas: [],
    },
    {
      titulo: "Cobertes de policarbonat", slug: "techos-policarbonato",
      descripcion: "Cobertes de policarbonat per a patis i terrasses: cobreixen sense treure llum.",
      contenido: [
        "Fem cobertes de policarbonat amb estructura d'alumini per cobrir patis, terrasses i galeries sense perdre llum.",
      ],
      incluye: ["Presa de mides", "Estructura i coberta a mida", "Instal·lació"],
      imagenes: [],
      preguntas: [],
    },
    {
      titulo: "Tendals", slug: "toldos",
      descripcion: "Tendals per a terrasses i balcons, a la mida de l'espai.",
      contenido: [
        "Prenem mides de la terrassa o del balcó i t'instal·lem el tendal perquè tinguis ombra allà on la necessites.",
      ],
      incluye: ["Presa de mides", "Tendal a mida", "Instal·lació"],
      imagenes: [{ src: "/fotos/toldo-terraza.jpg", alt: "Tendal estès sobre una terrassa amb plantes", origen: "ficha-google" }],
      preguntas: [],
    },
    {
      titulo: "Mosquiteres", slug: "mosquiteras",
      descripcion: "Mosquiteres a mida per a finestres i balcons: venim a prendre mides i tornem a posar-les.",
      contenido: [
        "Prenem mides de cada finestra i t'instal·lem les mosquiteres sense obres. També canviem les que ja tens quan es trenquen.",
      ],
      incluye: ["Presa de mides", "Mosquitera a mida", "Instal·lació i retirada de les velles"],
      imagenes: [],
      preguntas: [],
    },
    {
      titulo: "Tanques i portes de jardí", slug: "vallas-puertas-jardin",
      descripcion: "Tanques i portes per a jardins, patis i entrades, fetes a mida.",
      contenido: [
        "Fem tanques i portes de jardí a la mida de l'entrada o del tancament, i les instal·lem nosaltres.",
      ],
      incluye: ["Presa de mides", "Tanca o porta a mida", "Instal·lació"],
      imagenes: [],
      preguntas: [],
    },
  ],
  trabajos: [
    {
      titulo: "Reixes extensibles en una planta baixa", slug: "rejas-extensibles",
      descripcion: "Reixes extensibles per a la porta i les finestres que donen a la terrassa: es pleguen a un costat quan no calen.",
      servicio: "ballestas",
      contenido: [],
      imagenes: [{ src: "/fotos/reja-extensible-1.jpg", alt: "Reixa extensible plegada davant d'una porta de terrassa", origen: "ficha-google" }, { src: "/fotos/reja-extensible-2.jpg", alt: "Reixes extensibles tancades a la porta i la finestra de la terrassa", origen: "ficha-google" }, { src: "/fotos/reja-extensible-3.jpg", alt: "Reixa extensible en una finestra de la planta baixa", origen: "ficha-google" }],
    },
    {
      titulo: "Finestra d'alumini amb reixa", slug: "ventana-con-reja",
      descripcion: "Finestra d'alumini de color gris fosc amb una reixa a joc.",
      servicio: "ventanas-aluminio",
      contenido: [],
      imagenes: [{ src: "/fotos/ventana-reja.jpg", alt: "Finestra d'alumini amb reixa vista des de dins", origen: "ficha-google" }, { src: "/fotos/reja-fija.jpg", alt: "Finestra amb reixa fixa en una façana de maó", origen: "ficha-google" }],
    },
    {
      titulo: "Tendal per a una terrassa", slug: "toldo-terraza",
      descripcion: "Tendal extensible per fer ombra a tota la terrassa.",
      servicio: "toldos",
      contenido: [],
      imagenes: [{ src: "/fotos/toldo-terraza.jpg", alt: "Tendal estès sobre una terrassa amb plantes", origen: "ficha-google" }],
    },
  ],
  // Reseñas reales de Google: NO se traducen (autor, texto y fecha tal cual).
  resenas: [
    { autor: "Teresa P.", puntuacion: 5, fuente: "google", texto: "Después de buscar varias empresas de carpintería de aluminio y con presupuestos parecidos, nos decidimos por Carpintería de Aluminio Bartra. Ayer terminaron la instalación de las ventanas y han quedado muy bonitas. 5 estrellas por el trato de Imma en la tienda, por su atención e información, y por la profesionalidad y el buen trabajo de los tres montadores." },
    { autor: "Jordi C.", puntuacion: 5, fuente: "google", texto: "Me han cambiado las mosquiteras de casa. A destacar la rapidez para venir a tomar las medidas, la rapidez en venir a ponerlas y la profesionalidad de los técnicos. Paco y su ayudante no solo retiraron los escombros, sino que lo dejaron todo más limpio de lo que estaba." },
    { autor: "Juan Cruz N.", puntuacion: 5, fuente: "google", texto: "Muy contentos con la atención desde el primer día. Nos cambiaron la ventana de la habitación del niño y, a pesar de la dificultad porque la antigua estaba pegada con mortero y espuma, han dejado la ventana nueva y la pared que la rodea perfectas. Se nota que tienen experiencia." },
    { autor: "Mayte M.", puntuacion: 5, fuente: "google", texto: "Grandes profesionales, excelentes personas, atentos y responsables. Se encargaron de la instalación de la puerta de la comunidad y, aunque no era fácil y dio problemas, no han parado hasta que ha quedado de 10. Habéis ganado un cliente fiel." },
    { autor: "Sergio H.", puntuacion: 5, fuente: "google", texto: "Nos decidimos por ellos por la cantidad de buenos comentarios y por estar en el barrio, y no podíamos quedar más contentos. Todo fue genial, tanto en la tienda como los montadores. Totalmente recomendables." },
    { autor: "Xavi S.", puntuacion: 5, fuente: "google", texto: "Instalamos una reja con hojas y estamos muy contentos tanto con el proceso como con el resultado. Contaremos con ellos para futuras reformas." },
  ],
  proceso: [],
  acreditaciones: [],
  garantias: [],
  marcas: [],
  empresa: {
    historia: [
      "Som una fusteria d'alumini d'Horta-Guinardó, amb botiga al Passatge de Vila i Rosell. Hi ha famílies del barri que ens van trucar fa més de vint anys per canviar les finestres i que avui són els seus fills els qui ens tornen a trucar.",
      "A la botiga t'atenem i t'assessorem; els nostres muntadors prenen mides a casa i instal·len finestres, portes, reixes, mosquiteres i tendals.",
    ],
    imagenes: [
      { src: "/fotos/tienda-interior.jpg", alt: "Exposició de portes i finestres a la botiga", origen: "ficha-google" },
      { src: "/fotos/tienda-persiana.jpg", alt: "Rètol «Fabricació pròpia en fusteria d'alumini» sobre la persiana de la botiga", origen: "ficha-google" },
      { src: "/fotos/tienda-calle.jpg", alt: "La botiga vista des del pas de vianants del passatge", origen: "ficha-google" },
    ],
    equipo: [],
  },
  galeria: [],
  preguntas: [],
  redes: {},
  analitica: { vercel: true },
  seo: {
    titulo: "Fusteria d'alumini a Horta-Guinardó | Aluminios Bartra",
    descripcion: "Finestres d'alumini a mida, portes, reixes i mosquiteres a Horta-Guinardó, Barcelona. Prenem mides, fabriquem i instal·lem.",
    url: "https://web-bartra.vercel.app",
  },
});
