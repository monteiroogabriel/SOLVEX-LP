"use client";
import { translator } from "@/content/translator";
import { useLocale } from "@/lib/locale-context";

import { useEffect, useRef, type ReactNode } from "react";

export function AboutMark() {
  const locale = useLocale();
  const t = translator(locale);
  const mark = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const element = mark.current;
    if (!element) return;
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.intersectionRatio >= 0.4) element.dataset.inView = "true";
        else if (!entry.isIntersecting) delete element.dataset.inView;
      },
      { threshold: [0, 0.4] },
    );
    observer.observe(element);
    return () => observer.disconnect();
  }, []);

  return (
    <div className="about-mark" ref={mark}>
      <img src="/brand/solvex-symbol.svg" alt="" width={572} height={488} />
      <span>{t("INDEPENDENT BY NATURE.")}</span>
    </div>
  );
}

export function AboutManifesto({ children }: { children: ReactNode }) {
  const manifesto = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const element = manifesto.current;
    if (!element) return;
    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          const phrase = entry.target as HTMLElement;
          if (entry.intersectionRatio >= 0.4) phrase.dataset.inView = "true";
          else if (!entry.isIntersecting) delete phrase.dataset.inView;
        }
      },
      { threshold: [0, 0.4] },
    );
    for (const phrase of element.children) observer.observe(phrase);
    return () => observer.disconnect();
  }, []);

  return (
    <div className="manifesto" ref={manifesto}>
      {children}
    </div>
  );
}
