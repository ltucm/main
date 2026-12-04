/* =========================================================
   嶺東商管學院互動遊戲｜共用資料收集（所有遊戲共用）
   ---------------------------------------------------------
   ★ 只要改這一行：Google Apps Script 網頁應用程式網址（結尾 /exec）
   ========================================================= */
var LTU_ENDPOINT = 'https://script.google.com/macros/s/AKfycbx0LpaEVjTI9w9WwJAlfEnFnrdeKuZi2NWFLu-qwFRDhMk0UFf02oJk7Zd7fiVWAk1yMA/exec';

/* 以下不需修改 */
(function () {
  'use strict';
  var QKEY = 'ltu_queue_v1', DKEY = 'ltu_device_v1', MAXQ = 200;

  function rid(n) {
    var c = 'abcdefghjkmnpqrstuvwxyz23456789', s = '';
    var a = (window.crypto && crypto.getRandomValues) ? crypto.getRandomValues(new Uint8Array(n)) : null;
    for (var i = 0; i < n; i++) s += c[(a ? a[i] : Math.floor(Math.random() * 256)) % c.length];
    return s;
  }
  function store(k, v) { try { if (v === undefined) return localStorage.getItem(k); localStorage.setItem(k, v); } catch (e) { return null; } }
  var device = store(DKEY); if (!device) { device = rid(10); store(DKEY, device); }   // 匿名裝置代號（用來算不重複人數）
  var session = rid(8);                                                                 // 本次開啟頁面的代號

  function queue() { try { return JSON.parse(store(QKEY) || '[]'); } catch (e) { return []; } }
  function saveQueue(q) { store(QKEY, JSON.stringify(q.slice(-MAXQ))); }

  function post(item) {
    return fetch(LTU.endpoint(), {
      method: 'POST', mode: 'no-cors', keepalive: true,
      headers: { 'Content-Type': 'text/plain;charset=utf-8' },
      body: JSON.stringify(item)
    });
  }
  var flushing = false;
  function flush() {
    if (flushing || !LTU.endpoint() || (navigator.onLine === false)) return Promise.resolve();
    var q = queue(); if (!q.length) return Promise.resolve();
    flushing = true;
    var item = q[0];
    return post(item).then(function () {
      var rest = queue().filter(function (x) { return x.id !== item.id; }); saveQueue(rest);
      flushing = false; return flush();
    }, function () { flushing = false; });          // 網路失敗：留在佇列，之後再送
  }
  function send(kind, game, data) {
    var title = (window.LTU_GAME_TITLE || document.title.split('｜')[0] || game).trim();
    var item = { v: 1, id: rid(12), kind: kind, game: game, title: title, device: device, session: session,
                 clientTime: new Date().toISOString(), page: location.pathname, data: data || {} };
    if (!LTU.endpoint()) { console.info('[LTU] 尚未設定 LTU_ENDPOINT，資料未送出', item); return Promise.resolve(item); }
    var q = queue(); q.push(item); saveQueue(q);
    return flush().then(function () { return item; });
  }
  function esc(s) { return String(s == null ? '' : s).replace(/[&<>"']/g, function (c) { return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]; }); }
  function code(prefix) {
    var c = 'ABCDEFGHJKLMNPQRSTUVWXYZ23456789', s = '';
    var a = (window.crypto && crypto.getRandomValues) ? crypto.getRandomValues(new Uint8Array(4)) : [0, 0, 0, 0].map(function () { return Math.random() * 256; });
    for (var i = 0; i < 4; i++) s += c[Math.floor(a[i]) % c.length];
    return (prefix || 'LTU') + '-' + s;
  }

  var INTERESTS = ['創業與開店', '行銷企劃與品牌', '國際貿易與商務', '財務與會計', '電商與直播銷售', '還在探索中'];

  /* 共用留資料表單：LTU.leadForm(容器, {game, result, codePrefix, onDone}) */
  function leadForm(el, opt) {
    opt = opt || {};
    if (!document.getElementById('ltu-form-css')) {
      var st = document.createElement('style'); st.id = 'ltu-form-css';
      st.textContent = '.ltu-form{text-align:left;font-size:15px}.ltu-form label{display:block;font-weight:700;margin:10px 0 4px}' +
        '.ltu-form input[type=text],.ltu-form select{width:100%;box-sizing:border-box;padding:11px;font-size:16px;border:2px solid #5a4a7a;border-radius:12px;font-family:inherit;background:#fff}' +
        '.ltu-form .ltu-chk{display:flex;gap:8px;align-items:flex-start;font-weight:500;margin:6px 0}.ltu-form .ltu-chk input{width:20px;height:20px;flex:none;margin-top:2px}' +
        '.ltu-form .ltu-err{color:#c0392b;font-weight:700;min-height:1.2em;margin:6px 0}.ltu-form button{width:100%;padding:13px;font-size:17px;font-weight:800;border:0;border-radius:14px;background:#6657d9;color:#fff;cursor:pointer;font-family:inherit}' +
        '.ltu-form button:disabled{opacity:.6}.ltu-done{text-align:center}.ltu-code{font-size:30px;font-weight:900;letter-spacing:3px;color:#6657d9;border:3px dashed #6657d9;border-radius:14px;padding:8px;margin:8px 0;background:#f4f1ff}';
      document.head.appendChild(st);
    }
    var school = opt.school || '嶺東科技大學';
    el.innerHTML = '<form class="ltu-form" novalidate autocomplete="off">' +
      '<label>姓名或暱稱 *<input type="text" name="name" maxlength="20"></label>' +
      '<label>就讀學校 *<input type="text" name="school" maxlength="30" placeholder="例如：○○高中／高職"></label>' +
      '<label>年級 *<select name="grade"><option value="">請選擇</option><option>高一</option><option>高二</option><option>高三</option><option>其他</option></select></label>' +
      '<label>手機號碼或 LINE ID *<input type="text" name="contact" maxlength="30" placeholder="0912345678 或 LINE ID"></label>' +
      '<fieldset style="border:0;padding:0;margin:10px 0 0"><legend style="font-weight:700;padding:0">你對哪個方向有興趣？（可複選）</legend>' +
      (opt.interests || INTERESTS).map(function (t) { return '<label class="ltu-chk"><input type="checkbox" name="int" value="' + esc(t) + '"><span>' + esc(t) + '</span></label>'; }).join('') + '</fieldset>' +
      '<input type="text" name="website" tabindex="-1" autocomplete="off" style="position:absolute;left:-9999px" aria-hidden="true">' +
      '<label class="ltu-chk"><input type="checkbox" name="consent"><span>我已閱讀並同意：' + esc(school) + '僅將我填寫的資料用於招生資訊聯繫，並於招生作業結束後刪除。<b>未滿 18 歲者，已取得法定代理人同意。</b></span></label>' +
      '<div class="ltu-err"></div><button type="submit">✅ 送出</button></form>';
    var f = el.querySelector('form'), err = f.querySelector('.ltu-err'), btn = f.querySelector('button');
    f.addEventListener('submit', function (ev) {
      ev.preventDefault();
      if (f.website.value) return;                                  // 機器人陷阱欄位
      var v = function (n) { return f[n].value.trim(); };
      var m = !v('name') ? '請填寫姓名或暱稱' : !v('school') ? '請填寫就讀學校' : !f.grade.value ? '請選擇年級' :
              !v('contact') ? '請填寫手機號碼或 LINE ID' : !f.consent.checked ? '請勾選同意個資使用說明' : '';
      err.textContent = m; if (m) return;
      btn.disabled = true; btn.textContent = '送出中…';
      var lead = { name: v('name'), school: v('school'), grade: f.grade.value, contact: v('contact'),
                   interests: [].slice.call(f.querySelectorAll('input[name=int]:checked')).map(function (x) { return x.value; }),
                   result: opt.result || '', code: opt.codePrefix ? code(opt.codePrefix) : '' };
      LTU.lead(opt.game, lead).then(function () {
        el.innerHTML = '<div class="ltu-done"><div style="font-size:48px">🎉</div><b>資料已送出，謝謝你！</b>' +
          (lead.code ? '<div>你的兌換碼</div><div class="ltu-code">' + esc(lead.code) + '</div><div style="font-size:13px">請出示給攤位人員</div>' : '') + '</div>';
        if (opt.onDone) opt.onDone(lead);
      });
    });
  }

  window.LTU = {
    endpoint: function () { return (window.LTU_ENDPOINT_OVERRIDE || LTU_ENDPOINT || '').trim(); },
    device: device,
    /* 記錄遊玩事件：LTU.track('pet-shop','finish',{score:80, result:'全能寵物 CEO'}) */
    track: function (game, event, data) { var d = data || {}; d.event = event; return send('play', game, d); },
    /* 送出名單：LTU.lead('pet-shop',{name, school, grade, contact, interests, result, code}) */
    lead: function (game, lead) { return send('lead', game, lead); },
    leadForm: leadForm,
    code: code,
    flush: flush,
    pending: function () { return queue().length; }
  };
  window.addEventListener('online', flush);
  setTimeout(flush, 1500);                                          // 開頁時補送上次沒送出的資料
})();
