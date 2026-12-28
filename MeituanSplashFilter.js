// 美团外卖开屏清理：关 shark 开屏开关 + 清开屏字段
// shark_config 处理参考杏九 Meituan-Waimai 脚本
(function () {
  try {
    var body = $response && $response.body;
    if (!body) { $done({}); return; }
    var obj = null;
    try { obj = JSON.parse(body); } catch (e) { $done({}); return; }
    if (!obj || typeof obj !== "object") { $done({}); return; }
    var changed = false;
    var cfg = obj.waimai && obj.waimai.data && obj.waimai.data.customer && obj.waimai.data.customer.shark_config;
    if (cfg && typeof cfg === "object") {
      if (cfg.shark_switch !== 0) { cfg.shark_switch = 0; changed = true; }
      if ("shark_push_switch" in cfg && cfg.shark_push_switch !== 0) { cfg.shark_push_switch = 0; changed = true; }
    }
    var keys = ["startpicture", "start_picture", "openscreen", "splash", "splash_ad", "open_screen"];
    function walk(o) {
      if (!o || typeof o !== "object") return;
      Object.keys(o).forEach(function (k) {
        if (keys.indexOf(k.toLowerCase()) !== -1) {
          if (Array.isArray(o[k]) && o[k].length) { o[k] = []; changed = true; }
          else if (o[k] && typeof o[k] === "object" && Object.keys(o[k]).length) { o[k] = {}; changed = true; }
          else if (typeof o[k] === "string" && o[k]) { o[k] = ""; changed = true; }
        } else walk(o[k]);
      });
    }
    walk(obj);
    if (changed) $done({ body: JSON.stringify(obj) });
    else $done({});
  } catch (e) { $done({}); }
})();
