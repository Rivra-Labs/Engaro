# Proyecto Engaro · Referencia de color

Paleta para el diseño del sitio web, derivada visualmente de `engaro.jpg`. Los HEX son una adaptación a colores planos para interfaz; no constituyen una extracción exacta ni una especificación oficial de marca.

## Dirección visual

Turquesa como identidad y acción; petróleo para profundidad; dorado para detalles de marca. Tema claro como punto de partida, por su relación con el fondo blanco del logotipo y por la legibilidad del contenido. No se presupone la actividad del proyecto a partir de la figura del corredor.

Los brillos, sombras y texturas metálicas pertenecen al logotipo. No trasladarlos a textos, formularios o botones. Conservar el logotipo original y sus proporciones. El JPG tiene fondo blanco: colocarlo sobre blanco o conseguir una versión transparente oficial para otros fondos.

## Paleta de marca

| Color             | HEX       | Token CSS                   | Uso                                                          |
| ----------------- | --------- | --------------------------- | ------------------------------------------------------------ |
| Turquesa Engaro   | `#087F8C` | `--engaro-turquoise`        | Botón principal y elementos activos                          |
| Petróleo          | `#064957` | `--engaro-petroleum`        | Encabezados de sección, footer y superficies oscuras         |
| Turquesa luminoso | `#35B6C5` | `--engaro-turquoise-bright` | Detalles gráficos sobre petróleo; evitar texto blanco encima |
| Turquesa suave    | `#E1F2F2` | `--engaro-turquoise-soft`   | Bloques destacados y fondos de selección                     |
| Dorado            | `#C99A3B` | `--engaro-gold`             | Acentos, pequeños detalles e hitos; usar texto oscuro encima |
| Dorado oscuro     | `#795719` | `--engaro-gold-dark`        | Texto de acento sobre blanco o dorado suave                  |
| Dorado suave      | `#F6ECD5` | `--engaro-gold-soft`        | Fondo de etiquetas o destacados de marca                     |

## Neutros y roles de interfaz

| Rol                         | HEX       | Token CSS                |
| --------------------------- | --------- | ------------------------ |
| Fondo general               | `#F6F8F7` | `--color-background`     |
| Tarjetas y formularios      | `#FFFFFF` | `--color-surface`        |
| Texto principal             | `#172F35` | `--color-text`           |
| Texto secundario            | `#52676B` | `--color-text-muted`     |
| Separadores decorativos     | `#CBD8D8` | `--color-border`         |
| Borde visible de campos     | `#748B8E` | `--color-control-border` |
| Hover del botón principal   | `#066976` | `--color-primary-hover`  |
| Botón presionado            | `#064957` | `--color-primary-active` |
| Enlaces subrayados          | `#066976` | `--color-link`           |
| Texto sobre botón principal | `#FFFFFF` | `--color-on-primary`     |
| Texto sobre dorado          | `#172F35` | `--color-on-accent`      |

## Estados funcionales

Estos colores complementan la marca: no se extraen del logotipo.

| Estado      | HEX       | Token CSS         |
| ----------- | --------- | ----------------- |
| Éxito       | `#2E6F46` | `--color-success` |
| Aviso       | `#8A5D10` | `--color-warning` |
| Error       | `#B33A32` | `--color-error`   |
| Información | `#246A8A` | `--color-info`    |

Se pueden usar como texto sobre blanco o fondo sólido con texto blanco. Acompañar cada estado con texto y, si ayuda, un icono. El dorado decorativo no comunica por sí solo una advertencia.

## Reglas de aplicación

- Distribución orientativa de superficie: 70 % neutros, 25 % familia turquesa/petróleo y 5 % dorado. No es una cuota rígida.
- Mantener el turquesa en la acción principal de cada sección. Reservar el dorado para acentos; no competir con varios botones de igual prominencia.
- Usar texto oscuro sobre dorado y blanco sobre turquesa principal o petróleo. Evitar texto dorado claro sobre blanco y blanco sobre turquesa luminoso.
- El borde claro es decorativo. Los campos que dependan de un borde para identificarse deben usar `--color-control-border`.
- Subrayar los enlaces dentro de párrafos. No depender únicamente del color para comunicar interacción, error, selección o estado.
- El foco usa contorno de 3 px y separación de 3 px. Sobre superficies oscuras, aplicar `.surface-dark` al contenedor para usar foco blanco; verificarlo también en layouts con recortes u overflow.
- Para deshabilitados, mantener la etiqueta legible y añadir el estado semántico correspondiente. No usar sólo una reducción global de opacidad.
- Un footer petróleo con texto blanco es válido, pero no representa un tema oscuro completo. Si se añade modo oscuro, definir y verificar sus tokens por separado.

## Contraste comprobado

Razones calculadas con luminancia relativa sRGB para colores sólidos, sin transparencias. Umbral de referencia: 4.5:1 para texto normal y 3:1 para límites de controles. Estas comprobaciones de pares no certifican la accesibilidad de una página completa.

| Combinación                      | Primer plano | Fondo     | Contraste |
| -------------------------------- | ------------ | --------- | --------- |
| Texto principal / blanco         | `#172F35`    | `#FFFFFF` | 14.05:1   |
| Texto secundario / fondo         | `#52676B`    | `#F6F8F7` | 5.61:1    |
| Blanco / botón primario          | `#FFFFFF`    | `#087F8C` | 4.75:1    |
| Blanco / hover primario          | `#FFFFFF`    | `#066976` | 6.38:1    |
| Blanco / petróleo                | `#FFFFFF`    | `#064957` | 10.01:1   |
| Texto oscuro / dorado            | `#172F35`    | `#C99A3B` | 5.47:1    |
| Dorado oscuro / blanco           | `#795719`    | `#FFFFFF` | 6.58:1    |
| Enlace / fondo                   | `#066976`    | `#F6F8F7` | 5.98:1    |
| Texto principal / turquesa suave | `#172F35`    | `#E1F2F2` | 12.17:1   |
| Dorado oscuro / dorado suave     | `#795719`    | `#F6ECD5` | 5.60:1    |
| Borde de control / fondo         | `#748B8E`    | `#F6F8F7` | 3.38:1    |
| Éxito / blanco                   | `#2E6F46`    | `#FFFFFF` | 6.04:1    |
| Aviso / blanco                   | `#8A5D10`    | `#FFFFFF` | 5.75:1    |
| Error / blanco                   | `#B33A32`    | `#FFFFFF` | 5.89:1    |
| Información / blanco             | `#246A8A`    | `#FFFFFF` | 5.99:1    |

## Uso dentro del repositorio

Copiar esta carpeta a `/desing` (se conserva la ruta solicitada):

```text
desing/
  README.md      # reglas y combinaciones de referencia
  colors.css     # tokens y ejemplos de estados
  palette.png    # muestra visual
```

Importar `colors.css` desde la hoja global según el empaquetador del proyecto. Usar los tokens semánticos (`--color-primary`, `--color-text`, etc.) en los componentes; reservar los HEX para la definición de la paleta. Si se modifica un color, actualizar la guía y volver a calcular los contrastes afectados.

La muestra visual ilustra color y jerarquía; no define la estructura ni el contenido del sitio.
