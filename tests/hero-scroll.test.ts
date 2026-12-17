import assert from "node:assert/strict";
import { test } from "node:test";
import {
  getHeroScrollFrame,
  getHeroScrollProgress,
} from "../src/lib/hero-scroll";

test("mantiene el encuadre inicial y limita el rebote del scroll", () => {
  for (const progress of [-1, 0]) {
    assert.deepEqual(getHeroScrollFrame(progress), {
      x: 0,
      y: 0,
      scale: 1,
      rotation: 0,
      blur: 0,
      opacity: 1,
    });
  }
  assert.deepEqual(getHeroScrollFrame(2), getHeroScrollFrame(1));
});

test("el primer píxel de scroll mueve, amplía y desenfoca el símbolo", () => {
  const firstFrame = getHeroScrollFrame(getHeroScrollProgress(1, 800, 900));
  assert.ok(firstFrame.x < 0);
  assert.ok(firstFrame.scale > 1);
  assert.ok(firstFrame.blur > 0);
  assert.equal(firstFrame.opacity, 1);
});

test("el símbolo cruza la tipografía antes de disolverse", () => {
  const crossing = getHeroScrollFrame(0.55);
  assert.ok(crossing.x < -20);
  assert.ok(crossing.y < -10);
  assert.ok(crossing.scale > 1.5);
  assert.ok(crossing.opacity > 0);
  const exit = getHeroScrollFrame(0.8);
  assert.equal(exit.opacity, 0);
  assert.ok(exit.blur >= 12 && exit.blur <= 16);
  assert.ok(exit.scale >= 1.7 && exit.scale <= 2);
});

test("en móvil el gesto crece y se desplaza menos", () => {
  const desktop = getHeroScrollFrame(0.8);
  const mobile = getHeroScrollFrame(0.8, true);
  assert.ok(mobile.scale >= 1.2 && mobile.scale <= 1.4);
  assert.ok(Math.abs(mobile.x) < Math.abs(desktop.x));
  assert.ok(Math.abs(mobile.y) < Math.abs(desktop.y));
  assert.equal(mobile.opacity, 0);
});

test("desaparece antes de que la segunda sección alcance media pantalla", () => {
  for (const [height, viewport] of [
    [800, 900],
    [790, 844],
  ]) {
    const scrollY = height - viewport * 0.5;
    const progress = getHeroScrollProgress(scrollY, height, viewport);
    assert.equal(getHeroScrollFrame(progress).opacity, 0);
  }
  assert.equal(getHeroScrollProgress(-1000, 800, 900), 0);
  assert.equal(getHeroScrollProgress(1000, 800, 900), 1);
});
