# Centro de Ayuda Interactivo de SELEX

Monorepo del Centro de Ayuda Interactivo de SELEX: un buscador orientado a
intención, procedimientos, tutoriales, casos frecuentes, exploración visual
de SELEX (capturas + hotspots) y simulaciones interactivas — **no** una
digitalización literal de los manuales.

La especificación funcional/UX completa vive en
[`Estructura_SELEX_v2.md`](Estructura_SELEX_v2.md); la arquitectura técnica
en [`Arquitectura_Infraestructura_SELEX.md`](Arquitectura_Infraestructura_SELEX.md);
el comportamiento real de SELEX en
[`Manual_Administrativo_SELEX.md`](Manual_Administrativo_SELEX.md) y
[`Manual_Operativo_SELEX.md`](Manual_Operativo_SELEX.md). Ver
[`CLAUDE.md`](CLAUDE.md) para la jerarquía completa de fuentes y las
convenciones del proyecto.

## Arquitectura

```text
apps/web    Next.js (App Router) — frontend público del Centro de Ayuda
apps/cms    Payload CMS — administración editorial, API REST/GraphQL, sobre PostgreSQL

packages/ui                design system compartido (Tailwind + React)
packages/simulator-engine  máquinas XState reutilizables para el simulador
packages/search-client     cliente tipado para Meilisearch

docker-compose.yml   PostgreSQL + Meilisearch + MinIO (infraestructura local)
```

apps/web consume la API de Payload (apps/cms) y consulta Meilisearch
directamente desde el buscador. apps/cms reindexa cada `Contenido` en
Meilisearch al guardarse y guarda los medios (capturas, diagramas, videos)
en MinIO vía el plugin S3 de Payload.

## Modelo de conocimiento (apps/cms)

Además de `Users` y `Media` (reutilizadas tal cual), `apps/cms` implementa
el modelo de conocimiento del Centro de Ayuda como colecciones de Payload,
traducidas de la sección 15 de `Estructura_SELEX_v2.md`:

| Colección | Qué representa |
|---|---|
| `secciones` | Módulos reales de SELEX (Trámites, Documentación, etc.) |
| `pantallas` | Vistas/pantallas reales, agrupadas por sección |
| `contenidos` | Entidad central: respuesta rápida + tutorial + info ampliada en un único registro reutilizable |
| `hotspots` | Anotaciones sobre una captura, en coordenadas porcentuales (responsive) |
| `simulaciones` | Definición versionable de una práctica (estados/acciones/feedback/pistas) que `packages/simulator-engine` interpreta con XState |
| `relaciones` | Relación tipada entre dos `Contenido` (siguiente acción, requiere, relacionado, etc.) |
| `progreso-usuarios` | Log de interacciones por usuario ("continuar donde dejaste", sin gamificación) |

Decisiones de adaptación respecto del modelo conceptual (detalladas también
en `CLAUDE.md`):

- **Estado editorial / versión** → nativos vía `versions: { drafts: true }`
  de Payload en `secciones`, `pantallas`, `contenidos` y `simulaciones`, en
  vez de un campo `select` propio.
- **Ámbito de un `Contenido`** no se duplica como campo — se deriva de
  `Contenido.seccion.ambito`.
- **"Manual de origen"**, que el modelo conceptual repetía en Clasificación
  y en Trazabilidad, se consolidó en un único campo (`fuenteManual` +
  `seccionManual`, en la tab Trazabilidad).
- **Relaciones entre contenidos** viven solo en la colección `relaciones`
  (con `origen`/`destino`/`tipo`); `Contenido` expone campos `join` de solo
  lectura (`relacionesSalientes`, `relacionesEntrantes`) para verlas sin
  duplicarlas.
- **Pasos de un procedimiento**, **estados/acciones/pistas de una
  simulación** y **hotspots de una pantalla** son siempre arrays
  estructurados, nunca un bloque de texto único.
- Todo registro cargado por el seed queda marcado con `demo: true`
  (visible en la barra lateral del panel) para poder identificarlo y
  borrarlo sin tocar contenido editorial real.

### Primer caso real: "Caratular un trámite"

Hay un seed reproducible que carga un único caso completo, tomado
exclusivamente de la sección "Caratulación" de `Manual_Operativo_SELEX.md`
(más un contenido conceptual mínimo, "Circuito de un documento", para poder
demostrar relaciones): Sección → Pantalla → Contenido (con sus pasos) →
Relaciones → Simulación → Hotspots.

```bash
pnpm --filter @selex/cms seed         # carga (o actualiza) el caso de ejemplo — idempotente
pnpm --filter @selex/cms seed:reset   # borra solo los registros marcados demo: true
```

Requiere que Postgres esté arriba (`pnpm docker:up`) y `apps/cms/.env`
configurado. No modifica contenido editorial real: el reset filtra
estrictamente por `demo: true`.

### Buscador (integración inicial)

`Contenido` tiene un hook `afterChange`/`afterDelete` que sincroniza los
documentos **publicados** (`_status: 'published'`) al índice `contenido` de
Meilisearch (título, descripción, palabras clave, sinónimos, expresiones
naturales, preguntas frecuentes, tipo, sección). Todavía no hay ranking
configurado, detección de intención ni interfaz de búsqueda — eso es una
fase posterior.

## Requisitos

- Node.js ≥ 18.20.2 (probado con Node 22 LTS)
- pnpm (gestionado vía Corepack — ver abajo)
- Docker Desktop / Docker Engine + Docker Compose v2

## Versiones fijadas del stack

| Paquete | Versión |
|---|---|
| Next.js | 15.4.11 |
| React | 19.2.8 |
| TypeScript | ^5.9.3 |
| Tailwind CSS | v4 |
| TanStack Query | 5.101.4 |
| XState | 5.32.5 |
| Payload CMS | 3.88.0 |
| PostgreSQL | 17 (imagen `postgres:17-alpine`) |
| Meilisearch | v1.37 |
| MinIO | imagen oficial `minio/minio` |

Next.js se fijó en la línea 15.4.x (no 16.x) porque, a la fecha, Payload 3
solo soporta Next 16 contra builds canary; 15.4.11 es la combinación
estable soportada por `@payloadcms/next@3.88.0`.

## Instalación

```bash
corepack enable
corepack prepare pnpm@latest --activate
pnpm install
```

Si `pnpm install` se detiene pidiendo aprobar build scripts (`esbuild`,
`sharp`, `unrs-resolver`), ya están preaprobados en `pnpm-workspace.yaml`
(`allowBuilds`) — no debería volver a pedirlo.

## Variables de entorno

Copiar los `.env.example` a `.env`:

```bash
cp .env.example .env
cp apps/cms/.env.example apps/cms/.env
cp apps/web/.env.example apps/web/.env
```

- **`.env`** (raíz): credenciales de los contenedores Docker (Postgres,
  Meilisearch, MinIO). Estos mismos valores deben coincidir con los que usa
  `apps/cms/.env` para conectarse a esos servicios.
- **`apps/cms/.env`**: `DATABASE_URL`, `PAYLOAD_SECRET` (generar uno propio
  en local, no usar el de ejemplo en ningún entorno compartido), las
  variables `S3_*` para MinIO y `MEILISEARCH_HOST`/`MEILISEARCH_API_KEY`
  para la indexación de `Contenido`.
- **`apps/web/.env`**: `CMS_URL` y las credenciales de Meilisearch —
  ambas **server-only** (sin prefijo `NEXT_PUBLIC_`): el navegador nunca
  las recibe, ni siquiera dentro del bundle de JS. `MEILISEARCH_API_KEY`
  debe ser la "Default Search API Key" (permiso `search` únicamente), no
  la master key — Meilisearch la genera sola al arrancar con
  `MEILI_MASTER_KEY` seteada; se obtiene con
  `curl http://127.0.0.1:7700/keys -H "Authorization: Bearer <MEILI_MASTER_KEY>"`.

## Cómo iniciar el proyecto

```bash
# 1. Levantar la infraestructura (Postgres, Meilisearch, MinIO)
pnpm docker:up

# 2. Crear el bucket de medios en MinIO (una sola vez)
docker run --rm --network selex-ayuda_default --entrypoint sh minio/mc:latest \
  -c "mc alias set local http://minio:9000 <S3_ACCESS_KEY_ID> <S3_SECRET_ACCESS_KEY> && \
      mc mb -p local/selex-media && mc anonymous set download local/selex-media"

# 3. Levantar el CMS (http://localhost:3001/admin)
pnpm dev:cms

# 4. Levantar el frontend (http://localhost:3000)
pnpm dev:web
```

La primera vez que se abre `/admin` en `apps/cms`, Payload crea el schema
en PostgreSQL automáticamente y pide crear el primer usuario administrador.

## Cómo detenerlo

```bash
# Ctrl+C en las terminales de pnpm dev:cms / dev:web
pnpm docker:down          # detiene los contenedores (conserva los volúmenes)
docker compose down -v    # además borra los datos persistidos (Postgres/Meilisearch/MinIO)
```

## URLs locales

| Servicio | URL |
|---|---|
| Frontend (apps/web) | http://localhost:3000 |
| CMS / panel admin (apps/cms) | http://localhost:3001/admin |
| API REST de Payload | http://localhost:3001/api |
| API GraphQL de Payload | http://localhost:3001/api/graphql |
| PostgreSQL | localhost:5432 |
| Meilisearch | http://localhost:7700 |
| MinIO (API S3) | http://localhost:9000 |
| MinIO (consola web) | http://localhost:9001 |

## Comandos frecuentes

```bash
pnpm dev:web              # Next.js en modo desarrollo (puerto 3000)
pnpm dev:cms              # Payload en modo desarrollo (puerto 3001)
pnpm build                # build de producción de todos los paquetes/apps
pnpm lint                 # eslint en todos los paquetes/apps
pnpm --filter @selex/web exec tsc --noEmit   # type-check de apps/web
pnpm --filter @selex/cms exec tsc --noEmit   # type-check de apps/cms

pnpm docker:up             # levanta Postgres + Meilisearch + MinIO
pnpm docker:down           # detiene los contenedores
pnpm docker:logs           # sigue los logs de los contenedores

pnpm --filter @selex/cms payload generate:types      # regenera apps/cms/src/payload-types.ts
pnpm --filter @selex/cms payload generate:importmap  # regenera el importMap del panel admin

pnpm --filter @selex/cms seed         # carga el caso de ejemplo "Caratular un trámite"
pnpm --filter @selex/cms seed:reset   # borra solo los datos marcados demo: true
```

### Inspeccionar los datos

- **Panel de Payload:** http://localhost:3001/admin (crear el primer
  usuario la primera vez). Cada colección del modelo de conocimiento
  aparece en el Dashboard.
- **API REST:** por ejemplo,
  `curl "http://localhost:3001/api/contenidos?where[slug][equals]=caratular-un-tramite&depth=2"`
  devuelve el contenido con sus relaciones (`seccion`, `pantalla`,
  `hotspotsRelacionados`, `simulacionesRelacionadas`, `relacionesSalientes`)
  ya resueltas.
- **Postgres directo:**
  `docker compose exec postgres psql -U selex -d selex_cms -c "\dt"`.
- **Meilisearch:**
  `curl -H "Authorization: Bearer $MEILISEARCH_API_KEY" "http://localhost:7700/indexes/contenido/search" -d '{"q":"caratular"}'`.

## Estructura de carpetas

```text
Selex/
├── Manual_Administrativo_SELEX.md   # fuente: comportamiento administrativo real
├── Manual_Operativo_SELEX.md        # fuente: comportamiento operativo real
├── Estructura_SELEX_v2.md           # especificación funcional/UX del Centro de Ayuda
├── Arquitectura_Infraestructura_SELEX.md
├── CLAUDE.md                        # contexto persistente para Claude Code
│
├── apps/
│   ├── web/     # Next.js — frontend público
│   └── cms/     # Payload CMS — backend + panel de edición
│
├── packages/
│   ├── ui/                  # design system compartido
│   ├── simulator-engine/    # máquinas XState del simulador
│   └── search-client/       # cliente tipado para Meilisearch
│
├── docker-compose.yml
├── pnpm-workspace.yaml
└── package.json
```

## Primera experiencia pública (apps/web)

`apps/web` ya tiene un recorrido real de punta a punta contra datos vivos
de Payload y Meilisearch — nada hardcodeado:

```text
Home (¿Qué necesitás hacer?)
  → SearchBar (autocompletado contra Meilisearch)
  → /resultados?q=... (resultado más probable + alternativos)
  → /ayuda/[slug] (respuesta rápida, procedimiento, info ampliada, relaciones)
```

**Layout y Home** — header institucional pequeño (Inicio / Casos
frecuentes / Explorar SELEX / buscador), siguiendo la sección 3-4 de la
Estructura v2. La Home es data-driven: "Explorar SELEX" sale de la
colección `secciones`, "Casos frecuentes" sale de `contenidos` reales
(sin inventar casos si una categoría todavía no tiene contenido — se
muestra un estado vacío honesto), y las 3 sugerencias de búsqueda se
derivan de `expresionesNaturales`/`preguntasFrecuentes` del contenido
real. Los accesos rápidos (Trámites, Documentación, Pases y asignaciones,
Búsquedas, Analíticas, Administración) son la lista curada de la sección
4.C de la Estructura v2 — no es 1:1 con `secciones` ("Pases y
asignaciones" cruza dos módulos) — y degradan a una búsqueda por esa
palabra clave mientras no exista un explorador por sección. Administración
queda oculta hasta que exista autenticación real con rol.

**Cliente de Payload** (`apps/web/lib/payload/`) — capa tipada y
centralizada (`fetchContenidoBySlug`, `fetchSecciones`,
`fetchContenidosPorTipo`), con una excepción propia
(`PayloadFetchError`) para poder distinguir "servicio no disponible" de
"no existe" en la UI. Solo puede ver contenido publicado: `apps/cms`
tiene un control de acceso (`publishedOrLoggedIn`) que oculta los drafts
a cualquier request sin sesión — verificado manualmente forzando un
documento a `draft` y confirmando que desaparece tanto de la API como de
`/ayuda/[slug]` (404, no error interno).

**Búsqueda segura** — el navegador nunca habla con Meilisearch
directamente. `SearchBar` llama a `/api/search` (route handler de
`apps/web`), que es el único lugar con la API key de Meilisearch — y es
la "Default Search API Key" (permiso único: `search`), no la master key.
`packages/search-client` expone `searchContenidos()` tipado sobre el
índice `contenido`.

**Componentes** (`packages/ui`) — `SearchBar` (combobox accesible:
flechas/Enter/Escape, debounce + cancelación vía TanStack Query),
`SearchSuggestion`, `QuickAnswer`, `TutorialHeader`, `TutorialStep`,
`VerificationBlock`, `QuickActionCard`, `CommonCaseCard`, `AdvancedInfo`
(colapsable, `<details>` nativo), `RelatedAction`, `NextActions`,
`Breadcrumb`, `SourceReference`, `ContinueCard` (preparado, sin usar
todavía — no hay progreso real sin autenticación pública), y un
renderer propio de richText Lexical (`RichText`) para no traer el
paquete completo de edición al frontend público.

## Estado actual

Modelo de conocimiento + primera experiencia pública funcionando de
punta a punta contra datos reales, verificado visualmente (desktop/
tablet/mobile, navegación por teclado) y técnicamente (type-check, lint,
build de ambas apps, control de acceso a drafts).

Todavía **no** están implementados: el simulador visual
(`packages/simulator-engine` solo tiene el placeholder), el editor visual
de hotspots, los exploradores completos por sección con capturas, el
ranking/detección de intención avanzada del buscador, autenticación
pública real, y la carga del resto del contenido de los manuales (solo
existe el vertical slice de "Caratular un trámite"). Eso corresponde a
las siguientes etapas.
