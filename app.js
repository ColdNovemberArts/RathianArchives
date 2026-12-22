(() => {
  const brData = window.BAN_LIST_DATA;
  const llData = window.LL_DATA;
  if (!brData || !llData) {
    document.body.innerHTML = "<p style='padding:2rem;color:#dc4c46'>Error: data scripts failed to load.</p>";
    return;
  }

  const DAY_MS = 86400000;
  const toUtcMs = (iso) => Date.parse(`${iso}T00:00:00Z`);
  const todayIso = () => new Date().toISOString().slice(0, 10);
  const esc = (s = "") => String(s).replace(/[&<>"']/g, (c) => (
    { "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]
  ));

  document.getElementById("lastUpdated").textContent =
    `B&R Data: ${brData.lastUpdated} · Living Legend Data: ${llData.lastUpdated}`;

  // --- Tabs ---
  document.querySelectorAll(".tab-btn").forEach((btn) => {
    btn.addEventListener("click", () => {
      document.querySelectorAll(".tab-btn, .tab-panel").forEach((el) => el.classList.remove("active"));
      btn.classList.add("active");
      document.getElementById(btn.dataset.tab).classList.add("active");
    });
  });

  // --- Color helper ---
  function expandColors(str = "All") {
    const low = str.toLowerCase();
    if (low === "all" || !low.trim()) return ["Red", "Yellow", "Blue", "Pitchless"];
    return str.split(",").map((c) => c.trim()).filter(Boolean);
  }

  function evaluateFormatStatus(card, format, asOfIso) {
    if (format === "Silver Age" && asOfIso < brData.silverAgeEffectiveStart) {
      return { status: "na", label: "Pre-format", totalDays: 0, bannedColors: [] };
    }
    const asOfMs = toUtcMs(asOfIso);
    const evts = card.events
      .filter((e) => e.format === format && e.date <= asOfIso)
      .sort((a, b) => a.date.localeCompare(b.date));

    const colorState = new Map();
    const intervals = [];
    const activeStart = new Map();

    for (const e of evts) {
      const cols = expandColors(e.colors);
      for (const c of cols) {
        colorState.set(c, e.status);
        if (e.status === "banned" && !activeStart.has(c)) {
          activeStart.set(c, toUtcMs(e.date));
        } else if (e.status === "unbanned" && activeStart.has(c)) {
          intervals.push([activeStart.get(c), toUtcMs(e.date)]);
          activeStart.delete(c);
        }
      }
    }
    for (const start of activeStart.values()) {
      if (asOfMs >= start) intervals.push([start, asOfMs]);
    }

    // Merge overlapping intervals so any banned pitch color counts once per day
    intervals.sort((a, b) => a[0] - b[0]);
    const merged = [];
    for (const [s, e] of intervals) {
      if (!merged.length || s > merged[merged.length - 1][1]) merged.push([s, e]);
      else merged[merged.length - 1][1] = Math.max(merged[merged.length - 1][1], e);
    }
    const totalDays = merged.reduce((sum, [s, e]) => sum + Math.max(0, Math.round((e - s) / DAY_MS)), 0);

    const bannedColors = [...colorState.entries()].filter(([, st]) => st === "banned").map(([c]) => c);
    const restrictedColors = [...colorState.entries()].filter(([, st]) => st === "restricted").map(([c]) => c);

    if (bannedColors.length) {
      const partial = bannedColors.length < 4 && !bannedColors.includes("Pitchless");
      return {
        status: "banned",
        label: partial ? `Banned (${bannedColors.join("/")})` : "Banned",
        totalDays,
        bannedColors
      };
    }
    if (restrictedColors.length) {
      return { status: "restricted", label: `Restricted (${restrictedColors.join("/")})`, totalDays, bannedColors: [] };
    }
    return { status: "legal", label: "Legal", totalDays, bannedColors: [] };
  }

  // --- Tab 1: Banned & Restricted ---
  const cardSearch = document.getElementById("cardSearch");
  const formatFilter = document.getElementById("formatFilter");
  const asOfDate = document.getElementById("asOfDate");
  const cardList = document.getElementById("cardList");
  const cardDetail = document.getElementById("cardDetail");
  asOfDate.value = todayIso();
  let selectedCardName = null;

  function renderCards() {
    const q = cardSearch.value.trim().toLowerCase();
    const fmt = formatFilter.value;
    const dateVal = asOfDate.value || todayIso();

    const filtered = brData.cards.filter((card) => {
      if (q && !card.name.toLowerCase().includes(q)) return false;
      if (fmt !== "all") return card.events.some((e) => e.format === fmt);
      return true;
    }).sort((a, b) => a.name.localeCompare(b.name));

    cardList.innerHTML = filtered.length ? filtered.map((card) => {
      const formatsToShow = fmt === "all" ? ["Classic Constructed", "Silver Age"] : [fmt];
      const badges = formatsToShow.map((f) => {
        const res = evaluateFormatStatus(card, f, dateVal);
        const tag = f === "Classic Constructed" ? "CC" : "SA";
        return `<span class="badge ${res.status}">${tag}: ${esc(res.label)}</span>`;
      }).join("");
      const sel = card.name === selectedCardName ? "selected" : "";
      return `<div class="card-item ${sel}" data-card="${esc(card.name)}"><h3>${esc(card.name)}</h3>${badges}</div>`;
    }).join("") : `<p class="muted">No matching cards found.</p>`;

    cardList.querySelectorAll(".card-item").forEach((el) => {
      el.addEventListener("click", () => {
        selectedCardName = el.dataset.card;
        renderCards();
        renderCardDetail(brData.cards.find((c) => c.name === selectedCardName), dateVal);
      });
    });

    if (selectedCardName) {
      const current = brData.cards.find((c) => c.name === selectedCardName);
      if (current) renderCardDetail(current, dateVal);
    }
  }

  function renderCardDetail(card, dateVal) {
    const cc = evaluateFormatStatus(card, "Classic Constructed", dateVal);
    const sa = evaluateFormatStatus(card, "Silver Age", dateVal);
    const rows = [...card.events].sort((a, b) => a.date.localeCompare(b.date)).map((e) => `
      <li>
        <strong>${esc(e.date)}</strong> · ${esc(e.format)}
        <span class="badge ${esc(e.status)}">${esc(e.status.toUpperCase())}</span>
        (${esc(e.colors)})
        ${e.note ? `<div class="muted">${esc(e.note)}</div>` : ""}
        ${e.url ? `<div><a href="${esc(e.url)}" target="_blank" rel="noopener" style="color:#d97736">Official announcement</a></div>` : ""}
      </li>`).join("");

    cardDetail.innerHTML = `
      <h2>${esc(card.name)}</h2>
      <p class="muted">Evaluated as of <strong>${esc(dateVal)}</strong></p>
      <p>
        <strong>Classic Constructed:</strong> <span class="badge ${cc.status}">${esc(cc.label)}</span>
        · <strong>${cc.totalDays}</strong> total days banned<br/>
        <strong>Silver Age:</strong> <span class="badge ${sa.status}">${esc(sa.label)}</span>
        · <strong>${sa.totalDays}</strong> total days banned
      </p>
      <ul class="timeline">${rows}</ul>`;
  }

  cardSearch.addEventListener("input", renderCards);
  formatFilter.addEventListener("change", renderCards);
  asOfDate.addEventListener("change", renderCards);
  document.getElementById("clearDateBtn").addEventListener("click", () => {
    asOfDate.value = todayIso();
    renderCards();
  });

  // --- Tab 2: Living Legend Leaderboard + Chart + Estimator ---
  const heroSearch = document.getElementById("heroSearch");
  const llBody = document.querySelector("#llTable tbody");
  const heroDetail = document.getElementById("heroDetail");
  let selectedHeroName = null;
  let heroChart = null;

  function renderLeaderboard() {
    const q = heroSearch.value.trim().toLowerCase();
    const sorted = [...llData.activeHeroes]
      .sort((a, b) => b.points - a.points)
      .filter((h) => !q || h.name.toLowerCase().includes(q));

    llBody.innerHTML = sorted.map((h, idx) => {
      const rem = Math.max(0, llData.threshold - h.points);
      const sel = h.name === selectedHeroName ? "selected" : "";
      return `
        <tr class="${sel}" data-hero="${esc(h.name)}">
          <td>${idx + 1}</td>
          <td><strong>${esc(h.name)}</strong><div class="muted">${esc(h.weapon || "")}</div></td>
          <td>${h.multiplier}x</td>
          <td>${Number(h.points.toFixed(2))}</td>
          <td>${Number(rem.toFixed(2))}</td>
        </tr>`;
    }).join("");

    llBody.querySelectorAll("tr").forEach((tr) => {
      tr.addEventListener("click", () => {
        selectedHeroName = tr.dataset.hero;
        renderLeaderboard();
        renderHeroDetail(llData.activeHeroes.find((h) => h.name === selectedHeroName));
      });
    });
  }

  function renderHeroDetail(hero) {
    if (!hero) return;
    const remaining = Math.max(0, llData.threshold - hero.points);
    heroDetail.innerHTML = `
      <h2>${esc(hero.name)}</h2>
      <p class="muted">Signature Weapon: ${esc(hero.weapon || "N/A")} · Current Points: <strong>${hero.points}</strong> / ${llData.threshold} (${remaining.toFixed(2)} remaining)</p>
      <div class="chart-box"><canvas id="heroChartCanvas"></canvas></div>
      <div class="custom-est">
        <label>Multiplier:
          <select id="multOverride">
            <option value="0.75" ${hero.multiplier === 0.75 ? "selected" : ""}>0.75x (&lt;1 yr)</option>
            <option value="1" ${hero.multiplier === 1 ? "selected" : ""}>1.0x (1–2 yrs)</option>
            <option value="1.5" ${hero.multiplier === 1.5 ? "selected" : ""}>1.5x (2+ yrs)</option>
          </select>
        </label>
        <label>PQ/RTN Events this season:
          <input id="seasonEventCount" type="number" min="1" value="250" />
        </label>
      </div>
      <div id="estResults" class="est-grid"></div>`;

    const drawEstimates = () => {
      const mult = Number(document.getElementById("multOverride").value);
      const count = Math.max(1, Number(document.getElementById("seasonEventCount").value) || 250);
      const poolPerEvent = 1500 / count;
      const items = [
        ...llData.eventBasePoints,
        { label: `PQ / RTN (${count} events)`, points: poolPerEvent }
      ];
      document.getElementById("estResults").innerHTML = items.map((ev) => {
        const eff = ev.points * mult;
        const wins = remaining === 0 ? 0 : Math.ceil(remaining / eff);
        return `<div class="est-box">${esc(ev.label)}<strong>${wins} win${wins === 1 ? "" : "s"}</strong><span class="muted">${eff.toFixed(2)} pts/win</span></div>`;
      }).join("");
    };

    document.getElementById("multOverride").addEventListener("change", drawEstimates);
    document.getElementById("seasonEventCount").addEventListener("input", drawEstimates);
    drawEstimates();

    // Render Chart.js line graph
    const ctx = document.getElementById("heroChartCanvas");
    if (heroChart) heroChart.destroy();
    const pts = (hero.history || [{ date: llData.lastUpdated, points: hero.points }])
      .slice().sort((a, b) => a.date.localeCompare(b.date));
    heroChart = new Chart(ctx, {
      type: "line",
      data: {
        labels: pts.map((p) => p.date),
        datasets: [
          {
            label: "LL Points",
            data: pts.map((p) => p.points),
            borderColor: "#d97736",
            backgroundColor: "rgba(217,119,54,0.18)",
            tension: 0.25,
            fill: true
          },
          {
            label: "Ascension (1,000)",
            data: pts.map(() => llData.threshold),
            borderColor: "#dc4c46",
            borderDash: [6, 6],
            pointRadius: 0
          }
        ]
      },
      options: {
        responsive: true,
        maintainAspectRatio: false,
        scales: { y: { beginAtZero: true, suggestedMax: 1050 } }
      }
    });
  }

  heroSearch.addEventListener("input", renderLeaderboard);

  // --- Tab 3: Ascended Living Legend Heroes ---
  const ascendedSearch = document.getElementById("ascendedSearch");
  const ascendedGrid = document.getElementById("ascendedGrid");

  function renderAscended() {
    const q = ascendedSearch.value.trim().toLowerCase();
    const list = llData.ascendedHeroes.filter((h) => !q || h.name.toLowerCase().includes(q));
    ascendedGrid.innerHTML = list.map((h) => `
      <div class="card-item">
        <h3>${esc(h.name)}</h3>
        <div class="muted">Weapon: ${esc(h.weapon || "N/A")}</div>
        ${h.points ? `<div>Final Points: <strong>${h.points}</strong></div>` : ""}
        ${h.effectiveDate ? `<div class="muted">Retired: ${esc(h.effectiveDate)}</div>` : ""}
      </div>`).join("");
  }

  ascendedSearch.addEventListener("input", renderAscended);

  renderCards();
  renderLeaderboard();
  renderAscended();
})();