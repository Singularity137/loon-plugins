// 京东开屏广告过滤
// 开屏处理逻辑参考 Hey-sayiwanna/Surge-Modules 的 JDPure 开屏部分：
// start 接口返回 images / data / showTimesDaily，全部清空。
// 京东新版接口名可能不在 URL 里，这里按响应形状识别，不依赖 functionId。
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
      var isSplash = Array.isArray(o.images) && ("showTimesDaily" in o || Array.isArray(o.data));
      if (!isSplash) return;
      if (o.images.length) { o.images = []; changed = true; }
      if (Array.isArray(o.data) && o.data.length) { o.data = []; changed = true; }
      if ("showTimesDaily" in o && o.showTimesDaily !== 0) { o.showTimesDaily = 0; changed = true; }
    }
    clean(obj);
    if (obj.data && typeof obj.data === "object" && !Array.isArray(obj.data)) clean(obj.data);
    if (obj.result && typeof obj.result === "object") clean(obj.result);
    if (changed) $done({ body: JSON.stringify(obj) });
    else $done({});
  } catch (e) {
    $done({});
  }
})();
