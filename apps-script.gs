// 貼到 Google 試算表 → 擴充功能 → Apps Script
function doPost(e) {
  const lock = LockService.getScriptLock();
  lock.waitLock(10000); // 多人同時送出時避免互相覆蓋
  try {
    const d = JSON.parse(e.postData.contents);
    SpreadsheetApp.getActiveSpreadsheet().getSheets()[0].appendRow([
      d.time, d.name, d.school, d.grade, "'" + d.contact,
      (d.interests || []).join('、'), d.shopName, d.type, d.scores, d.code
    ]);
    return ContentService.createTextOutput('ok');
  } finally {
    lock.releaseLock();
  }
}
