// ══════════════════════════════════════════════════════════════
//  Google Apps Script — Guru Charitra Parayan Registration
//  Paste this code in: script.google.com → New Project
// ══════════════════════════════════════════════════════════════

const SHEET_ID = "1FkNBNewtjTDfy-ZcXaqKVuxtTL8lsAv8mlm8DEywK0Q";

// ── POST: Save new registration ────────────────────────────────
function doPost(e) {
  const sheet = SpreadsheetApp.openById(SHEET_ID).getActiveSheet();

  // Add header row if sheet is empty
  if (sheet.getLastRow() === 0) {
    sheet.appendRow(["वेळ", "नाव", "मोबाईल", "कार्यक्रम", "दिवस", "टाईम स्लॉट"]);
  }

  const data = JSON.parse(e.postData.contents);

  sheet.appendRow([
    new Date(),
    data.name,
    data.mobile,
    data.activity,
    "दिवस " + data.day,
    data.time,
  ]);

  return ContentService
    .createTextOutput(JSON.stringify({ status: "ok" }))
    .setMimeType(ContentService.MimeType.JSON);
}

// ── GET: Fetch all registrations ───────────────────────────────
function doGet(e) {
  const sheet = SpreadsheetApp.openById(SHEET_ID).getActiveSheet();
  const rows  = sheet.getDataRange().getValues();

  return ContentService
    .createTextOutput(JSON.stringify(rows))
    .setMimeType(ContentService.MimeType.JSON);
}
