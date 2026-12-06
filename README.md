# Engaro: sitio web del equipo de running

**Objetivo actual:** una demo **estática y navegable** del sitio público, publicada en GitHub Pages para mostrarla al cliente. Usa datos de ejemplo, no tiene backend, y el formulario de "Únete" valida pero no envía nada.

- Requisitos: `docs/requirements.md`
- Plan del frontend: `planning/frontend-plan.md`
- Paleta oficial: `design/color-palette.md`

## Desarrollo

```bash
npm install
npm run dev        # http://localhost:3000
npm test           # pruebas de la capa de datos y formatos
npm run build      # genera el sitio estático en out/
```

Para ver la versión estática tal como quedará publicada:

```bash
npm run build && npx serve out
```

## Publicar la demo en GitHub Pages

1. Sube el repositorio a GitHub, en la rama `main`.
2. En **Settings → Pages → Source**, elige **GitHub Actions**.
3. Cada push a `main` ejecuta `.github/workflows/deploy.yml`, que corre las pruebas, compila y publica en `https://<usuario>.github.io/<repo>/`.

Si se usa un dominio propio o un repositorio `<usuario>.github.io`, deja vacío `NEXT_PUBLIC_BASE_PATH` en el workflow.

## Contenido de ejemplo

Todo el contenido está en `src/lib/data/mock.ts`, y las vistas lo leen solo a través de `src/lib/data/index.ts`. Cuando exista backend, se cambia esa capa y se quita `output: "export"` de `next.config.ts`.
