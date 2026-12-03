/* JD RACING｜PIT WALL 載入器：頁面內容在 Google Apps Script，這裡負責抓來顯示（有快取，第二次開秒開） */
(function () {
  var API = 'https://script.google.com/macros/s/AKfycbx8WRLdx6-c5LgAGPKDiGGR7GkMYWfJYD6t9V84IOHhHRRhgS_QnCTwmf406piXurBo6Q/exec';
  var SRC_API = 'https://script.google.com/macros/s/AKfycbzxWz3q-JSCRB2045SAb1xiIiNt93PJ6-W8IXFEWOlpoUcLFp5gMTF7PFA7qCVcmeVe/exec';
  var page = document.currentScript.getAttribute('data-page');
  var KEY = 'jd_src_' + page + '_' + API.slice(-8);
  function show(html) {
    html = html.split(SRC_API).join(API);
    var go = function () { document.open(); document.write(html); document.close(); };
    if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', go); else go();
  }
  function load() {
    return fetch(API, { method: 'POST', body: JSON.stringify({ fn: 'siteSrc', args: [page] }) })
      .then(function (r) { return r.json(); })
      .then(function (j) { if (!j.ok) throw new Error(j.error); return j.data; });
  }
  function save(h) { try { localStorage.setItem(KEY, h); } catch (e) {} }
  var cached = null;
  try { cached = localStorage.getItem(KEY); } catch (e) {}
  if (cached) {
    show(cached);
    load().then(save).catch(function () {});
  } else {
    load().then(function (h) { save(h); show(h); }).catch(function () {
      var el = document.getElementById('ld');
      if (el) el.innerHTML = '<div id="er">連線失敗，請重新整理</div>';
    });
  }
})();
