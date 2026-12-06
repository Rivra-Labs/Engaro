"use client";

// Solo si falla el layout raíz (p. ej. getTeamInfo): reemplaza todo el documento, así que no tiene
// navegación, footer ni estilos globales. Presentación mínima con estilos en línea y la paleta de colors.css.
export default function GlobalError({ retry }: { error: unknown; retry: () => void }) {
  return (
    <html lang="es-MX">
      <body style={{ margin: 0, minHeight: "100vh", display: "grid", placeItems: "center", background: "#f6f8f7", color: "#172f35", fontFamily: "ui-sans-serif, system-ui, sans-serif" }}>
        <title>Error · Engaro</title>
        <main role="alert" style={{ maxWidth: 560, padding: "64px 24px", textAlign: "center" }}>
          <h1 style={{ fontSize: 32, fontWeight: 500, margin: 0 }}>No pudimos cargar esta sección.</h1>
          <p style={{ color: "#52676b", fontSize: 16, lineHeight: 1.6 }}>Ocurrió un problema. Puedes intentarlo de nuevo.</p>
          <div style={{ display: "flex", gap: 24, justifyContent: "center", alignItems: "center", flexWrap: "wrap", marginTop: 32 }}>
            <button type="button" onClick={() => retry()} style={{ minHeight: 44, padding: "0 24px", border: 0, borderRadius: 999, background: "#087f8c", color: "#fff", font: "inherit", fontWeight: 500, cursor: "pointer" }}>
              Reintentar
            </button>
            {/* <a> y no <Link>: el router puede ser justo lo que falló. */}
            <a href={`${process.env.NEXT_PUBLIC_BASE_PATH ?? ""}/`} style={{ minHeight: 44, display: "inline-flex", alignItems: "center", color: "#066976" }}>
              Volver al inicio
            </a>
          </div>
        </main>
      </body>
    </html>
  );
}
