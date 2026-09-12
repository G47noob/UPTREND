(function () {
  const seed = window.UPTREND_FIREBASE_SEED && Array.isArray(window.UPTREND_FIREBASE_SEED.games)
    ? window.UPTREND_FIREBASE_SEED.games
    : [];
  const weeklyVisuals = window.UPTREND_GAME_VISUALS || null;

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
  const hasValue = (value) => value !== undefined && value !== null && String(value).trim() !== "" && value !== "?";
  const normalizePlatform = (platform) => {
    const value = String(platform || "?").trim();
    if (!value || value === "?") return "Unknown";
    if (/windows|personal computer|pc|microsoft windows/i.test(value)) return "PC";
    if (/playstation/i.test(value)) return "PlayStation";
    if (/xbox/i.test(value)) return "Xbox";
    if (/switch|nintendo/i.test(value)) return "Nintendo";
    if (/ios|android|mobile/i.test(value)) return "Mobile";
    return value.slice(0, 34);
  };
  const chipList = (id, entries, className = "pill-blue") => {
    const element = byId(id);
    if (!element) return;
    element.innerHTML = entries.length
      ? entries.map(([label, value]) => `<span class="pill ${className}">${escapeHtml(label)}: ${Number(value).toLocaleString()}</span>`).join("")
      : `<span class="support-text">No useful data loaded.</span>`;
  };
  const rankedList = (id, entries) => {
    const element = byId(id);
    if (!element) return;
    element.innerHTML = entries.length
      ? entries.map((entry) => `
        <article>
          <strong>${escapeHtml(entry.title)}</strong>
          <span>${escapeHtml(entry.detail)}</span>
        </article>
      `).join("")
      : `<p class="support-text mb-0">No data available.</p>`;
  };
  const chartColors = ["#86efac", "#67e8f9", "#fbbf24", "#c4b5fd", "#fda4af", "#93c5fd"];
  const setupCanvas = (id) => {
    const canvas = byId(id);
    if (!canvas || !canvas.getContext) return null;
    const rect = canvas.getBoundingClientRect();
    const ratio = window.devicePixelRatio || 1;
    canvas.width = Math.max(1, Math.floor(rect.width * ratio));
    canvas.height = Math.max(1, Math.floor(rect.height * ratio));
    const ctx = canvas.getContext("2d");
    ctx.setTransform(ratio, 0, 0, ratio, 0, 0);
    return { canvas, ctx, width: rect.width, height: rect.height };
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
    const max = Math.max(...values.map((item) => item.value), 1);
    ctx.clearRect(0, 0, width, height);
    ctx.strokeStyle = "rgba(223, 250, 245, 0.12)";
    ctx.lineWidth = 1;
    for (let i = 0; i < 4; i += 1) {
      const y = top + ((bottom - top) / 3) * i;
      ctx.beginPath();
      ctx.moveTo(pad, y);
      ctx.lineTo(width - pad, y);
      ctx.stroke();
    }
    const points = values.map((item, index) => ({
      x: pad + ((width - pad * 2) / (values.length - 1)) * index,
      y: bottom - (item.value / max) * (bottom - top)
    }));
    const gradient = ctx.createLinearGradient(0, top, 0, bottom);
    gradient.addColorStop(0, "rgba(103, 232, 249, 0.32)");
    gradient.addColorStop(1, "rgba(103, 232, 249, 0)");
    ctx.beginPath();
    points.forEach((point, index) => index ? ctx.lineTo(point.x, point.y) : ctx.moveTo(point.x, point.y));
    ctx.lineTo(points[points.length - 1].x, bottom);
    ctx.lineTo(points[0].x, bottom);
    ctx.closePath();
    ctx.fillStyle = gradient;
    ctx.fill();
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
    drawLabel(ctx, `${Math.round(max)}%`, pad, 14, "#f7fffe", 11);
    values.slice(0, 5).forEach((item, index) => {
      drawLabel(ctx, item.label, pad + index * ((width - pad * 2) / 4), height - 10, "rgba(223, 250, 245, 0.72)", 10, index === 0 ? "left" : "center");
    });
  };
  const drawBarChart = (id, entries) => {
    const chart = setupCanvas(id);
    if (!chart) return;
    const { ctx, width, height } = chart;
    const pad = 28;
    const barGap = 10;
    const barWidth = (width - pad * 2 - barGap * (entries.length - 1)) / entries.length;
    const maxHeight = height - 54;
    ctx.clearRect(0, 0, width, height);
    entries.forEach((entry, index) => {
      const x = pad + index * (barWidth + barGap);
      const h = Math.max(8, (entry.value / 100) * maxHeight);
      const y = height - 28 - h;
      ctx.fillStyle = "rgba(233, 250, 246, 0.12)";
      ctx.fillRect(x, 18, barWidth, maxHeight);
      ctx.fillStyle = chartColors[index % chartColors.length];
      ctx.fillRect(x, y, barWidth, h);
      drawLabel(ctx, `${entry.value}%`, x + barWidth / 2, y - 6, "#f7fffe", 10, "center");
      drawLabel(ctx, entry.label, x + barWidth / 2, height - 10, "rgba(223, 250, 245, 0.74)", 9, "center");
    });
  };
  const drawPieChart = (id, entries) => {
    const chart = setupCanvas(id);
    if (!chart) return;
    const { ctx, width, height } = chart;
    const totalValue = entries.reduce((sum, entry) => sum + entry.value, 0) || 1;
    const radius = Math.min(width, height) * 0.28;
    const cx = width * 0.34;
    const cy = height * 0.5;
    let start = -Math.PI / 2;
    ctx.clearRect(0, 0, width, height);
    entries.forEach((entry, index) => {
      const angle = (entry.value / totalValue) * Math.PI * 2;
      ctx.beginPath();
      ctx.moveTo(cx, cy);
      ctx.arc(cx, cy, radius, start, start + angle);
      ctx.closePath();
      ctx.fillStyle = chartColors[index % chartColors.length];
      ctx.fill();
      start += angle;
    });
    ctx.beginPath();
    ctx.arc(cx, cy, radius * 0.54, 0, Math.PI * 2);
    ctx.fillStyle = "#102331";
    ctx.fill();
    drawLabel(ctx, "Sources", cx, cy + 4, "#f7fffe", 13, "center");
    entries.forEach((entry, index) => {
      const y = 48 + index * 24;
      ctx.fillStyle = chartColors[index % chartColors.length];
      ctx.fillRect(width * 0.62, y - 10, 12, 12);
      drawLabel(ctx, `${entry.label} ${Math.round((entry.value / totalValue) * 100)}%`, width * 0.62 + 18, y, "#dffaf5", 11);
    });
  };
  const renderImageStrip = (id, entries) => {
    const element = byId(id);
    if (!element) return;
    const cards = entries
      .filter((game) => hasValue(game.imageUrl))
      .slice(0, 10);
    element.innerHTML = cards.length
      ? cards.map((game) => `
        <article class="analytics-image-card">
          <a class="analytics-image-card-link" href="${escapeHtml(game.sourceUrl || game.href || "#")}" target="_blank" rel="noopener noreferrer" aria-label="Open ${escapeHtml(game.title || "game")} page">
            <img src="${escapeHtml(game.imageUrl)}" alt="${escapeHtml(game.title || "Game artwork")}" onerror="this.style.display='none';">
            <div>
              <strong>${escapeHtml(game.title || "Untitled game")}</strong>
              <span>${escapeHtml(game.detail || `${game.genre || "Game"} - ${Number(game.monthlyChangePct || 0)}% trend movement`)}</span>
            </div>
          </a>
        </article>
      `).join("")
      : `<p class="support-text mb-0">No image data loaded.</p>`;
  };
  const renderGameMosaic = (id, entries) => {
    const element = byId(id);
    if (!element) return;
    const cards = entries
      .filter((game) => hasValue(game.imageUrl))
      .slice(0, 6);
    element.innerHTML = cards.length
      ? cards.map((game, index) => `
        <article class="analytics-mosaic-card ${index === 0 ? "featured" : ""}">
          <a class="analytics-image-card-link" href="${escapeHtml(game.sourceUrl || game.href || "#")}" target="_blank" rel="noopener noreferrer" aria-label="Open ${escapeHtml(game.title || "game")} page">
            <img src="${escapeHtml(game.imageUrl)}" alt="${escapeHtml(game.title || "Game artwork")}" onerror="this.style.display='none';">
            <div>
              <strong>${escapeHtml(game.title || "Untitled game")}</strong>
              <span>${escapeHtml(game.detail || `${game.genre || "Game"} - ${Number(game.monthlyChangePct || 0)}% trend movement`)}</span>
            </div>
          </a>
        </article>
      `).join("")
      : `<p class="support-text mb-0">Open games with artwork to build this visual board.</p>`;
  };
  const drawPulseChart = (id, entries) => {
    const canvas = byId(id);
    if (!canvas || !canvas.getContext) return;
    const ctx = canvas.getContext("2d");
    const ratio = window.devicePixelRatio || 1;
    const values = (entries.length ? entries : [
      { label: "Search", value: 18 },
      { label: "Open", value: 34 },
      { label: "Save", value: 26 },
      { label: "Video", value: 44 },
      { label: "Trend", value: 39 },
      { label: "Store", value: 52 }
    ]).map((entry) => ({
      label: String(entry.label || "Game").slice(0, 10),
      value: Math.max(1, Number(entry.value || 1))
    }));
    const resize = () => {
      const rect = canvas.getBoundingClientRect();
      canvas.width = Math.max(1, Math.floor(rect.width * ratio));
      canvas.height = Math.max(1, Math.floor(rect.height * ratio));
      ctx.setTransform(ratio, 0, 0, ratio, 0, 0);
      return { width: rect.width, height: rect.height };
    };
    let size = resize();
    let frame = 0;
    const render = () => {
      const rect = canvas.getBoundingClientRect();
      if (Math.floor(rect.width * ratio) !== canvas.width || Math.floor(rect.height * ratio) !== canvas.height) {
        size = resize();
      }
      const { width, height } = size;
      const pad = 28;
      const top = 26;
      const bottom = height - 34;
      const max = Math.max(...values.map((entry) => entry.value), 1);
      frame += 0.024;
      ctx.clearRect(0, 0, width, height);
      ctx.fillStyle = "rgba(8, 19, 29, 0.3)";
      ctx.fillRect(0, 0, width, height);
      ctx.strokeStyle = "rgba(223, 250, 245, 0.1)";
      ctx.lineWidth = 1;
      for (let i = 0; i < 5; i += 1) {
        const y = top + ((bottom - top) / 4) * i;
        ctx.beginPath();
        ctx.moveTo(pad, y);
        ctx.lineTo(width - pad, y);
        ctx.stroke();
      }
      const points = values.map((entry, index) => {
        const wave = Math.sin(frame + index * 0.9) * 8;
        return {
          x: pad + ((width - pad * 2) / Math.max(1, values.length - 1)) * index,
          y: bottom - (entry.value / max) * (bottom - top) + wave,
          label: entry.label
        };
      });
      const gradient = ctx.createLinearGradient(0, top, 0, bottom);
      gradient.addColorStop(0, "rgba(103, 232, 249, 0.34)");
      gradient.addColorStop(1, "rgba(128, 197, 154, 0)");
      ctx.beginPath();
      points.forEach((point, index) => index ? ctx.lineTo(point.x, point.y) : ctx.moveTo(point.x, point.y));
      ctx.lineTo(points[points.length - 1].x, bottom);
      ctx.lineTo(points[0].x, bottom);
      ctx.closePath();
      ctx.fillStyle = gradient;
      ctx.fill();
      ctx.beginPath();
      points.forEach((point, index) => index ? ctx.lineTo(point.x, point.y) : ctx.moveTo(point.x, point.y));
      ctx.strokeStyle = "#67e8f9";
      ctx.lineWidth = 3;
      ctx.shadowColor = "rgba(103, 232, 249, 0.48)";
      ctx.shadowBlur = 14;
      ctx.stroke();
      ctx.shadowBlur = 0;
      points.forEach((point, index) => {
        ctx.beginPath();
        ctx.arc(point.x, point.y, 4.5 + Math.sin(frame * 1.8 + index) * 1.2, 0, Math.PI * 2);
        ctx.fillStyle = chartColors[index % chartColors.length];
        ctx.fill();
      });
      const scanX = pad + ((Math.sin(frame * 0.8) + 1) / 2) * (width - pad * 2);
      ctx.fillStyle = "rgba(255, 255, 255, 0.09)";
      ctx.fillRect(scanX, top, 2, bottom - top);
      drawLabel(ctx, "Live activity pulse", pad, 16, "#f7fffe", 12);
      points.slice(0, 5).forEach((point, index) => {
        drawLabel(ctx, point.label, pad + index * ((width - pad * 2) / 4), height - 10, "rgba(223, 250, 245, 0.72)", 10, index === 0 ? "left" : "center");
      });
      window.requestAnimationFrame(render);
    };
    window.requestAnimationFrame(render);
  };
  const activityKey = "uptrend_user_activity_v1";
  const readActivity = () => {
    try {
      const parsed = JSON.parse(localStorage.getItem(activityKey) || "{}");
      return {
        searches: Array.isArray(parsed.searches) ? parsed.searches : [],
        actions: Array.isArray(parsed.actions) ? parsed.actions : [],
        games: Array.isArray(parsed.games) ? parsed.games : []
      };
    } catch (error) {
      return { searches: [], actions: [], games: [] };
    }
  };
  const countEntries = (items, pick, limit = 6) => {
    const counts = new Map();
    items.forEach((item) => {
      const values = [].concat(pick(item) || []);
      values.forEach((raw) => {
        const value = String(raw || "").trim();
        if (!value || value === "all" || value === "?" || value === "Steam Catalog" || value === "Multi-platform") return;
        counts.set(value, (counts.get(value) || 0) + 1);
      });
    });
    return [...counts.entries()].sort((a, b) => b[1] - a[1] || a[0].localeCompare(b[0])).slice(0, limit);
  };
  const actionEntries = (activity) => countEntries(activity.games, (item) => item.action || item.type, 5);
  const interestEntries = (activity) => countEntries([
    ...activity.games,
    ...activity.searches
  ], (item) => [
    item.genre,
    item.tag,
    ...(Array.isArray(item.tags) ? item.tags : [])
  ], 6);
  const platformEntries = (activity) => countEntries(activity.games, (item) => normalizePlatform(item.platform), 6);
  const priceRangeEntries = (activity) => countEntries([
    ...activity.games,
    ...activity.searches
  ], (item) => item.priceBucket || item.priceRange, 6);
  const money = (value) => typeof value === "number" && Number.isFinite(value) ? `$${value.toFixed(2)}` : "0";
  const numericAverage = (items, pick) => {
    const values = items.map(pick).filter((value) => typeof value === "number" && Number.isFinite(value));
    return values.length ? values.reduce((sum, value) => sum + value, 0) / values.length : null;
  };
  const dailySearchEntries = (activity) => {
    const dayMs = 24 * 60 * 60 * 1000;
    const now = Date.now();
    const days = Array.from({ length: 7 }, (_, index) => {
      const date = new Date(now - (6 - index) * dayMs);
      return {
        key: date.toISOString().slice(0, 10),
        label: date.toLocaleDateString(undefined, { weekday: "short" }),
        value: 0
      };
    });
    activity.searches.forEach((item) => {
      const key = new Date(item.at || now).toISOString().slice(0, 10);
      const match = days.find((day) => day.key === key);
      if (match) match.value += 1;
    });
    if (days.every((day) => day.value === 0)) {
      return [
        { label: "Start", value: 1 },
        { label: "Search", value: 2 },
        { label: "Filter", value: 3 },
        { label: "Open", value: 4 },
        { label: "Save", value: 5 }
      ];
    }
    return days;
  };
  const playerSignalEntries = (activity, personalActions, personalInterests, personalPriceRanges) => {
    const searchCount = activity.searches.length;
    const gameActionCount = activity.games.length;
    const storedActionCount = activity.actions.length;
    const actionCount = (name) => activity.games.filter((game) => game.action === name || game.type === name).length;
    const pricedCount = activity.games.filter((game) =>
      typeof game.price === "number" ||
      hasValue(game.priceLabel) ||
      hasValue(game.priceBucket) ||
      hasValue(game.priceRange)
    ).length;
    const topInterestCount = personalInterests[0] ? personalInterests[0][1] : 0;
    const topPriceCount = personalPriceRanges[0] ? personalPriceRanges[0][1] : 0;
    const signals = [
      { label: "Search", value: searchCount },
      { label: "Open", value: gameActionCount },
      { label: "Store", value: actionCount("store") },
      { label: "Video", value: actionCount("video") },
      { label: "Saved", value: actionCount("watchlist") + storedActionCount },
      { label: "Interest", value: topInterestCount },
      { label: "Price", value: Math.max(pricedCount, topPriceCount) }
    ];
    return signals.some((entry) => entry.value > 0)
      ? signals.map((entry) => ({ ...entry, value: Math.max(1, entry.value) }))
      : [];
  };
  const accuratePulseEntries = (activity, personalActions, personalInterests, personalPriceRanges, fallbackGames) => {
    const playerSignals = playerSignalEntries(activity, personalActions, personalInterests, personalPriceRanges);
    if (playerSignals.length) return playerSignals;
    return fallbackGames.slice(0, 7).map((game) => ({
      label: game.title || "Game",
      value: Number(game.monthlyChangePct || 1)
    }));
  };
  const percentEntries = (entries, fallback) => {
    if (!entries.length) return fallback;
    const totalValue = entries.reduce((sum, entry) => sum + entry[1], 0) || 1;
    return entries.map(([label, value]) => ({
      label: label.slice(0, 9),
      value: Math.max(6, Math.round((value / totalValue) * 100))
    }));
  };
  const personalGameCards = (activity) => {
    const seen = new Set();
    return [...activity.games]
      .reverse()
      .filter((game) => {
        if (!hasValue(game.title) || !hasValue(game.imageUrl) || seen.has(game.title)) return false;
        seen.add(game.title);
        return true;
      })
      .slice(0, 4)
      .map((game) => ({
        title: game.title,
        imageUrl: game.imageUrl,
        genre: game.genre || "Game",
        sourceUrl: game.sourceUrl || "",
        monthlyChangePct: 0,
        detail: `${game.action || "opened"} - ${game.genre || game.platform || "game"}`
      }));
  };
  const normalizeMatchText = (value) =>
    String(value || "")
      .toLowerCase()
      .replace(/[^a-z0-9]+/g, " ")
      .replace(/\s+/g, " ")
      .trim();
  const gameText = (game) => normalizeMatchText([
    game.title,
    game.genre,
    game.platform,
    ...(Array.isArray(game.tags) ? game.tags : [])
  ].join(" "));
  const personalizedTrendSeeds = (activity, interestEntriesList) => {
    if (!activity.searches.length && !activity.games.length && !interestEntriesList.length) {
      return weeklyVisuals
        ? weeklyVisuals.getWeeklyGames(20, [], { mode: "analytics" })
        : [...seed].sort((a, b) => Number(b.monthlyChangePct || 0) - Number(a.monthlyChangePct || 0));
    }
    const interestTerms = [
      ...interestEntriesList.flatMap(([label, value]) => Array(Math.min(value, 5)).fill(label)),
      ...activity.searches.map((item) => item.query),
      ...activity.searches.map((item) => item.genre),
      ...activity.searches.map((item) => item.tag),
      ...activity.games.map((item) => item.title),
      ...activity.games.map((item) => item.genre),
      ...activity.games.flatMap((item) => Array.isArray(item.tags) ? item.tags : [])
    ].map(normalizeMatchText).filter((term) => term && term !== "all");

    const scored = [...seed].map((game) => {
      const text = gameText(game);
      const interestScore = interestTerms.reduce((score, term) => {
        if (!term) return score;
        if (text.includes(term)) return score + 8;
        const words = term.split(" ").filter((word) => word.length > 2);
        return score + words.filter((word) => text.includes(word)).length * 2;
      }, 0);
      return {
        game,
        score: interestScore + Number(game.monthlyChangePct || 0) / 10
      };
    });

    const matched = scored.filter((entry) => entry.score > Number(entry.game.monthlyChangePct || 0) / 10);
    const base = matched.length ? matched : scored;
    const ranked = base.sort((a, b) => b.score - a.score).map((entry) => ({
      ...entry.game,
      personalScore: entry.score,
      matchScore: entry.score
    }));
    return weeklyVisuals ? weeklyVisuals.rankGames(ranked, 20) : ranked;
  };
  const mergeGameCards = (...groups) => {
    const seen = new Set();
    return groups
      .flat()
      .filter((game) => {
        const key = normalizeMatchText(game.title || game.sourceUrl || game.imageUrl);
        if (!key || seen.has(key)) return false;
        seen.add(key);
        return true;
      });
  };

  const activity = readActivity();
  const hasPersonalActivity = activity.searches.length > 0 || activity.games.length > 0 || activity.actions.length > 0;
  const playerEventCount = activity.searches.length + activity.games.length + activity.actions.length;
  const personalActions = actionEntries(activity);
  const personalInterests = interestEntries(activity);
  const personalPlatforms = platformEntries(activity);
  const personalPriceRanges = priceRangeEntries(activity);
  const pricedGames = activity.games.filter((game) => typeof game.price === "number" && Number.isFinite(game.price));
  const discountedGames = activity.games.filter((game) => Number(game.discount || 0) > 0);
  const avgUserPrice = numericAverage(pricedGames, (game) => game.price);
  const avgUserOriginalPrice = numericAverage(discountedGames, (game) => game.originalPrice);
  const avgUserDiscount = numericAverage(discountedGames, (game) => Number(game.discount || 0));
  const topInterest = personalInterests[0] ? personalInterests[0][0] : "None yet";
  const topPlatform = personalPlatforms[0] ? personalPlatforms[0][0] : "None yet";
  const topPriceRange = personalPriceRanges[0] ? personalPriceRanges[0][0] : "None yet";

  setText("analyticsTotalGames", playerEventCount.toLocaleString());
  setText("analyticsCoverageScore", activity.searches.length.toLocaleString());
  setText("analyticsBestSource", hasPersonalActivity ? topInterest : "No data yet");
  setText("analyticsActionSummary", hasPersonalActivity ? "Your top interest from recent searches and clicks." : "Use the games page to build player analytics.");
  setText("analyticsPersonalStatus", hasPersonalActivity
    ? "This page is using your searches, filters, clicks, watchlist actions, comments, and video opens from the games page."
    : "Use the games page first, then this section will become personalized to your activity.");
  setText("analyticsPersonalScore", hasPersonalActivity ? "Personal data active" : "Waiting for activity");
  setText("analyticsUserSearches", activity.searches.length.toLocaleString());
  setText("analyticsUserActions", activity.games.length.toLocaleString());
  setText("analyticsUserTopInterest", topInterest);
  setText("analyticsUserTopPlatform", topPlatform);
  setText("analyticsPriceStatus", pricedGames.length || personalPriceRanges.length ? "Price data active" : "Waiting for price data");
  setText("analyticsUserAvgPrice", avgUserPrice === null ? "0" : money(avgUserPrice));
  setText("analyticsUserAvgOriginalPrice", avgUserOriginalPrice === null ? "0" : money(avgUserOriginalPrice));
  setText("analyticsUserAvgDiscount", avgUserDiscount === null ? "0%" : `${Math.round(avgUserDiscount)}%`);
  setText("analyticsUserTopPriceRange", topPriceRange);
  chipList("analyticsPriceRanges", personalPriceRanges.length ? personalPriceRanges : [["Use price filters", 1]], "pill-blue");
  const tailoredTrendGames = personalizedTrendSeeds(activity, personalInterests);
  const seedTrendEntries = tailoredTrendGames
    .slice(0, 6)
    .map((game) => ({
      title: game.title || "Untitled game",
      detail: hasPersonalActivity
        ? `${game.genre || "Game"} - matched to your interests, ${Number(game.monthlyChangePct || 0)}% monthly change`
        : `${game.genre || "Game"} - ${Number(game.monthlyChangePct || 0)}% monthly change, ${game.confidence || "unknown"} confidence`
    }));
  rankedList("analyticsTrendSeeds", seedTrendEntries);

  const topTrendGames = weeklyVisuals
    ? weeklyVisuals.getWeeklyGames(16, tailoredTrendGames, { mode: "analytics" })
    : tailoredTrendGames.slice(0, 16);
  const snapshotGames = mergeGameCards(personalGameCards(activity), topTrendGames).slice(0, 10);
  const mosaicGames = hasPersonalActivity && personalGameCards(activity).length
    ? mergeGameCards(personalGameCards(activity), topTrendGames).slice(0, 6)
    : topTrendGames.slice(0, 8);
  const pulseEntries = accuratePulseEntries(activity, personalActions, personalInterests, personalPriceRanges, topTrendGames);
  renderGameMosaic("analyticsGameMosaic", mosaicGames);
  drawPulseChart("analyticsPulseChart", pulseEntries);
  setText("analyticsPulseStatus", hasPersonalActivity ? "Live from your activity" : "Live trend pulse");
  if (hasPersonalActivity) {
    drawLineChart("analyticsLineChart", dailySearchEntries(activity));
    drawBarChart("analyticsBarChart", percentEntries(personalActions, [
      { label: "Search", value: 100 },
      { label: "Store", value: 80 },
      { label: "Video", value: 60 }
    ]));
    drawPieChart("analyticsPieChart", personalInterests.length
      ? personalInterests.map(([label, value]) => ({ label: label.slice(0, 12), value }))
      : [
        { label: "Search", value: activity.searches.length || 1 },
        { label: "Clicks", value: activity.games.length || 1 }
      ]);
    renderImageStrip("analyticsImageStrip", snapshotGames);
    setText("analyticsLineCaption", "Your searches over the last 7 days");
    setText("analyticsBarCaption", "Your action mix");
    setText("analyticsPieCaption", "Your interest mix");
  } else {
    drawLineChart("analyticsLineChart", dailySearchEntries(activity));
    drawBarChart("analyticsBarChart", [
      { label: "Search", value: 100 },
      { label: "Open", value: 80 },
      { label: "Save", value: 60 },
      { label: "Video", value: 48 },
      { label: "Store", value: 42 },
      { label: "Price", value: 34 }
    ]);
    drawPieChart("analyticsPieChart", [
      { label: "Search", value: 3 },
      { label: "Clicks", value: 2 },
      { label: "Saves", value: 1 },
      { label: "Prices", value: 1 }
    ]);
    renderImageStrip("analyticsImageStrip", snapshotGames);
    setText("analyticsLineCaption", "Player searches over time");
    setText("analyticsBarCaption", "Example player action mix");
    setText("analyticsPieCaption", "Example player interest mix");
  }

  const insights = hasPersonalActivity ? [
    {
      title: "Your analytics are personalized.",
      detail: `UPTREND found ${activity.searches.length.toLocaleString()} search/filter events and ${activity.games.length.toLocaleString()} game actions from your browser.`
    },
    {
      title: "Your strongest interest is visible.",
      detail: topInterest === "None yet" ? "Open or save a few games to build a stronger interest profile." : `${topInterest} is showing up most in your recent activity.`
    },
    {
      title: "Your favorite action type is tracked.",
      detail: personalActions[0] ? `${personalActions[0][0]} is currently your most common action on game cards.` : "Open stores, videos, reviews, comments, or watchlist buttons to build action data."
    },
    {
      title: "Your platform pattern is tracked.",
      detail: topPlatform === "None yet" ? "Open games with platform data to build this section." : `${topPlatform} appears most often in the games you interacted with.`
    },
    {
      title: "Your price behavior is tracked.",
      detail: topPriceRange === "None yet" ? "Use price filters or open priced games to build price analytics." : `${topPriceRange} is currently your most common price range.`
    },
    {
      title: "Searches shape the charts.",
      detail: "The line chart changes as you search and filter the games page over time."
    }
  ] : [
    {
      title: "No player activity yet.",
      detail: "Search, filter, open, save, or watch games on the games page to build personal analytics."
    },
    {
      title: "Searches will shape this page.",
      detail: "Once the player starts searching, the line chart shows recent search behavior."
    },
    {
      title: "Clicks become interests.",
      detail: "Opening games, videos, stores, reviews, and watchlist actions helps UPTREND understand what the player likes."
    },
    {
      title: "Genres and platforms update automatically.",
      detail: "The top interest and platform sections become personal once enough game actions exist."
    },
    {
      title: "Price behavior is player based.",
      detail: "The price section tracks the kinds of prices and discounts the player interacts with."
    },
    {
      title: "Trending games become tailored.",
      detail: "The trend picks shift toward the player's searches and clicked games."
    }
  ];
  rankedList("analyticsInsights", insights);

  setText(
    "analyticsPlainSummary",
    hasPersonalActivity
      ? `This analytics page is tailored to this player. It is using ${activity.searches.length.toLocaleString()} searches or filters, ${activity.games.length.toLocaleString()} game actions, and ${activity.actions.length.toLocaleString()} saved user actions to show interests, favorite platforms, action habits, price behavior, recent game snapshots, and search activity over time.`
      : "This analytics page is waiting for player activity. Search for games, filter by genre, open store pages, watch videos, save games, or use the watchlist to build a personal analytics profile."
  );
})();
