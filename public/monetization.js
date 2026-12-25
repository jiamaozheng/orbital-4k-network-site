/* Interactive Calculators & Sponsors Media Kit (CSP-compliant, zero inline JS) */
(function () {
  "use strict";

  function fmtUsd(n) {
    if (!Number.isFinite(n)) return "$0";
    return "$" + Math.round(n).toLocaleString("en-US");
  }

  function numVal(id, fallback) {
    var el = document.getElementById(id);
    if (!el) return fallback;
    var v = parseFloat(el.value);
    return Number.isFinite(v) ? v : fallback;
  }

  function updateRetirement() {
    var out = document.getElementById("ret-output");
    if (!out) return;
    var port = Math.max(0, numVal("ret-portfolio", 750000));
    var yld = Math.min(50, Math.max(0, numVal("ret-yield", 4.2))) / 100;
    var tax = Math.min(60, Math.max(0, numVal("ret-tax", 22))) / 100;
    var grossDiv = port * yld;
    var netDiv = grossDiv * (1 - tax);
    var rmd73 = port / 26.5; // IRS Uniform Lifetime Table Age 73 divisor
    // Single-filer bracket compression risk scales by current marginal bracket
    var singleJumpPct = tax <= 0 ? 0 : tax >= 0.35 ? 2 : tax >= 0.24 ? 8 : 10;
    var widowExtraTax = rmd73 * (singleJumpPct / 100);
    out.textContent = "";
    var lines = [
      ["Est. Gross Annual Dividend Income: ", fmtUsd(grossDiv) + "/yr (" + fmtUsd(grossDiv / 12) + "/mo)"],
      ["Est. After-Tax Income (" + Math.round(tax * 100) + "% rate): ", fmtUsd(netDiv) + "/yr"],
      ["IRS Age-73 First RMD (÷ 26.5): ", fmtUsd(rmd73) + "/yr"],
      ["Widow's Single-Filer Trap (+" + singleJumpPct + "% bracket jump): ", "+" + fmtUsd(widowExtraTax) + "/yr extra tax risk"],
    ];
    lines.forEach(function (pair, idx) {
      var div = document.createElement("div");
      div.appendChild(document.createTextNode(pair[0]));
      var st = document.createElement(idx === 3 && widowExtraTax > 0 ? "span" : "strong");
      if (idx === 3 && widowExtraTax > 0) st.className = "warn";
      st.textContent = pair[1];
      div.appendChild(st);
      out.appendChild(div);
    });
  }

  function updateLocalAi() {
    var out = document.getElementById("ai-output");
    if (!out) return;
    var paramsB = Math.max(1, numVal("ai-params", 32));
    var bytesPerParam = Math.max(0.4, numVal("ai-quant", 0.58));
    var ctxK = Math.max(4, numVal("ai-ctx", 32));
    var weightsGb = paramsB * bytesPerParam;
    // Approximate FP16/GQA KV-cache footprint (~0.0045 GB per B-param per 1K ctx)
    var kvGb = paramsB * ctxK * 0.0045;
    var totalGb = weightsGb + kvGb + 1.5;
    var tier = "16–24 GB (Mac Mini M4 24GB / RTX 4090)";
    if (totalGb > 96) tier = "128+ GB Unified (Mac Studio M4 Max / 2× Cloud H100)";
    else if (totalGb > 46) tier = "64–96 GB Unified (Mac Studio / 2× RTX 5090 / RunPod)";
    else if (totalGb > 22) tier = "32–48 GB (RTX 5090 32GB / Mac Mini M4 Pro 48GB)";
    out.textContent = "";
    var rows = [
      ["Model Weights: ", weightsGb.toFixed(1) + " GB"],
      ["KV-Cache (" + ctxK + "K ctx) + Runtime Overhead: ", (kvGb + 1.5).toFixed(1) + " GB"],
      ["Total VRAM / Unified Memory Needed: ", totalGb.toFixed(1) + " GB"],
      ["Recommended Hardware Tier: ", tier],
    ];
    rows.forEach(function (pair) {
      var div = document.createElement("div");
      div.appendChild(document.createTextNode(pair[0]));
      var st = document.createElement("strong");
      st.textContent = pair[1];
      div.appendChild(st);
      out.appendChild(div);
    });
  }

  function updateTax706() {
    var out = document.getElementById("tax-output");
    if (!out) return;
    var hold = Math.max(0, numVal("tax-holdings", 300000));
    var yld = Math.min(50, Math.max(0, numVal("tax-yield", 2.5))) / 100;
    var taxableEstate = Math.max(0, hold - 60000);
    var estEstateTax = taxableEstate * 0.40;
    var usDivTax = hold * yld * 0.30;
    var ieDivTax = hold * yld * 0.15;
    var annualDivSave = usDivTax - ieDivTax;
    out.textContent = "";
    var rows = [
      ["US Estate Tax Exposure (> $60K @ up to 40%): ", fmtUsd(estEstateTax) + " (vs $0 on Irish UCITS ETFs)"],
      ["Annual US 30% Dividend Withholding: ", fmtUsd(usDivTax) + "/yr"],
      ["Annual Irish UCITS 15% Withholding: ", fmtUsd(ieDivTax) + "/yr (Saves " + fmtUsd(annualDivSave) + "/yr)"],
    ];
    rows.forEach(function (pair, idx) {
      var div = document.createElement("div");
      div.appendChild(document.createTextNode(pair[0]));
      var st = document.createElement(idx === 0 && estEstateTax > 0 ? "span" : "strong");
      if (idx === 0 && estEstateTax > 0) st.className = "warn";
      st.textContent = pair[1];
      div.appendChild(st);
      out.appendChild(div);
    });
  }

  function updateCatalyst() {
    var out = document.getElementById("cat-output");
    if (!out) return;
    var start = Math.max(0, numVal("cat-start", 25000));
    var yrs = Math.max(1, Math.min(20, Math.round(numVal("cat-years", 5))));
    var cagr = Math.min(1.0, Math.max(-0.5, numVal("cat-cagr", 22) / 100));
    var bearRate = Math.max(-0.5, cagr - 0.12);
    var bullRate = Math.min(1.0, cagr + 0.12);
    var baseVal = start * Math.pow(1 + cagr, yrs);
    var bearVal = start * Math.pow(1 + bearRate, yrs);
    var bullVal = start * Math.pow(1 + bullRate, yrs);
    var mult = start > 0 && Number.isFinite(baseVal / start) ? (baseVal / start).toFixed(2) + "×" : "0.00×";
    out.textContent = "";
    var rows = [
      ["Bear Case (" + Math.round(bearRate * 100) + "%/yr): ", fmtUsd(bearVal)],
      ["Base Case (" + Math.round(cagr * 100) + "%/yr): ", fmtUsd(baseVal) + " (" + mult + ")"],
      ["Bull Case (" + Math.round(bullRate * 100) + "%/yr): ", fmtUsd(bullVal)],
    ];
    rows.forEach(function (pair) {
      var div = document.createElement("div");
      div.appendChild(document.createTextNode(pair[0]));
      var st = document.createElement("strong");
      st.textContent = pair[1];
      div.appendChild(st);
      out.appendChild(div);
    });
  }

  function updateBiomarker() {
    var out = document.getElementById("bio-output");
    if (!out) return;
    var apob = Math.max(0, numVal("bio-apob", 95));
    var cac = Math.max(0, numVal("bio-cac", 0));
    var ferr = Math.max(0, numVal("bio-ferritin", 140));
    var apobTxt = apob < 70 ? "Optimal preventive range (<70 mg/dL)" : apob <= 90 ? "Moderate / standard range (70–90)" : "Elevated ApoB (>90 — discuss lipid workup)";
    var cacTxt = cac === 0 ? "CAC 0 (Very low 10-yr calcified plaque)" : cac < 100 ? "Mild plaque (1–99)" : "Moderate-to-high plaque (>=100 — cardiology review)";
    var ferrTxt = ferr < 30 ? "Low iron stores (<30)" : ferr <= 150 ? "Common longevity study range (30–150)" : "Elevated ferritin (>150 — evaluate iron/inflammation)";
    out.textContent = "";
    [
      ["ApoB (" + apob + " mg/dL): ", apobTxt],
      ["CAC (" + cac + "): ", cacTxt],
      ["Ferritin (" + ferr + " ng/mL): ", ferrTxt],
    ].forEach(function (pair) {
      var div = document.createElement("div");
      div.appendChild(document.createTextNode(pair[0]));
      var st = document.createElement("strong");
      st.textContent = pair[1];
      div.appendChild(st);
      out.appendChild(div);
    });
  }

  function wireCopyEmail() {
    var btn = document.getElementById("mk-copy-email");
    if (!btn) return;
    btn.addEventListener("click", function () {
      var email = btn.getAttribute("data-email") || "dsaieee0@gmail.com";
      if (navigator.clipboard && navigator.clipboard.writeText) {
        navigator.clipboard.writeText(email).then(function () {
          btn.textContent = "✅ Copied: " + email;
          setTimeout(function () { btn.textContent = "📋 Copy Email"; }, 2400);
        }).catch(function () {
          btn.textContent = email;
        });
      } else {
        btn.textContent = email;
      }
    });
  }

  function wireBriefingSignup() {
    var form = document.getElementById("briefing-signup-form");
    var inp = document.getElementById("briefing-email");
    var st = document.getElementById("briefing-status");
    if (!form || !inp || !st) return;
    form.addEventListener("submit", function (ev) {
      ev.preventDefault();
      var email = String(inp.value || "").trim();
      if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
        st.textContent = "Please enter a valid email address.";
        return;
      }
      var ep = window.__ORBITAL_NEWSLETTER_ENDPOINT__ || "";
      if (ep && /^https:\/\//i.test(ep)) {
        fetch(ep, {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({ email: email, source: "4k.dsaieee.com", page: window.location.href }),
        }).then(function (res) {
          if (!res || !res.ok) throw new Error("http_" + (res ? res.status : 0));
          st.textContent = "✅ Subscribed! Check your inbox for the next Sunday 4K Dispatch.";
          inp.value = "";
        }).catch(function () {
          st.textContent = "📩 Opening email confirmation to dsaieee0@gmail.com…";
          window.location.href = "mailto:dsaieee0@gmail.com?subject=Subscribe%20Weekly%204K%20Briefing&body=Please%20add%20" + encodeURIComponent(email);
        });
      } else {
        st.textContent = "✅ Dispatch request ready for " + email + " — opening quick one-tap confirmation email (dsaieee0@gmail.com).";
        window.location.href = "mailto:dsaieee0@gmail.com?subject=Subscribe%20Weekly%204K%20Briefing&body=Please%20add%20" + encodeURIComponent(email) + "%20to%20the%20Weekly%204K%20Briefing.";
      }
    });
  }

  function hydrateManifestMonetization() {
    fetch("./data/network_manifest.json", { cache: "no-store" })
      .then(function (r) { return r.ok ? r.json() : null; })
      .then(function (m) {
        if (!m || !m.monetization) return;
        var mon = m.monetization;
        if (mon.newsletter_endpoint && /^https:\/\//i.test(String(mon.newsletter_endpoint))) {
          window.__ORBITAL_NEWSLETTER_ENDPOINT__ = String(mon.newsletter_endpoint);
        }
        var stats = m.stats || {};
        var isZh = String(document.documentElement.lang || "").toLowerCase().startsWith("zh");
        var grid = document.getElementById("mk-stats-grid");
        if (grid && stats.active_channels) {
          var firstStrong = grid.querySelector(".mk-stat strong");
          var curTxt = firstStrong ? String(firstStrong.textContent || "").trim() : "";
          if (firstStrong && (!curTxt || curTxt === "Live Network")) {
            var rel = Number(stats.total_public_releases || 0);
            firstStrong.textContent = isZh
              ? (rel > 0 ? stats.active_channels + " 個活躍頻道 · " + rel + "+ 支 4K 影片" : stats.active_channels + " 個活躍頻道")
              : (rel > 0 ? stats.active_channels + " Active · " + rel + "+ 4K Videos" : stats.active_channels + " Active");
          }
        }
        if (stats.active_channels) {
          document.querySelectorAll("[data-live-count='channels']").forEach(function (node) {
            if (String(node.textContent || "").trim() === "active") {
              node.textContent = stats.active_channels + " active";
            }
          });
        }
        var partners = Array.isArray(mon.active_partner_links) ? mon.active_partner_links : [];
        var wrap = document.getElementById("mk-partners-wrap");
        var pgrid = document.getElementById("mk-partners-grid");
        var ftc = document.getElementById("mk-ftc-note");
        if (wrap && pgrid && partners.length > 0) {
          pgrid.textContent = "";
          partners.forEach(function (p) {
            if (!p || !p.url || !/^https:\/\//i.test(String(p.url))) return;
            var a = document.createElement("a");
            a.className = "btn btn-ghost btn-sm";
            a.href = p.url;
            a.target = "_blank";
            a.rel = "noopener noreferrer sponsored";
            a.textContent = (p.channel ? p.channel + " · " : "") + p.label + " ↗";
            pgrid.appendChild(a);
          });
          if (ftc) ftc.textContent = mon.ftc_disclosure_en || "";
          wrap.hidden = false;
        }
      })
      .catch(function () {});
  }

  document.addEventListener("DOMContentLoaded", function () {
    ["ret-portfolio", "ret-yield", "ret-tax"].forEach(function (id) {
      var el = document.getElementById(id);
      if (el) el.addEventListener("input", updateRetirement);
    });
    ["ai-params", "ai-quant", "ai-ctx"].forEach(function (id) {
      var el = document.getElementById(id);
      if (el) el.addEventListener("change", updateLocalAi);
    });
    ["tax-holdings", "tax-yield"].forEach(function (id) {
      var el = document.getElementById(id);
      if (el) el.addEventListener("input", updateTax706);
    });
    ["cat-start", "cat-years", "cat-cagr"].forEach(function (id) {
      var el = document.getElementById(id);
      if (el) el.addEventListener("input", updateCatalyst);
    });
    ["bio-apob", "bio-cac", "bio-ferritin"].forEach(function (id) {
      var el = document.getElementById(id);
      if (el) el.addEventListener("input", updateBiomarker);
    });

    updateRetirement();
    updateLocalAi();
    updateTax706();
    updateCatalyst();
    updateBiomarker();
    wireCopyEmail();
    wireBriefingSignup();
    hydrateManifestMonetization();
  });
})();
