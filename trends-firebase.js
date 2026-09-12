(function () {
  const firebaseApi = window.uptrendFirebase;
  const seedGames = window.UPTREND_FIREBASE_SEED && Array.isArray(window.UPTREND_FIREBASE_SEED.games)
    ? window.UPTREND_FIREBASE_SEED.games
    : [];
  const weeklyVisuals = window.UPTREND_GAME_VISUALS || null;
  const activityKey = "uptrend_user_activity_v1";
  const chartColors = ["#86efac", "#67e8f9", "#fbbf24", "#c4b5fd", "#fda4af", "#93c5fd"];

  const byId = (id) => document.getElementById(id);
  const setText = (id, value) => {
    const element = byId(id);
    if (element) element.textContent = value;
  };
  const escapeHtml = (value) =>
    String(value ?? "")
      .replace(/&/g, "&amp;")
      .replace(/"/g, "&quot;")
      .replace(/</g, "&lt;")
      .replace(/>/g, "&gt;");
  const normalize = (value) =>
    String(value || "")
      .toLowerCase()
      .replace(/[^a-z0-9]+/g, " ")
      .replace(/\s+/g, " ")
      .trim();
  const readActivity = () => {
    try {
      const parsed = JSON.parse(localStorage.getItem(activityKey) || "{}");
      return {
        searches: Array.isArray(parsed.searches) ? parsed.searches : [],
        games: Array.isArray(parsed.games) ? parsed.games : [],
        actions: Array.isArray(parsed.actions) ? parsed.actions : []
      };
    } catch (error) {
      return { searches: [], games: [], actions: [] };
    }
  };
  const countEntries = (items, pick, limit = 8) => {
    const counts = new Map();
    items.forEach((item) => {
      const values = [].concat(pick(item) || []);
      values.forEach((raw) => {
        const value = String(raw || "").trim();
        if (!value || value === "all" || value === "?") return;
        counts.set(value, (counts.get(value) || 0) + 1);
      });
    });
    return [...counts.entries()].sort((a, b) => b[1] - a[1] || a[0].localeCompare(b[0])).slice(0, limit);
  };
  const activityInterests = (activity) => countEntries([
    ...activity.searches,
    ...activity.games
  ], (item) => [
    item.query,
    item.genre,
    item.tag,
    ...(Array.isArray(item.tags) ? item.tags : [])
  ], 10);
  const gameText = (game) => normalize([
    game.title,
    game.genre,
    game.trajectory,
    game.breakoutLabel,
    ...(Array.isArray(game.sourceMix) ? game.sourceMix : [])
  ].join(" "));
  const scoreTrend = (game, interestTerms) => {
    const text = gameText(game);
    const interestScore = interestTerms.reduce((score, term) => {
      const normalized = normalize(term);
      if (!normalized) return score;
      if (text.includes(normalized)) return score + 14;
      const words = normalized.split(" ").filter((word) => word.length > 2);
      return score + words.filter((word) => text.includes(word)).length * 3;
    }, 0);
    const momentum = Number(game.monthlyChangePct || 0) + Number(game.weeklyChangePct || 0) * 0.7;
    const trajectoryBoost = game.trajectory === "upcoming-hit" ? 18 : game.trajectory === "growing" ? 12 : game.trajectory === "dropping" ? -10 : 4;
    return interestScore + momentum + trajectoryBoost - Number(game.rank || 0) * 0.4;
  };
  const toneClass = (trajectory) => {
    if (trajectory === "growing") return "pill-green";
    if (trajectory === "upcoming-hit") return "pill-blue";
    if (trajectory === "dropping") return "pill-rose";
    return "pill-amber";
  };
  const toneLabel = (trajectory) => {
    if (trajectory === "growing") return "Growing";
    if (trajectory === "upcoming-hit") return "Upcoming hit";
    if (trajectory === "dropping") return "Cooling";
    return "Stable";
  };
  const matchLabel = (score) => {
    if (score >= 95) return "Elite match";
    if (score >= 65) return "Strong match";
    if (score >= 35) return "Good match";
    return "Global pick";
  };
  const viewerReason = (item) => {
    const month = Number(item.monthlyChangePct || 0);
    const week = Number(item.weeklyChangePct || 0);
    if (item.trajectory === "upcoming-hit") return "Breakout signal with strong growth potential.";
    if (item.trajectory === "growing" && month >= 25) return "Fast monthly growth with rising attention.";
    if (week > month && week > 10) return "Recent weekly movement is accelerating.";
    if (item.trajectory === "dropping") return "Large game, but current trend is cooling.";
    return item.breakoutLabel || "Stable trend with useful viewer signal.";
  };
  const gameLink = (item) =>
    item.sourceUrl || `https://www.google.com/search?q=${encodeURIComponent(`${item.title || "trending game"} game official page`)}`;
  const setupCanvas = (id) => {
    const canvas = byId(id);
    if (!canvas || !canvas.getContext) return null;
    const rect = canvas.getBoundingClientRect();
    const ratio = window.devicePixelRatio || 1;
    canvas.width = Math.max(1, Math.floor(rect.width * ratio));
    canvas.height = Math.max(1, Math.floor(rect.height * ratio));
    const ctx = canvas.getContext("2d");
    ctx.setTransform(ratio, 0, 0, ratio, 0, 0);
    return { ctx, width: rect.width, height: rect.height };
  };
  const drawLabel = (ctx, text, x, y, color = "#dffaf5", size = 11, align = "left") => {
    ctx.fillStyle = color;
    ctx.font = `800 ${size}px Inter, Arial, sans-serif`;
    ctx.textAlign = align;
    ctx.fillText(text, x, y);
  };
  const drawLineChart = (id, values) => {
    const chart = setupCanvas(id);
    if (!chart || values.length < 2) return;
    const { ctx, width, height } = chart;
    const pad = 34;
    const top = 20;
    const bottom = height - 34;
    const min = Math.min(...values.map((item) => item.value), 0);
    const max = Math.max(...values.map((item) => item.value), 1);
    const span = Math.max(1, max - min);
    ctx.clearRect(0, 0, width, height);
    ctx.strokeStyle = "rgba(223, 250, 245, 0.12)";
    for (let i = 0; i < 4; i += 1) {
      const y = top + ((bottom - top) / 3) * i;
      ctx.beginPath();
      ctx.moveTo(pad, y);
      ctx.lineTo(width - pad, y);
      ctx.stroke();
    }
    const points = values.map((item, index) => ({
      x: pad + ((width - pad * 2) / (values.length - 1)) * index,
      y: bottom - ((item.value - min) / span) * (bottom - top)
    }));
    ctx.beginPath();
    points.forEach((point, index) => index ? ctx.lineTo(point.x, point.y) : ctx.moveTo(point.x, point.y));
    ctx.strokeStyle = "#67e8f9";
    ctx.lineWidth = 3;
    ctx.stroke();
    points.forEach((point, index) => {
      ctx.beginPath();
      ctx.arc(point.x, point.y, 4, 0, Math.PI * 2);
      ctx.fillStyle = chartColors[index % chartColors.length];
      ctx.fill();
    });
    values.slice(0, 5).forEach((item, index) => {
      drawLabel(ctx, item.label, pad + index * ((width - pad * 2) / 4), height - 10, "rgba(223, 250, 245, 0.72)", 10, index === 0 ? "left" : "center");
    });
  };
  const drawBarChart = (id, entries) => {
    const chart = setupCanvas(id);
    if (!chart) return;
    const { ctx, width, height } = chart;
    const values = entries.length ? entries : [{ label: "Trend", value: 1 }];
    const max = Math.max(...values.map((item) => item.value), 1);
    const pad = 28;
    const gap = 10;
    const barWidth = (width - pad * 2 - gap * (values.length - 1)) / values.length;
    const maxHeight = height - 56;
    ctx.clearRect(0, 0, width, height);
    values.forEach((entry, index) => {
      const x = pad + index * (barWidth + gap);
      const h = Math.max(8, (entry.value / max) * maxHeight);
      const y = height - 30 - h;
      ctx.fillStyle = chartColors[index % chartColors.length];
      ctx.fillRect(x, y, barWidth, h);
      drawLabel(ctx, String(entry.value), x + barWidth / 2, y - 6, "#f7fffe", 10, "center");
      drawLabel(ctx, entry.label.slice(0, 8), x + barWidth / 2, height - 10, "rgba(223, 250, 245, 0.74)", 9, "center");
    });
  };
  const drawPieChart = (id, entries) => {
    const chart = setupCanvas(id);
    if (!chart) return;
    const { ctx, width, height } = chart;
    const values = entries.length ? entries : [{ label: "Stable", value: 1 }];
    const total = values.reduce((sum, item) => sum + item.value, 0) || 1;
    const radius = Math.min(width, height) * 0.28;
    const cx = width * 0.34;
    const cy = height * 0.5;
    let start = -Math.PI / 2;
    ctx.clearRect(0, 0, width, height);
    values.forEach((entry, index) => {
      const angle = (entry.value / total) * Math.PI * 2;
      ctx.beginPath();
      ctx.moveTo(cx, cy);
      ctx.arc(cx, cy, radius, start, start + angle);
      ctx.closePath();
      ctx.fillStyle = chartColors[index % chartColors.length];
      ctx.fill();
      start += angle;
    });
    values.slice(0, 4).forEach((entry, index) => {
      const y = 48 + index * 24;
      ctx.fillStyle = chartColors[index % chartColors.length];
      ctx.fillRect(width * 0.62, y - 10, 12, 12);
      drawLabel(ctx, `${entry.label} ${entry.value}`, width * 0.62 + 18, y, "#dffaf5", 11);
    });
  };
  const renderCards = (items) => {
    const gridEl = byId("trendCards");
    if (!gridEl) return;
    gridEl.innerHTML = items.map((item, index) => `
      <article class="trend-card${index === 0 ? " trend-card-featured" : ""}">
        <a class="trend-card-art" href="${escapeHtml(gameLink(item))}" target="_blank" rel="noopener noreferrer">
          ${item.imageUrl ? `<img src="${escapeHtml(item.imageUrl)}" alt="${escapeHtml(item.title)} trend art" onerror="this.style.display='none';">` : `<span>${escapeHtml(item.title || "Trend")}</span>`}
        </a>
        <div class="trend-card-body">
          <div class="flex flex-wrap items-center gap-2">
            <span class="pill ${toneClass(item.trajectory)}">${toneLabel(item.trajectory)}</span>
            <span class="pill pill-blue">${index === 0 ? "Top pick" : `#${index + 1}`}</span>
            <span class="pill pill-green">${matchLabel(Number(item.viewerScore || item.trendScore || 0))}</span>
          </div>
          <h3>${escapeHtml(item.title)}</h3>
          <p>${escapeHtml(viewerReason(item))}</p>
          <div class="progress-track"><div class="progress-fill" style="width:${Math.max(10, Math.min(100, 50 + Number(item.monthlyChangePct || 0)))}%"></div></div>
          <div class="trend-meta">
            <span>${escapeHtml(item.genre || "?")}</span>
            <span>${Number(item.weeklyChangePct || 0) >= 0 ? "+" : ""}${item.weeklyChangePct || 0}% week</span>
            <span>${Number(item.monthlyChangePct || 0) >= 0 ? "+" : ""}${item.monthlyChangePct || 0}% month</span>
            <span>${Math.round(Number(item.viewerScore || item.trendScore || 0))} score</span>
          </div>
        </div>
      </article>
    `).join("");
  };
  const renderRail = (items) => {
    const track = byId("trendRailTrack");
    if (!track) return;
    const sourceItems = items.length ? items : seedGames;
    const railItems = sourceItems.length >= 20
      ? sourceItems.slice(0, 20)
      : Array.from({ length: Math.max(1, 20) }, (_, index) => sourceItems[index % sourceItems.length]).filter(Boolean);
    setText("trendRailStatus", "Auto-rolling 20 trending games. Click or drag to stop and control it.");
    track.innerHTML = railItems.map((item, index) => `
      <a class="trend-rail-card" href="${escapeHtml(gameLink(item))}" target="_blank" rel="noopener noreferrer">
        <span class="trend-rail-rank">#${index + 1}</span>
        <div class="trend-rail-image">
          ${item.imageUrl ? `<img src="${escapeHtml(item.imageUrl)}" alt="${escapeHtml(item.title || "Trending game")} artwork" onerror="this.style.display='none';">` : `<span>${escapeHtml(item.title || "Trend")}</span>`}
        </div>
        <div class="trend-rail-copy">
          <strong>${escapeHtml(item.title || "Trending game")}</strong>
          <span>${escapeHtml(item.genre || "Game")} / ${Number(item.monthlyChangePct || 0) >= 0 ? "+" : ""}${item.monthlyChangePct || 0}% month</span>
        </div>
      </a>
    `).join("");
  };
  const bindRailDragging = () => {
    const viewport = byId("trendRailViewport");
    if (!viewport || viewport.dataset.dragBound === "true") return;
    viewport.dataset.dragBound = "true";
    let dragging = false;
    let paused = false;
    let resumeTimer = 0;
    let lastFrame = 0;
    let startX = 0;
    let startScroll = 0;
    let pointerActive = false;
    let suppressClick = false;
    const pauseRail = () => {
      paused = true;
      window.clearTimeout(resumeTimer);
    };
    const resumeRailSoon = () => {
      window.clearTimeout(resumeTimer);
      resumeTimer = window.setTimeout(() => {
        if (!dragging) paused = false;
      }, 2500);
    };
    const animate = (time) => {
      if (!lastFrame) lastFrame = time;
      const delta = time - lastFrame;
      lastFrame = time;
      if (!paused && !dragging && viewport.scrollWidth > viewport.clientWidth) {
        viewport.scrollLeft += delta * 0.035;
        if (viewport.scrollLeft >= viewport.scrollWidth - viewport.clientWidth - 2) {
          viewport.scrollLeft = 0;
        }
      }
      window.requestAnimationFrame(animate);
    };
    viewport.addEventListener("pointerdown", (event) => {
      pointerActive = true;
      dragging = false;
      suppressClick = false;
      pauseRail();
      startX = event.clientX;
      startScroll = viewport.scrollLeft;
      viewport.setPointerCapture?.(event.pointerId);
    });
    viewport.addEventListener("pointermove", (event) => {
      if (!pointerActive) return;
      const distance = Math.abs(event.clientX - startX);
      if (distance > 6) {
        dragging = true;
        suppressClick = true;
        viewport.classList.add("is-dragging");
      }
      if (!dragging) return;
      event.preventDefault();
      viewport.scrollLeft = startScroll - (event.clientX - startX);
    });
    const stopDragging = (event) => {
      pointerActive = false;
      dragging = false;
      viewport.classList.remove("is-dragging");
      if (event && viewport.hasPointerCapture?.(event.pointerId)) viewport.releasePointerCapture(event.pointerId);
      paused = false;
    };
    viewport.addEventListener("pointerup", stopDragging);
    viewport.addEventListener("pointercancel", stopDragging);
    viewport.addEventListener("pointerleave", stopDragging);
    viewport.addEventListener("click", (event) => {
      if (!suppressClick) return;
      event.preventDefault();
      event.stopPropagation();
      suppressClick = false;
    }, true);
    byId("trendRailPrev")?.addEventListener("click", () => {
      pauseRail();
      viewport.scrollBy({ left: -Math.round(viewport.clientWidth * 0.85), behavior: "smooth" });
      resumeRailSoon();
    });
    byId("trendRailNext")?.addEventListener("click", () => {
      pauseRail();
      viewport.scrollBy({ left: Math.round(viewport.clientWidth * 0.85), behavior: "smooth" });
      resumeRailSoon();
    });
    window.requestAnimationFrame(animate);
  };
  const renderLogic = (hasActivity) => {
    const element = byId("trendLogicList");
    if (!element) return;
    const items = hasActivity ? [
      ["Viewer match", "Searches, genres, saves, and clicked games move relevant trends higher."],
      ["Momentum", "Weekly and monthly growth make strong trends easier to spot."],
      ["Breakout quality", "Upcoming hit and growing games are prioritized for viewers."],
      ["Cooling risk", "Dropping games stay visible, but are ranked with lower urgency."],
      ["Rail control", "The game rail is manual so viewers can stop, drag, and compare at their own pace."],
      ["Data quality", "Cards only use available trend signals instead of fake filler items."]
    ] : [
      ["Global fallback", "No viewer activity yet, so UPTREND shows the best overall trend signals."],
      ["Start personalizing", "Search, save, or open games to tailor this page."],
      ["Rail control", "The game rail is manual so viewers can stop, drag, and compare at their own pace."],
      ["Data quality", "Cards only use available trend signals instead of fake filler items."]
    ];
    element.innerHTML = items.map(([title, detail]) => `
      <article>
        <strong>${escapeHtml(title)}</strong>
        <span>${escapeHtml(detail)}</span>
      </article>
    `).join("");
  };
  const loadTrendItems = async () => {
    if (firebaseApi && firebaseApi.ready()) {
      try {
        const live = await firebaseApi.loadTrendSignals(20);
        if (Array.isArray(live) && live.length) {
          setText("trendDataStatus", "Live Firebase trend signals");
          return live;
        }
      } catch (error) {
        setText("trendDataStatus", "Seed fallback trend signals");
      }
    }
    setText("trendDataStatus", "Seed fallback trend signals");
    return seedGames;
  };
  const render = async () => {
    const activity = readActivity();
    const hasActivity = activity.searches.length > 0 || activity.games.length > 0;
    const interests = activityInterests(activity);
    const interestTerms = [
      ...interests.flatMap(([label, value]) => Array(Math.min(value, 5)).fill(label)),
      ...activity.games.map((item) => item.title)
    ];
    const trendItems = await loadTrendItems();
    const weeklyTrendItems = weeklyVisuals ? weeklyVisuals.getWeeklyGames(20, trendItems, { mode: "trends" }) : trendItems;
    const ranked = [...weeklyTrendItems]
      .map((game) => {
        const trendScore = scoreTrend(game, interestTerms);
        const viewerScore = Math.max(1, Math.min(100, trendScore));
        return { ...game, trendScore, viewerScore };
      })
      .sort((a, b) => b.trendScore - a.trendScore || Number(b.monthlyChangePct || 0) - Number(a.monthlyChangePct || 0));
    const shown = ranked.slice(0, 10);
    const avgMomentum = shown.length ? shown.reduce((sum, game) => sum + Number(game.monthlyChangePct || 0), 0) / shown.length : 0;
    const breakoutCount = shown.filter((game) => game.trajectory === "growing" || game.trajectory === "upcoming-hit").length;
    const coolingCount = shown.filter((game) => game.trajectory === "dropping").length;
    const topInterest = interests[0] ? interests[0][0] : "None yet";
    setText("trendPersonalStatus", hasActivity
      ? "Viewer trends are ranked from searches, filters, opened games, and saved games."
      : "No personal activity yet. Showing viewer-friendly global trend picks.");
    setText("trendChartConfidence", hasActivity ? "Optimized for this viewer" : "Optimized global view");
    setText("trendTopInterest", topInterest);
    setText("trendAvgMomentum", `${Math.round(avgMomentum)}%`);
    setText("trendBreakoutCount", breakoutCount.toLocaleString());
    setText("trendCoolingCount", coolingCount.toLocaleString());
    setText("trendMatchStatus", hasActivity ? "Best matches first, with momentum and breakout score included." : "Best global picks first until the viewer uses the games page.");
    renderLogic(hasActivity);
    renderRail(ranked);
    bindRailDragging();
    renderCards(shown);
    drawLineChart("trendMomentumChart", shown.slice(0, 6).map((game) => ({
      label: String(game.title || "Game").slice(0, 9),
      value: Number(game.monthlyChangePct || 0)
    })));
    drawBarChart("trendGenreChart", countEntries(shown, (game) => game.genre, 6).map(([label, value]) => ({ label, value })));
    drawPieChart("trendBreakoutChart", countEntries(shown, (game) => toneLabel(game.trajectory), 4).map(([label, value]) => ({ label, value })));
  };

  window.addEventListener("uptrend-auth-changed", render);
  window.addEventListener("uptrend-seed-complete", render);
  window.addEventListener("storage", (event) => {
    if (event.key === activityKey) render();
  });
  render();
})();
