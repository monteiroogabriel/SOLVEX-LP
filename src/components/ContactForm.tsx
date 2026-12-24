"use client";
import { translator } from "@/content/translator";
import { useLocale } from "@/lib/locale-context";
import { useEffect, useRef, useState, type FormEvent } from "react";
import { ArrowUpRight, Check, LoaderCircle } from "lucide-react";
import { serviceOptions, validateContact } from "@/lib/contact";
import { ServiceDropdown } from "@/components/ServiceDropdown";
export function ContactForm({
  enabled,
  privacyUrl,
}: {
  enabled: boolean;
  privacyUrl?: string;
}) {
  const locale = useLocale();
  const t = translator(locale);
  const sendError = t(
    "No hemos podido enviar tu mensaje. Por favor, inténtalo de nuevo.",
  );
  const [status, setStatus] = useState<
    "idle" | "loading" | "success" | "error"
  >("idle");
  const [error, setError] = useState("");
  const [service, setService] = useState("");
  const firstField = useRef<HTMLInputElement>(null);
  const notice = useRef<HTMLParagraphElement>(null);
  const attempt = useRef<{ payload: string; id: string } | null>(null);
  useEffect(() => {
    const pick = () => {
      const value = new URLSearchParams(location.search).get("servicio");
      if (
        value &&
        serviceOptions.includes(value as (typeof serviceOptions)[number])
      ) {
        setService(value);
        firstField.current?.focus({ preventScroll: true });
      }
    };
    pick();
    window.addEventListener("hashchange", pick);
    return () => window.removeEventListener("hashchange", pick);
  }, []);
  async function submit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    if (!enabled || status === "loading") return;
    const form = event.currentTarget;
    const fields = new FormData(form);
    const data = Object.fromEntries(fields.entries());
    const result = validateContact({
      ...data,
      privacy: fields.get("privacy") === "on",
    });
    if (!result.ok) {
      setStatus("error");
      setError(t(result.error));
      return;
    }
    const payload = JSON.stringify(result.data);
    if (!attempt.current || attempt.current.payload !== payload) {
      attempt.current = { payload, id: crypto.randomUUID() };
    }
    setStatus("loading");
    setError("");
    try {
      const response = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          ...result.data,
          submissionId: attempt.current.id,
        }),
        signal: AbortSignal.timeout(15000),
      });
      const body = await response.json();
      if (!response.ok || body.ok !== true) {
        setStatus("error");
        setError(typeof body.error === "string" ? t(body.error) : sendError);
        return;
      }
      attempt.current = null;
      setStatus("success");
      form.reset();
      setService("");
    } catch {
      setStatus("error");
      setError(sendError);
    }
  }
  useEffect(() => {
    if (status === "success" || status === "error") notice.current?.focus();
  }, [status]);
  return (
    <form
      className="contact-form"
      onSubmit={submit}
      aria-label={t("Consulta sobre tu proyecto")}
    >
      <div className="form-grid">
        <label>
          {t("Nombre")} <span>*</span>
          <input
            ref={firstField}
            name="name"
            autoComplete="name"
            placeholder={t("Tu nombre")}
            required
            minLength={2}
            maxLength={100}
          />
        </label>
        <label>
          {t("Empresa")} <span>*</span>
          <input
            name="company"
            required
            autoComplete="organization"
            placeholder={t("Nombre de tu empresa")}
            maxLength={160}
          />
        </label>
        <label className="full">
          {t("Correo electrónico")} <span>*</span>
          <input
            name="email"
            type="email"
            autoComplete="email"
            placeholder={t("tu@email.com")}
            required
            maxLength={254}
          />
        </label>
        <label className="full">
          {t("Teléfono con código de país")} <span>*</span>
          <input
            name="phone"
            type="tel"
            autoComplete="tel"
            placeholder="+34 600 000 000"
            required
            maxLength={24}
          />
        </label>
        <label className="full">
          {t("Instagram (opcional)")}
          <input
            name="instagram"
            type="text"
            defaultValue="@"
            autoCapitalize="none"
            autoComplete="off"
            maxLength={31}
            onChange={(event) => {
              event.currentTarget.value = `@${event.currentTarget.value.replace(/^@+/, "")}`;
            }}
          />
        </label>
        <div className="full">
          <span className="form-field-label">
            {t("¿Qué necesitas?")} <span>*</span>
          </span>
          <ServiceDropdown value={service} onChange={setService} />
        </div>
        <label className="full">
          {t("Cuéntanos sobre tu proyecto")} <span>*</span>
          <textarea
            name="message"
            placeholder={t(
              "Háblanos de tu idea, tus objetivos o el reto que quieres resolver…",
            )}
            rows={3}
            minLength={10}
            maxLength={4000}
            required
          />
        </label>
      </div>
      <div className="form-trap" aria-hidden="true">
        <label>
          {t("Website")}
          <input name="website" tabIndex={-1} autoComplete="off" />
        </label>
      </div>
      <label className="consent">
        <input name="privacy" type="checkbox" required disabled={!enabled} />
        <span>
          {t("He leído y acepto")}{" "}
          {privacyUrl ? (
            <a href={privacyUrl} target="_blank" rel="noopener noreferrer">
              {t("la Política de Privacidad")}
            </a>
          ) : (
            <a href={`/${locale}/informacion/privacidad`}>
              {t("la Política de Privacidad")}
            </a>
          )}
          .
        </span>
      </label>
      <div className="form-actions">
        <button
          className="button"
          type="submit"
          disabled={!enabled || status === "loading" || status === "success"}
        >
          {status === "loading" ? (
            <>
              {t("Enviando…")} <LoaderCircle className="spinner" size={18} />
            </>
          ) : status === "success" ? (
            <>
              {t("Consulta enviada")} <Check size={18} />
            </>
          ) : (
            <>
              {t("Enviar consulta")} <ArrowUpRight size={18} />
            </>
          )}
        </button>
        <span className="form-required">{t("* Campos obligatorios")}</span>
      </div>
      {!enabled && (
        <p className="form-availability">
          {t(
            "El formulario estará disponible próximamente. Todavía no se envían consultas.",
          )}
        </p>
      )}
      <p
        ref={notice}
        tabIndex={-1}
        className={`form-status ${status}`}
        role="status"
        aria-live="polite"
      >
        {status === "success"
          ? t(
              "¡Gracias por contactar con Solvex! Hemos recibido tu mensaje y nos pondremos en contacto contigo.",
            )
          : status === "error"
            ? error
            : ""}
      </p>
    </form>
  );
}
