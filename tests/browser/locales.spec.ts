import { expect, test } from "@playwright/test";

test.use({ locale: "pt-BR" });

test("browser language, manual choice and shared links have the expected priority", async ({
  page,
}) => {
  const errors: string[] = [];
  page.on("pageerror", (error) => errors.push(error.message));
  await page.goto("/?servicio=Sistema%20personalizado#contacto");
  await expect(page).toHaveURL(/\/pt\?servicio=.*#contacto$/);
  await expect(page.locator("html")).toHaveAttribute("lang", "pt-BR");
  await expect(page.getByRole("heading", { level: 1 })).toHaveText(
    "Tecnologia.Criatividade.Evolução.",
  );
  await expect(
    page.getByRole("button", {
      name: "Do que você precisa? Sistema sob medida",
    }),
  ).toBeVisible();

  await page.getByRole("button", { name: "Idioma: Português" }).click();
  await page.getByRole("button", { name: "English", exact: true }).click();
  await expect(page).toHaveURL(/\/en\?servicio=.*#contacto$/);
  await expect(
    page.getByRole("button", { name: "What do you need? Custom system" }),
  ).toBeVisible();
  await expect(
    page.getByRole("link", { name: "Open a WhatsApp chat" }),
  ).toHaveAttribute("href", "https://wa.me/351910035263");
  await expect(
    page.locator('a[href="mailto:support.solvexlabs@gmail.com"]'),
  ).toBeVisible();

  await page.goto("/es");
  await expect(page.locator("html")).toHaveAttribute("lang", "es-ES");
  await expect(page.getByRole("heading", { level: 1 })).toHaveText(
    "Tecnología.Creatividad.Evolución.",
  );
  await page.goto("/");
  await expect(page).toHaveURL(/\/en$/);
  await page.getByRole("link", { name: "Privacy", exact: true }).click();
  await expect(page.getByRole("heading", { level: 1 })).toContainText(
    "Privacy policy",
  );
  await page.getByRole("button", { name: "Language: English" }).click();
  await page.getByRole("button", { name: "Português", exact: true }).click();
  await expect(page).toHaveURL(/\/pt\/informacion\/privacidad$/);
  await expect(page.getByRole("heading", { level: 1 })).toContainText(
    "Política de privacidade",
  );
  expect(errors).toEqual([]);
});

test("unsupported language falls back to Spanish and unpublished projects return 404", async ({
  page,
  request,
}) => {
  const response = await request.get("/", {
    headers: { "Accept-Language": "fr-FR,ja;q=0.8" },
    maxRedirects: 0,
  });
  expect(response.headers().location).toMatch(/\/es$/);
  const missing = await page.goto("/en/proyectos/proyecto-web");
  expect(missing?.status()).toBe(404);
  await expect(
    page.getByText("We couldn’t find this page.", { exact: false }),
  ).toBeVisible();
});

test("all three homepages fit the viewport and include localized search metadata", async ({
  page,
}) => {
  for (const [locale, tag, heading] of [
    ["es", "es-ES", "Tecnología."],
    ["pt", "pt-BR", "Tecnologia."],
    ["en", "en", "Technology."],
  ]) {
    await page.goto(`/${locale}`);
    await expect(page.locator("html")).toHaveAttribute("lang", tag);
    await expect(page.getByRole("heading", { level: 1 })).toContainText(
      heading,
    );
    await expect(page.locator('link[rel="canonical"]')).toHaveAttribute(
      "href",
      new RegExp(`/${locale}$`),
    );
    await expect(
      page.locator('link[rel="alternate"][hreflang="pt-BR"]'),
    ).toHaveAttribute("href", /\/pt$/);
    expect(
      await page.evaluate(() => document.documentElement.scrollWidth),
    ).toBe(await page.evaluate(() => innerWidth));
  }
});
