import { permanentRedirect } from "next/navigation";
import { pageLocale, type LocalePageProps } from "@/lib/page-locale";

export default async function ProjectsPage({ params }: LocalePageProps) {
  permanentRedirect(`/${await pageLocale(params)}#proyectos`);
}
