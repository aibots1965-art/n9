(function () {
  const { t, fmt, fmtPct, coalitionColor, coalitionHex, badgeClass, initControls, observeReveals, animateBars } = window.NSN;
  const D = window.STATE_INDEX_DATA;
  const GEO = window.GEO || [];

  let currentElection = "se16";
  let mapCoalitionFilter = "ALL";
  let highlightFlips = false;
  let sortCol = "code";
  let sortDir = 1;

  const seatByName = {};
  D.seats.forEach(s => { seatByName[s.seat] = s; });

  function renderKPIs() {
    const is16 = currentElection === "se16";
    const stats = is16 ? D.se16_stats : D.se15_stats;
    const coals = is16 ? D.se16_coalitions : D.se15_coalitions;
    const otherCoals = is16 ? D.se15_coalitions : D.se16_coalitions;

    const topSeats = coals.filter(c => c[1] > 0).map(c => `${c[0]} ${c[1]}`).join(" · ");
    const popLeader = [...coals].sort((a, b) => b[3] - a[3])[0];
    const flippedCount = D.seats.filter(s => s.flipped).length;

    const kpi1Val = document.getElementById("kpi-seats-val");
    const kpi1Sub = document.getElementById("kpi-seats-sub");
    const kpi2Val = document.getElementById("kpi-turnout-val");
    const kpi2Sub = document.getElementById("kpi-turnout-sub");
    const kpi3Val = document.getElementById("kpi-pop-val");
    const kpi3Sub = document.getElementById("kpi-pop-sub");
    const kpi4Val = document.getElementById("kpi-flip-val");
    const kpi4Sub = document.getElementById("kpi-flip-sub");

    kpi1Val.textContent = topSeats;
    const stripEl = document.getElementById("kpi-seat-strip");
    if (stripEl) {
      stripEl.innerHTML = coals.filter(c => c[1] > 0).map(c =>
        `<span style="width:${(c[1] / 36 * 100).toFixed(2)}%;background:${coalitionColor(c[0])}" title="${c[0]}: ${c[1]} seats"></span>`
      ).join("");
    }
    const deltas = coals.filter(c => c[1] > 0).map(c => {
      const prev = otherCoals.find(x => x[0] === c[0]);
      const diff = prev ? c[1] - prev[1] : c[1];
      return `${c[0]} ${diff >= 0 ? "+" : ""}${diff}`;
    }).join(" · ");
    kpi1Sub.textContent = is16
      ? (window.NSN.lang === "zh" ? `对比 SE-15：${deltas}` : `vs SE-15: ${deltas}`)
      : (window.NSN.lang === "zh" ? "2023年8月12日州选结果" : "Polling day 2023-08-12");

    kpi2Val.textContent = fmtPct(stats.turnout);
    kpi2Sub.textContent = `${fmt(stats.issued)} / ${fmt(stats.voters)}`;

    kpi3Val.textContent = `${popLeader[0]} · ${popLeader[3].toFixed(2)}%`;
    kpi3Val.style.color = coalitionColor(popLeader[0]);
    kpi3Sub.textContent = `${fmt(popLeader[2])} ${window.NSN.lang === "zh" ? "票" : "votes"}`;

    kpi4Val.textContent = `${flippedCount} / 36`;
    const flipSummary = D.seats.filter(s => s.flipped).map(s => s.code).join(", ");
    kpi4Sub.textContent = flipSummary || "—";
  }

  function renderMap() {
    const container = document.getElementById("nsn-map-container");
    if (!GEO.length) return;

    let minLon = Infinity, maxLon = -Infinity, minLat = Infinity, maxLat = -Infinity;
    function scanRing(ring) {
      ring.forEach(([lon, lat]) => {
        if (lon < minLon) minLon = lon;
        if (lon > maxLon) maxLon = lon;
        if (lat < minLat) minLat = lat;
        if (lat > maxLat) maxLat = lat;
      });
    }
    GEO.forEach(item => {
      const g = item.g;
      if (g.type === "Polygon") g.coordinates.forEach(scanRing);
      else if (g.type === "MultiPolygon") g.coordinates.forEach(p => p.forEach(scanRing));
    });

    const W = 900, H = 600, pad = 24;
    const lonSpan = maxLon - minLon;
    const latSpan = maxLat - minLat;
    // Adjust longitude scale for ~2.75N latitude
    const cosLat = Math.cos(((minLat + maxLat) / 2) * Math.PI / 180);
    const scale = Math.min((W - 2 * pad) / (lonSpan * cosLat), (H - 2 * pad) / latSpan);
    const xOff = (W - lonSpan * cosLat * scale) / 2;
    const yOff = (H - latSpan * scale) / 2;

    function proj(lon, lat) {
      const x = xOff + (lon - minLon) * cosLat * scale;
      const y = H - yOff - (lat - minLat) * scale;
      return [x, y];
    }

    function geomToPath(g) {
      const polys = g.type === "Polygon" ? [g.coordinates] : g.coordinates;
      return polys.map(poly =>
        poly.map(ring =>
          ring.map(([lon, lat], idx) => {
            const [x, y] = proj(lon, lat);
            return `${idx === 0 ? "M" : "L"}${x.toFixed(1)},${y.toFixed(1)}`;
          }).join("") + "Z"
        ).join(" ")
      ).join(" ");
    }

    let pathsHtml = "";
    let labelsHtml = "";

    GEO.forEach((item, idx) => {
      const s = seatByName[item.seat];
      if (!s) return;
      const ed = s[currentElection];
      const coal = ed.coalition;
      const fill = coalitionHex(coal);
      const dimmed = mapCoalitionFilter !== "ALL" && coal !== mapCoalitionFilter;
      const flipCls = highlightFlips && s.flipped ? " flipped-ring" : "";
      const dimCls = dimmed ? " dimmed" : "";
      const delay = (idx * 0.012).toFixed(3);

      const d = geomToPath(item.g);
      pathsHtml += `<path class="map-seat-poly${dimCls}${flipCls}" data-seat="${s.seat}" data-code="${s.code}" d="${d}" fill="${fill}" fill-opacity="0.86" style="animation: fadeSlideUp 0.45s var(--ease) ${delay}s both"></path>`;

      if (item.lx != null && item.ly != null) {
        const [lx, ly] = proj(item.lx, item.ly);
        labelsHtml += `<text class="map-seat-label" x="${lx.toFixed(1)}" y="${ly.toFixed(1)}">${s.code}</text>`;
      }
    });

    container.innerHTML = `<svg class="nsn-map-svg" viewBox="0 0 ${W} ${H}" role="img" aria-label="Negeri Sembilan DUN Seat Map">${pathsHtml}${labelsHtml}</svg>`;

    const tooltip = document.getElementById("map-tooltip");
    container.querySelectorAll(".map-seat-poly").forEach(poly => {
      poly.addEventListener("mouseenter", (e) => {
        const s = seatByName[poly.dataset.seat];
        if (!s) return;
        const ed = s[currentElection];
        const prev = s[currentElection === "se16" ? "se15" : "se16"];
        const statusText = s.flipped
          ? `<span style="color:#f59e0b;font-weight:600">${t("flipped")} (${s.se15.coalition} → ${s.se16.coalition})</span>`
          : `<span>${t("retained")} (${ed.coalition})</span>`;

        tooltip.innerHTML = `
          <div style="font-weight:700;margin-bottom:0.25rem;display:flex;justify-content:space-between;gap:0.5rem">
            <span>${s.seat}</span>
            <span class="badge ${badgeClass(ed.coalition)}">${ed.coalition}–${ed.party}</span>
          </div>
          <div style="margin-bottom:0.2rem"><strong>${ed.winner}</strong></div>
          <div class="mono" style="font-size:0.78rem;color:var(--text-muted)">
            ${fmt(ed.votes)} (${ed.votes_perc.toFixed(1)}%) · Maj: ${fmt(ed.majority)} (${ed.majority_perc.toFixed(1)}%)<br/>
            ${t("col_turnout")}: ${ed.turnout.toFixed(2)}% · ${statusText}
          </div>
        `;
        tooltip.classList.add("visible");
        moveTooltip(e);
      });

      poly.addEventListener("mousemove", moveTooltip);
      poly.addEventListener("mouseleave", () => tooltip.classList.remove("visible"));
      poly.addEventListener("click", () => {
        window.location.href = `seats/${poly.dataset.code}.html`;
      });
    });

    function moveTooltip(e) {
      const padX = 14, padY = 14;
      let left = e.clientX + padX;
      let top = e.clientY + padY;
      if (left + 260 > window.innerWidth) left = e.clientX - 250;
      if (top + 130 > window.innerHeight) top = e.clientY - 120;
      tooltip.style.left = left + "px";
      tooltip.style.top = top + "px";
    }
  }

  function renderStateBars() {
    const seatsEl = document.getElementById("state-seats-bars");
    const votesEl = document.getElementById("state-votes-bars");

    const map15 = Object.fromEntries(D.se15_coalitions.map(c => [c[0], c]));
    seatsEl.innerHTML = D.se16_coalitions.filter(c => c[1] > 0 || (map15[c[0]] && map15[c[0]][1] > 0)).map(c => {
      const name = c[0], s16 = c[1], s15 = map15[name] ? map15[name][1] : 0;
      const diff = s16 - s15;
      const diffStr = diff === 0 ? "0" : (diff > 0 ? `+${diff}` : `${diff}`);
      const w16 = (s16 / 36 * 100).toFixed(1);
      const w15 = (s15 / 36 * 100).toFixed(1);
      return `
        <div class="bar-row">
          <div class="bar-meta">
            <span><span class="badge ${badgeClass(name)}">${name}</span></span>
            <span class="mono">SE-16: <strong>${s16}</strong> (${diffStr}) · SE-15: ${s15}</span>
          </div>
          <div class="bar-track" style="margin-bottom:4px">
            <div class="bar-fill" data-width="${w16}" style="width:0%;background:${coalitionColor(name)}"></div>
          </div>
          <div class="bar-track" style="height:5px;opacity:0.45">
            <div class="bar-fill" data-width="${w15}" style="width:0%;background:${coalitionColor(name)}"></div>
          </div>
        </div>`;
    }).join("");

    votesEl.innerHTML = D.se16_coalitions.map(c => {
      const name = c[0], v16 = c[2], p16 = c[3], p15 = map15[name] ? map15[name][3] : 0;
      const diff = p16 - p15;
      const diffStr = (diff >= 0 ? "+" : "") + diff.toFixed(2) + "%";
      return `
        <div class="bar-row">
          <div class="bar-meta">
            <span><span class="badge ${badgeClass(name)}">${name}</span></span>
            <span class="mono">SE-16: <strong>${p16.toFixed(2)}%</strong> (${diffStr}) · ${fmt(v16)}</span>
          </div>
          <div class="bar-track" style="margin-bottom:4px">
            <div class="bar-fill" data-width="${p16}" style="width:0%;background:${coalitionColor(name)}"></div>
          </div>
          <div class="bar-track" style="height:5px;opacity:0.45">
            <div class="bar-fill" data-width="${p15}" style="width:0%;background:${coalitionColor(name)}"></div>
          </div>
        </div>`;
    }).join("");

    animateBars(seatsEl);
    animateBars(votesEl);
  }

  function renderSeatsTable() {
    const q = (document.getElementById("seat-search").value || "").toLowerCase();
    const cf = document.getElementById("seat-coalition-filter").value;
    const is16 = currentElection === "se16";

    let rows = D.seats.filter(s => {
      const ed = s[currentElection];
      if (cf === "FLIPPED" && !s.flipped) return false;
      if (cf !== "ALL" && cf !== "FLIPPED" && ed.coalition !== cf) return false;
      if (q) {
        const hay = `${s.seat} ${s.code} ${ed.winner} ${ed.party} ${ed.coalition}`.toLowerCase();
        if (!hay.includes(q)) return false;
      }
      return true;
    });

    rows.sort((a, b) => {
      const ea = a[currentElection], eb = b[currentElection];
      let va, vb;
      if (sortCol === "code") { va = a.code; vb = b.code; }
      else if (sortCol === "winner") { va = ea.winner; vb = eb.winner; }
      else if (sortCol === "party") { va = ea.coalition; vb = eb.coalition; }
      else if (sortCol === "voters") { va = ea.voters; vb = eb.voters; }
      else if (sortCol === "turnout") { va = ea.turnout; vb = eb.turnout; }
      else if (sortCol === "votes_perc") { va = ea.votes_perc; vb = eb.votes_perc; }
      else if (sortCol === "majority_perc") { va = ea.majority_perc; vb = eb.majority_perc; }
      else if (sortCol === "flipped") { va = a.flipped ? 1 : 0; vb = b.flipped ? 1 : 0; }
      if (typeof va === "string") return va.localeCompare(vb) * sortDir;
      return (va - vb) * sortDir;
    });

    const tbody = document.querySelector("#all-seats-table tbody");
    tbody.innerHTML = rows.map(s => {
      const ed = s[currentElection];
      const other = s[is16 ? "se15" : "se16"];
      const statusHtml = s.flipped
        ? `<span class="badge" style="background:rgba(245,158,11,0.16);color:#d97706">${t("flipped")} (${s.se15.coalition}→${s.se16.coalition})</span>`
        : `<span style="color:var(--text-muted);font-size:0.78rem">${t("retained")}</span>`;
      return `
        <tr class="clickable-row" data-href="seats/${s.code}.html">
          <td><a class="seat-link" href="seats/${s.code}.html">${s.seat}</a></td>
          <td>${ed.winner}</td>
          <td><span class="badge ${badgeClass(ed.coalition)}">${ed.coalition}–${ed.party}</span></td>
          <td class="num">${fmt(ed.voters)}</td>
          <td class="num">${ed.turnout.toFixed(2)}%</td>
          <td class="num">${fmt(ed.votes)} (${ed.votes_perc.toFixed(1)}%)</td>
          <td class="num">${fmt(ed.majority)} (${ed.majority_perc.toFixed(1)}%)</td>
          <td><span class="badge ${badgeClass(other.coalition)}">${other.coalition}–${other.party}</span></td>
          <td>${statusHtml}</td>
        </tr>`;
    }).join("");

    tbody.querySelectorAll("tr.clickable-row").forEach(tr => {
      tr.addEventListener("click", () => {
        window.location.href = tr.dataset.href;
      });
    });
  }

  function renderAll() {
    renderKPIs();
    renderMap();
    renderStateBars();
    renderSeatsTable();
  }

  document.addEventListener("DOMContentLoaded", () => {
    initControls(
      () => renderAll(),
      () => renderMap()
    );

    document.querySelectorAll("[data-election-btn]").forEach(btn => {
      btn.addEventListener("click", () => {
        currentElection = btn.dataset.electionBtn;
        document.querySelectorAll("[data-election-btn]").forEach(b => b.classList.toggle("active", b === btn));
        renderAll();
      });
    });

    document.querySelectorAll("[data-map-coal]").forEach(btn => {
      btn.addEventListener("click", () => {
        mapCoalitionFilter = btn.dataset.mapCoal;
        document.querySelectorAll("[data-map-coal]").forEach(b => b.classList.toggle("active", b === btn));
        renderMap();
      });
    });

    const flipBtn = document.getElementById("btn-highlight-flips");
    if (flipBtn) {
      flipBtn.addEventListener("click", () => {
        highlightFlips = !highlightFlips;
        flipBtn.classList.toggle("active", highlightFlips);
        renderMap();
      });
    }

    document.getElementById("seat-search").addEventListener("input", renderSeatsTable);
    document.getElementById("seat-coalition-filter").addEventListener("change", renderSeatsTable);

    document.querySelectorAll("#all-seats-table th[data-sort]").forEach(th => {
      th.addEventListener("click", () => {
        const col = th.dataset.sort;
        if (sortCol === col) sortDir *= -1;
        else { sortCol = col; sortDir = col === "code" ? 1 : -1; }
        renderSeatsTable();
      });
    });

    renderAll();
    observeReveals();
  });
})();
