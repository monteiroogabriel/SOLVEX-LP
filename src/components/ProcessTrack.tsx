"use client";

import { useEffect, useRef, type ReactNode } from "react";

const clamp = (value: number) => Math.min(1, Math.max(0, value));

export function ProcessTrack({ children }: { children: ReactNode }) {
  const track = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const element = track.current;
    if (!element) return;
    const steps = Array.from(element.children) as HTMLElement[];
    const narrow = window.matchMedia("(max-width: 760px)");
    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)");
    let frame = 0;
    let visible = false;

    const draw = () => {
      frame = 0;
      if (reduced.matches) return;
      const height = window.innerHeight;
      const start = height * 0.9;
      const distance = height * 0.48;
      const trackTop = element.getBoundingClientRect().top;
      const desktopProgress = ((start - trackTop) / distance) * steps.length;
      const progress = steps.map((step, index) =>
        narrow.matches
          ? clamp((start - step.getBoundingClientRect().top) / (height * 0.3))
          : clamp(desktopProgress - index),
      );
      steps.forEach((step, index) => {
        step.style.setProperty("--step-progress", progress[index].toFixed(3));
      });
    };

    const schedule = () => {
      if (visible && !reduced.matches && !frame)
        frame = requestAnimationFrame(draw);
    };
    const observer = new IntersectionObserver(([entry]) => {
      visible = entry.isIntersecting;
      if (visible) schedule();
      else if (frame) {
        cancelAnimationFrame(frame);
        frame = 0;
      }
    }, { rootMargin: "12% 0px" });
    observer.observe(element);
    window.addEventListener("scroll", schedule, { passive: true });
    window.addEventListener("resize", schedule);
    reduced.addEventListener("change", schedule);
    return () => {
      observer.disconnect();
      cancelAnimationFrame(frame);
      window.removeEventListener("scroll", schedule);
      window.removeEventListener("resize", schedule);
      reduced.removeEventListener("change", schedule);
    };
  }, []);

  return <div className="process-track" ref={track}>{children}</div>;
}
