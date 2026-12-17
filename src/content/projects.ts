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
