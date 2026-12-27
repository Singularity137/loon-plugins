// 斗鱼直播间横幅广告识别分流：请求阶段看广告位编号
// 直播间横幅编号直接返回空广告，不发给服务器；其他编号原样放行
const LIVE_POSIDS = ["2111445", "2113471", "2114790"];
try {
  const url = $request.url || "";
  const body = $request.body || "";
  let posid = "";
  if (body) {
    try {
      const obj = JSON.parse(body);
      posid = String(obj.posid || obj.posId || (obj.data && obj.data.posid) || "");
    } catch (e) {
      const m = body.match(/posid["'=:\s]+(\d+)/i);
      if (m) posid = m[1];
    }
  }
  if (LIVE_POSIDS.indexOf(posid) !== -1 || url.indexOf("roomPushAd") !== -1) {
    $done({
      response: {
        status: 200,
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ error: 0, data: { list: [], adxc: { adBarSwitch: "0", adSubSwitch: "0" } } })
      }
    });
  } else {
    $done({});
  }
} catch (e) {
  $done({});
}
