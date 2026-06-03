function onFormSubmit(e) {
  Logger.log('=== INICIO onFormSubmit ===');
  
  const respuestas = e.response.getItemResponses();
  const correo = e.response.getRespondentEmail();
  Logger.log('Correo capturado: ' + correo);
  
  let nombre = '';
  let programa = '';
  let institucion = '';
  let sesiones = [];

  for (let r of respuestas) {
    const pregunta = r.getItem().getTitle().trim();
    const valor = r.getResponse();
    Logger.log('Pregunta: [' + pregunta + '] Valor: [' + valor + ']');
    
    if (pregunta === 'Nombre completo') nombre = valor;
    if (pregunta === 'Programa Academico') programa = valor;
    if (pregunta === 'Institución') institucion = valor;
    if (pregunta === '¿A cual sesión te inscribes?') {
      sesiones = Array.isArray(valor) ? valor : [valor];
    }
  }

  Logger.log('Nombre: ' + nombre);
  Logger.log('Programa: ' + programa);
  Logger.log('Institución: ' + institucion);
  Logger.log('Sesiones encontradas: ' + sesiones.length);

  const eventos = {
    'Sesión 1 —Gestores | 10 de junio | 9:00 a.m. – 11:00 a.m.': {
      titulo: 'Gestores bibliográficos — Investiga mejor',
      fecha: 'Miércoles 10 de junio de 2026',
      hora: '9:00 a.m. – 11:00 a.m.',
      inicio: '20260610T140000Z',
      fin:    '20260610T160000Z',
      meet:   'https://meet.google.com/ops-knop-eod'
    },
    'Sesión 2 — Normas APA | 12 de junio | 2:00 p.m. – 4:00 p.m.': {
      titulo: 'Normas APA — Investiga mejor',
      fecha: 'Viernes 12 de junio de 2026',
      hora: '2:00 p.m. – 4:00 p.m.',
      inicio: '20260612T190000Z',
      fin:    '20260612T210000Z',
      meet:   'https://meet.google.com/kpa-ygpi-tfa'
    }
  };

  for (let sesion of sesiones) {
    Logger.log('Procesando sesión: [' + sesion + ']');
    const ev = eventos[sesion];
    Logger.log('Evento encontrado: ' + (ev ? 'SÍ' : 'NO'));
    if (!ev) continue;

    const gcalUrl = 'https://www.google.com/calendar/render?action=TEMPLATE'
      + '&text=' + encodeURIComponent(ev.titulo)
      + '&dates=' + ev.inicio + '/' + ev.fin
      + '&details=' + encodeURIComponent('Enlace de conexion: ' + ev.meet)
      + '&location=' + encodeURIComponent(ev.meet);

    const ics = [
      'BEGIN:VCALENDAR',
      'VERSION:2.0',
      'BEGIN:VEVENT',
      'SUMMARY:' + ev.titulo,
      'DTSTART:' + ev.inicio,
      'DTEND:' + ev.fin,
      'DESCRIPTION:Enlace de conexion: ' + ev.meet,
      'LOCATION:' + ev.meet,
      'END:VEVENT',
      'END:VCALENDAR'
    ].join('\r\n');

    const adjunto = Utilities.newBlob(ics, 'text/calendar', 'invitacion.ics');

    const htmlBody = `
    <div style="font-family:Arial,sans-serif;max-width:600px;margin:0 auto;background:#f9f9f9;border-radius:8px;overflow:hidden;">
      
      <!-- HEADER -->
      <div style="background:linear-gradient(135deg,#1a3a5c,#2e6da4);padding:32px 24px;text-align:center;">
        <p style="color:#a8d4f5;margin:0 0 6px 0;font-size:13px;letter-spacing:2px;text-transform:uppercase;">Bibliotecas Areandina</p>
        <h1 style="color:#ffffff;margin:0;font-size:22px;line-height:1.3;">Investiga mejor: gestores<br>bibliograficos y APA en practica</h1>
      </div>

      <!-- CUERPO -->
      <div style="background:#ffffff;padding:32px 24px;">
        
        <p style="color:#333;font-size:15px;margin:0 0 16px 0;">Hola <strong>${nombre}</strong>,</p>
        <p style="color:#555;font-size:14px;margin:0 0 24px 0;">✅Tu inscripcion ha sido confirmada. A continuacion encontraras los detalles de tu sesion:</p>

        <!-- TARJETA DEL EVENTO -->
        <div style="background:#f0f6ff;border-left:4px solid #2e6da4;border-radius:4px;padding:20px;margin-bottom:24px;">
          <p style="margin:0 0 10px 0;font-size:16px;font-weight:bold;color:#1a3a5c;">${ev.titulo}</p>
          <p style="margin:0 0 6px 0;font-size:13px;color:#555;"><strong>Fecha:</strong> ${ev.fecha}</p>
          <p style="margin:0 0 6px 0;font-size:13px;color:#555;"><strong>Hora:</strong> ${ev.hora}</p>
          <p style="margin:0;font-size:13px;color:#555;"><strong>Institucion:</strong> ${institucion}${programa ? ' — ' + programa : ''}</p>
        </div>

        <!-- ENLACE -->
        <p style="font-size:14px;color:#333;margin:0 0 8px 0;"><strong>Enlace de conexion:</strong></p>
        <p style="margin:0 0 24px 0;">
          <a href="${ev.meet}" style="color:#2e6da4;font-size:13px;word-break:break-all;">${ev.meet}</a>
        </p>

        <!-- BOTONES CALENDARIO -->
        <p style="font-size:14px;color:#333;margin:0 0 12px 0;"><strong>Agrega el evento a tu calendario:</strong></p>
        <table style="margin-bottom:24px;">
          <tr>
            <td style="padding-right:12px;">
              <a href="${gcalUrl}" style="display:inline-block;background:#4285F4;color:#ffffff;padding:10px 18px;text-decoration:none;border-radius:4px;font-size:13px;font-weight:bold;">
                Google Calendar
              </a>
            </td>
            <td>
              <span style="font-size:13px;color:#555;">O abre el archivo <strong>.ics</strong> adjunto para Outlook</span>
            </td>
          </tr>
        </table>

        <!-- AVISO -->
        <div style="background:#fff8e1;border:1px solid #ffe082;border-radius:4px;padding:12px 16px;margin-bottom:24px;">
          <p style="margin:0;font-size:13px;color:#5d4037;">
            <strong>Recuerda:</strong> Participa desde tu equipo personal (computador o portatil) con acceso a internet. Ten a mano tu correo institucional.
          </p>
        </div>

        <p style="font-size:13px;color:#777;font-style:italic;margin:0 0 24px 0;">Organiza tus fuentes, fortalece tu investigacion.</p>

        <!-- POLITICA DE DATOS -->
        <p style="font-size:11px;color:#aaa;margin:0;">
          Al inscribirte aceptaste el tratamiento de tus datos personales segun la politica de Areandina.
          <a href="https://brujula.areandina.edu.co/permanencia/terminos_condiciones.pdf" style="color:#aaa;">Ver politica de datos</a>
        </p>

      </div>

      <!-- FOOTER -->
      <div style="background:#1a3a5c;padding:16px 24px;text-align:center;">
        <p style="color:#a8d4f5;margin:0 0 4px 0;font-size:12px;">Bibliotecas Areandina &nbsp;|&nbsp; Fundacion Universitaria del Area Andina</p>
        <p style="color:#6b93b8;margin:0;font-size:11px;">Este espacio es posible gracias a los acuerdos interbibliotecarios entre nuestras instituciones.</p>
      </div>

    </div>
    `;

    Logger.log('Enviando correo a: ' + correo);
    GmailApp.sendEmail(
      correo,
      '✅Inscripcion confirmada - ' + ev.titulo,
      '',
      {
        htmlBody: htmlBody,
        attachments: [adjunto],
        name: 'Bibliotecas Areandina'
      }
    );
    Logger.log('Correo enviado exitosamente');
  }
  
  Logger.log('=== FIN onFormSubmit ===');
}