# 📧 Confirmación automática de inscripción — Taller "Investiga mejor"

Automatización desarrollada con **Google Apps Script** que envía un correo de confirmación personalizado con invitación de calendario (`.ics` y Google Calendar) cada vez que alguien se inscribe a través de un formulario de Google Forms.

---

## 📌 ¿Qué hace?

Cuando un participante completa el formulario de inscripción al taller:

1. Captura automáticamente los datos del registro (nombre, programa, institución, sesión elegida)
2. Identifica a qué sesión(es) se inscribió
3. Genera un enlace directo a Google Calendar
4. Genera un archivo `.ics` compatible con Outlook
5. Envía un correo HTML personalizado con los detalles del evento y los botones para agendar

---

## 🛠️ Tecnologías utilizadas

- Google Apps Script
- Google Forms (trigger `onFormSubmit`)
- Gmail (`GmailApp.sendEmail`)
- `Utilities.newBlob` para generación del `.ics`

---

## ⚙️ Prerrequisitos

- Cuenta de Google Workspace institucional
- Un Google Form con los siguientes campos exactos:
  - `Nombre completo`
  - `Programa Academico`
  - `Institución`
  - `¿A cual sesión te inscribes?` (casillas de verificación o selección múltiple)
- El formulario debe tener activada la opción **"Recopilar direcciones de correo electrónico"**

---

## 🔧 Configuración antes de desplegar

Abre el archivo `config.example.gs` y reemplaza los valores según tu entorno:

```javascript
const CONFIG = {
  // URLs de Google Meet de cada sesión
  SESION_1_MEET: "https://meet.google.com/TU-ENLACE-SESION-1",
  SESION_2_MEET: "https://meet.google.com/TU-ENLACE-SESION-2",

  // Fechas y horas de cada sesión (formato UTC)
  SESION_1_INICIO: "20260610T140000Z",
  SESION_1_FIN:    "20260610T160000Z",
  SESION_2_INICIO: "20260612T190000Z",
  SESION_2_FIN:    "20260612T210000Z",

  // Nombres que aparecerán en los campos del formulario
  CAMPO_NOMBRE:      "Nombre completo",
  CAMPO_PROGRAMA:    "Programa Academico",
  CAMPO_INSTITUCION: "Institución",
  CAMPO_SESION:      "¿A cual sesión te inscribes?",

  // Nombre del remitente en el correo
  NOMBRE_REMITENTE: "Bibliotecas — TU INSTITUCIÓN"
};
```

---

## 🚀 Paso a paso de despliegue

**1. Crea el formulario**
   - Asegúrate de que los nombres de las preguntas coincidan exactamente con los definidos en `CONFIG`
   - Activa la recopilación de correos en Configuración → General

**2. Abre el editor de Apps Script**
   - Desde el formulario: Más opciones (⋮) → Editor de secuencias de comandos

**3. Pega el código**
   - Copia el contenido de `Code.gs` en el editor
   - Ajusta los valores de sesiones y enlaces Meet directamente en el objeto `eventos`

**4. Configura el trigger**
   - En el editor: Activadores → Añadir activador
   - Función: `onFormSubmit`
   - Fuente del evento: **Desde formulario**
   - Tipo de evento: **Al enviar el formulario**

**5. Autoriza los permisos**
   - Gmail (envío de correos)
   - Formularios (lectura de respuestas)

**6. Prueba**
   - Envía una respuesta de prueba con tu correo institucional
   - Verifica en Apps Script → Registros (Ctrl+Enter) que aparezca `=== FIN onFormSubmit ===`

---

## 🔗 Diagrama de interconexión
