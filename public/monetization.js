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

  function strVal(id, fallback) {
    var el = document.getElementById(id);
    return el && typeof el.value === "string" && el.value ? el.value : fallback;
  }

  function renderOutputRows(out, rows) {
    if (!out) return;
    out.textContent = "";
    rows.forEach(function (item) {
      var div = document.createElement("div");
      div.appendChild(document.createTextNode(item[0]));
      var el = document.createElement(item[2] ? "span" : "strong");
      if (item[2]) el.className = "warn";
      el.textContent = item[1];
      div.appendChild(el);
      out.appendChild(div);
    });
  }

  function updateRetirement() {
    var out = document.getElementById("ret-output");
    if (!out) return;
    var port = Math.min(1e9, Math.max(0, numVal("ret-portfolio", 750000)));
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
    var hold = Math.min(1e9, Math.max(0, numVal("tax-holdings", 300000)));
    var yld = Math.min(50, Math.max(0, numVal("tax-yield", 2.5))) / 100;
    var taxableEstate = Math.max(0, hold - 60000);
    var estEstateTax = taxableEstate * 0.40;
    var usDivTax = hold * yld * 0.30;
    var ieDivTax = hold * yld * 0.15;
    var annualDivSave = usDivTax - ieDivTax;
    var isZh = currentSiteLang() === "zh";
    var hans = isZhHans();
    var rows = isZh
      ? (hans ? [
          ["美国遗产税曝险（>$60K 部分最高 40%）：", fmtUsd(estEstateTax) + "（爱尔兰 UCITS ETF 为 $0）", estEstateTax > 0],
          ["美股 ETF 每年 30% 股息预扣税：", fmtUsd(usDivTax) + "/年", false],
          ["爱尔兰 UCITS 15% 预扣税：", fmtUsd(ieDivTax) + "/年（每年省下 " + fmtUsd(annualDivSave) + "）", false],
        ] : [
          ["美國遺產稅曝險（>$60K 部分最高 40%）：", fmtUsd(estEstateTax) + "（愛爾蘭 UCITS ETF 為 $0）", estEstateTax > 0],
          ["美股 ETF 每年 30% 股息預扣稅：", fmtUsd(usDivTax) + "/年", false],
          ["愛爾蘭 UCITS 15% 預扣稅：", fmtUsd(ieDivTax) + "/年（每年省下 " + fmtUsd(annualDivSave) + "）", false],
        ])
      : [
          ["US Estate Tax Exposure (> $60K @ up to 40%): ", fmtUsd(estEstateTax) + " (vs $0 on Irish UCITS ETFs)", estEstateTax > 0],
          ["Annual US 30% Dividend Withholding: ", fmtUsd(usDivTax) + "/yr", false],
          ["Annual Irish UCITS 15% Withholding: ", fmtUsd(ieDivTax) + "/yr (Saves " + fmtUsd(annualDivSave) + "/yr)", false],
        ];
    renderOutputRows(out, rows);
  }

  function updateCatalyst() {
    var out = document.getElementById("cat-output");
    if (!out) return;
    var start = Math.min(1e9, Math.max(0, numVal("cat-start", 25000)));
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
    var apob = Math.min(1000, Math.max(0, numVal("bio-apob", 95)));
    var cac = Math.min(5000, Math.max(0, numVal("bio-cac", 0)));
    var ferr = Math.min(5000, Math.max(0, numVal("bio-ferritin", 140)));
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

  function updateTravelBudget() {
    var out = document.getElementById("trv-output");
    if (!out) return;
    var days = Math.max(1, Math.min(60, Math.round(numVal("trv-days", 12))));
    var hotel = Math.max(0, Math.min(1500, numVal("trv-hotel", 95)));
    var miles = Math.max(0, Math.min(25000, numVal("trv-miles", 3000)));
    var food = Math.max(0, Math.min(500, numVal("trv-food", 65)));
    var lodging = Math.max(0, days - 1) * hotel;
    var fuelCost = (miles / 28) * 3.45;
    var dining = days * food;
    var total = lodging + fuelCost + dining;
    var perDay = total / days;
    var isZh = currentSiteLang() === "zh";
    var hans = isZhHans();
    var benchNote = isZh
      ? (hans
          ? (total <= 1400
              ? "接近我们中国 12 天高铁慢游 $1,282 实测档位！"
              : total <= 3800
                ? "高性价比家庭自驾甜点区间（约 $160–$315/天）"
                : "跨州长途 22 州史诗级大环线预算档位")
          : (total <= 1400
              ? "接近我們中國 12 天高鐵慢遊 $1,282 實測檔位！"
              : total <= 3800
                ? "高性價比家庭自駕甜點區間（約 $160–$315/天）"
                : "跨州長途 22 州史詩級大環線預算檔位"))
      : (total <= 1400
          ? "Matches our $1,282 12-day China rail budget tier!"
          : total <= 3800
            ? "Mid-range family road-trip sweet spot (~$160–$315/day)"
            : "Long-haul transcontinental 22-state epic budget tier");
    renderOutputRows(out, isZh
      ? (hans ? [
          ["预计住宿（" + Math.max(0, days - 1) + " 晚）+ 餐饮门票：", fmtUsd(lodging + dining) + "（住宿 " + fmtUsd(lodging) + " + 餐饮 " + fmtUsd(dining) + "）"],
          ["预计油费 / 交通（" + Math.round(miles).toLocaleString("en-US") + " 英里 @ 28 mpg）：", fmtUsd(fuelCost)],
          ["行程总预算估算：", fmtUsd(total) + "（日均 " + fmtUsd(perDay) + "/天）"],
          ["实拍行程对标：", benchNote],
        ] : [
          ["預計住宿（" + Math.max(0, days - 1) + " 晚）+ 餐飲門票：", fmtUsd(lodging + dining) + "（住宿 " + fmtUsd(lodging) + " + 餐飲 " + fmtUsd(dining) + "）"],
          ["預計油費 / 交通（" + Math.round(miles).toLocaleString("en-US") + " 英里 @ 28 mpg）：", fmtUsd(fuelCost)],
          ["行程總預算估算：", fmtUsd(total) + "（日均 " + fmtUsd(perDay) + "/天）"],
          ["實拍行程對標：", benchNote],
        ])
      : [
          ["Est. Lodging (" + Math.max(0, days - 1) + " nights) + Meals: ", fmtUsd(lodging + dining) + " (" + fmtUsd(lodging) + " hotels + " + fmtUsd(dining) + " food)"],
          ["Est. Fuel / Transit (" + Math.round(miles).toLocaleString("en-US") + " mi @ 28 mpg): ", fmtUsd(fuelCost)],
          ["Total Estimated Trip Budget: ", fmtUsd(total) + " (" + fmtUsd(perDay) + "/day)"],
          ["Real-Trip Benchmark: ", benchNote],
        ]);
  }

  function updateMarginMoat() {
    var out = document.getElementById("mm-output");
    if (!out) return;
    var retail = Math.max(1, Math.min(100000, numVal("mm-retail", 120)));
    var cogs = Math.max(0, Math.min(retail, numVal("mm-cogs", 18)));
    var indPct = Math.min(95, Math.max(5, numVal("mm-ind", 35)));
    var gmPct = ((retail - cogs) / retail) * 100;
    var markupX = cogs > 0 ? (retail / cogs) : 0;
    var fairPrice = cogs > 0 ? (cogs / (1 - indPct / 100)) : 0;
    var excess = Math.max(0, retail - fairPrice);
    var tier = gmPct >= 75 ? "Extreme Monopoly / Toll-Booth Pricing (>75% GM)" : gmPct >= 50 ? "Strong Oligopoly Moat (50–75% GM)" : "Competitive Consumer Margin (<50% GM)";
    renderOutputRows(out, [
      ["Implied Gross Margin: ", gmPct.toFixed(1) + "% (" + (markupX > 0 ? markupX.toFixed(1) + "× COGS markup" : "near-zero marginal COGS") + ")"],
      ["Competitive Benchmark Price (@ " + Math.round(indPct) + "% GM): ", fmtUsd(fairPrice)],
      ["Hidden Pricing-Power Premium / Unit: ", fmtUsd(excess) + " above competitive benchmark", excess > retail * 0.25],
      ["Moat Classification: ", tier],
    ]);
  }

  function updateBizMoat() {
    var out = document.getElementById("bm-output");
    if (!out) return;
    var annual = Math.max(10, Math.min(500000, numVal("bm-annual", 1200)));
    var gm = Math.min(95, Math.max(5, numVal("bm-margin", 68)));
    var yrs = Math.max(1, Math.min(30, Math.round(numVal("bm-years", 10))));
    var yrGross = annual * (gm / 100);
    var totalSpend = annual * yrs;
    var totalGross = yrGross * yrs;
    var tier = gm >= 70 ? "超強壟斷級定價權（訂閱／奢侈品／平台抽成）" : gm >= 45 ? "高毛利護城河級（品牌溢價顯著）" : "充分競爭型中低毛利市場";
    renderOutputRows(out, [
      ["每年為該企業貢獻的毛利：", fmtUsd(yrGross) + "/年（毛利率 " + Math.round(gm) + "%）"],
      [yrs + " 年累計總支出：", fmtUsd(totalSpend)],
      [yrs + " 年隱形毛利轉移總額：", fmtUsd(totalGross), gm >= 65],
      ["護城河評級：", tier],
    ]);
  }

  function updateBingePlanner() {
    var out = document.getElementById("bp-output");
    if (!out) return;
    var mins = Math.max(15, Math.min(240, Math.round(numVal("bp-mins", 65))));
    var screen = strVal("bp-screen", "tv");
    var mood = strVal("bp-mood", "combat");
    var plan = mins < 45
      ? "1 Standalone 30+ Min 4K Feature (~32 min) + 2 Paired 4K Shorts"
      : mins < 95
        ? "Double Feature Night (2× 30+ Min 4K Sci-Fi Movies · ~65 min)"
        : "Full 2-Hour Living-Room 4K Anthology Mega-Movie Binge!";
    var vibeRec = mood === "combat"
      ? "Start with high-stakes orbital fleet engagements & dreadnought duels"
      : mood === "mystery"
        ? "Start with deep-space anomaly & derelict starship survival arcs"
        : "Queue a chronological full-season 5-act story marathon";
    var setupTip = screen === "tv"
      ? "Smart TV Tip: Lock YouTube quality to 2160p 4K + turn on Cinema/Dark mode (mastered at -14 LUFS)"
      : screen === "desktop"
        ? "Desktop Tip: Fullscreen 4K UHD + studio headphones for zero-compression bass dynamics"
        : "Mobile Tip: Sample paired 9:16 4K Shorts first, then cast the 30m feature to TV";
    renderOutputRows(out, [
      ["Recommended Watch Plan (" + mins + " min): ", plan],
      ["Curated Story Arc: ", vibeRec],
      ["Optimal 4K Playback Setup: ", setupTip],
    ]);
  }

  function updateXianxiaGuide() {
    var out = document.getElementById("xx-output");
    if (!out) return;
    var mins = Math.max(15, Math.min(240, Math.round(numVal("xx-mins", 90))));
    var taste = strVal("xx-taste", "standalone");
    var sub = strVal("xx-sub", "zh");
    var count = Math.floor(mins / 30);
    var route = taste === "mega"
      ? "《凡塵斷劍錄》第一季 5 集無縫合輯大電影（Vol.1 → Vol.3，連貫爽看無片頭打斷）"
      : taste === "mystery"
        ? "高能懸疑／宗門破局獨立 4K 修仙電影（每部 30+ 分鐘完整收尾）"
        : "最新雙更獨立 4K 東方修仙大電影（單部獨立成篇，零門檻直接入坑）";
    var subTip = sub === "en"
      ? "開啟 YouTube CC 英文字幕（精準零漂移對齊中文原聲與古風術語）"
      : "中文原聲搭配 4K 零漂移繁／簡雙語字幕，電視大螢幕觀影更震撼";
    var planTxt = count < 1
      ? "時間較短：先看 2–3 支配套 4K 豎屏高燃短片，或先看最新 30 分鐘電影前兩幕"
      : ("可完整暢看 " + count + " 部 30+ 分鐘真 4K 修仙大片");
    renderOutputRows(out, [
      ["推薦片單與入坑路線：", route],
      ["今晚時長配置（" + mins + " 分鐘）：", planTxt],
      ["字幕與畫質建議：", subTip],
    ]);
  }

  function updateMusicMoodZh() {
    var out = document.getElementById("mz-output");
    if (!out) return;
    var mood = strVal("mz-mood", "night");
    var mins = Math.max(10, Math.min(180, Math.round(numVal("mz-mins", 60))));
    var style = strVal("mz-style", "auto");
    var tracks = Math.max(1, Math.round(mins / 3.8));
    var pick = style === "cantopop"
      ? "90 年代港風粵語獨唱／男女對唱（週六 1 小時粵語純享歌單）"
      : style === "guofeng"
        ? "絕美國風戲腔抒情曲（週日 1 小時國風無間斷合輯）"
        : style === "rock"
          ? "古詩搖滾熱血燃曲（週日國風搖滾精選）"
          : (mood === "drive" || mood === "night")
            ? "90 年代港風粵語雨夜金曲（週六 1 小時粵語純享歌單）"
            : mood === "focus"
              ? "絕美國風戲腔與溫潤古風器樂（週日 1 小時沉浸歌單）"
              : "唐詩宋詞古風搖滾（提神醒腦高燃原創 MV）";
    var fmt = mins >= 45 ? "直接播放週末 1 小時零間斷 4K 合輯（支援 Apple Music / Spotify）" : "精選週一至週五每日原創 4K 動態歌詞單曲 MV";
    renderOutputRows(out, [
      ["專屬推薦歌單：", pick],
      ["預計收聽曲數（" + mins + " 分鐘）：", "約 " + tracks + " 首原創真 4K 歌曲（固定歌手宇宙）"],
      ["最佳收聽方式：", fmt],
    ]);
  }

  function updateMusicMoodEn() {
    var out = document.getElementById("me-output");
    if (!out) return;
    var mood = strVal("me-mood", "drive");
    var mins = Math.max(10, Math.min(180, Math.round(numVal("me-mins", 45))));
    var vibe = strVal("me-vibe", "auto");
    var tracks = Math.max(1, Math.round(mins / 3.7));
    var pick = vibe === "rnb"
      ? "90s Velvet Slow-Jam R&B Vocals (warm analog Rhodes & silk harmonies)"
      : vibe === "duet"
        ? "Midnight Male/Female Soul Duets (cinematic 4K studio storytelling)"
        : vibe === "jazz"
          ? "Rainy-Window Neo-Soul & Smooth Jazz Sessions (deep focus & calm)"
          : mood === "drive"
            ? "90s Late-Night Highway R&B & Velvet Slow Jams"
            : mood === "focus"
              ? "Rainy-Night Jazz-Soul 1-Hr Uninterrupted BGM Mix"
              : "Intimate Midnight R&B & Soul Duets (daily 18:00 CT drops)";
    var fmt = mins >= 45 ? "Queue a 1-Hour Rainy-Night 4K Mix (mastered at smooth -14 LUFS)" : "Play today's 18:00 CT Original 4K MV + Paired Chorus Shorts";
    renderOutputRows(out, [
      ["Curated Session Match: ", pick],
      ["Estimated Track Count (" + mins + " min): ", "~" + tracks + " original 4K tracks"],
      ["Recommended Playback: ", fmt],
    ]);
  }

  function updateCosmicScale() {
    var out = document.getElementById("cs-output");
    if (!out) return;
    var fp = Math.min(1, Math.max(0.01, numVal("cs-planets", 0.25)));
    var fl = Math.min(1, Math.max(0.0001, numVal("cs-life", 0.02)));
    var L = Math.max(50, Math.min(1000000, numVal("cs-years", 2000)));
    var N = 1.5 * fp * fl * L;
    var sepTxt = N >= 1
      ? ("約 " + Math.round(Math.sqrt((Math.PI * 50000 * 50000) / N)).toLocaleString("en-US") + " 光年（雙向無線電往返需 " + Math.round(2 * Math.sqrt((Math.PI * 50000 * 50000) / N)).toLocaleString("en-US") + " 年）")
      : "小於 1 個文明 — 落入「稀少地球假說」與大過濾器區間";
    var verdict = N >= 100
      ? "費米悖論高度緊張：銀河系理應非常熱鬧，為什麼一片寂靜？"
      : N >= 2
        ? "銀河系可能存在少數孤島文明，但光年距離阻隔了即時對話"
        : "高度孤獨區間：生命誕生或跨星際存續可能是極低機率奇蹟";
    renderOutputRows(out, [
      ["Drake 估算銀河系同時存在文明數 (N)：", N >= 10 ? Math.round(N).toLocaleString("en-US") + " 個" : (N < 0.01 ? "< 0.01 個" : N.toFixed(2) + " 個")],
      ["最近鄰居平均距離（直徑 10 萬光年）：", sepTxt],
      ["費米悖論解讀：", verdict, N >= 100],
    ]);
  }

  function updateFlightForensics() {
    var out = document.getElementById("ff-output");
    if (!out) return;
    var altFt = Math.max(1000, Math.min(60000, numVal("ff-alt", 35000)));
    var ld = Math.max(4, Math.min(35, numVal("ff-ld", 17)));
    var windKt = Math.max(-150, Math.min(150, numVal("ff-wind", 0)));
    var altNm = altFt / 6076.12;
    var stillNm = altNm * ld;
    var sinkFpm = 1500 * (17 / ld);
    var mins = altFt / sinkFpm;
    var groundNm = Math.max(0, stillNm + windKt * (mins / 60));
    var groundKm = groundNm * 1.852;
    var bench = groundNm >= 65
      ? "接近 2001 越洋航空 236 號班機（A330 雙發熄火滑翔約 65 海里）尺度"
      : groundNm >= 35
        ? "類似 1983 吉姆利滑翔機（B767 無動力滑翔成功迫降）決策窗口"
        : "低空短時黃金處置窗口 — 類似哈德遜河迫降（208 秒）極限考驗";
    renderOutputRows(out, [
      ["靜風最大無動力滑翔距離：", stillNm.toFixed(1) + " 海里（" + (stillNm * 1.852).toFixed(0) + " 公里）"],
      ["計入風速後實際對地滑翔範圍：", groundNm.toFixed(1) + " 海里（" + groundKm.toFixed(0) + " 公里）"],
      ["預估剩餘滯空處置時間：", "約 " + mins.toFixed(1) + " 分鐘（下降率約 " + Math.round(sinkFpm) + " ft/min）"],
      ["歷史黑匣案例參照：", bench],
    ]);
  }

  function updateSignalPhysics() {
    var out = document.getElementById("sp-output");
    if (!out) return;
    var h1 = Math.max(0, Math.min(100000, numVal("sp-sensor", 100)));
    var h2 = Math.max(0, Math.min(100000, numVal("sp-target", 30000)));
    var mach = Math.max(0.2, Math.min(10, numVal("sp-mach", 0.85)));
    var radarNm = 1.23 * (Math.sqrt(h1) + Math.sqrt(h2));
    var radarKm = radarNm * 1.852;
    var optNm = 1.06 * (Math.sqrt(h1) + Math.sqrt(h2));
    var speedKt = mach * 575;
    var transitMin = radarNm > 0 ? (radarNm / speedKt) * 60 : 0;
    renderOutputRows(out, [
      ["4/3-Earth Radio Radar Horizon: ", radarNm.toFixed(1) + " nm (" + radarKm.toFixed(0) + " km)"],
      ["Pure Geometric Optical Line-of-Sight: ", optNm.toFixed(1) + " nm (" + (optNm * 1.852).toFixed(0) + " km)"],
      ["Target Transit Time @ Mach " + mach.toFixed(2) + " (~" + Math.round(speedKt) + " kt): ", transitMin.toFixed(1) + " min from horizon to overhead"],
    ]);
  }

  function updateSleepWinddown() {
    var out = document.getElementById("sw-output");
    if (!out) return;
    var wakeStr = strVal("sw-wake", "06:30");
    var parts = wakeStr.split(":");
    var wh = parseInt(parts[0], 10);
    var wm = parseInt(parts[1], 10);
    if (!Number.isFinite(wh) || wh < 0 || wh > 23) wh = 6;
    if (!Number.isFinite(wm) || wm < 0 || wm > 59) wm = 30;
    var wakeTotal = wh * 60 + wm;
    var lat = Math.max(5, Math.min(60, Math.round(numVal("sw-latency", 20))));
    var cycles = Math.max(4, Math.min(6, Math.round(numVal("sw-cycles", 5))));
    function fmtClock(totalMins) {
      var m = ((totalMins % 1440) + 1440) % 1440;
      var h = Math.floor(m / 60);
      var mm = m % 60;
      var ampm = h >= 12 ? "PM" : "AM";
      var h12 = h % 12 || 12;
      return h12 + ":" + (mm < 10 ? "0" + mm : String(mm)) + " " + ampm;
    }
    var lightsOut = wakeTotal - cycles * 90 - lat;
    var playStart = lightsOut - 15;
    renderOutputRows(out, [
      ["Optimal Lights-Out (" + cycles + " × 90-min cycles = " + (cycles * 1.5).toFixed(1) + " hrs): ", fmtClock(lightsOut)],
      ["Start Quiet Cosmos 4K Sleep Doc At: ", fmtClock(playStart) + " (set YouTube 45-min sleep timer)"],
      ["Why It Works: ", "Waking at the end of a 90-minute ultradian cycle minimizes morning sleep inertia."],
    ]);
  }

  function updateScreenQuickcheck() {
    var out = document.getElementById("sq-output");
    if (!out) return;
    var age = strVal("sq-age", "6_10");
    var hrs = Math.max(0, Math.min(12, numVal("sq-hours", 2.5)));
    var bed = strVal("sq-bed", "yes");
    var limit = age === "2_5" ? 1.0 : age === "6_10" ? 1.5 : age === "11_13" ? 2.0 : 2.5;
    var delta = hrs - limit;
    var status = delta <= 0
      ? "Within evidence-aligned recreational range (≤ " + limit.toFixed(1) + " hr/day)"
      : ("+" + delta.toFixed(1) + " hr/day above common pediatric benchmark (" + limit.toFixed(1) + " hr/day)");
    var sleepRisk = bed === "yes"
      ? "High Priority Win: Move devices out of the bedroom 60 min before sleep (melatonin protection)"
      : "Strong Habit: Keeping bedrooms screen-free protects deep REM & attention recovery";
    renderOutputRows(out, [
      ["Daily Recreational Benchmark: ", status, delta > 0.5],
      ["Bedtime & Melatonin Check: ", sleepRisk, bed === "yes"],
      ["Next Step: ", "Open the full 14-Day Family Reset & Printable Pledge at healthydigitalchildhood.org"],
    ]);
  }

  function wireChannelEpisodeSearch() {
    var inp = document.getElementById("ch-ep-search");
    var grid = document.getElementById("ch-ep-grid");
    if (!inp || !grid) return;
    var cards = Array.prototype.slice.call(grid.querySelectorAll(".vcard"));
    var badge = document.getElementById("ch-ep-count");
    var emptyEl = document.getElementById("ch-ep-empty");
    var total = cards.length;
    inp.addEventListener("input", function () {
      var q = String(inp.value || "").trim().toLowerCase();
      var shown = 0;
      cards.forEach(function (card) {
        var hay = String(card.getAttribute("data-ep-title") || card.textContent || "").toLowerCase();
        var match = !q || hay.indexOf(q) !== -1;
        card.hidden = !match;
        if (match) shown += 1;
      });
      if (badge) {
        var isZh = currentSiteLang() === "zh";
        badge.textContent = isZh
          ? (isZhHans() ? ("显示 " + shown + " / " + total + " 支视频") : ("顯示 " + shown + " / " + total + " 支影片"))
          : ("Showing " + shown + " of " + total);
      }
      if (emptyEl) {
        emptyEl.hidden = shown > 0;
      }
    });
  }

  function wireCopyUrlButtons() {
    document.querySelectorAll("[data-copy-url]").forEach(function (btn) {
      btn.addEventListener("click", function () {
        var url = String(btn.getAttribute("data-copy-url") || "").trim();
        if (!url || !/^https:\/\//i.test(url)) return;
        var orig = btn.getAttribute("data-orig-label") || btn.textContent || "Copy Link";
        btn.setAttribute("data-orig-label", orig);
        var isZh = currentSiteLang() === "zh";
        var okMsg = isZh ? (isZhHans() ? "✅ 已复制短网址" : "✅ 已複製短網址") : "✅ Short Link Copied!";
        function onOk() {
          btn.textContent = okMsg;
          setTimeout(function () { btn.textContent = orig; }, 2200);
        }
        if (navigator.clipboard && navigator.clipboard.writeText) {
          navigator.clipboard.writeText(url).then(onOk).catch(function () {
            btn.textContent = url;
          });
        } else {
          btn.textContent = url;
        }
      });
    });
  }

  function wireLiteYoutubeEmbeds() {
    document.querySelectorAll("[data-yt-embed-id]").forEach(function (btn) {
      btn.addEventListener("click", function () {
        var vid = String(btn.getAttribute("data-yt-embed-id") || "").trim();
        if (!/^[A-Za-z0-9_-]{11}$/.test(vid)) return;
        var wrap = btn.closest(".yt-lite");
        if (!wrap) return;
        var ifr = document.createElement("iframe");
        ifr.src = "https://www.youtube-nocookie.com/embed/" + vid + "?autoplay=1&rel=0";
        ifr.title = String(btn.getAttribute("data-yt-title") || "YouTube 4K video player");
        ifr.allow = "accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share";
        ifr.allowFullscreen = true;
        wrap.textContent = "";
        wrap.appendChild(ifr);
      });
    });
  }

  function wireCopyEmail() {
    var btn = document.getElementById("mk-copy-email");
    if (!btn) return;
    btn.addEventListener("click", function () {
      var email = btn.getAttribute("data-email") || "hello@dsaieee.com";
      var orig = btn.getAttribute("data-orig-label") || btn.textContent || "📋 Copy Email";
      btn.setAttribute("data-orig-label", orig);
      if (navigator.clipboard && navigator.clipboard.writeText) {
        navigator.clipboard.writeText(email).then(function () {
          btn.textContent = "✅ " + email;
          setTimeout(function () { btn.textContent = orig; }, 2400);
        }).catch(function () {
          btn.textContent = email;
        });
      } else {
        btn.textContent = email;
      }
    });
  }

  var DEFAULT_NEWSLETTER_ENDPOINT = "https://oadixpduhbaszo6yyh57jbuy2y0kjtfn.lambda-url.us-east-1.on.aws/subscribe";
  var SPECIFIC_UNIVERSES = ["cinema", "finance", "tech", "science", "music", "travel"];
  var selectedUniverses = new Set(["all"]);
  var subscribedInMemory = false;
  var dismissedInMemory = false;

  function prefersReducedMotion() {
    try {
      return Boolean(window.matchMedia && window.matchMedia("(prefers-reduced-motion: reduce)").matches);
    } catch (_) {
      return false;
    }
  }

  function focusEmailAfterScroll(emailInp) {
    if (!emailInp) return;
    function doFocus() {
      try { emailInp.focus({ preventScroll: true }); } catch (_) { emailInp.focus(); }
    }
    if (prefersReducedMotion()) {
      doFocus();
      return;
    }
    var done = false;
    function finish() {
      if (done) return;
      done = true;
      window.removeEventListener("scrollend", finish);
      doFocus();
    }
    window.addEventListener("scrollend", finish, { once: true });
    setTimeout(finish, 650);
  }

  function currentSiteLang() {
    var htmlLang = String(document.documentElement.lang || "").toLowerCase();
    return htmlLang.startsWith("zh") ? "zh" : "en";
  }

  function isZhHans() {
    return String(document.documentElement.lang || "").toLowerCase().indexOf("hans") !== -1;
  }

  function syncUniverseChipUI() {
    var wrap = document.getElementById("dispatch-universe-chips");
    if (!wrap) return;
    wrap.querySelectorAll(".dispatch-chip[data-universe]").forEach(function (btn) {
      var u = String(btn.getAttribute("data-universe") || "");
      var active = selectedUniverses.has(u);
      btn.classList.toggle("is-active", active);
      btn.setAttribute("aria-pressed", active ? "true" : "false");
    });
  }

  function setUniverseSelection(u, exclusive) {
    if (u === "all") {
      selectedUniverses = new Set(["all"]);
    } else if (SPECIFIC_UNIVERSES.indexOf(u) !== -1) {
      if (exclusive) {
        selectedUniverses = new Set([u]);
      } else {
        selectedUniverses.delete("all");
        if (selectedUniverses.has(u)) {
          selectedUniverses.delete(u);
        } else {
          selectedUniverses.add(u);
        }
        if (selectedUniverses.size === 0 || selectedUniverses.size === SPECIFIC_UNIVERSES.length) {
          selectedUniverses = new Set(["all"]);
        }
      }
    }
    syncUniverseChipUI();
  }

  function wireUniverseChips() {
    var wrap = document.getElementById("dispatch-universe-chips");
    if (!wrap) return;
    wrap.querySelectorAll(".dispatch-chip[data-universe]").forEach(function (btn) {
      btn.addEventListener("click", function () {
        var u = String(btn.getAttribute("data-universe") || "");
        setUniverseSelection(u, false);
      });
    });
    syncUniverseChipUI();
  }

  function wireToolPreselectLinks() {
    document.querySelectorAll("[data-preselect-universe]").forEach(function (link) {
      link.addEventListener("click", function (ev) {
        var u = String(link.getAttribute("data-preselect-universe") || "").trim().toLowerCase();
        var lbl = String(link.getAttribute("data-tool-label") || "").trim();
        if (SPECIFIC_UNIVERSES.indexOf(u) !== -1) {
          setUniverseSelection(u, true);
        }
        var target = document.getElementById("dispatch");
        if (target && target.scrollIntoView) {
          ev.preventDefault();
          target.scrollIntoView({ behavior: prefersReducedMotion() ? "auto" : "smooth", block: "start" });
        }
        var st = document.getElementById("dispatch-status");
        if (st) {
          var isZh = currentSiteLang() === "zh";
          st.className = "signup-status-line is-ok";
          st.textContent = isZh
            ? ("已預選主題" + (lbl ? "（" + lbl + "）" : "") + " — 請於上方輸入信箱即可立即收到每週日精選與更新。")
            : ("Pre-selected" + (lbl ? " (" + lbl + ")" : "") + " — enter your email above to receive weekly Sunday updates.");
        }
        focusEmailAfterScroll(document.getElementById("dispatch-email"));
      });
    });
  }

  function setStatus(node, cls, text) {
    if (!node) return;
    node.className = "signup-status-line" + (cls ? " " + cls : "");
    node.textContent = text;
  }

  function trackSignupEvent(entryPoint, lang, universes, outcome) {
    var params = {
      entry_point: entryPoint,
      lang: lang,
      universes: universes.join(","),
      signup_status: outcome,
    };
    try {
      if (window.dsaieeeAnalytics && typeof window.dsaieeeAnalytics.track === "function") {
        window.dsaieeeAnalytics.track("newsletter_signup", params);
        return;
      }
      if (typeof window.gtag === "function") {
        window.gtag("event", "newsletter_signup", params);
      }
    } catch (_) {}
  }

  function defaultButtonLabel(entryPoint, isZh) {
    var hans = isZh && isZhHans();
    if (entryPoint === "hero" || entryPoint === "channel") return isZh ? (hans ? "免费订阅 →" : "免費訂閱 →") : "Join Free →";
    if (entryPoint === "sponsors") return isZh ? (hans ? "免费订阅周日简报 →" : "免費訂閱週日簡報 →") : "Join Free Dispatch →";
    return isZh ? (hans ? "免费订阅周日 4K 简报 →" : "免費訂閱週日 4K 簡報 →") : "Get Sunday 4K Dispatch →";
  }

  function wireBriefingSignup() {
    var forms = document.querySelectorAll("form[data-orbital-signup='1']");
    if (!forms || forms.length === 0) return;

    forms.forEach(function (form) {
      var inp = form.querySelector("input[name='email']") || form.querySelector("input[type='email']");
      var hpInp = form.querySelector("input[name='hp']");
      var submitBtn = form.querySelector("button[type='submit']");
      var container = form.closest(".hero-dispatch, .dispatch-panel, .mk-pkg") || form.parentElement;
      var st = (form.querySelector("[data-signup-status='1']") || (container && container.querySelector("[data-signup-status='1']")));
      if (!inp || !st) return;

      var entryPoint = String(form.getAttribute("data-entry-point") || "dispatch");
      var inFlight = false;

      form.addEventListener("submit", function (ev) {
        ev.preventDefault();
        if (inFlight) return;
        var isZh = currentSiteLang() === "zh";
        var hans = isZh && isZhHans();
        var email = String(inp.value || "").trim().toLowerCase();
        if (!email || email.length > 254 || !/^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(email) || email.indexOf("..") !== -1) {
          setStatus(st, "is-err", isZh ? (hans ? "请输入有效的电子邮箱地址。" : "請輸入有效的電子信箱地址。") : "Please enter a valid email address.");
          return;
        }
        var ep = String(window.__ORBITAL_NEWSLETTER_ENDPOINT__ || DEFAULT_NEWSLETTER_ENDPOINT || "").trim();
        if (!ep || !/^https:\/\//i.test(ep)) {
          setStatus(st, "is-err", isZh ? (hans ? "订阅服务暂时无法连接，请稍后再试或来信 hello@dsaieee.com。" : "訂閱服務暫時無法連線，請稍後再試或來信 hello@dsaieee.com。") : "Signup endpoint unavailable — please retry shortly or email hello@dsaieee.com.");
          return;
        }

        var useChips = form.getAttribute("data-use-chips") === "1";
        var defUni = String(form.getAttribute("data-default-universe") || "").trim().toLowerCase();
        var universes = useChips
          ? Array.from(selectedUniverses)
          : (SPECIFIC_UNIVERSES.indexOf(defUni) !== -1 ? [defUni] : ["all"]);
        if (universes.length === 0) universes = ["all"];
        var hpVal = hpInp ? String(hpInp.value || "") : "";
        var lang = isZh ? "zh" : "en";

        inFlight = true;
        if (submitBtn) {
          submitBtn.disabled = true;
          submitBtn.textContent = isZh ? (hans ? "订阅中…" : "訂閱中…") : "Subscribing…";
        }
        setStatus(st, "", isZh ? (hans ? "正在为您建立周日 4K 精选订阅…" : "正在為您建立週日 4K 精選訂閱…") : "Subscribing to the Sunday 4K Dispatch…");

        var ctrl = typeof AbortController === "function" ? new AbortController() : null;
        var timer = ctrl ? setTimeout(function () { ctrl.abort(); }, 10000) : null;

        fetch(ep, {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({
            email: email,
            source: "4k.dsaieee.com",
            universes: universes,
            lang: lang,
            entry_point: entryPoint,
            hp: hpVal,
          }),
          signal: ctrl ? ctrl.signal : undefined,
        }).then(function (res) {
          return res.json().catch(function () { return {}; }).then(function (data) {
            return { ok: res.ok, status: res.status, data: data || {} };
          });
        }).then(function (out) {
          if (out.ok && out.data && out.data.ok) {
            var s = String(out.data.status || "subscribed");
            if (s === "already_subscribed") {
              setStatus(
                st,
                "is-ok",
                isZh
                  ? (hans ? "✅ 您已经订阅过啦！请留意每周日上午的 Orbital 4K 精选简报。" : "✅ 您已經訂閱過囉！請留意每週日上午的 Orbital 4K 精選簡報。")
                  : "✅ You're already subscribed! Watch your inbox for our next Sunday 4K Dispatch."
              );
            } else if (s === "preferences_updated") {
              setStatus(
                st,
                "is-ok",
                isZh
                  ? (hans ? "✅ 已为您更新关注宇宙与语言偏好！下个周日简报将依最新设定寄送。" : "✅ 已為您更新關注宇宙與語言偏好！下個週日簡報將依最新設定寄送。")
                  : "✅ Preferences updated! Your next Sunday 4K Dispatch will feature your newly selected universes."
              );
            } else {
              setStatus(
                st,
                "is-ok",
                isZh
                  ? (hans ? "✅ 订阅成功！欢迎信与免费试算工具入口已寄出至您的邮箱。" : "✅ 訂閱成功！歡迎信與免費試算工具入口已寄出至您的信箱。")
                  : "✅ Subscribed! Check your inbox for your Welcome email + free interactive calculator links."
              );
            }
            inp.value = "";
            subscribedInMemory = true;
            try { localStorage.setItem("orbital_subscribed_v1", "1"); } catch (_) {}
            var flBar = document.getElementById("orbital-floating-signup");
            if (flBar) flBar.hidden = true;
            trackSignupEvent(entryPoint, lang, universes, s);
          } else if (out.status === 429 || (out.data && out.data.error === "rate_limited")) {
            setStatus(
              st,
              "is-warn",
              isZh
                ? (hans ? "⏳ 请求过于频繁，请稍候一小时后再试。" : "⏳ 請求過於頻繁，請稍候一小時後再試。")
                : "⏳ Too many signup attempts from this network — please try again in an hour."
            );
          } else if (out.status === 400 && out.data && out.data.error === "invalid_email") {
            setStatus(st, "is-err", isZh ? (hans ? "请输入有效的电子邮箱地址。" : "請輸入有效的電子信箱地址。") : "Please enter a valid email address.");
          } else {
            setStatus(
              st,
              "is-err",
              isZh
                ? (hans ? "⚠️ 暂时无法完成订阅，请稍后再试或直接寄信至 hello@dsaieee.com。" : "⚠️ 暫時無法完成訂閱，請稍後再試或直接寄信至 hello@dsaieee.com。")
                : "⚠️ Temporary issue saving your subscription — please retry in a moment or email hello@dsaieee.com."
            );
          }
        }).catch(function () {
          setStatus(
            st,
            "is-err",
            isZh
              ? (hans ? "⚠️ 连接超时，请检查网络后重试或寄信至 hello@dsaieee.com。" : "⚠️ 連線逾時，請檢查網路後重試或寄信至 hello@dsaieee.com。")
              : "⚠️ Connection timed out — please try again or email hello@dsaieee.com."
          );
        }).finally(function () {
          if (timer) clearTimeout(timer);
          inFlight = false;
          if (submitBtn) {
            submitBtn.disabled = false;
            submitBtn.textContent = defaultButtonLabel(entryPoint, currentSiteLang() === "zh");
          }
        });
      });
    });
  }

  function wireFloatingSignupBar() {
    document.querySelectorAll("[data-focus-signup='1']").forEach(function (link) {
      link.addEventListener("click", function (ev) {
        var target = document.getElementById("dispatch");
        if (target && target.scrollIntoView) {
          ev.preventDefault();
          target.scrollIntoView({ behavior: prefersReducedMotion() ? "auto" : "smooth", block: "start" });
        }
        focusEmailAfterScroll(document.getElementById("dispatch-email"));
      });
    });

    var bar = document.getElementById("orbital-floating-signup");
    if (!bar) return;
    var closeBtn = document.getElementById("orbital-floating-close");
    var DISMISS_KEY = "orbital_floating_dismissed_v1";
    var SUB_KEY = "orbital_subscribed_v1";

    // Hydrate storage flags once so scroll frames never trigger synchronous Web Storage I/O
    try {
      if (sessionStorage.getItem(DISMISS_KEY) === "1") dismissedInMemory = true;
    } catch (_) {}
    try {
      if (localStorage.getItem(SUB_KEY) === "1") subscribedInMemory = true;
    } catch (_) {}

    function isSuppressed() {
      return dismissedInMemory || subscribedInMemory;
    }

    var watchedIds = ["hero-dispatch", "dispatch", "briefing-signup", "join-cta", "site-footer"];

    function isAnyModalOpen() {
      var vm = document.getElementById("video-modal");
      var cm = document.getElementById("channel-modal");
      return Boolean((vm && !vm.hidden) || (cm && !cm.hidden));
    }

    function isAnyWatchedVisibleSync() {
      var vh = window.innerHeight || document.documentElement.clientHeight || 0;
      if (vh <= 0) return false;
      for (var i = 0; i < watchedIds.length; i++) {
        var el = document.getElementById(watchedIds[i]);
        if (!el) continue;
        var rect = el.getBoundingClientRect();
        if (rect.height > 0 && rect.bottom > 0 && rect.top < vh) {
          return true;
        }
      }
      return false;
    }

    function updateVisibility() {
      if (isSuppressed() || isAnyModalOpen() || isAnyWatchedVisibleSync()) {
        bar.hidden = true;
        return;
      }
      var scrolledPastHero = (window.scrollY || window.pageYOffset || 0) > 360;
      bar.hidden = !scrolledPastHero;
    }

    function dismissBar(restoreFocus) {
      var focusWasInside = Boolean(document.activeElement && bar.contains(document.activeElement));
      dismissedInMemory = true;
      try { sessionStorage.setItem(DISMISS_KEY, "1"); } catch (_) {}
      bar.hidden = true;
      if (restoreFocus && focusWasInside) {
        var navBtn = document.querySelector(".nav-signup-btn");
        if (navBtn && navBtn.focus) {
          try { navBtn.focus({ preventScroll: true }); } catch (_) { navBtn.focus(); }
        }
      }
    }

    if (closeBtn) {
      closeBtn.addEventListener("click", function (ev) {
        dismissBar(ev && ev.detail === 0);
      });
    }

    document.addEventListener("keydown", function (ev) {
      if (ev.key === "Escape" && !ev.defaultPrevented && !bar.hidden && !isAnyModalOpen()) {
        dismissBar(true);
      }
    });

    if (typeof IntersectionObserver === "function") {
      var io = new IntersectionObserver(updateVisibility, { threshold: [0, 0.08] });
      watchedIds.forEach(function (id) {
        var el = document.getElementById(id);
        if (el) io.observe(el);
      });
    }

    if (typeof MutationObserver === "function") {
      var mo = new MutationObserver(updateVisibility);
      ["video-modal", "channel-modal"].forEach(function (mid) {
        var m = document.getElementById(mid);
        if (m) mo.observe(m, { attributes: true, attributeFilter: ["hidden"] });
      });
    }

    window.addEventListener("scroll", updateVisibility, { passive: true });
    window.addEventListener("resize", updateVisibility, { passive: true });
    updateVisibility();
  }

  var lastManifestStats = null;

  function renderMkStats(stats) {
    if (!stats || !stats.active_channels) return;
    var isZh = String(document.documentElement.lang || "").toLowerCase().startsWith("zh");
    var grid = document.getElementById("mk-stats-grid");
    if (grid) {
      var firstStrong = document.getElementById("mk-active-channels") || grid.querySelector(".mk-stat strong");
      if (firstStrong) {
        firstStrong.textContent = isZh
          ? (stats.active_channels + " 個活躍 4K 頻道")
          : (stats.active_channels + " Active 4K Channels");
      }
      var firstSub = document.getElementById("mk-active-channels-sub");
      if (firstSub) {
        firstSub.textContent = isZh
          ? "全系列免費真 4K YouTube 頻道矩陣"
          : "True 4K YouTube Channels";
      }
      var relEl = document.getElementById("mk-stat-releases");
      if (relEl && stats.total_public_releases) {
        relEl.textContent = Number(stats.total_public_releases).toLocaleString("en-US") + "+ 4K";
        var relSub = document.getElementById("mk-stat-releases-sub");
        if (relSub && stats.long_videos) {
          relSub.textContent = isZh
            ? (stats.long_videos + " 部長片與大電影 · " + Number(stats.shorts || 0) + " 支 4K 短片")
            : (stats.long_videos + " 4K Features & Mixes · " + Number(stats.shorts || 0) + " 4K Shorts");
        }
      }
      var langEl = document.getElementById("mk-stat-langs");
      if (langEl && Array.isArray(stats.languages) && stats.languages.length) {
        langEl.textContent = stats.languages.join(" · ");
        var langSub = document.getElementById("mk-stat-langs-sub");
        if (langSub && stats.universes) {
          langSub.textContent = isZh
            ? ("橫跨 " + stats.universes + " 大垂直內容宇宙")
            : ("Across " + stats.universes + " Curated Content Universes");
        }
      }
      var toolsEl = document.getElementById("mk-stat-tools");
      if (toolsEl && stats.interactive_tools) {
        toolsEl.textContent = isZh
          ? (stats.interactive_tools + " 款專屬互動工具")
          : (stats.interactive_tools + " Free Channel Tools");
      }
      var toolsSub = document.getElementById("mk-stat-tools-sub");
      if (toolsSub) {
        toolsSub.textContent = isZh
          ? "每頻道專屬互動試算與短網址入口"
          : "Bespoke Free Tools & Short Domains";
      }
    }
  }

  function hydrateManifestMonetization() {
    var manifestUrl = (document.body && document.body.getAttribute("data-manifest-url")) || "./data/network_manifest.json";
    var pageChannelHandle = (document.body && document.body.getAttribute("data-channel-handle")) || "";
    fetch(manifestUrl, { cache: "no-store" })
      .then(function (r) { return r.ok ? r.json() : null; })
      .then(function (m) {
        if (!m || !m.monetization) return;
        var mon = m.monetization;
        if (mon.newsletter_endpoint && /^https:\/\//i.test(String(mon.newsletter_endpoint))) {
          window.__ORBITAL_NEWSLETTER_ENDPOINT__ = String(mon.newsletter_endpoint);
        }
        var stats = m.stats || {};
        lastManifestStats = stats;
        var isZh = String(document.documentElement.lang || "").toLowerCase().startsWith("zh");
        renderMkStats(stats);
        if (stats.active_channels) {
          document.querySelectorAll("[data-live-count='channels']").forEach(function (node) {
            if (String(node.textContent || "").trim() === "active") {
              node.textContent = isZh ? (stats.active_channels + " 個活躍") : (stats.active_channels + " active");
            }
          });
        }
        var partners = Array.isArray(mon.active_partner_links) ? mon.active_partner_links : [];
        if (pageChannelHandle && partners.length > 0) {
          var scoped = partners.filter(function (p) {
            return p && (!p.channel || String(p.channel).toLowerCase() === pageChannelHandle.toLowerCase());
          });
          partners = scoped;
        }
        var wrap = document.getElementById("mk-partners-wrap");
        var pgrid = document.getElementById("mk-partners-grid");
        var ftc = document.getElementById("mk-ftc-note");
        if (wrap && pgrid && partners.length > 0) {
          pgrid.textContent = "";
          partners.forEach(function (p) {
            if (!p || !p.url || !/^https:\/\//i.test(String(p.url))) return;
            var a = document.createElement("a");
            a.className = "btn btn-ghost btn-sm cta-stream";
            a.href = p.url;
            a.target = "_blank";
            a.rel = "noopener noreferrer sponsored";
            a.textContent = (p.channel && !pageChannelHandle ? p.channel + " · " : "") + p.label + " ↗";
            pgrid.appendChild(a);
          });
          if (pgrid.childNodes.length > 0) {
            if (ftc) {
              ftc.textContent = isZh
                ? (isZhHans() ? (mon.ftc_disclosure_zh_hans || mon.ftc_disclosure_en || "") : (mon.ftc_disclosure_zh_hant || mon.ftc_disclosure_en || ""))
                : (mon.ftc_disclosure_en || "");
            }
            wrap.hidden = false;
          }
        }
      })
      .catch(function () {});
  }

  function wireStaticUniversesDropdown() {
    var wraps = document.querySelectorAll("[data-static-universes-dropdown='1']");
    if (!wraps.length) return;
    var isFinePointer = function () {
      return Boolean(window.matchMedia && window.matchMedia("(hover: hover) and (pointer: fine)").matches);
    };
    wraps.forEach(function (wrap) {
      var btn = wrap.querySelector("[data-static-nu-toggle='1']");
      var menu = wrap.querySelector("[data-static-nu-menu='1']");
      var tablist = wrap.querySelector("[data-static-nu-tablist='1']");
      if (!btn || !menu) return;
      var isOpen = false;
      var closeTimer = null;
      var openedByHoverAt = 0;

      function scrollActiveTabIntoView() {
        var active = wrap.querySelector("[data-static-nu-tab][aria-selected='true']");
        if (active && typeof active.scrollIntoView === "function") {
          try { active.scrollIntoView({ inline: "nearest", block: "nearest" }); } catch (_) {}
        }
      }

      function setOpen(next, restoreFocus) {
        isOpen = Boolean(next);
        wrap.classList.toggle("is-open", isOpen);
        btn.setAttribute("aria-expanded", isOpen ? "true" : "false");
        menu.hidden = !isOpen;
        if (isOpen) {
          scrollActiveTabIntoView();
        } else if (restoreFocus) {
          btn.focus();
        }
      }

      function activateTab(uid, focusTab) {
        if (!uid) return;
        var tabs = wrap.querySelectorAll("[data-static-nu-tab]");
        var panels = wrap.querySelectorAll("[data-static-nu-panel]");
        var targetTab = null;
        tabs.forEach(function (t) {
          var match = t.getAttribute("data-static-nu-tab") === uid;
          t.classList.toggle("active", match);
          t.setAttribute("aria-selected", match ? "true" : "false");
          t.setAttribute("tabindex", match ? "0" : "-1");
          if (match) targetTab = t;
        });
        panels.forEach(function (p) {
          p.hidden = p.getAttribute("data-static-nu-panel") !== uid;
        });
        if (targetTab && typeof targetTab.scrollIntoView === "function") {
          try { targetTab.scrollIntoView({ inline: "nearest", block: "nearest" }); } catch (_) {}
        }
        if (focusTab && targetTab) targetTab.focus();
      }

      wrap.addEventListener("mouseenter", function () {
        if (!isFinePointer()) return;
        if (closeTimer) { clearTimeout(closeTimer); closeTimer = null; }
        if (!isOpen) {
          openedByHoverAt = Date.now();
          setOpen(true, false);
        }
      });
      wrap.addEventListener("mouseleave", function () {
        if (!isFinePointer()) return;
        if (closeTimer) clearTimeout(closeTimer);
        closeTimer = setTimeout(function () {
          closeTimer = null;
          setOpen(false, false);
        }, 260);
      });
      wrap.addEventListener("focusout", function (ev) {
        if (isOpen && ev.relatedTarget && !wrap.contains(ev.relatedTarget)) {
          setOpen(false, false);
        }
      });
      btn.addEventListener("click", function (ev) {
        ev.stopPropagation();
        if (closeTimer) { clearTimeout(closeTimer); closeTimer = null; }
        if (isOpen && Date.now() - openedByHoverAt < 350) {
          openedByHoverAt = 0;
          return;
        }
        openedByHoverAt = 0;
        setOpen(!isOpen, false);
      });
      if (tablist) {
        tablist.addEventListener("click", function (ev) {
          var tab = ev.target.closest("[data-static-nu-tab]");
          if (tab) activateTab(tab.getAttribute("data-static-nu-tab"), false);
        });
        tablist.addEventListener("mouseover", function (ev) {
          if (!isFinePointer()) return;
          var tab = ev.target.closest("[data-static-nu-tab]");
          if (tab) activateTab(tab.getAttribute("data-static-nu-tab"), false);
        });
        tablist.addEventListener("keydown", function (ev) {
          var tabs = Array.prototype.slice.call(tablist.querySelectorAll("[data-static-nu-tab]"));
          if (!tabs.length) return;
          var idx = tabs.indexOf(document.activeElement);
          var nextIdx = -1;
          if (ev.key === "ArrowDown" || ev.key === "ArrowRight") nextIdx = (idx + 1 + tabs.length) % tabs.length;
          else if (ev.key === "ArrowUp" || ev.key === "ArrowLeft") nextIdx = (idx - 1 + tabs.length) % tabs.length;
          else if (ev.key === "Home") nextIdx = 0;
          else if (ev.key === "End") nextIdx = tabs.length - 1;
          if (nextIdx >= 0) {
            ev.preventDefault();
            activateTab(tabs[nextIdx].getAttribute("data-static-nu-tab"), true);
          }
        });
      }
      document.addEventListener("click", function (ev) {
        if (isOpen && !wrap.contains(ev.target)) setOpen(false, false);
      });
      document.addEventListener("keydown", function (ev) {
        if (ev.key === "Escape" && isOpen) {
          ev.preventDefault();
          setOpen(false, true);
        }
      });
    });
  }

  document.addEventListener("DOMContentLoaded", function () {
    function bindTool(ids, fn) {
      ids.forEach(function (id) {
        var el = document.getElementById(id);
        if (el) {
          el.addEventListener("input", fn);
          el.addEventListener("change", fn);
        }
      });
    }
    bindTool(["ret-portfolio", "ret-yield", "ret-tax"], updateRetirement);
    bindTool(["ai-params", "ai-quant", "ai-ctx"], updateLocalAi);
    bindTool(["tax-holdings", "tax-yield"], updateTax706);
    bindTool(["cat-start", "cat-years", "cat-cagr"], updateCatalyst);
    bindTool(["bio-apob", "bio-cac", "bio-ferritin"], updateBiomarker);
    bindTool(["trv-days", "trv-hotel", "trv-miles", "trv-food"], updateTravelBudget);
    bindTool(["mm-retail", "mm-cogs", "mm-ind"], updateMarginMoat);
    bindTool(["bm-annual", "bm-margin", "bm-years"], updateBizMoat);
    bindTool(["bp-mins", "bp-screen", "bp-mood"], updateBingePlanner);
    bindTool(["xx-mins", "xx-taste", "xx-sub"], updateXianxiaGuide);
    bindTool(["mz-mood", "mz-mins", "mz-style"], updateMusicMoodZh);
    bindTool(["me-mood", "me-mins", "me-vibe"], updateMusicMoodEn);
    bindTool(["cs-planets", "cs-life", "cs-years"], updateCosmicScale);
    bindTool(["ff-alt", "ff-ld", "ff-wind"], updateFlightForensics);
    bindTool(["sp-sensor", "sp-target", "sp-mach"], updateSignalPhysics);
    bindTool(["sw-wake", "sw-latency", "sw-cycles"], updateSleepWinddown);
    bindTool(["sq-age", "sq-hours", "sq-bed"], updateScreenQuickcheck);
    window.addEventListener("orbital:langchange", function () {
      updateTax706();
      updateTravelBudget();
      renderMkStats(lastManifestStats);
    });

    updateRetirement();
    updateLocalAi();
    updateTax706();
    updateCatalyst();
    updateBiomarker();
    updateTravelBudget();
    updateMarginMoat();
    updateBizMoat();
    updateBingePlanner();
    updateXianxiaGuide();
    updateMusicMoodZh();
    updateMusicMoodEn();
    updateCosmicScale();
    updateFlightForensics();
    updateSignalPhysics();
    updateSleepWinddown();
    updateScreenQuickcheck();
    wireStaticUniversesDropdown();
    wireLiteYoutubeEmbeds();
    wireChannelEpisodeSearch();
    wireCopyUrlButtons();
    wireCopyEmail();
    wireUniverseChips();
    wireToolPreselectLinks();
    wireBriefingSignup();
    wireFloatingSignupBar();
    hydrateManifestMonetization();
  });
})();
