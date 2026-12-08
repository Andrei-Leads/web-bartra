// Demo para Carpintería de Aluminio Bartra (Horta-Guinardó, Barcelona), template «Taller de siempre».
// Datos públicos de su ficha de Google (nombre, dirección, teléfono, horario, reseñas).
// PROVISIONAL (marcado abajo): razón social, NIF y email. WhatsApp 691 634 885 (dado por ysst, 8-dic).
// Fotos: de su ficha de Google, con permiso del negocio (ysst, 8-dic-2026).
import { defineSiteConfig } from "@andrei-leads/core";

export default defineSiteConfig({
  negocio: {
    nombre: "Aluminios Bartra",
    nombreLegal: "Carpintería de Aluminio Bartra", // PROVISIONAL: razón social real sin confirmar
    nif: "B00000000", // PROVISIONAL
    sector: "Carpintería de aluminio",
    descripcionCorta: "Carpintería de aluminio de barrio en Horta-Guinardó: ventanas a medida, puertas, rejas, mosquiteras y toldos. Medimos, fabricamos e instalamos.",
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
    { src: "/fotos/tienda-fachada.jpg", alt: "Fachada de la tienda de Aluminios Bartra en el Passatge de Vila i Rosell", origen: "ficha-google" },
    { src: "/fotos/ventana-reja.jpg", alt: "Ventana de aluminio con reja vista desde dentro", origen: "ficha-google" },
  ],
  servicios: [
    {
      titulo: "Ventanas de aluminio", slug: "ventanas-aluminio",
      descripcion: "Ventanas a medida, correderas o practicables, para cambiar las viejas sin dejar la pared hecha un desastre.",
      contenido: [
        "Pasamos por casa a tomar medidas, te explicamos las opciones y te damos el presupuesto antes de empezar.",
        "Fabricamos cada ventana a la medida del hueco y la instalamos nosotros. Al terminar retiramos la ventana vieja y los escombros y lo dejamos todo limpio.",
      ],
      incluye: ["Medición en casa", "Ventana a medida", "Instalación por nuestros montadores", "Retirada de la ventana vieja y limpieza"],
      imagenes: [{ src: "/fotos/ventana-reja.jpg", alt: "Ventana de aluminio con reja vista desde dentro", origen: "ficha-google" }],
      preguntas: [],
    },
    {
      titulo: "Puertas de aluminio", slug: "puertas",
      descripcion: "Puertas de entrada, de balcón y de comunidad, hechas a medida e instaladas por nosotros.",
      contenido: [
        "Hacemos puertas exteriores para pisos, plantas bajas y comunidades de vecinos.",
        "Si la instalación se complica, no nos vamos hasta que la puerta cierra como tiene que cerrar.",
      ],
      incluye: ["Medición", "Fabricación a medida", "Instalación", "Ajuste final"],
      imagenes: [{ src: "/fotos/tienda-interior.jpg", alt: "Exposición de puertas y ventanas de aluminio en la tienda", origen: "ficha-google" }],
      preguntas: [],
    },
    {
      titulo: "Ballestas", slug: "ballestas",
      descripcion: "Rejas extensibles (ballestas) para puertas, ventanas y terrazas: se pliegan a un lado cuando no hacen falta.",
      contenido: [
        "Hacemos ballestas a la medida de cada hueco, para plantas bajas, terrazas y locales.",
        "Cuando no las necesitas se recogen a un lado y dejan el paso libre; cerradas, protegen la puerta o la ventana.",
      ],
      incluye: ["Medición", "Ballesta a medida", "Instalación"],
      imagenes: [{ src: "/fotos/reja-extensible-1.jpg", alt: "Reja extensible plegada ante una puerta de terraza", origen: "ficha-google" }, { src: "/fotos/reja-extensible-2.jpg", alt: "Rejas extensibles cerradas en la puerta y la ventana de la terraza", origen: "ficha-google" }],
      preguntas: [],
    },
    {
      titulo: "Rejas de hierro", slug: "rejas-hierro",
      descripcion: "Rejas de hierro fijas o con hojas que se abren, para ventanas y balcones.",
      contenido: [
        "Hacemos rejas de hierro a la medida de cada ventana o balcón, fijas o con hojas practicables para poder abrirlas desde dentro.",
      ],
      incluye: ["Medición", "Reja a medida", "Instalación"],
      imagenes: [{ src: "/fotos/reja-fija.jpg", alt: "Ventana con reja fija en una fachada de ladrillo", origen: "ficha-google" }],
      preguntas: [],
    },
    {
      titulo: "Venecianas de seguridad", slug: "venecianas-seguridad",
      descripcion: "Persianas venecianas de seguridad: dejan pasar la luz y el aire y protegen la ventana.",
      contenido: [
        "Instalamos venecianas de seguridad a la medida de cada ventana o puerta de balcón.",
        "Te explicamos las opciones en la tienda o en casa y te damos el presupuesto antes de empezar.",
      ],
      incluye: ["Medición", "Veneciana a medida", "Instalación"],
      imagenes: [],
      preguntas: [],
    },
    {
      titulo: "Mallorquinas de aluminio", slug: "mallorquinas-aluminio",
      descripcion: "Mallorquinas de aluminio a medida para ventanas y balcones.",
      contenido: [
        "Hacemos mallorquinas de aluminio a la medida de cada hueco, para dar sombra y ventilar sin abrir del todo.",
      ],
      incluye: ["Medición", "Mallorquina a medida", "Instalación"],
      imagenes: [],
      preguntas: [],
    },
    {
      titulo: "Mamparas de baño", slug: "mamparas-bano",
      descripcion: "Mamparas para ducha y bañera, a la medida de tu baño.",
      contenido: [
        "Tomamos medidas del plato de ducha o de la bañera y te instalamos la mampara a medida.",
      ],
      incluye: ["Medición", "Mampara a medida", "Instalación"],
      imagenes: [],
      preguntas: [],
    },
    {
      titulo: "Falsos techos", slug: "falsos-techos",
      descripcion: "Falsos techos de aluminio para cocinas, baños y locales.",
      contenido: [
        "Instalamos falsos techos de aluminio en cocinas, baños y locales. Te damos el presupuesto antes de empezar.",
      ],
      incluye: ["Medición", "Falso techo a medida", "Instalación"],
      imagenes: [],
      preguntas: [],
    },
    {
      titulo: "Techos de policarbonato", slug: "techos-policarbonato",
      descripcion: "Techos de policarbonato para patios y terrazas: cubren sin quitar luz.",
      contenido: [
        "Hacemos techos de policarbonato con estructura de aluminio para cubrir patios, terrazas y galerías sin perder luz.",
      ],
      incluye: ["Medición", "Estructura y techo a medida", "Instalación"],
      imagenes: [],
      preguntas: [],
    },
    {
      titulo: "Toldos", slug: "toldos",
      descripcion: "Toldos para terrazas y balcones, a la medida del espacio.",
      contenido: [
        "Tomamos medidas de la terraza o el balcón y te instalamos el toldo para que tengas sombra donde la necesitas.",
      ],
      incluye: ["Medición", "Toldo a medida", "Instalación"],
      imagenes: [{ src: "/fotos/toldo-terraza.jpg", alt: "Toldo extendido sobre una terraza con plantas", origen: "ficha-google" }],
      preguntas: [],
    },
    {
      titulo: "Mosquiteras", slug: "mosquiteras",
      descripcion: "Mosquiteras a medida para ventanas y balcones: venimos a medir y volvemos a ponerlas.",
      contenido: [
        "Tomamos medidas de cada ventana y te instalamos las mosquiteras sin obra. También cambiamos las que ya tienes cuando se rompen.",
      ],
      incluye: ["Medición", "Mosquitera a medida", "Instalación y retirada de las viejas"],
      imagenes: [],
      preguntas: [],
    },
    {
      titulo: "Vallas y puertas de jardín", slug: "vallas-puertas-jardin",
      descripcion: "Vallas y puertas para jardines, patios y entradas, hechas a medida.",
      contenido: [
        "Hacemos vallas y puertas de jardín a la medida de la entrada o del cerramiento, y las instalamos nosotros.",
      ],
      incluye: ["Medición", "Valla o puerta a medida", "Instalación"],
      imagenes: [],
      preguntas: [],
    },
  ],
  trabajos: [
    {
      titulo: "Rejas extensibles en una planta baja", slug: "rejas-extensibles",
      descripcion: "Rejas extensibles para la puerta y las ventanas que dan a la terraza: se pliegan a un lado cuando no hacen falta.",
      servicio: "ballestas",
      contenido: [],
      imagenes: [{ src: "/fotos/reja-extensible-1.jpg", alt: "Reja extensible plegada ante una puerta de terraza", origen: "ficha-google" }, { src: "/fotos/reja-extensible-2.jpg", alt: "Rejas extensibles cerradas en la puerta y la ventana de la terraza", origen: "ficha-google" }, { src: "/fotos/reja-extensible-3.jpg", alt: "Reja extensible en una ventana de la planta baja", origen: "ficha-google" }],
    },
    {
      titulo: "Ventana de aluminio con reja", slug: "ventana-con-reja",
      descripcion: "Ventana de aluminio en gris oscuro con reja a juego.",
      servicio: "ventanas-aluminio",
      contenido: [],
      imagenes: [{ src: "/fotos/ventana-reja.jpg", alt: "Ventana de aluminio con reja vista desde dentro", origen: "ficha-google" }, { src: "/fotos/reja-fija.jpg", alt: "Ventana con reja fija en una fachada de ladrillo", origen: "ficha-google" }],
    },
    {
      titulo: "Toldo para una terraza", slug: "toldo-terraza",
      descripcion: "Toldo extensible para dar sombra a toda la terraza.",
      servicio: "toldos",
      contenido: [],
      imagenes: [{ src: "/fotos/toldo-terraza.jpg", alt: "Toldo extendido sobre una terraza con plantas", origen: "ficha-google" }],
    },
  ],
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
      "Somos una carpintería de aluminio de Horta-Guinardó, con tienda en el Passatge de Vila i Rosell. Hay familias del barrio que nos llamaron hace más de veinte años para cambiar sus ventanas y que hoy vuelven a llamarnos sus hijos.",
      "En la tienda te atendemos y te asesoramos; nuestros montadores toman medidas en casa e instalan ventanas, puertas, rejas, mosquiteras y toldos.",
    ],
    imagenes: [
      { src: "/fotos/tienda-interior.jpg", alt: "Exposición de puertas y ventanas en la tienda", origen: "ficha-google" },
      { src: "/fotos/tienda-persiana.jpg", alt: "Rótulo «Fabricació pròpia en fusteria d'alumini» sobre la persiana de la tienda", origen: "ficha-google" },
      { src: "/fotos/tienda-calle.jpg", alt: "La tienda vista desde el paso de peatones del pasaje", origen: "ficha-google" },
    ],
    equipo: [],
  },
  galeria: [],
  preguntas: [],
  redes: {},
  analitica: { vercel: true },
  seo: {
    titulo: "Carpintería de aluminio en Horta-Guinardó | Aluminios Bartra",
    descripcion: "Ventanas de aluminio a medida, puertas, rejas y mosquiteras en Horta-Guinardó, Barcelona. Medimos, fabricamos e instalamos.",
    url: "https://web-bartra.vercel.app",
  },
});
