# CLAUDE.md — Centro de Ayuda Interactivo de SELEX

Contexto persistente para trabajar en este repositorio. No repite el
contenido de los manuales ni de la especificación: los referencia.

## Qué es este proyecto

Un **Centro de Ayuda Interactivo de SELEX** — no una digitalización de los
manuales. La unidad de organización es la necesidad del usuario (buscador
por intención, casos frecuentes, exploración visual, tutoriales,
simulaciones), no el índice de un manual. Ver el resumen ejecutivo (sección
1) de `Estructura_SELEX_v2.md`.

SELEX en sí es un sistema de gestión documental/expedientes de una
administración pública (trámites, expedientes, firmas digitales/electrónicas,
circuitos de documentos, pases entre áreas). Este repo **no es SELEX**: es
la plataforma de ayuda que enseña a usarlo.

## Jerarquía de fuentes (root del repo, no se mueven ni se editan)

1. **`Manual_Administrativo_SELEX.md`** — fuente funcional del comportamiento
   *administrativo* real de SELEX (Gestión de Áreas, Gestión de Usuarios,
   Gestión de Procesos Administrativos).
2. **`Manual_Operativo_SELEX.md`** — fuente funcional del comportamiento
   *operativo* real de SELEX (Trámites, Documentación/firmas/sellos,
   Pases y Asignaciones, Búsquedas, Analíticas, Solicitantes).
3. **`Estructura_SELEX_v2.md`** — especificación funcional, informacional,
   UX/UI y pedagógica de **este** Centro de Ayuda. Define qué debe poder
   hacer la aplicación y cómo se organiza la experiencia. Es el documento
   de referencia para cualquier decisión de producto/UX.
4. **`Arquitectura_Infraestructura_SELEX.md`** — arquitectura técnica base.
   Usarla salvo incompatibilidad técnica objetiva, tecnología obsoleta o
   contradicción con la Estructura v2 — y en ese caso, explicar el problema
   antes de cambiar nada, no rediseñar en silencio.

Regla dura (sección 17.14 de la Estructura v2): **nunca inventar
comportamiento de SELEX** (procedimiento, estado, permiso, consecuencia) que
no esté en los manuales. Si algo no está confirmado, marcarlo como
`[VALIDAR CONTRA MANUAL]` en vez de asumirlo. Varios puntos de los manuales
ya están explícitamente señalados como "Pendiente de verificación" — no
resolverlos por inferencia propia.

## Arquitectura técnica

Monorepo pnpm. Ver `README.md` para instalación/comandos/versiones exactas.

- **`apps/web`** — Next.js 15.4 (App Router) + TypeScript + Tailwind v4 +
  TanStack Query + XState. Frontend público. Consume la API de Payload y
  Meilisearch directamente.
- **`apps/cms`** — Payload CMS 3.88 sobre PostgreSQL (adaptador
  `@payloadcms/db-postgres`), medios en MinIO vía `@payloadcms/storage-s3`.
  Panel de administración editorial. Corre en el puerto 3001 (apps/web usa
  el 3000).
- **`packages/ui`** — design system compartido (componentes catalogados en
  sección 16 de la Estructura v2: `QuickAnswer`, `TutorialStep`,
  `InteractiveScreenshot`, `SimulatorShell`, etc. — todavía no implementados).
- **`packages/simulator-engine`** — máquinas XState reutilizables para el
  simulador (sección 9 de la Estructura v2: un único motor con niveles de
  asistencia guiado/asistido/práctica libre, no tres motores separados).
- **`packages/search-client`** — cliente tipado para Meilisearch. No
  confundir con el módulo real de SELEX "Gestión de Búsquedas" (ver regla de
  nombres más abajo).

Next.js está fijado en la línea **15.4.x**, no 16.x: Payload 3 recién
soporta Next 16 contra builds canary, y la política del proyecto es evitar
beta/RC/canary salvo necesidad técnica imprescindible.

## Modelo de datos (aún no implementado)

La sección 15 de `Estructura_SELEX_v2.md` define la entidad `Contenido` (con
~10 grupos de campos: Identidad, Clasificación, Búsqueda, Capa rápida,
Procedimiento, Información ampliada, Multimedia, Interactividad, Relaciones,
Trazabilidad) más las entidades auxiliares `Sección`, `Pantalla`, `Hotspot`,
`Simulación`, `Relación`. Estas colecciones de Payload **todavía no
existen** — `apps/cms` solo tiene `Users` y `Media` (el mínimo del
scaffold). Implementarlas es la siguiente etapa, no parte de la base técnica
actual.

## Convenciones y reglas importantes

- **Nunca usar el mismo nombre para dos cosas distintas del sistema**
  (sección 17.15 / 2.5 de la Estructura v2): el buscador del sitio de ayuda
  no se llama "Buscar" a secas (SELEX ya tiene un módulo real "Gestión de
  Búsquedas"); una categoría de ayuda no se llama "Documentos" (existe
  "Gestión de Documentación"); "Administración" no es un bloque único (son
  tres módulos reales con roles distintos: Gestión de Áreas, Gestión de
  Usuarios, Gestión de Procesos Administrativos).
- Los nombres que usa la plataforma de ayuda deben **coincidir literalmente**
  con los nombres reales de pantallas/pestañas/botones de SELEX (ej.
  "Firmas pendientes", no "acciones pendientes").
- Revelado progresivo (sección 2.2): respuesta rápida → tutorial →
  información ampliada → simulación. Cada capa es opcional; nunca bloquear
  una respuesta simple detrás de una capa avanzada.
- Simulaciones solo donde aportan valor práctico real (sección 9.14) —
  no simular definiciones, botones únicos ni contenido puramente
  descriptivo.
- El simulador nunca usa datos reales ni se conecta a SELEX real (aviso
  obligatorio "ENTORNO DE PRÁCTICA").
- No trasladar el modelo completo de un LMS (sin puntajes, rachas, cursos
  obligatorios, porcentaje global de progreso — sección 17.11).
- No dupliques contenido: un mismo conocimiento se reutiliza en buscador,
  caso frecuente, tutorial, hotspot y explorador (sección 17.9).

## Reglas de trabajo en este repo

- No borrar ni modificar los 4 `.md` fuente de la raíz — son documentación
  fuente, no la interfaz de navegación de la app.
- No introducir versiones beta/RC/canary/nightly del stack salvo necesidad
  técnica imprescindible y explicada.
- Antes de correr `eslint .` o `tsc --noEmit` sueltos en `apps/cms`, tener en
  cuenta que el scaffold original (fetch de `payloadcms/payload` rama
  `main`) trae APIs más nuevas que la versión publicada 3.88.0 que se fijó
  acá (`generatePayloadViewport`, `createFolderField`/`createTagField`,
  `payload build` como comando CLI) — ya se corrigieron una vez; si se
  vuelve a hacer `pnpm dlx create-payload-app` o se actualiza Payload, hay
  que revalidar contra la versión de `@payloadcms/next`/`payload`
  efectivamente instalada, no contra el scaffold del template.
