# Engaro: plan de implementación del frontend público (borrador)

| Campo | Valor |
| --- | --- |
| Fuente | `docs/requirements.md` v0.1 |
| Referencia visual | React Bits Pro (https://pro.reactbits.dev), solo como inspiración. **No se instala ni se copia.** |
| Objetivo actual | **Demo estática navegable** publicada en GitHub Pages para mostrarla al cliente interesado |
| Alcance | Sitio público. El panel de administración (RF-10) queda fuera por ahora. |
| Estado | Borrador |

## Objetivo actual: demo estática para el cliente

Lo prioritario ahora es **un sitio HTML estático y navegable** que se sube a GitHub y se publica en GitHub Pages, para que el cliente interesado recorra todas las vistas públicas desde un enlace, sin servidor ni base de datos.

- **Cómo se genera:** el proyecto sigue siendo Next.js, pero con `output: "export"`, así que `npm run build` produce HTML, CSS y JS planos en `out/`. Un workflow de GitHub Actions (`.github/workflows/deploy.yml`) compila y publica cada push a `main`.
- **Qué debe sentirse real:** navegación completa entre todas las vistas, filtros, galería con lightbox, fichas de detalle y el formulario de Únete con sus validaciones.
- **Qué es simulado en la demo:**
  - Todo el contenido son datos de ejemplo de `src/lib/data/mock.ts`.
  - El formulario de Únete valida y muestra la confirmación, pero **no envía nada**. Un aviso visible indica que es una demo.
  - No hay panel de administración.
- **Restricciones de la exportación estática** (no hay servidor, así que el plan se adapta):
  - Las páginas de detalle (`/atletas/[slug]`, `/noticias/[slug]`, `/calendario/[slug]`) se generan con `generateStaticParams` y `dynamicParams = false`. Solo se generan las publicadas; el resto da 404.
  - Los filtros leen y escriben la URL en el cliente (`useSearchParams` dentro de `<Suspense>`). No se usan `searchParams` en el servidor.
  - "Próximos" y "pasados" se calculan en el navegador con la fecha actual. Si se calcularan durante la compilación, quedarían desactualizados.
  - No hay Server Actions, cookies ni optimización de imágenes del servidor. Las imágenes se sirven tal cual (`images.unoptimized`), así que hay que subirlas ya en WebP o AVIF y del tamaño correcto.
  - Cache Components y Partial Prefetching quedan desactivados, porque no son compatibles con la exportación estática.
  - En GitHub Pages el sitio vive en `/<repo>/`. El workflow define `NEXT_PUBLIC_BASE_PATH`, y las rutas a archivos de `public/` pasan por `asset()` de `src/lib/asset.ts`.
- **Después de la demo:** cuando haya backend, se quita `output: "export"`, la capa `src/lib/data` pasa a leer de la API y el formulario envía de verdad. Las vistas no cambian.

## 0. Supuestos y restricciones

> **Aclaración:** React Bits Pro es **solo referencia e inspiración** visual. No se instala su registro, no se compra licencia y no se copia su código ni sus assets. Todos los componentes de este plan son **propios**. Cuando una vista cita "bloque X" o "componente X" de React Bits Pro, se refiere al patrón visual que hay que diseñar e implementar desde cero.

- **Stack:** Next.js (App Router) + TypeScript + Tailwind. Usamos shadcn/ui (libre, el código vive en el repo) solo como primitivas accesibles (`Dialog`, `Tabs`, `Form`), no como sistema visual.
- **Regla de uso:** primero un componente propio que ya exista en el repo, luego una primitiva shadcn con nuestro estilo y, al final, un componente propio nuevo inspirado en la referencia. Las animaciones se hacen con CSS y `motion` se agrega solo si un efecto no se puede lograr así.
- **Referencias:** el catálogo de React Bits Pro agrupa por categoría (`hero-section`, `profile`, `blog`…). En este plan se citan solo esas categorías como inspiración.
- **Datos:** el backend todavía no está definido y la demo no lo necesita. Cada vista lee de una capa `lib/data/*` con datos de ejemplo tipados según los campos de cada RF, y luego se cambia por la API sin tocar las vistas. Solo se muestra contenido con estado `publicado` (RN-01).
- **Responsividad, prioridad móvil:** todo componente y toda vista se diseñan primero para 360 px y luego se amplían (`sm`, `md`, `lg`, `xl`). Ninguno se da por terminado sin revisar capturas emuladas a 360, 768, 1024 y 1440 px con `npm run shots -- <url>`, sin desborde horizontal. En móvil, el contenido no se recorta: se reorganiza (tablas como tarjetas, filtros en panel o chips, titulares con tamaños adaptables).
- **Idioma y hora:** español de México. Fechas con `Intl.DateTimeFormat('es-MX', { timeZone: 'America/Merida' })` (Calkiní usa esa zona horaria, RN-04).

### Límites para los efectos inspirados en la referencia (no se pueden negociar)

| Riesgo | Mitigación |
| --- | --- |
| Fondos WebGL y shaders contra el LCP ≤ 2.5 s (RNF-02) | Máximo un fondo animado por vista, cargado con `dynamic(..., { ssr: false })` detrás de una imagen estática. Nunca en el elemento LCP. |
| Animaciones contra WCAG AA (RNF-07) | Respetar `prefers-reduced-motion`: sin animación, mostrar el texto y la imagen final. Los efectos de texto (al estilo de Cipher Reveal, etc.) deben dejar el texto real en el DOM. |
| Cursores personalizados | No se usan: afectan la accesibilidad y no aportan nada a este sitio. |
| La galería necesita un lightbox navegable con teclado y gestos táctiles (RF-07) | Lightbox propio sobre el `Dialog` de shadcn (que trae foco atrapado y Esc), con flechas y swipe. Referencia visual: App UI `App Dialog`. |

## 1. Fase base (antes de cualquier vista)

1. Crear el proyecto Next.js con Tailwind y ejecutar `npx shadcn@latest init` para las primitivas. No se configura ningún registro de React Bits.
2. Definir los tokens propios (color, tipografía, radio, espaciado) a partir de la identidad de Engaro (logo y colores en `design/`). La página de theming de React Bits Pro sirve solo como referencia de qué decidir.
3. Revisar las categorías de referencia que se citan abajo y anotar en `planning/reference-map.md` qué pieza de React Bits Pro inspira cada componente propio y qué se le cambia.
4. Crear la capa de datos de ejemplo: `team`, `athletes`, `results`, `news`, `events`, `media` y `sponsors`.
5. Configurar la exportación estática (`output: "export"`, `images.unoptimized`, `trailingSlash`, `basePath` de GitHub Pages) y el workflow de despliegue en GitHub Pages.
6. Crear las utilidades compartidas: formato de fecha y hora local, formato de tiempo (`hh:mm:ss`) y distancia (`km`), y la generación de metadatos SEO por página (RNF-06).

### 1.1 Sistema de diseño

El patrón, el estilo, la tipografía y el movimiento vienen de la skill `ui-ux-pro-max`. El color viene de la paleta oficial de `design/`.

- **Patrón:** sitio con portada protagonista (*hero-centric*). Hay un solo CTA principal, "Únete", repetido en la navbar. La portada sigue el orden del patrón de eventos: hero, próximos eventos, prueba social y CTA.
- **Estilo:** minimalista, con fotografía real de los atletas como protagonista. Los efectos inspirados en React Bits son acentos, no la base.
- **Color: paleta oficial en `design/color-palette.md` y `design/colors.css`** (turquesa como identidad y acción, petróleo para profundidad, dorado para acentos; tema claro). Sus contrastes ya están verificados allí. Está aplicada en `src/app/globals.css` con los nombres de shadcn:

| Token | Valor | Nota |
| --- | --- | --- |
| `--primary` / `--primary-hover` / `--primary-active` | `#087F8C` / `#066976` / `#064957` | Texto blanco: 4.75 / 6.38 / 10.01:1 |
| `--background` / `--foreground` | `#F6F8F7` / `#172F35` | 13.17:1 |
| `--muted-foreground` | `#52676B` | 5.61:1 sobre el fondo, 5.18:1 sobre turquesa suave |
| `--gold` / `--gold-text` / `--gold-soft` | `#C99A3B` / `#795719` / `#F6ECD5` | Dorado solo para acentos y siempre con texto oscuro encima |
| `--link` | `#066976` | Subrayado dentro de párrafos |
| `--input` / `--border` | `#748B8E` / `#CBD8D8` | Borde de campos (3.38:1) / separador decorativo |
| `--ring` | `#064957` | Foco de 3 px con separación de 3 px; blanco dentro de `.surface-dark` |

  - El turquesa `#087F8C` como **texto** da solo 4.45:1 sobre el fondo, así que se usa solo en titulares grandes. Para texto normal se usa `--link`.
  - El `--accent` de shadcn (resaltado de menús) es turquesa suave. El dorado de marca vive en `--gold` para no chocar con ese nombre.
  - No hay modo oscuro: un footer petróleo no equivale a un tema oscuro (lo indica la guía de color).
  - Proporción orientativa: 70 % neutros, 25 % turquesa y petróleo, 5 % dorado.
- **Tipografía:** **Bebas Neue** solo para titulares (es display, siempre en mayúsculas y nunca en párrafos) y **Source Sans 3** para el texto (base de 16 px, interlineado de 1.5). Se cargan con `next/font/google` en lugar de `@import`, por rendimiento.
- **Iconos:** Lucide (el estándar de shadcn), en SVG. Nada de emojis como iconos.
- **Espaciado:** escala amplia de 24 a 96 px entre secciones.
- **Movimiento:** escalonado de entrada en grids, con duración de 300 a 450 ms; *hover* de 150 a 300 ms. Se hace con CSS, sin GSAP. En tablas no se usa rebote (`back.out`). Con `prefers-reduced-motion` se muestra el estado final.
- **Breakpoints:** diseño *mobile-first* en 360, 768, 1024 y 1440 px.

## 2. Layout global

| Pieza (componente propio) | Inspiración (React Bits Pro) |
| --- | --- |
| Navbar con menú móvil, en `src/components/site-header.tsx` | Navigation 17: barra que se condensa en píldora, con indicador de scroll-spy |
| Footer de una fila (marca, secciones, contacto y redes, aviso legal), en `src/components/site-footer.tsx` | Footer 14: una fila con subrayado deslizante. El horario y los patrocinadores no caben en una fila y viven en Únete, Patrocinadores y la portada. |
| Banner de aviso opcional (por ejemplo, "Inscripciones abiertas") | Bloque **Banner** |
| Precarga de la primera visita (opcional) | Componente **Preloader**. Se descarta si afecta el LCP. |

- Enlace "Saltar al contenido" como primer elemento enfocable.
- La navbar marca la sección activa (subrayado más color) y muestra el botón "Únete" fijo. En móvil, el menú es un `Sheet` de shadcn con foco atrapado y todos sus objetivos de al menos 44×44 px.

**Rutas:** `/`, `/equipo`, `/atletas`, `/atletas/[slug]`, `/resultados`, `/noticias`, `/noticias/[slug]`, `/calendario`, `/calendario/[slug]`, `/galeria`, `/patrocinadores` y `/unete`.

## 3. Vistas, en orden de implementación

El orden va de lo que otras vistas necesitan a lo que las combina: atletas antes que resultados y eventos, que los enlazan, y la portada al final, porque reúne extractos de todas las demás.

En esta sección, cada "bloque X", "componente X" o "App UI X" nombra la **referencia visual** de React Bits Pro para un componente propio. No es una pieza que se instale.

### 3.1 Equipo (`/equipo`, RF-02)
- Presentación del club: `AboutClub` (About 9), sección oscura con foto panorámica, video y 3 métricas. ✅ Falta la foto real y el video.
- Hitos: `MilestoneTimeline` (Timeline 3). ✅
- Valores: pospuesto.
- Perfil del entrenador: `CoachProfile` (Profile 4). ✅
- Contacto: `ContactForm` (Contact 7). ✅ Falta conectar el envío y crear las páginas de términos y privacidad. La ubicación (mapa) queda pendiente.
- Criterio de aceptación: los canales de contacto se ven sin iniciar sesión.

### 3.2 Directorio de atletas (`/atletas`, RF-03) ✅ `AthleteDirectory` (Team 1)
> Hecho según la especificación del usuario: los filtros viven en el estado del componente, no en la URL, y son píldoras por grupo con contador. Falta enlazar a `/atletas/[slug]` cuando exista (3.3).

- Grid de atletas: bloque **Team**, o componente **Expanding Grid** o **Tilted Tiles** si se quiere más impacto.
- Filtros por especialidad y categoría: App UI **Filtering**. El estado del filtro vive en la URL (`?especialidad=&categoria=`).
- Los filtros activos se muestran como chips que se acomodan en varias líneas (sin recortar) y tienen un botón "Quitar filtros".
- Lista vacía: App UI **Empty State**, con un mensaje útil y la acción "Quitar filtros". Nunca se deja la pantalla en blanco.
- Las fotos tienen `aspect-ratio` fijo para no mover el contenido al cargar (CLS < 0.1).
- Solo se muestra la foto de atletas con autorización. Sin ella, se usa un placeholder (RN-03).

### 3.3 Perfil de atleta (`/atletas/[slug]`, RF-03 y RF-04) ✅ `AthleteProfileCard` (Profile 5)
> Hecho según la especificación del usuario: descripción, especialidad, categoría, marcas y preparaciones. Pendiente de RF-03/RF-04: historial de resultados, trayectoria y logros (los datos `achievements` existen pero no se muestran).

- Cabecera: bloque **Profile**.
- Marcas personales: bloque **Stats** o App UI **Cards**.
- Historial de resultados: App UI **Data Table**, reutilizando la tabla de 3.4.
- Trayectoria y logros: bloque **Timeline**.
- Cada sección opcional se oculta si no tiene datos. Un perfil retirado devuelve `notFound()`.

### 3.4 Resultados (`/resultados`, RF-04)
- Listado: App UI **Data Table** con las columnas atleta, competencia, fecha, distancia, tiempo, posición general y posición por categoría. Si no hay posición se muestra "—" con `aria-label="sin posición"`. En móvil, cada fila se convierte en una tarjeta. No se usa scroll horizontal, porque el requisito RNF-01 lo prohíbe.
- Filtros combinados (atleta + distancia + temporada): App UI **Filtering**. La temporada es el año calendario mientras no se resuelva P-03. El estado vive en la URL para poder compartir un filtro.
- Resumen superior opcional: bloque **Stats** (resultados de la temporada, podios).
- Pendiente: la regla de marcas personales (P-04) y la de atletas retirados (P-05).

### 3.5 Noticias (`/noticias` y `/noticias/[slug]`, RF-05) ✅ `NewsIndex` (Blog 12) y detalle compartido
> La portada provisional enlaza a las mismas URL (`newsHref`). Las noticias con fecha futura no se publican hasta su fecha (en el sitio estático, hasta la siguiente compilación).

- Listado ordenado de la más reciente a la más antigua: bloque **Blog** (variante de listado).
- Detalle: bloque **Blog** (variante de artículo). El texto se renderiza con estilos de prosa, con portada opcional.
- Un borrador o una noticia retirada devuelve `notFound()`, también si se entra por la URL directa.

### 3.6 Calendario (`/calendario` y `/calendario/[slug]`, RF-06)
- Pestañas "Próximos" y "Pasados" (`Tabs` de shadcn). La división se calcula **en el navegador** con la hora local, para que la demo estática no quede desactualizada.
- Lista de eventos: bloque **Timeline** o App UI **List**. Opcionalmente, una vista de mes con App UI **Scheduling**.
- Ficha del evento ✅ `EventDetail` (`/calendario/[slug]`, inspirada en Timeline 3 sin selector de años): fecha destacada, foto opcional, datos en zona horaria del evento, participantes publicados y CTA solo con URL externa válida (`src/lib/url.ts`). `/calendario` muestra la ficha del próximo evento (o el más reciente) y no tiene listado.

### 3.7 Galería (`/galeria`, RF-07) ✅ `MediaGallery` (Gallery 8 + Filtering 7)
> P-07 sigue abierta: se aplicó YouTube con carga por clic. Con `images.unoptimized` (export estático) `sizes` no genera variantes: para RNF-02 hay que subir `thumbnail` ligeras por foto.

- Grid filtrable por evento o temporada: componente **Draggable Grid**, **Contact Sheet** o bloque **Gallery**. App UI **Filtering** para los filtros.
- Lightbox propio sobre el `Dialog` de shadcn, con Esc, flechas del teclado y foco devuelto a la miniatura al cerrar. Tiene botones visibles de anterior, siguiente y cerrar (de 44 px como mínimo). El swipe es un extra, nunca la única forma de navegar (WCAG 2.5.7). Muestra un contador "3 de 24" y el texto alternativo como pie de foto.
- Video: se embebe según P-07. Por defecto, YouTube con carga diferida (una miniatura hasta que se hace clic) y con controles visibles.
- Imágenes con `next/image` y `sizes` (RNF-02).

### 3.8 Patrocinadores (`/patrocinadores`, RF-08) ✅ `SponsorsPage`
> Presentación simplificada: una ficha por patrocinador agrupada por nivel, sin muro de logos. Niveles como datos (`sponsorLevels`, orden explícito). El CTA lleva al único formulario (`/equipo/#contacto`), que no tiene campo de motivo para preseleccionar "Patrocinio".

- Agrupados por nivel de colaboración: bloque **Logos** para el muro y App UI **Cards** para la ficha (logo, descripción, enlace).
- El nivel debe verse en cada ficha, con un encabezado de grupo o un badge.
- CTA "Quiero patrocinar": bloque **Call To Action** que enlaza al contacto.

### 3.9 Únete (`/unete`, RF-09) ✅ `JoinSteps`, `JoinInfo`, `JoinWizard`, `JoinFaq`
> Esquema tipado en `src/lib/join/` (tipos, validación, adaptador de envío) y `demo-schema.ts` **provisional** hasta P-06. Requisitos de ingreso y direcciones sin definir: la página muestra "Consulta los detalles con el club". Aviso de privacidad provisional hasta P-09. `?demo=error` prueba el camino de error.

- Cómo integrarse: bloque **How It Works**.
- Requisitos, horarios y lugares: bloque **Features** y **FAQ**.
- Prueba breve y contacto: App UI **Wizard** (pasos de preguntas, luego datos de contacto, luego aviso de privacidad y envío) con los campos de App UI **Forms**.
- El wizard muestra su avance ("Paso 2 de 4"), permite volver atrás sin perder respuestas y revela los campos de a pocos, sin abrumar de entrada.
- Validación: nombre y al menos un medio de contacto obligatorios. Las etiquetas son visibles (nunca solo un *placeholder*) y los obligatorios están marcados. Cada error aparece junto a su campo al salir de él, asociado con `aria-describedby`. Al intentar enviar con errores, el foco pasa al primero.
- El aviso de privacidad se ve antes de enviar. El botón muestra "Enviando…" y queda deshabilitado mientras tanto, y al terminar aparece una pantalla de confirmación de recepción o un error que se puede reintentar sin perder los datos.
- **En la demo**, el envío se simula: tras validar, se muestra la confirmación junto con el aviso "Esto es una demostración; tu solicitud no se envió".
- Las preguntas y los campos se definen en P-06. Por ahora, el formulario se construye a partir de un esquema de datos para que cambiar las preguntas no requiera tocar la vista.

### 3.10 Inicio (`/`, RF-01)
Se arma con extractos de las vistas anteriores:
1. Hero con logo, nombre, introducción y foto o video: bloque **Hero Section**. La foto usa `next/image` con `priority`, y es la única imagen de la portada que lo lleva. El título usa un efecto de **Text** y el fondo, como mucho uno de **Backgrounds**, ambos con la imagen estática como LCP. Si hay video: sin sonido, con botón de pausa y detenido cuando sale de la pantalla. Debajo del hero se deja ver el inicio de la siguiente sección para invitar al scroll.
2. Próximos eventos (los 3 siguientes), desde 3.6, con fecha y lugar como texto.
3. Noticias recientes (las 3 últimas), desde 3.5.
4. Logros y resultados destacados: bloque **Stats** o **Bento**. Solo cifras reales y fechadas (por ejemplo, "Podios 2026"), y el contador animado se muestra estático con movimiento reducido.
5. Atletas destacados: carrusel con un componente de **Galleries & Carousels**, con botones y sin avance automático.
6. Patrocinadores: bloque **Logos**, en grid o en marquee con botón de pausa.
7. CTA hacia Únete: bloque **Call To Action**.
- Si un bloque se queda sin contenido, se oculta sin dejar enlaces vacíos.

### 3.11 Estados globales
- Página 404: bloque **404**.
- Carga: `loading.tsx` con skeletons de shadcn.
- Error: `error.tsx` con un mensaje y un botón para reintentar.

## 4. Revisión transversal (al cerrar cada vista)

- Responsivo en 360, 768, 1024 y 1440 px, sin scroll horizontal y con el zoom permitido (RNF-01). Se verifica con `npm run shots -- <url>`, que emula móvil real (Edge o Chrome sin interfaz no baja de unos 500 px de ventana) y marca `OVERFLOW` si algo desborda.
- Navegación con teclado, foco visible, `alt` en imágenes informativas y contraste AA, verificado con los tokens de 1.1. Los deshabilitados no se resuelven solo bajando la opacidad. (RNF-07).
- Objetivos táctiles de al menos 44×44 px con 8 px de separación, y nada que dependa solo del *hover*.
- `cursor-pointer` en todo lo clicable y transiciones de 150 a 300 ms.
- Imágenes en WebP o AVIF mediante `next/image`, con espacio reservado (CLS < 0.1).
- `generateMetadata` con título y descripción en cada detalle (RNF-06).
- Lighthouse móvil en portada, noticia y galería, medido sobre la demo publicada en GitHub Pages (RNF-02).
- `npm run build` termina sin errores y la demo publicada se recorre completa sin enlaces rotos.
- Prueba en Chrome, Edge, Firefox y Safari, incluidas las versiones de iOS y Android (RNF-09).

## 5. Fuera de este plan

- El panel de administración (RF-10) y el login.
- La API o el CMS real y la autenticación.
- El envío real del formulario de Únete y el registro de solicitudes (en la demo es simulado).
- La analítica de visitas (P-08).

## 6. Decisiones abiertas que bloquean partes del plan

| Decisión | Bloquea |
| --- | --- |
| Logotipo en versión transparente (hoy solo existe en JPG con fondo blanco) | Logo sobre fondos que no sean blancos (footer petróleo, hero con foto) |
| P-03 temporadas y catálogos | Filtros de 3.2, 3.4 y 3.7 |
| P-04 marcas personales | Sección de marcas de 3.3 |
| P-05 retiro de perfiles | Historial en 3.3 y 3.4 |
| P-06 preguntas de la prueba | Contenido del wizard de 3.9 |
| P-07 alojamiento de video | Hero de 3.10 y video en 3.7 |
| P-09 autorizaciones de imagen | Fotos en 3.2, 3.3 y 3.7 |
