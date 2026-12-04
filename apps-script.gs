/* =========================================================
   嶺東商管學院互動遊戲｜Google 試算表接收程式（所有遊戲共用）
   ---------------------------------------------------------
   安裝方式（只需做一次）：
   1. 開一份新的 Google 試算表 → 擴充功能 → Apps Script
   2. 刪掉預設內容，整段貼上這個檔案 → 儲存
   3. 上方選單選函式「setup」→ 執行（第一次會要求授權，按允許）
   4. 部署 → 新增部署作業 → 類型選「網頁應用程式」
        執行身分：我　／　誰可以存取：所有人 → 部署
   5. 複製「網頁應用程式網址」（結尾 /exec），
      貼到 assets/ltu-data.js 的 LTU_ENDPOINT
   6. 用瀏覽器打開該網址，看到「LTU OK」就代表部署成功

   之後若修改這段程式：部署 → 管理部署作業 → 編輯（鉛筆）
   → 版本選「新版本」→ 部署。這樣網址不會變。
   ========================================================= */

var SHEETS = {
  lead: {
    name: '名單',
    header: ['收到時間', '遊戲', '姓名', '學校', '年級', '手機或LINE', '興趣方向', '遊戲結果', '兌換碼', '裝置代號', '紀錄編號']
  },
  play: {
    name: '遊玩紀錄',
    header: ['收到時間', '遊戲', '事件', '分數', '結果', '是否通關', '裝置代號', '本次代號', '其他資料', '紀錄編號']
  }
};

function doPost(e) {
  var item;
  try {
    item = JSON.parse(e.postData.contents);
  } catch (err) {
    return text_('bad json');
  }
  if (!item || !SHEETS[item.kind] || !item.id) return text_('bad request');

  var lock = LockService.getScriptLock();
  lock.waitLock(20000); // 多人同時送出時排隊寫入
  try {
    // 同一筆資料若因網路重送，只記一次
    var cache = CacheService.getScriptCache();
    var key = 'id_' + String(item.id).slice(0, 40);
    if (cache.get(key)) return text_('dup');

    var d = item.data || {};
    var game = clip_(item.title || item.game, 40);
    var now = new Date();
    var row;
    if (item.kind === 'lead') {
      row = [now, game, d.name, d.school, d.grade, d.contact,
             (Array.isArray(d.interests) ? d.interests : []).join('、'),
             d.result, d.code, item.device, item.id];
    } else {
      var extra = {};
      Object.keys(d).forEach(function (k) {
        if (['event', 'score', 'result', 'cleared'].indexOf(k) < 0) extra[k] = d[k];
      });
      row = [now, game, d.event, d.score, d.result,
             d.cleared === true ? '是' : d.cleared === false ? '否' : '',
             item.device, item.session, Object.keys(extra).length ? JSON.stringify(extra) : '', item.id];
    }
    row = row.map(function (v, i) { return i === 0 ? v : safe_(v); });
    sheet_(item.kind).appendRow(row);
    cache.put(key, '1', 21600); // 記住 6 小時
    return text_('ok');
  } finally {
    lock.releaseLock();
  }
}

/* 用瀏覽器打開網址時顯示，用來確認部署成功 */
function doGet() {
  return text_('LTU OK');
}

/* 第一次安裝時手動執行一次：建立工作表與標題列 */
function setup() {
  Object.keys(SHEETS).forEach(sheet_);
}

function sheet_(kind) {
  var cfg = SHEETS[kind];
  var ss = SpreadsheetApp.getActiveSpreadsheet();
  var sh = ss.getSheetByName(cfg.name);
  if (!sh) {
    sh = ss.insertSheet(cfg.name);
    sh.appendRow(cfg.header);
    sh.setFrozenRows(1);
    sh.getRange(1, 1, 1, cfg.header.length).setFontWeight('bold').setBackground('#ede8ff');
    sh.getRange('A:A').setNumberFormat('yyyy/mm/dd hh:mm:ss');
  }
  return sh;
}

/* 一律當文字存，避免手機號碼掉 0、或內容被當成公式執行 */
function safe_(v) {
  if (v === undefined || v === null) return '';
  if (typeof v === 'number' || typeof v === 'boolean') return v;
  var t = clip_(v, 500);
  return t ? "'" + t : '';
}

function clip_(v, n) {
  return String(v == null ? '' : v).slice(0, n);
}

function text_(s) {
  return ContentService.createTextOutput(s);
}
