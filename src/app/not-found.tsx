import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
export default function NotFound() {
  return (
    <main id="contenido" className="container not-found-page">
      <h1>
        404<span>.</span>
      </h1>
      <p>
        No hemos encontrado esta página. Tu próxima idea puede empezar en el
        inicio.
      </p>
      <Link href="/" className="button">
        Volver al inicio
        <ArrowUpRight size={18} />
      </Link>
    </main>
  );
}
