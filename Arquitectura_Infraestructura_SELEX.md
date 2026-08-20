# Boceto de infraestructura — Centro de Ayuda SELEX

Este documento traduce los requerimientos funcionales de `Estructura_SELEX_v2.md` en una arquitectura técnica concreta: qué construir, con qué herramientas, y por qué. Es un boceto para discutir y ajustar antes de escribir la primera línea de código del proyecto.

---

## 1. Qué exige la Estructura v2 (y por qué determina el stack)

Antes de elegir herramientas conviene tener claro qué tipo de sistema es realmente esto, porque no es un sitio de documentación estático simple. La Estructura v2 pide seis cosas que condicionan directamente la arquitectura:

1. **Un modelo de contenido relacional, no páginas sueltas** (sección 15): una entidad `Contenido` con más de 30 campos agrupados en Identidad, Clasificación, Búsqueda, Capa rápida, Procedimiento, Información ampliada, Multimedia, Interactividad, Relaciones y Trazabilidad, más entidades auxiliares (`Sección`, `Pantalla`, `Hotspot`, `Simulación`, `Relación`) que forman una red semántica. Esto pide una base de datos relacional y un modelo de datos serio, no archivos Markdown sueltos sin estructura.
2. **Un buscador que resuelve intención, no texto** (sección 5): sinónimos editoriales por contenido, normalización de variantes, detección de intención, ranking configurable, selector ante ambigüedad, registro de búsquedas sin resultado. Esto pide un motor de búsqueda de verdad, no un `Ctrl+F` sobre el contenido.
3. **Un simulador con estados, transiciones, feedback y pistas escalonadas** (sección 9): cada simulación es literalmente una máquina de estados (escenario → estado inicial → acciones → transición → feedback → estado nuevo). Esto pide un motor de estados en el frontend, alimentado por definiciones de escenario versionables.
4. **Capturas interactivas con hotspots posicionados** (sección 8 y componente `InteractiveScreenshot`): imágenes con coordenadas de hotspot, texto asociado y comportamiento responsive. Esto pide almacenamiento de medios y un editor de coordenadas (aunque sea simple) para quien cargue contenido.
5. **Progreso liviano por usuario** ("continuar donde dejaste", sección 12): esto exige *algún* tipo de identidad de usuario persistente, aunque sea mínima. No hace falta un sistema de cuentas complejo, pero sí backend con estado.
6. **Mantenimiento editorial continuo** (sección 15, campo "Trazabilidad": responsable editorial, fecha de validación, requiere revisión; sección 18 habla de ajustar cantidades "luego del relevamiento"): esto es un sistema que se va a seguir cargando y corrigiendo contenido después del lanzamiento, probablemente por personas que no van a tocar código. Eso pide una interfaz de edición, no solo un repositorio de archivos.

Estos seis puntos son los que justifican cada elección de abajo. Ninguna es antojadiza.

---

## 2. Stack recomendado

### Frontend — React con Next.js

* **Next.js (App Router) + TypeScript.** React solo no alcanza para un sitio con SEO/carga inicial rápida en decenas de tutoriales y exploradores; Next.js da renderizado en servidor para el contenido (rápido, indexable) y sigue siendo React puro para todo lo interactivo (buscador, simulador, hotspots).
* **Tailwind CSS** para los componentes reutilizables que ya están catalogados en la sección 16 (`QuickAnswer`, `TutorialStep`, `InteractiveScreenshot`, `SimulatorShell`, `CommonCaseCard`, etc.) — permite mantener consistencia visual entre ~20 componentes sin escribir CSS a mano por cada uno.
* **TanStack Query (React Query)** para pedir contenido, resultados de búsqueda y progreso al backend, con cache automático (importante porque un mismo `Contenido` se reutiliza en buscador, tutorial, hotspot y caso frecuente simultáneamente — sección 1).
* **XState** para el `SimulatorShell`: cada simulación (sección 9.2) es exactamente una máquina de estados — estado inicial, acciones posibles, transición, feedback, condición de finalización. XState modela esto de forma directa y permite definir modo guiado / asistido / práctica libre (sección 9.15) como variantes de la misma máquina en lugar de tres motores distintos, que es literalmente la recomendación de la sección 9.15.

### Backend y contenido — CMS headless

Esta es la decisión más importante del boceto, porque de ella depende quién y cómo va a cargar contenido después del lanzamiento.

**Recomendación: Payload CMS** (Node.js + TypeScript, autohospedable, sobre PostgreSQL).

Por qué encaja particularmente bien con esta Estructura v2:

* El modelo de la sección 15 se traduce casi 1:1 en colecciones de Payload (`Contenido`, `Seccion`, `Pantalla`, `Hotspot`, `Simulacion`, `Relacion`), con validación de tipos y relaciones nativas entre colecciones.
* Genera automáticamente API REST y GraphQL — el frontend Next.js consume esa API sin escribir un backend propio desde cero.
* Trae panel de administración en React ya construido, editable con componentes custom — esto importa porque hay dos piezas que **no** son un CMS genérico: el editor de posición de hotspots (coordenadas sobre una imagen) y el editor de escenarios de simulación. Payload permite construir esos dos como "custom fields" del panel sin salir del ecosistema.
* Tiene control de versiones/borradores y control de acceso por rol incorporado, que cubre directamente los campos "versión", "estado editorial", "responsable editorial" y "requiere revisión" de la Trazabilidad (sección 15) sin tener que modelarlos a mano.
* Queda 100% autohospedable — importante si la institución tiene requisitos de que los datos no salgan de su infraestructura (ver sección 6, "decisiones abiertas").

**Alternativas consideradas:**

| Opción | Cuándo tendría sentido en vez de Payload |
|---|---|
| **Strapi** | Ecosistema más grande y maduro, buena alternativa si preferís algo con más plugins de terceros ya hechos. Panel de administración algo menos flexible para campos totalmente custom (hotspots, escenarios de simulación) que Payload. |
| **Enfoque sin CMS (Markdown/MDX + Contentlayer, todo versionado en Git)** | Tiene sentido solo si **el equipo que va a cargar contenido es 100% técnico** y está cómodo editando archivos y haciendo pull requests. Es más simple de operar (no hay backend con base de datos que mantener) pero pierde: panel visual para no-técnicos, editor de hotspots, control de versiones editorial fuera de Git, y progreso de usuario (que igual necesitaría un servicio aparte). Lo dejo como opción válida si el equipo editorial es chico y técnico — es la alternativa "barata" a tener en cuenta. |

Mi recomendación por defecto es Payload, salvo que confirmes que quien va a cargar y mantener el contenido del día a día sabe programar y prefiere trabajar directamente en el repositorio.

### Base de datos — PostgreSQL

Relacional, porque el modelo de la Estructura v2 *es* relacional: `Relación` conecta contenidos entre sí, `Pantalla` pertenece a `Sección` y contiene `Hotspot`s, `Simulación` referencia `Contenido`. Payload usa Postgres de forma nativa.

### Buscador — Meilisearch

El buscador de la sección 5 no es una búsqueda de texto simple: pide normalización de variantes (5.2), diccionario de sinónimos editorial por contenido (5.3), ranking configurable con múltiples factores (5.5), sugerencias ante ambigüedad (5.7) y registro de búsquedas sin resultado (5.8). Meilisearch cubre esto de fábrica: tolera errores de tipeo, soporta sinónimos configurables por término, permite boosting/ranking custom, y es liviano de autohospedar (a diferencia de Elasticsearch, que sería sobredimensionado para el volumen de contenido del MVP: 20-30 tutoriales, 15-20 casos frecuentes). Se sincroniza con Payload vía un hook simple: cada vez que se crea/edita un `Contenido`, se reindexá en Meilisearch.

*Alternativa equivalente: Typesense — misma categoría de herramienta, elegí Meilisearch por ser algo más simple de operar en autohospedaje, pero cualquiera de las dos resuelve el requerimiento.*

### Almacenamiento de medios

Capturas, diagramas y videos (sección 15, "Multimedia") van a un storage compatible con S3 — puede ser AWS S3 si la institución ya usa AWS, o **MinIO autohospedado** si todo tiene que quedarse en infraestructura propia. Payload tiene un plugin oficial para esto, así que el CMS sigue siendo el único lugar donde se cargan capturas (con su hotspot ya asociado).

### Autenticación

Lo único que realmente necesita identidad de usuario en el MVP es "continuar donde dejaste" (sección 12) y, más adelante, personalización por rol (Fase 2, sección 18). Para el MVP alcanza con un login liviano (email/contraseña o enlace mágico) que Payload ya trae incorporado — no hace falta contra SSO institucional desde el día uno. Si más adelante la organización quiere que el Centro de Ayuda reconozca el rol real del usuario en SELEX (Gestor de expedientes, Autoridad de área, etc., como sugiere la sección 18 "Fase 2"), ese login liviano se reemplaza por integración SSO (SAML/OIDC contra el proveedor de identidad que use la institución) sin tener que tocar el modelo de contenido, porque el campo "rol aplicable" ya está en el modelo desde la sección 15.

---

## 3. De la Estructura v2 a componentes de infraestructura

| Requerimiento de Estructura v2 | Sección | Solución técnica |
|---|---|---|
| Entidad `Contenido` con ~10 grupos de campos | 15 | Colección `contenido` en Payload/Postgres |
| `Sección`, `Pantalla`, `Hotspot`, `Simulación`, `Relación` | 15 | Colecciones relacionadas en Payload |
| Buscador por intención, sinónimos, ranking | 5 | Meilisearch indexado desde Payload |
| Selector ante ambigüedad ("¿Qué necesitás hacer?") | 5.7 | Lógica de frontend sobre resultados de Meilisearch agrupados por tipo |
| Registro de búsquedas sin resultado | 5.8 | Tabla `busquedas_sin_respuesta` (o colección Payload) alimentada desde la API de búsqueda |
| `InteractiveScreenshot` + hotspots | 8, 16 | Componente React + storage S3/MinIO + campo de coordenadas en colección `hotspot` |
| Simulador con estados/transiciones/pistas | 9 | Máquinas XState en frontend, alimentadas por colección `simulacion` (escenario en JSON) |
| Progreso ("continuar donde dejaste") | 12 | Colección/tabla `progreso_usuario` + login liviano |
| Contenido condicionado por rol (Fase 2) | 18 | Campo "rol aplicable" ya en el modelo (sección 15) + evolución a SSO |
| Analítica de abandono, hotspots más consultados (Fase 3) | 18 | Eventos a una tabla propia o integración con analítica (ver sección 5 de este documento) |

---

## 4. Arquitectura general

```text
                         ┌─────────────────────────┐
                         │        Usuario          │
                         └────────────┬─────────────┘
                                      │
                             (navegador, React)
                                      │
                         ┌────────────▼─────────────┐
                         │   Next.js (frontend)      │
                         │  - Home / Resolver /      │
                         │    Aprender / Explorar    │
                         │  - SearchBar, QuickAnswer │
                         │  - SimulatorShell (XState)│
                         │  - InteractiveScreenshot  │
                         └──────┬─────────────┬──────┘
                                │             │
                    API REST/GraphQL     Búsqueda directa
                                │             │
                    ┌───────────▼───┐   ┌─────▼──────────┐
                    │  Payload CMS   │   │   Meilisearch   │
                    │  (Node.js)     │◄──┤ (índice de      │
                    │  - Colecciones │  sync  contenido)   │
                    │  - Panel admin │   └─────────────────┘
                    │  - Auth        │
                    └───────┬────────┘
                            │
                 ┌──────────┼───────────┐
                 │                      │
         ┌───────▼──────┐      ┌────────▼────────┐
         │  PostgreSQL   │      │  S3 / MinIO      │
         │  (contenido,  │      │  (capturas,      │
         │  progreso,    │      │   diagramas,     │
         │  relaciones)  │      │   videos)        │
         └───────────────┘      └─────────────────┘
```

---

## 5. Estructura de carpetas propuesta (monorepo)

```text
selex-ayuda/
├── apps/
│   ├── web/                 # Next.js — frontend público
│   │   ├── app/
│   │   │   ├── (resolver)/
│   │   │   ├── (aprender)/
│   │   │   ├── (explorar)/
│   │   │   └── practicar/[simulacionId]/
│   │   └── components/      # SearchBar, QuickAnswer, TutorialStep, etc.
│   └── cms/                  # Payload — backend + panel de edición
│       ├── collections/
│       │   ├── Contenido.ts
│       │   ├── Seccion.ts
│       │   ├── Pantalla.ts
│       │   ├── Hotspot.ts
│       │   ├── Simulacion.ts
│       │   ├── Relacion.ts
│       │   └── ProgresoUsuario.ts
│       └── fields/           # campos custom: editor de hotspots, editor de escenario
├── packages/
│   ├── ui/                   # componentes compartidos (design system Tailwind)
│   ├── simulator-engine/     # máquinas XState reutilizables
│   └── search-client/        # cliente tipado para Meilisearch
├── docker-compose.yml         # Postgres + Meilisearch + MinIO + cms + web (entorno local)
└── docs/
    └── Estructura_SELEX_v2.md
```

---

## 6. Simulador y buscador — cómo se arman en la práctica

**Simulador:** cada `Simulación` en Payload guarda su definición como JSON con `estado_inicial`, `estados`, `acciones` (cada una con `desde`, `hacia`, `feedback`, `tipo` de error si corresponde) y `pistas` escalonadas. El frontend carga ese JSON y construye una máquina XState en tiempo de ejecución. Esto permite que una editora de contenido (no necesariamente programadora, con un editor visual simple a construir sobre el custom field de Payload) arme un nuevo escenario sin que un desarrollador tenga que tocar código — cumple el objetivo de la sección 18 de poder "expandir según métricas" en Fase 2 sin fricción.

**Buscador:** cada vez que se guarda un `Contenido` en Payload, un hook `afterChange` reindexá ese documento en Meilisearch con sus campos de Identidad + Búsqueda (palabras clave, sinónimos, expresiones naturales, preguntas frecuentes). El frontend consulta Meilisearch directamente desde el `SearchBar`, agrupa resultados por tipo de contenido para armar el selector de intención cuando hay ambigüedad (5.7), y registra cualquier consulta sin resultados aceptables en una colección aparte para alimentar el backlog editorial (5.8).

---

## 7. Entorno local

Todo el stack (Postgres, Meilisearch, MinIO, Payload, Next.js) se levanta con un único `docker-compose.yml`, para que el entorno de desarrollo sea idéntico al de producción y cualquiera que se sume al proyecto lo tenga andando con un solo comando.

---

## 8. Roadmap de infraestructura (alineado a la sección 18 de la Estructura v2)

**MVP**
Next.js + Payload + Postgres + Meilisearch + storage de medios + login liviano + XState con modos guiado/asistido + 2-3 simulaciones + colecciones básicas cargadas con el contenido prioritario (20-30 respuestas/tutoriales, 15-20 casos frecuentes, 3-5 exploradores).

**Fase 2**
Mejoras de ranking/semántica en el buscador, tablero de analítica de búsquedas sin respuesta, más simulaciones, personalización por rol (activar el campo "rol aplicable" contra login real), posible integración SSO institucional.

**Fase 3**
Asistente contextual sobre la misma base documental (probablemente RAG sobre el contenido de las colecciones de Payload), simulaciones libres, analítica avanzada de abandono y hotspots más consultados.

---

## 9. Decisiones abiertas (necesito tu confirmación antes de scaffolding)

1. **Hosting:** ¿la institución exige que todo quede en infraestructura propia/on-prem (lo cual inclina a MinIO + servidor propio con Docker), o hay flexibilidad para usar un proveedor cloud (Railway, Render, AWS, DigitalOcean)?
2. **Quién carga contenido:** ¿la persona/equipo que va a mantener el contenido día a día sabe programar? Si la respuesta es "no" o "no siempre", Payload con su panel de administración es claramente mejor que un enfoque basado en archivos Markdown en el repositorio.
3. **Autenticación:** ¿alcanza con un login propio simple (email/contraseña) para trackear progreso, o hace falta integrarlo contra el sistema de identidad que ya usa SELEX/la institución desde el arranque?
4. **Dominio/despliegue existente:** ¿ya tenés un dominio, servidor o cuenta cloud reservada para este proyecto, o arrancamos de cero?

Con esas respuestas puedo dejar el repositorio inicial (monorepo, Docker Compose, colecciones de Payload ya modeladas según la sección 15) andando en tu carpeta `/Users/alesio/Desktop/Selex`.
