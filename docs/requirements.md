# Proyecto Engaro — Especificación de requisitos

| Campo | Valor |
| --- | --- |
| Producto | Sitio web oficial del equipo de running Engaro |
| Ubicación | Calkiní, Campeche, México |
| Versión | 0.1 |
| Estado | Borrador para validación |

## 1. Propósito y alcance

Engaro necesita un sitio web dinámico para difundir la identidad del equipo, dar visibilidad a sus atletas y sus logros, informar a la comunidad sobre actividades y entrenamientos, atraer nuevos integrantes y reconocer a sus patrocinadores y colaboradores. El equipo debe poder actualizar la información y las imágenes desde un panel de administración, sin modificar el código ni volver a desplegar el sitio por cada cambio editorial.

El sitio tendrá una parte pública de consulta y un panel privado de administración. La parte pública abarca el inicio, la información del equipo, los perfiles de atletas, los resultados, las noticias, el calendario, la galería, los patrocinadores y el proceso de solicitud de ingreso. El alcance incluye recibir y revisar solicitudes de ingreso al equipo. La inscripción a competencias se realiza en el sitio del organizador cuando este proporciona un enlace.

## 2. Actores

| Actor | Qué puede hacer |
| --- | --- |
| Visitante | Consultar contenido publicado, filtrar resultados y abrir enlaces públicos de contacto, patrocinio o inscripción. |
| Aspirante | Consultar los requisitos de ingreso, responder la prueba breve y enviar sus datos de contacto. |
| Administrador | Iniciar sesión y gestionar los módulos permitidos. Las acciones sobre cuentas y permisos requieren autorización específica. |

## 3. Requisitos funcionales

### RF-01. Página de inicio

**Requisito.** La portada debe mostrar el nombre, el logotipo, la identidad visual y una introducción breve del equipo, junto con una foto principal o un video. Debe dar acceso a las secciones principales y destacar noticias y eventos recientes, próximas actividades y competencias, resultados o logros relevantes, y patrocinadores y colaboradores.

**Aceptación.** Los enlaces conducen a las secciones o fichas correspondientes. Las noticias, eventos, resultados y patrocinadores que aparecen en la portada están publicados. Si un bloque carece de contenido, la portada conserva su navegación y presentación sin enlaces vacíos.

### RF-02. Información del equipo

**Requisito.** El sitio debe publicar la historia, la filosofía y los valores de Engaro, el perfil de su entrenador y los datos de contacto y ubicación. El administrador debe poder editar estos contenidos desde el panel.

**Aceptación.** Al publicar un cambio de contacto o del perfil del entrenador, el contenido actualizado aparece en el sitio público. Los canales publicados se pueden consultar sin iniciar sesión.

### RF-03. Directorio de atletas

**Requisito.** El directorio debe mostrar el nombre y la fotografía de cada atleta publicado, enlazar a su perfil y permitir filtrar por especialidad y categoría. El perfil debe presentar su trayectoria, experiencia, marcas personales, competencias destacadas y logros cuando exista información. El administrador debe poder crear, editar, publicar y retirar perfiles.

| Dato del perfil | Tratamiento propuesto |
| --- | --- |
| Nombre, fotografía, especialidad y categoría | Datos de presentación. La publicación de la fotografía requiere autorización. |
| Biografía y experiencia deportiva | Opcionales. Se muestran cuando están disponibles. |
| Fecha de ingreso al equipo | Opcional. Su visibilidad pública queda pendiente de validación. |
| Fecha de nacimiento | Opcional y privada si el equipo confirma que necesita recabarla. La categoría pública se gestiona como un dato independiente. |
| Marcas personales, competencias y logros | Se muestran cuando están registrados y aprobados para publicación. |

**Aceptación.** Al aplicar un filtro, el directorio muestra los perfiles publicados que coinciden o un mensaje de lista vacía. Un perfil retirado deja de aparecer en el directorio y su enlace público deja de mostrar sus datos. El tratamiento de sus resultados históricos queda sujeto a la decisión P-05.

### RF-04. Resultados y estadísticas deportivas

**Requisito.** El administrador debe poder registrar y publicar resultados asociados a atletas. Cada resultado debe incluir atleta, nombre de la competencia, fecha, distancia y tiempo registrado. Las posiciones general y por categoría se incorporan cuando están disponibles. El público debe poder consultar el historial por atleta, ver sus marcas personales y filtrar el listado por atleta, distancia y temporada.

**Aceptación.** Un resultado publicado aparece en el listado y en el historial público de su atleta cuando el perfil está publicado. Si el resultado carece de posiciones, se muestran los demás datos sin asignarle una posición. Los filtros aplicados en conjunto devuelven únicamente resultados que cumplen todos los criterios. La distancia y el tiempo se muestran con unidades identificables. La temporada se gestionará según P-03 y las marcas personales según P-04.

### RF-05. Noticias y publicaciones

**Requisito.** El sitio debe ofrecer un listado de noticias y una página por publicación. El equipo podrá publicar novedades, crónicas de competencias, avisos de entrenamiento y actividades. El administrador debe poder crear, editar, publicar y retirar publicaciones. Cada noticia debe tener título, contenido y fecha de publicación, con una imagen de portada opcional.

**Aceptación.** Una noticia publicada aparece en el listado y puede abrirse desde una URL propia. El listado ordena por fecha de publicación, con las noticias más recientes primero. Un borrador o una noticia retirada deja su contenido fuera de las vistas públicas, incluida su URL directa.

### RF-06. Calendario de eventos y competencias

**Requisito.** El sitio debe distinguir próximos eventos de eventos pasados y ofrecer una ficha por evento. El administrador debe poder gestionar su nombre, descripción, fecha, hora, lugar, atletas participantes y enlace externo de inscripción cuando corresponda. El calendario puede incluir competencias, entrenamientos y otras actividades del equipo.

**Aceptación.** Al publicar un evento, aparece en el listado correspondiente según su fecha y hora locales y su ficha muestra la información registrada. Los participantes se muestran mediante sus perfiles publicados cuando se ha autorizado su difusión. El enlace de inscripción se muestra únicamente cuando se registra uno válido.

### RF-07. Galería multimedia

**Requisito.** El sitio debe publicar fotos del equipo y videos de competencias y entrenamientos. El administrador debe poder actualizar los recursos multimedia, organizarlos por evento o temporada y relacionar una fotografía con uno o más atletas o eventos. La galería debe permitir abrir fotografías ampliadas.

**Aceptación.** El administrador puede incorporar y sustituir una imagen desde el panel y comprobar que la versión publicada aparece en la galería. El visitante puede abrir y cerrar la vista ampliada con teclado y controles táctiles. Los recursos publicados se muestran bajo sus asociaciones registradas. El alojamiento de videos se define en P-07.

### RF-08. Patrocinadores y colaboradores

**Requisito.** El sitio debe mostrar los patrocinadores y colaboradores, con su nombre, logotipo, descripción y enlace a su sitio web o red social si existe. El administrador debe poder registrar y actualizar sus fichas, asignarles un nivel de colaboración y controlar su publicación.

**Aceptación.** El visitante puede identificar el nivel de colaboración de cada ficha publicada. Los cambios publicados de logotipo, descripción o enlace se reflejan en el sitio. Los enlaces llevan al destino registrado.

### RF-09. Solicitudes de ingreso

**Requisito.** El sitio debe explicar cómo integrarse al equipo, los requisitos de ingreso y los horarios y lugares de entrenamiento. El aspirante debe poder presentar una solicitud mediante una prueba breve y proporcionar su nombre y al menos un medio de contacto, conforme a los campos acordados en P-06. El administrador debe poder consultar las respuestas y dar seguimiento a cada solicitud desde el panel privado.

**Aceptación.** El formulario identifica los campos obligatorios, muestra el aviso de privacidad antes del envío, señala los errores y confirma la recepción cuando la solicitud se registra correctamente. El administrador autorizado puede abrir la solicitud, consultar su contacto y actualizar su estado. La confirmación informa que la solicitud fue recibida. La decisión de ingreso corresponde al equipo.

### RF-10. Panel de administración

**Requisito.** El panel debe permitir iniciar y cerrar sesión y gestionar la información institucional, los atletas, los resultados, las noticias, los eventos, el contenido multimedia, los patrocinadores y las solicitudes de ingreso. Debe permitir administrar cuentas y permisos conforme a los accesos asignados, y ofrecer estadísticas generales del sitio según P-08.

**Aceptación.** Una persona sin sesión carece de acceso a las vistas privadas y a los datos que las alimentan. Una cuenta autenticada únicamente puede ejecutar las acciones que tiene autorizadas. Cerrar sesión impide que esa sesión siga consultando el panel. Cada módulo ofrece sus acciones desde el panel y muestra confirmación al guardar o un mensaje que indica cómo corregir los datos ingresados. Las estadísticas pueden consultarse con el permiso correspondiente.

## 4. Reglas transversales de contenido y datos

| ID | Regla |
| --- | --- |
| RN-01 | Las fichas editoriales y los recursos multimedia admiten contenido en borrador, publicado o retirado. La consulta pública muestra solo contenido publicado y respeta los permisos de difusión. Los estados concretos del flujo editorial quedan sujetos a P-02. |
| RN-02 | Antes de publicar, el sistema valida los campos requeridos del tipo de contenido y los vínculos necesarios. Al retirar un elemento vinculado, las vistas públicas dejan de mostrar enlaces a elementos que ya carecen de una página visible. |
| RN-03 | Los datos de contacto y las respuestas de aspirantes se consultan solo en el panel y con el permiso correspondiente. La publicación de nombres, perfiles, fotos o videos de atletas se sujeta a la autorización acordada por el equipo. El flujo de autorización y el tratamiento de datos quedan sujetos a P-09. |
| RN-04 | El sitio se presenta en español de México. Las fechas y horas de los eventos se muestran en la hora local de Calkiní. |

## 5. Requisitos no funcionales

Los umbrales marcados como propuestos se confirman antes de usarlos como criterios contractuales de entrega.

| ID | Requisito | Verificación de aceptación |
| --- | --- | --- |
| RNF-01 | Diseño adaptable | Verificar navegación, fichas, galería, formularios y panel en móvil, tableta y escritorio. Anchos de referencia propuestos de 360, 768 y 1440 px. Revisar lectura, controles accesibles y ausencia de desbordes horizontales en las páginas. |
| RNF-02 | Rendimiento | Servir imágenes ajustadas al tamaño de presentación y priorizar la carga del contenido inicial. Medir portada, noticia y galería con contenido representativo en un perfil móvil acordado. Meta propuesta de LCP de hasta 2.5 s para la portada en ese perfil. |
| RNF-03 | Seguridad | Usar HTTPS en producción, validar entradas en el servidor y aplicar autenticación y permisos en cada operación privada. Verificar intentos de acceso sin sesión, con permisos insuficientes y después de cerrar sesión. |
| RNF-04 | Usabilidad | Verificar que un visitante pueda localizar una noticia, el próximo evento y los requisitos de ingreso, y que un administrador pueda publicar una noticia y sustituir su imagen desde el panel. |
| RNF-05 | Disponibilidad | Mantener el sitio público operativo en el entorno contratado. Acordar con el equipo el objetivo de disponibilidad, la cobertura de monitoreo, las copias de respaldo y la responsabilidad de recuperación según P-10. |
| RNF-06 | SEO | Dar a cada página pública de detalle una URL propia, un título descriptivo y metadatos. Verificar que las páginas públicas destinadas a indexación sean rastreables y que el panel y los borradores estén protegidos del acceso público. |
| RNF-07 | Accesibilidad | Objetivo propuesto de WCAG 2.2 nivel AA. Verificar recorridos principales con teclado, foco visible, contraste, textos alternativos para imágenes informativas, etiquetas de formulario y mensajes de error identificables. |
| RNF-08 | Mantenibilidad | Entregar instrucciones de configuración, ejecución y despliegue, junto con instrucciones para las tareas de edición habituales. Verificar que otro responsable pueda seguirlas y actualizar contenido desde el panel. |
| RNF-09 | Compatibilidad | Verificar las tareas principales en las versiones estables de Chrome, Edge, Firefox y Safari vigentes al momento de la entrega, incluidas Chrome en Android y Safari en iOS. Matriz propuesta para validación. |
| RNF-10 | Privacidad | Comprobar que los contactos y las respuestas de aspirantes estén protegidos y fuera de las respuestas públicas. Mostrar el aviso de privacidad en la solicitud e incorporar el procedimiento acordado para autorización, retención y eliminación de datos y medios. |

## 6. Decisiones pendientes de validación

| ID | Decisión | Propuesta o información requerida |
| --- | --- | --- |
| P-01 | Alcance de la primera entrega | Confirmar qué módulos deben estar disponibles al lanzamiento y qué contenido inicial entregará el equipo para cada módulo. |
| P-02 | Gestión editorial y permisos | Validar el flujo borrador, publicado y retirado. Confirmar quién administrará usuarios, quién podrá editar y publicar contenido, quién revisará solicitudes y cómo se destacarán contenidos en portada. |
| P-03 | Temporadas y clasificación deportiva | Definir los límites de temporada y los catálogos iniciales de distancias, especialidades y categorías. Usar el año calendario como temporada inicial si coincide con la operación del equipo. |
| P-04 | Marcas personales | Confirmar si el equipo registrará marcas de forma manual, si se calcularán a partir de resultados publicados o si se combinarán ambos orígenes. Acordar qué resultados son comparables antes de calcular récords. |
| P-05 | Retiro de perfiles | Definir qué resultados históricos permanecen públicos cuando un atleta deja el equipo o cuando su perfil se retira, de acuerdo con la autorización aplicable. |
| P-06 | Prueba breve y revisión de solicitudes | Acordar preguntas, campos obligatorios, responsables y reglas de revisión. Propuesta inicial de seguimiento con los estados recibida, en revisión y cerrada. |
| P-07 | Archivos e imágenes | Confirmar formatos, tamaños y volumen esperados de fotos. Elegir si los videos se subirán directamente o se incorporarán desde un servicio externo. |
| P-08 | Estadísticas del panel | Empezar con conteos de atletas publicados, noticias publicadas, próximos eventos y solicitudes por estado. Confirmar indicadores y si se requiere también analítica de visitas. |
| P-09 | Datos personales y autorizaciones | Confirmar qué datos recabar, qué datos del perfil publicar, cómo obtener autorización para difundir imágenes, cómo tratar los perfiles de menores si aplica, y qué plazos de conservación y eliminación tendrá el equipo. |
| P-10 | Operación y metas de calidad | Acordar el responsable del dominio, el alojamiento, las renovaciones, el monitoreo y la recuperación. Confirmar los umbrales de rendimiento, disponibilidad y accesibilidad, y la matriz de compatibilidad. |
