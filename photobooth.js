var KEY_LAST = "pb_namkhanh_last";
var KEY_SESSION = "pb_namkhanh_session";
var MULTI = {
  // Nhóm 4 ảnh (12 khung)
  ptb_game_4: 4,
  ptb_len_4: 4,
  ptb_coast_4: 4,
  ptb_ll_2210_4: 4,
  ptb_genic_4: 4,
  ptb_neo_photo_4: 4,
  ptb_memory_shop_4: 4,
  ptb_camera_rec_4: 4,
  ptb_photorain_4: 4,
  ptb_my_dearest_4: 4,
  ptb_gold_baroque_4: 4,
  ptb_hoa_do_4: 4,

  // Nhóm 2 ảnh (6 khung)
  ptb_snoopy_2: 2,
  ptb_snoopy_ren_2: 2,
  ptb_coast_tulip_2: 2,
  ptb_hoa_do_2: 2,
  ptb_hoa_tim_2: 2,
  ptb_my_dearest_2: 2,

  // Nhóm 1 ảnh (7 khung)
  ptb_star_polaroid_1: 1,
  ptb_stars_1: 1,
  ptb_snow_stars_1: 1,
  ptb_kodak_1: 1,
  ptb_rain_1: 1,
  ptb_now_playing_1: 1,
  ptb_ren_cham_bi_1: 1
};
var RESET_MS = 180000;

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

  var session = null;
  try { session = JSON.parse($persistentStore.read(KEY_SESSION) || "null"); } catch (e) { session = null; }
  var isSessionAlive = session && Array.isArray(session.u) && (Date.now() - session.t < RESET_MS);

  var activeFrame = /^(?:ptb_|cmt_)[A-Za-z0-9_]+$/.test(id) ? id : (isSessionAlive ? session.f : "");

  if (activeFrame && d.image_url) {
    var target = MULTI[activeFrame] || 1;
    var list = [d.image_url];

    if (isSessionAlive && session.f === activeFrame && session.u.length < target) {
      list = session.u.concat([d.image_url]);
    }

    var stateObj = { t: Date.now(), u: list, f: activeFrame };
    try {
      $persistentStore.write(JSON.stringify(stateObj), KEY_SESSION);
      $persistentStore.write(JSON.stringify(stateObj), KEY_LAST);
    } catch (e) {}
  } else {
    try { $persistentStore.write("", KEY_LAST); } catch (e) {}
  }
  $done({});
} else {
  var saved = "";
  try { saved = $persistentStore.read(KEY_LAST) || ""; } catch (e) {}
  var p = null;
  try { p = saved ? JSON.parse(saved) : null; } catch (e) { p = null; }

  if (!p || Date.now() - p.t > RESET_MS || !Array.isArray(p.u) || p.u.length === 0) {
    $done({});
  } else {
    var target = MULTI[p.f] || 1;
    try {
      $persistentStore.write("", KEY_LAST);
      if (p.u.length >= target) {
        $persistentStore.write("", KEY_SESSION);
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
          "Đã ghép tấm " + p.u.length + ". Bấm X rồi chọn lại khung chụp tiếp tấm " + (p.u.length + 1) + "/" + target + "!",
          ""
        );
      } else if (target > 1) {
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
