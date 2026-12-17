const clamp = (value: number) => Math.min(1, Math.max(0, value));
const ease = (value: number) => {
  const t = clamp(value);
  return t * t * (3 - 2 * t);
};

export function getHeroScrollProgress(
  scrollY: number,
  sectionHeight: number,
  viewportHeight: number,
) {
  // Finish while the following section is still in the lower viewport.
  const distance = Math.max(
    sectionHeight * 0.35,
    sectionHeight - viewportHeight * 0.38,
    1,
  );
  return clamp(scrollY / distance);
}

export function getHeroScrollFrame(progress: number, mobile = false) {
  if (progress <= 0)
    return { x: 0, y: 0, scale: 1, rotation: 0, blur: 0, opacity: 1 };
  const travel = 1 - Math.pow(1 - clamp(progress / 0.8), 3);
  const dissolve = ease((progress - 0.46) / 0.28);
  return {
    x: (mobile ? -13 : -42) * travel,
    y: (mobile ? -13 : -22) * travel,
    scale: 1 + (mobile ? 0.32 : 0.85) * travel,
    rotation: (mobile ? -10 : -23) * travel,
    blur: (mobile ? 12 : 15) * (1 - Math.pow(1 - clamp(progress / 0.8), 2)),
    opacity: 1 - dissolve,
  };
}
