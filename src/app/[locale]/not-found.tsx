"use client";

import { ArrowUpRight } from "lucide-react";
import { translator } from "@/content/translator";
import { useLocale } from "@/lib/locale-context";

export default function NotFound() {
  const locale = useLocale();
  const t = translator(locale);
  return (
    <main id="contenido" className="container not-found-page">
      <h1>
        404<span>.</span>
      </h1>
      <p>
        {t(
          "No hemos encontrado esta página. Tu próxima idea puede empezar en el inicio.",
        )}
      </p>
      <a href={`/${locale}`} className="button">
        {t("Volver al inicio")} <ArrowUpRight size={18} />
      </a>
    </main>
  );
}
