(function () {
  const firebaseApi = window.uptrendFirebase;
  const platformCards = document.getElementById("platformCards");
  const connectionCount = document.getElementById("platformConnectionCount");
  const platformStatus = document.getElementById("platformStatus");
  const ownedInput = document.getElementById("ownedGamesInput");
  const ownedSummary = document.getElementById("ownedGamesSummary");
  const saveOwnedButton = document.getElementById("saveOwnedGames");
  const clearOwnedButton = document.getElementById("clearOwnedGames");
  const copyWatchlistButton = document.getElementById("copyWatchlistOwned");
  const downloadJsonButton = document.getElementById("downloadOwnedJson");
  const downloadCsvButton = document.getElementById("downloadOwnedCsv");
  if (!platformCards || !ownedInput) return;

  const platforms = [
    { id: "steam", name: "Steam", icon: "fa-brands fa-steam", placeholder: "Steam username, SteamID64, or profile URL" },
    { id: "epic", name: "Epic Games", icon: "fa-solid fa-gamepad", placeholder: "Epic display name" },
    { id: "xbox", name: "Xbox", icon: "fa-brands fa-xbox", placeholder: "Xbox gamertag" },
    { id: "playstation", name: "PlayStation", icon: "fa-brands fa-playstation", placeholder: "PSN username" },
    { id: "nintendo", name: "Nintendo", icon: "fa-solid fa-dice-d20", placeholder: "Nintendo nickname" }
  ];

  const escapeHtml = (value) =>
    String(value ?? "")
      .replace(/&/g, "&amp;")
      .replace(/"/g, "&quot;")
      .replace(/</g, "&lt;")
      .replace(/>/g, "&gt;");

  const userKey = () => {
    const user = firebaseApi && firebaseApi.getUser ? firebaseApi.getUser() : null;
    return user ? user.uid : "guest";
  };

  const storageKey = () => `uptrend_platform_connections_${userKey()}`;
  let remoteLoadedFor = "";

  const emptyState = () => ({
    connections: Object.fromEntries(platforms.map((platform) => [platform.id, { connected: false, handle: "" }])),
    ownedGames: []
  });

  const loadState = () => {
    try {
      return { ...emptyState(), ...(JSON.parse(localStorage.getItem(storageKey()) || "{}")) };
    } catch (error) {
      return emptyState();
    }
  };

  const saveState = (state) => {
    localStorage.setItem(storageKey(), JSON.stringify(state));
  };

  const saveRemoteState = async (state) => {
    if (!firebaseApi || !firebaseApi.isSignedIn || !firebaseApi.isSignedIn() || !firebaseApi.updateUserPlatformData) return;
    try {
      await firebaseApi.updateUserPlatformData({
        connections: state.connections,
        ownedGames: state.ownedGames
      });
    } catch (error) {
      console.warn("UPTREND platform sync failed:", error);
    }
  };

  const syncRemoteState = async () => {
    if (!firebaseApi || !firebaseApi.isSignedIn || !firebaseApi.isSignedIn() || !firebaseApi.loadUserPlatformData) return;
    const key = userKey();
    if (remoteLoadedFor === key) return;
    remoteLoadedFor = key;
    try {
      const remote = await firebaseApi.loadUserPlatformData();
      const state = loadState();
      const ownedGames = remote.ownedGames && remote.ownedGames.length ? remote.ownedGames : state.ownedGames;
      const connections = remote.connections || state.connections;
      saveState({ ...state, connections, ownedGames });
      render();
    } catch (error) {
      console.warn("UPTREND platform load failed:", error);
    }
  };

  const uniqueGames = (value) => {
    const lines = Array.isArray(value) ? value : String(value || "").split(/\r?\n|,/);
    const seen = new Set();
    return lines
      .map((item) => String(item || "").trim())
      .filter(Boolean)
      .filter((item) => {
        const key = item.toLowerCase();
        if (seen.has(key)) return false;
        seen.add(key);
        return true;
      });
  };

  const download = (filename, content, type) => {
    const blob = new Blob([content], { type });
    const url = URL.createObjectURL(blob);
    const link = document.createElement("a");
    link.href = url;
    link.download = filename;
    document.body.appendChild(link);
    link.click();
    link.remove();
    URL.revokeObjectURL(url);
  };

  const csvEscape = (value) => `"${String(value || "").replace(/"/g, '""')}"`;

  const setStatus = (message, tone = "") => {
    if (!platformStatus) return;
    platformStatus.textContent = message || "";
    platformStatus.className = `support-text platform-status mt-4${tone ? ` ${tone}` : ""}`;
  };

  const steamProfileUrl = (handle) => {
    const clean = String(handle || "").trim();
    if (!clean) return "";
    const urlMatch = clean.match(/steamcommunity\.com\/(id|profiles)\/([^/?#]+)/i);
    if (urlMatch) return `https://steamcommunity.com/${urlMatch[1].toLowerCase()}/${encodeURIComponent(urlMatch[2])}/games/?tab=all`;
    if (/^\d{15,20}$/.test(clean)) return `https://steamcommunity.com/profiles/${encodeURIComponent(clean)}/games/?tab=all`;
    return `https://steamcommunity.com/id/${encodeURIComponent(clean)}/games/?tab=all`;
  };

  const render = () => {
    const state = loadState();
    const connectedTotal = Object.values(state.connections || {}).filter((item) => item.connected).length;
    if (connectionCount) {
      connectionCount.textContent = `${connectedTotal} connected`;
      connectionCount.className = `pill ${connectedTotal ? "pill-green" : "pill-blue"}`;
    }
    if (ownedSummary) {
      ownedSummary.textContent = `${state.ownedGames.length} owned game${state.ownedGames.length === 1 ? "" : "s"} saved.`;
    }
    ownedInput.value = state.ownedGames.join("\n");

    platformCards.innerHTML = platforms.map((platform) => {
      const connection = state.connections[platform.id] || { connected: false, handle: "" };
      const isSteam = platform.id === "steam";
      const steamUrl = isSteam && connection.connected ? steamProfileUrl(connection.handle) : "";
      return `
        <article class="platform-card ${connection.connected ? "connected" : ""}">
          <div class="platform-card-heading">
            <span class="platform-icon"><i class="${platform.icon}"></i></span>
            <div>
              <strong>${platform.name}</strong>
              <small>${connection.connected ? "Connected" : "Not connected"}</small>
            </div>
          </div>
          <input class="input platform-handle" type="text" value="${escapeHtml(connection.handle || "")}" placeholder="${escapeHtml(platform.placeholder)}" data-platform-handle="${platform.id}">
          <button class="result-link" type="button" data-platform-toggle="${platform.id}">
            <i class="fa-solid ${connection.connected ? "fa-link-slash" : "fa-link"}"></i>
            ${connection.connected ? "Disconnect" : "Connect"}
          </button>
          ${steamUrl ? `
            <a class="result-link platform-open-link" href="${escapeHtml(steamUrl)}" target="_blank" rel="noopener noreferrer">
              <i class="fa-solid fa-arrow-up-right-from-square"></i> Open public Steam games
            </a>
            <small class="platform-note">If Steam asks you to log in, your Steam library is private or Steam is requiring a session. You can still paste game names below.</small>
          ` : ""}
        </article>
      `;
    }).join("");
  };

  const currentExportData = () => {
    const state = loadState();
    return {
      exportedAt: new Date().toISOString(),
      accountEmail: firebaseApi && firebaseApi.getUser ? (firebaseApi.getUser()?.email || "") : "",
      connections: state.connections,
      ownedGames: state.ownedGames
    };
  };

  platformCards.addEventListener("input", (event) => {
    const input = event.target.closest("[data-platform-handle]");
    if (!input) return;
    const state = loadState();
    const id = input.dataset.platformHandle;
    state.connections[id] = { ...(state.connections[id] || {}), handle: input.value.trim() };
    saveState(state);
  });

  platformCards.addEventListener("change", (event) => {
    if (!event.target.closest("[data-platform-handle]")) return;
    saveRemoteState(loadState());
  });

  platformCards.addEventListener("click", (event) => {
    const button = event.target.closest("[data-platform-toggle]");
    if (!button) return;
    const state = loadState();
    const id = button.dataset.platformToggle;
    const current = state.connections[id] || { connected: false, handle: "" };
    if (!current.connected && id === "steam" && !String(current.handle || "").trim()) {
      setStatus("Add your Steam username, SteamID64, or Steam profile URL before connecting Steam.", "error");
      return;
    }
    state.connections[id] = { ...current, connected: !current.connected };
    saveState(state);
    saveRemoteState(state);
    render();
    const platform = platforms.find((item) => item.id === id);
    setStatus(
      state.connections[id].connected
        ? `${platform ? platform.name : "Platform"} connected. ${id === "steam" ? "Use Open Steam games to view your public Steam library, then paste games into the owned list if you want them saved in UPTREND." : "Connection saved."}`
        : `${platform ? platform.name : "Platform"} disconnected.`,
      state.connections[id].connected ? "success" : ""
    );
  });

  saveOwnedButton?.addEventListener("click", () => {
    const state = loadState();
    state.ownedGames = uniqueGames(ownedInput.value);
    saveState(state);
    saveRemoteState(state);
    render();
    setStatus(`Saved ${state.ownedGames.length} owned game${state.ownedGames.length === 1 ? "" : "s"}.`, "success");
  });

  clearOwnedButton?.addEventListener("click", () => {
    const state = loadState();
    state.ownedGames = [];
    saveState(state);
    saveRemoteState(state);
    render();
    setStatus("Owned games list cleared.");
  });

  copyWatchlistButton?.addEventListener("click", () => {
    const state = loadState();
    const watchlistTitles = window.watchlistStore ? window.watchlistStore.getAll().map((game) => game.title || game.id) : [];
    state.ownedGames = uniqueGames([...state.ownedGames, ...watchlistTitles]);
    saveState(state);
    saveRemoteState(state);
    render();
    setStatus(`Added watchlist games. ${state.ownedGames.length} owned game${state.ownedGames.length === 1 ? "" : "s"} saved.`, "success");
  });

  downloadJsonButton?.addEventListener("click", () => {
    download("uptrend-owned-games.json", JSON.stringify(currentExportData(), null, 2), "application/json");
    setStatus("Downloaded owned games as JSON.", "success");
  });

  downloadCsvButton?.addEventListener("click", () => {
    const data = currentExportData();
    const rows = ["title,source,email,exportedAt"].concat(
      data.ownedGames.map((title) => [title, "UPTREND owned list", data.accountEmail, data.exportedAt].map(csvEscape).join(","))
    );
    download("uptrend-owned-games.csv", rows.join("\n"), "text/csv");
    setStatus("Downloaded owned games as CSV.", "success");
  });

  window.addEventListener("uptrend-auth-changed", () => {
    render();
    syncRemoteState();
  });
  render();
  syncRemoteState();
})();
