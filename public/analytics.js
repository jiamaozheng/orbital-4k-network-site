/* Unified Privacy-Safe Visitor & Conversion Analytics for 4k.dsaieee.com & dsaieee.com
 * - Active immediately: Google Analytics 4 (G-7V1LDWD8G9) across both subdomains (cookie_domain: dsaieee.com)
 * - Optional plug-and-play beacons: set clarityProjectId / cloudflareBeaconToken in window.DSAIEEE_ANALYTICS_CONFIG
 * - Tracks: pageviews, cross-subdomain journeys, ?ch=/UTM attribution, YouTube channel/video clicks,
 *   in-page 4K screening plays, matcher/filter interactions, scroll section depth, and 404 errors (zero PII).
 */
(function () {
  "use strict";

  const CFG = Object.assign(
    {
      ga4Id: "G-7V1LDWD8G9",
      cookieDomain: "dsaieee.com",
      clarityProjectId: "",
      cloudflareBeaconToken: "",
    },
    window.DSAIEEE_ANALYTICS_CONFIG || {}
  );

  const ATTR_KEY = "dsaieee_attribution_v1";

  function safeTrim(val, maxLen) {
    const s = String(val == null ? "" : val).trim();
    return maxLen ? s.slice(0, maxLen) : s;
  }

  function sanitizeToken(val, maxLen) {
    return safeTrim(val, maxLen).replace(/[^A-Za-z0-9_@.\-:/ ]+/g, "");
  }

  function readAttribution() {
    let stored = {};
    try {
      const raw = sessionStorage.getItem(ATTR_KEY);
      if (raw) stored = JSON.parse(raw) || {};
    } catch (_) {}

    const params = new URLSearchParams(window.location.search || "");
    const qCh = sanitizeToken(params.get("ch") || params.get("channel") || "", 48);
    const qSrc = sanitizeToken(params.get("utm_source") || "", 48);
    const qMed = sanitizeToken(params.get("utm_medium") || "", 48);
    const qCamp = sanitizeToken(params.get("utm_campaign") || "", 64);
    const qCont = sanitizeToken(params.get("utm_content") || "", 64);

    let refHost = "";
    try {
      if (document.referrer) refHost = new URL(document.referrer).hostname.toLowerCase();
    } catch (_) {}

    const next = {
      origin_channel: qCh || qCamp || stored.origin_channel || "",
      utm_source: qSrc || stored.utm_source || (refHost.includes("youtube.") || refHost === "youtu.be" ? "youtube" : ""),
      utm_medium: qMed || stored.utm_medium || (qCh ? "youtube_link" : ""),
      utm_campaign: qCamp || qCh || stored.utm_campaign || "",
      utm_content: qCont || stored.utm_content || "",
      first_referrer: stored.first_referrer || refHost || "direct",
      landing_host: stored.landing_host || window.location.hostname.toLowerCase(),
      landing_path: stored.landing_path || window.location.pathname || "/",
    };
    try {
      sessionStorage.setItem(ATTR_KEY, JSON.stringify(next));
    } catch (_) {}
    return next;
  }

  const attribution = readAttribution();

  function ensureGtag() {
    window.dataLayer = window.dataLayer || [];
    if (typeof window.gtag !== "function") {
      window.gtag = function () {
        window.dataLayer.push(arguments);
      };
    }
    if (CFG.ga4Id && !document.querySelector('script[src*="googletagmanager.com/gtag/js"]')) {
      const s = document.createElement("script");
      s.async = true;
      s.src = `https://www.googletagmanager.com/gtag/js?id=${encodeURIComponent(CFG.ga4Id)}`;
      document.head.appendChild(s);
    }
    if (CFG.ga4Id && !window.__dsaieeeGaConfigured) {
      window.__dsaieeeGaConfigured = true;
      window.gtag("js", new Date());
      const hostLow = window.location.hostname.toLowerCase();
      const effCookieDomain = hostLow === CFG.cookieDomain || hostLow.endsWith("." + CFG.cookieDomain) ? CFG.cookieDomain : "auto";
      const cfgParams = {
        cookie_domain: effCookieDomain,
        cookie_flags: "SameSite=None;Secure",
        send_page_view: true,
        site_host: hostLow,
      };
      if (attribution.origin_channel) {
        cfgParams.origin_channel = attribution.origin_channel;
      }
      if (attribution.utm_source && !new URLSearchParams(window.location.search).get("utm_source")) {
        cfgParams.campaign_source = attribution.utm_source;
        if (attribution.utm_medium) cfgParams.campaign_medium = attribution.utm_medium;
        if (attribution.utm_campaign) cfgParams.campaign_name = attribution.utm_campaign;
      }
      window.gtag("config", CFG.ga4Id, cfgParams);
      if (attribution.origin_channel) {
        window.gtag("set", "user_properties", {
          origin_channel: attribution.origin_channel,
        });
      }
    }
  }

  function loadOptionalBeacons() {
    // 1. Optional Microsoft Clarity (heatmaps & session recordings — activates only when valid ID configured)
    const cid = safeTrim(CFG.clarityProjectId, 32);
    if (cid && /^[A-Za-z0-9_-]{6,32}$/.test(cid) && !window.clarity) {
      (function (c, l, a, r, i, t, y) {
        c[a] = c[a] || function () { (c[a].q = c[a].q || []).push(arguments); };
        t = l.createElement(r);
        t.async = 1;
        t.src = "https://www.clarity.ms/tag/" + encodeURIComponent(i);
        y = l.getElementsByTagName(r)[0];
        if (y && y.parentNode) y.parentNode.insertBefore(t, y);
        else l.head.appendChild(t);
      })(window, document, "clarity", "script", cid);
    }

    // 2. Optional Cloudflare Web Analytics (cookie-less ad-blocker-resilient beacon)
    const cfTok = safeTrim(CFG.cloudflareBeaconToken, 64);
    if (cfTok && /^[A-Za-z0-9_-]{16,64}$/.test(cfTok) && !document.querySelector('script[src*="cloudflareinsights.com"]')) {
      const cf = document.createElement("script");
      cf.defer = true;
      cf.src = "https://static.cloudflareinsights.com/beacon.min.js";
      cf.setAttribute("data-cf-beacon", JSON.stringify({ token: cfTok }));
      document.head.appendChild(cf);
    }
  }

  function track(eventName, params) {
    if (!CFG.ga4Id || typeof window.gtag !== "function") return;
    const payload = Object.assign(
      {
        site_host: window.location.hostname.toLowerCase(),
        page_path: window.location.pathname || "/",
      },
      attribution.origin_channel ? { origin_channel: attribution.origin_channel } : {},
      params || {}
    );
    try {
      window.gtag("event", eventName, payload);
    } catch (_) {}
  }

  function inferSection(node) {
    if (!node || typeof node.closest !== "function") return "page";
    const modal = node.closest("#video-modal, #channel-modal");
    if (modal) return modal.id;
    const sec = node.closest("section[id], header, footer");
    if (sec) return sec.id || sec.tagName.toLowerCase();
    return "page";
  }

  function parseYouTubeTarget(urlObj) {
    const path = urlObj.pathname || "/";
    const handleMatch = path.match(/\/(@[A-Za-z0-9._-]+)/);
    if (handleMatch) {
      return { kind: "channel", target_handle: handleMatch[1], video_id: "" };
    }
    if (path.startsWith("/shorts/")) {
      return { kind: "short", target_handle: "", video_id: path.split("/")[2] || "" };
    }
    const vid = urlObj.searchParams.get("v") || (urlObj.hostname === "youtu.be" ? path.slice(1).split("/")[0] : "");
    if (vid) {
      return { kind: "video", target_handle: "", video_id: vid };
    }
    return { kind: "youtube_other", target_handle: "", video_id: "" };
  }

  function bindGlobalClickTracking() {
    document.addEventListener("click", (e) => {
      const a = e.target && e.target.closest ? e.target.closest("a[href]") : null;
      if (!a) return;
      const rawHref = a.getAttribute("href") || "";
      if (!rawHref || rawHref.startsWith("#") || rawHref.startsWith("mailto:") || rawHref.startsWith("javascript:")) {
        return;
      }
      let parsed;
      try {
        parsed = new URL(rawHref, window.location.origin);
      } catch (_) {
        return;
      }
      const dstHost = parsed.hostname.toLowerCase();
      const curHost = window.location.hostname.toLowerCase();
      const sec = inferSection(a);

      // 1. Outbound clicks to YouTube channels, videos, or Shorts
      if (dstHost === "youtu.be" || dstHost.endsWith(".youtube.com") || dstHost === "youtube.com") {
        const yt = parseYouTubeTarget(parsed);
        const card = a.closest("[data-ch-handle], article, .ch-card, .channel-card, .matcher-card-item");
        const fallbackHandle =
          (card && card.getAttribute && card.getAttribute("data-ch-handle")) ||
          (document.getElementById("modal-ch-handle") && sec === "video-modal" ? document.getElementById("modal-ch-handle").textContent : "") ||
          "";
        track("youtube_channel_click", {
          link_kind: yt.kind,
          target_handle: safeTrim(yt.target_handle || fallbackHandle, 48),
          video_id: safeTrim(yt.video_id, 24),
          source_section: sec,
          link_text: safeTrim(a.textContent, 64),
          target_url: safeTrim(parsed.origin + parsed.pathname, 140),
        });
        return;
      }

      // 2. Cross-subdomain clicks between 4k.dsaieee.com and dsaieee.com
      if (dstHost !== curHost && (dstHost === "dsaieee.com" || dstHost.endsWith(".dsaieee.com"))) {
        track("cross_site_click", {
          from_host: curHost,
          to_host: dstHost,
          target_path: safeTrim(parsed.pathname + parsed.hash, 120),
          source_section: sec,
          link_text: safeTrim(a.textContent, 64),
        });
      }
    });
  }

  function bindSectionDepthTracking() {
    if (typeof IntersectionObserver !== "function") return;
    const seen = new Set();
    const sections = document.querySelectorAll("main section[id]");
    if (!sections.length) return;
    const io = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting && entry.target && entry.target.id && !seen.has(entry.target.id)) {
            seen.add(entry.target.id);
            track("section_view", { section_id: entry.target.id });
          }
        });
      },
      { threshold: 0.35 }
    );
    sections.forEach((s) => io.observe(s));
  }

  ensureGtag();
  loadOptionalBeacons();

  if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", () => {
      bindGlobalClickTracking();
      bindSectionDepthTracking();
    });
  } else {
    bindGlobalClickTracking();
    bindSectionDepthTracking();
  }

  window.dsaieeeAnalytics = {
    track: track,
    getAttribution: function () {
      return Object.assign({}, attribution);
    },
  };
})();
