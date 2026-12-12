/**
 * Obra Digital: recibe los contactos del formulario corto de obradigitalutah.com.
 *
 * Cómo instalarlo (una sola vez, unos 3 minutos):
 * 1. Abre el Apps Script "Obra Digital Aperturas" (el mismo que guarda las visitas).
 * 2. Pega esta función al final del archivo. No borres tu doGet.
 * 3. Implementar > Administrar implementaciones > lápiz > Versión: "Nueva versión" > Implementar.
 *    Así la URL /exec sigue siendo la misma.
 * 4. Avísale a Claude para poner esa URL en LEAD_URL del index.html.
 *
 * Guarda cada contacto en la pestaña "Contactos" (la crea si no existe) y te manda un correo.
 */
function doPost(e) {
  var d = {};
  try { d = JSON.parse(e.postData.contents); } catch (err) { return ContentService.createTextOutput('bad'); }

  var clean = function (v, max) { return String(v || '').replace(/[\r\n\t]+/g, ' ').slice(0, max).trim(); };
  var name = clean(d.name, 80), phone = clean(d.phone, 30), biz = clean(d.biz, 120);
  var want = d.want === 'video' ? 'Revisión en video' : 'Concepto gratis';
  if (!name || phone.replace(/\D/g, '').length < 10) return ContentService.createTextOutput('bad');

  // Evita que una fórmula escrita en el formulario se ejecute en la hoja.
  var safe = function (v) { return /^[=+\-@]/.test(v) ? "'" + v : v; };

  var lock = LockService.getScriptLock();
  lock.waitLock(10000);
  try {
    var ss = SpreadsheetApp.openById('1NVmKHqeGm6DcOf2LCQPrDEcK2xVV516a2SGVcPtE5es');
    var sh = ss.getSheetByName('Contactos') || ss.insertSheet('Contactos');
    if (sh.getLastRow() === 0) sh.appendRow(['Fecha (Utah)', 'Nombre', 'Teléfono', 'Negocio o página', 'Quiere', 'Idioma', 'Formulario', 'Página']);
    var when = Utilities.formatDate(new Date(), 'America/Denver', 'yyyy-MM-dd HH:mm');
    sh.appendRow([when, safe(name), safe(phone), safe(biz), want, clean(d.lang, 2), clean(d.form, 4), clean(d.page, 80)]);
  } finally {
    lock.releaseLock();
  }

  MailApp.sendEmail({
    to: 'cristian@obradigitalutah.com',
    subject: 'Nuevo contacto en obradigitalutah.com: ' + name,
    body: 'Nombre: ' + name + '\nTeléfono: ' + phone + '\nNegocio o página: ' + (biz || '(no puso)') +
          '\nQuiere: ' + want + '\nIdioma: ' + clean(d.lang, 2) + '\n\nRespóndele hoy por mensaje.'
  });
  return ContentService.createTextOutput('ok');
}
