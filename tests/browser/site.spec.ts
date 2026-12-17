import { test, expect } from "@playwright/test";
test("la página presenta la marca, el proyecto real y los servicios sin overflow", async ({
  page,
}) => {
  const errors: string[] = [];
  page.on("pageerror", (error) => errors.push(error.message));
  await page.goto("/", { waitUntil: "domcontentloaded" });
  await expect(page.getByRole("heading", { level: 1 })).toContainText(
    "Technology.",
  );
  await expect(
    page.getByRole("button", { name: "Explorar HUB da Fé", exact: true }),
  ).toBeVisible();
  await expect(
    page.getByText("Proyecto para cliente", { exact: true }),
  ).toBeVisible();
  await page.locator("summary").filter({ hasText: "Custom Systems" }).click();
  await expect(
    page.getByText("Portales de clientes", { exact: true }),
  ).toBeVisible();
  await expect(
    page.getByText("Landing pages", { exact: true }),
  ).not.toBeVisible();
  expect(
    await page.evaluate(
      () => document.documentElement.scrollWidth <= innerWidth,
    ),
  ).toBe(true);
  expect(errors).toEqual([]);
});
test("el case tiene enlace real y volver al inicio funciona desde el footer", async ({
  page,
}) => {
  await page.goto("/proyectos/hub-da-fe", { waitUntil: "domcontentloaded" });
  await expect(page.getByRole("heading", { level: 1 })).toContainText(
    "HUB da Fé",
  );
  await expect(
    page.getByRole("link", { name: /Visitar proyecto/ }),
  ).toHaveAttribute("href", "https://hubdafe.vercel.app/");
  await page
    .getByRole("link", { name: "Volver al inicio", exact: true })
    .click();
  await expect(page).toHaveURL(/\/#inicio$/);
  await expect(page.getByRole("heading", { level: 1 })).toContainText(
    "Technology.",
  );
});
test("sin configuración el formulario no envía y Escape conserva el foco", async ({
  page,
}) => {
  await page.goto("/#contacto", { waitUntil: "domcontentloaded" });
  await expect(
    page.getByRole("button", { name: "Enviar consulta" }),
  ).toBeDisabled();
  const input = page
    .getByRole("textbox", { name: "Nombre", exact: false })
    .first();
  await input.focus();
  await page.keyboard.press("Escape");
  await expect(input).toBeFocused();
  const response = await page.request.post("/api/contact", {
    data: {
      name: "Prueba",
      email: "persona@example.com",
      message: "Un proyecto real para nuestro negocio.",
      service: "Página web",
      privacy: true,
      website: "",
    },
  });
  expect(response.status()).toBe(503);
});
test("las reservas no se publican y las páginas legales son explícitamente pendientes", async ({
  page,
}) => {
  await page.goto("/proyectos", { waitUntil: "domcontentloaded" });
  await expect(page.getByText("A definir")).toHaveCount(0);
  const response = await page.goto("/proyectos/proyecto-web", {
    waitUntil: "domcontentloaded",
  });
  expect(response?.status()).toBe(404);
  await page.goto("/informacion/privacidad", { waitUntil: "domcontentloaded" });
  await expect(
    page.getByText("Pendiente de publicación", { exact: true }),
  ).toBeVisible();
});
test("movimiento reducido mantiene el contenido y no carga WebGL", async ({
  page,
}) => {
  await page.emulateMedia({ reducedMotion: "reduce" });
  await page.goto("/", { waitUntil: "domcontentloaded" });
  await expect(page.getByRole("heading", { level: 1 })).toContainText(
    "Evolution.",
  );
  await expect(page.locator(".scene-fallback")).toBeVisible();
  await expect(page.locator(".scene-host canvas")).toHaveCount(0);
});
test("menú móvil abre, cierra con Escape y navega por secciones", async ({
  page,
  isMobile,
}) => {
  test.skip(!isMobile, "Navegación móvil");
  await page.goto("/", { waitUntil: "domcontentloaded" });
  const menu = page.getByRole("button", { name: /Abrir menú|Cerrar menú/ });
  await menu.click();
  await expect(menu).toHaveAttribute("aria-expanded", "true");
  await page.keyboard.press("Escape");
  await expect(menu).toHaveAttribute("aria-expanded", "false");
  await menu.click();
  await page
    .getByRole("navigation", { name: "Navegación móvil" })
    .getByRole("link", { name: "Servicios" })
    .click();
  await expect(page).toHaveURL(/#servicios$/);
  await expect(menu).toHaveAttribute("aria-expanded", "false");
});
test("el servicio elegido llega al formulario", async ({ page }) => {
  await page.goto("/?servicio=Sistema%20personalizado#contacto", {
    waitUntil: "domcontentloaded",
  });
  await expect(
    page.getByRole("combobox", { name: "¿Qué necesitas?" }),
  ).toHaveValue("Sistema personalizado");
});
test("auditoría automática de accesibilidad en inicio", async ({ page }) => {
  const { default: AxeBuilder } = await import("@axe-core/playwright");
  await page.goto("/", { waitUntil: "domcontentloaded" });
  const result = await new AxeBuilder({ page })
    .withTags(["wcag2a", "wcag2aa", "wcag21aa"])
    .analyze();
  expect(result.violations).toEqual([]);
});
test("la escena permite pausar movimiento", async ({ page, isMobile }) => {
  test.skip(isMobile, "Se verifica el render WebGL en desktop");
  await page.emulateMedia({ reducedMotion: "no-preference" });
  await page.goto("/", { waitUntil: "domcontentloaded" });
  const pause = page.getByRole("button", { name: "Pausar animación" });
  await expect(pause).toBeVisible({ timeout: 15000 });
  await pause.click();
  await expect(
    page.getByRole("button", { name: "Activar animación" }),
  ).toBeVisible();
});
