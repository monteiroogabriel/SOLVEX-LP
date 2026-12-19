"use client";
import { translator } from "@/content/translator";
import { useLocale } from "@/lib/locale-context";
import { useEffect, useRef, useState } from "react";
import { getHeroScrollFrame, getHeroScrollProgress } from "@/lib/hero-scroll";
import styles from "./HeroScrollMotion.module.css";

type SceneController = {
  setPaused: (value: boolean) => void;
  dispose: () => void;
};
export function HeroScene() {
  const locale = useLocale();
  const t = translator(locale);
  const artwork = useRef<HTMLDivElement>(null);
  const host = useRef<HTMLDivElement>(null);
  const controller = useRef<SceneController | null>(null);
  const paused = false;
  const pausedRef = useRef(false);
  const [ready, setReady] = useState(false);
  useEffect(() => {
    pausedRef.current = paused;
    controller.current?.setPaused(paused);
  }, [paused]);
  useEffect(() => {
    const art = artwork.current;
    const hero = art?.closest<HTMLElement>(".hero");
    const clip = art?.parentElement;
    const baseline = hero?.querySelector<HTMLElement>(".hero-baseline");
    const header = document.querySelector<HTMLElement>(".site-header");
    if (!art || !hero || !clip || !baseline) return;
    const updateClip = () => {
      clip.style.setProperty(
        "--hero-art-bottom",
        `${baseline.getBoundingClientRect().top - hero.getBoundingClientRect().top}px`,
      );
    };
    const clipDimensions = new ResizeObserver(updateClip);
    clipDimensions.observe(hero);
    clipDimensions.observe(baseline);
    updateClip();
    const preference = window.matchMedia("(prefers-reduced-motion: reduce)");
    const mobile = window.matchMedia("(max-width: 760px)");
    let detach = () => {};
    const configure = () => {
      detach();
      if (preference.matches) {
        for (const property of [
          "x",
          "y",
          "scale",
          "rotation",
          "blur",
          "opacity",
        ])
          art.style.removeProperty(`--hero-scroll-${property}`);
        delete art.dataset.scrollState;
        delete art.dataset.scrollProgress;
        return;
      }
      // Keep the last composition when the visitor pauses movement.
      if (paused) return;
      let visible = false;
      let listening = false;
      let frame = 0;
      const cancel = () => {
        if (frame) cancelAnimationFrame(frame);
        frame = 0;
      };
      const draw = () => {
        frame = 0;
        if (!visible || document.hidden) return;
        const bounds = hero.getBoundingClientRect();
        const line = baseline.getBoundingClientRect().top;
        const headerBottom = header?.getBoundingClientRect().bottom ?? 0;
        const progress = getHeroScrollProgress(
          window.scrollY,
          line - headerBottom,
        );
        const motion = getHeroScrollFrame(progress, mobile.matches);
        const height = art.offsetHeight;
        const center = bounds.top + art.offsetTop + height / 2;
        // Keep the enlarged mark in frame as the hero continues out of view.
        const lift = Math.min(1, progress / 0.65);
        const minCenter = window.innerHeight * (lift * 0.7 - 0.53);
        const y = Math.max((motion.y / 100) * height, minCenter - center);
        const holdRender = progress >= 1 || (mobile.matches && progress >= 0.3);
        if (pausedRef.current !== holdRender) {
          pausedRef.current = holdRender;
          controller.current?.setPaused(holdRender);
        }
        art.style.setProperty("--hero-scroll-x", `${motion.x.toFixed(3)}%`);
        art.style.setProperty("--hero-scroll-y", `${y.toFixed(2)}px`);
        art.style.setProperty("--hero-scroll-scale", motion.scale.toFixed(4));
        art.style.setProperty(
          "--hero-scroll-rotation",
          `${motion.rotation.toFixed(3)}deg`,
        );
        art.style.setProperty(
          "--hero-scroll-blur",
          `${motion.blur.toFixed(3)}px`,
        );
        art.style.setProperty(
          "--hero-scroll-opacity",
          motion.opacity.toFixed(4),
        );
        art.dataset.scrollProgress = progress.toFixed(4);
        art.dataset.scrollState =
          progress <= 0 ? "rest" : progress < 1 ? "passing" : "gone";
      };
      const requestDraw = () => {
        if (visible && !document.hidden && !frame)
          frame = requestAnimationFrame(draw);
      };
      const listen = (enabled: boolean) => {
        if (listening === enabled) return;
        listening = enabled;
        if (enabled) {
          window.addEventListener("scroll", requestDraw, { passive: true });
          window.addEventListener("resize", requestDraw);
        } else {
          window.removeEventListener("scroll", requestDraw);
          window.removeEventListener("resize", requestDraw);
          cancel();
        }
      };
      const viewport = new IntersectionObserver(([entry]) => {
        visible = entry.isIntersecting;
        listen(visible && !document.hidden);
        if (visible) requestDraw();
        else if (entry.boundingClientRect.bottom <= 0) {
          art.dataset.scrollProgress = "1.0000";
          art.dataset.scrollState = "gone";
        }
      });
      const pageVisibility = () => {
        listen(visible && !document.hidden);
        requestDraw();
      };
      const dimensions = new ResizeObserver(requestDraw);
      viewport.observe(hero);
      dimensions.observe(hero);
      if (header) dimensions.observe(header);
      document.addEventListener("visibilitychange", pageVisibility);
      detach = () => {
        listen(false);
        cancel();
        viewport.disconnect();
        dimensions.disconnect();
        document.removeEventListener("visibilitychange", pageVisibility);
      };
    };
    configure();
    preference.addEventListener("change", configure);
    return () => {
      detach();
      clipDimensions.disconnect();
      preference.removeEventListener("change", configure);
    };
  }, [paused]);
  useEffect(() => {
    const root = host.current;
    if (!root) return;
    const preference = window.matchMedia("(prefers-reduced-motion: reduce)");
    let aborter: AbortController | null = null;
    const initialize = async () => {
      aborter?.abort();
      controller.current = null;
      setReady(false);
      if (preference.matches) return;
      const pending = new AbortController();
      aborter = pending;
      try {
        const lighting = fetch("/brand/studio-environment.bin.gz", {
          signal: pending.signal,
        }).then(async (response) => {
          if (!response.ok || !response.body)
            throw new Error("Lighting unavailable");
          return new Response(
            response.body.pipeThrough(new DecompressionStream("gzip")),
          ).arrayBuffer();
        });
        const [{ createHeroScene }, environment] = await Promise.all([
          import("@/lib/hero-scene"),
          lighting,
        ]);
        if (pending.signal.aborted) return;
        const scene = await createHeroScene(root, environment, {
          signal: pending.signal,
          onReady: () => {
            if (!pending.signal.aborted) setReady(true);
          },
        });
        if (pending.signal.aborted) {
          scene?.dispose();
          return;
        }
        scene?.setPaused(pausedRef.current);
        controller.current = scene;
      } catch {
        if (!pending.signal.aborted) setReady(false);
      }
    };
    initialize();
    preference.addEventListener("change", initialize);
    return () => {
      aborter?.abort();
      preference.removeEventListener("change", initialize);
    };
  }, []);
  return (
    <div className={styles.clip}>
      <div
        ref={artwork}
        className={`hero-art ${styles.motion}`}
        role="group"
        aria-label={t("Símbolo tridimensional de Solvex")}
        data-paused={paused}
        data-ready={ready}
      >
        <div className="hero-art-light" />
        <div className="scene-host" ref={host} aria-hidden="true" />
        <div
          className={`scene-fallback ${ready ? "scene-fallback-hidden" : ""}`}
          aria-hidden="true"
        >
          <img
            src="/brand/hero-3d-2048.webp"
            srcSet="/brand/hero-3d-768.webp 768w, /brand/hero-3d-1280.webp 1280w, /brand/hero-3d-2048.webp 2048w"
            sizes="(max-width:760px) 74vw, 55vw"
            width={2048}
            height={2048}
            alt=""
            fetchPriority="high"
            decoding="async"
          />
        </div>
        <span className="art-coordinate art-coordinate-top">S / 01</span>
        <span className="art-coordinate art-coordinate-bottom">
          {t("SOLVE. CREATE. EVOLVE.")}
        </span>
      </div>
    </div>
  );
}
