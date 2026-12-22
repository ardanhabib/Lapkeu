const SHEETS = {
  Transaksi: ["id", "tipe", "kat", "jml", "tgl", "cat"],
  Target: ["id", "nama", "target", "terkumpul"],
  Kategori: ["tipe", "nama"]
};

function doGet() {
  setupSheets_();
  return HtmlService.createHtmlOutputFromFile("Index")
    .setTitle("Keuangan Pribadi")
    .addMetaTag("viewport", "width=device-width, initial-scale=1");
}

// Satu-satunya pintu akses data: wajib memakai kunci
function api(key, action, data) {
  const kunci = PropertiesService.getScriptProperties().getProperty("KUNCI");
  if (!kunci || key !== kunci) throw new Error("Kunci salah. Muat ulang halaman.");
  if (action === "getData") return getData_();
  if (action === "saveData") return saveData_(data);
  throw new Error("Aksi tidak dikenal.");
}

// Dipakai oleh halaman di GitHub Pages
function doPost(e) {
  let out;
  try {
    const req = JSON.parse(e.postData.contents);
    out = { result: api(req.key, req.action, req.data) || null };
  } catch (err) {
    out = { error: err.message };
  }
  return ContentService.createTextOutput(JSON.stringify(out))
    .setMimeType(ContentService.MimeType.JSON);
}

function getData_() {
  setupSheets_();
  return {
    tx: readRows_("Transaksi"),
    goals: readRows_("Target"),
    cats: readRows_("Kategori")
  };
}

function saveData_(data) {
  if (!data || !Array.isArray(data.tx) || !Array.isArray(data.goals) || !Array.isArray(data.cats)) {
    throw new Error("Format data tidak valid.");
  }
  const lock = LockService.getScriptLock();
  lock.waitLock(20000);
  try {
    setupSheets_();
    writeRows_("Transaksi", data.tx);
    writeRows_("Target", data.goals);
    writeRows_("Kategori", data.cats);
    SpreadsheetApp.flush();
  } finally {
    lock.releaseLock();
  }
}

function setupSheets_() {
  const ss = SpreadsheetApp.getActiveSpreadsheet();
  Object.keys(SHEETS).forEach(name => {
    const sh = ss.getSheetByName(name) || ss.insertSheet(name);
    if (sh.getLastRow() === 0) sh.appendRow(SHEETS[name]);
  });
}

function readRows_(name) {
  const ss = SpreadsheetApp.getActiveSpreadsheet();
  const values = ss.getSheetByName(name).getDataRange().getValues();
  const headers = values.shift().map(String);
  return values.filter(row => row.some(c => c !== "")).map(row => {
    const obj = {};
    headers.forEach((key, i) => {
      const v = row[i];
      obj[key] = v instanceof Date
        ? Utilities.formatDate(v, ss.getSpreadsheetTimeZone(), "yyyy-MM-dd")
        : v;
    });
    return obj;
  });
}

function writeRows_(name, records) {
  const sheet = SpreadsheetApp.getActiveSpreadsheet().getSheetByName(name);
  const headers = SHEETS[name];
  const values = [headers].concat(records.map(r => headers.map(key => {
    const v = r[key];
    if (v == null) return "";
    // Apostrof menjaga teks tetap teks (bukan angka atau rumus)
    return typeof v === "string" && key !== "tgl" ? "'" + v : v;
  })));
  sheet.clearContents();
  sheet.getRange(1, 1, values.length, headers.length).setValues(values);
}
