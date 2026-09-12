(function () {
  const firebaseApi = window.uptrendFirebase;
  if (!firebaseApi) return;

  const healthEl = document.getElementById("firebaseHealth");
  const summaryEl = document.getElementById("firebaseSummary");
  const gamesCountEl = document.getElementById("firebaseGamesCount");
  const trendCountEl = document.getElementById("firebaseTrendCount");
  const watchlistCountEl = document.getElementById("firebaseWatchlistCount");
  const projectIdEl = document.getElementById("firebaseProjectId");
  const packageEl = document.getElementById("firebasePackageName");
  const statusEl = document.getElementById("firebaseStatus");
  const refreshButton = document.getElementById("refreshFirebaseStatus");
  const seedButton = document.getElementById("seedFirebaseData");

  const setStatus = (message, tone) => {
    if (!statusEl) return;
    statusEl.textContent = message || "";
    statusEl.className = `support-text mt-4 account-status${tone ? ` ${tone}` : ""}`;
  };

  const renderSummary = async () => {
    if (!firebaseApi.ready()) {
      if (healthEl) healthEl.textContent = "Firebase unavailable";
      if (summaryEl) summaryEl.textContent = "Firebase scripts did not load, so this page is showing only the static design layer.";
      return;
    }

    setStatus("Refreshing Firebase status...");
    const summary = await firebaseApi.loadDatabaseSummary();

    if (healthEl) {
      healthEl.textContent = summary.dbError ? "Needs attention" : "Connected";
      healthEl.className = `pill ${summary.dbError ? "pill-amber" : "pill-green"}`;
    }
    if (summaryEl) {
      summaryEl.textContent = summary.signedIn
        ? `Signed in as ${summary.email || "UPTREND user"}. Firebase is ready to hold accounts, watchlists, and trend signals.`
        : "Guest mode is active. Firebase can still hold seeded game and trend data, but user watchlists will sync after sign-in.";
    }
    if (projectIdEl) projectIdEl.textContent = summary.projectId || "uptrend-d93e9";
    if (packageEl) packageEl.textContent = summary.packageName || "com.owenw.uptrend";
    if (gamesCountEl) gamesCountEl.textContent = `${summary.gamesCount}+`;
    if (trendCountEl) trendCountEl.textContent = `${summary.trendCount}+`;
    if (watchlistCountEl) watchlistCountEl.textContent = `${summary.watchlistCount}`;
    setStatus(summary.dbError || "Firebase status refreshed.", summary.dbError ? "error" : "success");
  };

  if (refreshButton) refreshButton.addEventListener("click", renderSummary);
  if (seedButton) {
    seedButton.addEventListener("click", async () => {
      setStatus("Seeding Firebase...");
      try {
        const result = await firebaseApi.seedTrendData();
        setStatus(`Seeded ${result.seeded} game and trend records.`, "success");
        renderSummary();
      } catch (error) {
        setStatus(error.message || "Seeding Firebase failed.", "error");
      }
    });
  }

  window.addEventListener("uptrend-auth-changed", renderSummary);
  window.addEventListener("uptrend-seed-complete", renderSummary);
  renderSummary();
})();
