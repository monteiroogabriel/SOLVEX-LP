import { test, expect } from "@playwright/test";
import AxeBuilder from "@axe-core/playwright";

test("los proyectos muestran su vídeo y descripción en la cuadrícula", async ({
  page,
  isMobile,
}) => {
  await page.goto("/es", { waitUntil: "domcontentloaded" });
  const cards = page.locator("#proyectos").getByRole("article");
  await expect(cards).toHaveCount(4);

  for (const card of await cards.all()) {
    await expect(card.getByRole("heading", { level: 3 })).toBeVisible();
    await expect(card.locator("video")).toBeVisible();
    await expect(card.locator("video")).toHaveAttribute("poster", /\.webp$/);
    await expect(card.locator("p").nth(1)).toBeVisible();
    await expect(
      card.getByRole("button", { name: /Ampliar proyecto/ }),
    ).toBeVisible();
  }
  const first = (await cards.nth(0).boundingBox())!;
  const second = (await cards.nth(1).boundingBox())!;
  if (isMobile) {
    expect(second.x).toBeCloseTo(first.x, 0);
    expect(second.y).toBeGreaterThan(first.y);
  } else {
    expect(second.x).toBeGreaterThan(first.x);
    expect(second.y).toBeCloseTo(first.y, 0);
  }
  const firstPreview = cards.first().locator("video");
  await expect(firstPreview).toHaveAttribute(
    "src",
    "/projects/hub-da-fe-preview.mp4",
  );
  await expect(
    cards.first().getByRole("button", { name: /Ampliar proyecto/ }),
  ).toBeVisible();
});

test("la portada enlaza al portafolio y el menú vuelve a los proyectos destacados", async ({
  page,
  isMobile,
}) => {
  await page.goto("/es#proyectos");
  await page.getByRole("link", { name: "Ver todos los proyectos" }).click();
  await expect(page).toHaveURL(/\/es\/proyectos$/);
  await expect(
    page.getByRole("main").getByRole("heading", { level: 2 }).first(),
  ).toHaveText("HUB da Fé");
  const nav = isMobile ? "Navegación móvil" : "Navegación principal";
  if (isMobile) await page.getByRole("button", { name: "Abrir menú" }).click();
  await page
    .getByRole("navigation", { name: nav })
    .getByRole("link", { name: "Proyectos" })
    .click();
  await expect(page).toHaveURL(/\/es#proyectos$/);
});

test("el portafolio adapta las tarjetas y abre el diálogo desde cualquier parte de la tarjeta", async ({
  page,
  isMobile,
}) => {
  await page.goto("/es/proyectos");
  const cards = page.getByRole("article");
  await expect(cards).toHaveCount(4);
  await expect(cards.getByRole("heading")).toHaveText([
    "HUB da Fé",
    "SendFlush",
    "Margem",
    "BarberPRO",
  ]);
  const send = cards.nth(1);
  const sendMedia = send.locator("video");
  const left = (await send.boundingBox())!;
  const right = (await cards.nth(2).boundingBox())!;
  if (isMobile) {
    expect(right.x).toBeCloseTo(left.x, 0);
    expect(right.y).toBeGreaterThan(left.y);
  } else {
    expect(right.x).toBeGreaterThan(left.x);
    expect(right.y).toBeCloseTo(left.y, 0);
  }
  await sendMedia.scrollIntoViewIfNeeded();
  await expect(sendMedia).toHaveJSProperty("paused", true);
  const media = (await sendMedia.boundingBox())!;
  await page.mouse.click(media.x + media.width / 2, media.y + media.height / 2);
  await expect(page).toHaveURL(/\?proyecto=sendflush$/);
  const dialog = page.getByRole("dialog", { name: "SendFlush — En detalle" });
  await expect(dialog).toBeVisible();
  await page.keyboard.press("Escape");
  await expect(dialog).toBeHidden();
  await expect(page).toHaveURL(/\/es\/proyectos$/);
  const expand = send.getByRole("button", {
    name: "Ampliar proyecto: SendFlush",
  });
  await expect(expand).toBeFocused();
  await page.keyboard.press("Enter");
  await expect(dialog).toBeVisible();
});

test("los enlaces compartidos y antiguos abren proyectos publicados", async ({
  page,
  request,
}) => {
  const old = await request.get("/es/proyectos/sendflush", { maxRedirects: 0 });
  expect(old.status()).toBe(307);
  expect(old.headers().location).toBe("/es/proyectos?proyecto=sendflush");
  expect((await request.get("/es/proyectos/proyecto-web")).status()).toBe(404);
  await page.goto("/es/proyectos/sendflush");
  await expect(
    page.getByRole("dialog", { name: "SendFlush — En detalle" }),
  ).toBeVisible();
  await page.goto("/es/proyectos?proyecto=desconocido");
  await expect(page.getByRole("dialog")).toHaveCount(0);
  await expect(page.getByRole("heading", { level: 1 })).toHaveText(
    "Proyectos.Por dentro.",
  );
});

test("el portafolio incluye contenido, contacto y alternates en los tres idiomas", async ({
  page,
}) => {
  for (const [locale, title, form, whatsapp] of [
    ["es", "Proyectos.Por dentro.", "Ir al formulario", "Hablar por WhatsApp"],
    ["pt", "Projetos.Por dentro.", "Ir ao formulário", "Falar pelo WhatsApp"],
    ["en", "Projects.Up close.", "Go to the form", "Chat on WhatsApp"],
  ]) {
    await page.goto(`/${locale}/proyectos`);
    await expect(page.getByRole("heading", { level: 1 })).toHaveText(title);
    await expect(page.getByRole("link", { name: form })).toHaveAttribute(
      "href",
      `/${locale}#contacto`,
    );
    await expect(page.getByRole("link", { name: whatsapp })).toHaveAttribute(
      "href",
      /^https:\/\/wa\.me\/34910035263\?text=.+/,
    );
    await expect(page.locator("form")).toHaveCount(0);
    await expect(page.locator('link[rel="canonical"]')).toHaveAttribute(
      "href",
      new RegExp(`/${locale}/proyectos$`),
    );
    await expect(
      page.locator('link[rel="alternate"][hreflang="pt-BR"]'),
    ).toHaveAttribute("href", /\/pt\/proyectos$/);
    expect(
      await page.evaluate(() => document.documentElement.scrollWidth),
    ).toBe(await page.evaluate(() => innerWidth));
  }
});

for (const query of ["", "?proyecto=hub-da-fe"]) {
  test(`auditoría de accesibilidad del portafolio ${query ? "con diálogo" : "sin diálogo"}`, async ({
    page,
  }) => {
    await page.goto(`/es/proyectos${query}`);
    if (query) await expect(page.getByRole("dialog")).toBeVisible();
    const result = await new AxeBuilder({ page })
      .withTags(["wcag2a", "wcag2aa", "wcag21aa"])
      .analyze();
    expect(result.violations).toEqual([]);
  });
}

test("el botón abre el proyecto y Escape devuelve el foco a la tarjeta", async ({
  page,
}) => {
  await page.goto("/es#proyectos", { waitUntil: "domcontentloaded" });
  const expand = page.getByRole("button", {
    name: "Ampliar proyecto: HUB da Fé",
  });
  await expand.click();
  const dialog = page.getByRole("dialog", { name: "HUB da Fé — En detalle" });
  await expect(dialog).toBeVisible();
  await dialog
    .getByRole("button", { name: "Ver pantalla: Directorio" })
    .click();
  await expect(
    dialog.locator('[data-project-screen="directorio"]'),
  ).toBeVisible();
  await page.keyboard.press("Escape");
  await expect(dialog).toBeHidden();
  await expect(expand).toBeFocused();
  await expect(page.locator("body")).not.toHaveCSS("overflow-y", "hidden");

  await page.getByRole("button", { name: "Ampliar proyecto: Margem" }).click();
  const margem = page.getByRole("dialog", { name: "Margem — En detalle" });
  await expect(margem.locator("video")).toBeVisible();
  await margem.getByRole("button", { name: "Cerrar proyecto" }).click();
  await expect(margem).toBeHidden();
});
