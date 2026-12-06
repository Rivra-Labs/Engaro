---
name: recrear-componente
description: Crea un componente React original en este proyecto a partir del nombre y la descripción de un componente de una librería (p. ej. React Bits Pro) que el usuario no tiene licencia para instalar. Úsalo cuando el usuario diga /recrear-componente, "recrea este componente" o pegue la ficha de un bloque de React Bits Pro.
---

# Recrear un componente

Entrada: el nombre del componente y su descripción corta (lo que el usuario pegue de la ficha pública, p. ej. "Navigation 17: Bar that condenses into a pill with a scroll-spy indicator"), más lo que el usuario cuente de cómo se ve o se comporta.

## Límite

- Trabaja solo desde la descripción y del comportamiento que cuente el usuario. El resultado es una implementación original con los tokens de este proyecto.
- No descargues ni copies código, HTML de demos, textos ni estilos exactos de la librería de pago, y no apuntes a una copia idéntica píxel a píxel. Si el usuario pega código fuente de pago, no lo uses como base.

## Pasos

1. **Comportamiento.** Escribe en 3-6 viñetas lo que tiene que hacer: estados, qué los dispara (scroll, hover, clic, tiempo), animaciones y lo que necesita en móvil. Si falta algo clave para que funcione, pregunta una sola vez; si no, decide un valor razonable y dilo.
2. **Lo que ya hay.** Revisa `src/components/` y `src/components/ui/` (componentes de shadcn), los tokens de `src/index.css` y `cn` de `@/lib/utils`. Reutiliza antes de escribir. Si hace falta un componente de shadcn, instálalo con `npx shadcn@latest add <nombre>`.
3. **Dependencias.** Usa CSS, Tailwind y APIs del navegador (IntersectionObserver, ResizeObserver, requestAnimationFrame). Pide permiso antes de añadir una librería (p. ej. `motion`) y explica por qué no basta con CSS.
4. **Componente.** Créalo en `src/components/<nombre-en-kebab>.jsx` (el proyecto es JS: `tsx: false`).
   - Que el contenido llegue por props; no lo escribas dentro del componente.
   - Usa solo colores de tokens (`bg-background`, `text-muted-foreground`, `border-border`…), sin hex sueltos.
   - Ponle `motion-reduce:transition-none` (o algo equivalente) a cada animación.
   - Usa HTML semántico y `aria-*`, y asegúrate de que funcione con teclado y con foco visible.
   - Comenta en una línea solo el porqué que no se ve en el código.
5. **Demo.** Móntalo en `src/App.jsx` con contenido de ejemplo en español, sin borrar lo que el usuario ya haya hecho. Si App ya tiene contenido real, añade el componente junto a él.
6. **Verificación.** Ejecuta `npm run build` y `npm run lint`. Si quieres verlo en vivo, arranca `npm run dev` en segundo plano, nunca en primer plano porque bloquea la sesión.
7. **Informe** (en español, breve): qué hace, qué archivo y qué props tiene, cómo verlo, qué no comprobaste y en qué se queda corto.
