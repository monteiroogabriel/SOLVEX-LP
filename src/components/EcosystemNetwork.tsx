"use client";
import { translator } from "@/content/translator";
import { useLocale } from "@/lib/locale-context";

import { useEffect, useRef } from "react";
import { Blocks, Globe2, Link2, RefreshCw } from "lucide-react";
import { pillars } from "@/content/es";
import styles from "./EcosystemNetwork.module.css";

const icons = [Globe2, Blocks, Link2, RefreshCw];
const clamp = (value: number) => Math.min(1, Math.max(0, value));

export function EcosystemNetwork() {
  const locale = useLocale();
  const t = translator(locale);
  const network = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const root = network.current;
    if (!root) return;
    const cards = Array.from(root.querySelectorAll<HTMLElement>("article"));
    const compact = window.matchMedia("(max-width: 760px)");
    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)");
    let visible = false;
    let frame = 0;
    let hovered: number | null = null;

    const draw = () => {
      frame = 0;
      if (reduced.matches || !visible) return;
      const { top, height } = root.getBoundingClientRect();
      const viewport = window.innerHeight;
      const progress = clamp(
        (viewport * 0.78 - top) /
          (viewport * 0.67 + (compact.matches ? height * 0.68 : 0)),
      );
      let active = Math.min(
        cards.length - 1,
        Math.floor(progress * cards.length),
      );

      if (compact.matches) {
        const focus = viewport * 0.53;
        const distances = cards.map((card) => {
          const box = card.getBoundingClientRect();
          return Math.abs(box.top + box.height / 2 - focus);
        });
        active = distances.indexOf(Math.min(...distances));
      }

      active = hovered ?? active;
      root.style.setProperty(
        "--orbit-angle",
        `${(progress * 166).toFixed(2)}deg`,
      );
      cards.forEach((card, index) => {
        card.toggleAttribute("data-lit", index === active);
      });
      root.dataset.active = String(active);
    };

    const schedule = () => {
      if (visible && !reduced.matches && !frame)
        frame = requestAnimationFrame(draw);
    };
    const onPointerMove = (event: PointerEvent) => {
      if (event.pointerType === "touch" || compact.matches || reduced.matches)
        return;
      const card = (event.target as Element).closest("article");
      const index = card ? cards.indexOf(card) : -1;
      const next = index >= 0 ? index : null;
      if (hovered !== next) {
        hovered = next;
        schedule();
      }
    };
    const onPointerLeave = () => {
      hovered = null;
      schedule();
    };
    const observer = new IntersectionObserver(([entry]) => {
      visible = entry.isIntersecting;
      if (!visible) hovered = null;
      schedule();
    });

    observer.observe(root);
    window.addEventListener("scroll", onPointerLeave, { passive: true });
    window.addEventListener("resize", onPointerLeave);
    reduced.addEventListener("change", onPointerLeave);
    root.addEventListener("pointermove", onPointerMove, { passive: true });
    root.addEventListener("pointerleave", onPointerLeave);
    return () => {
      observer.disconnect();
      cancelAnimationFrame(frame);
      window.removeEventListener("scroll", onPointerLeave);
      window.removeEventListener("resize", onPointerLeave);
      reduced.removeEventListener("change", onPointerLeave);
      root.removeEventListener("pointermove", onPointerMove);
      root.removeEventListener("pointerleave", onPointerLeave);
    };
  }, []);

  return (
    <div className={styles.network} ref={network}>
      <div className={styles.hub} aria-hidden="true">
        <div className={styles.branches}>
          {pillars.map(({ title }) => (
            <span className={styles.branch} key={t(title)}>
              <span className={styles.trace} />
            </span>
          ))}
        </div>
        <div className={styles.core}>
          <div className={styles.orbit} />
          <div className={styles.coreFace}>
            <img
              src="/brand/solvex-symbol.svg"
              alt=""
              width={572}
              height={488}
            />
          </div>
        </div>
      </div>
      {pillars.map(({ title, description }, index) => {
        const Icon = icons[index];
        return (
          <article className={styles.pillar} key={t(title)}>
            <span
              className={`${styles.number} marker-number`}
              aria-hidden="true"
            >
              0{index + 1}
            </span>
            <span className={styles.icon} aria-hidden="true">
              <Icon size={24} strokeWidth={1.45} />
            </span>
            <div className={styles.pillarCopy}>
              <h3>{t(title)}</h3>
              <p>{t(description)}</p>
            </div>
          </article>
        );
      })}
    </div>
  );
}
