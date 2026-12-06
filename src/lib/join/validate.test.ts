import { test } from "node:test";
import assert from "node:assert/strict";
import { firstError, isPhone, payload, validateStep } from "./validate.ts";
import { joinSchemaDemo as schema } from "./demo-schema.ts";
import type { FormSchema } from "./schema.ts";

const contact = schema.steps.find((s) => s.id === "contacto")!;

test("nombre obligatorio, no solo espacios, y al menos un medio de contacto", () => {
  assert.deepEqual(Object.keys(validateStep(contact, { nombre: "  " })).sort(), ["medio-contacto", "nombre"]);
});

test("solo correo o solo teléfono bastan; si se dan, se valida su formato", () => {
  assert.deepEqual(validateStep(contact, { nombre: "Ana", correo: "ana@ejemplo.com" }), {});
  assert.deepEqual(validateStep(contact, { nombre: "Ana", telefono: "+52 (999) 123-4567" }), {});
  assert.deepEqual(Object.keys(validateStep(contact, { nombre: "Ana", correo: "ana@", telefono: "12" })).sort(), ["correo", "telefono"]);
});

test("teléfono sin prefijo impuesto", () => {
  assert.ok(isPhone("9991234567"));
  assert.ok(isPhone("+1 415 555 0100"));
  assert.ok(!isPhone("123"));
  assert.ok(!isPhone("abc1234567"));
});

test("primer error: paso y campo; un error de grupo enfoca el correo", () => {
  assert.deepEqual(firstError(schema, { nombre: "Ana" }), { step: 2, field: "correo" });
  assert.deepEqual(firstError(schema, {}), { step: 2, field: "nombre" });
  assert.deepEqual(firstError(schema, { nombre: "Ana", telefono: "9991234567" }), { step: -1, field: undefined });
});

test("campos condicionales: se validan y envían solo si aplican", () => {
  const s: FormSchema = {
    ...schema,
    steps: [{ id: "a", kind: "fields", title: "A", fields: [
      { id: "corre", type: "radio", label: "", options: [] },
      { id: "dist", type: "text", label: "", required: true, visibleIf: { field: "corre", equals: "si" } },
    ] }],
  };
  assert.deepEqual(validateStep(s.steps[0], { corre: "no" }), {});
  assert.ok(validateStep(s.steps[0], { corre: "si" }).dist);
  assert.deepEqual(payload(s, { corre: "no", dist: "10k" }), { corre: "no" });
});

test("payload recorta espacios y omite vacíos", () => {
  assert.deepEqual(payload(schema, { nombre: " Ana ", correo: "", objetivos: [] }), { nombre: "Ana" });
});
