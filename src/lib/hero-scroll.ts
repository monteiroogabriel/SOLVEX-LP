const clamp = (value: number) => Math.min(1, Math.max(0, value));
const ease = (value: number) => {
  const t = clamp(value);
  return t * t * (3 - 2 * t);
};

export function getHeroScrollProgress(scrollY: number, sectionBottom: number) {
  return clamp(scrollY / Math.max(scrollY + sectionBottom, 1));
}

export function getHeroScrollFrame(progress: number, mobile = false) {
  if (progress <= 0)
    return { x: 0, y: 0, scale: 1, rotation: 0, blur: 0, opacity: 1 };
  const travel = 1 - Math.pow(1 - clamp(progress / 0.88), 3);
  const dissolve = ease((progress - 0.63) / 0.37);
  return {
    x: (mobile ? -20 : -52) * travel,
    y: (mobile ? -53 : -34) * travel,
    scale: 1 + (mobile ? 0.65 : 1.05) * travel,
    rotation: (mobile ? -10 : -23) * travel,
    blur: (mobile ? 11 : 17) * (1 - Math.pow(1 - clamp(progress / 0.88), 2)),
    opacity: 1 - dissolve,
  };
}
