// 京东开屏广告过滤（按响应形状识别，不依赖 functionId）
// 京东新版把 functionId 加密进请求体，URL 里看不到，
// 所以按开屏接口的响应特征识别：images 数组 + showTimesDaily。
(function () {
  try {
    var body = $response && $response.body;
    if (!body) { $done({}); return; }
    var obj = null;
    try { obj = JSON.parse(body); } catch (e) { $done({}); return; }
    if (!obj || typeof obj !== "object") { $done({}); return; }
    var changed = false;
    function clean(o) {
      if (!o || typeof o !== "object") return;
      if (Array.isArray(o.images) && o.images.length > 0 && ("showTimesDaily" in o || "countdown" in o || "showTime" in o)) {
        o.images = [];
        changed = true;
      }
      if ("showTimesDaily" in o && o.showTimesDaily) {
        o.showTimesDaily = 0;
        changed = true;
      }
    }
    clean(obj);
    if (obj.data && typeof obj.data === "object") clean(obj.data);
    if (obj.result && typeof obj.result === "object") clean(obj.result);
    if (changed) $done({ body: JSON.stringify(obj) });
    else $done({});
  } catch (e) {
    $done({});
  }
})();
