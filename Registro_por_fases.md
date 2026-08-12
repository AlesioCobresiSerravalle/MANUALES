## Acceso al sistema — Ampliación (Fase 0: Reconocimiento)
<!-- Enrutamiento: transversal. La descripción de la barra lateral, tarjetas de
acceso rápido y Perfil corresponde a AMBOS manuales. El inventario de módulos
administrativos (Áreas, Procesos, Usuarios) se profundiza en el Manual Administrativo;
el inventario de módulos operativos (Trámites, Documentación, Búsquedas,
Analíticas, Solicitantes) se profundiza en el Manual Operativo. -->

### Discrepancia de URL con el manual
[DISCREPANCIA CON MANUAL: ambos manuales indican la URL de acceso como
"selex.nubecenter.com.ar" / "https://selex.nubecenter.com.ar/". El entorno
observado responde en **https://selex.nube.center/**. Verificar cuál es la URL
oficial vigente y unificar en los manuales.]

### Pantalla de inicio (dashboard)
Al ingresar, la pantalla principal muestra un saludo personalizado
("Buenas tardes [Nombre]") y, debajo, el tablero de **Tarjetas de acceso rápido**
agrupadas por área. Cada grupo lleva el nombre del área (p. ej. **Ministerio
Genérico**, **Dirección General de Administración**, **Coordinación de
Presupuesto**) y expone tarjetas hacia los módulos operativos disponibles para
esa área, cada una con su ícono, título e ícono de flecha para ingresar:

- **1 – TRÁMITES:** "Módulo para la visualización y manipulación de trámites en
  sus diferentes estados."
- **2 – DOCUMENTACIÓN:** "Módulo para la visualización, aprobación, firma y
  protocolizado de documentos pertinentes."
- **3 – BUSQUEDAS:** "Modulo para la búsqueda y el acceso a la información de
  todos los trámites (expedientes y solicitudes) de las reparticiones."

[CAPTURA: Dashboard de inicio con el saludo y las tarjetas de acceso rápido
agrupadas por área.]

### Barra lateral de navegación (Menú de Opciones)
El menú de opciones es una barra vertical de íconos sobre el margen izquierdo.
Al posar el cursor sobre cada ícono se despliega su rótulo (tooltip). Los íconos
observados, de arriba hacia abajo, son:

- **1 – Inicio:** regresa al dashboard de tarjetas de acceso rápido.
- **2 – Trámites:** al posar el cursor despliega el listado de reparticiones/áreas
  habilitadas para elegir sobre cuál abrir el módulo de Trámites.
- **3 – Analíticas:** acceso al módulo de analíticas.
- **4 – Documentación:** despliega el mismo listado de reparticiones/áreas para
  elegir sobre cuál abrir el módulo de Documentación.
- **5 – Solicitantes:** acceso al módulo de solicitantes.
- **6 – Gestionar Areas:** acceso al Módulo de Gestión de Áreas (administrativo).
- **7 – Gestionar Procesos Administrativos:** acceso al Módulo de Gestión de
  Procesos Administrativos (administrativo).
- **8 – Gestionar Usuarios:** acceso al Módulo de Gestión de Usuarios (administrativo).
- **9 – Perfil:** en el extremo inferior, muestra el DNI del usuario y abre la
  pantalla de Perfil (`/mi-cuenta`).
- **10 – Contacto:** ícono inferior de contacto.

Observación: los tres íconos de gestión (Áreas, Procesos, Usuarios) sólo se
muestran a usuarios con el rol administrativo correspondiente.

[CAPTURA: Barra lateral con el tooltip "Gestionar Areas" (o equivalente) visible.]
[CAPTURA: Tooltip del ícono Trámites/Documentación desplegando el listado de
reparticiones seleccionables.]

### Perfil (`/mi-cuenta`)
La pantalla de Perfil se organiza en las siguientes secciones:

**1 – Encabezado:** nombre completo del usuario y botón **"Cerrar sesión"**
(margen superior derecho).

**2 – Tarjetas de rol por área:** una tarjeta por cada área en la que el usuario
tiene asignación. Cada tarjeta muestra el **nombre del área**, la **repartición**
a la que pertenece y el **SAF** (o "Sin SAF"), y dos columnas:
- **Roles:** el/los rol/es operativos del usuario en esa área (p. ej.
  *Autoridad de área*, y en su caso *Secretario*).
- **Módulos:** acordeones expandibles (Analíticas, Trámites, Búsquedas,
  Documentación, Solicitantes) que al desplegarse listan las **funciones de
  usuario** habilitadas en ese módulo para esa área.

**3 – Configuración de firmas:**
- **Rúbrica:** previsualización de la imagen de rúbrica cargada, con botón de
  **eliminar** (papelera) y de **editar** (lápiz). [ACCIÓN QUE REQUIERE
  CONFIRMACIÓN: eliminar/reemplazar rúbrica.]
- **Autenticación 2FA:** indica el estado del usuario ("Usted se encuentra
  autenticado" / "no autenticado").
- **SELEX TokenFirma:** botones de descarga de la aplicación de firma digital
  para **Windows**, **MacOS**, **Linux (Ubuntu/Debian)** y del instructivo
  **Documentación**. [ACCIÓN QUE REQUIERE CONFIRMACIÓN: cualquier descarga.]

**4 – Configuración de asesores:** tabla **Asesores** con columnas *Documento*,
*Nombre del asesor*, *Área del asesor* y *Área que asesora*, con botón de editar
(lápiz). Con estado vacío muestra "No se añadieron asesores".

**5 – Información Personal** (solapas **Información** e **Historial**), con botón
de editar (lápiz): *Nombre*, *Apellido*, *Correo Electrónico*, *Teléfono*,
*Documento*, *CUIL*, *Ciudad*, *C. P.*, *Nacimiento*, *Domicilio* y el
desplegable *"Se administra desde"*.

**6 – Módulos administrativos:** tarjetas de los roles administrativos del
usuario (*Gestor de procesos administrativos*, *Gestor de usuarios*,
*Gestor de areas*), cada una con su alcance (p. ej. "Todas las reparticiones")
y un ícono de información.

[CAPTURA: Perfil — tarjetas de rol por área con un acordeón de módulo desplegado.]
[CAPTURA: Perfil — sección Configuración de firmas (Rúbrica, 2FA, SELEX TokenFirma).]
[CAPTURA: Perfil — Configuración de asesores + Información Personal.]
[CAPTURA: Perfil — Módulos administrativos.]

[VERIFICAR: la solapa "Historial" de Información Personal no fue abierta en esta
fase; documentar su contenido en una pasada posterior.]




## Módulo de Gestión de Áreas — Ampliación (Fase 1)
<!-- Enrutamiento: Manual Administrativo. Amplía "Módulo de Gestión de Áreas",
"Crear un área", "Funciones de área", "Configuraciones avanzadas",
"Deshabilitar área" y "Versionado". -->

### Ruta de acceso
Barra lateral → ícono **Gestionar Areas** (URL: `/gestion-areas`). Requiere el
rol administrativo **Gestor de áreas**; el ícono no se muestra a usuarios sin él.

### Pantalla principal del módulo
El encabezado muestra el título **"Repartición: [nombre]"** y, sobre el margen
superior derecho, los botones **"Nueva versión"** y **"Más acciones"**. Debajo se
ubica la barra de controles:

- **1 – Repartición:** desplegable que lista todas las reparticiones que el
  usuario administra. (En el entorno se observaron, entre otras: *A Prueba*,
  *Banco Rioja*, *Departamento de Asuntos Jurídicos*, *Gestión de Asuntos
  Testeables*, *Jefatura de Gabinete*, *Ministerio B* a *Ministerio F*, etc.)
- **2 – Versión:** desplegable que lista las versiones de la repartición. Cada
  versión lleva un indicador de color: **verde** = versión habilitada vigente;
  **gris** = versión anterior (no editable ni habilitada). Se observaron
  *Versión 3* (habilitada), *Versión 2* y *Versión 1*.
- **3 – Alternador de vista Arbol / Tabla.**
- **4 – Indicadores de estado** (margen derecho): estado de edición
  (p. ej. **"Editable parcial"** con ícono de lápiz) y estado de habilitación
  (**"Habilitado"** con punto verde).

**Botón "Más acciones"** despliega:
- **Info de Repartición** (ver más abajo).
- **Nueva Repartición** — abre el formulario de alta de repartición.
  [ACCIÓN QUE REQUIERE CONFIRMACIÓN: crear repartición.]

[CAPTURA: Pantalla principal de Gestión de Áreas (repartición "A Prueba",
vista Árbol) con botones Nueva versión / Más acciones y los indicadores
"Editable parcial" y "Habilitado".]
[CAPTURA: Desplegable de Versión mostrando el punto verde (habilitada) vs. gris.]

### Info de Repartición (solo lectura, con opción de Editar)
La opción **Más acciones → Info de Repartición** abre el modal
**"Información de repartición"** con:
- **Información General:** *Nombre de la repartición* y *Código de la repartición*.
- **Códigos de Caratulación** (tabla *Código* / *Descripción*). Tooltip ⓘ:
  "Códigos que se utilizaran para la generación de números de expedientes
  iniciados por la repartición".
- **Códigos de SAF** (tabla *Número* / *Nombre*). Tooltip ⓘ: "Sistemas de
  Administracion Financieros existentes dentro de la repartición".
- Pie: botones **"Cancelar"** y **"Editar"**.
  [ACCIÓN QUE REQUIERE CONFIRMACIÓN: Editar guarda cambios en la repartición.]

[CAPTURA: Modal "Información de repartición" con tablas de Caratulación y SAF.]

### Vista Árbol y selección de área
La vista **Arbol** muestra el organigrama de la repartición (áreas como tarjetas
con *Nombre* y *Código*, unidas por conectores). Una barra flotante ofrece:
**Centrar**, **Zoom in**, **Zoom out**, **Expandir**, **Búsqueda**, **Colapsar**
y **Orden** (desplegable).

Al hacer click sobre una tarjeta de área se abre un panel lateral derecho
**"Usted se encuentra posicionado en el área: [nombre]"**. Las opciones que
ofrece dependen del estado de la versión (ver "Comportamiento según estado"):
- **Información de área**
- **Configuración avanzada**

[CAPTURA: Vista Árbol con panel lateral de un área seleccionada.]

### Información de área (formulario)
El modal **"Información de área"** contiene:

**Información de área:**
- **Nombre**
- **Código** (ⓘ: "Código de identificación del área")
- **Jerarquía** (desplegable; en el ejemplo "Otras") [VERIFICAR: listado
  completo de opciones de Jerarquía; en modo lectura el desplegable no se expande]
- **Código de caratulación** (desplegable)
- **Número de SAF** (desplegable; en el ejemplo "Sin SAF")
- **Autoridad del área pertenece a otra área** (ⓘ: "Area en la cual reside la
  autoridad firmante de los documentos que se crearán dentro del área actual. Se
  compartirán las bandejas de entre ambas áreas de forma automática.")

**Funciones del área** (casillas, cada una con su tooltip ⓘ):
- **Inicia trámites en nombre del área** — "El área tendrá la competencia de
  iniciar un trámite para un tipo de proceso administrativo mediante una nota de
  solicitud."
- **Es mesa caratulante** — "El área tendrá la competencia de caratular trámites."
- **Gestiona solicitudes de agentes externos** — "El área tendrá la competencia
  de iniciar trámites en nombre de partes interesadas externas a la organización,
  así como también de aprobarlos y rechazarlos."

**Información de Contacto** (opcional): *Correo Electrónico*, *Teléfono*,
*Ciudad*, *C. P.*, *Domicilio*.

[DISCREPANCIA CON MANUAL: el manual enumera las funciones de área en un "cuadro"
resumen sin transcribirlas. El sistema expone exactamente TRES funciones con los
textos de ayuda citados arriba; conviene reemplazar el cuadro genérico por estas
descripciones literales.]

[CAPTURA: Modal "Información de área" completo (campos + Funciones del área +
Información de Contacto).]

### Configuración avanzada del área
El modal **"Configuraciones avanzadas"** (título en pantalla:
"Configuraciones avanzadas") muestra, bajo el nombre del área:
- **Su Mesa de Entrada es:** (desplegable "Área"). ⓘ: "El área definida a
  continuación como Mesa de Entrada recibirá todos los trámites que se envíen a
  la bandeja de [área]."
- **Visualiza bandejas de las siguientes áreas:** (desplegable "Areas"). ⓘ:
  "[área] podrá ver y manipular todos aquellos trámites que ingresen en las
  bandejas de las áreas seleccionadas a continuación."
- Pie: **"Cancelar"** y **"Editar"**.
  [ACCIÓN QUE REQUIERE CONFIRMACIÓN: Editar guarda la configuración de bandejas.]

[CAPTURA: Modal "Configuraciones avanzadas" con Mesa de Entrada y Visualiza
bandejas.]

### Vista Tabla
La vista **Tabla** presenta un **buscador** ("Buscar... nombre de área") con
botón de reinicio de filtros, y una tabla con columnas: **Código**, **Área**,
**SAF**, **Bandejas compartidas** y **Mesa de Entrada**. Cada fila incluye dos
íconos de acción: un **engranaje** (tooltip "configuraciones avanzadas", abre el
modal de Configuración avanzada) y un **ⓘ** (abre "Información de área"). Al pie,
paginación: **Primera / Página N / Última**.

[DISCREPANCIA CON MANUAL: el manual indica que la vista Tabla habilita opciones
de "Bandejas compartidas", "Directores" y "Mesa de entrada". En el sistema las
columnas observadas son Código, Área, SAF, Bandejas compartidas y Mesa de
Entrada; NO se observó una columna/opción "Directores". Verificar si "Directores"
fue removido o se muestra en otro contexto.]

[CAPTURA: Vista Tabla con columnas e íconos de acción por fila.]

### Comportamiento según estado de la versión (observado)
Sobre una versión **habilitada** y marcada como **"Editable parcial"**, el panel
lateral de un área ofrece únicamente **Información de área** y **Configuración
avanzada**; NO aparece la opción **"Agregar área"** ni acciones de edición
estructural o de **deshabilitar área**. Esto es coherente con lo que indica el
manual sobre habilitación: para modificar la estructura (agregar/quitar áreas,
funciones, deshabilitar) es necesario crear una **nueva versión editable** desde
**"Nueva versión"**.

[VERIFICAR: documentar el formulario "Agregar área" (Ubicación en el organigrama:
área padre / áreas hijas), el flujo "Deshabilitar área" y el diálogo de
confirmación de "Nueva versión" — todos requieren una versión editable, que se
genera con una acción de escritura pendiente de confirmación / entorno de prueba.]



## Gestión de Áreas — Versionado, Agregar/Deshabilitar/Mover área (Fase 1, ampliación)
<!-- Enrutamiento: Manual Administrativo → Versionado, Crear un área, Deshabilitar área.
Fuente: comportamiento observado en el sistema (web). -->

### Versionado: crear una nueva versión editable
Con una versión **Habilitada** seleccionada, al presionar **"Nueva versión"** el
sistema muestra el diálogo de confirmación:

> **¿Está seguro de que desea crear una nueva version de este organigrama?**
> ⓘ *Se creará una copia exacta de la ultima versión de este organigrama.*
> Botones: **"Cancelar"** / **"Confirmar"**

Al **Confirmar**, se crea la versión siguiente (p. ej. *Versión 4*) como **copia
exacta** de la anterior. La nueva versión queda en estado **"Editable"** (verde,
con ícono de lápiz) y **"Deshabilitado"** (punto gris). Recién en este estado se
habilitan las acciones de edición estructural.

Al pasar a una versión editable aparecen dos controles adicionales en el
encabezado: **"Habilitar versión"** (izquierda de "Nueva versión") y **"+ Añadir"**
(extremo derecho de la barra de estado), además de opciones nuevas en el panel
lateral de cada área.

> **Nota de operación:** habilitar la nueva versión con **"Habilitar versión"**
> es la acción que la pone en vigencia. Mientras permanezca "Deshabilitado", la
> versión anterior sigue siendo la vigente para la operación real.

[CAPTURA: Diálogo de confirmación de "Nueva versión".]
[CAPTURA: Encabezado en versión editable ("Editable"/"Deshabilitado",
"Habilitar versión", "+ Añadir").]

### Opciones del panel lateral según el tipo de nodo (versión editable)
En una versión editable, al seleccionar un área el panel lateral ofrece un
conjunto de botones que **depende de la posición del área en el organigrama**:

- **Área raíz / padre** (p. ej. "Prueba"): **Agregar área**, **Información de
  área**, **Configuración avanzada**.
- **Área hija / nodo inferior** (p. ej. "Zz-prueba-area Documentacion"): además
  de las anteriores, **Deshabilitar área** y **Mover área**.

[CAPTURA: Panel lateral de un área hija con las 5 opciones.]

### Agregar área (formulario "Nueva área")
El botón **"Agregar área"** abre el modal **"Nueva área"** con las siguientes
secciones y campos (los marcados con * son obligatorios):

**Ubicación en organigrama:**
- **Área padre** * (ⓘ: "El área a crear tendrá como padre la siguiente área").
  Se precarga con el área desde la que se invocó el alta.
- **Área hija** * (desplegable con botón de limpiar ×).

**Información de área:**
- **Nombre** *
- **Código** * (ⓘ: "Código de identificación del área")
- **Jerarquía** * — desplegable con las opciones: *Gobernación, Vicegobernación,
  Jefatura de Gabinete, Ministerio, Asesoría, Secretaría, Dirección,
  Subsecretaría, Otras, Coordinación*.
- **Código de caratulación** (opcional)
- **Número de SAF** * (por defecto "Sin SAF")
- **Autoridad del área pertenece a otra área** (opcional; ⓘ: "Area en la cual
  reside la autoridad firmante de los documentos que se crearán dentro del área
  actual. Se compartirán las bandejas de entre ambas áreas de forma automática.")

**Funciones del área:** *Inicia trámites en nombre del área* (marcada por
defecto), *Es mesa caratulante*, *Gestiona solicitudes de agentes externos*.

Pie: **"Cancelar"** / **"Añadir"**.
[ACCIÓN QUE REQUIERE CONFIRMACIÓN: "Añadir" crea el área en el organigrama.]

[CAPTURA: Modal "Nueva área" completo.]
[CAPTURA: Desplegable "Jerarquía" con sus 10 opciones.]

### Deshabilitar área (mensajes del sistema)
El botón **"Deshabilitar área"** (disponible sobre áreas hijas en versión
editable) abre el diálogo **"Importante!"**:

> **Se deshabilitara el área [nombre]. ¿Desea continuar?**
> ⓘ *Todos los usuarios dentro área quedarán desasignados de la misma.*
> ⓘ *Solo es posible deshabilitar el área si no existen trámites asignados a la
> misma o documentacion asignada a la misma con actividades a la espera de
> completarse.*
> Botones: **"Cancelar"** / **"Deshabilitar"**

[ACCIÓN QUE REQUIERE CONFIRMACIÓN: "Deshabilitar" desactiva el área y desasigna
a sus usuarios.]

[CAPTURA: Diálogo "Importante!" de Deshabilitar área.]

### Mover área
El botón **"Mover área"** (áreas hijas, versión editable) abre el modal
**"Mover área"**:
- **ÁREA A MOVER:** muestra el nombre del área y su código (chip).
- Indicador visual de reubicación (flecha ↓).
- **Nuevo padre** * (desplegable): área que pasará a ser el nuevo padre.
- **Mover con todos sus hijos** (interruptor; activado por defecto): si está
  activo, el subárbol completo del área se mueve junto con ella.
- Botones: **"Cancelar"** / **"Confirmar"**.
[ACCIÓN QUE REQUIERE CONFIRMACIÓN: "Confirmar" reubica el área en el organigrama.]

[CAPTURA: Modal "Mover área".]

<!-- Observación de fuente: "Mover área" y la exposición diferenciada de opciones
según nodo raíz/hijo no figuran en el manual de referencia; se documentan por
observación directa del sistema. -->

## Gestión de Usuarios

**Ruta de acceso:** Barra lateral izquierda → ícono **Gestionar Usuarios** → `/gestion-usuarios`
**Propósito:** Administrar los usuarios del sistema: alta, edición, asignación de roles operativos por área y de módulos administrativos, y baja.

### 1 – Pantalla principal (listado de usuarios)

Encabezado **Gestión de Usuarios** con botón **Alta de usuario** (arriba a la derecha) y un buscador **Buscar... DNI, nombre, apellido**.

La tabla presenta las siguientes columnas, todas con encabezado que actúa como botón de ordenamiento:

- **1 – DNI:** documento del usuario (badge redondeado).
- **2 – Nombre**
- **3 – Apellidos**
- **4 – Roles:** muestra los roles asignados (ej.: *Gestor de procesos administrativos*, *Autoridad de área en Area Dashboard 1*, *Gestor de expedientes en Coord...*). Cuando hay varios, se resume con un contador **+N** (ej.: **+5**).
- **5 – Último editor:** usuario que realizó la última modificación.
- **6 – Modificación:** fecha y hora (formato `d/m/aaaa hh:mmhs`); trae un indicador de orden por defecto.
- **7 – Estado:** badge (observado: **Habilitado**).
- **8 – Firma:** estado de autenticación de firma (observado: **No Autenticado** en usuarios sin 2FA configurado).
- **9 – Acceso al detalle:** ícono de flecha (**→**) al final de cada fila; abre la ficha del usuario.

Pie de tabla con paginación: **Primera**, navegación **‹ / ›**, **Página N** y **Última**.

[CAPTURA: Listado de Gestión de Usuarios con columnas y paginación]

### 2 – Alta de usuario

Ruta: botón **Alta de usuario** → `/gestion-usuarios/alta`. Pantalla **Alta Usuario** con solapa **Información** y sección **Información Personal**.

Campos:

- **Nombre** * (obligatorio)
- **Apellido** * (obligatorio)
- **Correo Electrónico** * (obligatorio)
- **Teléfono** (opcional; placeholder `Ej: (+54) 9 0000 00-0000`)
- **Tipo** * — desplegable con opciones: **DNI**, **PASAPORTE**
- **Número** * (obligatorio)
- **CUIL** * (obligatorio)
- **Ciudad**, **Provincia**, **País**, **C. P.** (opcionales)
- **Nacimiento** — selector de fecha (`dd/mm/aaaa`)
- **Calle**, **Altura**, **Piso**, **Dpto.** (opcionales)
- **Se administra desde** — desplegable buscable con la repartición que administra al usuario (lista de reparticiones del sistema).

Acciones: **Crear** (confirma el alta — acción de escritura) y **Cancelar**.

[CAPTURA: Formulario Alta Usuario con todos los campos]

### 3 – Detalle del usuario

Ruta: flecha **→** en una fila → `/gestion-usuarios/usuario/{DNI}`. Encabezado con el nombre completo del usuario. Solapas: **Información** y **Historial**. Arriba a la derecha: botones **Asignar a Área** y **Dar de baja**.

**Solapa Información → Información Personal** (vista de lectura, con ícono lápiz de edición): Nombre, Apellido, Correo Electrónico, Teléfono, Documento (tipo + número), CUIL, Ciudad, C. P., Nacimiento, Domicilio, Se administra desde.

**Solapa Historial → Últimas modificaciones:** registro de cambios del usuario.

**Sección Módulos administrativos:** lista los módulos administrativos asignados; si no hay, muestra *"Este usuario no cuenta con módulos administrativos asignados."* Botón **+** para asignar un módulo administrativo.

[CAPTURA: Ficha de usuario, solapa Información]

### 4 – Asignar rol operativo (Asignar a Área)

Botón **Asignar a Área** → modal **Añadir Rol**.

**Sección "Selección de área":** desplegables **Repartición** * (obligatorio), **SAF (opcional)**, **Jerarquía (opcional)** y **Área** * (obligatorio). SAF, Jerarquía y Área quedan deshabilitados hasta elegir la Repartición ("Seleccione una repartición primero"); al elegirla, **Área** se puebla con las áreas de esa repartición. Al seleccionar el área se muestra un panel de confirmación con **Reparticion**, **Area nombre** y **Area codigo**.

**Sección "Selección de rol":**

- **Rol** * — opciones: **Gestor de expedientes** y **Autoridad de área**.
- **Cargo** — desplegable de cargos institucionales: Gobernador, Vicegobernador, Jefe de Gabinete, Ministro, Secretario, Subsecretario, Director General, Coordinador General, Director General de Administración, Contador General de la Provincia, Tesorero General de la Provincia, Asesor General de Gobierno, Presidente, Presidente de la Cámara de Diputados, Vicepresidente Primero, Vicepresidente Segundo, Vicepresidente, Vocales, Prosecretario.

**Sección "Selección de módulos y roles":** al elegir un rol se despliega una matriz de módulos (con switch de activación) y permisos (checkbox con ícono ⓘ de ayuda). Los módulos son:

**Módulo de Analíticas** — *"Modulo para visualización de analíticas"*
- Visualización de analíticas de la repartición
- Visualización de analíticas del área y sus bandejas
- Visualización de analíticas de usuarios del área

**Módulo de Búsquedas** — *"Modulo para la búsqueda y el acceso a la información de todos los trámites (expedientes y solicitudes) de las reparticiones."*

**Módulo de Trámites y Documentación** — *"Módulos para la visualización y manipulación de trámites... junto a la visualización, revisión, aprobación, firma y protocolizado de sus documentos."* Contiene las secciones:
- **firma:** Firmar digitalmente / Firmar múltiples documentos / Firmar electrónicamente
- **trámites:** Asignar expediente / Reasignar expediente / Archivar expedientes / Crear trámites en nombre del área / Crear trámites reservados / Migrar procesos administrativos
- **sellado:** Sellar decretos con número de decreto / Sellar notas / Sellar dictámenes / Sellar disposiciones / Sellar resoluciones
- **visualización:** trámites intervenidos (tramitación completa) / trámites intervenidos (hasta última intervención) / trámites iniciados por la repartición (tramitación completa) / trámites iniciados por el SAF del área (tramitación completa)
- **descargas:** Descargar expedientes / Descargar documentos
- **reportes:** Generación de reportes del área y sus bandejas

Acciones del modal: **Cancelar** y **Añadir** (confirma la asignación — acción de escritura).

[CAPTURA: Modal Añadir Rol con matriz de módulos y permisos]

### 5 – Módulos administrativos

Botón **+** en la sección **Módulos administrativos** → menú con tres opciones: **Gestor de procesos administrativos**, **Gestor de usuarios**, **Gestor de areas**.

Cada opción abre un modal **Asignar "<módulo>"** con (según el módulo) una sección **Funciones Generales** (aplican a todo el sistema) y una sección **Funciones específicas por repartición** con botón **Agregar Repartición**. Este último abre un buscador cuya primera opción es **Todas las reparticiones**, seguida de las reparticiones individuales; al elegir una se agrega un bloque de funciones marcables para ese alcance. Acciones: **Cancelar** y **Asignar Rol**.

- **Gestor de usuarios** — General: *Edición de información propia*. Por repartición: Alta de usuarios, Asignar funciones administrativas de la repartición, Asignar funciones operativas de la repartición, Autoasignación de funciones administrativas, Autoasignación de funciones operativas, Cerrar sesión de usuarios, Desbloquear usuarios, Edición de información del usuario, Visualización de usuarios (marcado por defecto).
- **Gestor de areas** — General: *Crear nueva repartición*. Por repartición: Crear versión de organigrama, Edición de áreas de la repartición, Ver organigrama (por defecto).
- **Gestor de procesos administrativos** — sin Funciones Generales. Por repartición: Creación de versión de proceso administrativo, Crear tipo de proceso administrativo, Edición de flujogramas, Eliminación de flujogramas, Ver tipos de procesos administrativos (por defecto).

[CAPTURA: Menú "+" de Módulos administrativos y modal de asignación con "Todas las reparticiones"]

### 6 – Observaciones

- Los textos de ayuda (ⓘ) de cada permiso describen su alcance exacto (transcritos en el anexo de permisos).
- La flecha **→**, el botón **Dar de baja** y todas las confirmaciones (**Crear**, **Añadir**, **Asignar Rol**) son acciones de escritura: documentadas hasta el punto previo a confirmar;




