export type ContactData = { firstName: string; lastName: string; email: string; level: string; message: string };
export type ContactErrors = Partial<Record<keyof ContactData, string>>;

export const EMAIL = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;

/** Nombre, correo, nivel y mensaje obligatorios; apellidos opcional. Mensajes cortos en español. */
export function validateContact(d: ContactData): ContactErrors {
  const e: ContactErrors = {};
  if (!d.firstName.trim()) e.firstName = "Escribe tu nombre.";
  if (!d.email.trim()) e.email = "Escribe tu correo.";
  else if (!EMAIL.test(d.email.trim())) e.email = "Revisa el formato del correo.";
  if (!d.level) e.level = "Elige tu nivel.";
  if (!d.message.trim()) e.message = "Escribe tu mensaje.";
  return e;
}
