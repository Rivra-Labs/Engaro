/**
 * URL externa válida para enlaces a terceros (p. ej. inscripción): absoluta, http(s), con hostname
 * y sin usuario/contraseña. Devuelve la URL normalizada o undefined.
 */
export function externalUrl(value: unknown): string | undefined {
  if (typeof value !== "string" || !value.trim()) return undefined;
  let url: URL;
  try {
    url = new URL(value.trim()); // sin base: las rutas relativas y las anclas fallan aquí
  } catch {
    return undefined;
  }
  if (url.protocol !== "https:" && url.protocol !== "http:") return undefined;
  if (!url.hostname || url.username || url.password) return undefined;
  return url.href;
}
