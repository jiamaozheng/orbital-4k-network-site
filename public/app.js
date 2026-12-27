/* Orbital 4K Network — Zero-Dependency, XSS-Safe, Data-Driven Frontend */
(function () {
  "use strict";

  const state = {
    data: null,
    manifestError: false,
    lang: (navigator.language || "").toLowerCase().startsWith("zh") ? "zh" : "en",
    universe: "all",
    navUniverseId: "",
    navMenuOpen: false,
    search: "",
    popularTab: "channels",
    screeningKind: "all",
    matcherLang: "ALL",
    matcherUniverses: new Set(["cinema", "finance"]),
  };

  const I18N = {
    en: {
      nav_universes: "Universes",
      nu_tabs_aria: "Content Universes",
      nu_explore_all: "Explore All Channels ↓",
      nu_match_cta: "✨ 10s Channel Match",
      nu_filter_dir: "Filter in Directory ↓",
      nu_minisite_cta: "Mini-Site →",
      nu_loading: "Loading content universes…",
      nu_error: "Catalog temporarily unavailable — retry below.",
      nu_empty: "No active channels in this universe yet.",
      nav_matcher: "Find Your Channel",
      nav_popular: "Most Popular",
      nav_channels: "Channels",
      nav_screening: "4K Screening Room",
      nav_dispatch: "Sunday Dispatch",
      nav_schedule: "Release Schedule",
      nav_craft: "Studio Standard",
      nav_cta: "Join on YouTube",
      nav_signup: "Sign Up Free",
      float_title: "Sunday 4K Dispatch",
      float_sub: "Free weekly 4K drops & calculators",
      float_cta: "Sign Up Free →",
      float_aria_bar: "Free Sunday 4K Dispatch Signup",
      float_aria_close: "Dismiss signup bar",
      hero_dispatch_kicker: "FREE SUNDAY 4K DISPATCH · 1 EMAIL / WEEK",
      hero_dispatch_tune: "Pick topics ↓",
      hero_dispatch_placeholder: "Get Sunday 4K drops + free calculator updates…",
      dispatch_btn: "Join Free →",
      dispatch_tag: "📬 FREE SUNDAY 4K DISPATCH",
      dispatch_title: "Never miss a 4K premiere, Mega-Movie, or calculator update.",
      dispatch_perk_1: "✓ 1 email every Sunday",
      dispatch_perk_2: "✓ Instant Welcome + Free Interactive Tools",
      dispatch_perk_3: "✓ EN / 繁體中文 · 1-Click Unsubscribe",
      dispatch_chips_label: "Choose your favorite 4K universes (optional):",
      chip_all: "✨ All Universes",
      chip_cinema: "🎬 4K Cinema",
      chip_finance: "📊 Finance",
      chip_tech: "🚀 Tech & AI",
      chip_science: "🔬 Science",
      chip_music: "🎵 4K Music",
      chip_travel: "🌍 Travel",
      dispatch_placeholder: "you@domain.com",
      dispatch_submit: "Get Sunday 4K Dispatch →",
      dispatch_fineprint: "Sent from hello@dsaieee.com · Zero spam, zero data selling · Instant 1-click unsubscribe anytime.",
      sponsors_brief_badge: "FREE WEEKLY 4K BRIEFING + CALCULATOR PACK",
      sponsors_brief_title: "Get Weekly Research Notes, 4K Movie Drops & Updated Calculators",
      sponsors_brief_btn: "Join Free Dispatch →",
      pop_tag: "🔥 LIVE AUDIENCE FAVORITES",
      pop_title: "Most Popular Channels & Top 4K Premieres",
      pop_sub: "Automatically ranked from live YouTube audience views & engagement — start with what viewers love most.",
      pop_tab_channels: "Top Channels",
      pop_tab_videos: "Top 4K Videos",
      pop_tab_shorts: "Top 4K Shorts",
      pop_top_pick: "Top Watch:",
      hero_eyebrow: "100% FREE ON YOUTUBE · TRUE 4K UHD · NEW DROPS EVERY DAY",
      hero_title: "Independent 4K Cinema, Finance, Tech, Science, Travel & Music — All in One Network.",
      hero_lead: "Skip algorithmic noise. Explore our curated collective of free True 4K YouTube channels spanning 10–60 minute investigations, serialized Sci-Fi & Xianxia movies, world travelogues, and original English, Cantopop & Guofeng music.",
      hero_cta_match: "✨ Find Your Channel in 10s",
      hero_cta_browse: "Explore All Channels ↓",
      matcher_tag: "INTERACTIVE DISCOVERY",
      matcher_title: "What do you want to watch tonight?",
      matcher_sub: "Pick your favorite universes and language — we’ll match you to the exact YouTube channels built for you.",
      lang_all: "All Languages",
      dir_tag: "CHANNEL DIRECTORY",
      dir_sub: "Organized by content universe. Click any channel to preview its full live 4K catalog or subscribe directly on YouTube.",
      screen_tag: "IN-PAGE 4K SCREENING ROOM",
      screen_title: "Latest 4K Premieres, Mega-Movies & Shorts",
      screen_sub: "Watch any premiere right here with privacy-enhanced playback, then jump straight to the channel to subscribe.",
      tab_latest: "All Premieres",
      tab_mega: "Mega-Movies & 1-Hr Mixes",
      tab_shorts: "4K Shorts Strip",
      sched_tag: "ALWAYS SOMETHING NEW",
      sched_title: "Weekly Global Drop Calendar",
      sched_sub: "Fresh 4K episodes, movies, and 1-hour music mixes drop every single day — subscribe & tap the bell so you never miss a premiere.",
      craft_tag: "WHY VIEWERS SUBSCRIBE",
      craft_title: "The 4K Studio Standard",
      craft_sub: "Every channel in our network is engineered around viewer respect, cinematic craft, and zero filler.",
      cta_tag: "JOIN THE COMMUNITY",
      cta_title: "Ready to upgrade your YouTube feed?",
      cta_sub: "Pick 1, 3, or every channel — 100% free, True 4K UHD, daily drops, and built to grow with new channels launching soon.",
      cta_btn_pick: "Pick Your Channels ↑",
      cta_btn_quiz: "Take 10s Channel Match",
      back_top: "Back to top ↑",
      watch_on_yt: "Open on YouTube ↗",
      sub_channel: "▶ Subscribe on YouTube",
      browse_catalog: "Full Catalog",
      watch_sample: "▶ Watch Sample",
      all_universes: "All Universes",
      latest_label: "Latest Premiere:",
      no_results: "No channels match your filter — try clearing the search box.",
      stat_channels: "Active 4K Channels",
      stat_releases: "Public 4K Releases",
      stat_universes: "Content Universes",
      stat_languages: "Languages (EN/中/粵)",
      days: ["Mon", "Tue", "Wed", "Thu", "Fri", "Sat", "Sun"],
      today_lbl: "TODAY",
      craft_items: [
        { icon: "🎥", title: "True 4K UHD Mastering", body: "Every movie, deep dive, music video, and vertical Short is mastered in crisp 4K UHD for both living-room TVs and mobile screens." },
        { icon: "🎚️", title: "Broadcast -14 LUFS & Zero-Drift Captions", body: "Balanced studio loudness and frame-accurate multilingual .SRT subtitles across English, Traditional Chinese, and Simplified Chinese." },
        { icon: "📐", title: "10–60+ Min Substance-First Depth", body: "Zero clickbait padding or slowed narration — real SEC filings, NASA/NTSB telemetry, peer-reviewed studies, and full 5-act stories." },
        { icon: "⚡", title: "Paired 4K Shorts + Binge Mega-Cuts", body: "Short on time? Sample any episode via its 4K Short, or binge 40-minute 5-episode Mega-Movies and 1-hour weekend music sets." },
      ],
    },
    zh: {
      nav_universes: "內容宇宙",
      nu_tabs_aria: "內容宇宙分類",
      nu_explore_all: "瀏覽全部頻道 ↓",
      nu_match_cta: "✨ 10 秒找頻道",
      nu_filter_dir: "在目錄篩選 ↓",
      nu_minisite_cta: "專屬專頁 →",
      nu_loading: "載入內容宇宙中…",
      nu_error: "暫時無法載入內容宇宙，請於下方重試。",
      nu_empty: "此內容宇宙尚無活躍頻道。",
      nav_matcher: "10秒找頻道",
      nav_popular: "熱門排行",
      nav_channels: "頻道矩陣",
      nav_screening: "4K 放映室",
      nav_dispatch: "週日精選簡報",
      nav_schedule: "每週更新表",
      nav_craft: "製作標準",
      nav_cta: "前往 YouTube 訂閱",
      nav_signup: "免費訂閱簡報",
      float_title: "週日 4K 精選簡報",
      float_sub: "每週免費 4K 新片與試算工具",
      float_cta: "免費訂閱 →",
      float_aria_bar: "免費訂閱週日 4K 精選簡報",
      float_aria_close: "關閉訂閱提示列",
      hero_dispatch_kicker: "免費週日 4K 精選簡報 · 每週僅 1 封",
      hero_dispatch_tune: "自選關注主題 ↓",
      hero_dispatch_placeholder: "輸入信箱，每週日收 4K 新片與免費試算更新…",
      dispatch_btn: "免費訂閱 →",
      dispatch_tag: "📬 免費週日 4K 精選簡報",
      dispatch_title: "不錯過任何 4K 首播、大電影與免費試算工具更新。",
      dispatch_perk_1: "✓ 每週日僅寄送 1 封",
      dispatch_perk_2: "✓ 立即寄送歡迎信 + 全系列免費互動工具",
      dispatch_perk_3: "✓ 雙語繁中 / EN · 一鍵退訂",
      dispatch_chips_label: "自選您最關注的 4K 內容宇宙（可多選）：",
      chip_all: "✨ 全部宇宙",
      chip_cinema: "🎬 4K 電影",
      chip_finance: "📊 財經算帳",
      chip_tech: "🚀 科技與 AI",
      chip_science: "🔬 科學懸案",
      chip_music: "🎵 4K 音樂",
      chip_travel: "🌍 世界旅拍",
      dispatch_placeholder: "輸入您的電子信箱…",
      dispatch_submit: "免費訂閱週日 4K 簡報 →",
      dispatch_fineprint: "由 hello@dsaieee.com 寄送 · 零垃圾信、絕不販售個資 · 隨時一鍵取消訂閱。",
      sponsors_brief_badge: "免費每週 4K 精選簡報 + 計算器更新包",
      sponsors_brief_title: "訂閱每週研究筆記、4K 大電影上線與互動計算器更新",
      sponsors_brief_btn: "免費訂閱週日簡報 →",
      pop_tag: "🔥 即時熱門排行",
      pop_title: "最受歡迎頻道 & 人氣 4K 精選",
      pop_sub: "依據 YouTube 即時觀看與互動數據自動排序，帶你一秒入坑觀眾最愛的 4K 頻道與代表作。",
      pop_tab_channels: "人氣頻道榜",
      pop_tab_videos: "熱門 4K 長片",
      pop_tab_shorts: "人氣 4K 短片",
      pop_top_pick: "代表作：",
      hero_eyebrow: "YouTube 100% 免費觀看 · 真 4K UHD · 每日持續更新",
      hero_title: "原創 4K 科幻仙俠電影、華爾街算帳、硬核科技、旅拍與原創音樂矩陣。",
      hero_lead: "告別演算法標題黨。一站探索全部免費真 4K YouTube 頻道：10–60 分鐘深度財報解剖、五幕式科幻與仙俠大電影、世界旅拍紀實，以及固定歌手原創港風粵語、國風與深夜英文音樂。",
      hero_cta_match: "✨ 10 秒匹配你的專屬頻道",
      hero_cta_browse: "瀏覽全部頻道 ↓",
      matcher_tag: "互動頻道推薦",
      matcher_title: "今晚想看點什麼？",
      matcher_sub: "點選感興趣的主題與語言，立即為你推薦最適合訂閱的 4K YouTube 頻道。",
      lang_all: "全部語言",
      dir_tag: "全矩陣頻道導覽",
      dir_sub: "依內容宇宙分類導覽。點擊任一頻道即可預覽即時同步的完整 4K 片庫，或一鍵前往 YouTube 訂閱。",
      screen_tag: "線上 4K 放映室",
      screen_title: "最新 4K 首播、合輯大電影與短片",
      screen_sub: "直接在站內預覽最新 4K 影片，喜歡即可一鍵跳轉頻道訂閱追更。",
      tab_latest: "最新正片",
      tab_mega: "大電影 & 1小時歌單",
      tab_shorts: "4K 豎屏短片",
      sched_tag: "天天有新片",
      sched_title: "每週全球更新行事曆",
      sched_sub: "週一至週日天天都有 4K 深度長片、電影或 1 小時金曲更新，訂閱並開啟小鈴鐺不錯過任何首播。",
      craft_tag: "為什麼值得訂閱",
      craft_title: "全矩陣 4K 工作室標準",
      craft_sub: "每一個頻道都堅持高資訊密度、電影級視聽標準與零注水承諾。",
      cta_tag: "加入觀眾社群",
      cta_title: "準備好升級你的 YouTube 首頁了嗎？",
      cta_sub: "無論是財經、科技、懸案、4K 電影還是華語音樂，全部免費訂閱，未來新頻道也將持續自動上線。",
      cta_btn_pick: "挑選頻道訂閱 ↑",
      cta_btn_quiz: "10 秒頻道匹配",
      back_top: "回到頂部 ↑",
      watch_on_yt: "在 YouTube 觀看 ↗",
      sub_channel: "▶ 前往 YouTube 訂閱",
      browse_catalog: "完整片庫",
      watch_sample: "▶ 試看精選",
      all_universes: "全部宇宙",
      latest_label: "最新上線：",
      no_results: "找不到符合條件的頻道，請嘗試清空搜尋框。",
      stat_channels: "活躍 4K 頻道",
      stat_releases: "公開 4K 影片與短片",
      stat_universes: "大內容宇宙",
      stat_languages: "種語言 (英/中/粵)",
      days: ["週一", "週二", "週三", "週四", "週五", "週六", "週日"],
      today_lbl: "今天",
      craft_items: [
        { icon: "🎥", title: "真 4K UHD 母帶製作", body: "從 16:9 長片、電影合輯到 9:16 豎屏短片，全線真 4K 超高清輸出，電視大螢幕與手機皆清晰銳利。" },
        { icon: "🎚️", title: "廣播級 -14 LUFS 音效與零漂移字幕", body: "統一廣播響度標準與精準對齊繁/簡/英多語 .SRT 字幕，長時間觀看耳朵也輕鬆舒適。" },
        { icon: "📐", title: "10–60+ 分鐘硬核乾貨零注水", body: "拒絕拖時長與空洞口水，直擊 SEC 財報、NASA/NTSB 檔案、臨床論文與完整五幕式電影劇情。" },
        { icon: "⚡", title: "長短片聯動 + 電影合輯連播", body: "通勤先看 4K 短片精華，週末暢看 40 分鐘五集仙俠大電影與 1 小時無間斷粵語/國風金曲。" },
      ],
    },
  };

  function t(key) {
    return (I18N[state.lang] && I18N[state.lang][key]) || I18N.en[key] || key;
  }

  function esc(val) {
    return String(val == null ? "" : val).replace(/[&<>"']/g, (c) => (
      { "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]
    ));
  }

  function safeHref(url) {
    const s = String(url == null ? "" : url).trim();
    return /^https?:\/\//i.test(s) ? esc(s) : "#";
  }

  function safeHexColor(val, fallback) {
    const s = String(val == null ? "" : val).trim();
    return /^#[0-9a-f]{6}$/i.test(s) ? s : (fallback || "#38bdf8");
  }

  function safeHttpsRaw(url) {
    const s = String(url == null ? "" : url).trim();
    if (!s || /[\u0000-\u001f\u007f\s\\]/.test(s) || /^https:\/\/[^/?#]*@/i.test(s)) return "";
    try {
      const u = new URL(s);
      if (u.protocol !== "https:" || u.username || u.password) return "";
      const host = String(u.hostname || "").toLowerCase().replace(/\.$/, "");
      if (!host || !host.includes(".")) return "";
      if (host === "localhost" || host.endsWith(".localhost") || host.endsWith(".local") || host.endsWith(".internal")) return "";
      if (/^\d+(?:\.\d+){3}$/.test(host) || host.includes(":")) return "";
      const labels = host.split(".");
      if (labels.length < 2 || labels.some((l) => !l || l.startsWith("-") || l.endsWith("-") || !/^[a-z0-9-]+$/.test(l))) return "";
      return u.href;
    } catch (_) {}
    return "";
  }

  function companionSiteMeta(ch) {
    const url = safeHttpsRaw(ch && ch.website_url);
    if (!url) return null;
    let fallbackHost = "Official Website";
    try {
      fallbackHost = new URL(url).hostname.replace(/^www\./i, "") || fallbackHost;
    } catch (_) {}
    const lblEn = String((ch && ch.website_label_en) || "").trim();
    const lblZh = String((ch && ch.website_label_zh) || "").trim();
    const label = state.lang === "zh"
      ? (lblZh || lblEn || fallbackHost)
      : (lblEn || lblZh || fallbackHost);
    return { url, label };
  }

  function ytThumbTag(video, alt, opts) {
    const src = safeHref(video.thumb);
    const fb = safeHref(video.thumb_fallback || video.thumb);
    const eager = Boolean(opts && opts.eager);
    const loadAttrs = eager ? 'fetchpriority="high" decoding="sync"' : 'loading="lazy" decoding="async"';
    return `<img src="${src}" data-fb="${fb}" alt="${esc(alt)}" ${loadAttrs} />`;
  }

  document.addEventListener("error", (ev) => {
    const img = ev && ev.target;
    if (!img || img.tagName !== "IMG") return;
    const fb = img.getAttribute("data-fb");
    if (!fb || fb === "#" || img.dataset.fbDone === "1") return;
    img.dataset.fbDone = "1";
    if (img.getAttribute("src") !== fb) img.setAttribute("src", fb);
  }, true);

  function applyStaticI18n() {
    document.documentElement.lang = state.lang === "zh" ? "zh-Hant" : "en";
    try {
      window.dispatchEvent(new CustomEvent("orbital:langchange", { detail: { lang: document.documentElement.lang } }));
    } catch (_) {}
    document.querySelectorAll("[data-i18n]").forEach((el) => {
      const k = el.getAttribute("data-i18n");
      if (k && I18N[state.lang] && I18N[state.lang][k]) {
        el.textContent = t(k);
      }
    });
    document.querySelectorAll("[data-i18n-placeholder]").forEach((el) => {
      const k = el.getAttribute("data-i18n-placeholder");
      if (k && I18N[state.lang] && I18N[state.lang][k]) {
        el.setAttribute("placeholder", t(k));
      }
    });
    document.querySelectorAll("[data-i18n-aria]").forEach((el) => {
      const k = el.getAttribute("data-i18n-aria");
      if (k && I18N[state.lang] && I18N[state.lang][k]) {
        el.setAttribute("aria-label", t(k));
      }
    });
    const net = (state.data && state.data.network) || {};
    document.getElementById("brand-name").textContent = state.lang === "zh" ? (net.brand_zh || net.brand_en || "星嶼 4K 影音矩陣") : (net.brand_en || "ORBITAL 4K NETWORK");
    document.getElementById("footer-brand").textContent = document.getElementById("brand-name").textContent;
    document.getElementById("hero-eyebrow").textContent = t("hero_eyebrow");
    document.getElementById("hero-title").textContent = t("hero_title");
    document.getElementById("hero-lead").textContent = t("hero_lead");
    document.getElementById("lang-toggle").textContent = state.lang === "zh" ? "EN" : "中文";
    const cnt = state.data && Array.isArray(state.data.channels) ? state.data.channels.length : 0;
    const totalRel = Number((state.data && state.data.stats && state.data.stats.total_public_releases) || 0);
    document.getElementById("dir-title").textContent = state.lang === "zh"
      ? `探索全部 ${cnt} 個活躍 4K YouTube 頻道`
      : `Explore All ${cnt} Active 4K YouTube Channels`;
    const dispSub = document.querySelector("[data-i18n='dispatch_sub']");
    if (dispSub) {
      dispSub.textContent = state.lang === "zh"
        ? (cnt > 0
          ? `每個週日上午依您勾選的宇宙精選寄送——匯整當週必看真 4K 長片、配對短片與免費互動試算工具，橫跨全部 ${cnt} 個活躍頻道。`
          : "每個週日上午依您勾選的宇宙精選寄送——匯整當週必看真 4K 長片、配對短片與免費互動試算工具。")
        : (cnt > 0
          ? `One clean Sunday morning roundup tailored to the universes you pick — highlighting the week’s top True 4K drops, paired Shorts, and updated interactive calculators across all ${cnt} active channels.`
          : "One clean Sunday morning roundup tailored to the universes you pick — highlighting the week’s top True 4K drops, paired Shorts, and updated interactive calculators across all active channels.");
    }
    const briefDesc = document.getElementById("briefing-signup-desc");
    if (briefDesc) {
      briefDesc.textContent = state.lang === "zh"
        ? (cnt > 0
          ? `零垃圾信——每週日一封精選簡報，整理最新 4K 節目、SEC 財報檔案與免費互動計算器更新，涵蓋全部 ${cnt} 個活躍頻道。`
          : "零垃圾信——每週日一封精選簡報，整理最新 4K 節目、SEC 財報檔案與免費互動計算器更新。")
        : (cnt > 0
          ? `Zero spam — one concise Sunday dispatch covering new 4K episodes, SEC filing sheets, and interactive calculator updates across all ${cnt} active channels.`
          : "Zero spam — one concise Sunday dispatch covering new 4K episodes, SEC filing sheets, and interactive calculator updates across all active channels.");
    }
    document.querySelectorAll("[data-live-count='channels']").forEach((node) => {
      if (cnt > 0) node.textContent = state.lang === "zh" ? `${cnt} 個活躍` : `${cnt} active`;
    });
  }

  function renderStatsAndHero() {
    const d = state.data;
    const s = d.stats || {};
    document.getElementById("stats-bar").innerHTML = `
      <div class="stat-pill"><strong>${Number(s.active_channels != null ? s.active_channels : 0)}</strong><span>${esc(t("stat_channels"))}</span></div>
      <div class="stat-pill"><strong>${Number(s.total_public_releases != null ? s.total_public_releases : 0)}+</strong><span>${esc(t("stat_releases"))}</span></div>
      <div class="stat-pill"><strong>${Number(s.universes != null ? s.universes : 0)}</strong><span>${esc(t("stat_universes"))}</span></div>
      <div class="stat-pill"><strong>${(s.languages || []).length || 3}</strong><span>${esc(t("stat_languages"))}</span></div>
    `;

    const featSlug = (d.network && d.network.hero_featured_channel) || "";
    const featCh = d.channels.find((c) => c.slug === featSlug && c.hero_video) || d.channels.find((c) => c.hero_video) || d.channels[0];
    const heroBox = document.getElementById("hero-feature");
    if (!featCh || !featCh.hero_video) {
      heroBox.innerHTML = "";
      return;
    }
    const hv = featCh.hero_video;
    heroBox.innerHTML = `
      <div class="hero-poster" data-open-video="${esc(hv.id)}" data-ch-slug="${esc(featCh.slug)}">
        ${ytThumbTag(hv, hv.title, { eager: true })}
        <div class="play-fab" aria-hidden="true">▶</div>
      </div>
      <div class="hero-feature-body">
        <div class="hero-feature-meta">
          <span class="pill" style="border-color:${esc(featCh.accent)};color:${esc(featCh.accent)};">${esc(featCh.handle)}</span>
          <span style="color:#94a3b8;">${esc(hv.badge || "Featured 4K Premiere")} ${hv.duration ? "· " + esc(hv.duration) : ""}</span>
        </div>
        <h3 class="hero-feature-title">${esc(hv.title)}</h3>
        <div class="hero-feature-actions">
          <button class="btn btn-primary btn-sm" type="button" data-open-video="${esc(hv.id)}" data-ch-slug="${esc(featCh.slug)}">${esc(t("watch_sample"))}</button>
          <a class="btn btn-yt btn-sm" href="${safeHref(featCh.youtube_url)}" target="_blank" rel="noopener noreferrer">${esc(t("sub_channel"))}</a>
        </div>
      </div>
    `;
  }

  function renderMatcher() {
    const d = state.data;
    if (!d) return;
    const pillsEl = document.getElementById("matcher-interest-pills");
    pillsEl.innerHTML = (d.universes || []).map((u) => {
      const on = state.matcherUniverses.has(u.id);
      const lbl = state.lang === "zh" ? u.name_zh : u.name_en;
      return `<button class="chip ${on ? "active" : ""}" data-mu="${esc(u.id)}" type="button">${esc(u.icon)} ${esc(lbl)}</button>`;
    }).join("");

    document.querySelectorAll("#matcher-lang-pills .chip").forEach((b) => {
      b.classList.toggle("active", b.getAttribute("data-lang") === state.matcherLang);
    });

    const matches = (d.channels || []).filter((ch) => {
      const uOk = state.matcherUniverses.size === 0 || state.matcherUniverses.has(ch.universe);
      const lOk = state.matcherLang === "ALL" || ch.language === state.matcherLang;
      return uOk && lOk;
    });
    const ranked = (matches.length ? matches : d.channels).slice(0, 3);
    document.getElementById("matcher-results").innerHTML = ranked.map((ch) => {
      const pitch = state.lang === "zh" ? ch.pitch_zh : ch.pitch_en;
      const langLbl = state.lang === "zh" ? ch.language_label_zh : ch.language_label_en;
      const sampleId = ch.hero_video ? ch.hero_video.id : "";
      return `
        <div class="match-card" data-ch-handle="${esc(ch.handle)}" style="--ch-accent:${safeHexColor(ch.accent)};">
          <div class="match-top">
            <a class="match-handle" href="${safeHref(ch.youtube_url)}" target="_blank" rel="noopener noreferrer" style="color:${safeHexColor(ch.accent)};">${esc(ch.handle)}</a>
            <span class="pill">${esc(langLbl)}</span>
          </div>
          <div style="font-size:12.5px;color:#94a3b8;font-weight:600;">${esc(ch.name)}</div>
          <p class="match-pitch">${esc(pitch)}</p>
          <div class="match-actions">
            ${sampleId ? `<button class="btn btn-ghost btn-sm" type="button" data-open-video="${esc(sampleId)}" data-ch-slug="${esc(ch.slug)}">${esc(t("watch_sample"))}</button>` : ""}
            <a class="btn btn-yt btn-sm" href="${safeHref(ch.youtube_url)}" target="_blank" rel="noopener noreferrer">${esc(t("sub_channel"))}</a>
          </div>
        </div>
      `;
    }).join("");
  }

  function safeRawUrl(u) {
    const s = String(u == null ? "" : u).trim();
    return /^https?:\/\//i.test(s) ? s : "#";
  }

  function fmtCompact(n) {
    const v = Number(n || 0);
    if (!Number.isFinite(v) || v < 0) return "0";
    if (v >= 999950) return `${(v / 1000000).toFixed(1).replace(/\.0$/, "")}M`;
    if (v >= 1000) return `${(v / 1000).toFixed(1).replace(/\.0$/, "")}K`;
    return String(Math.round(v));
  }

  function popularityBadge(rank, views, subs, isChannel) {
    const zh = state.lang === "zh";
    const v = Number(views || 0);
    const s = Number(subs || 0);
    if (isChannel) {
      if (v >= 100 && s >= 50) return zh ? `${fmtCompact(v)} 觀看 · ${fmtCompact(s)} 訂閱` : `${fmtCompact(v)} views · ${fmtCompact(s)} subs`;
      if (v >= 100) return zh ? `${fmtCompact(v)} 總觀看` : `${fmtCompact(v)} views`;
      if (s >= 50) return zh ? `${fmtCompact(s)} 訂閱` : `${fmtCompact(s)} subs`;
    } else if (v >= 100) {
      return zh ? `${fmtCompact(v)} 觀看` : `${fmtCompact(v)} views`;
    }
    const labelsEn = ["🔥 #1 Trending", "⭐ Top Watched", "⚡ Fan Favorite", "🎬 Staff Pick", "✨ Rising Hit", "🎥 Viewer Pick"];
    const labelsZh = ["🔥 熱門第 1 名", "⭐ 觀眾最愛", "⚡ 高人氣精選", "🎬 編輯推薦", "✨ 強勢上升", "🎥 口碑精選"];
    const arr = zh ? labelsZh : labelsEn;
    return arr[(Math.max(1, Number(rank || 1)) - 1) % arr.length];
  }

  function renderPopular() {
    const d = state.data;
    const sec = document.getElementById("popular");
    const grid = document.getElementById("popular-grid");
    if (!d || !sec || !grid) return;
    const popChs = d.popular_channels || [];
    const popVids = d.popular_videos || [];
    const popShs = d.popular_shorts || [];
    if (!popChs.length && !popVids.length && !popShs.length) {
      sec.hidden = true;
      return;
    }
    sec.hidden = false;
    const tabMap = { channels: popChs, videos: popVids, shorts: popShs };
    if (!(tabMap[state.popularTab] || []).length) {
      state.popularTab = popChs.length ? "channels" : (popVids.length ? "videos" : "shorts");
    }
    document.querySelectorAll("#popular-tabs .tab-btn").forEach((b) => {
      const k = b.getAttribute("data-pop");
      b.hidden = !(tabMap[k] || []).length;
      b.classList.toggle("active", k === state.popularTab);
    });
    grid.classList.remove("videos-mode", "shorts-mode");

    if (state.popularTab === "videos") {
      grid.classList.add("videos-mode");
      if (!popVids.length) {
        grid.innerHTML = `<p style="color:#94a3b8;grid-column:1/-1;">${esc(t("no_results"))}</p>`;
        return;
      }
      grid.innerHTML = popVids.map((v, i) => {
        const rk = Number(v.rank || i + 1);
        const rkCls = rk <= 3 ? `rank-${rk}` : "rank-other";
        const metric = popularityBadge(rk, v.views, 0, false);
        return `
          <article class="vid-card" data-open-video="${esc(v.id)}" data-ch-slug="${esc(v.channel_slug)}">
            <div class="vid-thumb">
              <span class="rank-badge ${rkCls}">#${rk}</span>
              ${ytThumbTag(v, v.title)}
              ${v.duration ? `<span class="vid-dur">${esc(v.duration)}</span>` : ""}
            </div>
            <div class="vid-info">
              <h3 class="vid-title">${esc(v.title)}</h3>
              <div class="vid-meta">
                <span style="color:${esc(v.channel_accent)};font-weight:700;">${esc(v.channel_handle)}</span>
                <span class="pop-metric">${esc(metric)}</span>
              </div>
            </div>
          </article>
        `;
      }).join("");
      return;
    }

    if (state.popularTab === "shorts") {
      grid.classList.add("shorts-mode");
      if (!popShs.length) {
        grid.innerHTML = `<p style="color:#94a3b8;grid-column:1/-1;">${esc(t("no_results"))}</p>`;
        return;
      }
      grid.innerHTML = popShs.map((sh, i) => {
        const rk = Number(sh.rank || i + 1);
        const rkCls = rk <= 3 ? `rank-${rk}` : "rank-other";
        const metric = popularityBadge(rk, sh.views, 0, false);
        return `
          <article class="vid-card is-short" data-open-short="${esc(sh.id)}" data-ch-handle="${esc(sh.channel_handle)}" data-ch-name="${esc(sh.channel_name)}" data-ch-url="${esc(sh.channel_url)}" data-title="${esc(sh.parent_title)}">
            <div class="vid-thumb">
              <span class="rank-badge ${rkCls}">#${rk}</span>
              ${ytThumbTag({ thumb: sh.thumb, thumb_fallback: sh.thumb }, sh.parent_title)}
            </div>
            <div class="vid-info">
              <h3 class="vid-title">${esc(sh.parent_title)}</h3>
              <div class="vid-meta">
                <span style="color:${esc(sh.channel_accent)};font-weight:700;">${esc(sh.channel_handle)}</span>
                <span class="pop-metric">${esc(metric)}</span>
              </div>
            </div>
          </article>
        `;
      }).join("");
      return;
    }

    // Default tab: Top Channels
    grid.innerHTML = popChs.map((ch, i) => {
      const rk = Number(ch.rank || i + 1);
      const rkCls = rk <= 3 ? `rank-${rk}` : "rank-other";
      const tv = ch.top_video;
      const pitch = state.lang === "zh" ? ch.pitch_zh : ch.pitch_en;
      const metric = popularityBadge(rk, ch.channel_views, ch.subscribers, true);
      const openAttrs = tv
        ? (tv.kind === "short"
          ? `data-open-short="${esc(tv.id)}" data-ch-handle="${esc(ch.handle)}" data-ch-name="${esc(ch.name)}" data-ch-url="${esc(ch.youtube_url)}" data-title="${esc(tv.title)}"`
          : `data-open-video="${esc(tv.id)}" data-ch-slug="${esc(ch.slug)}"`)
        : "";
      return `
        <article class="pop-ch-card" data-ch-handle="${esc(ch.handle)}" style="--ch-accent:${safeHexColor(ch.accent)};">
          <div class="pop-ch-thumb" ${openAttrs}>
            <span class="rank-badge ${rkCls}">#${rk}</span>
            ${tv ? ytThumbTag(tv, tv.title) : ""}
          </div>
          <div class="pop-ch-body">
            <div class="pop-ch-top">
              <a class="ch-handle" href="${safeHref(ch.youtube_url)}" target="_blank" rel="noopener noreferrer" style="font-size:15.5px;">${esc(ch.handle)}</a>
              <span class="pop-metric">${esc(metric)}</span>
            </div>
            <div class="ch-name" style="font-size:12.5px;">${esc(ch.name)}</div>
            <p class="ch-pitch" style="font-size:12.5px;-webkit-line-clamp:2;display:-webkit-box;-webkit-box-orient:vertical;overflow:hidden;">${esc(pitch)}</p>
            ${tv ? `<div class="ch-latest">${esc(t("pop_top_pick"))} <button type="button" ${openAttrs}>${esc(tv.title)}</button></div>` : ""}
            <div class="ch-actions" style="margin-top:auto;">
              <button class="btn btn-ghost btn-sm" type="button" data-open-channel="${esc(ch.slug)}">${esc(t("browse_catalog"))} (${Number(ch.total_releases || 0)})</button>
              <a class="btn btn-yt btn-sm" href="${safeHref(ch.youtube_url)}" target="_blank" rel="noopener noreferrer">${esc(t("sub_channel"))}</a>
            </div>
          </div>
        </article>
      `;
    }).join("");
  }

  function renderDirectory() {
    const d = state.data;
    if (!d || !Array.isArray(d.channels)) return;
    const counts = { all: d.channels.length };
    d.channels.forEach((c) => { counts[c.universe] = (counts[c.universe] || 0) + 1; });

    const tabsEl = document.getElementById("universe-tabs");
    tabsEl.innerHTML = [
      `<button class="u-tab ${state.universe === "all" ? "active" : ""}" data-u="all" type="button">🌐 ${esc(t("all_universes"))} <span class="cnt">${counts.all}</span></button>`,
      ...(d.universes || []).map((u) => {
        const lbl = state.lang === "zh" ? u.name_zh : u.name_en;
        return `<button class="u-tab ${state.universe === u.id ? "active" : ""}" data-u="${esc(u.id)}" type="button">${esc(u.icon)} ${esc(lbl)} <span class="cnt">${counts[u.id] || 0}</span></button>`;
      }),
    ].join("");

    const q = state.search.trim().toLowerCase();
    const filtered = d.channels.filter((ch) => {
      if (state.universe !== "all" && ch.universe !== state.universe) return false;
      if (!q) return true;
      const hay = [
        ch.handle, ch.name, ch.pitch_en, ch.pitch_zh,
        ...(ch.tags || []),
        ...((ch.videos || []).slice(0, 6).map((v) => v.title)),
      ].join(" ").toLowerCase();
      return hay.includes(q);
    });

    const gridEl = document.getElementById("channels-grid");
    if (!filtered.length) {
      gridEl.innerHTML = `<p style="color:#94a3b8;grid-column:1/-1;">${esc(t("no_results"))}</p>`;
      return;
    }

    gridEl.innerHTML = filtered.map((ch) => {
      const hv = ch.hero_video;
      const pitch = state.lang === "zh" ? ch.pitch_zh : ch.pitch_en;
      const cad = state.lang === "zh" ? ch.cadence_zh : ch.cadence_en;
      const langLbl = state.lang === "zh" ? ch.language_label_zh : ch.language_label_en;
      return `
        <article class="ch-card" id="channel-${esc(ch.slug)}" data-ch-handle="${esc(ch.handle)}" style="--ch-accent:${safeHexColor(ch.accent)};">
          <div class="ch-thumb" ${hv ? `data-open-video="${esc(hv.id)}" data-ch-slug="${esc(ch.slug)}"` : ""}>
            ${hv ? ytThumbTag(hv, hv.title) : ""}
            <div class="ch-thumb-overlay">
              <div class="ch-thumb-top">
                <span class="pill">${esc(langLbl)}</span>
                <span class="pill">${Number(ch.total_releases || 0)} 4K</span>
              </div>
              ${hv ? `<span class="ch-play-mini">▶ ${esc(hv.duration || "4K Preview")}</span>` : ""}
            </div>
          </div>
          <div class="ch-body">
            <div class="ch-head">
              <div>
                <a class="ch-handle" href="${safeHref(ch.youtube_url)}" target="_blank" rel="noopener noreferrer">${esc(ch.handle)}</a>
                <div class="ch-name">${esc(ch.name)}</div>
              </div>
            </div>
            <p class="ch-pitch">${esc(pitch)}</p>
            <div class="ch-cadence">🗓 ${esc(cad)}</div>
            <div class="ch-tags">${(ch.tags || []).map((tg) => `<span class="tag">${esc(tg)}</span>`).join("")}</div>
            ${hv ? `<div class="ch-latest">${esc(t("latest_label"))}<button type="button" data-open-video="${esc(hv.id)}" data-ch-slug="${esc(ch.slug)}">${esc(hv.title)}</button></div>` : ""}
            ${renderStreamingLinksHtml(ch)}
            <div class="ch-actions">
              <button class="btn btn-ghost btn-sm" type="button" data-open-channel="${esc(ch.slug)}">${esc(t("browse_catalog"))} (${Number((ch.videos || []).length || ch.total_releases || 0)})</button>
              <a class="btn btn-yt btn-sm" href="${safeHref(ch.youtube_url)}" target="_blank" rel="noopener noreferrer">${esc(t("sub_channel"))}</a>
            </div>
          </div>
        </article>
      `;
    }).join("");
  }

  function renderScreeningRoom() {
    const d = state.data;
    if (!d) return;
    const gridEl = document.getElementById("screening-grid");
    document.querySelectorAll("#screening-tabs .tab-btn").forEach((b) => {
      b.classList.toggle("active", b.getAttribute("data-kind") === state.screeningKind);
    });

    if (state.screeningKind === "shorts") {
      gridEl.classList.add("shorts-mode");
      gridEl.innerHTML = (d.featured_shorts || []).slice(0, 12).map((sh) => `
        <article class="vid-card is-short" data-open-short="${esc(sh.id)}" data-ch-handle="${esc(sh.channel_handle)}" data-ch-name="${esc(sh.channel_name)}" data-ch-url="${esc(sh.channel_url)}" data-title="${esc(sh.parent_title)}">
          <div class="vid-thumb">
            ${ytThumbTag({ thumb: sh.thumb, thumb_fallback: sh.thumb }, sh.parent_title)}
            <span class="vid-badge">4K Short</span>
          </div>
          <div class="vid-info">
            <h3 class="vid-title">${esc(sh.parent_title)}</h3>
            <div class="vid-meta">
              <span style="color:${esc(sh.channel_accent)};font-weight:700;">${esc(sh.channel_handle)}</span>
              <span>${esc(sh.date)}</span>
            </div>
          </div>
        </article>
      `).join("");
      return;
    }

    gridEl.classList.remove("shorts-mode");
    let srcList = d.featured_videos || [];
    if (state.screeningKind === "mega") {
      if (Array.isArray(d.featured_megas) && d.featured_megas.length > 0) {
        srcList = d.featured_megas;
      } else {
        const agg = [];
        for (const ch of d.channels || []) {
          for (const v of ch.videos || []) {
            if (v.kind === "mega") {
              agg.push({
                ...v,
                channel_slug: ch.slug,
                channel_handle: ch.handle,
                channel_name: ch.name,
                channel_url: ch.youtube_url,
                channel_accent: ch.accent,
                universe: ch.universe,
                language: ch.language,
              });
            }
          }
        }
        srcList = agg.sort((a, b) => String(b.date || "").localeCompare(String(a.date || "")));
      }
    }
    if (!srcList.length) {
      gridEl.innerHTML = `<p style="color:#94a3b8;padding:24px 0;">${state.lang === "zh" ? "目前尚無合輯影片，將於最新大電影發布後自動同步。" : "No Mega-Movies or 1-Hr mixes queued yet — synced automatically on release."}</p>`;
      return;
    }
    gridEl.innerHTML = srcList.slice(0, 12).map((v) => `
      <article class="vid-card" data-open-video="${esc(v.id)}" data-ch-slug="${esc(v.channel_slug)}">
        <div class="vid-thumb">
          ${ytThumbTag(v, v.title)}
          ${v.badge ? `<span class="vid-badge">${esc(v.badge)}</span>` : ""}
          ${v.duration ? `<span class="vid-dur">${esc(v.duration)}</span>` : ""}
        </div>
        <div class="vid-info">
          <h3 class="vid-title">${esc(v.title)}</h3>
          <div class="vid-meta">
            <span style="color:${esc(v.channel_accent)};font-weight:700;">${esc(v.channel_handle)}</span>
            <span>${esc(v.date)}</span>
          </div>
        </div>
      </article>
    `).join("");
  }

  function getChicagoDayOfWeek() {
    try {
      const wd = new Intl.DateTimeFormat("en-US", {
        timeZone: "America/Chicago",
        weekday: "short",
      }).format(new Date());
      const map = { Mon: 1, Tue: 2, Wed: 3, Thu: 4, Fri: 5, Sat: 6, Sun: 7 };
      if (map[wd]) return map[wd];
    } catch (_) {
      // Fallback to local clock if Intl timeZone is unsupported
    }
    const jsDay = new Date().getDay();
    return jsDay === 0 ? 7 : jsDay;
  }

  function renderSchedule() {
    const d = state.data;
    if (!d) return;
    const todayDow = getChicagoDayOfWeek(); // 1=Mon..7=Sun in America/Chicago (matches channel drop schedule)
    const dayNames = t("days");
    document.getElementById("week-grid").innerHTML = [1, 2, 3, 4, 5, 6, 7].map((dow, i) => {
      const slots = (d.channels || []).filter((ch) => (ch.schedule_dows || []).includes(dow));
      const isToday = dow === todayDow;
      return `
        <div class="day-col ${isToday ? "today" : ""}">
          <div class="day-title">
            <span>${esc(dayNames[i])}</span>
            ${isToday ? `<span style="color:#38bdf8;font-size:10.5px;">${esc(t("today_lbl"))}</span>` : `<span style="color:#64748b;font-size:11px;">${slots.length}</span>`}
          </div>
          ${slots.map((ch) => `
            <a class="day-slot" style="--ch-accent:${safeHexColor(ch.accent)};" href="${safeHref(ch.youtube_url)}" target="_blank" rel="noopener noreferrer">
              <strong style="color:${safeHexColor(ch.accent)};">${esc(ch.handle)}</strong>
              <span>${esc(ch.schedule_time_cst)}</span>
            </a>
          `).join("")}
        </div>
      `;
    }).join("");
  }

  function renderCraft() {
    const items = t("craft_items");
    document.getElementById("craft-grid").innerHTML = items.map((it) => `
      <div class="craft-card">
        <div class="craft-icon">${esc(it.icon)}</div>
        <h3>${esc(it.title)}</h3>
        <p>${esc(it.body)}</p>
      </div>
    `).join("");
  }

  function openVideoModal(videoId, chSlug, fallbackMeta) {
    if (!state.data) return;
    const fbHandle = String((fallbackMeta && fallbackMeta.handle) || "").trim().toLowerCase();
    const ch = chSlug
      ? (state.data.channels || []).find((c) => c.slug === chSlug)
      : (fbHandle ? (state.data.channels || []).find((c) => String(c.handle || "").trim().toLowerCase() === fbHandle) : null);
    const vid =
      (ch && (ch.videos || []).find((v) => v.id === videoId)) ||
      (state.data.popular_videos || []).find((v) => v.id === videoId) ||
      (state.data.featured_videos || []).find((v) => v.id === videoId) ||
      (state.data.popular_channels || []).map((c) => c.top_video).find((v) => v && v.id === videoId) ||
      null;
    const isShort = Boolean((vid && vid.kind === "short") || (fallbackMeta && fallbackMeta.isShort));
    const title = (vid && vid.title) || (fallbackMeta && fallbackMeta.title) || "4K Premiere";
    const handle = (ch && ch.handle) || (fallbackMeta && fallbackMeta.handle) || "";
    const chName = (ch && ch.name) || (fallbackMeta && fallbackMeta.name) || "";
    const chUrl = (ch && ch.youtube_url) || (fallbackMeta && fallbackMeta.url) || "https://www.youtube.com";
    const encId = encodeURIComponent(videoId);
    const ytWatch = (vid && vid.url) || (isShort ? `https://youtube.com/shorts/${encId}` : `https://youtu.be/${encId}`);

    document.getElementById("modal-badge").textContent = (vid && vid.badge) || (isShort ? "4K YouTube Short" : "4K Video");
    document.getElementById("modal-title").textContent = title;
    document.getElementById("modal-ch-name").textContent = chName;
    document.getElementById("modal-ch-handle").textContent = handle;
    document.getElementById("modal-watch-yt").href = safeRawUrl(ytWatch);
    document.getElementById("modal-sub-yt").href = safeRawUrl(chUrl);
    document.getElementById("modal-player").innerHTML = `
      <iframe
        src="https://www.youtube-nocookie.com/embed/${encodeURIComponent(videoId)}?autoplay=1&rel=0"
        title="${esc(title)}"
        allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
        allowfullscreen
      ></iframe>
    `;
    const shortsEl = document.getElementById("modal-shorts");
    const shList = (vid && vid.shorts) || [];
    const sibChs = ch
      ? (state.data.channels || []).filter((c) => c.slug !== ch.slug && c.universe === ch.universe).slice(0, 2)
      : [];
    const shHtml = shList.map((s) => `<a class="btn btn-ghost btn-sm" href="${safeHref(s.url)}" target="_blank" rel="noopener noreferrer">📱 ${esc(s.label)} ↗</a>`);
    if (ch && ch.slug) {
      const safeSlug = String(ch.slug).replace(/[^a-z0-9_-]/gi, "");
      if (safeSlug) {
        shHtml.push(`<a class="btn btn-ghost btn-sm" href="./channels/${safeSlug}/">🛠️ ${esc(state.lang === "zh" ? "頻道專頁與工具" : "Channel Hub & Tool")} →</a>`);
      }
    }
    if (ch && ch.youtube_url) {
      const plUrl = ch.youtube_url.replace(/\/$/, "") + "/playlists";
      shHtml.push(`<a class="btn btn-ghost btn-sm" href="${safeHref(plUrl)}" target="_blank" rel="noopener noreferrer">📺 ${esc(state.lang === "zh" ? "完整播放清單" : "Full Playlists")} ↗</a>`);
    }
    const siteMeta = companionSiteMeta(ch);
    if (siteMeta) {
      shHtml.push(`<a class="btn btn-ghost btn-sm" href="${esc(siteMeta.url)}" target="_blank" rel="noopener noreferrer">🌐 ${esc(siteMeta.label)} ↗</a>`);
    }
    sibChs.forEach((sc) => {
      shHtml.push(`<a class="btn btn-ghost btn-sm" href="${safeHref(sc.youtube_url)}" target="_blank" rel="noopener noreferrer">▶ ${esc(state.lang === "zh" ? "推薦續看" : "Watch Next")}: ${esc(sc.handle)} ↗</a>`);
    });
    shortsEl.innerHTML = shHtml.join("");

    const modal = document.getElementById("video-modal");
    modal.classList.toggle("modal-short", isShort);
    modal.hidden = false;
    modal.setAttribute("aria-hidden", "false");
    if (window.dsaieeeAnalytics) {
      window.dsaieeeAnalytics.track("screening_play", {
        video_id: videoId,
        channel_handle: handle,
        is_short: isShort ? "true" : "false",
        ui_lang: state.lang,
      });
    }
  }

  function closeVideoModal() {
    const modal = document.getElementById("video-modal");
    modal.classList.remove("modal-short");
    modal.hidden = true;
    modal.setAttribute("aria-hidden", "true");
    document.getElementById("modal-player").innerHTML = "";
  }

  function buildChannelExtraLinksHtml(ch) {
    const pills = [];
    const safeSlug = ch && ch.slug ? String(ch.slug).replace(/[^a-z0-9_-]/gi, "") : "";
    if (safeSlug) {
      const vanityRaw = safeHttpsRaw(ch && ch.vanity_url);
      let vanityHost = "";
      if (vanityRaw) {
        try { vanityHost = new URL(vanityRaw).hostname.replace(/^www\./i, ""); } catch (_) {}
      }
      const hubLbl = state.lang === "zh"
        ? (vanityHost ? `專頁與工具 (${vanityHost})` : "頻道專頁與互動工具")
        : (vanityHost ? `Hub & Tool (${vanityHost})` : "Channel Hub & Tool");
      pills.push(`<a class="btn-stream btn-stream-hub" href="./channels/${safeSlug}/">🛠️ ${esc(hubLbl)} →</a>`);
    }
    const siteMeta = companionSiteMeta(ch);
    if (siteMeta) {
      pills.push(`<a class="btn-stream btn-stream-site" href="${esc(siteMeta.url)}" target="_blank" rel="noopener noreferrer">🌐 ${esc(siteMeta.label)} ↗</a>`);
    }
    const links = (ch && Array.isArray(ch.streaming_links) ? ch.streaming_links : []).filter((lk) => lk && lk.url);
    links.forEach((lk) => {
      const lbl = state.lang === "zh" ? (lk.label_zh || lk.label_en || "串流收聽") : (lk.label_en || lk.label_zh || "Stream");
      const icon = lk.kind === "apple_music" ? "🎵" : (lk.kind === "spotify" ? "🟢" : "🎧");
      const cls = lk.kind === "apple_music" ? "btn-stream btn-stream-apple" : (lk.kind === "spotify" ? "btn-stream btn-stream-spotify" : "btn-stream");
      pills.push(`<a class="${cls}" href="${safeHref(lk.url)}" target="_blank" rel="noopener noreferrer">${icon} ${esc(lbl)} ↗</a>`);
    });
    return pills.join("");
  }

  function renderStreamingLinksHtml(ch) {
    const inner = buildChannelExtraLinksHtml(ch);
    return inner ? `<div class="ch-streaming-links">${inner}</div>` : "";
  }

  function openChannelModal(slug) {
    const ch = (state.data.channels || []).find((c) => c.slug === slug);
    if (!ch) return;
    document.getElementById("ch-modal-badge").textContent = state.lang === "zh" ? ch.language_label_zh : ch.language_label_en;
    document.getElementById("ch-modal-title").textContent = `${ch.handle} · ${ch.name}`;
    document.getElementById("ch-modal-pitch").textContent = state.lang === "zh" ? ch.pitch_zh : ch.pitch_en;
    document.getElementById("ch-modal-meta").textContent = `${ch.long_count} 4K Features · ${ch.shorts_count} 4K Shorts · ${state.lang === "zh" ? ch.cadence_zh : ch.cadence_en}`;
    document.getElementById("ch-modal-sub").href = safeRawUrl(ch.youtube_url);
    const stBox = document.getElementById("ch-modal-streaming");
    if (stBox) {
      const extraHtml = buildChannelExtraLinksHtml(ch);
      if (extraHtml) {
        stBox.innerHTML = extraHtml;
        stBox.hidden = false;
      } else {
        stBox.innerHTML = "";
        stBox.hidden = true;
      }
    }
    document.getElementById("ch-modal-grid").innerHTML = (ch.videos || []).map((v) => `
      <article class="vid-card" data-open-video="${esc(v.id)}" data-ch-slug="${esc(ch.slug)}">
        <div class="vid-thumb">
          ${ytThumbTag(v, v.title)}
          ${v.badge ? `<span class="vid-badge">${esc(v.badge)}</span>` : ""}
          ${v.duration ? `<span class="vid-dur">${esc(v.duration)}</span>` : ""}
        </div>
        <div class="vid-info">
          <h3 class="vid-title">${esc(v.title)}</h3>
          <div class="vid-meta">
            <span>${esc(v.date)}</span>
            <span>${(v.shorts || []).length ? `📱 ${v.shorts.length} Shorts` : "4K"}</span>
          </div>
        </div>
      </article>
    `).join("");

    const modal = document.getElementById("channel-modal");
    modal.setAttribute("data-ch-handle", ch.handle || "");
    modal.hidden = false;
    modal.setAttribute("aria-hidden", "false");
    if (window.dsaieeeAnalytics) {
      window.dsaieeeAnalytics.track("channel_catalog_open", {
        channel_slug: ch.slug || "",
        channel_handle: ch.handle || "",
        ui_lang: state.lang,
      });
    }
  }

  function closeChannelModal() {
    const modal = document.getElementById("channel-modal");
    modal.hidden = true;
    modal.setAttribute("aria-hidden", "true");
  }

  function injectJsonLd(d) {
    const sameAsSet = new Set();
    (d.channels || []).forEach((c) => {
      if (c && c.youtube_url) sameAsSet.add(c.youtube_url);
      const w = safeHttpsRaw(c && c.website_url);
      if (w) sameAsSet.add(w);
    });
    const ld = {
      "@context": "https://schema.org",
      "@type": "Organization",
      name: (d.network && d.network.brand_en) || "ORBITAL 4K NETWORK",
      url: (d.network && d.network.domain) || window.location.origin,
      sameAs: Array.from(sameAsSet),
    };
    let sc = document.getElementById("orbital-jsonld");
    if (!sc) {
      sc = document.createElement("script");
      sc.id = "orbital-jsonld";
      sc.type = "application/ld+json";
      document.head.appendChild(sc);
    }
    sc.textContent = JSON.stringify(ld);
  }

  function renderTvPlaylists() {
    const box = document.getElementById("tv-playlist-links");
    const d = state.data;
    if (!box || !d || !Array.isArray(d.channels) || !d.channels.length) return;
    const iconByUniverse = { cinema: "🎬", music: "🎵", travel: "🌍", science: "🌌", tech: "🚀", finance: "📊" };
    const leanBack = d.channels.filter((ch) => {
      const u = String(ch.universe || "").toLowerCase();
      const slug = String(ch.slug || "").toLowerCase();
      const tags = (ch.tags || []).join(" ").toLowerCase();
      return u === "cinema" || u === "music" || u === "travel" || slug.includes("quiet") || tags.includes("sleep");
    });
    const list = leanBack.length ? leanBack : d.channels.slice(0, 6);
    const html = list.map((ch) => {
      const validUrl = safeHttpsRaw(ch && ch.youtube_url);
      if (!validUrl) return "";
      const baseUrl = validUrl.split(/[?#]/)[0].replace(/\/+$/, "");
      const icon = iconByUniverse[String(ch.universe || "").toLowerCase()] || "📺";
      const lbl = ch.name || ch.handle || ch.slug;
      return `<a class="btn btn-ghost btn-sm" href="${esc(baseUrl + "/playlists")}" target="_blank" rel="noopener noreferrer">${icon} ${esc(lbl)} ↗</a>`;
    }).filter(Boolean).join("");
    if (html) box.innerHTML = html;
  }

  function renderAllChannelToolsStrip() {
    const box = document.getElementById("all-channel-tools-strip");
    const d = state.data;
    if (!box || !d || !Array.isArray(d.channels) || !d.channels.length) return;
    const isZh = state.lang === "zh";
    const hdr = isZh
      ? `🛠️ 全部 ${d.channels.length} 個頻道專屬互動工具與短網址直達`
      : `🛠️ All ${d.channels.length} Channel Hubs, Free Tools & Short Domains`;
    const items = d.channels.map((ch) => {
      const safeSlug = String(ch.slug || "").replace(/[^a-z0-9_-]/gi, "");
      if (!safeSlug) return "";
      const vanityRaw = safeHttpsRaw(ch.vanity_url);
      let vHost = "";
      if (vanityRaw) {
        try { vHost = new URL(vanityRaw).hostname.replace(/^www\./i, ""); } catch (_) {}
      } else {
        const siteMeta = companionSiteMeta(ch);
        if (siteMeta) {
          try { vHost = new URL(siteMeta.url).hostname.replace(/^www\./i, ""); } catch (_) {}
        }
      }
      return `<a class="btn-stream btn-stream-hub" href="./channels/${safeSlug}/#tool" style="border-color:${safeHexColor(ch.accent)}55;"><span>${esc(ch.handle || ch.name)}</span>${vHost ? `<small style="opacity:0.8;">· ${esc(vHost)}</small>` : ""}</a>`;
    }).filter(Boolean).join("");
    if (items) {
      box.innerHTML = `<div class="all-tools-hdr">${esc(hdr)}</div><div class="all-tools-links">${items}</div>`;
      box.hidden = false;
    }
  }

  function _normId(val) {
    return String(val == null ? "" : val).trim().toLowerCase().replace(/[^a-z0-9_-]/g, "");
  }

  function _channelHostLabel(ch) {
    const vanityRaw = safeHttpsRaw(ch && ch.vanity_url);
    if (vanityRaw) {
      try { return new URL(vanityRaw).hostname.replace(/^www\./i, ""); } catch (_) {}
    }
    const siteMeta = companionSiteMeta(ch);
    if (siteMeta && siteMeta.url) {
      try { return new URL(siteMeta.url).hostname.replace(/^www\./i, ""); } catch (_) {}
    }
    return "";
  }

  let _nuLastTabsSig = "";
  let _nuCachedData = null;

  function _computeActiveUniversesModel() {
    const d = state.data;
    if (!d || !Array.isArray(d.universes) || !Array.isArray(d.channels)) return null;
    const byUniv = new Map();
    const seenSlugs = new Set();
    d.channels.forEach((ch) => {
      if (!ch || typeof ch !== "object") return;
      const safeSlug = _normId(ch.slug);
      const uid = _normId(ch.universe);
      if (!safeSlug || !uid || seenSlugs.has(safeSlug)) return;
      seenSlugs.add(safeSlug);
      if (!byUniv.has(uid)) byUniv.set(uid, []);
      byUniv.get(uid).push(Object.assign({}, ch, { _safeSlug: safeSlug }));
    });
    const seenUids = new Set();
    const activeUniverses = [];
    d.universes.forEach((u) => {
      if (!u || typeof u !== "object") return;
      const safeUid = _normId(u.id);
      if (!safeUid || seenUids.has(safeUid) || !(byUniv.get(safeUid) || []).length) return;
      seenUids.add(safeUid);
      activeUniverses.push(Object.assign({}, u, { _safeId: safeUid }));
    });
    const totalActiveChannels = activeUniverses.reduce((sum, u) => sum + (byUniv.get(u._safeId) || []).length, 0);
    return { activeUniverses, byUniv, totalActiveChannels };
  }

  function _scrollActiveNavTabIntoView() {
    const activeTab = document.querySelector("#nu-tabs .nu-tab[aria-selected='true']");
    if (activeTab && typeof activeTab.scrollIntoView === "function") {
      try { activeTab.scrollIntoView({ inline: "nearest", block: "nearest" }); } catch (_) {}
    }
  }

  function setNavUniversesOpen(open, opts) {
    const wrap = document.getElementById("nav-universes");
    const btn = document.getElementById("nav-universes-btn");
    const panel = document.getElementById("nav-universes-panel");
    if (!wrap || !btn || !panel) return;
    const next = Boolean(open);
    state.navMenuOpen = next;
    wrap.classList.toggle("is-open", next);
    btn.setAttribute("aria-expanded", next ? "true" : "false");
    panel.hidden = !next;
    if (next) {
      renderUniversesDropdown();
      _scrollActiveNavTabIntoView();
    } else if (opts && opts.restoreFocus) {
      btn.focus();
    }
  }

  function _syncUniversesTabStates(activeUid) {
    const tabsEl = document.getElementById("nu-tabs");
    if (!tabsEl) return;
    tabsEl.querySelectorAll("[data-nu-tab]").forEach((btn) => {
      const isAct = btn.getAttribute("data-nu-tab") === activeUid;
      btn.classList.toggle("active", isAct);
      btn.setAttribute("aria-selected", isAct ? "true" : "false");
      btn.setAttribute("tabindex", isAct ? "0" : "-1");
    });
  }

  function _renderUniversesPanelContent(model) {
    const contentEl = document.getElementById("nu-content");
    if (!contentEl) return;
    if (!model || !model.activeUniverses.length) {
      contentEl.removeAttribute("aria-labelledby");
      contentEl.innerHTML = `<p class="nu-empty">${esc(t("nu_empty"))}</p>`;
      return;
    }
    const isZh = state.lang === "zh";
    const currentU = model.activeUniverses.find((u) => u._safeId === state.navUniverseId) || model.activeUniverses[0];
    const uName = isZh ? (currentU.name_zh || currentU.name_en || currentU._safeId) : (currentU.name_en || currentU.name_zh || currentU._safeId);
    const uDesc = isZh ? (currentU.desc_zh || currentU.desc_en || "") : (currentU.desc_en || currentU.desc_zh || "");
    const uAccent = safeHexColor(currentU.accent, "#38bdf8");
    const uChannels = model.byUniv.get(currentU._safeId) || [];

    contentEl.setAttribute("aria-labelledby", `nu-tab-${currentU._safeId}`);
    const itemsHtml = uChannels.map((ch) => {
      const safeSlug = ch._safeSlug;
      const chAccent = safeHexColor(ch.accent, uAccent);
      const host = _channelHostLabel(ch);
      const rel = Number(ch.total_releases || 0);
      const relLabel = Number.isFinite(rel) && rel > 0 ? `${rel} 4K` : "";
      const rawLang = String(ch.language || "").toUpperCase();
      const shortLang = rawLang === "ZH" ? (isZh ? "中文" : "ZH") : (rawLang === "EN" ? "EN" : rawLang);
      const metaParts = [
        host ? `<span class="nu-ch-domain">${esc(host)}</span>` : "",
        relLabel ? `<span>${esc(relLabel)}</span>` : "",
        shortLang ? `<span>${esc(shortLang)}</span>` : "",
      ].filter(Boolean).join(`<span aria-hidden="true">·</span>`);
      return `<a class="nu-ch-item" href="./channels/${safeSlug}/" data-nu-channel="${safeSlug}" style="--ch-accent:${chAccent};">`
        + `<span class="nu-ch-main">`
        + `<span class="nu-ch-top"><span class="nu-ch-name">${esc(ch.name || ch.handle || safeSlug)}</span><span class="nu-ch-handle">${esc(ch.handle || "")}</span></span>`
        + (metaParts ? `<span class="nu-ch-meta">${metaParts}</span>` : "")
        + `</span>`
        + `<span class="nu-ch-go">${esc(t("nu_minisite_cta"))}</span>`
        + `</a>`;
    }).filter(Boolean).join("");

    contentEl.innerHTML = `<div class="nu-head" style="--u-accent:${uAccent};">`
      + `<div><div class="nu-head-title"><span aria-hidden="true">${esc(currentU.icon || "📺")}</span><span>${esc(uName)}</span></div>`
      + (uDesc ? `<p class="nu-head-desc">${esc(uDesc)}</p>` : "")
      + `</div>`
      + `<button class="nu-filter-btn" type="button" data-nu-filter="${esc(currentU.id != null ? currentU.id : currentU._safeId)}">${esc(t("nu_filter_dir"))}</button>`
      + `</div>`
      + `<div class="nu-ch-list">${itemsHtml || `<p class="nu-empty">${esc(t("nu_empty"))}</p>`}</div>`;
  }

  function setActiveNavUniverse(uid, opts) {
    const cleanUid = _normId(uid);
    if (!cleanUid || cleanUid === state.navUniverseId) return;
    state.navUniverseId = cleanUid;
    const model = _nuCachedData || _computeActiveUniversesModel();
    if (!model) {
      renderUniversesDropdown();
      return;
    }
    _syncUniversesTabStates(cleanUid);
    _renderUniversesPanelContent(model);
    if (opts && opts.scrollTab) _scrollActiveNavTabIntoView();
  }

  function renderUniversesDropdown() {
    const tabsEl = document.getElementById("nu-tabs");
    const contentEl = document.getElementById("nu-content");
    const labelEl = document.getElementById("nav-universes-label");
    const footerAllEl = document.getElementById("nu-footer-all");
    if (!tabsEl || !contentEl) return;

    const isZh = state.lang === "zh";
    const model = _computeActiveUniversesModel();
    _nuCachedData = model;
    if (!model) {
      _nuLastTabsSig = "";
      if (labelEl) labelEl.textContent = t("nav_universes");
      tabsEl.innerHTML = "";
      contentEl.removeAttribute("aria-labelledby");
      contentEl.innerHTML = `<p class="nu-empty">${esc(state.manifestError ? t("nu_error") : t("nu_loading"))}</p>`;
      return;
    }

    const { activeUniverses, byUniv, totalActiveChannels } = model;
    if (labelEl) {
      labelEl.textContent = activeUniverses.length
        ? (isZh ? `${activeUniverses.length} 大內容宇宙` : `${activeUniverses.length} Universes`)
        : t("nav_universes");
    }
    if (footerAllEl) {
      footerAllEl.textContent = totalActiveChannels
        ? (isZh ? `瀏覽全部 ${totalActiveChannels} 個頻道 ↓` : `Explore All ${totalActiveChannels} Channels ↓`)
        : t("nu_explore_all");
    }

    if (!activeUniverses.length) {
      _nuLastTabsSig = "";
      tabsEl.innerHTML = "";
      contentEl.removeAttribute("aria-labelledby");
      contentEl.innerHTML = `<p class="nu-empty">${esc(t("nu_empty"))}</p>`;
      return;
    }

    if (!state.navUniverseId || !activeUniverses.some((u) => u._safeId === state.navUniverseId)) {
      state.navUniverseId = activeUniverses[0]._safeId;
    }
    const tabsSig = `${state.lang}|` + activeUniverses.map((u) => `${u._safeId}:${(byUniv.get(u._safeId) || []).length}:${isZh ? (u.name_zh || "") : (u.name_en || "")}`).join(",");
    if (tabsSig !== _nuLastTabsSig || !tabsEl.children.length) {
      _nuLastTabsSig = tabsSig;
      tabsEl.innerHTML = activeUniverses.map((u) => {
        const uid = u._safeId;
        const isAct = uid === state.navUniverseId;
        const uName = isZh ? (u.name_zh || u.name_en || uid) : (u.name_en || u.name_zh || uid);
        const cnt = (byUniv.get(uid) || []).length;
        const accent = safeHexColor(u.accent, "#38bdf8");
        return `<button class="nu-tab${isAct ? " active" : ""}" id="nu-tab-${uid}" role="tab" type="button" data-nu-tab="${uid}" aria-selected="${isAct ? "true" : "false"}" aria-controls="nu-content" tabindex="${isAct ? "0" : "-1"}" style="--u-accent:${accent};">`
          + `<span class="nu-tab-ico" aria-hidden="true">${esc(u.icon || "📺")}</span>`
          + `<span class="nu-tab-name">${esc(uName)}</span>`
          + `<span class="nu-tab-cnt">${cnt}</span>`
          + `</button>`;
      }).join("");
    } else {
      _syncUniversesTabStates(state.navUniverseId);
    }

    _renderUniversesPanelContent(model);
  }

  function renderAll() {
    applyStaticI18n();
    renderUniversesDropdown();
    if (!state.data) return;
    renderStatsAndHero();
    renderMatcher();
    renderPopular();
    renderDirectory();
    renderScreeningRoom();
    renderSchedule();
    renderCraft();
    renderAllChannelToolsStrip();
    renderTvPlaylists();
    if (state.data && state.data.generated_at) {
      document.getElementById("footer-updated").textContent = `Catalog synced: ${state.data.generated_at.replace("T", " ").replace("Z", " UTC")}`;
    }
  }

  function _trackUi(eventName, params) {
    if (window.dsaieeeAnalytics) {
      window.dsaieeeAnalytics.track(eventName, Object.assign({ ui_lang: state.lang }, params || {}));
    }
  }

  function bindEvents() {
    document.getElementById("lang-toggle").addEventListener("click", () => {
      state.lang = state.lang === "en" ? "zh" : "en";
      renderAll();
      _trackUi("lang_toggle", { to_lang: state.lang });
    });

    document.getElementById("channel-search").addEventListener("input", (e) => {
      state.search = e.target.value || "";
      renderDirectory();
    });

    document.addEventListener("keydown", (e) => {
      if (e.key === "Escape") {
        if (state.navMenuOpen) {
          e.preventDefault();
          setNavUniversesOpen(false, { restoreFocus: true });
        }
        closeVideoModal();
        closeChannelModal();
      } else if (e.key === "/") {
        const ae = document.activeElement;
        const tag = ae && ae.tagName ? ae.tagName.toUpperCase() : "";
        if (tag !== "INPUT" && tag !== "TEXTAREA" && tag !== "SELECT" && !(ae && ae.isContentEditable)) {
          e.preventDefault();
          if (state.navMenuOpen) setNavUniversesOpen(false);
          const searchInput = document.getElementById("channel-search");
          if (searchInput) searchInput.focus();
        }
      }
    });

    const navUnivWrap = document.getElementById("nav-universes");
    const navUnivBtn = document.getElementById("nav-universes-btn");
    const navUnivTabs = document.getElementById("nu-tabs");
    const isFinePointer = () => Boolean(window.matchMedia && window.matchMedia("(hover: hover) and (pointer: fine)").matches);
    let _nuCloseTimer = null;
    let _nuOpenedByHoverAt = 0;

    if (navUnivWrap && navUnivBtn) {
      navUnivWrap.addEventListener("mouseenter", () => {
        if (!isFinePointer()) return;
        if (_nuCloseTimer) { clearTimeout(_nuCloseTimer); _nuCloseTimer = null; }
        if (!state.navMenuOpen) {
          _nuOpenedByHoverAt = Date.now();
          setNavUniversesOpen(true);
        }
      });
      navUnivWrap.addEventListener("mouseleave", () => {
        if (!isFinePointer()) return;
        if (_nuCloseTimer) clearTimeout(_nuCloseTimer);
        _nuCloseTimer = setTimeout(() => {
          _nuCloseTimer = null;
          setNavUniversesOpen(false);
        }, 200);
      });
      navUnivWrap.addEventListener("focusout", (ev) => {
        if (state.navMenuOpen && ev.relatedTarget && !navUnivWrap.contains(ev.relatedTarget)) {
          setNavUniversesOpen(false);
        }
      });
      navUnivBtn.addEventListener("click", (ev) => {
        ev.stopPropagation();
        if (_nuCloseTimer) { clearTimeout(_nuCloseTimer); _nuCloseTimer = null; }
        if (state.navMenuOpen && Date.now() - _nuOpenedByHoverAt < 350) {
          _nuOpenedByHoverAt = 0;
          return;
        }
        _nuOpenedByHoverAt = 0;
        const next = !state.navMenuOpen;
        setNavUniversesOpen(next);
        _trackUi("nav_universes_toggle", { open: next ? "1" : "0" });
      });
    }
    if (navUnivTabs) {
      navUnivTabs.addEventListener("mouseover", (ev) => {
        if (!isFinePointer()) return;
        const tabBtn = ev.target.closest("[data-nu-tab]");
        if (tabBtn) setActiveNavUniverse(tabBtn.getAttribute("data-nu-tab"));
      });
      navUnivTabs.addEventListener("keydown", (ev) => {
        const tabs = Array.from(navUnivTabs.querySelectorAll("[data-nu-tab]"));
        if (!tabs.length) return;
        const idx = tabs.findIndex((b) => b === document.activeElement);
        let nextIdx = -1;
        if (ev.key === "ArrowDown" || ev.key === "ArrowRight") nextIdx = (idx + 1 + tabs.length) % tabs.length;
        else if (ev.key === "ArrowUp" || ev.key === "ArrowLeft") nextIdx = (idx - 1 + tabs.length) % tabs.length;
        else if (ev.key === "Home") nextIdx = 0;
        else if (ev.key === "End") nextIdx = tabs.length - 1;
        if (nextIdx >= 0) {
          ev.preventDefault();
          const uid = tabs[nextIdx].getAttribute("data-nu-tab");
          setActiveNavUniverse(uid, { scrollTab: true });
          tabs[nextIdx].focus();
        }
      });
    }

    document.addEventListener("click", (e) => {
      if (state.navMenuOpen && navUnivWrap && !navUnivWrap.contains(e.target)) {
        setNavUniversesOpen(false);
      }
      const nuTabBtn = e.target.closest("[data-nu-tab]");
      if (nuTabBtn) {
        const uid = nuTabBtn.getAttribute("data-nu-tab");
        setActiveNavUniverse(uid, { scrollTab: true });
        _trackUi("nav_universes_tab", { universe: uid });
        return;
      }
      const nuFilterBtn = e.target.closest("[data-nu-filter]");
      if (nuFilterBtn) {
        const uid = nuFilterBtn.getAttribute("data-nu-filter") || "all";
        state.universe = uid;
        state.search = "";
        const srchEl = document.getElementById("channel-search");
        if (srchEl) srchEl.value = "";
        setNavUniversesOpen(false);
        renderDirectory();
        const dirSec = document.getElementById("channels");
        if (dirSec) dirSec.scrollIntoView({ behavior: "smooth" });
        _trackUi("nav_universes_filter", { universe: uid });
        return;
      }
      const nuAllBtn = e.target.closest("[data-nu-all]");
      if (nuAllBtn) {
        state.universe = "all";
        state.search = "";
        const srchEl = document.getElementById("channel-search");
        if (srchEl) srchEl.value = "";
        setNavUniversesOpen(false);
        renderDirectory();
        return;
      }
      const nuCloseEl = e.target.closest("[data-nu-close]");
      if (nuCloseEl) {
        setNavUniversesOpen(false);
        return;
      }
      const nuChLink = e.target.closest("[data-nu-channel]");
      if (nuChLink) {
        _trackUi("nav_universes_minisite_click", {
          universe: state.navUniverseId || "",
          channel: nuChLink.getAttribute("data-nu-channel") || "",
        });
        setNavUniversesOpen(false);
        return;
      }
      const muBtn = e.target.closest("[data-mu]");
      if (muBtn) {
        const id = muBtn.getAttribute("data-mu");
        if (state.matcherUniverses.has(id)) state.matcherUniverses.delete(id);
        else state.matcherUniverses.add(id);
        renderMatcher();
        _trackUi("matcher_interact", { filter_type: "universe", value: id, selected: state.matcherUniverses.has(id) ? "on" : "off" });
        return;
      }
      const mlBtn = e.target.closest("#matcher-lang-pills [data-lang]");
      if (mlBtn) {
        state.matcherLang = mlBtn.getAttribute("data-lang");
        renderMatcher();
        _trackUi("matcher_interact", { filter_type: "language", value: state.matcherLang });
        return;
      }
      const uBtn = e.target.closest("#universe-tabs [data-u]");
      if (uBtn) {
        state.universe = uBtn.getAttribute("data-u");
        renderDirectory();
        _trackUi("directory_filter", { universe: state.universe });
        return;
      }
      const pBtn = e.target.closest("#popular-tabs [data-pop]");
      if (pBtn) {
        state.popularTab = pBtn.getAttribute("data-pop");
        renderPopular();
        _trackUi("popular_tab_switch", { tab: state.popularTab });
        return;
      }
      const sBtn = e.target.closest("#screening-tabs [data-kind]");
      if (sBtn) {
        state.screeningKind = sBtn.getAttribute("data-kind");
        renderScreeningRoom();
        _trackUi("screening_tab_switch", { kind: state.screeningKind });
        return;
      }
      const chBtn = e.target.closest("[data-open-channel]");
      if (chBtn) {
        openChannelModal(chBtn.getAttribute("data-open-channel"));
        return;
      }
      const shEl = e.target.closest("[data-open-short]");
      if (shEl) {
        openVideoModal(shEl.getAttribute("data-open-short"), null, {
          isShort: true,
          title: shEl.getAttribute("data-title"),
          handle: shEl.getAttribute("data-ch-handle"),
          name: shEl.getAttribute("data-ch-name"),
          url: shEl.getAttribute("data-ch-url"),
        });
        return;
      }
      const vEl = e.target.closest("[data-open-video]");
      if (vEl) {
        closeChannelModal();
        openVideoModal(vEl.getAttribute("data-open-video"), vEl.getAttribute("data-ch-slug"));
        return;
      }
      if (e.target.id === "video-modal" || e.target.id === "modal-close") closeVideoModal();
      if (e.target.id === "channel-modal" || e.target.id === "ch-modal-close") closeChannelModal();
    });
  }

  let _lastManifestFetchedAt = 0;

  async function fetchFreshManifest() {
    const cacheBucket = Math.floor(Date.now() / 180000);
    const res = await fetch(`./data/network_manifest.json?v=${cacheBucket}`, { cache: "no-cache" });
    if (!res.ok) throw new Error(`HTTP ${res.status}`);
    _lastManifestFetchedAt = Date.now();
    return await res.json();
  }

  async function refreshManifestIfUpdated() {
    if (document.hidden) return;
    try {
      const fresh = await fetchFreshManifest();
      if (fresh && Array.isArray(fresh.channels) && fresh.channels.length) {
        const prevGen = state.data && state.data.generated_at;
        if (!prevGen || fresh.generated_at !== prevGen) {
          const validUnivs = (fresh.universes || []).filter((u) => u && u.id);
          const activeUnivIds = new Set(validUnivs.map((u) => u.id));
          const activeSafeIds = new Set(validUnivs.map((u) => _normId(u.id)).filter(Boolean));
          state.data = fresh;
          state.manifestError = false;
          state.matcherUniverses = new Set([...state.matcherUniverses].filter((id) => activeUnivIds.has(id)));
          if (state.universe !== "all" && !activeUnivIds.has(state.universe)) {
            state.universe = "all";
          }
          if (state.navUniverseId && !activeSafeIds.has(state.navUniverseId)) {
            state.navUniverseId = "";
          }
          injectJsonLd(state.data);
          renderAll();
        }
      }
    } catch (_) {
      // Non-fatal background refresh; keep existing rendered catalog
    }
  }

  let _eventsBound = false;
  let _timersStarted = false;

  function renderManifestError(err) {
    state.manifestError = true;
    renderUniversesDropdown();
    const msg = state.lang === "zh"
      ? "暫時無法載入即時 4K 片庫清單，請檢查網路後重試。"
      : "Unable to load the live 4K catalog right now. Please check your connection and retry.";
    const retryLbl = state.lang === "zh" ? "重新載入片庫" : "Retry Catalog Sync";
    const html = `
      <div class="manifest-error-banner" role="alert">
        <div>
          <strong>${esc(msg)}</strong>
          <span class="manifest-error-detail">${esc(err && err.message ? err.message : "Network error")}</span>
        </div>
        <button class="btn btn-primary btn-sm manifest-retry-btn" type="button">${esc(retryLbl)}</button>
      </div>
    `;
    const heroEl = document.getElementById("hero-feature");
    const gridEl = document.getElementById("channels-grid");
    const targetEl = heroEl || gridEl;
    if (targetEl) targetEl.innerHTML = html;
    document.querySelectorAll(".manifest-retry-btn").forEach((retryBtn) => {
      retryBtn.addEventListener("click", () => {
        document.querySelectorAll(".manifest-retry-btn").forEach((b) => { b.disabled = true; });
        init().catch((e2) => renderManifestError(e2));
      });
    });
  }

  async function init() {
    if (!_eventsBound) {
      bindEvents();
      _eventsBound = true;
    }
    state.manifestError = false;
    state.data = await fetchFreshManifest();
    // Prune matcher & directory universe filters against currently active universes (prevents ghost IDs on universe retirement!)
    const validUnivs = (state.data.universes || []).filter((u) => u && u.id);
    const activeUnivIds = new Set(validUnivs.map((u) => u.id));
    const activeSafeIds = new Set(validUnivs.map((u) => _normId(u.id)).filter(Boolean));
    state.matcherUniverses = new Set([...state.matcherUniverses].filter((id) => activeUnivIds.has(id)));
    if (state.matcherUniverses.size === 0 && activeUnivIds.size > 0) {
      [...activeUnivIds].slice(0, 2).forEach((id) => state.matcherUniverses.add(id));
    }
    if (state.universe !== "all" && !activeUnivIds.has(state.universe)) {
      state.universe = "all";
    }
    if (state.navUniverseId && !activeSafeIds.has(state.navUniverseId)) {
      state.navUniverseId = "";
    }
    injectJsonLd(state.data);
    renderAll();
    if (window.location.hash && (window.location.hash.startsWith("#channel-") || window.location.hash === "#tv" || window.location.hash === "#briefing-signup")) {
      try {
        const target = document.getElementById(decodeURIComponent(window.location.hash.slice(1)));
        if (target) target.scrollIntoView({ behavior: "smooth" });
      } catch (_hashErr) {
        // Ignore malformed hash fragments so auto-refresh timers always initialize
      }
    }
    if (!_timersStarted) {
      _timersStarted = true;
      setInterval(refreshManifestIfUpdated, 300000);
      document.addEventListener("visibilitychange", () => {
        if (!document.hidden && Date.now() - _lastManifestFetchedAt >= 180000) {
          refreshManifestIfUpdated();
        }
      });
    }
  }

  init().catch((err) => {
    console.error("Failed to load network manifest:", err);
    renderManifestError(err);
  });
})();
