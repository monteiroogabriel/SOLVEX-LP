import { contactReady, validateContact } from "@/lib/contact";
export const runtime = "nodejs";
const attempts = new Map<string, { count: number; until: number }>();
const reply = (status: number, error: string) =>
  Response.json(
    { error },
    { status, headers: { "Cache-Control": "no-store" } },
  );
export async function POST(request: Request) {
  const origin = request.headers.get("origin");
  if (origin && origin !== new URL(request.url).origin)
    return reply(403, "No se ha podido validar el origen de la consulta.");
  if (!request.headers.get("content-type")?.includes("application/json"))
    return reply(415, "Utiliza el formulario de contacto.");
  if (!contactReady(process.env))
    return reply(
      503,
      "El formulario estará disponible próximamente. Vuelve a intentarlo más adelante.",
    );
  const ip =
    request.headers.get("x-forwarded-for")?.split(",")[0].trim() || "anonymous";
  const now = Date.now();
  for (const [key, entry] of attempts)
    if (entry.until <= now) attempts.delete(key);
  const entry = attempts.get(ip);
  if (entry && entry.count >= 5)
    return reply(
      429,
      "Has enviado varias consultas. Espera unos minutos antes de volver a intentarlo.",
    );
  if (attempts.size >= 10000 && !entry)
    return reply(
      429,
      "El canal está ocupado. Inténtalo de nuevo más adelante.",
    );
  attempts.set(ip, {
    count: (entry?.count || 0) + 1,
    until: entry?.until || now + 600000,
  });
  let input: unknown;
  try {
    const reader = request.body?.getReader();
    if (!reader) return reply(400, "La consulta está vacía.");
    const chunks: Uint8Array[] = [];
    let size = 0;
    while (true) {
      const chunk = await reader.read();
      if (chunk.done) break;
      size += chunk.value.byteLength;
      if (size > 24000) {
        await reader.cancel();
        return reply(413, "El mensaje es demasiado largo.");
      }
      chunks.push(chunk.value);
    }
    input = JSON.parse(new TextDecoder().decode(Buffer.concat(chunks)));
  } catch {
    return reply(
      400,
      "No hemos podido leer tu consulta. Revisa los datos e inténtalo de nuevo.",
    );
  }
  const result = validateContact(input);
  if (!result.ok) return reply(400, result.error);
  const data = result.data;
  if (data.website)
    return reply(
      400,
      "No hemos podido enviar tu mensaje. Por favor, inténtalo de nuevo.",
    );
  try {
    const response = await fetch("https://api.resend.com/emails", {
      method: "POST",
      headers: {
        Authorization: `Bearer ${process.env.RESEND_API_KEY}`,
        "Content-Type": "application/json",
      },
      signal: AbortSignal.timeout(10000),
      body: JSON.stringify({
        from: process.env.CONTACT_FROM,
        to: [process.env.CONTACT_TO],
        reply_to: data.email,
        subject: `Nueva consulta Solvex — ${data.service}`,
        text: `Nombre: ${data.name}\nEmpresa: ${data.company || "No indicada"}\nCorreo: ${data.email}\nServicio: ${data.service}\n\n${data.message}\n\nConsentimiento de privacidad: aceptado.`,
      }),
    });
    if (!response.ok)
      return reply(
        502,
        "No hemos podido enviar tu mensaje. Por favor, inténtalo de nuevo.",
      );
    return Response.json(
      { ok: true },
      { headers: { "Cache-Control": "no-store" } },
    );
  } catch {
    return reply(
      502,
      "No hemos podido enviar tu mensaje. Por favor, inténtalo de nuevo.",
    );
  }
}
