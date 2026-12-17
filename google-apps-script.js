/**
 * Jessy & Santi — Confirmación de asistencia
 * Este proyecto debe crearse desde Extensiones > Apps Script
 * dentro de la hoja de cálculo específica de respuestas.
 *
 * El manifiesto appsscript.json limita el acceso a la hoja vinculada
 * mediante https://www.googleapis.com/auth/spreadsheets.currentonly.
 */
function doPost(e) {
  const spreadsheet = SpreadsheetApp.getActiveSpreadsheet();

  if (!spreadsheet) {
    throw new Error(
      "No se encontró la hoja vinculada. Abre Apps Script desde Extensiones > Apps Script dentro de la hoja de respuestas."
    );
  }

  const sheet =
    spreadsheet.getSheetByName("Respuestas") ||
    spreadsheet.insertSheet("Respuestas");

  if (sheet.getLastRow() === 0) {
    sheet.appendRow([
      "Fecha de registro",
      "Nombre",
      "Asistencia",
      "Personas",
      "Mensaje"
    ]);
    sheet.getRange(1, 1, 1, 5).setFontWeight("bold");
  }

  const p = (e && e.parameter) ? e.parameter : {};
  sheet.appendRow([
    new Date(),
    p.nombre || "",
    p.asistencia || "",
    p.personas || "0",
    p.mensaje || ""
  ]);

  return ContentService
    .createTextOutput(JSON.stringify({ ok: true }))
    .setMimeType(ContentService.MimeType.JSON);
}
