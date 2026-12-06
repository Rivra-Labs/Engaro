import type { Answers } from "./schema.ts";

/** Adaptador de envío: la vista no sabe si hay servidor o es una demo. */
export type SubmitAdapter = (payload: Answers) => Promise<void>;

/**
 * Demo: no hace peticiones ni guarda nada. Espera un momento y resuelve o falla según `result`,
 * de forma determinista para poder probar ambos caminos.
 */
export const createDemoAdapter =
  ({ result, delayMs = 900 }: { result: () => "success" | "error"; delayMs?: number }): SubmitAdapter =>
  () =>
    new Promise((resolve, reject) =>
      setTimeout(() => (result() === "success" ? resolve() : reject(new Error("demo"))), delayMs),
    );
