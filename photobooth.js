var KEY = "pb_namkhanh_last";
var MULTI = {
  ptb_game_4: 4,
  ptb_snoopy_2: 2
};
var RESET_MS = 180000; // Tự làm mới vòng chụp nếu nghỉ quá 3 phút

function b64url(raw) {
  var C = "ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789-_";
  var bytes = unescape(encodeURIComponent(raw)), out = "", i = 0;
  for (; i < bytes.length; i += 3) {
    var n = (bytes.charCodeAt(i) << 16) | ((bytes.charCodeAt(i + 1) || 0) << 8) | (bytes.charCodeAt(i + 2) || 0);
    out += C[(n >> 18) & 63] + C[(n >> 12) & 63] + (i + 1 < bytes.length ? C[(n >> 6) & 63] : "") + (i + 2 < bytes.length ? C[n & 63] : "");
  }
  return out;
}

function hex(n) {
  var s = "";
  while (s.length < n) s += Math.floor(Math.random() * 16).toString(16);
  return s;
}

if (typeof $response === "undefined") {
  var body = {};
  try { body = JSON.parse($request.body || "{}"); } catch (e) { body = {}; }
  var d = body.data || {};
  var id = String(d.filter_id || "");
  var val = "";
  if (/^ptb_[A-Za-z0-9_]+$/.test(id) && d.image_url) {
    var list = [d.image_url];
    var n = MULTI[id] || 1;
    if (n > 1) {
      var prev = null;
      try { prev = JSON.parse($persistentStore.read("pb_multi_" + id) || "null"); } catch (e) { prev = null; }
      list = (prev && Array.isArray(prev.u) && prev.u.length < n && Date.now() - prev.t < RESET_MS)
        ? prev.u.concat([d.image_url])
        : [d.image_url];
      try { $persistentStore.write(JSON.stringify({ t: Date.now(), u: list }), "pb_multi_" + id); } catch (e) {}
    }
    val = JSON.stringify({ t: Date.now(), u: list, f: id });
  }
  try { $persistentStore.write(val, KEY); } catch (e) {}
  $done({});
} else {
  var saved = "";
  try { saved = $persistentStore.read(KEY) || ""; } catch (e) {}
  var p = null;
  try { p = saved ? JSON.parse(saved) : null; } catch (e) { p = null; }

  if (!p || Date.now() - p.t > RESET_MS || !Array.isArray(p.u) || p.u.length === 0) {
    $done({});
  } else {
    var target = MULTI[p.f] || 1;
    try {
      $persistentStore.write("", KEY);
      if (p.u.length >= target) {
        $persistentStore.write("", "pb_multi_" + p.f);
      }
    } catch (e) {}

    var k = b64url(JSON.stringify({ u: p.u, f: p.f }));
    var name = "pb_" + String(Math.floor(Date.now() / 1000)) + "_" + hex(16) + ".jpg";
    var url = "https://api.locketcamera.com/media/" + name + "?k=" + k;
    var o = { outputUrl: url, output_url: url, url: url };
    var res = { result: { status: 200, data: o, outputUrl: url, output_url: url, url: url } };

    try {
      if (p.u.length < target) {
        $notification.post(
          "PhotoBooth (" + p.u.length + "/" + target + ")",
          "Bấm dấu X để chụp tiếp tấm " + (p.u.length + 1) + "/" + target + ".",
          ""
        );
      } else {
        $notification.post(
          "PhotoBooth (" + target + "/" + target + ")",
          "Đã đủ " + target + " tấm! Bấm gửi ngay.",
          ""
        );
      }
    } catch (e) {}

    $done({ body: JSON.stringify(res) });
  }
}
