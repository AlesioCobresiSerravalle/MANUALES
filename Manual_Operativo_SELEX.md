SELEX
Manual del Usuario Operativo


# Introducción

## ¿Qué es SELEX?

El sistema SELEX nace de la necesidad de modernizar y optimizar las prácticas convencionales de gestión en las organizaciones. En un mundo donde la agilidad, eficiencia y sostenibilidad son primordiales, SELEX apunta a revolucionar la forma en que se realizan y monitorean procesos y trámites dentro de una organización.

SELEX está diseñado para adaptarse a la mayoría de las organizaciones, particularmente aquellas que luchan con la cotidianidad de procesos presenciales basados en papel. SELEX no es solo un sistema; es una filosofía que entiende las complejidades y desafíos de las organizaciones modernas y ofrece soluciones digitales para enfrentarlos. En su núcleo, busca transformar, mejorar y llevar a las organizaciones al futuro de la gestión digital.

Uno de los pilares de SELEX es su enfoque en la experiencia del usuario. A través de interfaces gráficas intuitivas y un diseño UX/UI amigable, se asegura que los usuarios puedan adaptarse rápidamente al sistema. La curva de aprendizaje es deliberadamente corta, para que la transición de procesos tradicionales a digitales sea fluida y sencilla.

## Visión de SELEX

SELEX aspira a lograr la completa digitalización de procesos y trámites que tradicionalmente se realizan en papel. La motivación subyacente es múltiple:

- **Economía y sostenibilidad:** al reducir o eliminar el uso excesivo de papel, no solo se logran ahorros significativos en costos, sino que también se da un paso importante hacia prácticas más sostenibles y respetuosas con el medio ambiente.
- **Optimización del tiempo:** los módulos están diseñados para minimizar los tiempos de tarea, aportando orden y estructura a cada proceso. Esto resulta en una gestión más rápida y eficiente.
- **Empoderamiento del personal:** SELEX busca mejorar la experiencia laboral al simplificar y agilizar las tareas, permitiendo que los miembros de la organización se centren en actividades de mayor valor agregado.
- **Acceso y perdurabilidad de la información:** el sistema garantiza que la información generada esté fácilmente accesible, bien organizada y resguardada, eliminando los riesgos asociados con el almacenamiento físico.
- **Transparencia total:** con SELEX, cada paso y cada acción quedan registrados y son trazables. Esto no solo promueve la rendición de cuentas, sino que también permite identificar cuellos de botella y áreas de mejora.

# Acceso al sistema

SELEX es un entorno multiplataforma accesible desde un navegador web, tal como Google Chrome. Para acceder a la plataforma se debe ingresar la URL del sistema.

**Pendiente de verificación:** existen dos URL registradas para el acceso al sistema (`https://selex.nubecenter.com.ar/` y `https://selex.nube.center/`). Se recomienda confirmar con el equipo funcional cuál es la URL oficial vigente antes de publicar este manual.

Nuestro usuario debe haber sido dado de alta previamente por un Gestor de Usuarios de SELEX. Si se está ingresando al sistema por primera vez, se debe ingresar el usuario y la contraseña, siendo el DNI nuestro número de identificación:

- **Usuario:** DNI
- **Contraseña:** Selex@DNI

El usuario es el número de DNI y la contraseña es "Selex@DNI" (con "Selex" comenzando en mayúscula). Luego de completar ambos campos, se debe hacer clic en "Iniciar sesión".

Al ingresar por primera vez, el sistema solicitará el cambio de la contraseña actual por una nueva. La nueva contraseña debe cumplir, como mínimo, con las siguientes condiciones:

- 12 caracteres de largo.
- 1 letra mayúscula.
- 1 letra minúscula.
- 1 dígito.
- 1 carácter especial.

Una vez realizado el cambio, el sistema enviará un correo electrónico para confirmar que la dirección proporcionada es válida y corresponde al usuario de SELEX registrado.

[CAPTURA: pantalla de inicio de sesión de SELEX]

## Elementos generales de la pantalla principal

Dependiendo de los roles y funciones que se le hayan asignado desde la administración del sistema, al ingresar el usuario visualiza los siguientes elementos comunes a toda la operatoria de SELEX:

- **Menú de Opciones (barra lateral de navegación):** barra vertical de íconos ubicada sobre el margen izquierdo de la pantalla. Desde aquí se accede a los módulos operativos habilitados según los roles y funciones que se le hayan asignado al usuario: **Trámites** (al posar el cursor se despliega el listado de reparticiones/áreas habilitadas, para elegir sobre cuál abrir el módulo), **Analíticas**, **Documentación** (con el mismo listado de reparticiones/áreas), **Solicitantes**, además del ícono de **Inicio** (regresa al tablero de tarjetas de acceso rápido), **Perfil** (muestra el DNI del usuario y abre "Mi cuenta") y **Contacto**. Si el usuario cuenta además con algún rol administrativo, en la misma barra aparecerán también los íconos de los módulos administrativos correspondientes (ver el Manual Administrativo).
- **Tarjetas de acceso rápido:** debajo de un saludo personalizado, se despliega un tablero de tarjetas agrupadas por área, cada una con acceso directo a los módulos operativos disponibles para esa área: **Trámites** (visualización y manipulación de trámites en sus diferentes estados), **Documentación** (visualización, aprobación, firma y protocolizado de documentos) y **Búsquedas** (búsqueda y acceso a la información de todos los trámites de las reparticiones).
- **Leyes y normativas:** conjunto de leyes y normas de la administración pública disponible para consulta.
- **Perfil ("Mi cuenta"):** desde el ícono de Perfil de la barra lateral se accede a la información de los roles asignados por repartición y área, a la edición de los datos personales, a la configuración de asesores y de firmas (rúbrica, autenticación de doble factor, aplicación de firma digital) y al cierre de sesión. El detalle completo de esta pantalla se desarrolla en la sección "Configuración de firmas", dentro de "Gestión de Documentación".

[CAPTURA: dashboard de inicio con el saludo personalizado y las tarjetas de acceso rápido agrupadas por área]
[CAPTURA: barra lateral de navegación con los íconos de los módulos operativos]

# Gestión de Trámites

El módulo de Trámites representa la esencia de la gestión avanzada dentro del sistema. Se llama **expediente** a todo trámite que cuenta con un número, lo cual en el sistema se traduce en la carátula generada automáticamente, firmada y foliada. Mientras un trámite no cuenta con ese número, se lo denomina **solicitud**.

Un trámite se puede iniciar por:

- Gestión de Trámites (trámite interno).
- SELEX Ciudadano.
- Mesa de entrada, como solicitud de una persona física o jurídica.

## Inicio de trámite desde Gestión de Trámites

El término "trámite interno" se refiere a aquellos trámites en los que la parte interesada es un área de la administración pública, es decir, el solicitante es un área en lugar de una persona física o jurídica. Si el área cuenta con la función de área "Inicia trámites en nombre del área", podrá dar comienzo a un trámite, anexando por ejemplo una nota de solicitud en caso de ser necesario. Este módulo posibilita tanto iniciar trámites como darles seguimiento.

Para iniciar un trámite interno se debe hacer clic en el botón **"Iniciar Trámite"**. A continuación:

1. Se debe completar toda la información referida a la "Información del trámite". Los campos son el **"Asunto del trámite"**, que será el que aparecerá como asunto sobre la carátula y en otras partes del sistema, y el **"Área iniciadora"**, que será el nombre del área que figurará como iniciadora del trámite en la carátula y en otras partes del sistema. Por defecto figura el área de la cual depende el área actual o, en su defecto, el área actual.
2. A continuación, se debe seleccionar el **Tipo de Proceso Administrativo** correspondiente. Se listarán únicamente aquellos procesos previamente creados en el Módulo de Gestión de Procesos Administrativos que cumplan con las siguientes condiciones:
   - El proceso debe estar configurado para ser caratulado en la misma repartición en la que se encuentra el usuario actual (definido, en la configuración del proceso, dentro del campo "Área que caratula").
   - El proceso debe tener habilitada la opción "Inicia área" en su configuración de Parte Interesada.
   - El proceso debe encontrarse en estado habilitado.

   Al seleccionar el tipo de proceso, se visualiza a la derecha de la pantalla el flujograma o "camino" administrativo que seguirá el trámite.
3. Finalmente, se hace clic en el botón **"Crear trámite"**.

[CAPTURA: formulario de inicio de un trámite interno, con la Información del trámite y el flujograma del proceso a la derecha]

## Tabla Gestión de Trámites

Una vez creado el trámite, se lo podrá ver en la tabla de trámites del área en la cual se inició. Existen cinco pestañas donde se listan los trámites según su clasificación:

- **1 – Mis trámites:** trámites (caratulados o no) que han sido creados o solicitados por el área y se encuentran en el área actual, asignados al usuario actual. Columnas: *Nro expediente* (si ya fue asignado), *Asunto* (el indicado al iniciar el trámite), *Tipo de trámite* (tipo de proceso administrativo definido), *Creación* (repartición y SAF que creó el trámite), *Asignado por* (indica cómo llegó el trámite a estar asignado a ese usuario: asignación manual de otro usuario, autoasignación desde la bandeja del área, o desde una bandeja compartida), *Estado trámite* (estado actual), *Asignación* (fecha en que fue asignado al usuario) e *ID* (identificador unívoco del trámite interno).
- **2 – Bandeja de área:** todos los trámites (caratulados o no) creados/solicitados por el área y que se encuentran actualmente en ella, ya sea asignados al usuario actual, a otro usuario del área, o sin asignar. Columnas: *Nro expediente*, *Tipo de trámite*, *Asunto*, *Asignado en* (área en la que se asignó el trámite), *Asignado a* (usuario que tiene en su posesión el trámite y puede editarlo), *Creación* (repartición y área en la que se originó), *Estado trámite* (tramitación, subsanación, etc.), *Asignado el día* (fecha y hora de la asignación al usuario), *Ingreso al área* (fecha y hora en que el trámite ingresó al área), *Área previa* (área antecesora), *Salida área previa* (fecha y hora en que salió del área anterior), *Actividad* (acción que debe realizarse en el trámite, por ejemplo "Caratulación") e *ID*.
- **3 – Enviados:** todos los trámites que ya no se encuentran en el área, ya sea porque se crearon desde la misma o porque fueron enviados para su intervención en otra área.
- **4 – Rechazados:** todos los trámites que fueron creados o solicitados por el área y que fueron rechazados sin llegar a convertirse en expedientes.
- **5 – Archivados:** todos los trámites que fueron archivados por el área, ya sea porque completaron el circuito administrativo o por otros motivos.

[CAPTURA: tabla de Gestión de Trámites del área, mostrando las cinco pestañas]

## Caratulación

La acción de "Caratular" está disponible sobre un trámite cuando se cumplen las siguientes tres condiciones:

1. El área actual cuenta con la función de área "Es mesa caratulante".
2. Es la encargada de la caratulación para el tipo de proceso administrativo seleccionado en el trámite creado.
3. El usuario actual cuenta con la función de usuario de caratular.

El proceso de caratulación genera un PDF de carátula para el trámite actual. La carátula es un documento generado automáticamente por el sistema, junto con la asignación del número de expediente, y una vez creada no puede eliminarse.

Desde el menú desplegable **"Más acciones"** del trámite se pueden encontrar diferentes opciones, como por ejemplo "Editar asunto" (disponible mientras el trámite no haya sido caratulado). Para caratular se debe presionar en el botón **"Caratular"**, lo que abre el formulario correspondiente.

**Campos del formulario de caratulación:**

- **Código:** desplegable con los códigos de caratulación correspondientes al área iniciadora del trámite.
- **Número:** una vez elegido el código de caratulación, el sistema recomienda el número de expediente siguiente al último ingresado manualmente para ese código de la repartición. La numeración es incremental por cada código de caratulación con que cuente la repartición desde la que se está caratulando. Si se ingresa un número menor al sugerido, el sistema lo permite, aunque muestra un mensaje informativo al usuario; esta flexibilidad es necesaria por la convivencia entre expedientes digitales y en papel, que puede requerir el uso de numeración anterior por motivos administrativos.
- **Pivot:** se genera y recalcula automáticamente en función del número ingresado en el campo "Número".
- **Año:** desplegable precargado con el año en curso.
- **Bloque "Número Recomendado":** de solo lectura, muestra el Código, Número, Pivot y Año sugeridos según el último número cargado manualmente para esa repartición, a modo de referencia mientras se completan los campos anteriores.

Una vez completados los datos, se debe presionar en **"Generar"**. El sistema despliega entonces un diálogo de confirmación titulado **"¡Importante!"**, con el texto "Estos son los datos que se usarán para crear el trámite ¿Desea continuar?" y un resumen del Número de trámite, Tipo de trámite, Asunto, Iniciador y Fecha de iniciación. Al presionar **"Continuar"**, el sistema confirma la operación con el mensaje **"Carátula anexada correctamente"** y genera automáticamente un documento de tipo Carátula, en formato PDF y de solo lectura, con membrete institucional y una tabla con el Código, el Número, el Año y los datos de fecha de inicio, iniciador y asunto del trámite.

**Pendiente de verificación:** en el formulario de carga, el tercer campo se denomina "Pivot", pero en el PDF de carátula generado la misma columna figura rotulada como "Tipo"; se recomienda confirmar si se trata del mismo dato con una denominación distinta según la vista, para unificar la terminología utilizada de cara al usuario.

Como consecuencia de la caratulación:

- El trámite pasa a tener un **Número** de expediente asignado (con el formato, por ejemplo, "MG-00008-7-2026").
- Su **Estado** cambia a "Solicitud en tramitación".
- El sistema reasigna automáticamente el trámite al usuario que realizó la caratulación, registrando el motivo "Se inició la caratulación del expediente" y el tipo de asignación "Pase específico solicitud (Para caratulación)".
- El botón "Caratular" de la barra superior es reemplazado por el botón **"Migrar proceso administrativo"** (ver "Migrar de tipo de proceso administrativo" más adelante).
- El diagrama de circuito del trámite resalta el nodo correspondiente a la actividad en curso (en este caso, "Caratulación") y muestra el siguiente paso previsto (por ejemplo, "Enviar a archivo").

Luego de generada la carátula, se abre automáticamente el circuito de firma del documento de carátula. Hasta que dicho documento no sea firmado y anexado al cuerpo del expediente mediante la función de Caratular, el trámite continuará siendo una solicitud, y ningún documento del expediente podrá foliarse.

[CAPTURA: menú "Más acciones" de un trámite, mostrando la opción "Editar asunto"]
[CAPTURA: formulario de Caratulación con los campos Código/Número/Pivot/Año y el bloque "Número Recomendado"]
[CAPTURA: diálogo "¡Importante!" con el resumen de datos previo a confirmar la caratulación]
[CAPTURA: documento PDF de Carátula generado, con membrete, tabla de datos, Fecha de inicio, Iniciador y Asunto]
[CAPTURA: detalle del trámite ya caratulado, con Número asignado, Estado "Solicitud en tramitación" y el diagrama de circuito resaltando la actividad en curso]

# Visualización y manejo de un trámite

Dentro de un trámite se encuentran cuatro solapas: **Detalle**, **Cuerpo expediente**, **Documentos editables** e **Historial administrativo**.

## Detalle

El detalle del trámite ofrece un pantallazo general de este: en qué área se encuentra actualmente, qué usuario lo tiene en su poder, cuál es su asunto, en qué actividad del proceso administrativo se encuentra, entre otros datos. El encabezado muestra el título "Trámite de [Tipo de proceso]" junto con un badge de estado (por ejemplo, "Solicitud en posesión del solicitante").

Los botones de acción disponibles en la parte superior varían según a quién se encuentre asignado el trámite: si está asignado a un usuario puntual, aparecen los botones **"Pase por defecto"**, **"Pase específico"**, **"Caratular"** (o "Migrar proceso administrativo" si ya fue caratulado) y **"Más acciones"**; si el trámite está sin asignar y se encuentra en la bandeja del área, esos botones desaparecen y únicamente queda disponible el botón **"Asignar"**.

### Información del expediente

- **Número:** hace referencia al número de expediente; este se asigna al momento de generar la carátula. En caso contrario, figura "Sin asignar".
- **Asunto:** es el que se colocó al iniciar el trámite; puede modificarse mientras no se haya anexado la carátula al cuerpo del expediente, desde "Más acciones" → "Editar asunto".
- **Iniciado por:** hace referencia al método de iniciación: "Trámite Interno", "Mesa de entrada" o "Ciudadano" (a través de SELEX Ciudadano).
- **Área Iniciadora:** señala el área que dio inicio al trámite.
- **SAF:** muestra el número de SAF correspondiente al iniciador del trámite.
- **Repartición Iniciadora:** indica la repartición desde la cual se inició el trámite.
- **Ubicación:** señala el área y la repartición en donde el trámite se encuentra actualmente.
- **Estado:** refleja el estado del proceso administrativo. Los estados posibles son:
  - **Solicitud en posesión del solicitante:** el trámite no fue caratulado (es una solicitud) y puede ser editado por el solicitante. Si el solicitante es un área, indica que el trámite se encuentra en el área solicitante; si fue iniciado por SELEX Ciudadano, indica que el ciudadano puede modificar los documentos del trámite (útil cuando falta documentación). Se llega a este estado con un pase del tipo "Pase específico" → "Solicitante".
  - **Solicitud en tramitación:** el trámite aún no fue caratulado y ya no está en posesión del solicitante; se encuentra siendo tramitado por alguna área.
  - **Tramitación:** el expediente ya fue caratulado y está siendo procesado con normalidad. Puede salir de este estado por subsanación (una vez subsanado, regresa a tramitación, salvo que se solicite archivo) o por petición de archivo (si se niega el archivo, regresa a tramitación).
  - **Archivado:** el expediente ya caratulado es enviado a archivo luego de ser tramitado. Puede llegar a este estado por defecto (Tramitación → Archivo) o por haberse solicitado su archivo (Tramitación → Se pidió archivar el expediente → Archivo).
  - **Se pidió archivar el expediente:** ocurre cuando un área que está tramitando el expediente considera que el área archivadora debe archivarlo (generalmente por algún motivo que interrumpe el circuito normal). Se produce con un pase del tipo archivo, subtipo solicitud: "Pase específico" → "Archivo".
  - **Subsanación:** ocurre cuando un área que está tramitando el expediente encuentra necesario subsanarlo y realiza un pase de subsanación al área pertinente: "Pase específico" → "Subsanar".

### Asignación

Es la información de la asignación actual del trámite, es decir, de cómo llegó a estar asignado a un determinado usuario o a la bandeja de entrada de un área.

- **Asignado a:** usuario que tiene la posesión del trámite, o bien "Sin asignar (en la bandeja del área)".
- **Asignado por:** usuario que determinó que el trámite quedara asignado al usuario indicado en "Asignado a" (el usuario ejecutor de la asignación). Este campo, junto con los siguientes, solo se muestra cuando se realizaron asignaciones posteriores al pase al área; cuando el trámite recién llega al área, únicamente figura "Asignado a".
- **Motivo:** motivo de la asignación, indicado por el usuario ejecutor; si no lo especifica, el sistema coloca uno por defecto.
- **Tipo de asignación:** se define según cuál era la información de asignación del trámite antes de ejecutarse la asignación actual: *Asignación* (el trámite estaba asignado al usuario que ejecutó la asignación), *Reasignación* (estaba asignado a otro usuario distinto del ejecutor) o *Asignación desde bandeja del área* (se encontraba sin asignar, en la bandeja del área). Entre paréntesis se muestra además el subtipo, referido al destino de la asignación: *Autoasignación* (el ejecutor se asignó el trámite a sí mismo), *Asignación* (el ejecutor se lo asignó a otro usuario) o *Desasignación* (el ejecutor dejó el trámite en la bandeja del área, sin asignarlo a nadie). Por ejemplo, el campo puede mostrar el valor "Asignación (Desasignación)".
- **Fecha:** fecha en la que se ejecutó la asignación.

### Ingreso al área

Lista información sobre el ingreso del trámite al área actual. Entre paréntesis se muestran las acciones que desencadenan cada estado.

- **Tipo de pase:** en primer lugar se indica el tipo de pase, y entre paréntesis el subtipo por el cual el trámite ingresó al área:
  - **Pase de área:** se realizó un pase de área del trámite — *Por defecto* ("Pase por defecto") o *Personalizado* ("Pase específico" → "Área personalizada").
  - **Pase específico solicitud:** corresponde a pases específicos previos a la caratulación del expediente — *A parte interesada área* (trámite interno; "Pase específico" → "Solicitante"), *A parte interesada ciudadano* (SELEX Ciudadano; "Pase específico" → "Solicitante") o *Para caratulación* ("Pase específico" → "Área Caratulante").
  - **Operación de archivo:** *Desarchivo del expediente* ("Desarchivar"), *Se solicita* ("Pase específico" → "Solicitar archivado"), *Archivado por finalización* ("Archivar" con tipo Finalización) o *Archivado por "otro"* ("Archivar" con tipo Otro).
  - **Subsanación:** *Se solicita* ("Pase específico" → "Solicitar subsanación").
- **Motivo:** texto que el usuario ejecutor coloca en el campo "motivo de los pases".
- **Usuario ejecutor:** usuario que ejecutó la acción que dio lugar al pase, es decir, quien determinó que el trámite ingresara al área actual.
- **Área ejecutora:** área desde la cual se ejecutó el pase, es decir, el área en la que estuvo el trámite antes de llegar al área actual.
- **Fecha:** fecha y hora en que el trámite ingresó al área actual.

### Actividad

- **Nombre:** nombre de la actividad que se encuentra actualmente en proceso.
- **Descripción:** descripción que el Gestor de procesos administrativos le dio a la actividad al cargar el flujograma (si la tuviera).

## Documentos editables

Esta es la solapa que se utiliza día a día para el manejo de los documentos que, en cierto punto, podrán o no formar parte del cuerpo del expediente, dado que mientras un documento sea editable podrá ser eliminado. Un documento deja de ser editable cuando se aplicaron todas las firmas configuradas sobre él y se anexa al cuerpo del expediente mediante el botón "Foliar". La manipulación de los documentos, junto con todas las funcionalidades que se explican a continuación, puede llevarse a cabo siempre y cuando el trámite se encuentre "asignado" al usuario.

Cada documento existente se muestra como una tarjeta desplegable con tres bloques de información:

- **Contenido:** tres indicadores — **Editable**, **Oficial** y **Anotaciones** — cada uno con un ícono de verificación cuando la versión correspondiente del archivo existe, o atenuado cuando no está disponible.
- **Circuito:** listado numerado de los intervinientes; cada fila muestra el nombre del usuario y hasta tres íconos de acción, correspondientes a las operaciones "Autor", "Firmar" y "Foliar".
- **Propiedades:** el campo *Tipo* del documento (por ejemplo, "Por defecto" o "Carátula").

Cada tarjeta cuenta además con un botón **"Abrir"**, que lleva a la vista de edición o visualización del documento, con sus solapas de Circuito, Información e Historial.

**Consideraciones importantes:** un documento creado manualmente (tipo "Por defecto") nace únicamente con versión Editable, mientras que un documento generado automáticamente por el sistema (por ejemplo, la Carátula) nace únicamente con versión Oficial. Al crear cualquier documento, manual o automático, el sistema asigna automáticamente al usuario creador las tres operaciones del circuito: Autor, Firmar y Foliación, lo cual queda registrado en la solapa "Historial" propia del documento.

**Pendiente de verificación:** no pudo determinarse si existe algún flujo que permita a un documento de tipo "Por defecto" obtener también una versión Oficial por una vía distinta a "Generar oficial", ni en qué momento exacto del circuito podría ocurrir esa conversión.

[CAPTURA: solapa "Documentos editables" con dos tarjetas desplegadas, una de tipo "Carátula" y otra "Por defecto", mostrando los bloques Contenido/Circuito/Propiedades]

### Crear documentos

Haciendo clic en el botón **"Nuevo Documento"** se abre una ventana en la que se define, en primera instancia, si se desea crear un documento, importarlo o buscarlo entre los ya existentes. SELEX cuenta con un procesador de texto incorporado, con funcionalidades equivalentes a las de los procesadores de texto más conocidos (Word, LibreOffice Writer, Documentos de Google, etc.); al confirmar la creación de un documento, este se abre en dicho editor embebido.

#### Opción 1: Crear documento

Se presentan dos opciones: utilizar una plantilla preestablecida que contiene el encabezado del área y el membrete institucional ("Documento con membrete"), o partir de un documento en blanco. Para ambos casos se deben definir:

- **Nombre del documento:** por defecto se configura con el nombre del documento seleccionado, con posibilidad de modificarlo.
- **Tipo de documento:** por defecto se configura como "Por defecto". El tipo seleccionado define qué sellos podrán aplicarse posteriormente sobre el documento.

#### Circuito, Información e Historial

Al elegir, por ejemplo, "Documento con membrete" y presionar "Crear", se abre una ventana con tres solapas:

1. **Procesador de texto:** hoja para redactar el contenido del documento, con una lógica de funcionamiento equivalente a la de los procesadores de texto conocidos. Es importante presionar el ícono de "Guardar" luego de redactar o editar el documento, ya que en caso contrario se perderán los cambios.

2. **Información:** muestra los tres tipos de archivo que puede tener un documento:
   - **Editable:** permite la modificación de su contenido; su extensión puede ser .doc, .docx o .xls. Un documento cuenta con archivo editable si, para su creación, se eligió "Crear documento" (generándose internamente un .doc) o "Importar documento" con un archivo de extensión editable (.doc, .docx, .xls). Una vez finalizada la edición del archivo editable —creado o importado—, se debe presionar "Generar oficial" para convertirlo en PDF.
   - **Oficial:** permite la aplicación de firmas electrónicas, digitales y sellados; su extensión es PDF y no admite modificaciones de contenido. Dentro del sistema, los archivos oficiales son los que reciben las firmas y los sellos; por lo tanto, el cuerpo del expediente de cada trámite está conformado por los archivos oficiales de cada documento foliado. Un documento cuenta con archivo oficial si, a partir de un archivo editable, se presionó "Generar oficial", o si se eligió "Importar documento" con un archivo ya en formato PDF.
   - **Anotaciones:** permite aplicar anotaciones sobre el último documento oficial existente; su extensión es PDF. Se utiliza para agregar observaciones, ideas o comentarios, marcar cambios necesarios, corregir errores o destacar secciones sobre un PDF, y tiene utilidad hasta el momento en que el documento se folia.

   Además, en esta solapa se muestran las **Propiedades** del documento: el *Tipo de documento* (Nota, Resolución, etc.), definido al momento de su creación y modificable posteriormente, y los *atributos* que pueda tener (Tipo de Orden de Pago, Importe, Nro. SIDIF, etc.), que permiten, cuando se definen, una búsqueda más específica de trámites o documentos desde el módulo de Búsquedas. En la vista individual del documento, la solapa Información muestra la sección **Archivos**, con las tres versiones (Editable, Oficial, Anotaciones), cada una con un ícono de "ojo" que permite visualizar esa versión concreta cuando está disponible (deshabilitado si figura "No disponible"), y la sección **Propiedades** (Nombre, Tipo), con un ícono de lápiz para su edición.

3. **Circuito:** el circuito de un documento define qué actividades de firma, sellado y/o revisión deben cumplirse, y por parte de qué usuarios del sistema, para que el documento pueda finalmente anexarse y foliarse. En la vista individual del documento, esta solapa muestra el listado de operaciones (Autor —con el detalle "Creado a partir de [nombre del documento origen]" cuando corresponde—, Firmar, Foliar), junto con el interviniente actual y su estado (por ejemplo, "En ejecución"). En la parte inferior del panel se encuentran los botones de acción "Firmar" y "Foliar": el botón "Foliar" permanece deshabilitado mientras la operación "Firmar" no se haya completado sobre ese mismo documento, es decir, el circuito exige firmar antes de habilitar el foliado.

4. **Historial:** muestra las modificaciones realizadas sobre los archivos del documento, incluyendo, en el momento de su creación, el registro automático de la asignación de las operaciones Autor, Firmar y Foliación al usuario creador.

El visor de documento (PDF) incluye, además, un menú de opciones ("...") con las alternativas **"Imprimir este archivo"**, **"Descargar este archivo"** y **"Ver los Avisos legales"**.

[CAPTURA: ventana de creación de documento con las opciones "Crear documento con membrete" y "Documento en blanco"]
[CAPTURA: panel "Circuito" de un documento, mostrando Autor/Firmar/Foliar y el interviniente en estado "En ejecución"]
[CAPTURA: botón "Foliar" deshabilitado junto al botón "Firmar" habilitado, evidenciando la dependencia secuencial]
[CAPTURA: solapa "Historial" de un documento, mostrando los tres eventos de asignación automática de operaciones]

#### Opción 2: Importar documento

Se debe definir el **Nombre del documento** (precargado con el nombre del archivo seleccionado, editable) y el **Tipo de documento** (por defecto, "Por defecto"; define qué sellos podrán aplicarse). Para anexar un documento se debe hacer clic en el cuadro punteado, lo cual abre el explorador de archivos local de la computadora, o bien arrastrar el documento deseado hasta ese mismo cuadro.

**Importar múltiples archivos:** para seleccionar varios archivos a la vez, desde el explorador de archivos se debe mantener presionada la tecla CTRL mientras se seleccionan los distintos documentos. Al presionar "Confirmar", los archivos seleccionados se muestran listados en pantalla y pueden reordenarse libremente; el orden establecido determina cómo se fusionarán los documentos en un único archivo. Finalmente, se debe hacer clic en "Anexar".

Esta funcionalidad resulta necesaria en los casos en que se cuenta con archivos por separado que, en la práctica, conforman un mismo documento porque siguen exactamente el mismo circuito de revisiones, firmas y sellos (por ejemplo: el frente y el dorso de un DNI escaneados por separado, el conjunto de documentación de solicitud que presenta una parte interesada, o los archivos que emite el sistema de Liquidación de Haberes). Al importarlos como múltiples archivos y reordenarlos, se crean como un único archivo oficial, ahorrando además la necesidad de configurar el circuito de manera independiente para cada uno.

[CAPTURA: selección múltiple de archivos con CTRL desde el explorador de archivos local]
[CAPTURA: listado de archivos importados, reordenables, previo a presionar "Anexar"]

#### Opción 3: Documento existente

Permite agregar, como copia dentro del trámite actual, un documento que ya fue foliado dentro de otro expediente.

#### Caso práctico

En resumen, para crear un documento se debe seleccionar "Nuevo Documento" y elegir el modo de creación. Una vez finalizada la edición y guardados los cambios, se debe presionar "Generar oficial", lo que habilita el circuito de actividades definido para el documento, con el objetivo de recolectar las respectivas firmas, sellos y revisiones necesarias. Si se intenta dar comienzo al circuito sin contar aún con el archivo oficial, el sistema advierte que este debe existir previamente.

El usuario que cuenta con la asignación del trámite —es decir, que lo tiene en su poder— es quien puede crear nuevos documentos, y el usuario que crea el documento será, por defecto, su autor y quien quede a cargo de la foliación. Sin embargo, si otro usuario se reasigna el trámite a sí mismo (contando con la función "Reasignar expediente") y el trámite cuenta con documentos editables, las actividades de autor y foliación se adjudican automáticamente a quien pase a tener la asignación de ese trámite.

### Definición de un circuito

Un circuito define el conjunto de actividades que deben cumplirse, por parte de determinados usuarios del sistema, para que el documento pueda finalmente foliarse dentro del cuerpo del expediente. Las acciones que pueden realizarse en cada actividad son:

- **Autor:** a cargo del usuario creador del documento. El autor tiene la capacidad de eliminar el documento y de recuperar la edición del circuito en cualquier etapa de este.
- **Firmar:** el usuario a cargo debe firmar el documento cuando lo considere listo para ello.
- **Sellar:** el usuario a cargo realiza la protocolización del documento, aplicando los sellos necesarios según el tipo de documento.
- **Revisar:** el usuario a cargo recibe el documento para su revisión.
- **Foliar:** el usuario a cargo cuenta con un documento cuyo circuito está prácticamente completo, restando únicamente anexarlo al cuerpo del expediente o foliarlo.

Cada actividad cuenta con tres estados posibles:

- **Pendiente:** la actividad fue creada pero aún no se disparó para que el usuario a cargo la complete (si se trata de un usuario diferente del creador); es decir, aún no puede ser visualizada por quien debe completarla.
- **En ejecución:** la actividad ya puede ser visualizada por quien debe completarla, y el documento aparece en su tabla de documentación.
- **Completada:** la actividad fue completada por quien debía hacerlo.

Cada vez que se presiona el botón "Continuar" de una actividad ya completada, comienza la siguiente, pasando su estado a "En ejecución". Mientras una actividad se encuentra "En ejecución", el usuario a cargo puede:

- Editar el archivo editable, si el documento cuenta con uno, pudiendo generar nuevamente el archivo oficial y reiniciar el circuito en caso de que ya se hubieran completado previamente otras actividades.
- Generar anotaciones sobre el archivo de anotaciones.
- Agregar nuevas actividades por encima o por debajo de la actual.
- Reiniciar el circuito, obligando a que todas las actividades se vuelvan a completar.

Para configurar un circuito, dentro del documento, en la solapa "Circuito" se debe presionar el ícono de "Editar". Allí se muestra el detalle de cada actividad: las acciones a realizar, quién está a cargo de realizarlas y, en caso de haberse completado, la fecha de ejecución. Presionando nuevamente sobre el ícono de lápiz de una actividad puntual se habilita su edición: en la ventana correspondiente aparecen tildadas las acciones que realiza actualmente esa actividad, pudiendo tildarse nuevas o destildar las existentes; luego de modificar las acciones, se debe presionar "Guardar". Si se presiona en el signo "+" se puede agregar una actividad adicional, con su respectiva configuración; el número y el orden de creación de las actividades define el orden en que deben completarse.

**Consideración importante:** siempre que existan documentos editables dentro de la solapa correspondiente, no se podrán realizar pases por defecto ni pases específicos hacia otras áreas. Para poder pasar el trámite, primero se deberán anexar, eliminar o foliar los documentos editables pendientes.

Puede ocurrir que, por algún motivo —por ejemplo, un error en alguna parte del circuito—, sea necesario reiniciarlo. Para hacerlo, el autor del documento debe presionar **"Recuperar edición"** (esta opción solo está disponible para el autor del documento) e indicar el motivo por el cual se desea recuperar la edición, presionando finalmente "Enviar". Al hacerlo, el circuito del documento vuelve al autor para que realice las modificaciones necesarias, es decir, se reinicia el circuito completo.

[CAPTURA: edición de una actividad del circuito, mostrando las acciones tildadas y a cargo de qué usuario se encuentran]
[CAPTURA: botón "Recuperar edición" de un documento con el circuito ya definido]

### Eliminar documento

Para eliminar un documento, se debe ingresar a la tabla de "Documentos editables", presionar "Abrir" sobre el documento que se desea eliminar, y utilizar el botón de eliminación ubicado en el margen superior derecho de la ventana del documento. El documento editable puede eliminarse junto con sus archivos e información, siempre y cuando no haya sido protocolizado (sellado).

### Anexar o Anexar y Foliar al cuerpo

Una vez que el documento completó todas las actividades necesarias de su circuito —firmas y revisiones correspondientes— y alcanzó la actividad de Foliar, existen dos alternativas para incorporarlo al cuerpo del expediente. En ambos casos, el documento deja de ser editable, es decir, ya no podrán modificarse las actividades de su circuito, su tipo de documento ni sus atributos. Sin embargo, existen diferencias entre ambas opciones:

1. **Anexar:** el documento, ya listo para ser foliado, queda ubicado en una sección de "Documentos anexados". Estos documentos aún no cuentan con número de folio y todavía pueden ser eliminados por quien tenga asignado el trámite. Esta alternativa resulta útil cuando existe un usuario encargado específicamente de foliar los documentos que otros crearon y anexaron: basta con asignarle o pasarle el trámite para que realice la foliación de los documentos anexados.
2. **Anexar y Foliar:** el documento se anexa directamente al cuerpo del expediente, con un número de folio consecutivo al último existente. Una vez foliado, no admite ninguna modificación adicional, dado que pasa a ser un folio del expediente. La carátula es el único documento que únicamente se folia (no se anexa).

Los documentos anexados y los foliados se encuentran en la solapa "Cuerpo Expediente". Sobre los documentos anexados están disponibles las acciones "foliar documento" (que lo convierte en un folio), "eliminar documento", "visualizar el documento", "información" y "descarga". Al presionar el ícono de "Información" se abre una pantalla con los datos del documento y un resumen de las distintas actividades que ocurrieron sobre él hasta llegar a su estado actual.

[CAPTURA: solapa "Cuerpo Expediente" mostrando documentos anexados junto a la carátula ya foliada]
[CAPTURA: pantalla de "Información" de un documento anexado, con el resumen de sus actividades]

## Cuerpo del expediente

Dentro de la solapa **"Cuerpo expediente"** se pueden ver todos los documentos que fueron anexados o foliados. Como se explicó anteriormente, los documentos anexados aún no cuentan con número de folio y pueden ser eliminados por quien tenga asignado el trámite, mientras que los documentos foliados ya no admiten eliminación. Se puede visualizar el expediente completo desde "Ver todos", o consultar las fojas o documentos de forma individual; también se puede descargar el expediente completo, siempre que se cuente con la función de usuario correspondiente.

La solapa presenta un buscador ("Buscar... nombre, tipo de documento") y la tabla **"Documentos foliados"**, con las columnas *Folios* (ordenable en forma ascendente o descendente), *Nombre*, *Tipo* y *Foliado*, con su correspondiente paginación. Cuando ningún documento del trámite fue foliado todavía, la tabla muestra el mensaje "No se han foliado documentos en este expediente".

[CAPTURA: solapa "Cuerpo expediente" con la tabla "Documentos foliados"]

## Historial administrativo

Se muestran, con un gran nivel de detalle y a modo de resumen, todos los movimientos e intervenciones que tuvo el expediente. La información se presenta como una línea de tiempo vertical, agrupada por actividad del circuito (numerada y con su fecha), desplegable. Cada actividad agrupa uno o más eventos, mostrando el usuario interviniente, la repartición y el SAF correspondientes, una frase descriptiva de la acción realizada (por ejemplo, "El usuario [Usuario] se autoasignó el expediente desde la bandeja de entrada del área [Área]"), etiquetas identificando el tipo de evento (por ejemplo, "Creación de la solicitud", "Caratulación"), un contador de documentos creados cuando corresponde, y un ícono de enlace externo por cada evento.

[CAPTURA: solapa "Historial administrativo" con la línea de tiempo expandida, mostrando al menos dos actividades con sus subeventos]

# Función de sellar documentos

Un documento puede ser sellado con un conjunto de sellos predefinidos en el sistema, según su tipo de documento. Actualmente estos son: Dictamen, Resolución, Disposición, Decretos y Notas; en caso de no tratarse de alguno de estos tipos, se utiliza "Por defecto". Las numeraciones de cada tipo de documento son mantenidas por el sistema; basta con definir, al momento del sello, sobre qué área solicitante se incrementará el número de sello deseado para realizar su aplicación.

Para aplicar sellos sobre un documento se debe presionar en "Sellar". En la ventana correspondiente se debe definir sobre qué área de la repartición en la que se encuentra el usuario se desea generar el número (por ejemplo, si se quiere protocolizar un documento de tipo Nota de la Dirección General de Despacho, corresponde seleccionar dicha área). Luego se debe ingresar el número de protocolización, que aparecerá en forma de sello sobre el documento, y finalmente presionar "Aplicar sellos".

Al igual que en la Caratulación, SELEX recomienda los números a utilizar en función del último número generado dentro del sistema para el área seleccionada y el tipo de documento: una vez seleccionada el área, aparece el número de protocolo recomendado, correspondiente al siguiente número al último ingresado manualmente para esa área y tipo de documento. A diferencia de la caratulación, en el sellado no se aceptan números menores al recomendado.

Si se presiona en el botón "Volver a sellar", en el circuito se mostrará la información de la aplicación del sello recién aplicado, y se podrán aplicar sellos adicionales en caso de que ese tipo de documento admita más de uno; el proceso se repite para los sellos de los distintos tipos de documento.

Es importante destacar que, aunque no se puede eliminar un documento que ya fue sellado y protocolizado, sí es posible editar su contenido. Al realizar cambios, el sello aplicado previamente se remueve automáticamente y debe volver a aplicarse una vez guardadas las modificaciones; el número de sello ingresado la primera vez se mantiene al volver a sellar el documento, incluso después de haber realizado cambios en su contenido.

[CAPTURA: formulario de aplicación de sello, con la selección de área y el número de protocolo recomendado]
[CAPTURA: documento protocolizado, mostrando el sello aplicado]

# Función de firmar documentos

Un documento puede ser firmado por una o varias personas (cadena de firmadores). Las personas capaces de firmar un documento son aquellas que cuentan con el Módulo de Gestión de Documentación, con la función de usuario "Firma digital" o "Firma electrónica", y que además fueron definidas en el circuito del documento como responsables de una actividad de firma.

A medida que avanza el proceso de firma, el ícono de la firma cambia de color: el verde indica que ya se completó, el amarillo que se encuentra en ejecución, y el gris que aún no se realizó.

Las firmas dentro de los PDF no son simples imágenes o marcas visuales, sino que están respaldadas por algoritmos de encriptación que garantizan su autenticidad e integridad. Los documentos electrónicos firmados digitalmente tienen la misma validez jurídica que los firmados de forma hológrafa. Cuando se agregan múltiples firmas a un documento PDF, estas se encriptan de manera secuencial: la firma de cada persona se genera sobre el contenido del documento, incluidas las firmas previamente agregadas. Por lo tanto, el orden en que se aplican las firmas importa, porque cada firma subsiguiente se basa en el estado encriptado del documento en el momento de su aplicación, incluidas todas las firmas previas.

## ¿Cuál es la diferencia entre la firma electrónica y la firma digital?

En el mundo físico utilizamos nuestra firma manuscrita para dar validez y manifestar nuestra aceptación a la información contenida en un documento. En los entornos virtuales se hizo necesario generar otros tipos de firma aptos para el mundo digital: la firma electrónica y la firma digital.

### ¿Qué es una firma electrónica?

Es un conjunto de datos electrónicos encriptados, asociados de forma lógica a otros datos electrónicos, usados por la persona que firma para su identificación. Se utiliza una firma electrónica cada vez que se necesita un método de autenticación de identidad rápido y sencillo en el ciberespacio; por ejemplo, al realizar un pago en la red, al ingresar al correo con contraseña, o al aceptar las condiciones de un servicio contratado por internet. La firma electrónica da fe de la voluntad de quien firma: transmite conformidad respecto de un documento, un acuerdo o un contrato.

### ¿Qué es una firma digital?

Una firma digital es el resultado de aplicar a un documento digital un procedimiento matemático que requiere información de exclusivo conocimiento del firmante. Es el conjunto de caracteres que se añaden al final de un documento o cuerpo de un mensaje para identificar a la persona emisora (autenticación), para que esta no pueda negar que lo envió (no repudio), y para certificar que el documento no fue modificado respecto del original (integridad). La firma digital es como un candado sobre un documento: no tiene como objetivo dar fe de un acto de voluntad del firmante, sino únicamente encriptar los datos para conferir mayor seguridad.

### ¿Cuáles son las principales diferencias entre una firma digital y una firma electrónica?

La firma electrónica no tiene el mismo valor probatorio que la firma digital: si se niega o desconoce una firma electrónica, se debe probar que es auténtica; en cambio, si se niega o desconoce una firma digital, quien la niega debe probar que es falsa.

La **firma electrónica**:

- No tiene idéntico valor que la firma manuscrita.
- No se presume verdadera: si alguien la niega o desconoce, es el firmante quien debe probar su autenticidad.
- No se presume íntegra: si alguien no cuestiona la firma pero sí el documento, también es el firmante quien debe presentar las pruebas que acrediten su contenido.

La **firma digital**:

- Es la versión digital con idéntico valor que la firma manuscrita, con su misma validez jurídica.
- Se presume verdadera: quien cuestione su validez debe presentar pruebas.
- Se presume íntegra: si alguien no cuestiona la firma pero sí el documento, también debe presentar pruebas.

### ¿Quién puede tener una firma digital?

Toda persona humana que lo desee puede tener una firma digital. Para ello debe gestionar, de manera gratuita, un certificado digital ante una autoridad certificante constituida como certificador licenciado; los certificadores licenciados son entidades públicas o privadas habilitadas para emitir certificados digitales. La firma digital de una persona está siempre vinculada a un certificado digital asociado, emitido por un organismo autorizado que comprobó que esa persona es quien dice ser.

### ¿Qué normas regulan en nuestro país las firmas digital y electrónica?

En nuestro país, la Ley 25.506 y su decreto reglamentario 182/2019, Ley de Firma Digital, reconocen el empleo de la firma electrónica y de la firma digital, y su eficacia jurídica, bajo determinadas condiciones definidas en la misma ley.

### ¿La firma digital es válida para siempre?

No. El certificado de firma digital tiene un plazo de vigencia, y solo son válidas las firmas realizadas dentro de ese plazo.

# Gestión de Documentación

En el módulo de Gestión de Documentación se encuentran todos los documentos con actividades pendientes —provenientes de los circuitos de los documentos— que el usuario actual debe completar en el área actual: todos los documentos con actividades de Firma, Sellado o Revisión pendientes de completar por el usuario se encuentran en este módulo.

## Acceso y pantalla principal

Se accede desde la barra lateral de navegación, a través del ícono de Documentación, seleccionando previamente la repartición correspondiente del listado desplegable. El encabezado **"Gestión de Documentación"** muestra, junto al título, un ícono distintivo cuyo tooltip indica "Este usuario firma documentos para el área '[Área]' de la repartición '[Repartición]'", confirmando que el usuario actual tiene delegada la firma para esa área. Debajo del subtítulo con el nombre de la repartición activa se encuentran los botones **"Firma múltiple"** y **"Mis Asesores"**, el ícono de notificaciones (que despliega un popover, vacío con el mensaje "No tiene notificaciones..." cuando no hay novedades) y un buscador ("Buscar... número de expediente, nombre documento, tipo documento").

El módulo se organiza en cinco pestañas: **Firmas aprobadas**, **Firmas pendientes**, **Revisiones pendientes**, **Foliados pendientes** e **Intervenidos** (esta última figura actualmente rotulada en el sistema como "Intervernidos"):

1. **Firmas aprobadas:** documentos en estado "aprobados para firma", que fueron aprobados por el asesor definido en "Mis Asesores" y que están listos para ser firmados por ser el usuario el primer firmador.
2. **Firmas pendientes:** documentos listos para ser firmados por ser el usuario el primer firmador.
3. **Revisiones pendientes:** documentos que necesitan que el usuario los revise, previo a su firma o sellado.
4. **Foliados pendientes:** documentos con la actividad de Foliar pendiente de completar por el usuario.
5. **Intervenidos:** documentos que ya fueron firmados o sellados por el usuario.

**Pendiente de verificación:** un mismo documento puede aparecer simultáneamente en "Firmas pendientes" y en "Foliados pendientes", aun cuando dentro del propio documento el control "Foliar" permanezca deshabilitado hasta completarse la firma previa; se recomienda confirmar si "Foliados pendientes" lista documentos que aún no pueden foliarse por depender de una firma previa, o si se trata de un listado puramente informativo, independiente del orden secuencial del circuito.

Las columnas de las tablas varían levemente según la pestaña, e incluyen habitualmente: Documento / ID Documento, Número de expediente, Nombre, Tipo / Tipo de documento, Fecha de envío o Fecha de intervención (ordenable), Enviado por y Creación; en la pestaña Intervenidos se agrega además la columna **Tipo actividad**, con badges de "Autor", "Firmar" y/o "Revisar" (pudiendo combinarse varios en una misma fila). Cuando una pestaña no tiene resultados, se muestra el mensaje "No se encontraron resultados". Las acciones disponibles por fila, según la pestaña, son: el ícono de pluma ("firmar documento"), que permite un acceso directo a la firma sin ingresar al documento; el ícono de hoja ("ver trámite"), que navega al trámite o expediente asociado; y el ícono de flecha ("abrir"), que abre el documento directamente en su visor o editor.

[CAPTURA: pantalla principal de "Gestión de Documentación" con las cinco pestañas y el ícono de delegación de firma junto al título]

## Asesores

Un asesor es una persona de confianza definida por una autoridad firmante, que tendrá la capacidad de aprobar todos aquellos documentos definidos como "pendientes de aprobación" y que tengan como firmador actual a esa autoridad. Cada autoridad puede definir uno o varios asesores, que podrán aprobar los documentos que lleguen a la bandeja de firmas del módulo de Gestión de Documentación.

Para definir un asesor, siendo autoridad firmante en un área, se debe presionar el botón **"Mis Asesores"**, disponible tanto en la pantalla principal del módulo de Documentación como desde el Perfil del usuario ("Mi cuenta"), donde la misma funcionalidad se encuentra duplicada. Se despliega el modal **"Configurar asesores para firma"**, con una tabla de los asesores ya configurados (columnas *Documento*, *Usuario Asesor*, *Trabaja en el área* y *Asesora en el área*; el mensaje "No se añadieron asesores" cuando está vacía) y el formulario de alta **"Agregar usuario asesor"**, con tres campos en cascada:

- **Repartición:** desplegable con el listado completo de reparticiones del organismo.
- **Área:** desplegable, deshabilitado con el texto "Seleccione una repartición primero" hasta elegir la repartición; luego se puebla con las áreas de esa repartición.
- **Usuario:** desplegable, deshabilitado con el texto "Seleccione un área primero" hasta elegir el área; luego se puebla con los usuarios de esa área, identificados por número de documento y apellido/nombre. El propio usuario logueado aparece listado pero deshabilitado, ya que no puede asignarse a sí mismo como asesor.

Por cada usuario asesor a agregar, se elige la repartición, el área y el usuario, y se presiona "Agregar"; el asesor se incorpora entonces a la tabla. Finalmente, se deben guardar los cambios con el botón "Guardar" (o descartarlos con "Cancelar").

El usuario asesor debe, desde la pestaña "Pendientes de Aprobación", ingresar a cada documento, visualizar el trámite y realizar el análisis correspondiente. Los documentos que verá el asesor son aquellos que le llegan al firmador para su firma; el propio firmador puede seguir firmando sin necesidad de que su asesor apruebe los documentos previamente. La función del asesor consiste en definir, para cada documento, si lo aprueba, de modo que el firmador al que asesora encuentre esos documentos en la solapa "Aprobados para firma" y pueda firmarlos con tranquilidad. Para ello, el asesor debe ingresar al trámite y realizar el cambio de estado del documento a aprobado.

**Pendiente de verificación:** no pudo confirmarse con certeza el efecto exacto de agregar un asesor de firma, es decir, si le permite además firmar directamente los documentos del usuario configurado o únicamente revisarlos y aprobarlos antes de la firma.

[CAPTURA: modal "Configurar asesores para firma" con la tabla de asesores y el formulario en cascada Repartición → Área → Usuario]

## Configuración de firmas

Toda persona que cuente con el Módulo de Gestión de Documentación y con funciones de usuario de firma encontrará, en su Perfil ("Mi cuenta"), un apartado de **"Configuración de firmas"**, en el que podrá definir asesores, anexar una rúbrica que se mostrará al momento de firmar y se renderizará sobre el documento firmado, y autenticarse bajo el Doble Factor de Autenticación y la configuración del token de firma digital. Esta sección se organiza en tres bloques:

1. **Rúbrica:** vista previa de la imagen de rúbrica cargada, con un ícono de papelera para eliminarla y un ícono de lápiz para editarla. Al presionar "editar" se abre el modal **"Adjuntar rúbrica"**, con dos modos de carga excluyentes entre sí:
   - **Dibujar rúbrica:** habilita un lienzo para dibujar la firma manuscrita con el mouse o un dispositivo táctil, con un botón para descargar la imagen dibujada y un botón "Limpiar" para reiniciar el lienzo.
   - **Anexar imagen rúbrica:** zona de carga de archivo, que admite formatos JPG y PNG, con el texto "Seleccione una imagen preferentemente de fondo transparente". Se recomienda que la imagen de la rúbrica a anexar cuente con fondo transparente y sea legible; una alternativa práctica es firmar en un papel, sacarle una foto y utilizar un sitio como remove.bg para quitarle el fondo antes de subirla.
   
   El modal se confirma con el botón "Actualizar rúbrica", o se descarta con "Cancelar". La rúbrica anexada se mostrará en la previsualización de cada firma que el usuario genere sobre los distintos documentos.
2. **Autenticación 2FA:** indica si el usuario se encuentra autenticado bajo el proceso de Doble Factor de Autenticación. Si el chip indica "no autenticado", el usuario deberá completar la configuración descripta en "Firma Electrónica: Doble Factor de Seguridad".
3. **SELEX TokenFirma:** para poder firmar digitalmente un documento, es necesario tener instalada y en ejecución en la computadora la aplicación de firma digital SELEX TokenFirma. Desde esta sección se puede descargar el instalador correspondiente a **Windows**, **MacOS** o **Linux (Ubuntu/Debian)**, así como acceder a la documentación con el instructivo de instalación.

Debajo, la sección "Configuración de asesores" repite la misma tabla y funcionalidad descripta en "Asesores", accesible también desde aquí mediante un ícono de lápiz.

[CAPTURA: sección "Configuración de firmas" en Mi cuenta, mostrando Rúbrica, Autenticación 2FA y SELEX TokenFirma]
[CAPTURA: modal "Adjuntar rúbrica" con las dos opciones "Dibujar rúbrica" y "Anexar imagen rúbrica"]

## Firma Electrónica: Doble Factor de Seguridad

Para firmar dentro del sistema, el usuario firmador debe encontrarse autenticado bajo el Doble Factor de Seguridad. Cabe destacar que, cada vez que el usuario deba firmar dentro del sistema, deberá contar con el celular con el que generó esta configuración, ya que deberá ingresar un token que provee la aplicación configurada, por cada firma que realice.

Si el usuario se encuentra "No autenticado" respecto de la Autenticación de Dos Factores (2FA), debe hacer clic en "Configurar 2FA". Para poder firmar es necesario generar una clave de firma que permita autenticarse bajo el sistema de doble factor, garantizando un nivel adicional de seguridad: se ingresa la contraseña, se confirma y se hace clic en "Configurar". A continuación, se deben seguir las siguientes instrucciones:

1. **Descargar la aplicación:** en el dispositivo móvil, ir a la tienda de aplicaciones (App Store en iOS o Google Play Store en Android), buscar "Google Authenticator" o "Microsoft Authenticator" y descargar la aplicación.
2. **Escanear el código QR:** abrir la aplicación elegida, hacer clic en "Comenzar" o "Begin" (si es la primera vez que se usa), elegir la opción "Escanear código de barras" o "Scan a QR code" y utilizar la cámara del dispositivo para escanear el código QR que aparece en pantalla.
3. **Ingresar el código:** una vez escaneado el código QR, la aplicación mostrará una entrada para "SELEX Sistema" junto con un conjunto de números que cambian cada 30 segundos; ese conjunto de números es el código de autenticación, que se debe ingresar en el campo de Token antes de que el contador de 30 segundos termine y el código cambie.
4. Finalmente, hacer clic en **"Configurar"**.

El usuario queda entonces autenticado bajo 2FA.

[CAPTURA: pantalla de configuración de 2FA, con el código QR a escanear y el campo para ingresar el token]

## Firma Digital: Token físico

Para firmar digitalmente es necesario contar con la aplicación de escritorio "SELEX TokenFirma", que permite firmar digitalmente utilizando un dispositivo físico (token). En el Perfil del usuario, si este cuenta con la función de "Firma digital", encontrará dentro del panel de Configuración de firmas la opción de descargar un documento "Documentación", que es un instructivo para la instalación de la aplicación de escritorio, además de los instaladores para Windows, MacOS y Linux (Ubuntu/Debian).

## Tabla Gestión de Documentación

Ver "Acceso y pantalla principal" más arriba para el detalle completo de las cinco pestañas del módulo (Firmas aprobadas, Firmas pendientes, Revisiones pendientes, Foliados pendientes e Intervenidos) y de las columnas y acciones disponibles en cada una.

## ¿Cómo firmar un documento?

Desde la pestaña "Aprobados para firma" o desde "Pendiente de aprobación", el usuario puede firmar documentos de manera individual o múltiple. El firmador puede observar el documento a firmar desde el ícono de "ver trámite" (que abre el trámite completo con toda su información) o desde el ícono de "abrir" (que abre la visualización del documento con su circuito).

### Firmar electrónicamente un documento

Al hacer clic en el ícono de "firmar documento" se despliega una ventana en la que el usuario debe seleccionar "firmar electrónicamente". En ese caso, deberá ingresar el token generado según lo explicado en "Firma Electrónica: Doble Factor de Seguridad", en el campo correspondiente, y finalmente hacer clic en "Firmar" (o presionar la tecla ENTER). El trámite y el documento intervenido con la firma podrán visualizarse dentro de la sección "Intervenidos"; al abrir el documento desde allí, se verá la firma aplicada en la esquina inferior derecha de la última página.

### Firmar digitalmente un documento

Al hacer clic en el ícono de "firmar documento" se despliega una ventana en la que el usuario debe seleccionar "firmar digitalmente". Para firmar digitalmente dentro del sistema es obligatorio contar con la aplicación SELEX TokenFirma instalada y en ejecución en la computadora, así como con el token físico enchufado y su correspondiente driver instalado. Si la aplicación no se encuentra en ejecución, el sistema advierte de esta situación al intentar firmar. En caso contrario, se debe hacer clic en "Firmar", ingresar el PIN (contraseña) definido para el token al momento de generar la firma digital (recordando que ingresar reiteradas veces una contraseña incorrecta bloqueará el token), hacer clic en "OK", seleccionar el certificado correspondiente y volver a hacer clic en "OK". El trámite y el documento intervenido con la firma podrán visualizarse dentro de la sección "Intervenidos", donde se verá la firma aplicada en la esquina inferior derecha de la última página del documento.

### Firmar múltiples documentos

El usuario firmante puede firmar múltiples documentos con un mismo token haciendo clic en **"Firma múltiple"**. Se despliegan entonces las siguientes opciones:

- **Aprobados:** selecciona hasta 25 documentos en estado "aprobados para firma" que se encuentren en la solapa "Aprobados para firma". Luego de seleccionar "todos" es posible deseleccionar filas individualmente desde el casillero de selección de cada una.
- **Todos:** selecciona todos los documentos en estado "aprobados para firma" de la solapa "Aprobados para firma", junto con los "pendientes de aprobación" de la solapa correspondiente. También pueden deseleccionarse filas individualmente.
- **Firmar seleccionados:** una vez seleccionados los documentos, pueden firmarse electrónicamente con un mismo token haciendo clic en este botón, o firmarse digitalmente siguiendo el mismo procedimiento descripto en "Firmar digitalmente un documento".
- **Cancelar:** deselecciona todos los documentos seleccionados.

[CAPTURA: modo "Firma múltiple" activo, mostrando los checkboxes por fila y los controles Aprobados/Todos/Firmar/Cancelar]

# Pases y Asignaciones

## Asignaciones

Las asignaciones permiten asignar el expediente a usuarios, o dejarlo en la bandeja de entrada del área; contar con el trámite asignado es un requisito fundamental para comenzar a trabajar sobre él. Cuando un trámite se encuentra sin asignar en la bandeja del área, al seleccionarlo se habilita el botón **"Asignar"**, que abre una ventana en la que se debe elegir a quién se asignará el trámite en cuestión.

Existen tres escenarios desde los cuales se encuentra disponible el botón "Asignar":

- **El expediente está asignado al propio usuario:** se puede asignar el trámite a otro usuario del área actual o de un área con la que se comparte bandeja, o bien dejarlo en la bandeja del área actual o de un área con la que se comparte bandeja.
- **El trámite está sin asignar:** se puede asignar el trámite al propio usuario (autoasignación) o a otro usuario del área actual o de un área con la que se comparte bandeja, o dejarlo en la bandeja de alguna de las áreas con las que el área actual comparte bandeja.
- **El trámite está asignado a otro usuario:** se puede reasignar el expediente, asignándolo a otro usuario para que continúe su tramitación (también permite la autoasignación), o dejándolo en la bandeja del área actual o de un área con la que esta comparta bandeja.

[CAPTURA: bandeja de área con un trámite sin asignar y el botón "Asignar" habilitado]
[CAPTURA: ventana de asignación de un trámite, seleccionando el usuario o la bandeja de destino]

### Asignación múltiple de trámites

Además de la asignación individual descripta arriba, la tabla de Gestión de Trámites de un área permite asignar varios trámites a la vez. Para ello se debe presionar el ícono de "persona/tarjeta" (junto a "Iniciar trámite"), lo que activa un modo de selección: se marcan los checkboxes de una o más filas y se presiona el botón **"Asignar"**. Se abre entonces el modal **"Asignación múltiple de trámites"**, que ofrece dos modos, mediante radio buttons:

- **Modo "Usuario":** requiere seleccionar el **Área de destino** y el **usuario** destinatario (precargado por defecto con el propio usuario logueado), además de completar el **"Motivo de la asignación"**, obligatorio en este modo. La lista "Trámites a asignar (X de Y)" indica, para cada trámite ya asignado al usuario/área elegido, la etiqueta "Ya está asignado al destino", sin contarlo como válido para la operación. El botón "Asignar" permanece deshabilitado hasta elegir un destinatario distinto al actual y completar el motivo.
- **Modo "Bandeja de Área":** requiere seleccionar el **Área de destino**; el campo "Destinatario" se autocompleta, sin poder editarse manualmente, como "Bandeja de área '[nombre del área]'". El campo "Motivo de la asignación" no resulta obligatorio en este modo. Al confirmar, se despliega un modal "Resumen de asignación de trámites" con la lista de trámites asignados y el botón "Listo". Como efecto de esta operación, los trámites desaparecen de "Mis Trámites" del usuario y pasan a la solapa "Bandeja de Área" del área destino, quedando con la columna "Asignado" en estado "Sin asignar" hasta que alguien del área los tome.

[CAPTURA: modo de selección múltiple activo en la tabla de Gestión de Trámites, con el botón "Asignar" habilitado]
[CAPTURA: modal "Asignación múltiple de trámites" en modo "Bandeja de Área"]

## Pases

Los pases se clasifican en dos grandes tipos, cada uno con su función definida.

### Pase por defecto

Envía la solicitud o expediente al área definida como siguiente, en función del tipo de proceso administrativo definido, indicando un motivo. En caso de existir una condición, se debe responder a ella. Además de enviar el expediente al área siguiente, marca la actividad actual como ejecutada y pone en proceso la actividad siguiente.

Este pase siempre toma como base la actividad actual: si anteriormente se realizó un pase que forzó a que la actividad en ejecución fuera otra, al realizar un pase por defecto se tomará como siguiente actividad la posterior a la que se hubiera definido en ese momento.

### Pase específico

El sistema permite realizar otros tipos de pases en función de algún requerimiento o necesidad particular:

- **Personalizado:** permite enviar el expediente a cualquier área de la organización. Si no se selecciona un usuario, el expediente queda en la bandeja del área destino como "sin asignar". También puede seleccionarse una actividad; en ese caso, la actividad actual se marca como ejecutada y se pone en ejecución la actividad seleccionada.
- **Retorno:** permite devolver el expediente al área anterior inmediata y a la actividad que se encontraba en ejecución en ese momento, retomando el circuito desde ese punto.
- **Subsanación:** permite enviar el expediente a un área que ya intervino en el expediente, para que realice alguna corrección. También puede seleccionarse una de las actividades ya ejecutadas como actividad actual, para retomar el flujograma desde donde debe realizarse la modificación.
- **Solicitar archivado:** solo el área definida en la actividad "Enviar a archivo", y sus bandejas compartidas, tienen la competencia de finalizar la tramitación del expediente archivándolo. Si otra área, no definida como archivadora, considera pertinente que el expediente se archive, debe realizar este pase para que el área archivadora ejecute la actividad. Esta opción no está disponible para las áreas que ya pueden archivar el expediente por sí mismas.

Es importante revisar las funciones de usuario relacionadas con cada una de estas operaciones, dado que el acceso a cada tipo de pase depende de las funciones habilitadas para el usuario dentro de su área.

[CAPTURA: formulario de "Pase por defecto" con el motivo y, en su caso, la respuesta a la condición]
[CAPTURA: opciones de "Pase específico": Personalizado, Retorno, Subsanación y Solicitar archivado]

## Reasignación

Si un usuario cuenta con un trámite asignado pero, por algún motivo o imprevisto, no puede darle continuidad, es posible reasignar dicho trámite a un usuario distinto. Esta operación puede realizarla un usuario del área que cuente con la función habilitada "Reasignar". Para ello, se debe presionar el botón correspondiente, elegir al usuario dentro de los que componen el área, completar el motivo y presionar "Asignar".

[CAPTURA: formulario de reasignación de un trámite, seleccionando el usuario destino y el motivo]

# Gestión de Búsquedas

Este módulo permite a los usuarios de SELEX realizar búsquedas de trámites y documentos en su repartición o área, en función de los permisos definidos. Todas las tablas del sistema tienen la capacidad de filtrar u ordenar a partir de cada columna: se debe hacer clic sobre el encabezado de la columna que se desea filtrar y seleccionar el valor deseado; los filtros aplicados aparecen como chips removibles en la parte superior de la tabla, junto a la barra de búsqueda, y pueden eliminarse individualmente haciendo clic en su ícono de cancelar, o bien de forma conjunta mediante un botón de reinicio de filtros.

El módulo presenta un buscador libre ("Buscar... número de expediente, tipo de expediente, asunto" en la pestaña Trámites, o "...nombre documento, tipo documento" en la pestaña Documentos), un botón de refresco, y se organiza en dos pestañas: **Trámites** y **Documentos**.

## Pestaña Trámites

Columnas disponibles: *Número expediente*, *Asignado en área*, *Tipo de trámite*, *Estado*, *Asunto*, *Creación*, *Asignado a usuario*, *Fecha última asignación*, *Fecha ingreso área actual*, *Área previa*, *Fecha salida área previa*, *Fecha caratulación*, *Actividad actual* e *ID* (con flecha de acceso directo al trámite). Al hacer clic sobre cada columna se abre un popover con flechas de orden ascendente/descendente y, según la columna, un desplegable de valores con los botones "Eliminar filtro" / "Añadir filtro".

El desplegable de **Estado** ("Estados de Procesos Administrativos", de selección múltiple) lista los siguientes valores, cada uno con un color de punto identificatorio: **Iniciación**, **Tramitación**, **Archivado**, **Solicitud en tramitación**, **Solicitud en posesión del solicitante**, **Subsanación**, **Se pidió archivar el expediente** y **Rechazado**.

[CAPTURA: pestaña Trámites de Búsquedas con un filtro de Estado aplicado]

## Pestaña Documentos

Columnas disponibles: *ID trámite*, *Número expediente*, *Nombre documento*, *Tipo documento*, *Atributos* (por ejemplo, "Número de Nota: NOTA..."), *Actividades* (chips con las intervenciones del documento: Autor/Firmar/Foliar/Sellar), *Asignado en área*, *Asignado en usuario*, *Intervención actividad actual* (texto libre, por ejemplo "Finalizado" o "Foliar por [usuario] desde [área]..."), *Última intervención*, *Fecha creación* e *ID Doc*, además de íconos de acción para la vista previa del documento y para ir directamente al trámite.

A modo de ejemplo de uso, desde la tabla de Trámites es posible buscar aquellos que se encuentren en un estado determinado, aplicando el filtro correspondiente sobre la columna "Estado". Desde la tabla de Búsquedas, según las funciones de visualización con las que cuente el usuario, se puede filtrar por ejemplo todos los trámites creados por una repartición, los caratulados entre una fecha específica, o todos los documentos intervenidos de un tipo determinado, filtrando por su protocolización, entre otros criterios.

[CAPTURA: pestaña Documentos de Búsquedas con las columnas de Actividades e Intervención actual]

# Archivar y desarchivar un expediente

## Archivado

El archivado de un expediente consiste en que este solo pueda ser consultado para lectura. El trámite puede archivarse cuando:

- Se concretaron todas las actividades definidas para su tipo de proceso administrativo y se encuentra en la actividad "Enviar a archivo".
- No se concretaron todas las actividades definidas, pero un área solicita su archivo por algún motivo.

Para las áreas que archivan trámites, los expedientes archivados se listan en el módulo de Gestión de Trámites, en la pestaña "Archivados". Los expedientes iniciados por un área pero archivados por otra pueden encontrarse en el módulo de Búsquedas del área iniciadora, filtrando por los trámites en estado "Archivado".

### Solicitar archivo

Para que un área que no archiva el trámite solicite su archivo, debe realizar un pase de tipo "Pase específico" → "Solicitar archivado" al área archivadora, para que esta lo lleve a cabo. Es decir, el archivado puede darse en la propia actividad "Enviar a archivo", o puede ser solicitado en otro momento por cualquier área, para que el área archivadora definida en el tipo de proceso administrativo del trámite proceda a archivarlo.

Luego de que el trámite haya sido asignado a un usuario del área archivadora, en el menú desplegable "Más acciones" se habilita el botón **"Archivar"**. En la ventana correspondiente se debe completar el **"tipo"** (si el archivado es por finalización del trámite o por otra razón) y el **"motivo"**, y presionar "Archivar". El estado del expediente cambia entonces a "Archivado", quedando disponible únicamente para visualización y consulta.

[CAPTURA: bandeja de área con un expediente cuyo archivado fue solicitado]
[CAPTURA: formulario de archivado, con los campos "tipo" y "motivo"]

### Detalle de un expediente archivado

El encabezado de un trámite archivado reemplaza los botones de Pase/Asignar por un único botón **"Desarchivar"**, y el badge de estado muestra "Archivado". En la solapa Detalle, en lugar de las secciones "Asignación" y "Actividad" (propias de un trámite activo), aparece la sección **"Ingreso al área"** con los campos *Tipo de pase* (por ejemplo, "Operación de archivo (Se solicita)" o "Pase de área (Retorno a intervención previa)"), *Motivo*, *Usuario ejecutor*, *Área ejecutora* y *Fecha*.

La solapa "Cuerpo expediente" de un archivado muestra los documentos foliados reales (por ejemplo, la carátula, con vista previa en PDF, en modo de solo lectura); "Documentos editables" se muestra típicamente vacío ("No se han anexado documentos editables"); y el "Historial administrativo" despliega la línea de tiempo completa del expediente, con el evento final expandible mostrando la etiqueta "Archivado" y el texto "El usuario [Nombre] archivó el expediente en el área [Área]".

[CAPTURA: vista de detalle de un trámite archivado, con la sección "Ingreso al área" y el botón "Desarchivar"]

## Desarchivado

El desarchivo de un trámite puede realizarse únicamente por los usuarios del área que lo archivó, es decir, el área en la que reside el archivo. Al presionar **"Desarchivar"** se abre el modal **"Desarchivar expediente [Número]"**, que permite reactivar un expediente archivado, devolviéndolo al estado "Tramitación". El modal solicita:

- **Motivo:** obligatorio.
- **Tipo de Proceso Administrativo Actual** (de solo lectura, muestra el proceso y la versión vigentes al momento del archivo), enlazado mediante un ícono a un nuevo desplegable **Tipo de Proceso Administrativo**, en el que se elige por cuál tipo de proceso retomará su circuito el expediente.
- **Actividad Actual** (de solo lectura), enlazado a un nuevo desplegable **Actividad**, deshabilitado hasta elegir el Tipo de Proceso Administrativo, sobre el cual se selecciona en qué actividad se desea migrar el proceso.

Debajo de estos campos se muestran, lado a lado, dos flujogramas de referencia: el actual (bloqueado) y el correspondiente al nuevo tipo de proceso a elegir. Al completar los datos y presionar **"Desarchivar"**, el expediente se reasigna y retoma su tramitación desde la actividad indicada, pudiendo requerir luego un pase personalizado adicional.

Si en cambio se desea desarchivar el expediente permaneciendo dentro de la misma versión y tipo de proceso administrativo con el que venía tramitándose, se debe seleccionar la actividad correspondiente del proceso vigente y realizar un pase personalizado a esa área/actividad, sin necesidad de migrar a otro tipo de proceso. Si en cambio se desea migrar a otro tipo de proceso administrativo, corresponde seguir el procedimiento descripto en "Migrar de tipo de proceso administrativo".

[CAPTURA: modal "Desarchivar expediente", con ambos flujogramas de referencia]

# Otras funcionalidades

## Rechazar un trámite

Puede ocurrir que ciertas solicitudes de trámite no deban llegar a convertirse en expedientes, por algún motivo en particular: por ejemplo, que el trámite no cuente con todos los requisitos para caratularse, que se haya creado accidentalmente (sin más intervenciones que la del usuario creador), o que no corresponda darle curso. En estos casos, se puede rechazar el trámite. El rechazo elimina los documentos del trámite hasta ese momento, dejando un breve registro de quiénes intervinieron, desde qué áreas, y la información correspondiente a la solicitud.

Esta acción solo es posible si se cumplen, al menos, las siguientes condiciones:

- No deben existir documentos protocolizados.
- El trámite no fue caratulado ni se generó la carátula.

## Eliminar un trámite

Cuando solo existe la intervención del usuario creador —por ejemplo, si el trámite se creó accidentalmente y se desea eliminarlo junto con sus documentos—, se lo puede eliminar sin dejar ningún registro, siempre que se cumplan al menos estas condiciones:

- No deben existir documentos protocolizados.
- El trámite no fue caratulado ni se generó la carátula.
- Solo existe la intervención actual del usuario creador.

Para eliminar o rechazar un trámite, primero se debe asignar el expediente a un usuario (por autoasignación o por asignación de un tercero). Una vez analizado y evaluado el trámite, si corresponde su rechazo o eliminación, se debe acceder al menú desplegable "Más acciones" y seleccionar la opción "Eliminar/Rechazar". Tras describir el motivo de la acción, se debe elegir entre dos botones: **"Eliminar sin registro"**, que borra el trámite sin dejar ningún tipo de registro en su historial, o **"Rechazar"**, que permite visualizar el trámite desde la pestaña "Rechazados" de Gestión de Trámites, con el detalle de lo que contenía. El rechazo resulta conveniente para trámites solicitados por personas físicas o jurídicas, ya que de esta forma pueden tener seguimiento del motivo del rechazo de su solicitud.

## Migrar de tipo de proceso administrativo

Puede ocurrir que, luego de tener definido y cargado el flujo de un tipo de proceso administrativo en el Módulo de Gestión de Procesos Administrativos, sea necesaria alguna modificación (por ejemplo, que se requiera la intervención de un área nueva). Para esto se puede crear una nueva versión de ese tipo de proceso; sin embargo, corresponde definir qué ocurre con los trámites que ya se hayan iniciado bajo la versión anterior.

Se recomienda realizar una migración de tipo de proceso administrativo sobre un trámite en casos como los siguientes:

- Un trámite fue creado con una versión de tipo de proceso administrativo que quedó obsoleta.
- Un trámite fue creado con un tipo de proceso administrativo erróneo.
- Un trámite fue archivado, y para desarchivarlo se debe seleccionar el tipo de proceso administrativo por el que retomará su circuito.

En el caso más común, los trámites que se estén tramitando con un flujo desactualizado pueden "migrar" a la nueva versión de este. Para migrar de tipo de proceso administrativo, se debe presionar en "Más acciones" y a continuación en **"Migrar proceso administrativo"** (este mismo botón reemplaza automáticamente al botón "Caratular" una vez que el trámite ya fue caratulado). Se abre entonces una ventana en la que se debe definir el nuevo tipo de proceso administrativo y sobre cuál de sus actividades se migrará el trámite; finalmente, se debe presionar "Migrar".

[CAPTURA: modal de migración de tipo de proceso administrativo, con la selección del nuevo proceso y de la actividad de destino]

## Trámites reservados

Los trámites reservados son aquellos que solo pueden ser visualizados por un conjunto de personas autorizadas.

### Definición de proceso reservado

El Gestor de procesos administrativos puede determinar que una versión de un tipo de proceso administrativo sea reservada. En ese caso:

- Solo las personas configuradas como "usuarios autorizados" podrán crear trámites de ese tipo.
- Podrá habilitarse una versión de un tipo de proceso administrativo reservado siempre que cuente con al menos un usuario autorizado que tramite expedientes para cada una de las áreas definidas dentro de esa versión del proceso.

### Tramitación de un expediente reservado

Al iniciarse un trámite calificado como "reservado", corresponde tener en cuenta lo siguiente:

- Si el tipo de proceso administrativo está configurado como reservado, solo los usuarios autorizados podrán crear ese tipo de trámite, ya sea desde trámites internos o desde mesa de entrada.
- El conjunto de usuarios reservados es propio de cada expediente; la definición realizada por el Gestor de procesos administrativos funciona a modo de plantilla inicial.
- Cualquier tipo de trámite puede crearse como reservado.
- Una vez creado un trámite como reservado, no puede dejar de serlo, y viceversa.
- Los trámites reservados no pueden migrarse de tipo de proceso administrativo.
- Todo pase en un trámite reservado debe realizarse estableciendo un usuario receptor: siempre estará asignado a alguien y no podrá dejarse en la bandeja de entrada del área.

# Módulo de Analíticas

El módulo de Analíticas permite visualizar indicadores de gestión y estadísticas de la actividad administrativa, para los usuarios que cuenten con la función de usuario correspondiente (visualización de analíticas de la repartición, del área y sus bandejas, o de los usuarios del área). Se accede desde el ícono "Analíticas" de la barra lateral de navegación.

La pantalla se organiza en dos pestañas de agregación: **Área** (indicadores y gráficos de un área puntual) y **Repartición** (indicadores agregados de todas las áreas de la repartición). Los controles disponibles son un desplegable de filtros ("Base"), el selector "Seleccione un Área/Repartición", un selector de rango de fechas ("Mes", con fechas desde y hasta) y un botón de descarga general.

En la vista **Área** se muestran tarjetas con los siguientes indicadores clave: Trámites creados, Trámites asignados, Trámites sin usuarios, Trámites intervenidos, Mediana de intervención y Mediana de trámites creados. Se incluyen además gráficos de: trámites creados por área en el tiempo, top 10 de procesos asignados por tipo y repartición iniciadora, trámites asignados por estado, trámites intervenidos por área y categoría de proceso (tabla dinámica), trámites intervenidos por área en el tiempo, mediana de intervenciones en el tiempo por categoría, trámites creados/asignados/intervenidos por usuario y categoría (tabla dinámica), y el top 25 de usuarios con trámites asignados. A esto se suma un bloque extenso de métricas documentales: documentos con firmas pendientes, documentos firmados, documentos creados, hojas creadas, hojas foliadas, firmas aplicadas, documentos creados en el tiempo, documentos creados por tipo en el tiempo, documentos anexados pendientes, documentos foliados, documentos con foliados pendientes, mediana de tiempo de completado de actividades por usuario, documentos con revisiones, documentos sellados, documentos con sellos pendientes, documentos por tipo de actividad pendiente, documentos con actividades pendientes por tipo, top 20 de usuarios con firmas pendientes, documentos con actividades pendientes por usuario, y documentos con actividades completadas por usuario en el tiempo.

En la vista **Repartición**, las mismas familias de indicadores se agregan a nivel de toda la repartición, sumando además: total de áreas, total de áreas con usuarios y total de usuarios; los gráficos de series temporales despliegan una línea o serie por cada área de la repartición.

Cada tarjeta o gráfico cuenta con un menú de opciones ("⋮") con las alternativas "Ir a pantalla completa", "Mostrar descripción del gráfico" y "Descargar" (con su propio submenú de formatos).

[CAPTURA: dashboard de Analíticas, vista Área, con las tarjetas de indicadores superiores]
[CAPTURA: dashboard de Analíticas, vista Repartición, con los gráficos multi-serie por área]

# Módulo de Solicitantes

El módulo de Solicitantes permite consultar el listado de personas físicas y jurídicas ("solicitantes") que interactuaron con la organización a través de SELEX, típicamente como parte interesada de trámites iniciados por mesa de entrada o por SELEX Ciudadano. Se accede desde el ícono "Solicitantes" de la barra lateral de navegación.

La pantalla **"Gestión de Solicitantes"** presenta una barra de búsqueda y una tabla con las columnas *CUIL/T*, *Nombre*, *Razón social* y *Modificado* (ordenable). Cuando no existen registros cargados, se muestra el mensaje "No se encontraron resultados".

**Pendiente de verificación:** no pudo determinarse si los solicitantes se dan de alta únicamente como consecuencia del inicio de un trámite externo, o si además existe un formulario de alta manual y directa dentro de este módulo.

[CAPTURA: pantalla "Gestión de Solicitantes"]
