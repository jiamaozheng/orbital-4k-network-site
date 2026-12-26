// AWS CloudFront Function (cloudfront-js-2.0) — Zero-Cost Edge 301 Redirects for *.dsaieee.com
// Preserves optional 11-char YouTube episode ID paths (e.g. retire.dsaieee.com/PBPsK2dfFTg) and UTM query params
// without double percent-encoding already-encoded query values.
function safeEncodeComponent(val) {
  var s = String(val || "");
  try {
    return encodeURIComponent(decodeURIComponent(s));
  } catch (e) {
    return encodeURIComponent(s);
  }
}

function handler(event) {
  var req = event.request;
  var hostHeader = (req.headers && req.headers.host && req.headers.host.value) ? req.headers.host.value : "";
  var host = hostHeader.toLowerCase().replace(/:\d+$/, "").replace(/\.$/, "");
  var routes = {
    "retire.dsaieee.com": "/channels/clearyield_math/",
    "ai.dsaieee.com": "/channels/localstack_ai/",
    "longevity.dsaieee.com": "/channels/clearspan_longevity/",
    "travel.dsaieee.com": "/channels/star_isle_travel/",
    "tesla.dsaieee.com": "/channels/cyber_orbit/",
    "alpha.dsaieee.com": "/channels/silicon_alpha_zh/",
    "margins.dsaieee.com": "/channels/margin_autopsy/",
    "biz.dsaieee.com": "/channels/biz_autopsy_zh/",
    "scifi.dsaieee.com": "/channels/scifi_cinema/",
    "xianxia.dsaieee.com": "/channels/immortal_cinema/",
    "music.dsaieee.com": "/channels/star_isle_music/",
    "velvet.dsaieee.com": "/channels/velvet_rain_music_4k/",
    "singularity.dsaieee.com": "/channels/mystery_files/",
    "blackbox.dsaieee.com": "/channels/blackbox_files/",
    "signal.dsaieee.com": "/channels/signal_zero/",
    "sleep.dsaieee.com": "/channels/quiet_cosmos/"
  };
  var basePath = Object.prototype.hasOwnProperty.call(routes, host) ? routes[host] : "/";
  var uri = req.uri || "/";
  var epMatch = uri.match(/^\/([A-Za-z0-9_-]{11})\/?$/);
  var destPath = (basePath !== "/" && epMatch) ? (basePath + epMatch[1] + "/") : basePath;

  var qsParts = [];
  if (req.querystring) {
    var keys = Object.keys(req.querystring);
    for (var i = 0; i < keys.length; i++) {
      var k = keys[i];
      var qv = req.querystring[k];
      if (qv && qv.multiValue && qv.multiValue.length) {
        for (var j = 0; j < qv.multiValue.length; j++) {
          var mv = qv.multiValue[j].value;
          qsParts.push(safeEncodeComponent(k) + (mv ? "=" + safeEncodeComponent(mv) : ""));
        }
      } else if (qv && typeof qv.value === "string") {
        qsParts.push(safeEncodeComponent(k) + (qv.value ? "=" + safeEncodeComponent(qv.value) : ""));
      }
    }
  }
  var location = "https://4k.dsaieee.com" + destPath + (qsParts.length ? "?" + qsParts.join("&") : "");
  return {
    statusCode: 301,
    statusDescription: "Moved Permanently",
    headers: {
      "location": { value: location },
      "cache-control": { value: "public, max-age=3600" },
      "strict-transport-security": { value: "max-age=63072000; includeSubDomains" },
      "x-content-type-options": { value: "nosniff" },
      "referrer-policy": { value: "strict-origin-when-cross-origin" }
    }
  };
}
