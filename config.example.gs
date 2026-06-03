// ========================================================
// ⚙️ CONFIGURACIÓN — config.example.gs
// Reemplaza cada valor con los datos de tu entorno.
// Este archivo NO debe contener datos reales en producción.
// ========================================================

const CONFIG = {

  // --------------------------------------------------
  // 🗓️ SESIÓN 1
  // --------------------------------------------------
  SESION_1_LABEL: 'Sesión 1 —Gestores | 10 de junio | 9:00 a.m. – 11:00 a.m.',
  SESION_1_TITULO: 'Gestores bibliográficos — Investiga mejor',
  SESION_1_FECHA:  'Miércoles 10 de junio de 2026',
  SESION_1_HORA:   '9:00 a.m. – 11:00 a.m.',
  SESION_1_INICIO: '20260610T140000Z',  // UTC — ajusta según tu zona horaria
  SESION_1_FIN:    '20260610T160000Z',
  SESION_1_MEET:   'https://meet.google.com/TU-ENLACE-SESION-1',

  // --------------------------------------------------
  // 🗓️ SESIÓN 2
  // --------------------------------------------------
  SESION_2_LABEL: 'Sesión 2 — Normas APA | 12 de junio | 2:00 p.m. – 4:00 p.m.',
  SESION_2_TITULO: 'Normas APA — Investiga mejor',
  SESION_2_FECHA:  'Viernes 12 de junio de 2026',
  SESION_2_HORA:   '2:00 p.m. – 4:00 p.m.',
  SESION_2_INICIO: '20260612T190000Z',  // UTC — ajusta según tu zona horaria
  SESION_2_FIN:    '20260612T210000Z',
  SESION_2_MEET:   'https://meet.google.com/TU-ENLACE-SESION-2',

  // --------------------------------------------------
  // 📋 CAMPOS DEL FORMULARIO
  // Deben coincidir exactamente con los títulos de las
  // preguntas en tu Google Form (respeta tildes y espacios)
  // --------------------------------------------------
  CAMPO_NOMBRE:      'Nombre completo',
  CAMPO_PROGRAMA:    'Programa Academico',
  CAMPO_INSTITUCION: 'Institución',
  CAMPO_SESION:      '¿A cual sesión te inscribes?',

  // --------------------------------------------------
  // ✉️ CORREO
  // --------------------------------------------------
  NOMBRE_REMITENTE: 'Bibliotecas — TU INSTITUCIÓN',
  ASUNTO_PREFIJO:   '✅ Inscripción confirmada - ',

  // --------------------------------------------------
  // 🔗 RECURSOS INSTITUCIONALES
  // --------------------------------------------------
  URL_POLITICA_DATOS: 'https://TU-INSTITUCION.edu.co/politica-de-datos.pdf'

};						