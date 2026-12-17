export type ProjectScreen = {
  id: string;
  label: string;
  src: string;
  alt: string;
  caption: string;
};

export type Project = {
  slug: string;
  name: string;
  category: string;
  description: string;
  tags: string[];
  credit:
    | "Proyecto para cliente"
    | "Proyecto de Solvex"
    | "Proyecto propio"
    | "Trabajo anterior del equipo"
    | "Proyecto conceptual";
  published: boolean;
  cover?: string;
  url?: string;
  summary?: string;
  screens?: ProjectScreen[];
  challenge?: string;
  solution?: string;
  features?: string[];
};
export const projects: Project[] = [
  {
    slug: "hub-da-fe",
    name: "HUB da Fé",
    category: "Digital Platform · Web Application",
    description:
      "Una plataforma digital que conecta comunidades con profesionales y proveedores de servicios, facilitando la búsqueda, el contacto y la gestión de solicitudes desde un único lugar.",
    tags: ["Web Application", "UX & UI", "Full Stack Development"],
    credit: "Proyecto para cliente",
    published: true,
    cover: "/projects/hub-da-fe.webp",
    url: "https://hubdafe.vercel.app/",
    summary: "Una comunidad conectada. Los servicios, en un solo lugar.",
    challenge:
      "Facilitar la conexión entre las personas de una comunidad y los profesionales que pueden ayudarlas.",
    solution:
      "Una aplicación web que reúne profesionales y servicios, facilita la búsqueda y el contacto y permite gestionar solicitudes desde un único lugar.",
    features: [
      "Directorio de profesionales",
      "Búsqueda de servicios",
      "Contacto y solicitudes",
    ],
    screens: [
      {
        id: "inicio",
        label: "Inicio",
        src: "/projects/hub-da-fe.webp",
        alt: "Página de inicio real de HUB da Fé",
        caption: "Una puerta de entrada a los servicios de la comunidad.",
      },
      {
        id: "directorio",
        label: "Directorio",
        src: "/projects/hub-da-fe-directory.webp",
        alt: "Directorio público real de profesionales de HUB da Fé",
        caption:
          "Profesionales y servicios, organizados para facilitar la búsqueda.",
      },
      {
        id: "plataforma",
        label: "La plataforma",
        src: "/projects/hub-da-fe-about.webp",
        alt: "Presentación y funcionamiento de la plataforma HUB da Fé",
        caption:
          "El propósito y la propuesta de la plataforma, explicados con claridad.",
      },
    ],
  },
  {
    slug: "sendflush",
    name: "SendFlush",
    category: "Custom Software · Web Application",
    description:
      "Una aplicación web para preparar campañas de mensajería, programar los envíos y consultar las entregas, respuestas y clics de cada campaña.",
    tags: ["Software a medida", "Gestión de campañas", "Informes"],
    credit: "Proyecto de Solvex",
    published: true,
    cover: "/projects/sendflush.webp",
    url: "https://sendflush.lovable.app/",
    summary: "Del primer envío al seguimiento de la campaña.",
    challenge:
      "Coordinar las listas de contactos, la preparación de los mensajes y el calendario de envíos, y poder consultar después qué ha ocurrido en cada campaña.",
    solution:
      "SendFlush conecta la agenda de envíos con los informes de campaña. Cada envío tiene su fecha, volumen y lista de contactos, y el equipo puede seguir las entregas y la interacción desde el mismo sistema.",
    features: [
      "Agenda de envíos y lista de comprobación previa",
      "Importación de listas de contactos",
      "Informes de entregas, respuestas y clics",
    ],
    screens: [
      {
        id: "panel",
        label: "Panel general",
        src: "/projects/sendflush.webp",
        alt: "Panel general de SendFlush con los valores de la cuenta ocultos",
        caption:
          "El panel reúne el volumen de envíos y los indicadores de actividad. Datos de la cuenta ocultos.",
      },
      {
        id: "programacion",
        label: "Programación",
        src: "/projects/sendflush-schedule.webp",
        alt: "Formulario de SendFlush para programar un envío, con campos de fecha, volumen y lista de contactos",
        caption:
          "El formulario permite definir la fecha y el volumen, adjuntar la lista y revisar la preparación antes del envío.",
      },
      {
        id: "informes",
        label: "Informes",
        src: "/projects/sendflush-reports.webp",
        alt: "Informe de campaña con secciones de entregas, respuestas y clics y con los datos ocultos",
        caption:
          "Cada campaña tiene su propio informe de entregas e interacciones. Contactos y métricas ocultos.",
      },
    ],
  },
  {
    slug: "proyecto-web",
    name: "A definir",
    category: "Web Development",
    description: "",
    tags: [],
    credit: "Proyecto conceptual",
    published: false,
  },
  {
    slug: "proyecto-sistema",
    name: "A definir",
    category: "Custom Software",
    description: "",
    tags: [],
    credit: "Proyecto conceptual",
    published: false,
  },
];
export const publishedProjects = projects.filter(
  (project) => project.published,
);
