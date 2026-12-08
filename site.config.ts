// Demo para Carpintería de Aluminio Bartra (Horta-Guinardó, Barcelona), template «Taller de siempre».
// Datos públicos de su ficha de Google (nombre, dirección, teléfono, horario, reseñas).
// PROVISIONAL (marcado abajo): razón social, NIF y email. Sin WhatsApp (solo tenemos el fijo).
// Fotos: de relleno del template (origen "ia"); ninguna en /trabajos. Sin permiso aún para usar las suyas.
import { defineSiteConfig } from "@andrei-leads/core";

export default defineSiteConfig({
  negocio: {
    nombre: "Aluminios Bartra",
    nombreLegal: "Carpintería de Aluminio Bartra", // PROVISIONAL: razón social real sin confirmar
    nif: "B00000000", // PROVISIONAL
    sector: "Carpintería de aluminio",
    descripcionCorta: "Carpintería de aluminio de barrio en Horta-Guinardó: ventanas a medida, puertas, rejas y mosquiteras. Medimos, fabricamos e instalamos.",
    tipoSchema: ["HomeAndConstructionBusiness"],
  },
  contacto: {
    telefono: "+34933582528",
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
    { src: "/ejemplo/hero-taller.jpg", alt: "Interior del taller con luz de claraboya sobre el banco de trabajo", origen: "ia" },
    { src: "/ejemplo/servicio-aluminio.jpg", alt: "Ventana corredera de aluminio terminada sobre el banco del taller", origen: "ia" },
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
      imagenes: [{ src: "/ejemplo/servicio-aluminio.jpg", alt: "Ventana corredera de aluminio sobre el banco del taller", origen: "ia" }],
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
      imagenes: [{ src: "/ejemplo/obra-05-puerta-montgat.jpg", alt: "Puerta metálica gris en la entrada de una planta baja", origen: "ia" }],
      preguntas: [],
    },
    {
      titulo: "Rejas", slug: "rejas",
      descripcion: "Rejas fijas o con hojas que se abren, para ventanas y balcones.",
      contenido: [
        "Hacemos rejas a la medida de cada ventana o balcón, fijas o con hojas practicables para poder abrirlas desde dentro.",
      ],
      incluye: ["Medición", "Reja a medida", "Instalación"],
      imagenes: [],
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
  ],
  trabajos: [],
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
      "En la tienda te atendemos y te asesoramos; nuestros montadores toman medidas en casa e instalan ventanas, puertas, rejas y mosquiteras.",
    ],
    imagenes: [
      { src: "/ejemplo/taller-banco.jpg", alt: "Banco de trabajo con herramientas", origen: "ia" },
      { src: "/ejemplo/taller-espalda.jpg", alt: "Una persona de espaldas trabajando en la plegadora", origen: "ia" },
      { src: "/ejemplo/taller-manos.jpg", alt: "Dos pares de manos sujetando un perfil", origen: "ia" },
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
