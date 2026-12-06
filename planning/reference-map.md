# Mapa de referencias visuales

React Bits Pro es **solo inspiración**: no se instala ni se copia su código o sus assets. Cada fila indica qué pieza de referencia inspira un componente **propio** y qué cambiamos. Al implementar cada componente, se completa la columna "Pieza concreta" con la referencia revisada.

| Componente propio | Vista | Categoría de referencia | Pieza concreta | Qué cambiamos |
| --- | --- | --- | --- | --- |
| `SiteHeader` | Global | Blocks › Navigation | Navigation 17 | Botón "Únete" fijo, sección activa marcada, menú móvil en `Sheet` |
| `SiteFooter` | Global | Blocks › Footer | Footer 14 | Fondo petróleo; sin horario ni patrocinadores (no caben en una fila) |
| `AnnouncementBanner` | Global | Blocks › Banner | — | Opcional y se puede cerrar |
| `HomeHero` | Inicio | Blocks › Hero Section + Text + Backgrounds | — | La foto estática es el LCP y el efecto solo es un acento |
| `StatsStrip` | Inicio, Resultados | Blocks › Stats | — | Solo cifras reales y fechadas, estáticas con movimiento reducido |
| `AthleteCarousel` | Inicio | Components › Galleries & Carousels | — | Con botones y sin avance automático |
| `SponsorWall` | Inicio, Patrocinadores | Blocks › Logos | — | El marquee se puede pausar y se agrupa por nivel |
| `AboutClub` | Equipo | Blocks › About | About 9 (reemplazó a About 15) | Sección oscura monocromática (`--ink`, `--ink-muted`) por pedido explícito; contenido en `team.about`; el botón de video solo aparece si hay `videoUrl` y abre un diálogo sin autoplay |
| `MilestoneTimeline` | Equipo | Blocks › Timeline | Timeline 3 | Regla de años como pestañas WAI-ARIA; en móvil se desliza sin ensanchar la página |
| `ValuesGrid` | Equipo | Blocks › Features / Bento | — | Pospuesto por decisión del usuario |
| `CoachProfile` | Equipo | Blocks › Profile | Profile 4 | Cabecera centrada con cifras y "Seguir" (enlace a redes); la línea de tiempo se rellena con el scroll (CSS `animation-timeline`, estática sin soporte) |
| `ContactForm` | Equipo | Blocks › Contact | Contact 7 | Usa los tokens de `design/colors.css`; sin `onSubmit` informa que el envío no está disponible (no simula éxito); enlaces legales como texto hasta que existan las páginas |
| `AthleteDirectory` | Atletas | Blocks › Team | Team 1 | Dos grupos de píldoras (especialidad y categoría) con contadores cruzados y filtro AND en `src/lib/athlete-filter.ts`; retrato 4:5 con iniciales si no hay foto; el objetivo hace crossfade en hover y en táctil va debajo, siempre visible; tarjeta sin enlace hasta que exista el perfil |
| `FilterBar` | Atletas, Resultados, Galería | App UI › Filtering | — | El estado vive en la URL y los chips se acomodan en varias líneas |
| `EmptyState` | Global | App UI › Empty State | — | Con la acción "Quitar filtros" |
| `AthleteProfileCard` | Perfil | Blocks › Profile | Profile 5 | Tarjeta de 512 px con avatar, franja de hasta 3 marcas y pestañas Perfil / Marcas / Preparación; paneles apilados para no saltar; orden de marcas y preparaciones en `src/lib/athlete-profile.ts` |
| `ResultsTable` | Resultados, Perfil | App UI › Data Table | — | En móvil cada fila es una tarjeta, sin scroll horizontal |
| `NewsIndex` / detalle `/noticias/[slug]` | Noticias | Blocks › Blog | Blog 12 | Destacada 7+4 columnas, píldoras por categoría con contador y filas editoriales enlazadas; URL única con `newsHref`; cuerpo en markdown mínimo (`src/lib/markdown.ts`) sin HTML crudo |
| `EventDetail` (ficha) | Calendario | Blocks › Timeline | Timeline 3 | Sin selector de años: un solo evento. Día grande en lugar del año, datos en `dl`, foto 3:2 opcional (sin ella el contenido se ensancha), avatares solapados con tooltip y CTA solo con `externalUrl` válida |
| `MediaGallery` (mosaico + filtros + lightbox) | Galería | Blocks › Gallery; App UI › Filtering | Gallery 8; Filtering 7 | Mosaico en grid con filas de 8 px (orden de lectura = DOM, sin masonry de columnas); dos `select` nativos (evento, temporada); lightbox propio sobre el `Dialog` con anterior/siguiente/cerrar de 44 px, flechas y foco devuelto; YouTube solo tras "Cargar video" |
| `SponsorsPage` (fichas + CTA) | Patrocinadores | App UI › Card | — | Simplificada: una ficha centrada por patrocinador (sin muro ni badges), el h2 del grupo indica el nivel; principal a 520 px; filas incompletas centradas con flex; enlace solo con `externalUrl`; invitación compacta hacia `/equipo/#contacto` |
| `CtaBand` | Varias | Blocks › Call To Action | — | — |
| `JoinSteps` + `JoinInfo` | Únete | Blocks › How It Works; Blocks › Features | How It Works 5; Features 11 | Pasos numerados siempre visibles; tres tarjetas con datos de `team` (horarios de `trainingSchedule`); lo que falta dice "Consulta los detalles con el club" |
| `JoinFaq` | Únete | Blocks › FAQ | FAQ 4 | Acordeón propio con `aria-expanded`/`aria-controls` (no hay `Accordion` de shadcn instalado); respuestas solo con lo documentado |
| `JoinWizard` + `FieldRenderer` | Únete | App UI › Wizard + Forms | Wizard 1; Forms 2 | Esquema tipado en `src/lib/join/` (provisional hasta P-06); validación y adaptador separados; envío de demo sin peticiones |
| `NotFound` | Global | Blocks › 404 | — | — |
