import type { Locale } from "@/lib/locale";
import { translator } from "./translator";

export type ProjectScreen = {
  id: string;
  label: string;
  src: string;
  videoSrc?: string;
  alt: string;
  caption: string;
};

export type Project = {
  slug: string;
  name: string;
  category: string;
  description: string;
  tags: string[];
  credit: string;
  published: boolean;
  cover?: string;
  previewVideo?: string;
  url?: string;
  summary?: string;
  outcome?: string;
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
    previewVideo: "/projects/hub-da-fe-preview.mp4",
    url: "https://hubdafe.vercel.app/",
    summary: "Una comunidad conectada. Los servicios, en un solo lugar.",
    outcome:
      "Personas, profesionales y solicitudes se encuentran en una misma experiencia, desde la búsqueda hasta el contacto.",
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
    previewVideo: "/projects/sendflush-preview.mp4",
    url: "https://sendflush.lovable.app/",
    summary: "Del primer envío al seguimiento de la campaña.",
    outcome:
      "Cada campaña conecta su planificación con un informe de actividad, desde el mismo sistema.",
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
    slug: "margem",
    name: "Margem",
    category: "Landing Page · Portfolio",
    description:
      "Una landing page para un estudio ficticio de diseño de marcas en Ciudad de México. Reúne proyectos de identidad visual, empaque, diseño editorial y producto digital.",
    tags: ["Landing page", "Three.js", "Diseño interactivo"],
    credit: "Proyecto conceptual",
    published: true,
    cover: "/projects/margem.webp",
    previewVideo: "/projects/margem-scroll.mp4",
    url: "https://margen-lp.netlify.app/",
    summary: "Un portafolio que se recorre como una exposición.",
    outcome:
      "El recorrido presenta el trabajo y el proceso del estudio, con acceso directo a cada proyecto.",
    challenge:
      "Mostrar trabajos de distintas disciplinas y explicar el proceso del estudio en una sola página, con acceso rápido a cada proyecto.",
    solution:
      "El desplazamiento guía al visitante por un túnel 3D con cuatro proyectos destacados. Una secuencia visual presenta el proceso de diseño y un índice filtrable permite abrir cada ficha directamente.",
    features: [
      "Túnel 3D con cuatro proyectos destacados",
      "Proceso de diseño en cuatro etapas",
      "Índice de proyectos filtrable por disciplina",
    ],
    screens: [
      {
        id: "recorrido",
        label: "Recorrido en vídeo",
        src: "/projects/margem.webp",
        videoSrc: "/projects/margem-scroll.mp4",
        alt: "Recorrido por la landing page de Margem",
        caption:
          "Al desplazarse, la cámara atraviesa el túnel 3D y se detiene en los proyectos destacados antes de llegar al método del estudio y al índice.",
      },
    ],
  },
  {
    slug: "barberpro",
    name: "BarberPRO",
    category: "Custom Software · Web Application",
    description: "Un panel de gestión para barberías que reúne la agenda, el equipo, los productos y los indicadores de actividad en un mismo lugar.",
    tags: ["Software a medida", "Gestión de citas", "Control de stock"],
    credit: "Proyecto de Solvex",
    published: true,
    cover: "/projects/barberpro-dashboard.webp",
    previewVideo: "/projects/barberpro-preview.mp4",
    summary: "La gestión diaria de una barbería, desde un solo panel.",
    outcome:
      "Agenda, equipo e inventario se consultan desde un mismo panel, junto con la opción de reservas online.",
    challenge: "Organizar citas, profesionales y productos y consultar la actividad diaria de la barbería.",
    solution: "Un panel con agenda, gestión de equipo e inventario, junto con indicadores de servicios y facturación. Incluye una opción de agenda online compartida para reservas.",
    features: ["Agenda y reservas online", "Gestión de profesionales", "Inventario y ventas de productos"],
    screens: [
      { id: "panel", label: "Panel general", src: "/projects/barberpro-dashboard.webp", alt: "Panel de BarberPRO con indicadores y agenda del día", caption: "Resumen de la actividad diaria, facturación y próximos agendamientos en una cuenta de demostración." },
      { id: "agenda", label: "Agenda", src: "/projects/barberpro-agenda.webp", alt: "Agenda de BarberPRO con filtros y acceso a la reserva online", caption: "La agenda permite consultar citas, aplicar filtros y acceder a la reserva online compartida." },
      { id: "productos", label: "Productos", src: "/projects/barberpro-produtos.webp", alt: "Pantalla de productos de BarberPRO con inventario de demostración", caption: "El inventario muestra existencias, alertas de reposición y datos de venta con productos de ejemplo." },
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

export const homeProjects: readonly string[] = [
  "hub-da-fe",
  "sendflush",
  "margem",
  "barberpro",
];

export function projectsFor(locale: Locale, selection = publishedProjects): Project[] {
  const t = translator(locale);
  return selection.map((project) => ({
    ...project,
    category: t(project.category),
    description: t(project.description),
    tags: project.tags.map(t),
    credit: t(project.credit),
    summary: project.summary && t(project.summary),
    outcome: project.outcome && t(project.outcome),
    challenge: project.challenge && t(project.challenge),
    solution: project.solution && t(project.solution),
    features: project.features?.map(t),
    screens: project.screens?.map((screen) => ({
      ...screen,
      label: t(screen.label),
      alt: t(screen.alt),
      caption: t(screen.caption),
    })),
  }));
}

export function featuredProjectsFor(locale: Locale) {
  const featured = homeProjects.flatMap((slug) =>
    publishedProjects.filter((project) => project.slug === slug),
  );
  return projectsFor(locale, featured);
}
