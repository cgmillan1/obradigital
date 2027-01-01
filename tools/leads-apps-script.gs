/**
 * Obra Digital: recibe los formularios de obradigitalutah.com.
 * Atiende dos: el corto de la portada y la solicitud de web gratis 2027 (/free/).
 *
 * Cómo instalarlo (una sola vez, unos 3 minutos):
 * 1. Abre el Apps Script "Obra Digital Aperturas" (el mismo que guarda las visitas).
 * 2. Pega todo esto al final del archivo. No borres tu doGet. Si ya tenías un doPost, reemplázalo.
 * 3. Elige la función "probarSolicitud" arriba y toca Ejecutar. Acepta los permisos (hoja y correo).
 *    Te debe llegar un correo de prueba y aparecer una fila en la pestaña "Solicitudes 2027".
 * 4. Implementar > Administrar implementaciones > lápiz > Versión: "Nueva versión" > Implementar.
 *    Así la URL /exec sigue siendo la misma.
 * 5. Avísale a Claude para activar esa URL en assets/config.js.
 */
var OD_SHEET = '1NVmKHqeGm6DcOf2LCQPrDEcK2xVV516a2SGVcPtE5es';
var OD_TO = 'cristian@obradigitalutah.com';
var OD_MAX_DIA = 60; // tope de solicitudes por día, para frenar abuso

function odClean(v, max) { return String(v == null ? '' : v).replace(/[\r\n\t]+/g, ' ').slice(0, max).trim(); }
// Evita que una fórmula escrita en el formulario se ejecute en la hoja.
function odSafe(v) { return /^[=+\-@]/.test(v) ? "'" + v : v; }
function odOut(t) { return ContentService.createTextOutput(t); }

function doPost(e) {
  var d = {};
  try { d = JSON.parse(e.postData.contents); } catch (err) { return odOut('bad'); }
  if (!d || typeof d !== 'object') return odOut('bad');
  return d.type === 'free2027' ? odSolicitud(d) : odContacto(d);
}

/* ---------- formulario corto de la portada ---------- */
function odContacto(d) {
  var name = odClean(d.name, 80), phone = odClean(d.phone, 30), biz = odClean(d.biz, 120);
  var want = d.want === 'video' ? 'Revisión en video' : 'Concepto gratis';
  if (!name || phone.replace(/\D/g, '').length < 10) return odOut('bad');
  odFila('Contactos', ['Fecha (Utah)', 'Nombre', 'Teléfono', 'Negocio o página', 'Quiere', 'Idioma', 'Formulario', 'Página'],
    [odHoy('yyyy-MM-dd HH:mm'), name, phone, biz, want, odClean(d.lang, 2), odClean(d.form, 4), odClean(d.page, 80)]);
  MailApp.sendEmail({ to: OD_TO, subject: 'Nuevo contacto en obradigitalutah.com: ' + name,
    body: 'Nombre: ' + name + '\nTeléfono: ' + phone + '\nNegocio o página: ' + (biz || '(no puso)') +
      '\nQuiere: ' + want + '\nIdioma: ' + odClean(d.lang, 2) + '\n\nRespóndele hoy por mensaje.' });
  return odOut('ok');
}

/* ---------- solicitud de web gratis 2027 ---------- */
var OD_TXT = {
  goal: { calls: 'Llamadas', quotes: 'Pedidos de cotización', bookings: 'Citas', trust: 'Mostrar su trabajo' },
  photos: { yes: 'Muchas', some: 'Algunas', no: 'Todavía no' },
  team: { '1': 'Solo', '2-4': '2 a 4', '5-10': '5 a 10', '11+': 'Más de 10' },
  runs: { paper: 'Papel o memoria', chat: 'Mensajes y WhatsApp', sheets: 'Excel o Sheets', software: 'Una app que paga' },
  system: { yes: 'Sí, quiere verlo', later: 'Tal vez después', no: 'No, solo la web' }
};
// Qué tan probable es que compre el sistema interno: equipo + desorden + interés (0 a 8).
function odPuntaje(d) {
  return ({ '2-4': 2, '5-10': 3, '11+': 3 }[d.team] || 0) + ({ paper: 2, chat: 2, sheets: 2, software: 1 }[d.runs] || 0) + ({ yes: 3, later: 1 }[d.system] || 0);
}
function odSolicitud(d) {
  var c = {}, k;
  ['name', 'biz', 'phone', 'email', 'city', 'trade', 'current', 'ref'].forEach(function (f) { c[f] = odClean(d[f], f === 'trade' || f === 'current' ? 160 : 120); });
  for (k in OD_TXT) { c[k] = String(d[k] || ''); if (!OD_TXT[k][c[k]]) return odOut('bad'); }
  c.lang = d.lang === 'es' ? 'es' : 'en';
  if (!c.name || !c.biz || !c.city || !c.trade || d.agree !== '1') return odOut('bad');
  if (c.phone.replace(/\D/g, '').length < 8 || !/^[^\s@,;<>]+@[^\s@,;<>]+\.[^\s@,;<>]{2,}$/.test(c.email)) return odOut('bad');

  var cache = CacheService.getScriptCache(), dia = 'od' + odHoy('yyyyMMdd'), n = Number(cache.get(dia) || 0);
  if (n >= OD_MAX_DIA) return odOut('full');
  var rep = 'odm' + Utilities.base64EncodeWebSafe(c.email.toLowerCase()).slice(0, 200);
  if (cache.get(rep)) return odOut('ok'); // la misma persona tocó enviar dos veces
  cache.put(dia, String(n + 1), 21600);

  var p = odPuntaje(c), nivel = p >= 6 ? 'ALTO' : p >= 4 ? 'MEDIO' : 'BAJO';
  var head = ['Fecha (Utah)', 'Estado', 'Negocio', 'Nombre', 'Teléfono', 'Correo', 'Ciudad', 'Rubro', 'Página actual', 'Objetivo', 'Fotos', 'Equipo', 'Se organiza con', 'Quiere ver el sistema', 'Potencial sistema', 'Idioma', 'Llegó desde'];
  odFila('Solicitudes 2027', head, [odHoy('yyyy-MM-dd HH:mm'), 'Nueva', c.biz, c.name, c.phone, c.email, c.city, c.trade, c.current,
    OD_TXT.goal[c.goal], OD_TXT.photos[c.photos], OD_TXT.team[c.team], OD_TXT.runs[c.runs], OD_TXT.system[c.system], nivel + ' (' + p + '/8)', c.lang, c.ref || 'directo']);
  cache.put(rep, '1', 21600);

  var es = c.lang === 'es', first = c.name.split(' ')[0];
  var wa = 'https://wa.me/' + c.phone.replace(/\D/g, '').replace(/^(\d{10})$/, '1$1') + '?text=' + encodeURIComponent(es
    ? 'Hola ' + first + ', soy Cristian de Obra Digital. Recibí tu solicitud de web gratis para ' + c.biz + '. ¿Me mandas tu logo y tus mejores fotos?'
    : 'Hi ' + first + ', this is Cristian from Obra Digital. I got your free website application for ' + c.biz + '. Could you send me your logo and your best photos?');
  MailApp.sendEmail({ to: OD_TO, replyTo: c.email, subject: 'Solicitud web gratis 2027: ' + c.biz + ' [sistema ' + nivel + ']',
    body: ['Negocio: ' + c.biz, 'Nombre: ' + c.name, 'Teléfono: ' + c.phone, 'Correo: ' + c.email, 'Ciudad: ' + c.city, 'Rubro: ' + c.trade,
      'Página actual: ' + (c.current || '(no tiene)'), 'Objetivo: ' + OD_TXT.goal[c.goal], 'Fotos: ' + OD_TXT.photos[c.photos],
      '', 'Equipo: ' + OD_TXT.team[c.team], 'Se organiza con: ' + OD_TXT.runs[c.runs], 'Sistema: ' + OD_TXT.system[c.system], 'Potencial sistema: ' + nivel + ' (' + p + '/8)',
      '', 'Idioma: ' + c.lang, 'Llegó desde: ' + (c.ref || 'directo'), '', 'Escribirle por WhatsApp (mensaje listo):', wa].join('\n') });

  // Acuse de recibo para quien aplicó. Texto fijo: no repite nada de lo que escribió.
  try {
    MailApp.sendEmail({ to: c.email, name: 'Obra Digital', replyTo: OD_TO,
      subject: es ? 'Recibimos tu solicitud de web gratis' : 'We got your free website application',
      body: es
        ? 'Hola,\n\nRecibimos tu solicitud de web gratis 2027. La leo yo mismo y te respondo en 3 días hábiles, tanto si te toca este mes como si quedas en la lista del próximo.\n\nPara adelantar, junta tu logo y tus 5 a 10 mejores fotos. Puedes mandarlas respondiendo este correo.\n\nCristian Millan\nObra Digital\n801-719-4237\nobradigitalutah.com\n\nSi no fuiste tú quien aplicó, ignora este correo.'
        : 'Hi,\n\nWe got your 2027 free website application. I read each one myself and will answer within 3 business days, whether you are picked this month or placed on next month\'s list.\n\nTo get ahead, gather your logo and your 5 to 10 best photos. You can send them by replying to this email.\n\nCristian Millan\nObra Digital\n801-719-4237\nobradigitalutah.com\n\nIf you did not apply, please ignore this email.' });
  } catch (err) { console.warn('Acuse no enviado: ' + err); }
  return odOut('ok');
}

/* ---------- ayudas ---------- */
function odHoy(f) { return Utilities.formatDate(new Date(), 'America/Denver', f); }
function odFila(tab, head, row) {
  var lock = LockService.getScriptLock(); lock.waitLock(10000);
  try {
    var ss = SpreadsheetApp.openById(OD_SHEET), sh = ss.getSheetByName(tab) || ss.insertSheet(tab);
    if (sh.getLastRow() === 0) { sh.appendRow(head); sh.setFrozenRows(1); }
    sh.appendRow(row.map(function (v) { return odSafe(String(v)); }));
  } finally { lock.releaseLock(); }
}
function probarSolicitud() {
  console.log(odSolicitud({ type: 'free2027', name: 'Prueba Cristian', biz: 'PRUEBA borrar', phone: '8015550100', email: OD_TO, city: 'Utah', trade: 'Prueba', goal: 'calls', photos: 'yes', team: '5-10', runs: 'chat', system: 'yes', agree: '1', lang: 'es' }).getContent());
}
