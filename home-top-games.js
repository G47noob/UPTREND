(function () {
  const POLL_MS = 90000;
  const banner = document.getElementById("topGamesBanner");
  const track = document.getElementById("topGamesTrack");
  if (!banner || !track) return;

  let lastSignature = "";

  const pillClass = (pill) => {
    if (pill === "green") return "pill-green";
    if (pill === "rose") return "pill-rose";
    if (pill === "amber") return "pill-amber";
    return "pill-blue";
  };

  const escapeHtml = (value) =>
    String(value ?? "")
      .replace(/&/g, "&amp;")
      .replace(/</g, "&lt;")
      .replace(/>/g, "&gt;")
      .replace(/"/g, "&quot;");

  const renderSlide = (game, duplicate = false) => `
    <a class="top-game-slide" href="${escapeHtml(game.href)}" target="_blank" rel="noreferrer"${duplicate ? ' aria-hidden="true"' : ""}>
      <div class="top-game-image-shell">
        <img src="${escapeHtml(game.image)}" alt="${duplicate ? "" : escapeHtml(game.alt || `${game.title} artwork`)}" onerror="this.style.display='none'; this.nextElementSibling.style.display='flex';">
        <div class="top-game-image-fallback" style="display:none;"><span>?</span></div>
      </div>
      <div class="top-game-overlay">
        <div class="top-game-meta"><span class="pill ${pillClass(game.pill)}">#${game.rank}</span></div>
        <h3>${escapeHtml(game.title)}</h3>
      </div>
    </a>
  `;

  const weeklyRank = (games, limit = 10) => window.UPTREND_GAME_VISUALS
    ? window.UPTREND_GAME_VISUALS.rankGames(games, limit)
    : (Array.isArray(games) ? games.slice(0, limit) : []);

  const applyGames = (games) => {
    const firstTen = weeklyRank(games, 10);
    if (!firstTen.length) return;
    track.innerHTML = firstTen.map((game) => renderSlide(game, false)).join("") +
      firstTen.map((game) => renderSlide(game, true)).join("");
    banner.dataset.ready = "true";
  };

  const signatureFor = (payload) => JSON.stringify(
    weeklyRank(payload.games || [], 10).map((game) => ({
      rank: game.rank,
      title: game.title,
      href: game.href || game.sourceUrl,
      image: game.image || game.imageUrl,
      updatedWeek: game.updatedWeek
    }))
  );

  const fetchFeed = async () => {
    const response = await fetch(`top-games-feed.json?ts=${Date.now()}`, { cache: "no-store" });
    if (!response.ok) throw new Error(`Feed request failed: ${response.status}`);
    return response.json();
  };

  const refresh = async () => {
    try {
      const payload = await fetchFeed();
      const nextSignature = signatureFor(payload);
      if (nextSignature && nextSignature !== lastSignature) {
        lastSignature = nextSignature;
        const seedGames = window.UPTREND_FIREBASE_SEED && Array.isArray(window.UPTREND_FIREBASE_SEED.games)
          ? window.UPTREND_FIREBASE_SEED.games
          : [];
        applyGames([...(payload.games || []), ...seedGames]);
      }
    } catch (error) {
      const visualGames = window.UPTREND_GAME_VISUALS
        ? window.UPTREND_GAME_VISUALS.getWeeklyGames(10)
        : [];
      const seedGames = window.UPTREND_FIREBASE_SEED && Array.isArray(window.UPTREND_FIREBASE_SEED.games)
        ? window.UPTREND_FIREBASE_SEED.games
        : [];
      applyGames(visualGames.length ? visualGames : seedGames);
      console.warn("Top games feed refresh failed; using weekly local trend feed", error);
    }
  };

  refresh();
  window.setInterval(refresh, POLL_MS);
})();
