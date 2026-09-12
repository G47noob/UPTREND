(function () {
  const WEEK_MS = 7 * 24 * 60 * 60 * 1000;
  const now = new Date();
  const weekId = `${now.getUTCFullYear()}-W${Math.floor((now.getTime() - Date.UTC(now.getUTCFullYear(), 0, 1)) / WEEK_MS) + 1}`;

  const hasValue = (value) => value !== undefined && value !== null && String(value).trim() !== "" && value !== "?";
  const fallbackVisualGames = [
      {
          "rank": 1,
          "crossPlatformRank": 1,
          "alt": "Fortnite artwork",
          "monthlyChangePct": 96,
          "weeklyChangePct": 45,
          "pill": "blue",
          "title": "Fortnite",
          "href": "https://store.epicgames.com/en-US/p/fortnite",
          "image": "https://cdn2.unrealengine.com/fortnite-og-social-1920x1080-a5adda66fab9.jpg",
          "genre": "Battle Royale",
          "platformSignal": "Epic #1, Xbox top 3",
          "trajectory": "growing"
      },
      {
          "rank": 2,
          "crossPlatformRank": 2,
          "alt": "Minecraft artwork",
          "monthlyChangePct": 94,
          "weeklyChangePct": 44,
          "pill": "green",
          "title": "Minecraft",
          "href": "https://www.xbox.com/en-US/games/store/minecraft/9MVXMVT8ZKWC",
          "image": "https://cdn.mos.cms.futurecdn.net/v2/t%3A0%2Cl%3A448%2Ccw%3A1152%2Cch%3A1152%2Cq%3A80%2Cw%3A1152/rpPGiw7RjFaeJCCDBC4Bna.jpg",
          "genre": "Sandbox",
          "platformSignal": "Xbox #1",
          "trajectory": "stable"
      },
      {
          "rank": 3,
          "crossPlatformRank": 3,
          "alt": "Roblox artwork",
          "monthlyChangePct": 92,
          "weeklyChangePct": 43,
          "pill": "amber",
          "title": "Roblox",
          "href": "https://www.xbox.com/en-US/games/store/roblox/9NBLGGGZM6WM",
          "image": "https://nie.res.netease.com/r/pic/20220114/f4243950-894d-4dea-acd9-a2b790b2de8f.png",
          "genre": "Creation Platform",
          "platformSignal": "Xbox top 10",
          "trajectory": "stable"
      },
      {
          "rank": 4,
          "crossPlatformRank": 4,
          "alt": "Call of Duty artwork",
          "monthlyChangePct": 90,
          "weeklyChangePct": 42,
          "pill": "rose",
          "title": "Call of Duty",
          "href": "https://www.xbox.com/en-US/games/call-of-duty",
          "image": "https://cdn.akamai.steamstatic.com/steam/apps/4783780/header.jpg",
          "genre": "Shooter",
          "platformSignal": "Xbox top 3, Steam top 15",
          "currentPlayers": 78993,
          "trajectory": "growing"
      },
      {
          "rank": 5,
          "crossPlatformRank": 5,
          "alt": "Counter-Strike 2 artwork",
          "monthlyChangePct": 88,
          "weeklyChangePct": 41,
          "pill": "blue",
          "title": "Counter-Strike 2",
          "href": "https://store.steampowered.com/app/730/CounterStrike_2/",
          "image": "https://cdn.akamai.steamstatic.com/steam/apps/730/header.jpg",
          "genre": "Shooter",
          "platformSignal": "Steam #1",
          "currentPlayers": 796507,
          "trajectory": "stable"
      },
      {
          "rank": 6,
          "crossPlatformRank": 6,
          "alt": "Dota 2 artwork",
          "monthlyChangePct": 86,
          "weeklyChangePct": 40,
          "pill": "green",
          "title": "Dota 2",
          "href": "https://store.steampowered.com/app/570/Dota_2/",
          "image": "https://cdn.akamai.steamstatic.com/steam/apps/570/header.jpg",
          "genre": "MOBA",
          "platformSignal": "Steam #2",
          "currentPlayers": 629492,
          "trajectory": "stable"
      },
      {
          "rank": 7,
          "crossPlatformRank": 7,
          "alt": "PUBG: BATTLEGROUNDS artwork",
          "monthlyChangePct": 84,
          "weeklyChangePct": 39,
          "pill": "amber",
          "title": "PUBG: BATTLEGROUNDS",
          "href": "https://store.steampowered.com/app/578080/PUBG_BATTLEGROUNDS/",
          "image": "https://cdn.akamai.steamstatic.com/steam/apps/578080/header.jpg",
          "genre": "Battle Royale",
          "platformSignal": "Steam top 5",
          "currentPlayers": 136843,
          "trajectory": "stable"
      },
      {
          "rank": 8,
          "crossPlatformRank": 8,
          "alt": "FiveM artwork",
          "monthlyChangePct": 82,
          "weeklyChangePct": 38,
          "pill": "rose",
          "title": "FiveM",
          "href": "https://store.steampowered.com/app/2676230/FiveM/",
          "image": "https://cdn.akamai.steamstatic.com/steam/apps/2676230/header.jpg",
          "genre": "Roleplay",
          "platformSignal": "Steam top 5",
          "currentPlayers": 168262,
          "trajectory": "growing"
      },
      {
          "rank": 9,
          "crossPlatformRank": 9,
          "alt": "Palworld artwork",
          "monthlyChangePct": 80,
          "weeklyChangePct": 37,
          "pill": "blue",
          "title": "Palworld",
          "href": "https://store.steampowered.com/app/1623730/Palworld/",
          "image": "https://cdn.akamai.steamstatic.com/steam/apps/1623730/header.jpg",
          "genre": "Survival Crafting",
          "platformSignal": "Steam top 10",
          "currentPlayers": 143860,
          "trajectory": "growing"
      },
      {
          "rank": 10,
          "crossPlatformRank": 10,
          "alt": "Rocket League artwork",
          "monthlyChangePct": 78,
          "weeklyChangePct": 36,
          "pill": "green",
          "title": "Rocket League",
          "href": "https://store.epicgames.com/en-US/p/rocket-league",
          "image": "https://m.media-amazon.com/images/M/MV5BYWU1NTk0YTItOWZkNi00YTllLWIzOTUtMGQ3NDMzMzBlMDg2XkEyXkFqcGc%40._V1_.jpg",
          "genre": "Sports",
          "platformSignal": "Epic #2, Xbox top 10",
          "trajectory": "stable"
      },
      {
          "rank": 11,
          "crossPlatformRank": 11,
          "alt": "Grand Theft Auto V artwork",
          "monthlyChangePct": 76,
          "weeklyChangePct": 35,
          "pill": "amber",
          "title": "Grand Theft Auto V",
          "href": "https://www.xbox.com/en-US/games/store/grand-theft-auto-v/9NXMBTB02ZSF",
          "image": "https://cdn.akamai.steamstatic.com/steam/apps/271590/header.jpg",
          "genre": "Open World",
          "platformSignal": "Xbox top 5, Epic top 5",
          "trajectory": "stable"
      },
      {
          "rank": 12,
          "crossPlatformRank": 12,
          "alt": "Apex Legends artwork",
          "monthlyChangePct": 74,
          "weeklyChangePct": 34,
          "pill": "rose",
          "title": "Apex Legends",
          "href": "https://store.steampowered.com/app/1172470/Apex_Legends/",
          "image": "https://cdn.akamai.steamstatic.com/steam/apps/1172470/header.jpg",
          "genre": "Battle Royale",
          "platformSignal": "Steam top 20, Xbox top 20",
          "currentPlayers": 74366,
          "trajectory": "stable"
      },
      {
          "rank": 13,
          "crossPlatformRank": 13,
          "alt": "Bongo Cat artwork",
          "monthlyChangePct": 72,
          "weeklyChangePct": 33,
          "pill": "blue",
          "title": "Bongo Cat",
          "href": "https://store.steampowered.com/app/3419430/Bongo_Cat/",
          "image": "https://cdn.akamai.steamstatic.com/steam/apps/3419430/header.jpg",
          "genre": "Casual",
          "platformSignal": "Steam top 10",
          "currentPlayers": 136014,
          "trajectory": "growing"
      },
      {
          "rank": 14,
          "crossPlatformRank": 14,
          "alt": "Rust artwork",
          "monthlyChangePct": 70,
          "weeklyChangePct": 32,
          "pill": "green",
          "title": "Rust",
          "href": "https://store.steampowered.com/app/252490/Rust/",
          "image": "https://cdn.akamai.steamstatic.com/steam/apps/252490/header.jpg",
          "genre": "Survival",
          "platformSignal": "Steam top 10",
          "currentPlayers": 95891,
          "trajectory": "stable"
      },
      {
          "rank": 15,
          "crossPlatformRank": 15,
          "alt": "How to Fish artwork",
          "monthlyChangePct": 68,
          "weeklyChangePct": 31,
          "pill": "amber",
          "title": "How to Fish",
          "href": "https://store.steampowered.com/app/4001890/How_to_Fish/",
          "image": "https://cdn.akamai.steamstatic.com/steam/apps/4001890/header.jpg",
          "genre": "Casual Simulation",
          "platformSignal": "Steam top 10",
          "currentPlayers": 91891,
          "trajectory": "growing"
      },
      {
          "rank": 16,
          "crossPlatformRank": 16,
          "alt": "Marvel Rivals artwork",
          "monthlyChangePct": 66,
          "weeklyChangePct": 30,
          "pill": "rose",
          "title": "Marvel Rivals",
          "href": "https://store.steampowered.com/app/2767030/Marvel_Rivals/",
          "image": "https://cdn.akamai.steamstatic.com/steam/apps/2767030/header.jpg",
          "genre": "Hero Shooter",
          "platformSignal": "Steam top 20, Xbox top 20, Epic top 10",
          "currentPlayers": 90718,
          "trajectory": "growing"
      },
      {
          "rank": 17,
          "crossPlatformRank": 17,
          "alt": "Tom Clancy's Rainbow Six Siege artwork",
          "monthlyChangePct": 64,
          "weeklyChangePct": 29,
          "pill": "blue",
          "title": "Tom Clancy's Rainbow Six Siege",
          "href": "https://store.steampowered.com/app/359550/Tom_Clancys_Rainbow_Six_Siege/",
          "image": "https://cdn.akamai.steamstatic.com/steam/apps/359550/header.jpg",
          "genre": "Tactical Shooter",
          "platformSignal": "Steam top 20, Xbox top 10",
          "currentPlayers": 84787,
          "trajectory": "stable"
      },
      {
          "rank": 18,
          "crossPlatformRank": 18,
          "alt": "EA SPORTS FC 26 artwork",
          "monthlyChangePct": 62,
          "weeklyChangePct": 28,
          "pill": "green",
          "title": "EA SPORTS FC 26",
          "href": "https://store.steampowered.com/app/3405690/EA_SPORTS_FC_26/",
          "image": "https://cdn.akamai.steamstatic.com/steam/apps/3405690/header.jpg",
          "genre": "Sports",
          "platformSignal": "Steam top 20, Xbox top 20, Epic top 10",
          "currentPlayers": 78206,
          "trajectory": "stable"
      },
      {
          "rank": 19,
          "crossPlatformRank": 19,
          "alt": "Overwatch 2 artwork",
          "monthlyChangePct": 60,
          "weeklyChangePct": 27,
          "pill": "amber",
          "title": "Overwatch 2",
          "href": "https://store.steampowered.com/app/2357570/Overwatch_2/",
          "image": "https://cdn.akamai.steamstatic.com/steam/apps/2357570/header.jpg",
          "genre": "Hero Shooter",
          "platformSignal": "Xbox top 20",
          "currentPlayers": 65816,
          "trajectory": "stable"
      },
      {
          "rank": 20,
          "crossPlatformRank": 20,
          "alt": "Dead by Daylight artwork",
          "monthlyChangePct": 58,
          "weeklyChangePct": 26,
          "pill": "rose",
          "title": "Dead by Daylight",
          "href": "https://store.steampowered.com/app/381210/Dead_by_Daylight/",
          "image": "https://cdn.akamai.steamstatic.com/steam/apps/381210/header.jpg",
          "genre": "Horror",
          "platformSignal": "Steam top 25, Epic top 10",
          "currentPlayers": 64488,
          "trajectory": "stable"
      }
  ];
  const hashText = (value) => {
    const text = `${weekId}:${String(value || "")}`;
    let hash = 2166136261;
    for (let index = 0; index < text.length; index += 1) {
      hash ^= text.charCodeAt(index);
      hash = Math.imul(hash, 16777619);
    }
    return hash >>> 0;
  };
  const sourceUrlFor = (game) =>
    game.href ||
    game.sourceUrl ||
    (game.steamAppId ? `https://store.steampowered.com/app/${game.steamAppId}/` : "") ||
    `https://www.google.com/search?q=${encodeURIComponent(`${game.title || "trending game"} official game page`)}`;
  const imageFor = (game) => game.image || game.imageUrl || "";
  const normalizeGame = (game, index = 0) => ({
    ...game,
    rank: Number(game.rank || index + 1),
    title: game.title || game.name || "Trending game",
    href: sourceUrlFor(game),
    sourceUrl: sourceUrlFor(game),
    image: imageFor(game),
    imageUrl: imageFor(game),
    alt: game.alt || `${game.title || game.name || "Game"} artwork`,
    genre: game.genre || game.category || "Game",
    monthlyChangePct: Number(game.monthlyChangePct ?? game.trendScore ?? Math.max(20, 90 - index * 2)),
    weeklyChangePct: Number(game.weeklyChangePct ?? Math.max(10, 40 - index)),
    pill: game.pill || ["blue", "green", "amber", "rose"][index % 4],
    updatedWeek: weekId
  });
  const uniqueGames = (games) => {
    const seen = new Set();
    return games.filter((game) => {
      const key = String(game.title || game.href || game.sourceUrl || "").toLowerCase().trim();
      if (!key || seen.has(key)) return false;
      seen.add(key);
      return true;
    });
  };
  const rankGames = (games, limit = 20) => uniqueGames((games || []).map(normalizeGame))
    .filter((game) => hasValue(game.title) && hasValue(game.imageUrl))
    .map((game, index) => ({
      ...game,
      liveScore:
        Math.max(0, 1000 - Number(game.rank || index + 1) * 18) +
        Number(game.monthlyChangePct || 0) * 2 +
        Number(game.weeklyChangePct || 0) * 3 +
        (game.trajectory === "upcoming-hit" ? 30 : game.trajectory === "growing" ? 18 : 8) +
        (hashText(`${game.title}:${index}`) % 37)
    }))
    .sort((a, b) => {
      const crossPlatformDifference = Number(a.crossPlatformRank || 0) - Number(b.crossPlatformRank || 0);
      if (crossPlatformDifference) return crossPlatformDifference;
      const playerDifference = Number(b.currentPlayers || 0) - Number(a.currentPlayers || 0);
      if (playerDifference) return playerDifference;
      return b.liveScore - a.liveScore || a.title.localeCompare(b.title);
    })
    .slice(0, limit)
    .map((game, index) => ({ ...game, rank: index + 1 }));
  const seedGames = () => window.UPTREND_FIREBASE_SEED && Array.isArray(window.UPTREND_FIREBASE_SEED.games)
    ? window.UPTREND_FIREBASE_SEED.games
    : [];
  const catalogGames = () => [
    ...(Array.isArray(window.STEAM_EXTRA_CATALOG) ? window.STEAM_EXTRA_CATALOG : []),
    ...(Array.isArray(window.WIKIDATA_EXTRA_CATALOG) ? window.WIKIDATA_EXTRA_CATALOG : [])
  ];
  const rotateByMode = (games, mode) => {
    const list = [...games];
    if (mode === "data") {
      return list.sort((a, b) => {
        const sourceScore = Number(hasValue(b.sourceUrl || b.href)) - Number(hasValue(a.sourceUrl || a.href));
        if (sourceScore) return sourceScore;
        return String(a.source || a.platform || a.title).localeCompare(String(b.source || b.platform || b.title));
      });
    }
    if (mode === "analytics") {
      return list.sort((a, b) => {
        const personalDifference = Number(b.personalScore || b.matchScore || 0) - Number(a.personalScore || a.matchScore || 0);
        if (personalDifference) return personalDifference;
        return Number(b.currentPlayers || 0) - Number(a.currentPlayers || 0);
      });
    }
    if (mode === "trends") {
      return list.sort((a, b) => {
        const trendDifference = Number(b.viewerScore || b.trendScore || b.monthlyChangePct || 0) - Number(a.viewerScore || a.trendScore || a.monthlyChangePct || 0);
        if (trendDifference) return trendDifference;
        return Number(b.currentPlayers || 0) - Number(a.currentPlayers || 0);
      });
    }
    return list;
  };
  const pageGames = (extraGames = [], options = {}) => {
    const mode = options.mode || "global";
    const extras = Array.isArray(extraGames) ? extraGames : [];
    if (mode === "data") {
      return rotateByMode([...extras, ...catalogGames().slice(0, 160), ...fallbackVisualGames], mode);
    }
    if (mode === "analytics") {
      return rotateByMode([...extras, ...seedGames(), ...fallbackVisualGames], mode);
    }
    if (mode === "trends") {
      return rotateByMode([...extras, ...fallbackVisualGames, ...seedGames()], mode);
    }
    return [...extras, ...fallbackVisualGames];
  };

  window.UPTREND_GAME_VISUALS = {
    weekId,
    rankGames,
    getWeeklyGames(limit = 20, extraGames = [], options = {}) {
      return rankGames(pageGames(extraGames, options), limit);
    },
    getNextWeeklyRefreshAt() {
      const elapsed = now.getTime() - Date.UTC(now.getUTCFullYear(), 0, 1);
      return new Date(Date.UTC(now.getUTCFullYear(), 0, 1) + (Math.floor(elapsed / WEEK_MS) + 1) * WEEK_MS).toISOString();
    }
  };
})();
