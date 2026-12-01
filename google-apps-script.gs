/**
 * RSVP + Birthday Wishes receiver for the Umah 50th invitation.
 * Paste this into Extensions > Apps Script inside your Google Sheet, then Deploy as a Web app.
 * RSVPs go to a sheet called "RSVPs". Wishes go to a sheet called "Wishes". Both are created automatically.
 */
const RSVP_HEADERS = ['Time (Lagos)', 'Name', 'Phone', 'Attending', 'Guests', 'Dietary', 'Message', 'Page'];
const WISH_HEADERS = ['Time (Lagos)', 'Name', 'Wishes', 'Page'];

// Stops spreadsheet formulas being injected through form fields (= + - @ at the start of a cell).
function clean_(v, max) {
  let s = String(v == null ? '' : v).replace(/[\u0000-\u0008\u000B\u000C\u000E-\u001F]/g, '').trim().slice(0, max || 500);
  if (/^[=+\-@\t\r]/.test(s)) s = "'" + s;
  return s;
}

function sheet_(name, headers) {
  const ss = SpreadsheetApp.getActiveSpreadsheet();
  let sh = ss.getSheetByName(name);
  if (!sh) { sh = ss.insertSheet(name); sh.appendRow(headers); sh.setFrozenRows(1); sh.getRange(1, 1, 1, headers.length).setFontWeight('bold'); }
  return sh;
}

function doPost(e) {
  const lock = LockService.getScriptLock();
  try {
    lock.waitLock(15000);
    const d = JSON.parse(e.postData.contents);
    if (d.website) return json_({ ok: true });                 // honeypot
    const when = Utilities.formatDate(new Date(), 'Africa/Lagos', 'yyyy-MM-dd HH:mm:ss');
    if (d.kind === 'wish') {
      sheet_('Wishes', WISH_HEADERS).appendRow([when, clean_(d.name, 80), clean_(d.wishes, 600), clean_(d.page, 200)]);
    } else {
      const sh = sheet_('RSVPs', RSVP_HEADERS);
      const row = sh.getLastRow() + 1;
      sh.getRange(row, 3).setNumberFormat('@');                  // keep leading zeros in phone numbers
      sh.getRange(row, 1, 1, 8).setValues([[when, clean_(d.name, 80), clean_(d.phone, 30), clean_(d.attending, 30),
        Number(d.guests) || 0, clean_(d.dietary, 200), clean_(d.message, 600), clean_(d.page, 200)]]);
    }
    return json_({ ok: true });
  } catch (err) {
    return json_({ ok: false, error: String(err) });
  } finally {
    try { lock.releaseLock(); } catch (x) {}
  }
}

function doGet() { return json_({ ok: true, message: 'RSVP endpoint is live.' }); }
function json_(o) { return ContentService.createTextOutput(JSON.stringify(o)).setMimeType(ContentService.MimeType.JSON); }
