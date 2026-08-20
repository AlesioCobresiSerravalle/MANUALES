# 1. RESUMEN EJECUTIVO

La plataforma recomendada no debe construirse como una digitalización de los manuales Administrativo y Operativo, sino como un **Centro de Ayuda Interactivo de SELEX** cuya unidad principal de organización sea la **necesidad del usuario**.

El usuario no debería tener que saber:

* en qué manual aparece una función;
* en qué capítulo está documentada;
* cómo se denomina técnicamente;
* si corresponde al ámbito operativo o administrativo.

Debería poder entrar pensando:

> "Tengo algo para firmar y no sé dónde está."

o:

> "Quiero entender cómo funciona el circuito de firmas de un documento."

y recibir una respuesta adecuada a esa intención.

La arquitectura se basará en cuatro puertas principales:

1. **Buscar:** resolver una pregunta concreta.
2. **Casos frecuentes:** encontrar operaciones habituales o problemas conocidos.
3. **Explorar SELEX:** comprender módulos, pantallas y elementos de interfaz.
4. **Aprender mediante tutoriales y práctica:** dominar procesos cuando se necesita mayor profundidad.

La filosofía general será:

> **SOLUCIÓN PRIMERO — PROFUNDIDAD BAJO DEMANDA.**

La plataforma ofrecerá progresivamente:

```text
Respuesta inmediata
        ↓
Procedimiento
        ↓
Explicación ampliada
        ↓
Exploración / diagnóstico
        ↓
Práctica mediante simulación
```

No todos los usuarios recorrerán todos los niveles.

Un usuario con una necesidad inmediata debería poder detenerse después de la respuesta rápida.

Un usuario que está aprendiendo podrá continuar hacia el tutorial.

Un usuario que desea dominar un módulo completo podrá acceder al explorador y posteriormente practicar mediante simulaciones.

La principal diferencia respecto de un manual tradicional será que **el conocimiento no estará organizado exclusivamente como páginas**, sino como una red de objetos relacionados:

* acciones;
* procedimientos;
* pantallas;
* conceptos;
* problemas;
* estados;
* simulaciones;
* relaciones entre acciones.

Por ejemplo, el conocimiento correspondiente a **Guardar un documento editable** puede tener una única fuente de contenido y ser reutilizado simultáneamente por:

* el buscador;
* Casos Frecuentes;
* un tutorial;
* un hotspot;
* el explorador de Trámites (solapa Documentos editables);
* una simulación;
* una respuesta a un problema relacionado.

Esto evita duplicación y facilita el mantenimiento.

La plataforma no debe mostrar simultáneamente buscador, tutorial, hotspots, simulador, diagnóstico, progreso y documentación avanzada en cada pantalla. La arquitectura deberá utilizar **revelado progresivo**: cada herramienta aparecerá solo cuando corresponda a la necesidad actual.

Como referencia pedagógica, Open edX organiza el aprendizaje en unidades jerárquicas y permite reanudar desde la última unidad completada, mientras Moodle permite recorridos ramificados en los que la respuesta del usuario determina qué contenido aparece después. Estos patrones son útiles para SELEX, pero deben adaptarse a una herramienta de soporte: el progreso y la ramificación serán opcionales, no requisitos de un curso formal. ([Open edX Documentation][1])

> **Nota de esta revisión:** esta versión incorpora los ajustes de terminología y de cobertura resultantes de contrastar la propuesta original contra el Manual Administrativo y el Manual Operativo de SELEX ya redactados. Los cambios principales son: alinear los nombres de categorías con los nombres reales de módulos y pantallas de SELEX (en particular, reemplazar la categoría genérica "Acciones pendientes" por el módulo real **Gestión de Documentación** y sus pestañas exactas, y "cadena de firmas" por el concepto más amplio de **Circuito de un documento**); separar con claridad el buscador del sitio de ayuda del módulo real **Gestión de Búsquedas** de SELEX; desagregar "Administración" en sus tres módulos reales; e incorporar flujos operativos de alta frecuencia que faltaban por completo: **Pases y Asignaciones**, **Caratulación**, **Archivado/Desarchivado**, **Sellado**, y los módulos **Analíticas** y **Solicitantes**. Los puntos resueltos con contenido ya confirmado en los manuales reemplazan la etiqueta `[VALIDAR CONTRA MANUAL]` por la respuesta correspondiente; los que siguen dependiendo de un relevamiento visual puntual (capturas, mensajes exactos de confirmación) o de una decisión de producto se mantienen marcados, ahora acotados con mayor precisión.

---

# 2. PRINCIPIOS DE UX

## 2.1. Solución primero

Toda pantalla debe responder inicialmente:

> **¿Qué necesita resolver esta persona ahora?**

La respuesta útil debe aparecer antes que:

* antecedentes;
* definiciones;
* permisos;
* excepciones;
* explicaciones conceptuales extensas.

Una consulta como:

> "¿Dónde veo lo que tengo para firmar?"

no debería comenzar explicando qué es una actividad de firma dentro de un circuito.

Debe indicar primero dónde buscarla.

---

## 2.2. Profundidad bajo demanda

La información se presenta en capas.

```text
Capa 1
Respuesta inmediata

        ↓ usuario quiere más

Capa 2
Procedimiento paso a paso

        ↓ usuario necesita comprender más

Capa 3
Permisos, estados, excepciones y comportamiento

        ↓ usuario quiere dominar/practicar

Capa 4
Explorador / simulación
```

La arquitectura debe impedir que una explicación avanzada bloquee una tarea simple.

---

## 2.3. Una intención principal por vista

Cada pantalla debería tener una acción dominante.

Ejemplos:

**Resultado de búsqueda**

> Resolver la consulta.

**Tutorial**

> Completar un procedimiento.

**Explorador**

> Comprender una pantalla.

**Simulador**

> Practicar una tarea.

Puede haber acciones secundarias, pero no deberían competir visualmente con la principal.

---

## 2.4. Navegación orientada a tareas, no al manual

Los usuarios piensan en verbos:

* guardar;
* redactar;
* buscar;
* firmar;
* caratular;
* pasar;
* asignar;
* consultar;
* configurar;
* encontrar.

La arquitectura visible debe reflejar esos objetivos.

"Manual Operativo" y "Manual Administrativo" pueden conservarse como:

* fuentes documentales;
* filtros internos;
* metadatos;
* referencias;
* organización editorial.

No como primera decisión obligatoria.

---

## 2.5. Reconocimiento antes que memoria

La plataforma debe reducir la necesidad de recordar:

* nombres técnicos;
* rutas exactas;
* estados;
* íconos;
* ubicación de opciones.

Por eso son importantes:

* capturas;
* hotspots;
* rutas visuales;
* etiquetas claras;
* resultados relacionados;
* buscador por lenguaje natural.

El usuario debería reconocer lo que ve en SELEX en lugar de memorizar instrucciones. Esto exige, además, que los nombres que usa la plataforma de ayuda **coincidan literalmente** con los nombres reales de pantallas, pestañas y botones de SELEX (por ejemplo, "Firmas pendientes", no "acciones pendientes"; "Gestión de Documentación", no "Documentos"): un desajuste entre el vocabulario del contenido y el vocabulario del sistema real anula el beneficio del reconocimiento visual.

---

## 2.6. Contexto antes que cantidad

No se recomendarán diez artículos porque compartan una palabra.

Se mostrarán pocos resultados que correspondan al contexto.

Por ejemplo, ante:

> `firma`

sería preferible preguntar o inferir:

* configurar mi firma;
* firmar un documento;
* ver firmas pendientes;
* entender el circuito de un documento;
* solucionar un problema de firma.

Antes que listar veinte páginas.

---

## 2.7. Interactividad solo cuando agrega valor

Una interacción no es automáticamente mejor que texto.

Usar:

**texto breve** para una respuesta simple;

**captura** cuando importa reconocer una zona;

**hotspots** cuando hay varios elementos que comprender;

**tutorial** cuando existe una secuencia;

**simulación** cuando practicar decisiones o navegación produce aprendizaje real.

---

## 2.8. Seguridad cognitiva y operacional

Las simulaciones deben diferenciarse claramente del sistema real.

Debe ser evidente:

> **ENTORNO DE PRÁCTICA — no modifica información real.**

Asimismo, los tutoriales correspondientes a acciones importantes deben explicar consecuencias antes del punto crítico.

Ejemplo:

> Antes de continuar: caratular un trámite genera su número de expediente y no puede deshacerse; la carátula, una vez creada, no puede eliminarse.

Este ejemplo, a diferencia del original, ya no requiere validación: está confirmado en el Manual Operativo ("la carátula... una vez creada no puede ser eliminada").

---

## 2.9. Consistencia estructural

Todos los contenidos del mismo tipo deben comportarse igual.

Si un usuario aprende que:

* la respuesta está arriba;
* los pasos están debajo;
* "Más información" despliega detalles;
* "Practicar" abre una simulación;

esa lógica debe repetirse en toda la plataforma.

---

## 2.10. Accesibilidad desde la arquitectura

Los hotspots y simuladores no pueden depender exclusivamente del mouse ni del color.

Cada hotspot debe poder:

* recibir foco;
* activarse mediante teclado;
* tener nombre accesible;
* disponer de una alternativa textual.

La navegación interactiva deberá mantener foco visible y áreas seleccionables suficientemente grandes. WCAG 2.2 establece que la funcionalidad debe estar disponible mediante teclado y define requisitos para visibilidad del foco y tamaño mínimo de objetivos interactivos. ([W3C][2])

---

# 3. ARQUITECTURA GENERAL

La plataforma debería organizarse alrededor de **tres recorridos de usuario**, soportados por una misma base de conocimiento.

```text
CENTRO DE AYUDA SELEX
│
├── RESOLVER
│   │
│   ├── Buscador
│   ├── Respuesta directa
│   ├── Operaciones frecuentes
│   ├── Problemas frecuentes
│   └── Diagnóstico
│
├── APRENDER
│   │
│   ├── Tutoriales
│   ├── Procedimientos
│   ├── Explicaciones conceptuales
│   └── Prácticas
│
└── EXPLORAR
    │
    ├── Áreas de SELEX
    ├── Secciones
    ├── Pantallas
    ├── Hotspots
    ├── Funciones relacionadas
    └── Practicar sección
```

## Navegación global recomendada

La barra principal puede mantenerse deliberadamente pequeña:

```text
[SELEX Ayuda]     Inicio    Casos frecuentes    Explorar SELEX     🔍 ¿Qué necesitás hacer?
```

Se evita deliberadamente el texto suelto "Buscar" en la barra: dentro de SELEX existe un módulo real llamado **Gestión de Búsquedas**, que sirve para localizar trámites y documentos dentro del propio sistema, no dentro de la ayuda. Usar el mismo rótulo para ambas cosas generaría ambigüedad justo quebrando el principio de reconocimiento (2.5). El buscador del sitio se identifica con el ícono de lupa y el placeholder "¿Qué necesitás hacer?"; cuando el contenido de ayuda necesite referirse al módulo de SELEX, debe nombrarlo explícitamente como "Gestión de Búsquedas" o "el buscador de trámites de SELEX".

No es imprescindible tener una pestaña principal "Tutoriales".

Los tutoriales aparecen:

* desde búsquedas;
* desde casos;
* desde exploradores;
* desde operaciones relacionadas.

Esto reduce categorías de primer nivel.

---

## Arquitectura de conocimiento

Por debajo de la interfaz debería existir conceptualmente:

```text
SECCIÓN SELEX
     │
     ├── Pantallas
     │     └── Elementos
     │
     ├── Operaciones
     │     ├── Procedimientos
     │     └── Simulaciones
     │
     ├── Conceptos
     │
     └── Problemas
           └── Diagnósticos
```

Las páginas visibles son distintas **vistas del mismo conocimiento**, no documentos completamente independientes.

Ejemplo:

```text
OPERACIÓN
Guardar documento editable
│
├── Respuesta rápida
├── Tutorial
├── Capturas
├── Simulación
├── Problemas relacionados
├── Pertenece a → Trámites → Documentos editables
├── Acción previa → Redactar / crear el documento
└── Acciones siguientes
      ├── Continuar editando
      ├── Generar oficial (inicia el circuito de firmas/sellos)
      └── Volver a Documentos editables
```

---

# 4. DISEÑO DE LA HOME

La Home debe responder inmediatamente:

> **¿Qué necesitás hacer?**

No debe intentar enseñar todo SELEX.

## Orden vertical recomendado

### 1. Encabezado mínimo

* identidad de SELEX Ayuda;
* navegación global;
* buscador siempre accesible.

---

### 2. Buscador principal

El elemento visual dominante.

```text
¿Qué necesitás hacer?

┌───────────────────────────────────────────────┐
│ 🔍 Ej.: ¿Dónde veo lo que tengo para firmar? │
└───────────────────────────────────────────────┘
```

Debajo pueden aparecer 3 ejemplos rotativos o sugerencias.

No más.

---

### 3. Acciones rápidas

Máximo recomendado: **6–8**.

Seleccionadas por:

* frecuencia;
* relevancia operacional;
* datos de búsqueda futuros;
* feedback de usuarios.

Ejemplo inicial, alineado a los módulos y flujos reales documentados en el Manual Operativo (en lugar de los rótulos genéricos "Documentos / Firmas / Acciones pendientes / Búsqueda / Administración" de la versión anterior):

```text
Trámites
Documentación (firmas, sellos y revisiones)
Pases y asignaciones
Búsquedas
Analíticas
Administración — solo si el usuario tiene rol administrativo
```

**Trámites** cubre iniciar, caratular y gestionar expedientes (Gestión de Trámites). **Documentación** cubre el módulo real de Gestión de Documentación (firmar, sellar, revisar, foliar). **Pases y asignaciones** cubre la circulación de un trámite entre áreas y usuarios, incluida la asignación múltiple. **Búsquedas** remite al módulo Gestión de Búsquedas. **Analíticas** remite al módulo homónimo. **Administración** solo se muestra a usuarios con al menos uno de los tres roles administrativos (Gestor de áreas, Gestor de usuarios, Gestor de procesos administrativos), y al seleccionarla despliega esas tres opciones por separado, nunca como un bloque homogéneo.

El módulo **Solicitantes** queda fuera de los accesos rápidos por su menor frecuencia de uso para el usuario operativo típico, pero sí debe existir como sección dentro de "Explorar SELEX" (ver más abajo).

---

### 4. Casos frecuentes

Separados inmediatamente en dos intenciones.

```text
CASOS FRECUENTES

[ Quiero hacer algo ]    [ Algo salió mal ]
```

#### Quiero hacer algo

* Guardar un documento editable
* Caratular un trámite
* Pasar un trámite a otra área
* Consultar firmas pendientes
* Configurar una firma
* Buscar un trámite o expediente

#### Algo salió mal

* No puedo firmar
* No encuentro un documento
* No aparece una opción
* No sé qué significa un estado

---

### 5. Continuar

Solo aparece si existe actividad previa.

```text
CONTINUAR

Circuito de un documento
Paso 3 de 5

[Continuar tutorial]
```

No debe mostrarse un bloque vacío a usuarios nuevos.

---

### 6. Explorar SELEX

Presentación visual de áreas, alineada uno a uno con los módulos reales de SELEX (los ocho módulos documentados en los manuales, con los tres administrativos visibles solo según el rol del usuario):

```text
Explorar SELEX

[ Trámites ]
[ Documentación ]
[ Búsquedas ]
[ Analíticas ]
[ Solicitantes ]
[ Gestión de Áreas ]                    — según rol
[ Gestión de Usuarios ]                 — según rol
[ Gestión de Procesos Administrativos ] — según rol
...
```

---

### 7. Contenido contextual secundario

Opcional:

> Más consultado esta semana.

o:

> Nuevos cambios documentados.

Solo cuando existan datos suficientes.

No debería formar parte crítica del MVP.

---

## Wireframe conceptual

```text
┌──────────────────────────────────────────────────────────────┐
│ SELEX AYUDA      Inicio  Casos frecuentes  Explorar   🔍    │
├──────────────────────────────────────────────────────────────┤
│                                                              │
│                  ¿QUÉ NECESITÁS HACER?                       │
│                                                              │
│  ┌────────────────────────────────────────────────────────┐  │
│  │ 🔍 Ej.: ¿cómo veo lo que tengo pendiente de firma?    │  │
│  └────────────────────────────────────────────────────────┘  │
│                                                              │
│      preguntas sugeridas / búsquedas populares              │
│                                                              │
├──────────────────────────────────────────────────────────────┤
│ ACCESOS RÁPIDOS                                              │
│                                                              │
│ [Trámites] [Documentación] [Pases y asignaciones]           │
│ [Búsquedas] [Analíticas] [Administración*]                  │
│                                                              │
├──────────────────────────────────────────────────────────────┤
│ CASOS FRECUENTES                                             │
│                                                              │
│ [Quiero hacer algo]     [Algo salió mal]                     │
│                                                              │
│ → Guardar documento editable                                 │
│ → Caratular un trámite                                       │
│ → Consultar firmas pendientes                                │
│                                                              │
├──────────────────────────────────────────────────────────────┤
│ CONTINUAR                                  solo si corresponde│
│ Circuito de un documento — Paso 3/5          [Continuar →]   │
├──────────────────────────────────────────────────────────────┤
│ EXPLORAR SELEX                                               │
│                                                              │
│ [Trámites] [Documentación] [Búsquedas] [Analíticas] [...]   │
└──────────────────────────────────────────────────────────────┘
  * visible solo con rol administrativo
```

## Elementos que NO deberían dominar la Home

* índice completo;
* Manual Administrativo / Manual Operativo;
* simuladores;
* artículos largos;
* todos los tutoriales;
* árbol completo de módulos;
* porcentaje de aprendizaje global;
* estadísticas de usuario;
* diez categorías simultáneas;
* mensajes promocionales.

La Home es **un distribuidor de intención**, no una biblioteca.

---

# 5. SISTEMA DE BÚSQUEDA

El buscador debe funcionar conceptualmente como un **resolutor de intención**, no simplemente como búsqueda textual. Es el buscador propio del Centro de Ayuda: conviene evitar llamarlo únicamente "Buscar" en la interfaz para no confundirlo con el módulo real de SELEX **Gestión de Búsquedas** (ver sección 3).

## 5.1. Tipos de consulta

Debe interpretar al menos:

### Acción

> guardar documento

### Pregunta

> ¿Cómo guardo un documento?

### Ubicación

> ¿Dónde está firma?

### Estado

> pendiente de firma

### Problema

> no puedo firmar

### Concepto

> qué es el circuito de un documento

### Identificación

> quién tiene el expediente

### Lenguaje informal

> tengo algo para firmar?

---

## 5.2. Normalización

La consulta debería tratar como relacionadas:

```text
firma
firmar
firmado
firmante
mis firmas
pendiente firma
tengo que firmar
```

Pero sin asumir que son idénticas.

La palabra "firma" puede expresar varias intenciones.

---

## 5.3. Diccionario de sinónimos

Debe existir un vocabulario editorial asociado a cada contenido.

Ejemplo conceptual, ya alineado al nombre real de la pestaña de SELEX (Gestión de Documentación → **Firmas pendientes**):

```text
Contenido:
Consultar firmas pendientes

Sinónimos / expresiones:
- firmas pendientes
- tengo que firmar
- cosas para firmar
- documentos a firmar
- qué tengo pendiente
- dónde veo mis firmas
- acciones pendientes de firma
```

También se incluirán variantes reales detectadas en búsquedas de usuarios. Nótese que "acciones pendientes de firma" se conserva como **sinónimo de búsqueda**, no como nombre del contenido: el nombre del contenido debe coincidir con el rótulo real de la pestaña en SELEX, mientras que los sinónimos capturan cómo la gente efectivamente pregunta.

---

## 5.4. Detección de intención

Cada búsqueda debería intentar clasificar:

```text
verbo / intención
+
objeto
+
estado
+
problema
+
sección
```

Ejemplo:

> "no puedo firmar el documento"

```text
Intención = solucionar problema
Objeto = documento
Acción = firmar
```

Eso debe priorizar un contenido de diagnóstico sobre un tutorial genérico de firma.

---

## 5.5. Ranking

Orden recomendado:

1. coincidencia exacta de intención;
2. respuesta rápida asociada;
3. caso frecuente;
4. tutorial;
5. problema/diagnóstico;
6. sección correspondiente;
7. conceptos relacionados;
8. referencia extensa.

Además pueden ponderarse:

* frecuencia histórica;
* rol del usuario, si se dispone;
* relevancia de la sección;
* contenido validado recientemente;
* popularidad.

---

## 5.6. Resultados con alta confianza

Si existe una respuesta clara:

```text
¿CÓMO VEO SI TENGO ALGO PENDIENTE DE FIRMA?

Consultar firmas pendientes

RESPUESTA RÁPIDA
Gestión de Documentación → pestaña "Firmas pendientes".
Si tenés un asesor configurado, revisá también "Firmas aprobadas".

[Ver pasos]

Opcional:
[Practicar]       [No encuentro esa opción]

También relacionado:
• Firmas aprobadas
• Revisiones pendientes
• Foliados pendientes
```

No más de **dos acciones primarias y una secundaria**.

**Pendiente de verificación puntual (no de este ajuste editorial):** el equivalente para sellos pendientes no puede resolverse todavía con la misma certeza. El Manual Operativo documenta que la pestaña "Sellados pendientes" fue reemplazada, en el entorno relevado, por una pestaña rotulada "Foliados pendientes", sin que quedara confirmado en qué pestaña se agrupan hoy específicamente los documentos con sellos pendientes de aplicar. Cualquier contenido de ayuda sobre "pendientes de sello" debe redactarse remitiendo de forma general a Gestión de Documentación y marcarse como pendiente de confirmación funcional antes de publicarse con una ruta exacta.

---

## 5.7. Búsquedas ambiguas

Consulta:

> `firma`

No mostrar inmediatamente veinte resultados.

Mostrar:

```text
¿Qué necesitás hacer?

[ Configurar mi firma ]
[ Firmar un documento ]
[ Ver firmas pendientes ]
[ Entender el circuito de un documento ]
[ Solucionar un problema de firma ]
```

Después:

> Ver todos los resultados sobre firma.

La aclaración funciona como refinamiento sin requerir que el usuario escriba nuevamente.

---

## 5.8. Búsqueda sin resultados

Debe responder:

```text
No encontramos una respuesta exacta.

¿Te referías a...?
• ...

Explorar:
[Trámites] [Documentación] [Búsquedas]

También podés probar:
"pendiente de firma"
"caratular trámite"
...
```

El sistema debería registrar estas consultas para alimentar el backlog editorial.

---

## 5.9. Relación entre consulta y contenido

No debería indexarse únicamente el texto visible.

También:

* palabras clave;
* sinónimos;
* verbos;
* intenciones;
* errores;
* nombres históricos;
* nombres alternativos;
* módulos relacionados;
* pasos;
* preguntas frecuentes.

---

## 5.10. Ejemplos

| Búsqueda                    | Intención interpretada | Resultado prioritario                                         |
| ---------------------------- | ---------------------- | ------------------------------------------------------------- |
| `¿cómo guardo sin firmar?`  | operación              | Respuesta rápida: guardar documento editable → tutorial       |
| `documento editable`        | operación/concepto     | Guardar o mantener documento editable                         |
| `tengo algo para firmar`    | consulta de pendientes | Gestión de Documentación → Firmas pendientes                  |
| `dónde veo mis firmas`      | ubicación              | Gestión de Documentación → Firmas pendientes / Firmas aprobadas |
| `firma`                     | ambiguo                | Selector de intenciones                                       |
| `no puedo firmar`           | problema               | Diagnóstico: problemas al firmar (causas confirmadas — ver sección 11) |
| `circuito de un documento`  | aprendizaje            | Concepto + tutorial de circuito de un documento (incluye cadena de firmas) |
| `quién tiene mi expediente` | localización/estado    | Detalle del trámite → sección Asignación ("Asignado a") y Ubicación |
| `sellar`                    | ambiguo                | Sellar un documento / Gestión de Documentación / problemas de sellado |
| `no aparece guardar`        | problema               | Diagnóstico contextual                                        |
| `redactar documento`        | operación              | Tutorial de redacción                                         |
| `qué significa este estado` | concepto/problema      | Guía de estados del trámite y de las actividades del circuito |
| `caratular`                 | operación              | Tutorial: Caratular un trámite                                |
| `pasar trámite a otra área` | operación              | Tutorial: Pases (por defecto y específico)                    |
| `asignar varios trámites`   | operación              | Tutorial: Asignación múltiple de trámites                     |

---

# 6. TAXONOMÍA DE CONTENIDOS

La plataforma debería disponer de **ocho tipos editoriales principales**.

No deben confundirse con páginas independientes obligatorias.

## 6.1. Respuesta rápida

**Objetivo:** resolver en segundos.

**Extensión:** 1–5 líneas.

**Usar cuando:** existe una respuesta concreta.

**No usar cuando:** el procedimiento requiere múltiples decisiones o advertencias esenciales.

**Relación:** puerta de entrada al tutorial.

---

## 6.2. Tutorial

**Objetivo:** enseñar una tarea secuencial.

**Extensión:** normalmente 3–10 pasos.

**Usar cuando:** existe comienzo, acciones y resultado esperado.

**No usar cuando:** solo hay que explicar qué significa un concepto.

**Relación:** puede incorporar capturas y ofrecer simulación.

---

## 6.3. Operación frecuente

**Objetivo:** facilitar acceso a una acción habitual.

No necesariamente contiene información propia.

Puede ser un **punto editorial de acceso** al tutorial correspondiente.

Esto evita duplicación.

---

## 6.4. Problema frecuente / diagnóstico

**Objetivo:** resolver algo que no funciona como esperaba el usuario.

**Estructura:**

```text
Síntoma
↓
Comprobaciones
↓
Posibles causas
↓
Solución correspondiente
```

Puede utilizar ramificación.

El patrón de Lesson de Moodle demuestra cómo el contenido puede derivarse hacia distintas ramas según las respuestas del usuario; en SELEX este recurso es especialmente apropiado para diagnóstico. ([Moodle Docs][3])

---

## 6.5. Explorador de pantalla

**Objetivo:** comprender una interfaz completa.

**Contenido:**

* captura/reproducción;
* hotspots;
* explicación de zonas;
* funciones relacionadas;
* tutoriales;
* práctica.

---

## 6.6. Simulación

**Objetivo:** practicar.

Debe tener:

* escenario;
* estado;
* objetivo;
* acciones;
* feedback;
* resultado.

No constituye documentación primaria.

---

## 6.7. Artículo conceptual

**Objetivo:** explicar qué significa algo.

Ejemplos:

* estados del trámite y estados de una actividad del circuito;
* permisos y funciones de usuario;
* lógica del circuito de un documento (incluida la cadena de firmas);
* relación entre entidades (trámite, expediente, documento, actividad).

Puede incluir diagramas.

---

## 6.8. Referencia

**Objetivo:** conservar profundidad técnica y documental.

Aquí vive información como:

* comportamiento completo;
* permisos;
* campos;
* excepciones;
* tablas;
* reglas;
* procedimientos de baja frecuencia pero alta complejidad, como **trámites reservados** y **migración de tipo de proceso administrativo**.

Es el equivalente más cercano al manual tradicional.

Debe ser fácilmente accesible, pero normalmente no aparecer primero.

---

## Elementos que NO necesitan ser tipos independientes

### Diagrama de flujo

Debe ser un componente utilizable dentro de tutoriales o conceptos.

### Captura

Es un recurso multimedia.

### Hotspot

Es una anotación de una captura/explorador.

### Respuesta relacionada

Es una relación entre contenidos.

Esto evita inflar innecesariamente la taxonomía.

---

# 7. ESTRUCTURA ESTÁNDAR DE UN TUTORIAL

## Plantilla recomendada

```text
1. Título orientado a acción

2. Contexto mínimo
   • sección
   • dificultad, si aporta
   • duración aproximada

3. Respuesta rápida

4. Advertencia importante, solo si existe

5. Requisitos
   solo si realmente hacen falta

6. Procedimiento paso a paso

7. Comprobación del resultado

8. ¿No ocurrió?
   → problema / diagnóstico

9. Practicar
   solo si existe simulación

10. Más información
    • permisos
    • estados
    • excepciones
    • funcionamiento

11. Qué hacer ahora
```

---

## Ejemplo: Cómo guardar un documento editable

### Cómo guardar un documento editable

**Trámites · Documentos editables · Básico · aproximadamente 1 minuto**

### Respuesta rápida

Para conservar un documento y continuar modificándolo posteriormente, utilizá la opción **Guardar** del procesador de texto integrado. Esta acción conserva el contenido en el archivo Editable, sin convertirlo todavía en PDF ni activar el circuito de firmas, sellos o revisiones.

**Ver pasos ↓**

---

### Antes de empezar

Necesitás tener el trámite **asignado a tu usuario**: la creación, edición y guardado de documentos solo puede realizarse mientras el trámite está asignado a quien lo edita (Manual Operativo, "Documentos editables"). No hace falta ninguna función de usuario adicional para editar el archivo editable.

---

### Paso 1 — Abrí el documento

Ruta:

> Trámite → solapa **"Documentos editables"** → **"Abrir"** sobre el documento (o **"Nuevo Documento"** si todavía no existe).

[captura]

---

### Paso 2 — Redactá o modificá el contenido

Completá la información necesaria en el procesador de texto integrado.

[captura focalizada]

---

### Paso 3 — Seleccioná Guardar

[imagen]

**Hotspot:** Guardar.

> Esta acción conserva los cambios en el archivo Editable del documento. No lo convierte en PDF ni avanza el circuito: para eso hace falta presionar **"Generar oficial"** en un paso posterior.

---

### Resultado esperado

Deberías poder comprobar que el contenido editado permanece disponible al reabrir el documento.

**Pendiente de relevamiento visual puntual:** el mensaje o indicador exacto de confirmación en pantalla no está descripto en el manual y debe verificarse directamente contra el sistema (no es un dato de comportamiento, sino de interfaz).

---

### ¿No ocurrió?

* No aparece Guardar.
* El documento no permite modificaciones.
* Los cambios no aparecen.
* Otra persona no encuentra el documento.

**Solucionar problema →**

---

### Practicar

> Practicá cómo guardar un documento sin iniciar otras acciones.

**[Abrir simulación]**

---

### Más información

Acordeones:

**Permisos necesarios**
No se requiere una función de usuario específica para guardar: alcanza con tener el trámite asignado. Si el documento ya fue foliado, deja de ser editable y no puede modificarse.

**Estados relacionados**
Un documento tiene hasta tres versiones — Editable, Oficial y Anotaciones — cada una con un ícono de verificación cuando existe. Guardar solo afecta al archivo Editable.

**Qué ocurre después de guardar**
El documento permanece editable hasta que se presiona "Generar oficial", momento en el que se convierte en PDF y se habilita el circuito de firmas, sellos y revisiones definido para él.

**Diferencia con otras acciones**
Guardar conserva el archivo Editable. Generar oficial lo convierte en PDF e inicia el circuito. Anexar y Foliar lo incorpora, ya sin posibilidad de edición, al cuerpo del expediente.

---

### ¿Qué querés hacer ahora?

Máximo tres:

* Continuar editando.
* Generar oficial (iniciar el circuito de firmas/sellos).
* Volver a Documentos editables.

---

# 8. SISTEMA DE CAPTURAS Y HOTSPOTS

## Cuándo utilizar una captura tradicional

Cuando solamente importa:

* reconocer una pantalla;
* mostrar la ubicación de un único botón;
* verificar un resultado;
* presentar un estado final.

Ejemplo:

> "Después de guardar debería aparecer este indicador."

Una captura anotada puede ser suficiente.

---

## Cuándo utilizar hotspots

Cuando una pantalla contiene varios elementos cuyo significado resulta útil comprender conjuntamente.

Ejemplo:

### Conocé Documentos editables

1. Tipo de documento
2. Nombre del documento
3. Área de redacción (procesador de texto)
4. Guardar
5. Generar oficial
6. Circuito (Autor / Firmar / Sellar / Revisar / Foliar)

H5P utiliza precisamente este patrón: una imagen contiene puntos interactivos capaces de revelar información asociada, incluyendo texto u otros medios. ([H5P][4])

---

## Cantidad recomendada

### Ideal

**3–7 hotspots por vista.**

### Máximo orientativo

**8–10**, solo cuando la interfaz lo justifique.

Si existen 18 elementos relevantes, no deberían colocarse 18 puntos simultáneamente.

Conviene:

* dividir la pantalla;
* agrupar elementos;
* crear categorías;
* utilizar zoom contextual.

---

## Comportamiento

Al seleccionar un hotspot:

```text
④ Guardar

Conserva los cambios realizados en el archivo Editable del documento.

Ver:
→ Cómo guardar un documento editable
```

Debe aparecer información breve.

El hotspot no es el lugar para colocar un manual completo.

---

## Tipos de hotspot

### Informativo

Explica una zona.

### Accional

Explica qué hace un botón.

### Estado

Explica un indicador.

### Relacional

Enlaza hacia un tutorial.

---

## Responsive

En pantallas pequeñas:

* la captura puede permitir zoom;
* los hotspots deben reposicionarse proporcionalmente;
* una lista alternativa debe mostrar todos los puntos;
* seleccionar un elemento puede abrir una ficha debajo, no un tooltip diminuto.

---

## Accesibilidad

Cada hotspot debe existir también como elemento navegable.

Ejemplo:

```text
Elementos de esta pantalla

1. Tipo de documento
2. Nombre
3. Área de redacción
4. Guardar
5. Generar oficial
```

La misma explicación debe poder obtenerse sin señalar físicamente el punto.

Debe ser operable por teclado y mostrar foco perceptible. ([W3C][2])

---

## Mantenimiento

Cada captura necesita metadatos:

```text
Pantalla: Documentos editables
Módulo SELEX: Gestión de Trámites
Versión SELEX: X
Fecha captura: X
Estado: vigente
Hotspots asociados: ...
```

Cuando cambia SELEX:

1. se marca la captura afectada;
2. se actualiza una única imagen;
3. se revisan coordenadas de hotspots;
4. se mantienen textos reutilizados siempre que sigan siendo válidos.

Las capturas deben estar desacopladas del contenido textual.

---

# 9. SISTEMA DE SIMULACIÓN INTERACTIVA

La simulación constituye uno de los elementos distintivos de la plataforma, pero debe utilizarse selectivamente.

## 9.1. Objetivo

Permitir que el usuario:

* reconozca la interfaz;
* practique navegación;
* tome decisiones;
* comprenda consecuencias;
* cometa errores sin riesgo;
* gane confianza antes de utilizar SELEX real.

Nunca debe utilizar datos reales.

---

## 9.2. Modelo conceptual

Cada simulación puede entenderse como:

```text
ESCENARIO
    ↓
ESTADO INICIAL
    ↓
OBJETIVO
    ↓
ACCIONES POSIBLES
    ↓
TRANSICIÓN DE ESTADO
    ↓
FEEDBACK
    ↓
NUEVO ESTADO
    ↓
OBJETIVO CUMPLIDO
```

Ejemplo:

```text
Escenario:
Documento ficticio abierto

Objetivo:
Guardarlo manteniéndolo editable

Estado inicial:
documento_en_edición

Acción:
Guardar

Resultado:
documento_guardado (sigue editable)

Feedback:
✓ Correcto
```

Acción alternativa:

```text
Acción:
Generar oficial

Resultado:
el documento deja de ser editable y comienza su circuito

Feedback:
Esta opción convierte el documento en PDF e inicia el circuito de firmas.
Para cumplir el objetivo de este ejercicio (mantenerlo editable), buscá
la acción que conserva el archivo Editable sin avanzar el circuito.
```

Los efectos concretos ya están validados contra el Manual Operativo (ver sección 7).

---

## 9.3. Pantallas simuladas

No es necesario reconstruir todo SELEX.

Debe reproducirse:

* estructura necesaria;
* componentes relevantes;
* etiquetas;
* jerarquía visual;
* comportamiento imprescindible.

Los sectores que no intervienen pueden simplificarse.

Principio:

> **fidelidad funcional suficiente, no clonación completa.**

---

## 9.4. Entrada

Una simulación siempre debe comenzar explicando:

### ENTORNO DE PRÁCTICA

> Esta pantalla es una simulación.
> No está conectada con SELEX y no modifica información real.

### Objetivo

> Guardá este documento manteniéndolo editable.

### Ayuda disponible

> Podés pedir una pista cuando quieras.

**Comenzar práctica**

---

## 9.5. Estados

La simulación debe conocer internamente estados como:

```text
inicio
menú_abierto
sección_correcta
documento_abierto
documento_modificado
guardado
completado
```

No necesariamente deben mostrarse al usuario.

---

## 9.6. Acciones correctas

Avanzan el escenario.

Feedback breve:

> ✓ Correcto.

No mostrar felicitaciones excesivas después de cada clic.

---

## 9.7. Acciones incorrectas

Hay que diferenciar:

### Error irrelevante

El usuario tocó una zona sin efecto.

No hace falta interrumpirlo.

### Error pedagógicamente importante

> Esta opción no guarda el documento como editable. Probá con otra acción.

### Error que en SELEX real tendría una consecuencia relevante

> En el sistema real esta acción tendría una consecuencia diferente. En esta práctica no se ejecutará.

Ejemplo confirmado por el manual (para la simulación de Caratulación): confirmar el formulario de caratulación genera de forma irreversible el número de expediente y la carátula, que no puede eliminarse una vez creada. La simulación debe advertirlo explícitamente antes del paso de confirmación, replicando el propio diálogo "¡Importante! ¿Desea continuar?" que usa SELEX.

---

## 9.8. Pistas

Escalonadas:

### Pista 1

> La acción está disponible dentro de Documentos editables.

### Pista 2

> Revisá las opciones del procesador de texto.

### Pista 3

Resaltado visual del control correcto.

Esto permite ayudar sin entregar inmediatamente la respuesta.

---

## 9.9. Reinicio

Siempre debe existir:

> Reiniciar práctica

y cuando sea útil:

> Volver al tutorial

Nunca debería perderse la salida.

---

## 9.10. Finalización

```text
✓ Práctica completada

Realizaste:
Documentos editables → ... → Guardar

Ahora podés:
[Repetir]
[Volver al tutorial]
[Continuar con otra operación]
```

---

## 9.11. Relación con tutoriales

El tutorial enseña.

La simulación comprueba o refuerza.

```text
Respuesta
   ↓
Tutorial
   ↓
Practicar
   ↓
Simulación
   ↓
Volver / continuar
```

La simulación no debería sustituir la explicación.

---

## 9.12. Relación con exploradores

```text
EXPLORADOR DE TRÁMITES
│
├── Entender pantalla
│
├── Ver funciones
│
├── Tutoriales relacionados
│
└── Practicar Trámites
       ↓
   simulaciones específicas
```

---

## 9.13. Qué procesos deberían tener simulación

Priorizar procesos que combinen:

### Alta frecuencia

El usuario los realiza habitualmente.

### Secuencia

Existen múltiples pasos.

### Riesgo de equivocación

Elegir mal produce confusión o consecuencias relevantes.

### Valor de reconocimiento visual

Recordar dónde se encuentra una opción es importante.

### Transferencia

Lo aprendido puede replicarse directamente en SELEX.

Candidatos iniciales, revisados contra el Manual Operativo:

* guardar un documento editable;
* **caratular un trámite** (agregado: cumple con holgura los cinco criterios — es de alta frecuencia, tiene secuencia larga con un punto de confirmación explícito, y un error de código o número tiene consecuencias reales);
* circuito de un documento / cadena de firmas;
* sellado;
* búsqueda/localización de trámites.

Se retira **"consultar acciones pendientes"** de esta lista: es una tarea de localización de información sin decisiones reales, exactamente el tipo de caso que la sección 9.14 desaconseja simular. Se resuelve mejor con explorador + hotspots + respuesta rápida (ver sección 4).

Todos deben verificarse contra el Manual Operativo antes de implementarse; los cinco candidatos anteriores ya están confirmados en él.

---

## 9.14. Cuándo NO usar simulación

No conviene para:

* explicar una definición;
* mostrar un único botón;
* responder una ruta de dos clics;
* explicar un estado;
* mostrar información meramente descriptiva (por ejemplo, consultar una tabla de pendientes sin decisiones asociadas);
* operaciones que cambian demasiado seguido;
* procedimientos que no ganan nada con práctica.

---

## 9.15. Tres modalidades

### Simulación guiada

La interfaz indica el siguiente paso.

Ejemplo:

> Abrí Documentos editables.

Luego:

> Seleccioná Nuevo documento.

**Ventaja:** excelente onboarding.

**Desventaja:** enseña menos exploración autónoma.

---

### Simulación asistida

Se presenta el objetivo.

> Guardá este documento manteniéndolo editable.

El usuario actúa libremente y puede solicitar pistas.

**Ventaja:** mejor equilibrio entre enseñanza y autonomía.

---

### Práctica libre

Objetivo sin instrucciones.

> Encontrá todos los documentos pendientes de tu firma.

Al final se evalúa el recorrido.

**Ventaja:** útil para consolidación.

**Desventaja:** innecesaria para usuarios que solamente buscan ayuda.

---

## Recomendación

No construir tres motores diferentes.

Construir conceptualmente **un único simulador con niveles de asistencia**:

```text
Ayuda alta
→ modo guiado

Ayuda media
→ modo asistido

Ayuda mínima
→ práctica libre
```

### MVP

Implementar:

* Guiada.
* Asistida.

### Fase posterior

Agregar práctica libre donde exista verdadero valor formativo.

---

## Ejemplos

### Guardar documento editable

Objetivo:

> Conservá los cambios sin avanzar a otra etapa (sin presionar "Generar oficial").

Confirmado contra el Manual Operativo (ver sección 7).

---

### Caratular un trámite

Objetivo:

> Caratulá el trámite ficticio, eligiendo el código de caratulación correcto y confirmando los datos antes de generar la carátula.

El usuario debe reconocer:

* el desplegable de Código de caratulación;
* el número recomendado por el sistema (y qué significa apartarse de él);
* el diálogo de confirmación "¡Importante!" antes de generar la carátula de forma irreversible.

Escenario y reglas confirmados en el Manual Operativo, sección "Caratulación".

---

### Circuito de un documento (cadena de firmas)

Objetivo:

> Configurá correctamente el circuito del documento ficticio solicitado (por ejemplo: Autor → Sellado → Firma → Foliado).

Las personas, la secuencia y las reglas de edición del circuito (pestaña Circuito → lápiz → tildar acciones → Guardar; "+" para agregar una actividad) están documentadas en el Manual Operativo, sección "Definición de un circuito".

---

# 10. EXPLORADOR DE SECCIONES

El explorador responde a una necesidad diferente:

> "No quiero resolver una única acción. Quiero entender qué estoy viendo."

Cada sección del explorador corresponde, uno a uno, a un módulo real de SELEX: **Trámites**, **Documentación**, **Búsquedas**, **Analíticas**, **Solicitantes** y, condicionadas por rol, **Gestión de Áreas**, **Gestión de Usuarios** y **Gestión de Procesos Administrativos**.

## Página de una sección

Ejemplo:

# Trámites

```text
[Conocer pantalla]
[Operaciones]
[Conceptos]
[Practicar]
```

---

## Flujo recomendado

```text
SECCIÓN
   ↓
CONOCER PANTALLA
   ↓
Seleccionar elemento
   ↓
Entender función
   ↓
¿Quiero aprender a usarlo?
   ↓
Tutorial
   ↓
¿Quiero practicar?
   ↓
Simulación
```

---

## Conocer pantalla

La primera vista contiene:

* captura o reproducción;
* hotspots;
* resumen de la sección;
* navegación interna.

Al seleccionar:

### Guardar

> Conserva los cambios en el archivo Editable del documento.

**Relacionado**

→ Cómo guardar un documento editable.

---

## Operaciones

No presentar una enciclopedia.

Agrupar por objetivo.

Ejemplo, para la sección Trámites:

```text
Crear
• Iniciar un trámite interno
• Redactar un documento

Modificar
• Guardar un documento editable
• Editar el asunto de un trámite

Consultar
• Consultar el estado de un trámite
• Consultar quién tiene asignado un trámite

Finalizar / procesar
• Caratular un trámite
• Pasar un trámite a otra área
• Archivar un expediente
```

---

## Conceptos

Por ejemplo, para la sección Trámites:

* estados del trámite (Solicitud en posesión del solicitante, Solicitud en tramitación, Tramitación, Archivado, Se pidió archivar el expediente, Subsanación);
* diferencia entre trámite y expediente;
* tipos de asignación y de pase;
* entidades relacionadas (área, repartición, proceso administrativo).

---

## Practicar esta sección

No abrir directamente una simulación gigantesca.

Mostrar pequeños escenarios:

```text
Prácticas de Trámites

5 min
Guardar un documento editable

6 min
Caratular un trámite

4 min
Pasar un trámite a otra área
```

---

## Orientación

El explorador debe incluir breadcrumb:

```text
Explorar SELEX
→ Trámites
→ Pantalla X
```

Esto mantiene la ubicación perceptible.

---

# 11. CASOS FRECUENTES

Casos Frecuentes tendrá dos universos claramente separados.

# Casos frecuentes

```text
¿Qué necesitás?

[ HACER ALGO ]       [ SOLUCIONAR UN PROBLEMA ]
```

No deberían mezclarse visualmente en una única lista.

---

## A. Operaciones frecuentes

Categorías, alineadas a los módulos y flujos reales de SELEX (se reemplaza el listado original "Documentos / Firmas / Pendientes / Trámites / Administración" por uno que no fragmenta un mismo módulo en varias categorías ni omite flujos de peso):

### Trámites

Incluye iniciar, guardar documentos, caratular, consultar y archivar.

### Documentación

Incluye firmar, sellar, revisar y foliar (módulo Gestión de Documentación).

### Pases y asignaciones

Incluye pasar un trámite a otra área, asignarlo, reasignarlo y la asignación múltiple.

### Búsquedas

Incluye localizar trámites y documentos.

### Administración

Solo visible con rol administrativo; se despliega en sus tres módulos reales (Áreas, Usuarios, Procesos Administrativos).

---

## B. Problemas frecuentes

Categorías basadas en síntomas:

### No encuentro algo

### No puedo ejecutar una acción

### No aparece una opción

### Estado inesperado

### Otra persona no puede acceder

### Permisos / disponibilidad

---

## Filtros

Evitar filtros técnicos excesivos.

Recomendados:

* sección;
* operación/problema;
* rol, únicamente si aporta — dado el fuerte condicionamiento por rol que tiene SELEX (los tres módulos administrativos, la función de firma, el rol de asesor), este filtro probablemente sí aporte valor real desde el MVP, más allá de quedar como mejora de Fase 2;
* categoría.

El buscador interno permanece disponible.

---

## Ranking

Primero:

1. casos más consultados;
2. operaciones críticas;
3. contenido recomendado editorialmente;
4. resto por categoría.

Con analítica futura, el orden puede adaptarse.

---

## Operaciones frecuentes iniciales

1. Guardar un documento editable.
2. Redactar un documento.
3. Caratular un trámite.
4. Consultar firmas pendientes.
5. Consultar sellos pendientes de aplicar. **[Pendiente de confirmación funcional — ver nota en 5.6]**
6. Configurar una firma (rúbrica, 2FA, SELEX TokenFirma).
7. Entender y configurar el circuito de un documento (cadena de firmas).
8. Buscar un trámite o expediente (Gestión de Búsquedas).
9. Consultar quién posee o tiene asignado un trámite — resuelto: Detalle del trámite → sección Asignación ("Asignado a") y campo Ubicación.
10. Foliar un documento anexado (antes: "realizar una operación posterior sobre un documento terminado" — se precisa el nombre real de la operación).
11. Consultar el estado de un trámite y de un documento — resuelto: estados de trámite documentados en "Información del expediente"; estados de actividad (Pendiente / En ejecución / Completada) documentados en "Definición de un circuito".
12. Acceder a los documentos asociados a un trámite — resuelto: solapas "Documentos editables" y "Cuerpo expediente" del trámite.
13. Pasar un trámite a otra área (Pase por defecto / Pase específico).
14. Asignar varios trámites a la vez (asignación múltiple).

---

## Problemas frecuentes iniciales

1. No puedo firmar un documento.
2. No aparece la opción de firma.
3. No encuentro un documento.
4. Otra persona no encuentra el documento generado.
5. No sé quién debe firmar después.
6. No encuentro algo que debería aparecer en Documentación.
7. El documento o el trámite aparece en un estado que no comprendo.
8. No puedo editar un documento.
9. No aparece una acción determinada.
10. No encuentro un trámite.
11. El resultado de una búsqueda no muestra lo esperado.
12. Una operación está deshabilitada.
13. No puedo pasar el trámite a otra área.

Los diagnósticos de los ítems 1 a 12 ya cuentan con causas confirmadas por el Manual Operativo (no inventadas): están desarrolladas en el archivo de evaluación de esta estructura y deben incorporarse literalmente al redactar cada diagnóstico. A modo de resumen: la mayoría de los "no puedo" y "no aparece" remiten a que falta una función de usuario específica, a que el trámite no está asignado al usuario, a que la actividad del circuito todavía está "Pendiente" (no le llegó el turno), o a que existen documentos editables sin resolver que bloquean los pases. El ítem 13 (nuevo) remite específicamente a esta última causa: mientras existan documentos editables dentro del trámite, no pueden realizarse pases por defecto ni específicos hasta anexarlos, eliminarlos o foliarlos.

---

# 12. SISTEMA DE PROGRESO

La plataforma no necesita un "porcentaje de SELEX aprendido".

Ese modelo generaría sensación de curso obligatorio.

## Progreso que sí conviene guardar

### Tutorial

* tutorial iniciado;
* último paso visto;
* tutorial completado.

### Simulación

* iniciada;
* completada;
* último punto;
* nivel de ayuda utilizado, si fuese útil.

### Último contenido

Para ofrecer:

> Continuar donde dejaste.

### Historial

Opcional y secundario.

---

## Progreso que NO recomendaría inicialmente

```text
SELEX dominado: 37 %
```

Tampoco:

* puntos;
* niveles;
* rachas;
* calificaciones;
* ranking.

No responden al objetivo principal.

---

## Continuar

Solo aparece cuando existe algo pendiente.

```text
Continuar

Circuito de un documento
Paso 3 de 6

[Seguir]
```

Puede aparecer:

* Home;
* página de la sección;
* menú personal secundario.

---

## Tutoriales completados

Una marca discreta:

> ✓ Visto

No hace falta celebrarlo como una actividad escolar.

Open edX utiliza indicadores de finalización y la capacidad de reanudar desde el último contenido trabajado. La idea es útil para SELEX si se reduce a "continuar donde estaba", sin trasladar toda la lógica de calificaciones o curso. ([Open edX Documentation][1])

---

# 13. NAVEGACIÓN ENTRE CONTENIDOS

Cada contenido debería terminar respondiendo:

> **¿Qué querés hacer ahora?**

Pero con disciplina.

## Máximo recomendado

### Tres acciones principales.

Ejemplo:

```text
Terminaste de redactar.

¿QUÉ QUERÉS HACER AHORA?

[Guardar editable]
[Generar oficial e iniciar el circuito]
[Volver a Documentos editables]
```

---

## Tipos de relaciones

Cada relación debe tener significado.

### Siguiente

Paso natural.

### Alternativa

Otra decisión posible.

### Previa

Acción necesaria anteriormente.

### Solucionar

Problema asociado.

### Comprender

Información conceptual.

### Pertenece a

Sección.

### Practicar

Simulación.

---

## Prevención de ciclos

No utilizar algoritmos basados solamente en:

> "artículos similares".

Las relaciones principales deben ser editoriales.

Ejemplo:

```text
Redactar
    ↓
Guardar
    ↓
Generar oficial
```

Puede existir un enlace de regreso, pero no debe mostrarse como "siguiente recomendado".

---

## Contenido relacionado

Máximo:

* 3 acciones siguientes;
* 3 problemas relacionados;
* 3 conceptos avanzados.

No todos simultáneamente.

La prioridad depende del contexto.

---

# 14. EJEMPLO DE EXPERIENCIA COMPLETA

## Caso A

> "¿Cómo veo si tengo algo para firmar?"

### 1. Entrada

Home.

Ve inmediatamente:

> ¿Qué necesitás hacer?

Escribe:

> `tengo algo para firmar`

---

### 2. Resultado

El buscador detecta:

```text
intención = consultar
objeto = pendiente
tipo = firma
```

Muestra:

# Consultar firmas pendientes

### Respuesta rápida

> Gestión de Documentación → pestaña "Firmas pendientes" (o "Firmas aprobadas" si tenés un asesor que ya aprobó el documento).

**[Ver pasos]**

Secundario:

**[No encuentro esa opción]**

Si existe una práctica:

`Practicar`, visualmente secundaria.

---

### 3. Resolución rápida

Si la respuesta es suficiente, termina en aproximadamente 20–40 segundos.

No ve:

* progreso;
* explorador;
* teoría;
* simulador obligatorio.

---

### 4. Necesita ayuda

Selecciona:

> Ver pasos.

Tutorial de 3–5 pasos.

---

### 5. Sigue sin verlo

Selecciona:

> No encuentro esa opción.

Se abre diagnóstico:

```text
¿Qué ocurre?

○ No veo el ícono de Documentación en la barra lateral
○ Entro a Documentación pero la pestaña aparece vacía
○ Veo documentos pero no sé cuál me corresponde firmar
```

La primera opción remite a un problema de permisos (falta el Módulo de Gestión de Documentación o la función de firma); la segunda, a que el documento todavía está en estado "Pendiente" dentro de su circuito o retenido en aprobación de un asesor; la tercera, a revisar la columna "Tipo actividad" de la tabla.

---

### Resultado

Resuelve el problema sin haber recorrido la documentación completa.

---

## Caso B

> "Quiero aprender cómo funciona el circuito de firmas de un documento."

### 1. Entrada

Puede buscar:

> `circuito de un documento` o `cadena de firmas`

o entrar a:

> Explorar SELEX → Documentación

---

### 2. Página conceptual

# Circuito de un documento

Primero:

### En pocas palabras

Un circuito define qué actividades —Autor, Firmar, Sellar, Revisar, Foliar— deben cumplirse, y por parte de qué usuarios, para que un documento pueda foliarse dentro del expediente. Cuando el circuito está compuesto únicamente por actividades de firma realizadas por distintas personas en secuencia, se lo suele llamar "cadena de firmas" o "cadena de firmadores".

Después:

### Cómo funciona

Diagrama.

```text
Documento
   ↓
Circuito configurado (Autor, Sellado, Firma, Foliado...)
   ↓
Actividad 1 (a cargo de Usuario A)
   ↓
Actividad 2 (a cargo de Usuario B)
   ↓
Foliado
```

Reglas confirmadas por el Manual Operativo: cada actividad tiene tres estados (Pendiente / En ejecución / Completada); el orden de creación de las actividades define el orden en que deben completarse; y "Foliar" siempre depende de que la firma correspondiente se haya completado antes.

---

### 3. Tutorial

> Aprender a configurar el circuito de un documento.

Selecciona.

Ve pasos.

---

### 4. Información ampliada

Puede expandir:

* estados de cada actividad;
* permisos necesarios para cada acción (Autor, Firmar, Sellar, Revisar, Foliar);
* reinicio del circuito ("Recuperar edición");
* casos particulares (documentos importados como múltiples archivos que comparten un mismo circuito).

---

### 5. Practicar

Al terminar:

> Practicar circuito de un documento.

Simulación ficticia.

Objetivo:

> Configurá el escenario indicado.

---

### 6. Final

```text
✓ Práctica completada

Podés:
[Repetir]
[Ver problemas frecuentes]
[Volver a Documentación]
```

Aquí sí tiene sentido guardar progreso.

---

## Caso C

> "Quiero entender toda la sección de Trámites."

### 1. Entrada

Selecciona:

> Explorar SELEX.

Después:

> Trámites.

---

### 2. Landing de sección

# Trámites

Resumen breve.

Opciones:

```text
[Conocer esta pantalla]
[Operaciones]
[Conceptos]
[Practicar]
```

---

### 3. Conocer esta pantalla

Visualiza captura interactiva de la tabla de Gestión de Trámites (con sus cinco pestañas: Mis trámites, Bandeja de área, Enviados, Rechazados, Archivados).

Hotspots:

1. Mis trámites
2. Bandeja de área
3. Estado del trámite
4. Asignado a
5. Caratular
6. Más acciones

---

### 4. Selecciona Caratular

Recibe una explicación corta:

> Genera el número de expediente y la carátula del trámite. Requiere que el área sea mesa caratulante y que el usuario cuente con la función de caratular.

y:

> **Ver tutorial: Caratular un trámite**

---

### 5. Explora operaciones

Ve un mapa de procedimientos de Trámites agrupados por objetivo (crear, modificar, consultar, finalizar/procesar).

No un manual lineal.

---

### 6. Practicar

Abre:

# Prácticas de Trámites

Elige un escenario (por ejemplo, "Caratular un trámite").

---

### 7. Continuidad

Al volver otro día, Home puede mostrar:

> Continuar explorando Trámites.

No:

> Curso Trámites — 42 % completado.

---

# 15. MODELO DE DATOS CONCEPTUAL DEL CONTENIDO

La arquitectura debería evitar un modelo exclusivamente:

```text
Página
- título
- cuerpo
```

Eso sería demasiado rígido.

## Entidad principal: Contenido

```text
Contenido

IDENTIDAD
- ID
- título
- título corto
- slug
- descripción
- estado editorial
- versión
- fecha de actualización

CLASIFICACIÓN
- tipo de contenido
- sección SELEX (una de las ocho: Trámites, Documentación, Búsquedas,
  Analíticas, Solicitantes, Gestión de Áreas, Gestión de Usuarios,
  Gestión de Procesos Administrativos)
- pantalla relacionada
- manual de origen
- categoría
- subcategoría
- rol aplicable (por ejemplo: Gestor de expedientes, Autoridad de área,
  Asesor, Gestor de usuarios, Gestor de áreas, Gestor de procesos
  administrativos — usar los roles reales, no una etiqueta genérica)
- nivel de dificultad
- criticidad

BÚSQUEDA
- palabras clave
- sinónimos
- expresiones naturales
- verbos asociados
- intenciones
- términos alternativos
- preguntas frecuentes

CAPA RÁPIDA
- respuesta rápida
- ruta corta
- advertencia crítica

PROCEDIMIENTO
- requisitos
- pasos
- resultado esperado
- comprobaciones
- errores frecuentes

INFORMACIÓN AMPLIADA
- explicación
- permisos
- estados
- restricciones
- consecuencias
- excepciones
- notas

MULTIMEDIA
- capturas
- diagramas
- vídeos
- hotspots

INTERACTIVIDAD
- simulaciones relacionadas
- modo de simulación
- escenarios

RELACIONES
- sección padre
- acción previa
- acciones siguientes
- operaciones alternativas
- problemas relacionados
- conceptos relacionados
- tutorial relacionado
- simulación relacionada

TRAZABILIDAD
- fuente
- manual (Manual Administrativo / Manual Operativo)
- sección del manual (usar el mismo título de sección que en el manual
  de origen, para que la referencia cruzada sea directa)
- fecha de validación
- versión SELEX
- responsable editorial
- requiere revisión
```

El campo "rol aplicable" merece especial atención: dado lo condicionado por rol que está SELEX (los tres módulos administrativos solo son visibles con su rol correspondiente; firmar requiere la función de usuario de firma; ser asesor es un rol que se otorga automáticamente y no se elige de un listado), conviene que este campo use directamente el catálogo real de roles operativos y administrativos documentado en los manuales, y no una etiqueta libre.

---

## Entidades auxiliares

### Sección

```text
Sección
- nombre
- descripción
- pantallas
- operaciones
- conceptos
- prácticas
```

### Pantalla

```text
Pantalla
- nombre
- sección
- captura
- versión
- hotspots
```

### Hotspot

```text
Hotspot
- ID
- posición
- etiqueta
- explicación
- tipo
- contenido relacionado
```

### Simulación

```text
Simulación
- ID
- objetivo
- sección
- escenario
- estado inicial
- estados
- acciones
- feedback
- pistas
- condición de finalización
- contenido relacionado
```

### Relación

```text
Relación
- contenido origen
- contenido destino
- tipo
- prioridad
```

Esto convierte el contenido en una **red semántica controlada**.

---

# 16. COMPONENTES REUTILIZABLES

## SearchBar

Entrada principal de consultas del Centro de Ayuda (distinta del módulo de SELEX "Gestión de Búsquedas").

Debe ofrecer:

* autocompletado;
* consultas sugeridas;
* historial opcional.

---

## SearchSuggestion

Representa una interpretación de búsqueda.

Ejemplo:

> Ver firmas pendientes.

---

## QuickAnswer

Muestra la respuesta mínima.

Responsabilidad:

> resolver antes de profundizar.

---

## TutorialHeader

Contiene:

* título;
* sección;
* duración;
* dificultad;
* estado de progreso.

---

## TutorialStep

Unidad estándar del procedimiento.

Puede incluir:

* instrucción;
* explicación;
* captura;
* advertencia;
* comprobación.

---

## VerificationBlock

> Deberías ver...

Permite validar que el paso produjo el resultado correcto.

---

## InteractiveScreenshot

Gestiona:

* imagen;
* zoom;
* hotspots;
* adaptación responsive.

---

## Hotspot

Elemento interactivo individual.

---

## SectionExplorer

Página base de un módulo real de SELEX.

Coordina:

* pantalla;
* operaciones;
* conceptos;
* prácticas.

---

## QuickActionCard

Acceso desde Home o sección.

---

## CommonCaseCard

Representa:

* operación habitual;
* problema frecuente.

Debe diferenciar visualmente ambos tipos.

---

## DiagnosticFlow

Gestiona recorridos ramificados.

```text
síntoma
→ pregunta
→ respuesta
→ siguiente diagnóstico
```

---

## SimulatorShell

Marco común a todas las simulaciones.

Responsabilidades:

* indicar entorno de práctica;
* mostrar objetivo;
* controlar ayuda;
* reiniciar;
* salir.

---

## SimulatorScreen

Representación de una pantalla ficticia de SELEX.

---

## SimulatorFeedback

Feedback de:

* acierto;
* acción incorrecta;
* pista;
* finalización.

---

## ProgressIndicator

Solo muestra progreso local:

> Paso 3 de 6.

No progreso global obligatorio.

---

## ContinueCard

> Continuar donde dejaste.

---

## AdvancedInfo

Acordeón o panel para profundidad Nivel 3.

---

## RelatedAction

Representa una única relación contextual.

---

## NextActions

Máximo tres decisiones al final.

---

## Breadcrumb

Ubicación dentro de:

> Explorar SELEX → Sección → Pantalla.

---

## SourceReference

Permite relacionar el contenido con:

* manual;
* sección;
* versión.

Especialmente importante para mantenimiento.

---

# 17. QUÉ NO HACER

## 17.1. Replicar literalmente el índice de los manuales

Problema:

el índice refleja estructura documental, no intención humana.

---

## 17.2. Comenzar preguntando "¿Administrativo u Operativo?"

Muchos usuarios no saben qué clasificación corresponde.

Añade fricción antes de resolver.

---

## 17.3. Convertir cada concepto en una página

Generaría cientos de páginas pequeñas y relaciones difíciles de mantener.

Los elementos menores deben poder existir como:

* fragmentos;
* hotspots;
* componentes;
* secciones internas.

---

## 17.4. Mostrar todo en una página

Una página con:

* respuesta;
* pasos;
* diez capturas;
* simulador;
* FAQs;
* teoría;
* permisos;
* estados;
* referencias;

sería cognitivamente pesada.

Usar capas.

---

## 17.5. Poner simulaciones en todo

Una simulación cuesta desarrollar y mantener.

Debe reservarse para procesos con verdadero valor práctico.

---

## 17.6. Simular todo SELEX

El objetivo no es construir un segundo SELEX.

Solo reproducir las partes necesarias para enseñar.

---

## 17.7. Hotspots excesivos

Una imagen con veinte puntos se convierte en un mapa ilegible.

Agrupar.

---

## 17.8. Utilizar únicamente capturas

SELEX cambiará.

Una dependencia total de imágenes eleva enormemente el costo de actualización.

Combinar:

* texto;
* componentes;
* capturas;
* simulaciones.

---

## 17.9. Duplicar respuestas

No crear:

```text
Artículo: Guardar documento
FAQ: Guardar documento
Tutorial: Guardar documento
Caso frecuente: Guardar documento
```

con cuatro cuerpos independientes.

Debe existir un conocimiento principal reutilizable.

---

## 17.10. Recomendaciones automáticas irrelevantes

"También podría interesarte" no debe basarse únicamente en etiquetas coincidentes.

Utilizar relaciones editoriales.

---

## 17.11. Convertir el sitio en Moodle

No implementar por defecto:

* notas;
* certificados;
* cursos obligatorios;
* puntajes;
* porcentaje global;
* cronogramas.

Se toman patrones útiles de LMS, no su modelo completo.

---

## 17.12. Forzar práctica

Un usuario con urgencia no debería tener que completar una simulación para obtener una respuesta.

---

## 17.13. Ocultar la respuesta detrás de interacción

No obligar a:

> "Comenzar tutorial"

para descubrir una ruta que cabe en dos líneas.

---

## 17.14. Inventar comportamiento de SELEX

Todo procedimiento, estado, permiso o consecuencia debe trazarse a documentación validada.

Si no está confirmado:

> **[VALIDAR CONTRA MANUAL]**

---

## 17.15. Usar el mismo nombre para dos cosas distintas del sistema

No llamar "Buscar" al buscador del sitio si SELEX ya tiene un módulo real llamado "Gestión de Búsquedas"; no llamar "Documentos" a una categoría de ayuda si eso puede confundirse con el módulo "Gestión de Documentación"; no tratar "Administración" como un bloque único cuando en SELEX son tres módulos independientes con roles distintos. Cada vez que un nombre de la plataforma de ayuda pueda superponerse con el nombre de una pantalla, módulo o botón real de SELEX, debe resolverse la ambigüedad antes de publicar el contenido, priorizando siempre el nombre que usa el sistema real.

---

# 18. MVP VS FUNCIONALIDADES FUTURAS

# MVP

Objetivo:

> lanzar una plataforma pequeña que ya sea claramente mejor que los manuales tradicionales.

## Home

* buscador;
* accesos rápidos (Trámites, Documentación, Pases y asignaciones, Búsquedas, Analíticas, Administración condicional);
* Casos Frecuentes;
* Explorar SELEX.

## Contenido

Transformar primero las operaciones de mayor uso.

No todo el manual.

Por ejemplo:

* 20–30 respuestas/tutoriales prioritarios (incluyendo, como mínimo: guardar documento editable, caratular un trámite, pasar un trámite a otra área, asignación múltiple, configurar una firma, circuito de un documento, aplicar un sello, archivar/desarchivar);
* 15–20 casos frecuentes;
* 3–5 exploradores de secciones prioritarias (Trámites y Documentación deberían estar entre las primeras, por ser las de mayor frecuencia de uso);
* artículos conceptuales imprescindibles (estados del trámite, estados de una actividad del circuito, diferencia entre trámite y expediente).

Las cantidades se ajustarán luego del relevamiento.

---

## Buscador MVP

Debe manejar:

* palabras clave;
* sinónimos;
* preguntas habituales;
* ranking editorial;
* respuestas rápidas;
* sugerencias ante ambigüedad.

No requiere necesariamente un sistema conversacional avanzado para ser útil.

---

## Capturas / hotspots

Implementar desde MVP:

* InteractiveScreenshot;
* 3–5 exploradores con hotspots;
* capturas focalizadas en tutoriales.

---

## Simulaciones MVP

Recomendación:

### **2 o 3 simulaciones de alta calidad.**

No diez.

Candidatas (ajustadas respecto de la propuesta original: se reemplaza "Consultar acciones pendientes", de bajo valor simulable, por "Caratular un trámite"):

1. Guardar un documento editable (modo guiado).
2. Circuito de un documento / cadena de firmas (modo asistido).
3. Caratular un trámite (modo asistido).

Una simulación bien realizada aporta más que muchas superficiales.

Implementar modos:

* guiado;
* asistido.

---

## Progreso MVP

Guardar únicamente:

* último tutorial;
* paso actual;
* simulación iniciada/completada.

Mostrar:

> Continuar.

Nada más.

---

# Fase 2

## Buscador mejorado

* interpretación semántica;
* mejores consultas naturales;
* analítica de búsquedas sin respuesta;
* personalización contextual.

## Diagnóstico ramificado

* problemas frecuentes complejos;
* árboles de decisión.

## Más simulaciones

Expandir según:

* métricas;
* errores frecuentes;
* necesidades de capacitación;
* candidatas ya identificadas: sellado, búsqueda/localización de trámites, archivado/desarchivado.

## Explorar SELEX completo

Cubrir progresivamente las secciones principales, incluyendo Analíticas y Solicitantes, y — si la organización lo requiere — los tres módulos administrativos con contenido propio equivalente en profundidad al del Manual Administrativo.

## Historial / favoritos

Opcional.

## Contenido personalizado por rol

Dado que SELEX ya condiciona buena parte de su interfaz por rol (visibilidad de los tres módulos administrativos, función de firma, rol de asesor), esta personalización tiene una base de datos clara desde el día uno; puede adelantarse parcialmente si el campo "rol aplicable" del modelo de contenido (sección 15) se completa desde el MVP.

---

# Fase 3

## Asistente contextual

Un asistente podría utilizar la misma base documental para responder preguntas conversacionales.

Importante:

no debería reemplazar el contenido validado.

Debería enlazar a fuentes estructuradas.

---

## Simulaciones libres

Escenarios más amplios.

---

## Rutas de aprendizaje opcionales

Para onboarding institucional:

```text
Introducción
→ Trámites
→ Documentación
→ Pases y asignaciones
→ ...
```

Sin obligar a los usuarios habituales.

---

## Analítica avanzada

Detectar:

* búsquedas sin respuesta;
* pasos donde se abandona;
* hotspots más consultados;
* errores habituales en simulaciones.

Esto permitiría mejorar tanto la ayuda como eventualmente la propia UX de SELEX.

---

# 19. MATRIZ DE DECISIÓN

| Necesidad del usuario                 |      Respuesta rápida |                 Tutorial |               Hotspots |                  Simulación |  Explorador | Caso frecuente | Diagnóstico |
| ------------------------------------- | ---------------------: | -----------------------: | ----------------------: | ---------------------------: | -----------: | --------------: | -----------: |
| Saber dónde está una opción           |           ✓ Principal | ○ Solo si requiere pasos |             ✓ Muy útil |      ✗ Normalmente excesiva |           ✓ |              ○ |           ✗ |
| Ejecutar una tarea simple             |                     ✓ |                        ✓ |                      ○ |                           ○ |           ✗ |              ✓ |           ✗ |
| Aprender un proceso completo          |                     ○ |              ✓ Principal |                      ✓ |                           ✓ |           ○ |              ○ |           ✗ |
| Practicar un proceso                  |                     ✗ |                        ○ |                      ○ |                 ✓ Principal |           ○ |              ✗ |           ✗ |
| Comprender una pantalla               |                     ○ |                        ○ |            ✓ Principal |                           ○ | ✓ Principal |              ✗ |           ✗ |
| Dominar una sección                   |                     ○ |                        ✓ |                      ✓ |                           ✓ | ✓ Principal |              ○ |           ○ |
| Resolver un error                     | ✓ Diagnóstico inicial |                        ○ |                      ○ |       ○ Casos seleccionados |           ○ |              ✓ | ✓ Principal |
| No aparece una opción                 |                     ✓ |                        ○ | ✓ Si ayuda a localizar |               ✗ normalmente |           ○ |              ✓ |           ✓ |
| Comprender un concepto                |          ✓ definición |                        ○ |                      ○ |                           ✗ |           ○ |              ○ |           ✗ |
| Consultar una operación habitual      |           ✓ Principal |               ✓ opcional |                      ○ |                           ○ |           ○ |    ✓ Principal |           ✗ |
| Confirmar que hizo algo correctamente |                     ✓ |                        ✓ |    ✓ Captura resultado |                           ○ |           ✗ |              ○ |           ○ |
| Aprender diferencias entre funciones  |                     ✓ |                        ○ |                      ✓ | ✓ si decisión es importante |           ✓ |              ○ |           ○ |

### Leyenda

**✓ Principal:** formato preferido.

**✓:** aporta valor claro.

**○:** utilizar solamente cuando el contexto lo justifique.

**✗:** normalmente innecesario.

---

## Regla editorial derivada de la matriz

Al transformar una sección del manual, el equipo no debería preguntar:

> "¿Cómo convierto este capítulo en una página?"

Debe preguntar:

> "¿Qué necesidades del usuario aparecen en este capítulo?"

Luego clasificar cada una.

Ejemplo:

```text
Manual
↓
Se identifica una acción
↓
¿Puede responderse en pocas líneas?
→ Respuesta rápida

¿Tiene secuencia?
→ Tutorial

¿Tiene valor visual?
→ Captura / hotspot

¿Requiere práctica?
→ Simulación

¿Forma parte de una pantalla compleja?
→ Explorador

¿Existe una falla habitual asociada?
→ Caso frecuente / diagnóstico
```

Esta matriz debe convertirse en una herramienta editorial para toda la migración de los manuales.

---

# 20. PROPUESTA FINAL RECOMENDADA

## ¿Cómo debería estar organizada finalmente la plataforma?

En tres grandes modos implícitos:

```text
RESOLVER
APRENDER
EXPLORAR
```

El usuario no necesariamente tiene que elegirlos explícitamente.

La interfaz interpreta la intención a través de:

* buscador;
* Casos Frecuentes;
* accesos rápidos;
* Explorar SELEX.

---

## ¿Qué debería ver primero un usuario?

Primero:

> **¿Qué necesitás hacer?**

Después:

* búsqueda;
* acciones frecuentes;
* Casos Frecuentes.

Nunca inicialmente:

> Elegí Manual Administrativo u Operativo.

---

## ¿Cómo pasa de una respuesta rápida a información profunda?

Mediante revelado progresivo:

```text
PREGUNTA
   ↓
RESPUESTA RÁPIDA
   ↓
¿Necesita pasos?
   ↓
TUTORIAL
   ↓
¿Necesita comprender más?
   ↓
INFORMACIÓN AMPLIADA
   ↓
¿Necesita practicar?
   ↓
SIMULACIÓN
```

Cada nivel es opcional.

---

## ¿Cómo se integran tutoriales, hotspots y simulaciones?

No son tres alternativas competidoras.

Cumplen funciones distintas:

### Hotspot

> "¿Qué es esto?"

### Tutorial

> "¿Cómo hago esto?"

### Simulación

> "Quiero practicar hacerlo."

Por lo tanto:

```text
Explorador
   ↓
Hotspot
   ↓
Tutorial relacionado
   ↓
Simulación
```

o:

```text
Buscador
   ↓
Tutorial
   ↓
Captura focalizada
   ↓
Simulación opcional
```

---

## ¿Dónde entran los Casos Frecuentes?

Como acceso curado a necesidades de alto valor.

Separados en:

```text
QUIERO HACER ALGO

vs.

ALGO SALIÓ MAL
```

Casos Frecuentes no debe duplicar contenido.

Debe enlazar a:

* operación;
* tutorial;
* diagnóstico;
* respuesta rápida.

---

## ¿Cómo funciona Explorar SELEX?

Cada sección tendrá una pequeña landing:

```text
SECCIÓN

├── Conocer esta pantalla
├── Operaciones
├── Conceptos
└── Practicar
```

Desde un hotspot:

```text
Elemento
↓
Explicación
↓
Tutorial
↓
Práctica
```

Esto permite transformar SELEX en algo que puede ser progresivamente comprendido visualmente.

---

## ¿Cómo evitamos que el sistema se vuelva complejo?

Aplicando siete restricciones estructurales (se agrega una respecto de la versión original, derivada del punto 17.15):

1. **Una necesidad principal por pantalla.**
2. **Máximo tres siguientes acciones.**
3. **Simulaciones solo donde aportan aprendizaje real.**
4. **Información avanzada colapsada.**
5. **Un único conocimiento reutilizado en varios contextos.**
6. **Navegación primaria pequeña.**
7. **Ningún nombre de la plataforma de ayuda debe superponerse con el nombre real de un módulo, pantalla o botón de SELEX.**

La complejidad puede existir en el modelo interno.

No debe trasladarse íntegramente a la interfaz.

---

## ¿Qué construiría primero?

### Paso 1 — Inventario

Transformar los manuales en un inventario estructurado:

```text
Secciones (los ocho módulos reales de SELEX)
Pantallas
Operaciones
Problemas
Conceptos
Permisos
Estados
Relaciones
```

---

### Paso 2 — Mapa de necesidades

Extraer preguntas reales.

Ejemplo:

```text
¿Cómo hago X?
¿Dónde está X?
¿Qué significa X?
¿Por qué no puedo X?
¿Qué hago después de X?
```

---

### Paso 3 — Núcleo de contenido

Crear aproximadamente 20–30 operaciones prioritarias con:

* respuesta rápida;
* pasos;
* imágenes;
* relaciones.

---

### Paso 4 — Home + buscador

Permitir encontrar ese contenido inmediatamente.

---

### Paso 5 — Casos Frecuentes

Construir sobre el mismo contenido.

---

### Paso 6 — Exploradores

Crear 3–5 secciones prioritarias (Trámites y Documentación primero).

---

### Paso 7 — Simulaciones

Desarrollar **2–3 simulaciones excelentes** (Guardar documento editable, Circuito de un documento, Caratular un trámite), no una reconstrucción completa de SELEX.

---

# MAPA MAESTRO DE LA PLATAFORMA

```text
CENTRO DE AYUDA SELEX
│
├── HOME
│   │
│   ├── Buscador principal
│   │
│   ├── Accesos rápidos
│   │   ├── Trámites
│   │   ├── Documentación
│   │   ├── Pases y asignaciones
│   │   ├── Búsquedas
│   │   ├── Analíticas
│   │   └── Administración — según rol
│   │
│   ├── Casos frecuentes
│   │   │
│   │   ├── Quiero hacer algo
│   │   └── Algo salió mal
│   │
│   ├── Continuar
│   │   └── solo si existe actividad previa
│   │
│   └── Explorar SELEX
│
├── BUSCAR
│   │
│   ├── Interpretación de intención
│   │
│   ├── Respuesta directa
│   │   │
│   │   ├── Respuesta rápida
│   │   │
│   │   ├── Ver pasos
│   │   │
│   │   ├── Practicar — si corresponde
│   │   │
│   │   └── No encuentro / solucionar
│   │   │
│   │   └── Relacionado
│   │
│   ├── Consulta ambigua
│   │   └── Selector de intención
│   │
│   └── Sin resultado
│       ├── Reformulación
│       ├── Sugerencias
│       └── Explorar categorías
│
├── CASOS FRECUENTES
│   │
│   ├── OPERACIONES
│   │   ├── Trámites
│   │   ├── Documentación
│   │   ├── Pases y asignaciones
│   │   ├── Búsquedas
│   │   └── Administración — según rol
│   │
│   └── PROBLEMAS
│       ├── No encuentro
│       ├── No puedo
│       ├── No aparece
│       ├── Estado inesperado
│       └── Permisos / disponibilidad
│
├── CONTENIDO
│   │
│   ├── Respuesta rápida
│   │
│   ├── Tutorial
│   │   │
│   │   ├── Respuesta inicial
│   │   ├── Requisitos
│   │   ├── Pasos
│   │   │   ├── texto
│   │   │   ├── captura
│   │   │   └── hotspot
│   │   │
│   │   ├── Resultado esperado
│   │   ├── ¿No ocurrió?
│   │   ├── Practicar
│   │   ├── Información ampliada
│   │   └── ¿Qué hacer ahora?
│   │
│   ├── Problema / diagnóstico
│   │   ├── Síntoma
│   │   ├── Pregunta
│   │   ├── Ramificación
│   │   └── Solución
│   │
│   ├── Artículo conceptual
│   │
│   └── Referencia
│
├── EXPLORAR SELEX
│   │
│   ├── Sección
│   │   │
│   │   ├── Resumen
│   │   │
│   │   ├── Conocer pantalla
│   │   │   ├── Captura
│   │   │   ├── Hotspots
│   │   │   └── Elementos
│   │   │
│   │   ├── Operaciones
│   │   │   └── Tutoriales
│   │   │
│   │   ├── Conceptos
│   │   │
│   │   └── Practicar
│   │       └── Simulaciones
│   │
│   └── Las ocho secciones reales
│       ├── Trámites
│       ├── Documentación
│       ├── Búsquedas
│       ├── Analíticas
│       ├── Solicitantes
│       ├── Gestión de Áreas — según rol
│       ├── Gestión de Usuarios — según rol
│       └── Gestión de Procesos Administrativos — según rol
│
├── SIMULADOR
│   │
│   ├── Aviso entorno de práctica
│   ├── Objetivo
│   ├── Pantalla ficticia
│   ├── Estado
│   ├── Acciones
│   ├── Feedback
│   ├── Pistas
│   ├── Reiniciar
│   └── Finalización
│       ├── Repetir
│       ├── Volver al tutorial
│       └── Acción siguiente
│
└── CONTINUIDAD
    │
    ├── Último tutorial
    ├── Paso actual
    ├── Simulación iniciada
    └── Continuar
```

Los manuales siguen existiendo conceptualmente por debajo:

```text
MANUAL OPERATIVO ──────┐
                       ├── FUENTES DE CONOCIMIENTO
MANUAL ADMINISTRATIVO ─┘
                              ↓
                      CONTENIDO ESTRUCTURADO
                              ↓
          ┌───────────────────┼──────────────────┐
          ↓                   ↓                  ↓
       BUSCAR              APRENDER           EXPLORAR
```

Esta separación es fundamental.

Los manuales dejan de ser la **interfaz de navegación**, pero continúan siendo parte de la **trazabilidad documental**.

---

# FLUJO MAESTRO DEL USUARIO

```text
                         NECESIDAD
                             ↓
                    ¿CÓMO ENTRA?
                             ↓
        ┌────────────────────┼─────────────────────┐
        ↓                    ↓                     ↓
      Buscar          Caso frecuente        Explorar SELEX
        │                    │                     │
        └─────────────┬──────┴─────────────┬───────┘
                      ↓                    ↓
              INTERPRETAR INTENCIÓN    SECCIÓN
                      ↓                    ↓
                RESPUESTA RÁPIDA      CONOCER PANTALLA
                      │                    ↓
                      │                 HOTSPOTS
                      │                    ↓
              ¿RESUELVE NECESIDAD?    OPERACIÓN
                 ↙          ↘             │
               SÍ            NO           │
               ↓              ↓           │
              FIN          TUTORIAL ←─────┘
                              ↓
                     PROCEDIMIENTO PASO A PASO
                              ↓
                       RESULTADO ESPERADO
                              ↓
                        ¿SALIO BIEN?
                       ↙          ↘
                     NO            SÍ
                     ↓              ↓
                DIAGNÓSTICO     ¿QUIERE PRACTICAR?
                     ↓           ↙             ↘
                  SOLUCIÓN      NO              SÍ
                     │          ↓                ↓
                     └──────→ CONTINUAR      SIMULACIÓN
                                  │                ↓
                                  │          FEEDBACK / PISTAS
                                  │                ↓
                                  │          COMPLETAR OBJETIVO
                                  │                │
                                  └───────┬────────┘
                                          ↓
                              ¿QUÉ QUERÉS HACER AHORA?
                                          ↓
                              máximo 3 acciones relevantes
                                          ↓
                                         FIN
```
