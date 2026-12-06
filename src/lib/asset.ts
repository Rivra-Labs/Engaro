/** Ruta a un archivo de public/ con el basePath de GitHub Pages (next/image no lo agrega a src en texto). */
export const asset = (path: string) => `${process.env.NEXT_PUBLIC_BASE_PATH ?? ""}${path}`;
