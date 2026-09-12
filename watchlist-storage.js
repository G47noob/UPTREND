(function () {
  const INDEX_COOKIE = "uptrend_watchlist";
  const STORAGE_KEY = "uptrend_watchlist_v2";
  const COOKIE_DAYS = 180;
  const MAX_ITEMS = 24;

  const setCookie = (name, value, days) => {
    const expires = new Date(Date.now() + days * 86400000).toUTCString();
    document.cookie = `${name}=${encodeURIComponent(value)}; expires=${expires}; path=/; SameSite=Lax`;
  };

  const getCookie = (name) => {
    const prefix = `${name}=`;
    const cookie = document.cookie.split("; ").find((entry) => entry.startsWith(prefix));
    return cookie ? decodeURIComponent(cookie.slice(prefix.length)) : "";
  };

  const deleteCookie = (name) => {
    document.cookie = `${name}=; expires=Thu, 01 Jan 1970 00:00:00 GMT; path=/; SameSite=Lax`;
  };

  const readStorage = () => {
    try {
      return localStorage.getItem(STORAGE_KEY) || "";
    } catch {
      return "";
    }
  };

  const writeStorage = (items) => {
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(items.slice(0, MAX_ITEMS)));
    } catch (error) {
      console.warn("UPTREND watchlist localStorage save failed:", error);
    }
  };

  const deleteStorage = () => {
    try {
      localStorage.removeItem(STORAGE_KEY);
    } catch {
      // Ignore storage cleanup failures; cookie/Firebase cleanup can still continue.
    }
  };

  const parseArray = (value) => {
    if (!value) return [];
    try {
      const parsed = JSON.parse(value);
      return Array.isArray(parsed) ? parsed : [];
    } catch {
      return [];
    }
  };

  const slugify = (value) =>
    String(value || "")
      .toLowerCase()
      .replace(/[^a-z0-9]+/g, "-")
      .replace(/^-+|-+$/g, "")
      .slice(0, 48);

  const buildId = (game) => {
    const base = `${game.title || "game"}-${game.source || "source"}-${game.sourceUrl || ""}`;
    let hash = 0;
    for (let i = 0; i < base.length; i += 1) {
      hash = (hash * 31 + base.charCodeAt(i)) >>> 0;
    }
    return `${slugify(game.title || "game")}-${hash.toString(16)}`;
  };

  const normalizeGame = (game) => ({
    id: game.id || buildId(game),
    title: game.title || "Untitled game",
    source: game.source || "?",
    sourceUrl: game.sourceUrl || "#",
    reviewUrl: game.reviewUrl || game.sourceUrl || "#",
    platform: game.platform || "?",
    priceLabel: game.priceLabel || (typeof game.price === "number" ? `$${game.price.toFixed(2)}` : "Check source"),
    releaseLabel: game.releaseLabel || "",
    rating: game.rating || "?",
    imageUrl: game.imageUrl || "",
    genre: game.genre || "",
    tags: Array.isArray(game.tags) ? game.tags : [],
    reviewSummary: game.reviewSummary || "",
    reviewCount: Number(game.reviewCount || 0),
    trend: Number(game.trend || 0),
    forecast: game.forecast || "",
    deck: game.deck || "",
    playerMode: game.playerMode || "",
    os: Array.isArray(game.os) ? game.os : [],
    discount: Number(game.discount || 0),
    vr: Boolean(game.vr),
    achievements: Boolean(game.achievements),
    cloud: Boolean(game.cloud),
    savedAt: game.savedAt || new Date().toISOString()
  });

  const readLocal = () =>
    mergeItems(parseArray(readStorage()), parseArray(getCookie(INDEX_COOKIE)))
      .map(normalizeGame)
      .sort((a, b) => new Date(b.savedAt) - new Date(a.savedAt));

  const writeLocal = (items) => {
    const normalized = mergeItems(items, []);
    writeStorage(normalized);
    setCookie(INDEX_COOKIE, JSON.stringify(normalized.slice(0, Math.min(MAX_ITEMS, 8))), COOKIE_DAYS);
  };

  const mergeItems = (primary, secondary) => {
    const map = new Map();
    [...secondary, ...primary].forEach((item) => {
      if (!item || !item.id) return;
      const normalized = normalizeGame(item);
      const existing = map.get(normalized.id);
      if (!existing || new Date(normalized.savedAt) > new Date(existing.savedAt)) {
        map.set(normalized.id, normalized);
      }
    });
    return [...map.values()]
      .sort((a, b) => new Date(b.savedAt) - new Date(a.savedAt))
      .slice(0, MAX_ITEMS);
  };

  const getFirebaseApi = () => window.uptrendFirebase;
  const getRemote = () => {
    const api = getFirebaseApi();
    if (!api || !api.ready() || !api.isSignedIn() || !api.isRemoteWatchlistLoaded()) return [];
    return api.getRemoteWatchlist().map(normalizeGame);
  };

  const getAll = () => mergeItems(getRemote(), readLocal());

  const has = (gameOrId) => {
    const id = typeof gameOrId === "string" ? gameOrId : normalizeGame(gameOrId).id;
    return getAll().some((item) => item.id === id);
  };

  const emitChange = () => {
    window.dispatchEvent(new CustomEvent("watchlist:changed", { detail: { count: getAll().length } }));
  };

  const syncToRemote = async (method, ...args) => {
    const api = getFirebaseApi();
    if (!api || !api.ready() || !api.isSignedIn()) return;
    try {
      await api[method](api.getUser().uid, ...args);
      emitChange();
    } catch (error) {
      console.warn("UPTREND watchlist sync failed:", error);
    }
  };

  const save = (game) => {
    const item = normalizeGame(game);
    const local = readLocal().filter((entry) => entry.id !== item.id);
    local.unshift(item);
    writeLocal(local);
    emitChange();
    syncToRemote("saveWatchlistItem", item);
    return item;
  };

  const remove = (gameOrId) => {
    const id = typeof gameOrId === "string" ? gameOrId : normalizeGame(gameOrId).id;
    writeLocal(readLocal().filter((entry) => entry.id !== id));
    emitChange();
    syncToRemote("removeWatchlistItem", id);
  };

  const toggle = (game) => {
    const item = normalizeGame(game);
    if (has(item.id)) {
      remove(item.id);
      return false;
    }
    save(item);
    return true;
  };

  const clear = () => {
    deleteStorage();
    deleteCookie(INDEX_COOKIE);
    emitChange();
    syncToRemote("clearWatchlist");
  };

  const syncWatchlistButtons = (root = document) => {
    root.querySelectorAll("[data-watchlist-button]").forEach((button) => {
      const id = button.getAttribute("data-watch-id");
      const active = id ? has(id) : false;
      button.classList.toggle("active", active);
      button.setAttribute("aria-pressed", active ? "true" : "false");
      const label = button.querySelector("[data-watchlist-label]");
      if (label) label.textContent = active ? "Saved" : "Save";
      const icon = button.querySelector("i");
      if (icon) icon.className = active ? "fa-solid fa-bookmark" : "fa-regular fa-bookmark";
    });
  };

  const onAuthReady = async () => {
    const api = getFirebaseApi();
    if (!api || !api.ready() || !api.isSignedIn()) {
      emitChange();
      return;
    }

    try {
      await api.syncLocalWatchlistToRemote(readLocal());
      syncWatchlistButtons(document);
      emitChange();
    } catch (error) {
      console.warn("UPTREND watchlist auth sync failed:", error);
      emitChange();
    }
  };

  window.addEventListener("uptrend-auth-changed", onAuthReady);
  window.addEventListener("uptrend-watchlist-remote", () => {
    syncWatchlistButtons(document);
    emitChange();
  });

  window.watchlistStore = {
    buildId,
    normalizeGame,
    getAll,
    getLocalOnly: readLocal,
    has,
    save,
    remove,
    toggle,
    clear,
    syncWatchlistButtons
  };
})();
