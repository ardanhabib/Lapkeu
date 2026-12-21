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

/** Dipanggil frontend untuk mengambil seluruh data. */
function getData() {
  setupSheets_();
  const ss = SpreadsheetApp.getActiveSpreadsheet();
  return {
    tx: readRows_(ss.getSheetByName("Transaksi")),
    goals: readRows_(ss.getSheetByName("Target")),
    cats: readRows_(ss.getSheetByName("Kategori"))
  };
}

/** Menyimpan seluruh state aplikasi ke spreadsheet. */
function saveData(data) {
  if (!data || !Array.isArray(data.tx) || !Array.isArray(data.goals)) {
    throw new Error("Format data tidak valid.");
  }
  const ss = SpreadsheetApp.getActiveSpreadsheet();
  setupSheets_();
  writeRows_(ss.getSheetByName("Transaksi"), SHEETS.Transaksi, data.tx);
  writeRows_(ss.getSheetByName("Target"), SHEETS.Target, data.goals);
  writeRows_(ss.getSheetByName("Kategori"), SHEETS.Kategori, data.cats || []);
  return { ok: true, savedAt: new Date().toISOString() };
}

function setupSheets_() {
  const ss = SpreadsheetApp.getActiveSpreadsheet();
  Object.keys(SHEETS).forEach(name => {
    let sh = ss.getSheetByName(name);
    if (!sh) sh = ss.insertSheet(name);
    if (sh.getLastRow() === 0) sh.appendRow(SHEETS[name]);
  });
}

function readRows_(sheet) {
  const values = sheet.getDataRange().getValues();
  if (values.length < 2) return [];
  const headers = values.shift().map(String);
  return values.filter(row => row.some(cell => cell !== "")).map(row => {
    const obj = {};
    headers.forEach((key, i) => {
      let value = row[i];
      if (value instanceof Date) {
        value = Utilities.formatDate(value, Session.getScriptTimeZone(), "yyyy-MM-dd");
      }
      obj[key] = value;
    });
    return obj;
  });
}

function writeRows_(sheet, headers, records) {
  sheet.clearContents();
  sheet.getRange(1, 1, 1, headers.length).setValues([headers]);
  if (!records.length) return;
  const values = records.map(record =>
    headers.map(key => record[key] == null ? "" : record[key])
  );
  sheet.getRange(2, 1, values.length, headers.length).setValues(values);
}
