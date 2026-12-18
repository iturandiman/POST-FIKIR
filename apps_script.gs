/**
 * İTÜ Randıman Takımı — Post & Reels Fikir Havuzu Web App Backend
 * Kurulum:
 * 1. Google Sheet'te Uzantılar -> Apps Script açın.
 * 2. Bu kodu yapıştırıp kaydedin.
 * 3. Sağ üstten "Dağıt (Deploy)" -> "Yeni dağıtım (New deployment)" seçin.
 * 4. Tür: "Web uygulaması (Web app)"
 *    - Yürütme (Execute as): Ben (Me)
 *    - Erişim (Who has access): Herkes (Anyone)
 * 5. Oluşan Web App URL'sini index.html içindeki APPS_SCRIPT_URL değişkenine yapıştırın.
 */

const SHEET_NAME = 'Fikir Havuzu';

function doGet() {
  try {
    const ss = SpreadsheetApp.getActiveSpreadsheet();
    const sheet = ss.getSheetByName(SHEET_NAME) || ss.getSheets()[0];
    const data = sheet.getDataRange().getValues();
    if (data.length <= 1) {
      return jsonResponse({ ok: true, items: [] });
    }
    const items = [];
    for (let i = data.length - 1; i >= 1; i--) {
      const row = data[i];
      if (!row[2] && !row[5]) continue; // boş satırları atla
      items.push({
        tarih: String(row[0] || ''),
        oneren: String(row[1] || ''),
        baslik: String(row[2] || ''),
        format: String(row[3] || ''),
        kategori: String(row[4] || ''),
        detay: String(row[5] || ''),
        link: String(row[6] || ''),
        materyal: String(row[7] || ''),
        durum: String(row[8] || 'Fikir')
      });
    }
    return jsonResponse({ ok: true, items });
  } catch (err) {
    return jsonResponse({ ok: false, error: err.message });
  }
}

function doPost(e) {
  try {
    const body = JSON.parse(e.postData.contents);
    const ss = SpreadsheetApp.getActiveSpreadsheet();
    const sheet = ss.getSheetByName(SHEET_NAME) || ss.getSheets()[0];

    const now = Utilities.formatDate(new Date(), 'Europe/Istanbul', 'dd.MM.yyyy HH:mm');
    const row = [
      now,
      (body.oneren || 'Anonim').trim(),
      (body.baslik || '').trim(),
      (body.format || 'Reels').trim(),
      (body.kategori || 'Atölye').trim(),
      (body.detay || '').trim(),
      (body.link || '').trim(),
      (body.materyal || '').trim(),
      'Fikir'
    ];

    sheet.appendRow(row);
    return jsonResponse({ ok: true, message: 'Fikir eklendi!' });
  } catch (err) {
    return jsonResponse({ ok: false, error: err.message });
  }
}

function jsonResponse(obj) {
  return ContentService
    .createTextOutput(JSON.stringify(obj))
    .setMimeType(ContentService.MimeType.JSON);
}
