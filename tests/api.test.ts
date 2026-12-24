import { test } from "node:test";
import assert from "node:assert/strict";
import { POST } from "../src/app/api/contact/route";
const valid = {
  name: "María García",
  company: "Estudio",
  phone: "+34 600 000 000",
  instagram: "@estudio.garcia",
  submissionId: "6402e096-844c-4c8f-a32b-dc60b33820ca",
  email: "maria@example.com",
  service: "Página web",
  message: "Queremos renovar la web de nuestro estudio.",
  privacy: true,
  website: "",
};
const request = (body: unknown, headers: Record<string, string> = {}) =>
  new Request("https://solvex.example/api/contact", {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
      origin: "https://solvex.example",
      ...headers,
    },
    body: JSON.stringify(body),
  });
test("la API no comunica éxito ni envía sin proveedor y privacidad configurados", async () => {
  const previous = process.env.CONTACT_PRIVACY_URL;
  delete process.env.CONTACT_PRIVACY_URL;
  try {
    const response = await POST(request(valid));
    assert.equal(response.status, 503);
    assert.equal((await response.json()).ok, undefined);
  } finally {
    if (previous !== undefined) process.env.CONTACT_PRIVACY_URL = previous;
  }
});
test("bloquea origen ajeno y contenido que no es JSON", async () => {
  assert.equal(
    (await POST(request(valid, { origin: "https://foreign.example" }))).status,
    403,
  );
  assert.equal(
    (await POST(request(valid, { "Content-Type": "text/plain" }))).status,
    415,
  );
});
test("la API valida, entrega al proveedor y distingue rechazos sin enviar correos reales", async (t) => {
  const keys = [
    "CRM_LEADS_API_KEY",
    "CRM_LEADS_URL",
    "CONTACT_PRIVACY_URL",
  ] as const;
  const previous = keys.map((key) => process.env[key]);
  Object.assign(process.env, {
    CRM_LEADS_API_KEY: "test-placeholder",
    CRM_LEADS_URL: "https://os.example/api/site/leads",
    CONTACT_PRIVACY_URL: "https://solvex.example/privacidad",
  });
  let captured: Record<string, unknown> | undefined;
  const transport = t.mock.method(
    globalThis,
    "fetch",
    async (_url: unknown, options?: RequestInit) => {
      captured = JSON.parse(String(options?.body));
      return new Response(JSON.stringify({ ok: true }), {
        status: 200,
      });
    },
  );
  const send = (body: unknown, ip: string) =>
    POST(request(body, { "x-forwarded-for": ip }));
  try {
    assert.equal(
      (await send({ ...valid, email: "invalid" }, "test-invalid")).status,
      400,
    );
    assert.equal(transport.mock.callCount(), 0);
    assert.equal(
      (await send({ ...valid, website: "https://bot.example" }, "test-bot"))
        .status,
      400,
    );
    assert.equal(transport.mock.callCount(), 0);
    const success = await send(valid, "test-success");
    assert.equal(success.status, 200);
    assert.deepEqual(await success.json(), { ok: true });
    assert.equal(captured?.email, valid.email);
    assert.equal(captured?.instagram, valid.instagram);
    assert.equal(captured?.message, valid.message);
    assert.equal(captured?.submissionId, valid.submissionId);
    assert.equal(captured?.privacyUrl, "https://solvex.example/privacidad");
    transport.mock.mockImplementation(
      async () => new Response("provider rejected", { status: 500 }),
    );
    const rejected = await send(valid, "test-rejected");
    assert.equal(rejected.status, 502);
    assert.equal((await rejected.json()).ok, undefined);
    transport.mock.mockImplementation(async () => {
      throw new Error("network unavailable");
    });
    assert.equal((await send(valid, "test-network")).status, 502);
    assert.equal(
      (await send({ ...valid, message: "x".repeat(25000) }, "test-oversized"))
        .status,
      413,
    );
  } finally {
    keys.forEach((key, i) => {
      if (previous[i] === undefined) delete process.env[key];
      else process.env[key] = previous[i];
    });
    transport.mock.restore();
  }
});
