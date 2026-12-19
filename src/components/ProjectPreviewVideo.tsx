"use client";

import { useEffect, useRef, useState } from "react";

type Props = {
  src: string;
  poster: string;
  disabled: boolean;
};

export function ProjectPreviewVideo({ src, poster, disabled }: Props) {
  const video = useRef<HTMLVideoElement>(null);
  const [inView, setInView] = useState(false);
  const [reducedMotion, setReducedMotion] = useState(true);

  useEffect(() => {
    const element = video.current;
    if (!element) return;
    const observer = new IntersectionObserver(
      ([entry]) => setInView(entry.intersectionRatio >= 0.25),
      {
        threshold: 0.25,
      },
    );
    observer.observe(element);
    const media = window.matchMedia("(prefers-reduced-motion: reduce)");
    const update = () => setReducedMotion(media.matches);
    update();
    media.addEventListener("change", update);
    return () => {
      observer.disconnect();
      media.removeEventListener("change", update);
    };
  }, []);

  useEffect(() => {
    const element = video.current;
    if (!element) return;
    if (inView && !disabled && !reducedMotion) {
      void element.play().catch(() => {});
    } else {
      element.pause();
    }
  }, [inView, disabled, reducedMotion]);

  return (
    <>
      <video
        ref={video}
        src={src}
        poster={poster}
        muted
        playsInline
        loop
        preload="none"
        aria-hidden="true"
      />
    </>
  );
}
