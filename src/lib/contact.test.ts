import { test } from "node:test";
import assert from "node:assert/strict";
import { validateContact } from "./contact.ts";

const ok = { firstName: "Ana", lastName: "", email: "ana@ejemplo.com", level: "Quiero empezar", message: "Hola" };

test("formulario válido sin apellidos", () => {
  assert.deepEqual(validateContact(ok), {});
});

test("campos obligatorios vacíos o con solo espacios", () => {
  const e = validateContact({ firstName: " ", lastName: "", email: "", level: "", message: "  " });
  assert.deepEqual(Object.keys(e).sort(), ["email", "firstName", "level", "message"]);
});

test("formato de correo", () => {
  assert.equal(validateContact({ ...ok, email: "ana@ejemplo" }).email, "Revisa el formato del correo.");
  assert.equal(validateContact({ ...ok, email: "ana ejemplo.com" }).email, "Revisa el formato del correo.");
  assert.equal(validateContact({ ...ok, email: " ana@ejemplo.com " }).email, undefined);
});
