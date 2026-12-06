import { EMAIL } from "../contact.ts";
import type { Answers, Field, FormSchema, Step } from "./schema.ts";

export type Errors = Record<string, string>;

/** Teléfono sin prefijo impuesto: dígitos con espacios, guiones, puntos o paréntesis y "+" inicial opcional; 7 a 15 dígitos. */
export const isPhone = (v: string) => /^\+?[\d\s().-]+$/.test(v) && (v.match(/\d/g)?.length ?? 0) >= 7 && (v.match(/\d/g)?.length ?? 0) <= 15;

const text = (a: Answers, id: string) => (typeof a[id] === "string" ? (a[id] as string).trim() : "");
const isEmpty = (a: Answers, id: string) => (Array.isArray(a[id]) ? (a[id] as string[]).length === 0 : !text(a, id));

export const isVisible = (f: Field, a: Answers) => !f.visibleIf || a[f.visibleIf.field] === f.visibleIf.equals;
export const visibleFields = (step: Step, a: Answers) => (step.kind === "fields" ? step.fields.filter((f) => isVisible(f, a)) : []);

export function validateField(f: Field, a: Answers): string | undefined {
  if (isEmpty(a, f.id)) return f.required ? (f.messages?.required ?? "Este campo es obligatorio.") : undefined;
  const v = text(a, f.id);
  if (f.type === "email" && !EMAIL.test(v)) return f.messages?.format ?? "Revisa el formato del correo.";
  if (f.type === "tel" && !isPhone(v)) return f.messages?.format ?? "Revisa el número de teléfono.";
  return undefined;
}

/** Errores de un paso: por campo y por grupo (clave = id del grupo). */
export function validateStep(step: Step, a: Answers): Errors {
  const e: Errors = {};
  for (const f of visibleFields(step, a)) {
    const msg = validateField(f, a);
    if (msg) e[f.id] = msg;
  }
  if (step.kind === "fields")
    for (const g of step.groups ?? []) if (g.fields.every((id) => isEmpty(a, id))) e[g.id] = g.message;
  return e;
}

/** Primer paso con errores (o -1) y su primer control a enfocar. Un error de grupo enfoca el primer campo del grupo. */
export function firstError(schema: FormSchema, a: Answers) {
  for (const [i, step] of schema.steps.entries()) {
    const e = validateStep(step, a);
    if (step.kind !== "fields" || !Object.keys(e).length) continue;
    const field = step.fields.find((f) => e[f.id] || step.groups?.some((g) => e[g.id] && g.fields[0] === f.id));
    return { step: i, field: field?.id };
  }
  return { step: -1, field: undefined };
}

/** Solo respuestas de campos aplicables y con valor: lo que se enviaría. */
export function payload(schema: FormSchema, a: Answers): Answers {
  const out: Answers = {};
  for (const step of schema.steps) for (const f of visibleFields(step, a)) if (!isEmpty(a, f.id)) out[f.id] = Array.isArray(a[f.id]) ? a[f.id] : text(a, f.id);
  return out;
}
