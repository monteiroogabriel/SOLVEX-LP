import { test, expect } from "@playwright/test";
import sharp from "sharp";
test("el primer fotograma muestra el mismo 3D nítido incluso antes de JavaScript", async ({
  browser,
  isMobile,
}) => {
  const context = await browser.newContext({
    javaScriptEnabled: false,
    viewport: isMobile
      ? { width: 390, height: 844 }
      : { width: 1440, height: 900 },
  });
  const page = await context.newPage();
  await page.goto("http://localhost:3010/", { waitUntil: "domcontentloaded" });
  const poster = page.locator(".scene-fallback img");
  await expect(poster).toBeVisible();
  await expect(poster).toHaveAttribute("src", /hero-3d/);
  const asset = await page.request.get((await poster.getAttribute("src"))!);
  const metadata = await sharp(await asset.body()).metadata();
  expect(metadata.width).toBeGreaterThanOrEqual(isMobile ? 768 : 1280);
  await context.close();
});
test("fuera de pantalla no mantiene bucles de animación en ejecución", async ({
  page,
}) => {
  await page.emulateMedia({ reducedMotion: "no-preference" });
  await page.addInitScript(() => {
    const raf = window.requestAnimationFrame;
    window.requestAnimationFrame = (callback) =>
      raf((time) => {
        (window as any).__heroRaf = ((window as any).__heroRaf || 0) + 1;
        callback(time);
      });
  });
  await page.goto("/", { waitUntil: "domcontentloaded" });
  await expect(
    page.getByRole("button", { name: "Pausar animación" }),
  ).toBeVisible({ timeout: 20000 });
  await page.locator("#contacto").scrollIntoViewIfNeeded();
  await page.waitForTimeout(500);
  await page.evaluate(() => {
    (window as any).__heroRaf = 0;
  });
  await page.waitForTimeout(400);
  expect(
    await page.evaluate(() => (window as any).__heroRaf),
  ).toBeLessThanOrEqual(1);
});
test("los textos secundarios conservan un tamaño legible", async ({ page }) => {
  await page.goto("/", { waitUntil: "domcontentloaded" });
  for (const selector of [
    ".hero-description",
    ".process-step p",
    ".principles p",
    ".ecosystem-pillars p",
  ]) {
    const size = await page
      .locator(selector)
      .first()
      .evaluate((element) => parseFloat(getComputedStyle(element).fontSize));
    expect(size).toBeGreaterThanOrEqual(14);
  }
  for (const selector of [
    ".form-grid label",
    ".footer-bottom",
    '[class*="rowName"] > span',
  ]) {
    const size = await page
      .locator(selector)
      .first()
      .evaluate((element) => parseFloat(getComputedStyle(element).fontSize));
    expect(size).toBeGreaterThanOrEqual(11);
  }
});
test("el puntero llega al 3D y la pausa conserva el dibujo al redimensionar", async ({
  page,
  isMobile,
}) => {
  test.skip(isMobile, "Interacción de puntero en desktop");
  await page.emulateMedia({ reducedMotion: "no-preference" });
  await page.addInitScript(() => {
    for (const method of ["drawElements", "drawArrays"] as const) {
      const original = WebGL2RenderingContext.prototype[method];
      (WebGL2RenderingContext.prototype as any)[method] = function (
        this: WebGL2RenderingContext,
        ...args: unknown[]
      ) {
        (window as any).__draws = ((window as any).__draws || 0) + 1;
        return (original as Function).apply(this, args);
      };
    }
  });
  await page.goto("/", { waitUntil: "domcontentloaded" });
  await expect(
    page.getByRole("button", { name: "Pausar animación" }),
  ).toBeVisible({ timeout: 20000 });
  await page.evaluate(() => {
    (window as any).__draws = 0;
  });
  const box = (await page.locator(".scene-host").boundingBox())!;
  await page.mouse.move(box.x + box.width * 0.7, box.y + box.height * 0.4);
  await expect
    .poll(() => page.evaluate(() => (window as any).__draws))
    .toBeGreaterThan(0);
  await page.getByRole("button", { name: "Pausar animación" }).click();
  await page.setViewportSize({ width: 1280, height: 900 });
  await page.waitForTimeout(150);
  const pixels = await sharp(
    await page.locator(".scene-host canvas").screenshot(),
  ).stats();
  expect(pixels.channels[1].max).toBeGreaterThan(100);
});
test("el scroll acerca el símbolo y movimiento reducido conserva el encuadre", async ({
  page,
}) => {
  await page.emulateMedia({ reducedMotion: "no-preference" });
  await page.goto("/", { waitUntil: "domcontentloaded" });
  const art = page.locator(".hero-art");
  await expect(
    page.getByRole("button", { name: "Pausar animación" }),
  ).toBeVisible({ timeout: 20000 });
  await page.evaluate(() => window.scrollTo({ top: 200, behavior: "instant" }));
  await expect(art).toHaveAttribute("data-scroll-state", "passing");
  await expect(
    page.getByRole("button", { name: "Pausar animación" }),
  ).not.toBeVisible();
  expect(
    await art.evaluate((el) =>
      Number(el.style.getPropertyValue("--hero-scroll-scale")),
    ),
  ).toBeGreaterThan(1);
  await page.emulateMedia({ reducedMotion: "reduce" });
  await expect(art).not.toHaveAttribute("data-scroll-state");
  await expect(art).toHaveCSS("transform", "none");
  await expect(art).toHaveCSS("filter", "none");
  await expect(page.locator(".scene-host canvas")).toHaveCount(0);
});
test("el canvas conserva su tamaño al redimensionar durante el scroll", async ({
  page,
  isMobile,
}) => {
  test.skip(isMobile, "Regresión de redimensionado en desktop");
  await page.emulateMedia({ reducedMotion: "no-preference" });
  await page.goto("/", { waitUntil: "domcontentloaded" });
  await expect(page.locator(".hero-art")).toHaveAttribute(
    "data-ready",
    "true",
    { timeout: 20000 },
  );
  await page.evaluate(() => window.scrollTo({ top: 200, behavior: "instant" }));
  await expect(page.locator(".hero-art")).toHaveAttribute(
    "data-scroll-state",
    "passing",
  );
  await page.setViewportSize({ width: 1280, height: 900 });
  await page.waitForTimeout(200);
  await page.evaluate(() => window.scrollTo({ top: 0, behavior: "instant" }));
  await page.waitForTimeout(200);
  const dimensions = await page.locator(".scene-host").evaluate((el) => {
    const canvas = el.querySelector("canvas")!;
    return {
      host: el.clientWidth,
      canvas: canvas.clientWidth,
      inline: canvas.style.width,
    };
  });
  expect(Math.abs(dimensions.canvas - dimensions.host)).toBeLessThan(2);
  expect(dimensions.inline).toBe("");
});
