import { test, expect } from "@playwright/test";

test("los proyectos muestran su vídeo y descripción en la cuadrícula", async ({
  page,
  isMobile,
}) => {
  await page.goto("/es", { waitUntil: "domcontentloaded" });
  const cards = page.locator("#proyectos").getByRole("article");
  const count = await cards.count();
  expect(count).toBeGreaterThanOrEqual(4);
  expect(count).toBeLessThanOrEqual(6);

  for (const card of await cards.all()) {
    await expect(card.getByRole("heading", { level: 3 })).toBeVisible();
    await expect(card.locator("video")).toBeVisible();
    await expect(card.locator("video")).toHaveAttribute("poster", /\.webp$/);
    await expect(card.locator("p")).toBeVisible();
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
