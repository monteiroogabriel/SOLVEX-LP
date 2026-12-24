export const serviceOptions = [
  "Landing page",
  "Página web",
  "Sistema personalizado",
  "Mantenimiento y soporte",
  "Otro proyecto",
  "Todavía no lo tengo claro",
] as const;
export type ContactData = {
  name: string;
  company: string;
  phone: string;
  instagram: string;
  email: string;
  service: string;
  message: string;
  privacy: true;
  website: string;
};
type Environment = Record<string, string | undefined>;
export function privacyUrl(env: Environment): string | undefined {
  try {
    const url = new URL(env.CONTACT_PRIVACY_URL || "");
    return url.protocol === "https:" ? url.href : undefined;
  } catch {
    return undefined;
  }
}
export function contactReady(env: Environment): boolean {
  return Boolean(
    env.CRM_LEADS_URL?.trim() &&
    env.CRM_LEADS_API_KEY?.trim() &&
    privacyUrl(env),
  );
}
export function validateContact(
  input: unknown,
): { ok: true; data: ContactData } | { ok: false; error: string } {
  if (!input || typeof input !== "object" || Array.isArray(input))
    return { ok: false, error: "Revisa los datos de tu consulta." };
  const value = input as Record<string, unknown>;
  const limits: Record<string, [number, number]> = {
    name: [2, 100],
    company: [1, 160],
    phone: [8, 24],
    instagram: [0, 31],
    email: [3, 254],
    service: [1, 60],
    message: [10, 4000],
    website: [0, 200],
  };
  const data: Record<string, string> = {};
  for (const [field, [min, max]] of Object.entries(limits)) {
    const entry =
      value[field] ??
      (field === "website" || field === "instagram" ? "" : undefined);
    if (
      typeof entry !== "string" ||
      entry.trim().length < min ||
      entry.trim().length > max
    )
      return {
        ok: false,
        error: "Revisa los campos y la extensión de tu mensaje.",
      };
    data[field] = entry.trim();
  }
  const instagramHandle = data.instagram.replace(/^@/, "");
  if (
    instagramHandle &&
    !/^(?=.*[a-z\d_])[a-z\d._]{1,30}$/i.test(instagramHandle)
  )
    return { ok: false, error: "Revisa tu usuario de Instagram." };
  data.instagram = instagramHandle ? `@${instagramHandle}` : "";
  if (!/^\+[1-9]\d{7,14}$/.test(data.phone.replace(/[\s().-]/g, "")))
    return {
      ok: false,
      error: "Incluye el código de país en el teléfono, por ejemplo +34.",
    };
  if (
    !/^[^\s@<>]+@[^\s@<>]+\.[^\s@<>]+$/.test(data.email) ||
    /[\r\n]/.test(data.email) ||
    !serviceOptions.includes(data.service as (typeof serviceOptions)[number]) ||
    value.privacy !== true
  )
    return {
      ok: false,
      error:
        "Revisa tu correo, selecciona un servicio y acepta la política de privacidad.",
    };
  return { ok: true, data: { ...data, privacy: true } as ContactData };
}
