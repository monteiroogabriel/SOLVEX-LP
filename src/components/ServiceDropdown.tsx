"use client";

import { useEffect, useRef, useState } from "react";
import { Check, ChevronDown } from "lucide-react";
import { serviceOptions } from "@/lib/contact";
import styles from "./ServiceDropdown.module.css";

export function ServiceDropdown({
  value,
  onChange,
}: {
  value: string;
  onChange: (value: string) => void;
}) {
  const [open, setOpen] = useState(false);
  const root = useRef<HTMLDivElement>(null);
  const button = useRef<HTMLButtonElement>(null);

  useEffect(() => {
    if (!open) return;
    const closeOutside = (event: PointerEvent) => {
      if (!root.current?.contains(event.target as Node)) setOpen(false);
    };
    const closeEscape = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        setOpen(false);
        button.current?.focus();
      }
    };
    document.addEventListener("pointerdown", closeOutside);
    document.addEventListener("keydown", closeEscape);
    return () => {
      document.removeEventListener("pointerdown", closeOutside);
      document.removeEventListener("keydown", closeEscape);
    };
  }, [open]);

  return (
    <div ref={root} className={styles.dropdown} data-open={open}>
      <input type="hidden" name="service" value={value} />
      <button
        ref={button}
        type="button"
        className={styles.trigger}
        aria-expanded={open}
        aria-controls="service-options"
        aria-haspopup="true"
        aria-label={`¿Qué necesitas? ${value || "Selecciona una opción"}`}
        onClick={() => setOpen((current) => !current)}
      >
        <span className={value ? styles.selected : styles.placeholder}>
          {value || "Selecciona una opción"}
        </span>
        <ChevronDown size={18} aria-hidden="true" />
      </button>
      <div className={styles.reveal} aria-hidden={!open}>
        <div className={styles.clip}>
          <div id="service-options" className={styles.options}>
            {serviceOptions.map((option, index) => (
              <button
                type="button"
                key={option}
                className={styles.option}
                style={{ "--order": index } as React.CSSProperties}
                tabIndex={open ? 0 : -1}
                aria-pressed={value === option}
                onClick={() => {
                  onChange(option);
                  setOpen(false);
                  button.current?.focus();
                }}
              >
                <span>{option}</span>
                {value === option && <Check size={17} aria-hidden="true" />}
              </button>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}
