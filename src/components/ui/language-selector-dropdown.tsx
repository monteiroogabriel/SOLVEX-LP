"use client";

import { useEffect, useId, useRef, useState } from "react";
import { Check, ChevronDown } from "lucide-react";
import { localeCookie, type Locale } from "@/lib/locale";

const languages: { code: Locale; label: string; flag: string }[] = [
  { code: "es", label: "Español", flag: "🇪🇸" },
  { code: "pt", label: "Português", flag: "🇧🇷" },
  { code: "en", label: "English", flag: "🇺🇸" },
];

export function LanguageSelectorDropdown({ locale, label }: { locale: Locale; label: string }) {
  const [open, setOpen] = useState(false);
  const root = useRef<HTMLDivElement>(null);
  const trigger = useRef<HTMLButtonElement>(null);
  const optionsId = useId();
  const selected = languages.find((language) => language.code === locale)!;

  useEffect(() => {
    if (!open) return;
    function closeOutside(event: PointerEvent) {
      if (!root.current?.contains(event.target as Node)) setOpen(false);
    }
    function closeEscape(event: KeyboardEvent) {
      if (event.key === "Escape") {
        event.stopPropagation();
        setOpen(false);
        trigger.current?.focus();
      }
    }
    document.addEventListener("pointerdown", closeOutside);
    document.addEventListener("keydown", closeEscape);
    return () => {
      document.removeEventListener("pointerdown", closeOutside);
      document.removeEventListener("keydown", closeEscape);
    };
  }, [open]);

  function selectLanguage(next: Locale) {
    setOpen(false);
    if (next === locale) return;
    document.cookie = `${localeCookie}=${next}; Path=/; Max-Age=31536000; SameSite=Lax${location.protocol === "https:" ? "; Secure" : ""}`;
    const path = location.pathname.replace(/^\/(es|pt|en)(?=\/|$)/, `/${next}`);
    location.assign(path + location.search + location.hash);
  }

  return (
    <div className="language-dropdown" ref={root}>
      <button ref={trigger} type="button" className="language-trigger" aria-label={`${label}: ${selected.label}`} aria-expanded={open} aria-controls={open ? optionsId : undefined} onClick={() => setOpen(!open)}>
        <span aria-hidden="true">{selected.flag}</span><span className="language-name">{selected.label}</span><ChevronDown size={16} aria-hidden="true" />
      </button>
      {open && <div id={optionsId} className="language-options" role="group" aria-label={label}>
        {languages.map((language) => <button type="button" key={language.code} lang={language.code} className="language-option" aria-pressed={language.code === locale} onClick={() => selectLanguage(language.code)}>
          <span aria-hidden="true">{language.flag}</span><span>{language.label}</span>{language.code === locale && <Check size={16} aria-hidden="true" />}
        </button>)}
      </div>}
    </div>
  );
}
