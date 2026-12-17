import { test } from "node:test";
import assert from "node:assert/strict";
import { validateContact, contactReady } from "../src/lib/contact";

const valid = {
  name: "María García",
  company: "Estudio García",
  email: "maria@example.com",
  service: "Página web",
  message: "Queremos renovar la web de nuestro estudio.",
  privacy: true,
  website: "",
};
test("acepta una consulta real y normaliza espacios sin perder acentos", () => {
  const result = validateContact({ ...valid, name: "  María García  " });
  assert.equal(result.ok, true);
  if (result.ok) assert.equal(result.data.name, "María García");
});
test("rechaza correo inválido, consentimiento ausente y mensajes excesivos", () => {
  for (const change of [
    { email: "incorrecto" },
    { privacy: false },
    { message: "x".repeat(4001) },
    { service: "inventado" },
    { name: 42 },
    { company: [] },
  ]) {
    assert.equal(validateContact({ ...valid, ...change }).ok, false);
  }
});
test("rechaza payloads nulos, arrays y campos que no son texto", () => {
  for (const payload of [
    null,
    [],
    "hello",
    { ...valid, email: {} },
    { ...valid, message: 1 },
  ])
    assert.equal(validateContact(payload).ok, false);
});
test("no habilita la recogida de datos sin política aprobada y proveedor completo", () => {
  assert.equal(contactReady({}), false);
  assert.equal(
    contactReady({
      RESEND_API_KEY: "key",
      CONTACT_FROM: "from@example.com",
      CONTACT_TO: "to@example.com",
    }),
    false,
  );
  assert.equal(
    contactReady({
      RESEND_API_KEY: "key",
      CONTACT_FROM: "from@example.com",
      CONTACT_TO: "to@example.com",
      CONTACT_PRIVACY_URL: "https://example.com/privacidad",
    }),
    true,
  );
  assert.equal(
    contactReady({
      RESEND_API_KEY: "key",
      CONTACT_FROM: "from@example.com",
      CONTACT_TO: "to@example.com",
      CONTACT_PRIVACY_URL: "javascript:alert(1)",
    }),
    false,
  );
});
