import { test, expect } from "@playwright/test";
test("la home usa un índice compacto, expande el proyecto y destaca el archivo", async ({
  page,
  isMobile,
}) => {
  await page.goto("/", { waitUntil: "domcontentloaded" });
  const row = page.getByRole("button", {
    name: "Explorar HUB da Fé",
    exact: true,
  });
  await expect(row).toBeVisible();
  await expect(row).toHaveAttribute("aria-expanded", "false");
  const work = await page.locator("#proyectos").boundingBox();
  expect(work?.height).toBeLessThan(isMobile ? 1100 : 850);
  await row.click();
  await expect(row).toHaveAttribute("aria-expanded", "true");
  await expect(
    page
      .getByText("Una plataforma digital que conecta comunidades", {
        exact: false,
      })
      .first(),
  ).toBeVisible();
  await expect(
    page.getByRole("link", { name: /Ver todos los proyectos/ }).first(),
  ).toBeVisible();
});
test("el archivo permite explorar pantallas y ampliar el case con Escape", async ({
  page,
}) => {
  await page.goto("/proyectos", { waitUntil: "domcontentloaded" });
  await page.getByRole("button", { name: "Vista Índice", exact: true }).click();
  await expect(
    page.getByRole("button", { name: "Vista Índice", exact: true }),
  ).toHaveAttribute("aria-pressed", "true");
  await page
    .getByRole("button", { name: "Vista Galería", exact: true })
    .click();
  await page
    .getByRole("button", { name: "Ver pantalla: Directorio", exact: true })
    .click();
  await expect(
    page.locator('[data-project-screen="directorio"]').first(),
  ).toBeVisible();
  const expand = page
    .getByRole("button", { name: "Ampliar HUB da Fé", exact: true })
    .first();
  await expand.click();
  const dialog = page.getByRole("dialog", { name: "HUB da Fé — En detalle" });
  await expect(dialog).toBeVisible();
  await expect(
    dialog.getByRole("link", { name: /Ver case completo/ }),
  ).toHaveAttribute("href", "/proyectos/hub-da-fe");
  await page.keyboard.press("Escape");
  await expect(dialog).not.toBeVisible();
  await expect(expand).toBeFocused();
  await expect(page.locator("body")).not.toHaveCSS("overflow-y", "hidden");
  await expand.click();
  await expect(dialog).toBeVisible();
  await dialog.getByRole("button", { name: "Cerrar proyecto" }).click();
  await expect(dialog).not.toBeVisible();
  await expect(expand).toBeFocused();
});
