// 美团外卖开屏清理：递归清掉配置里的开屏广告字段
(function () {
  try {
    var body = $response && $response.body;
    if (!body) { $done({}); return; }
    var obj = null;
    try { obj = JSON.parse(body); } catch (e) { $done({}); return; }
    if (!obj || typeof obj !== "object") { $done({}); return; }
    var changed = false;
    var keys = ["startpicture", "openscreen", "splash", "splash_ad", "open_screen"];
    function walk(o) {
      if (!o || typeof o !== "object") return;
      Object.keys(o).forEach(function (k) {
        var lk = k.toLowerCase();
        if (keys.indexOf(lk) !== -1) {
          if (Array.isArray(o[k]) && o[k].length) { o[k] = []; changed = true; }
          else if (o[k] && typeof o[k] === "object" && Object.keys(o[k]).length) { o[k] = {}; changed = true; }
        } else walk(o[k]);
      });
    }
    walk(obj);
    if (changed) $done({ body: JSON.stringify(obj) });
    else $done({});
  } catch (e) { $done({}); }
})();
