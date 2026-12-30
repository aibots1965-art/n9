(function () {
  const { t, fmt, fmtPct, coalitionColor, coalitionHex, badgeClass, initControls, observeReveals, animateBars, observeChart } = window.NSN;
  const S = window.SEAT_DATA;

  let currentElection = "se16";
  let sortCol = "dm";
  let sortDir = 1;

  function candColor(c, idx) {
    if (c.coalition === "PH" || c.coalition === "BN" || c.coalition === "PN") {
      return coalitionColor(c.coalition);
    }
    const fallbacks = ["#8b5cf6", "#f59e0b", "#64748b", "#ec4899"];
    return fallbacks[idx % fallbacks.length];
  }

  function candHex(c, idx) {
    if (c.coalition === "PH" || c.coalition === "BN" || c.coalition === "PN") {
      return coalitionHex(c.coalition);
    }
    const fallbacks = ["#8b5cf6", "#f59e0b", "#64748b", "#ec4899"];
    return fallbacks[idx % fallbacks.length];
  }

  function renderMastheadAndKPIs() {
    const ed = S[currentElection];
    const other = S[currentElection === "se16" ? "se15" : "se16"];
    const st = ed.stats;
    const ost = other.stats;
    const winner = ed.cands[0];
    const runner = ed.cands[1];
    const isZh = window.NSN.lang === "zh";

    document.getElementById("seat-dateline").textContent =
      `NEGERI SEMBILAN ${currentElection.toUpperCase()} · ${st.date} · ${S.seat.toUpperCase()}`;
    document.getElementById("seat-title").textContent = isZh
      ? `${S.seat} — ${currentElection === "se16" ? "第16届州选 (2026)" : "第15届州选 (2023)"} 深度分析`
      : `${S.seat} — ${currentElection === "se16" ? "SE-16 (2026)" : "SE-15 (2023)"} Saluran Analysis`;

    document.getElementById("seat-subtitle").textContent = isZh
      ? `涵盖 ${fmt(st.voters_total)} 名登记选民、${ed.dm.length} 个投票区（DM）与 ${ed.saluran.length} 个投票渠道（Saluran）的完整选举数据，并附 SE-15 与 SE-16 对比。`
      : `Full constituency breakdown across ${fmt(st.voters_total)} registered voters, ${ed.dm.length} polling districts (DM), and ${ed.saluran.length} voting streams (saluran), compared with ${currentElection === "se16" ? "SE-15 (2023)" : "SE-16 (2026)"}.`;

    // KPI 1: Winner
    document.getElementById("kpi-win-name").textContent = winner.name;
    document.getElementById("kpi-win-name").style.color = coalitionColor(winner.coalition);
    document.getElementById("kpi-win-sub").textContent =
      `${winner.coalition}–${winner.party} · ${fmt(winner.votes)} ${isZh ? "票" : "votes"} (${winner.votes_perc.toFixed(2)}%)`;

    // KPI 2: Runner-up
    if (runner) {
      document.getElementById("kpi-run-name").textContent = runner.name;
      document.getElementById("kpi-run-name").style.color = coalitionColor(runner.coalition);
      document.getElementById("kpi-run-sub").textContent =
        `${runner.coalition}–${runner.party} · ${fmt(runner.votes)} ${isZh ? "票" : "votes"} (${runner.votes_perc.toFixed(2)}%)`;
    }

    // KPI 3: Majority & Turnout
    document.getElementById("kpi-maj-val").innerHTML =
      `${fmt(st.majority)} <span style="font-size:0.9rem;font-weight:500;color:var(--text-muted)">(${st.majority_perc.toFixed(2)}%)</span>`;
    document.getElementById("kpi-maj-sub").textContent =
      `${t("m_turnout")}: ${st.voter_turnout.toFixed(2)}% (${other === S.se15 ? "SE-15" : "SE-16"}: ${ost.voter_turnout.toFixed(2)}%)`;

    // KPI 4: Swing / Electorate
    const prevWin = S.se15.cands[0];
    const curWin = S.se16.cands[0];
    const flipped = prevWin.coalition !== curWin.coalition;
    const tDiff = st.voter_turnout - ost.voter_turnout;
    document.getElementById("kpi-swing-val").textContent = flipped
      ? `${t("flipped")} (${prevWin.coalition} → ${curWin.coalition})`
      : `${t("retained")} (${curWin.coalition})`;
    document.getElementById("kpi-swing-val").style.color = flipped ? "#d97706" : coalitionColor(curWin.coalition);
    document.getElementById("kpi-swing-sub").textContent =
      `${fmt(st.voters_total)} ${isZh ? "名选民" : "voters"} · ${isZh ? "投票率变化" : "Turnout Δ"}: ${tDiff >= 0 ? "+" : ""}${tDiff.toFixed(2)}%`;
  }

  function renderInsights() {
    const ed = S[currentElection];
    const other = S[currentElection === "se16" ? "se15" : "se16"];
    const w = ed.cands[0];
    const r = ed.cands[1];
    const ow = other.cands[0];
    const isZh = window.NSN.lang === "zh";
    const items = [];

    // 1. Contest & Swing
    const flipped = S.se15.cands[0].coalition !== S.se16.cands[0].coalition;
    const majDiff = ed.stats.majority - other.stats.majority;
    if (isZh) {
      items.push(`<strong>选战格局：</strong>本届共有 ${ed.cands.length} 位候选人角逐，${w.name}（${w.coalition}–${w.party}）以 ${fmt(w.votes)} 票（${w.votes_perc.toFixed(2)}%）胜出${r ? `，击败 ${r.name}（${r.coalition}–${r.party}，${r.votes_perc.toFixed(2)}%）` : ""}。多数票为 ${fmt(ed.stats.majority)} 票（${ed.stats.majority_perc.toFixed(2)}%），较${currentElection === "se16" ? "SE-15" : "SE-16"}${majDiff >= 0 ? "增加" : "减少"} ${fmt(Math.abs(majDiff))} 票；席位${flipped ? `从 ${S.se15.cands[0].coalition} 易手至 ${S.se16.cands[0].coalition}` : `由 ${w.coalition} 守土成功`}。`);
    } else {
      items.push(`<strong>Contest &amp; margin:</strong> In a ${ed.cands.length}-way contest, <strong>${w.name}</strong> (${w.coalition}–${w.party}) won with ${fmt(w.votes)} votes (${w.votes_perc.toFixed(2)}%)${r ? `, ahead of ${r.name} (${r.coalition}–${r.party}, ${r.votes_perc.toFixed(2)}%)` : ""}. Majority stood at ${fmt(ed.stats.majority)} (${ed.stats.majority_perc.toFixed(2)}%), ${majDiff >= 0 ? "up" : "down"} ${fmt(Math.abs(majDiff))} vs ${currentElection === "se16" ? "SE-15" : "SE-16"}; seat ${flipped ? `flipped from ${S.se15.cands[0].coalition} to ${S.se16.cands[0].coalition}` : `retained by ${w.coalition}`}.`);
    }

    // 2. Saluran generational gradient
    const regStreams = ed.saluran.filter(s => !s.dm.includes("Undi Awal") && !s.dm.includes("Undi Pos"));
    if (regStreams.length) {
      const bySal = {};
      regStreams.forEach(s => {
        if (!bySal[s.saluran]) bySal[s.saluran] = { v: 0, i: 0, ok: 0, wv: 0, ageSum: 0, ageN: 0 };
        const b = bySal[s.saluran];
        b.v += s.voters_total;
        b.i += s.ballots_issued;
        b.ok += s.votes_valid;
        b.wv += (s.cand_votes[w.uid] || 0);
        if (s.avg_age != null && s.voters_total > 0) {
          b.ageSum += s.avg_age * s.voters_total;
          b.ageN += s.voters_total;
        }
      });
      const nums = Object.keys(bySal).map(Number).sort((a, b) => a - b);
      if (nums.length >= 2) {
        const s1 = bySal[nums[0]];
        const sLast = bySal[nums[nums.length - 1]];
        const p1 = s1.ok ? (s1.wv / s1.ok * 100) : 0;
        const pLast = sLast.ok ? (sLast.wv / sLast.ok * 100) : 0;
        const t1 = s1.v ? (s1.i / s1.v * 100) : 0;
        const tLast = sLast.v ? (sLast.i / sLast.v * 100) : 0;
        if (isZh) {
          items.push(`<strong>世代 Saluran 趋势：</strong>在最年长的 Saluran ${nums[0]}（投票率 ${t1.toFixed(1)}%），${w.coalition} 得票率为 ${p1.toFixed(1)}%；在最年轻的 Saluran ${nums[nums.length - 1]}（投票率 ${tLast.toFixed(1)}%），${w.coalition} 得票率为 ${pLast.toFixed(1)}%（相差 ${(pLast - p1 >= 0 ? "+" : "") + (pLast - p1).toFixed(1)} 个百分点）。`);
        } else {
          items.push(`<strong>Generational Saluran gradient:</strong> Across regular polling streams, ${w.coalition} won ${p1.toFixed(1)}% in oldest Saluran ${nums[0]} (turnout ${t1.toFixed(1)}%) vs ${pLast.toFixed(1)}% in youngest Saluran ${nums[nums.length - 1]} (turnout ${tLast.toFixed(1)}%).`);
        }
      }
    }

    // 3. Top & weakest DM
    const regDms = ed.dm.filter(d => !d.dm.includes("Undi Awal") && !d.dm.includes("Undi Pos") && d.valid > 0);
    if (regDms.length >= 2) {
      const sortedDm = [...regDms].sort((a, b) => ((b.cand_votes[w.uid] || 0) / b.valid) - ((a.cand_votes[w.uid] || 0) / a.valid));
      const best = sortedDm[0], worst = sortedDm[sortedDm.length - 1];
      const bestP = ((best.cand_votes[w.uid] || 0) / best.valid * 100).toFixed(1);
      const worstP = ((worst.cand_votes[w.uid] || 0) / worst.valid * 100).toFixed(1);
      if (isZh) {
        items.push(`<strong>投票区（DM）表现差异：</strong>${w.coalition} 得票率最高的投票区为 <em>${best.dm}</em>（${bestP}%，投票率 ${best.turnout.toFixed(1)}%），最低为 <em>${worst.dm}</em>（${worstP}%，投票率 ${worst.turnout.toFixed(1)}%）。`);
      } else {
        items.push(`<strong>Polling district spread:</strong> ${w.coalition} scored highest in <em>${best.dm}</em> (${bestP}%, turnout ${best.turnout.toFixed(1)}%) and lowest in <em>${worst.dm}</em> (${worstP}%, turnout ${worst.turnout.toFixed(1)}%).`);
      }
    }

    // 4. Electorate demographics
    const dm = ed.demo;
    if (dm && dm.voters_total > 0) {
      const mPct = (dm.ethnic.malay / dm.voters_total * 100).toFixed(1);
      const cPct = (dm.ethnic.chinese / dm.voters_total * 100).toFixed(1);
      const iPct = (dm.ethnic.indian / dm.voters_total * 100).toFixed(1);
      if (isZh) {
        items.push(`<strong>选民结构：</strong>登记选民共 ${fmt(dm.voters_total)} 人（巫裔 ${mPct}% · 华裔 ${cPct}% · 印裔 ${iPct}%；男性 ${(dm.male / dm.voters_total * 100).toFixed(1)}%，女性 ${(dm.female / dm.voters_total * 100).toFixed(1)}%）。`);
      } else {
        items.push(`<strong>Electorate composition:</strong> ${fmt(dm.voters_total)} registered voters (${mPct}% Malay · ${cPct}% Chinese · ${iPct}% Indian; ${(dm.male / dm.voters_total * 100).toFixed(1)}% male, ${(dm.female / dm.voters_total * 100).toFixed(1)}% female).`);
      }
    }

    document.getElementById("insights-list").innerHTML = items.map(x => `<li>${x}</li>`).join("");
  }

  function renderDemographicsAndCompare() {
    const ed = S[currentElection];
    const dm = ed.demo;
    document.getElementById("demo-voters-tag").textContent = `${fmt(ed.stats.voters_total)} ${window.NSN.lang === "zh" ? "名选民" : "REGISTERED VOTERS"}`;

    const ethEl = document.getElementById("demo-ethnic-bars");
    if (dm && dm.voters_total > 0) {
      const ethRows = [
        [t("malay"), dm.ethnic.malay, "#0d9488"],
        [t("chinese"), dm.ethnic.chinese, "#dc2626"],
        [t("indian"), dm.ethnic.indian, "#7c3aed"],
        [t("orang_asli"), dm.ethnic.orang_asli || 0, "#d97706"],
        [t("other_eth"), dm.ethnic.other || 0, "#71717a"]
      ].filter(x => x[1] > 0);
      ethRows.push([`${t("male")} / ${t("female")}`, null, null]);

      ethEl.innerHTML = ethRows.map(([label, val, col]) => {
        if (val === null) {
          const mp = (dm.male / dm.voters_total * 100).toFixed(1);
          const fp = (dm.female / dm.voters_total * 100).toFixed(1);
          return `
            <div class="bar-row" style="margin-top:0.9rem">
              <div class="bar-meta">
                <span>${label}</span>
                <span class="mono">${fmt(dm.male)} (${mp}%) / ${fmt(dm.female)} (${fp}%)</span>
              </div>
              <div class="bar-track">
                <div class="bar-fill" data-width="${mp}" style="width:0%;background:#3b82f6"></div>
                <div class="bar-fill" data-width="${fp}" style="width:0%;background:#ec4899"></div>
              </div>
            </div>`;
        }
        const pct = (val / dm.voters_total * 100).toFixed(1);
        return `
          <div class="bar-row">
            <div class="bar-meta">
              <span>${label}</span>
              <span class="mono">${fmt(val)} (${pct}%)</span>
            </div>
            <div class="bar-track">
              <div class="bar-fill" data-width="${pct}" style="width:0%;background:${col}"></div>
            </div>
          </div>`;
      }).join("");
      animateBars(ethEl);

      // Age SVG bar chart
      const ages = dm.ages;
      const maxA = Math.max(...ages.map(a => a[1]), 1);
      const W = 460, H = 175, padL = 10, padR = 10, padT = 18, padB = 26;
      const bw = (W - padL - padR) / ages.length;
      const barsSvg = ages.map(([lbl, cnt], i) => {
        const h = ((cnt / maxA) * (H - padT - padB));
        const x = padL + i * bw + 4;
        const y = H - padB - h;
        const delay = (i * 0.055).toFixed(2);
        return `
          <rect class="svg-bar-grow" style="animation-delay:${delay}s" x="${x}" y="${y.toFixed(1)}" width="${(bw - 8).toFixed(1)}" height="${h.toFixed(1)}" rx="3" fill="var(--text)" fill-opacity="0.82"></rect>
          <text class="svg-label-fade" style="animation-delay:${(Number(delay) + 0.25).toFixed(2)}s" x="${(x + (bw - 8) / 2).toFixed(1)}" y="${(y - 4).toFixed(1)}" text-anchor="middle" font-size="9.5" font-family="var(--mono)" fill="var(--text-muted)">${(cnt / dm.voters_total * 100).toFixed(0)}%</text>
          <text x="${(x + (bw - 8) / 2).toFixed(1)}" y="${H - 8}" text-anchor="middle" font-size="9.5" font-family="var(--mono)" fill="var(--text-muted)">${lbl}</text>`;
      }).join("");
      const ageChartEl = document.getElementById("demo-age-chart");
      ageChartEl.innerHTML = `<svg viewBox="0 0 ${W} ${H}" style="width:100%;height:auto;display:block">${barsSvg}</svg>`;
      observeChart(ageChartEl);
    }

    // SE-15 vs SE-16 Comparison Table
    const s15 = S.se15.stats, s16 = S.se16.stats;
    const w15 = S.se15.cands[0], w16 = S.se16.cands[0];
    const r15 = S.se15.cands[1], r16 = S.se16.cands[1];
    const cmpRows = [
      [t("m_voters"), fmt(s15.voters_total), fmt(s16.voters_total)],
      [t("m_issued"), fmt(s15.ballots_issued), fmt(s16.ballots_issued)],
      [t("m_turnout"), s15.voter_turnout.toFixed(2) + "%", s16.voter_turnout.toFixed(2) + "%"],
      [t("m_valid"), fmt(s15.votes_valid), fmt(s16.votes_valid)],
      [t("m_rejected"), `${fmt(s15.votes_rejected)} (${s15.votes_rejected_perc.toFixed(2)}%)`, `${fmt(s16.votes_rejected)} (${s16.votes_rejected_perc.toFixed(2)}%)`],
      [t("m_majority"), `${fmt(s15.majority)} (${s15.majority_perc.toFixed(2)}%)`, `${fmt(s16.majority)} (${s16.majority_perc.toFixed(2)}%)`],
      [t("m_winner"), `${w15.name} (${w15.coalition}–${w15.party}, ${w15.votes_perc.toFixed(1)}%)`, `${w16.name} (${w16.coalition}–${w16.party}, ${w16.votes_perc.toFixed(1)}%)`],
      [t("m_runner"), r15 ? `${r15.name} (${r15.coalition}–${r15.party}, ${r15.votes_perc.toFixed(1)}%)` : "—", r16 ? `${r16.name} (${r16.coalition}–${r16.party}, ${r16.votes_perc.toFixed(1)}%)` : "—"]
    ];
    document.getElementById("seat-compare-body").innerHTML = cmpRows.map(r =>
      `<tr><td>${r[0]}</td><td class="num">${r[1]}</td><td class="num"><strong>${r[2]}</strong></td></tr>`
    ).join("");

    // Candidates Table for currentElection
    document.getElementById("cands-body").innerHTML = ed.cands.map((c, idx) => `
      <tr>
        <td><strong>${c.name}</strong></td>
        <td><span class="badge ${badgeClass(c.coalition)}">${c.coalition}–${c.party}</span></td>
        <td class="num">${fmt(c.votes)}</td>
        <td class="num">${c.votes_perc.toFixed(2)}%</td>
        <td>${c.result === "won" ? `<span class="badge badge-pn">${t("m_winner")}</span>` : `<span style="color:var(--text-muted)">#${c.rank}</span>`}</td>
      </tr>
    `).join("");
  }

  function renderDM() {
    const ed = S[currentElection];
    const cands = ed.cands;
    document.getElementById("dm-count-tag").textContent = `${ed.dm.length} DMs`;

    document.getElementById("dm-legend").innerHTML = cands.map((c, i) => `
      <span class="legend-item"><span class="legend-dot" style="background:${candColor(c, i)}"></span> ${c.coalition}–${c.party} (${c.name})</span>
    `).join("");

    const barsEl = document.getElementById("dm-bars");
    barsEl.innerHTML = ed.dm.map(d => {
      const segs = cands.map((c, i) => {
        const v = d.cand_votes[c.uid] || 0;
        const p = d.valid ? (v / d.valid * 100) : 0;
        return `<div class="bar-fill" data-width="${p.toFixed(2)}" style="width:0%;background:${candColor(c, i)}" title="${c.name}: ${p.toFixed(1)}%"></div>`;
      }).join("");
      const topC = [...cands].sort((a, b) => (d.cand_votes[b.uid] || 0) - (d.cand_votes[a.uid] || 0))[0];
      const topP = d.valid ? ((d.cand_votes[topC.uid] || 0) / d.valid * 100).toFixed(1) : "0.0";
      return `
        <div class="bar-row">
          <div class="bar-meta">
            <span><strong>${d.dm}</strong></span>
            <span class="mono">${topC.coalition} ${topP}% · ${t("col_turnout")}: ${d.turnout != null ? d.turnout.toFixed(1) + "%" : "—"}</span>
          </div>
          <div class="bar-track" style="height:12px">${segs}</div>
        </div>`;
    }).join("");
    animateBars(barsEl);

    // DM Table Header
    const thead = document.querySelector("#dm-table thead tr");
    thead.innerHTML = `
      <th>${t("col_dm")}</th>
      <th class="num">${t("col_streams")}</th>
      <th class="num">${t("col_voters")}</th>
      <th class="num">${t("col_turnout")}</th>
      ${cands.map(c => `<th class="num">${c.coalition}–${c.party} (%)</th>`).join("")}
      <th class="num">${t("col_rejected")}</th>
    `;

    document.querySelector("#dm-table tbody").innerHTML = ed.dm.map(d => `
      <tr>
        <td><strong>${d.dm}</strong></td>
        <td class="num">${d.num_saluran}</td>
        <td class="num">${d.voters > 0 ? fmt(d.voters) : "—"}</td>
        <td class="num">${d.turnout != null ? d.turnout.toFixed(2) + "%" : "—"}</td>
        ${cands.map(c => {
          const v = d.cand_votes[c.uid] || 0;
          const p = d.valid ? (v / d.valid * 100).toFixed(1) : "0.0";
          return `<td class="num">${fmt(v)} (${p}%)</td>`;
        }).join("")}
        <td class="num">${fmt(d.rejected)}</td>
      </tr>
    `).join("");
  }

  function renderSaluranChart() {
    const ed = S[currentElection];
    const cands = ed.cands;
    const reg = ed.saluran.filter(s => !s.dm.includes("Undi Awal") && !s.dm.includes("Undi Pos"));
    const chartEl = document.getElementById("saluran-trend-chart");

    if (!reg.length) {
      chartEl.innerHTML = `<p style="color:var(--text-muted);font-size:0.9rem">${t("no_saluran")}</p>`;
      return;
    }

    const bySal = {};
    reg.forEach(s => {
      if (!bySal[s.saluran]) bySal[s.saluran] = { v: 0, i: 0, ok: 0, cv: {}, ageSum: 0, ageN: 0 };
      const b = bySal[s.saluran];
      b.v += s.voters_total;
      b.i += s.ballots_issued;
      b.ok += s.votes_valid;
      cands.forEach(c => { b.cv[c.uid] = (b.cv[c.uid] || 0) + (s.cand_votes[c.uid] || 0); });
      if (s.avg_age != null && s.voters_total > 0) {
        b.ageSum += s.avg_age * s.voters_total;
        b.ageN += s.voters_total;
      }
    });

    const nums = Object.keys(bySal).map(Number).sort((a, b) => a - b);
    const pts = nums.map(n => {
      const b = bySal[n];
      const obj = {
        sal: n,
        turnout: b.v ? (b.i / b.v * 100) : 0,
        avgAge: b.ageN ? (b.ageSum / b.ageN) : null
      };
      cands.forEach(c => {
        obj[c.uid] = b.ok ? ((b.cv[c.uid] || 0) / b.ok * 100) : 0;
      });
      return obj;
    });

    document.getElementById("sal-legend").innerHTML =
      cands.map((c, i) => `<span class="legend-item"><span class="legend-dot" style="background:${candColor(c, i)}"></span> ${c.coalition}–${c.party} %</span>`).join("") +
      `<span class="legend-item"><span class="legend-dot" style="background:var(--text)"></span> ${t("leg_turnout")}</span>`;

    const W = 720, H = 250, padL = 42, padR = 24, padT = 20, padB = 40;
    const xStep = pts.length > 1 ? (W - padL - padR) / (pts.length - 1) : 0;
    const xAt = i => pts.length > 1 ? (padL + i * xStep) : (W / 2);
    const yAt = v => H - padB - (v / 100) * (H - padT - padB);

    const grid = [0, 25, 50, 75, 100].map(g => {
      const y = yAt(g).toFixed(1);
      return `<line x1="${padL}" y1="${y}" x2="${W - padR}" y2="${y}" stroke="var(--border)" stroke-dasharray="3,3"/><text x="${padL - 6}" y="${Number(y) + 3}" text-anchor="end" font-size="10" font-family="var(--mono)" fill="var(--text-muted)">${g}%</text>`;
    }).join("");

    const candPaths = cands.map((c, ci) => {
      const col = candHex(c, ci);
      const d = pts.map((p, i) => `${i === 0 ? "M" : "L"}${xAt(i).toFixed(1)},${yAt(p[c.uid]).toFixed(1)}`).join(" ");
      const dots = pts.map((p, i) => `<circle class="svg-dot-pop" style="animation-delay:${(0.15 + i * 0.09).toFixed(2)}s" cx="${xAt(i).toFixed(1)}" cy="${yAt(p[c.uid]).toFixed(1)}" r="3.8" fill="${col}"><title>Saluran ${p.sal}: ${c.coalition} ${p[c.uid].toFixed(1)}%</title></circle>`).join("");
      return `<path class="line-draw" d="${d}" fill="none" stroke="${col}" stroke-width="2.5"/>${dots}`;
    }).join("");

    const turnPath = pts.map((p, i) => `${i === 0 ? "M" : "L"}${xAt(i).toFixed(1)},${yAt(p.turnout).toFixed(1)}`).join(" ");
    const turnDots = pts.map((p, i) => `<circle class="svg-dot-pop" style="animation-delay:${(0.15 + i * 0.09).toFixed(2)}s" cx="${xAt(i).toFixed(1)}" cy="${yAt(p.turnout).toFixed(1)}" r="3.5" fill="var(--text)"><title>Saluran ${p.sal}: Turnout ${p.turnout.toFixed(1)}%</title></circle>`).join("");

    const xLabels = pts.map((p, i) => {
      const x = xAt(i).toFixed(1);
      const ageStr = p.avgAge != null ? `(~${p.avgAge.toFixed(0)}y)` : "";
      return `<text x="${x}" y="${H - 20}" text-anchor="middle" font-size="10.5" font-family="var(--mono)" font-weight="600" fill="var(--text)">S${p.sal}</text><text x="${x}" y="${H - 7}" text-anchor="middle" font-size="9" font-family="var(--mono)" fill="var(--text-muted)">${ageStr}</text>`;
    }).join("");

    chartEl.innerHTML = `<svg viewBox="0 0 ${W} ${H}" style="width:100%;height:auto;display:block">${grid}${candPaths}<path class="line-draw" d="${turnPath}" fill="none" stroke="var(--text)" stroke-width="2" stroke-dasharray="5,4"/>${turnDots}${xLabels}</svg>`;
    observeChart(chartEl);
  }

  function populateSaluranFilters() {
    const ed = S[currentElection];
    const dmSel = document.getElementById("sal-dm-filter");
    const numSel = document.getElementById("sal-num-filter");

    const dms = [...new Set(ed.saluran.map(s => s.dm))];
    dmSel.innerHTML = `<option value="ALL">${t("all_dms")} (${dms.length})</option>` +
      dms.map(d => `<option value="${d}">${d}</option>`).join("");

    const nums = [...new Set(ed.saluran.map(s => s.saluran))].sort((a, b) => a - b);
    numSel.innerHTML = `<option value="ALL">${t("all_saluran")}</option>` +
      nums.map(n => `<option value="${n}">Saluran ${n}</option>`).join("");
  }

  function renderSaluranTable() {
    const ed = S[currentElection];
    const cands = ed.cands;
    document.getElementById("sal-count-tag").textContent = `${ed.saluran.length} STREAMS`;

    const dmF = document.getElementById("sal-dm-filter").value;
    const numF = document.getElementById("sal-num-filter").value;
    const q = (document.getElementById("sal-search").value || "").toLowerCase();

    let rows = ed.saluran.filter(s => {
      if (dmF !== "ALL" && s.dm !== dmF) return false;
      if (numF !== "ALL" && String(s.saluran) !== numF) return false;
      if (q && !`${s.dm} ${s.pm}`.toLowerCase().includes(q)) return false;
      return true;
    });

    rows.sort((a, b) => {
      let va, vb;
      if (sortCol === "dm") { va = a.dm; vb = b.dm; }
      else if (sortCol === "pm") { va = a.pm; vb = b.pm; }
      else if (sortCol === "saluran") { va = a.saluran; vb = b.saluran; }
      else if (sortCol === "voters_total") { va = a.voters_total; vb = b.voters_total; }
      else if (sortCol === "avg_age") { va = a.avg_age ?? -1; vb = b.avg_age ?? -1; }
      else if (sortCol === "chinese_pct") { va = a.chinese_pct ?? -1; vb = b.chinese_pct ?? -1; }
      else if (sortCol === "turnout") { va = a.turnout ?? -1; vb = b.turnout ?? -1; }
      else if (sortCol.startsWith("cand_")) {
        const uid = sortCol.slice(5);
        va = a.votes_valid ? (a.cand_votes[uid] || 0) / a.votes_valid : 0;
        vb = b.votes_valid ? (b.cand_votes[uid] || 0) / b.votes_valid : 0;
      }
      if (typeof va === "string") return va.localeCompare(vb) * sortDir;
      return (va - vb) * sortDir;
    });

    const thead = document.querySelector("#saluran-table thead tr");
    thead.innerHTML = `
      <th data-sort="dm">${t("col_dm")}</th>
      <th data-sort="pm">${t("col_pm")}</th>
      <th class="num" data-sort="saluran">${t("col_sal")}</th>
      <th class="num" data-sort="voters_total">${t("col_voters")}</th>
      <th class="num" data-sort="avg_age">${t("col_age")}</th>
      <th class="num" data-sort="chinese_pct">${t("col_eth")}</th>
      <th class="num" data-sort="turnout">${t("col_turnout")}</th>
      ${cands.map(c => `<th class="num" data-sort="cand_${c.uid}">${c.coalition}–${c.party} (%)</th>`).join("")}
    `;

    thead.querySelectorAll("th[data-sort]").forEach(th => {
      th.addEventListener("click", () => {
        const col = th.dataset.sort;
        if (sortCol === col) sortDir *= -1;
        else { sortCol = col; sortDir = (col === "dm" || col === "pm" || col === "saluran") ? 1 : -1; }
        renderSaluranTable();
      });
    });

    document.querySelector("#saluran-table tbody").innerHTML = rows.map(s => {
      const ethStr = s.chinese_pct != null
        ? `${s.chinese_pct.toFixed(0)} / ${s.malay_pct.toFixed(0)} / ${s.indian_pct.toFixed(0)}`
        : "—";
      return `
        <tr>
          <td>${s.dm}</td>
          <td style="max-width:240px;overflow:hidden;text-overflow:ellipsis" title="${s.pm}">${s.pm}</td>
          <td class="num">${s.saluran}</td>
          <td class="num">${s.voters_total > 0 ? fmt(s.voters_total) : "—"}</td>
          <td class="num">${s.avg_age != null ? s.avg_age.toFixed(1) : "—"}</td>
          <td class="num">${ethStr}</td>
          <td class="num">${s.turnout != null ? s.turnout.toFixed(1) + "%" : "—"}</td>
          ${cands.map(c => {
            const v = s.cand_votes[c.uid] || 0;
            const p = s.votes_valid ? (v / s.votes_valid * 100).toFixed(1) : "0.0";
            return `<td class="num">${fmt(v)} (${p}%)</td>`;
          }).join("")}
        </tr>`;
    }).join("");
  }

  function renderAll() {
    renderMastheadAndKPIs();
    renderInsights();
    renderDemographicsAndCompare();
    renderDM();
    renderSaluranChart();
    populateSaluranFilters();
    renderSaluranTable();
  }

  document.addEventListener("DOMContentLoaded", () => {
    initControls(
      () => renderAll(),
      () => renderSaluranChart()
    );

    document.querySelectorAll("[data-election-btn]").forEach(btn => {
      btn.addEventListener("click", () => {
        currentElection = btn.dataset.electionBtn;
        document.querySelectorAll("[data-election-btn]").forEach(b => b.classList.toggle("active", b === btn));
        renderAll();
      });
    });

    document.getElementById("sal-dm-filter").addEventListener("change", renderSaluranTable);
    document.getElementById("sal-num-filter").addEventListener("change", renderSaluranTable);
    document.getElementById("sal-search").addEventListener("input", renderSaluranTable);

    renderAll();
    observeReveals();
  });
})();
