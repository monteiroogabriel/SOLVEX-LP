"use client";
import { useEffect, useRef, useState, type FormEvent } from "react";
import { ArrowUpRight, Check, LoaderCircle } from "lucide-react";
import { serviceOptions, validateContact } from "@/lib/contact";
export function ContactForm({
  enabled,
  privacyUrl,
}: {
  enabled: boolean;
  privacyUrl?: string;
}) {
  const [status, setStatus] = useState<
    "idle" | "loading" | "success" | "error"
  >("idle");
  const [error, setError] = useState("");
  const [service, setService] = useState("");
  const firstField = useRef<HTMLInputElement>(null);
  const notice = useRef<HTMLParagraphElement>(null);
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
      setError(result.error);
      return;
    }
    setStatus("loading");
    setError("");
    try {
      const response = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(result.data),
        signal: AbortSignal.timeout(15000),
      });
      const body = await response.json();
      if (!response.ok || body.ok !== true)
        throw new Error(
          body.error ||
            "No hemos podido enviar tu mensaje. Por favor, inténtalo de nuevo.",
        );
      setStatus("success");
      form.reset();
      setService("");
    } catch (err) {
      setStatus("error");
      setError(
        err instanceof Error && err.name !== "TimeoutError"
          ? err.message
          : "No hemos podido enviar tu mensaje. Por favor, inténtalo de nuevo.",
      );
    }
  }
  useEffect(() => {
    if (status === "success" || status === "error") notice.current?.focus();
  }, [status]);
  return (
    <form
      className="contact-form"
      onSubmit={submit}
      aria-label="Consulta sobre tu proyecto"
    >
      <div className="form-grid">
        <label>
          Nombre <span>*</span>
          <input
            ref={firstField}
            name="name"
            autoComplete="name"
            placeholder="Tu nombre"
            required
            minLength={2}
            maxLength={100}
          />
        </label>
        <label>
          Empresa
          <input
            name="company"
            autoComplete="organization"
            placeholder="Nombre de tu empresa"
            maxLength={160}
          />
        </label>
        <label className="full">
          Correo electrónico <span>*</span>
          <input
            name="email"
            type="email"
            autoComplete="email"
            placeholder="tu@email.com"
            required
            maxLength={254}
          />
        </label>
        <label className="full">
          ¿Qué necesitas? <span>*</span>
          <select
            name="service"
            value={service}
            onChange={(e) => setService(e.target.value)}
            required
          >
            <option value="" disabled>
              Selecciona una opción
            </option>
            {serviceOptions.map((option) => (
              <option key={option}>{option}</option>
            ))}
          </select>
        </label>
        <label className="full">
          Cuéntanos sobre tu proyecto <span>*</span>
          <textarea
            name="message"
            placeholder="Háblanos de tu idea, tus objetivos o el reto que quieres resolver…"
            rows={3}
            minLength={10}
            maxLength={4000}
            required
          />
        </label>
      </div>
      <div className="form-trap" aria-hidden="true">
        <label>
          Website
          <input name="website" tabIndex={-1} autoComplete="off" />
        </label>
      </div>
      <label className="consent">
        <input name="privacy" type="checkbox" required disabled={!enabled} />
        <span>
          He leído y acepto{" "}
          {privacyUrl ? (
            <a href={privacyUrl} target="_blank" rel="noopener noreferrer">
              la Política de Privacidad
            </a>
          ) : (
            <a href="/informacion/privacidad">la Política de Privacidad</a>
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
              Enviando… <LoaderCircle className="spinner" size={18} />
            </>
          ) : status === "success" ? (
            <>
              Consulta enviada <Check size={18} />
            </>
          ) : (
            <>
              Enviar consulta <ArrowUpRight size={18} />
            </>
          )}
        </button>
        <span className="form-required">* Campos obligatorios</span>
      </div>
      {!enabled && (
        <p className="form-availability">
          El formulario estará disponible próximamente. Todavía no se envían
          consultas.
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
          ? "¡Gracias por contactar con Solvex! Hemos recibido tu mensaje y nos pondremos en contacto contigo."
          : status === "error"
            ? error
            : ""}
      </p>
    </form>
  );
}
