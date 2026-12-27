// 斗鱼广告识别分流
const url = $request.url;
try {
  if (url.indexOf("yubanc/api/feed/") !== -1) {
    const obj = JSON.parse($response.body);
    if (obj.data && Array.isArray(obj.data.list)) {
      obj.data.list = obj.data.list.filter(function (i) { return i.type !== "ad"; });
    }
    $done({ body: JSON.stringify(obj) });
  } else if (url.indexOf("roomPushAd") !== -1) {
    $done({ response: { status: 200, headers: { "Content-Type": "application/json" }, body: JSON.stringify({ error: 0, data: [] }) } });
  } else {
    const body = $request.body || "";
    let posid = "";
    try { const o = JSON.parse(body); posid = String(o.posid || o.posId || ""); }
    catch (e) { const m = body.match(/posid["'=:\s]+(\d+)/i); if (m) posid = m[1]; }
    if (["2111445", "2113471"].indexOf(posid) !== -1) {
      $done({ response: { status: 200, headers: { "Content-Type": "application/json" }, body: JSON.stringify({ error: 0, data: { list: [], adxc: { adBarSwitch: "0", adSubSwitch: "0" } } }) } });
    } else {
      $done({});
    }
  }
} catch (e) { $done({}); }
