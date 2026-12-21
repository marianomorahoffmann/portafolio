const base = process.env.NEXT_PUBLIC_BASE_PATH ?? "";
export const img = (file: string) => `${base}/img/${file}`;

export const contacto = {
  correo: "mmorahoff@gmail.com",
  github: "https://github.com/marianomorahoffmann",
  ciudad: "Santiago, Chile",
};

export type Sistema = {
  id: string;
  nombre: string;
  resuelve: string;
  stack: string;
  estado: string;
  desde: string;
  captura: { src: string; alt: string; w: number; h: number; pie: string; movil: { src: string; w: number; h: number } };
  texto: string;
  puntos: string[];
  recorrido: { titulo: string; pasos: string[] };
  cifra?: string;
  nota?: string;
  links: { label: string; href: string }[];
};

export const sistemas: Sistema[] = [
  {
    id: "tienda",
    nombre: "Tienda Invisible",
    resuelve: "E-commerce de música y merch para un sello independiente",
    stack: "Next.js, TypeScript, PostgreSQL, Drizzle ORM, Vercel",
    estado: "En producción",
    desde: "2026",
    captura: {
      src: img("tienda.jpg"),
      alt: "Portada de Tienda Invisible: cuenta regresiva del drop y grilla de vinilos, CD y poleras",
      w: 1200,
      h: 556,
      pie: "Portada del drop en tiendainvisible.cl",
      movil: { src: img("tienda-m.jpg"), w: 390, h: 560 },
    },
    texto:
      "Plataforma completa para vender ediciones limitadas directo al público: tienda pública, panel de administración para el equipo y vistas privadas para cada banda. Sostuvo la preventa de un vinilo numerado y un drop navideño con productos de 9 bandas.",
    puntos: [
      "Diseño de los procesos que rigen el sistema, desde el pago hasta la entrega, para que el equipo sepa en todo momento qué falta resolver.",
      "Automatización de pagos, envíos, correos y agenda de retiros con Mercado Pago, Shipit, Resend y Google Calendar.",
      "Cuentas claras con cada banda: cada artista ve sus ventas y lo que le corresponde.",
    ],
    recorrido: {
      titulo: "Recorrido de un pedido",
      pasos: ["Pago", "Despacho o retiro", "Entrega", "Liquidación a la banda"],
    },
    cifra: "+100 clientes, envíos a todo Chile",
    links: [
      { label: "Visitar tiendainvisible.cl", href: "https://tiendainvisible.cl" },
      { label: "Ver código", href: "https://github.com/marianomorahoffmann/tienda-invisible-codigo" },
    ],
  },
  {
    id: "caja",
    nombre: "Caja Doblecara",
    resuelve: "Punto de venta para sellos en eventos, incluso sin señal",
    stack: "JavaScript, PWA, Netlify Functions, PostgreSQL",
    estado: "En uso en eventos",
    desde: "2026",
    captura: {
      src: img("caja.jpg"),
      alt: "Caja Doblecara: historial de eventos de la cuenta de un sello, con fecha y número de ventas y montos ocultos",
      w: 1200,
      h: 556,
      pie: "Historial de eventos de un sello, con los montos ocultos",
      movil: { src: img("caja-m.jpg"), w: 855, h: 461 },
    },
    texto:
      "Punto de venta web para que sellos independientes vendan su merch en eventos, cada uno con su propia cuenta. Permite llevar el inventario, cobrar y cuadrar la caja de cada evento, incluso cuando se cae la señal.",
    puntos: [
      "Varias personas pueden vender a la vez, cada una desde su equipo.",
      "Genera un informe de cada evento con el detalle de las ventas por banda, la comisión de tarjeta y lo que le corresponde a cada una.",
    ],
    recorrido: {
      titulo: "Cómo funciona sin señal",
      pasos: ["Cargar inventario", "Abrir caja", "Vender, con o sin señal", "Cerrar caja e informe por banda"],
    },
    links: [{ label: "Ver código", href: "https://github.com/marianomorahoffmann/caja-doblecara" }],
  },
  {
    id: "agenda",
    nombre: "Agenda de Catedral Estudios",
    resuelve: "Reservas de sala de ensayo, dentro de Tienda Invisible",
    stack: "Next.js, Google Apps Script",
    estado: "En producción",
    desde: "2026",
    captura: {
      src: img("sala.jpg"),
      alt: "Agenda de la sala de ensayo de Catedral Estudios: selector de días y horas disponibles",
      w: 760,
      h: 645,
      pie: "Selector de días y horas de la sala",
      movil: { src: img("sala-m.jpg"), w: 390, h: 560 },
    },
    texto:
      "Página pública donde las bandas eligen día y horas, reciben la confirmación por correo y pueden cancelar desde su link, mientras el estudio sigue trabajando desde su propio Google Calendar y ve quién ensaya cada día.",
    puntos: ["Integrada al Google Calendar que el estudio ya usaba, sin costos adicionales."],
    recorrido: {
      titulo: "Cómo reserva una banda",
      pasos: ["Elige día y horas", "Recibe la confirmación", "El estudio lo ve en su calendario", "Cancela desde su link si hace falta"],
    },
    links: [
      { label: "Ver la agenda", href: "https://tiendainvisible.cl/sala" },
      { label: "Ver código", href: "https://github.com/marianomorahoffmann/tienda-invisible-codigo" },
    ],
  },
];

export const experiencia = [
  {
    fecha: "2026 – hoy",
    cargo: "Administrador y Desarrollador",
    org: "Tienda Invisible · Santiago",
    detalle: "Desarrollo y operación de la tienda, del diseño de procesos a los despachos.",
  },
  {
    fecha: "2026",
    cargo: "Director General",
    org: "Unísono Records · Santiago",
    detalle:
      "Producción y difusión de más de 20 eventos con artistas de Chile, México y Perú, usando datos de ventas y de público para orientar la promoción y las inversiones.",
  },
  {
    fecha: "Ene – Feb 2025",
    cargo: "Práctica Profesional I",
    org: "Supermercados Trébol · Área de informática",
    detalle:
      "Herramienta en Python y SQL para cruzar los datos de las cajas de 40 sucursales y validar cada versión del nuevo sistema, además de testing de medios de pago y ofertas.",
  },
  {
    fecha: "2022 – hoy",
    cargo: "Gestor Cultural",
    org: "Doble Cara Colectivo · Temuco – Santiago",
    detalle: "Organización de eventos y festivales, y gestión de alianzas con locales, artistas y organizaciones culturales.",
  },
  {
    fecha: "2021 – hoy",
    cargo: "Ingeniería Civil en Computación",
    org: "Universidad de Chile · 5° año",
    detalle: "Formación en minería de datos y deep learning.",
  },
];

export const habilidades: [string, string][] = [
  ["Lenguajes", "TypeScript, JavaScript, Python, SQL"],
  ["Desarrollo web", "Next.js, React, Node.js, Tailwind CSS, PWA, Google Apps Script"],
  ["Datos", "PostgreSQL, MySQL, pandas, Drizzle ORM"],
  ["Integraciones", "APIs REST y webhooks: Mercado Pago, Shipit, Resend, Google Calendar"],
  ["Herramientas", "Git, GitHub, Docker, Vercel, Netlify, agentes de IA para desarrollo"],
  ["Otras", "Diseño de procesos, testing de software, análisis de datos, gestión de proyectos"],
  ["Idiomas", "Español nativo · inglés avanzado"],
];
