(function () {
  const I18N = {
    en: {
      brand_index: "ELECTIONDATA.MY · NEGERI SEMBILAN SE-15 & SE-16",
      brand_seat: "ELECTIONDATA.MY · NEGERI SEMBILAN",
      back_to_map: "State Map & Index",
      light: "Light",
      dark: "Dark",
      election_view: "Election View",
      se16_label: "SE-16 (2026)",
      se15_label: "SE-15 (2023)",
      index_dateline: "NEGERI SEMBILAN STATE ELECTIONS · SE-15 (2023-08-12) & SE-16 (2026-08-01) · 36 DUN SEATS",
      index_title: "Negeri Sembilan SE-15 & SE-16 Complete Election Analysis",
      index_subtitle: "Interactive constituency map and full comparative analysis across all 36 DUN seats. Click any seat on the map or table to inspect its demographics, polling districts (DM), and saluran voting streams.",
      kpi_seats_label: "Seats Won (36 DUN)",
      kpi_turnout_label: "Statewide Turnout",
      kpi_popvote_label: "Popular Vote Leader",
      kpi_swings_label: "Seat Swings (SE-15 → SE-16)",
      map_section_title: "1. Interactive Negeri Sembilan Seat Map",
      map_section_tag: "CLICK ANY SEAT (N.01–N.36) TO OPEN FULL ANALYSIS",
      map_highlight_flips: "Highlight Flipped Seats",
      map_all_coalitions: "All Coalitions",
      map_click_hint: "Hover for quick summary · Click any constituency to view DM & Saluran breakdown",
      state_ctx_title: "2. Coalition Seats & Popular Vote (SE-16 vs SE-15)",
      s1_seats_title: "Seats Won by Coalition (SE-16 vs SE-15)",
      s1_votes_title: "Popular Vote Share (SE-16 vs SE-15)",
      all_seats_title: "3. All 36 DUN Constituencies Comparison",
      search_seat_ph: "Search seat code, name, or candidate...",
      all_coalitions: "All Coalitions",
      flipped_only: "Flipped Seats Only",
      col_seat: "Seat",
      col_winner: "Winner",
      col_party: "Party",
      col_voters: "Voters",
      col_turnout: "Turnout %",
      col_win_votes: "Votes (%)",
      col_majority: "Majority (%)",
      col_prev_winner: "SE-15 Winner",
      col_swing: "Status",
      seat_insights_title: "Key Findings",
      s_demo_title: "1. Electorate Profile & SE-15 vs SE-16 Comparison",
      s_ethnic_title: "Ethnic & Gender Profile",
      s_age_title: "Age Distribution",
      s_hist_title: "Contest Comparison: SE-15 (2023) vs SE-16 (2026)",
      s_cands_title: "Candidate Results",
      s_dm_title: "2. Polling District (DM) Breakdown",
      s_sal_title: "3. Saluran (Voting Stream) Deep Dive",
      s_sal_chart_title: "Generational Pattern: Saluran 1 (Oldest) to Youngest Streams",
      leg_turnout: "Turnout %",
      all_dms: "All Polling Districts",
      all_saluran: "All Saluran Numbers",
      search_pm_ph: "Search polling centre (PM)...",
      col_metric: "Metric",
      col_dm: "Polling District (DM)",
      col_streams: "Streams",
      col_rejected: "Rejected",
      col_pm: "Polling Centre (PM)",
      col_sal: "Saluran",
      col_age: "Avg Age",
      col_eth: "C / M / I %",
      col_cand: "Candidate",
      col_votes: "Votes",
      chinese: "Chinese",
      malay: "Malay",
      indian: "Indian",
      orang_asli: "Orang Asli",
      other_eth: "Others",
      male: "Male",
      female: "Female",
      m_voters: "Registered Voters",
      m_issued: "Ballots Issued",
      m_turnout: "Turnout",
      m_valid: "Valid Votes",
      m_rejected: "Rejected Votes",
      m_majority: "Majority",
      m_winner: "Winner",
      m_runner: "Runner-up",
      retained: "Retained",
      flipped: "Flipped",
      footer_src: "Source: ElectionData.MY (SE-15 2023-08-12 & SE-16 2026-08-01).",
      winner_label: "Winner",
      runner_label: "Runner-up",
      majority_turnout_label: "Majority & Turnout",
      swing_label: "Turnout & Swing vs Prior",
      no_saluran: "No saluran stream data available for this election."
    },
    zh: {
      brand_index: "ELECTIONDATA.MY · 森美兰第15及第16届州选",
      brand_seat: "ELECTIONDATA.MY · 森美兰州议席",
      back_to_map: "返回全州地图与总览",
      light: "浅色",
      dark: "深色",
      election_view: "选举届次",
      se16_label: "第16届州选 (2026)",
      se15_label: "第15届州选 (2023)",
      index_dateline: "森美兰州选举 · SE-15 (2023-08-12) 与 SE-16 (2026-08-01) · 36 个州议席",
      index_title: "森美兰第15及第16届州选完整数据分析",
      index_subtitle: "涵盖全森州 36 个州议席的互动选区地图与双届对比分析。点击地图上的任何选区编号或表格行，即可查看该选区的人口结构、投票区（DM）及投票渠道（Saluran）深度分析。",
      kpi_seats_label: "赢得席位（36 席）",
      kpi_turnout_label: "全州投票率",
      kpi_popvote_label: "总得票领先阵营",
      kpi_swings_label: "席位易手（SE-15 → SE-16）",
      map_section_title: "1. 森美兰互动选区地图（按议席编号划分）",
      map_section_tag: "点击地图上任一议席 (N.01–N.36) 查看完整分析",
      map_highlight_flips: "高亮易手选区",
      map_all_coalitions: "全部阵营",
      map_click_hint: "悬停查看选区摘要 · 点击选区进入投票区与投票渠道深度分析",
      state_ctx_title: "2. 阵营席位与总得票对比（SE-16 vs SE-15）",
      s1_seats_title: "各阵营赢得席位（SE-16 vs SE-15）",
      s1_votes_title: "总得票率对比（SE-16 vs SE-15）",
      all_seats_title: "3. 全森州 36 个州议席总表",
      search_seat_ph: "搜索议席编号、名称或胜选者...",
      all_coalitions: "全部阵营",
      flipped_only: "仅看易手选区",
      col_seat: "议席",
      col_winner: "胜选者",
      col_party: "政党",
      col_voters: "选民人数",
      col_turnout: "投票率 %",
      col_win_votes: "得票数 (%)",
      col_majority: "多数票 (%)",
      col_prev_winner: "SE-15 胜选阵营",
      col_swing: "状态",
      seat_insights_title: "核心发现",
      s_demo_title: "1. 选民结构与 SE-15 vs SE-16 对比",
      s_ethnic_title: "族裔与性别比例",
      s_age_title: "年龄层分布",
      s_hist_title: "双届选举对比：SE-15 (2023) vs SE-16 (2026)",
      s_cands_title: "候选人得票明细",
      s_dm_title: "2. 投票区（DM）细分表现",
      s_sal_title: "3. 投票渠道（Saluran）深度分析",
      s_sal_chart_title: "世代投票趋势：Saluran 1（最年长）至最年轻渠道",
      leg_turnout: "投票率 %",
      all_dms: "全部投票区",
      all_saluran: "全部 Saluran 渠道",
      search_pm_ph: "搜索投票中心 (PM)...",
      col_metric: "指标",
      col_dm: "投票区 (DM)",
      col_streams: "渠道数",
      col_rejected: "废票",
      col_pm: "投票中心 (PM)",
      col_sal: "渠道",
      col_age: "平均年龄",
      col_eth: "华 / 巫 / 印 %",
      col_cand: "候选人",
      col_votes: "得票",
      chinese: "华裔",
      malay: "巫裔",
      indian: "印裔",
      orang_asli: "原住民",
      other_eth: "其他",
      male: "男性",
      female: "女性",
      m_voters: "登记选民",
      m_issued: "发出选票",
      m_turnout: "投票率",
      m_valid: "有效票",
      m_rejected: "废票",
      m_majority: "多数票",
      m_winner: "胜选者",
      m_runner: "第二名",
      retained: "守土成功",
      flipped: "易手",
      footer_src: "数据来源：ElectionData.MY（SE-15 2023-08-12 与 SE-16 2026-08-01）。",
      winner_label: "胜选者",
      runner_label: "第二名",
      majority_turnout_label: "多数票与投票率",
      swing_label: "投票率与选情变化",
      no_saluran: "本届选举暂无 Saluran 渠道数据。"
    }
  };

  let lang = localStorage.getItem("nsn_lang") || "en";
  let theme = localStorage.getItem("nsn_theme") || "light";
  let fontPx = parseInt(localStorage.getItem("nsn_font") || "16", 10);

  function coalitionColor(c) {
    if (c === "PH") return "var(--ph)";
    if (c === "BN") return "var(--bn)";
    if (c === "PN") return "var(--pn)";
    return "var(--other)";
  }

  function coalitionHex(c) {
    const isDark = document.documentElement.getAttribute("data-theme") === "dark";
    if (c === "PH") return isDark ? "#ef4444" : "#dc2626";
    if (c === "BN") return isDark ? "#3b82f6" : "#1d4ed8";
    if (c === "PN") return isDark ? "#14b8a6" : "#0d9488";
    return isDark ? "#71717a" : "#71717a";
  }

  function badgeClass(c) {
    if (c === "PH") return "badge-ph";
    if (c === "BN") return "badge-bn";
    if (c === "PN") return "badge-pn";
    return "badge-other";
  }

  function fmt(n) {
    return n == null ? "—" : Number(n).toLocaleString("en-US");
  }

  function fmtPct(n) {
    return n == null ? "—" : Number(n).toFixed(2) + "%";
  }

  function t(key) {
    return (I18N[lang] && I18N[lang][key]) || I18N.en[key] || key;
  }

  function applyTheme(next) {
    theme = next;
    localStorage.setItem("nsn_theme", theme);
    document.documentElement.setAttribute("data-theme", theme);
    document.querySelectorAll("[data-theme-btn]").forEach(b => {
      b.classList.toggle("active", b.dataset.themeBtn === theme);
    });
  }

  function applyFont(px) {
    fontPx = px;
    localStorage.setItem("nsn_font", String(px));
    document.documentElement.style.setProperty("--font-scale", px + "px");
    document.querySelectorAll("[data-font-btn]").forEach(b => {
      b.classList.toggle("active", Number(b.dataset.fontBtn) === px);
    });
  }

  function applyLang(next, onChange) {
    lang = next;
    localStorage.setItem("nsn_lang", lang);
    document.documentElement.lang = lang === "zh" ? "zh-Hans" : "en";
    document.querySelectorAll("[data-lang-btn]").forEach(b => {
      b.classList.toggle("active", b.dataset.langBtn === lang);
    });
    document.querySelectorAll("[data-i18n]").forEach(el => {
      const k = el.getAttribute("data-i18n");
      if (I18N[lang][k] !== undefined) el.innerHTML = I18N[lang][k];
    });
    document.querySelectorAll("[data-i18n-placeholder]").forEach(el => {
      const k = el.getAttribute("data-i18n-placeholder");
      if (I18N[lang][k] !== undefined) el.setAttribute("placeholder", I18N[lang][k]);
    });
    if (typeof onChange === "function") onChange(lang);
  }

  function initControls(onLangChange, onThemeChange) {
    applyTheme(theme);
    applyFont(fontPx);
    applyLang(lang);

    document.querySelectorAll("[data-theme-btn]").forEach(b => {
      b.addEventListener("click", () => {
        applyTheme(b.dataset.themeBtn);
        if (typeof onThemeChange === "function") onThemeChange(theme);
      });
    });
    document.querySelectorAll("[data-font-btn]").forEach(b => {
      b.addEventListener("click", () => applyFont(Number(b.dataset.fontBtn)));
    });
    document.querySelectorAll("[data-lang-btn]").forEach(b => {
      b.addEventListener("click", () => applyLang(b.dataset.langBtn, onLangChange));
    });
  }

  function observeReveals() {
    const els = document.querySelectorAll(".reveal");
    if (!("IntersectionObserver" in window)) {
      els.forEach(el => el.classList.add("revealed"));
      return;
    }
    const io = new IntersectionObserver((entries) => {
      entries.forEach(e => {
        if (e.isIntersecting) {
          e.target.classList.add("revealed");
          io.unobserve(e.target);
        }
      });
    }, { threshold: 0.08 });
    els.forEach(el => io.observe(el));
  }

  function triggerBars(container) {
    const rows = (container || document).querySelectorAll(".bar-row");
    rows.forEach((row, idx) => {
      const delay = Math.min(idx * 45, 450) + "ms";
      row.querySelectorAll(".bar-fill[data-width]").forEach(el => {
        el.style.transitionDelay = delay;
        el.style.width = el.getAttribute("data-width") + "%";
      });
    });
  }

  function animateBars(container) {
    if (!container) return;
    if (!("IntersectionObserver" in window)) {
      triggerBars(container);
      return;
    }
    const rect = container.getBoundingClientRect();
    if (rect.top < window.innerHeight * 0.95 && rect.bottom > 0) {
      requestAnimationFrame(() => triggerBars(container));
      return;
    }
    const io = new IntersectionObserver((entries) => {
      entries.forEach(e => {
        if (e.isIntersecting) {
          triggerBars(container);
          io.unobserve(container);
        }
      });
    }, { threshold: 0.12 });
    io.observe(container);
  }

  function observeChart(el) {
    if (!el) return;
    el.classList.remove("chart-visible");
    el.querySelectorAll(".line-draw").forEach(p => {
      if (typeof p.getTotalLength === "function") {
        const len = Math.ceil(p.getTotalLength()) || 1600;
        p.style.strokeDasharray = len;
        p.style.strokeDashoffset = len;
      }
    });
    const show = () => requestAnimationFrame(() => el.classList.add("chart-visible"));
    if (!("IntersectionObserver" in window)) {
      show();
      return;
    }
    const rect = el.getBoundingClientRect();
    if (rect.top < window.innerHeight * 0.95 && rect.bottom > 0) {
      show();
      return;
    }
    const io = new IntersectionObserver((entries) => {
      entries.forEach(e => {
        if (e.isIntersecting) {
          show();
          io.unobserve(el);
        }
      });
    }, { threshold: 0.12 });
    io.observe(el);
  }

  window.NSN = {
    get lang() { return lang; },
    get theme() { return theme; },
    t,
    fmt,
    fmtPct,
    coalitionColor,
    coalitionHex,
    badgeClass,
    initControls,
    observeReveals,
    animateBars,
    observeChart
  };
})();
