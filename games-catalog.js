const verifiedCatalog = [
  {
    title: "Fortnite",
    genre: "Shooter",
    tags: ["Action", "Shooter", "Multiplayer", "Battle Royale"],
    price: 0,
    priceLabel: "Free",
    rating: "13+",
    platform: "Cross-platform",
    os: ["Windows"],
    playerMode: "Online PvP",
    deck: "Unsupported",
    vr: false,
    achievements: false,
    cloud: true,
    discount: 0,
    releaseLabel: "Jul 21, 2017",
    releaseDate: new Date(2017, 6, 21),
    reviewSummary: "Very Positive",
    reviewCount: 0,
    trend: 31,
    forecast: "Rising",
    source: "Epic",
    sourceUrl: "https://store.epicgames.com/en-US/p/fortnite",
    imageUrl: "https://cdn2.unrealengine.com/fortnite-og-social-1920x1080-a5adda66fab9.jpg",
    reviewUrl: "https://www.ign.com/articles/2018/03/27/fortnite-battle-royale-review"
  },
  {
    title: "Counter-Strike 2",
    genre: "Shooter",
    tags: ["Action", "FPS", "Competitive", "eSports"],
    price: 0,
    priceLabel: "Free",
    rating: "16+",
    platform: "PC",
    os: ["Windows", "SteamOS + Linux"],
    playerMode: "Online PvP",
    deck: "Playable",
    vr: false,
    achievements: true,
    cloud: true,
    discount: 0,
    releaseLabel: "Aug 21, 2012",
    releaseDate: new Date(2012, 7, 21),
    reviewSummary: "Very Positive",
    reviewCount: 0,
    trend: 18,
    forecast: "Rising",
    source: "Steam",
    sourceUrl: "https://store.steampowered.com/app/730/CounterStrike_2/",
    imageUrl: "https://cdn.akamai.steamstatic.com/steam/apps/730/header.jpg",
    reviewUrl: "https://store.steampowered.com/app/730/CounterStrike_2/#app_reviews_hash"
  },
  {
    title: "Rocket League",
    genre: "Sports",
    tags: ["Sports", "Racing", "Competitive", "Multiplayer"],
    price: 0,
    priceLabel: "Free",
    rating: "13+",
    platform: "Cross-platform",
    os: ["Windows"],
    playerMode: "Online PvP",
    deck: "Unsupported",
    vr: false,
    achievements: true,
    cloud: true,
    discount: 0,
    releaseLabel: "Jul 7, 2015",
    releaseDate: new Date(2015, 6, 7),
    reviewSummary: "Very Positive",
    reviewCount: 0,
    trend: 12,
    forecast: "Stable",
    source: "Epic",
    sourceUrl: "https://store.epicgames.com/en-US/p/rocket-league",
    imageUrl: "https://cdn.akamai.steamstatic.com/steam/apps/252950/header.jpg",
    reviewUrl: "https://www.ign.com/articles/2015/07/14/rocket-league-review"
  },
  {
    title: "Genshin Impact",
    genre: "RPG",
    tags: ["RPG", "Open World", "Anime", "Adventure"],
    price: 0,
    priceLabel: "Free",
    rating: "13+",
    platform: "Cross-platform",
    os: ["Windows"],
    playerMode: "Single-player",
    deck: "Unsupported",
    vr: false,
    achievements: true,
    cloud: true,
    discount: 0,
    releaseLabel: "Sep 28, 2020",
    releaseDate: new Date(2020, 8, 28),
    reviewSummary: "Very Positive",
    reviewCount: 0,
    trend: 16,
    forecast: "Rising",
    source: "Epic",
    sourceUrl: "https://store.epicgames.com/en-US/p/genshin-impact",
    imageUrl: "https://upload-os-bbs.hoyolab.com/upload/2021/09/15/1015537/c1825098cd80ce7b795d5d1a009c44a3_5526321869801566096.jpg",
    reviewUrl: "https://www.ign.com/articles/genshin-impact-review"
  },
  {
    title: "Honkai: Star Rail",
    genre: "RPG",
    tags: ["RPG", "Anime", "Turn-Based Combat", "Adventure"],
    price: 0,
    priceLabel: "Free",
    rating: "13+",
    platform: "Cross-platform",
    os: ["Windows"],
    playerMode: "Single-player",
    deck: "Unsupported",
    vr: false,
    achievements: true,
    cloud: true,
    discount: 0,
    releaseLabel: "Apr 26, 2023",
    releaseDate: new Date(2023, 3, 26),
    reviewSummary: "Very Positive",
    reviewCount: 0,
    trend: 21,
    forecast: "Rising",
    source: "Epic",
    sourceUrl: "https://store.epicgames.com/en-US/p/honkai-star-rail",
    imageUrl: "https://fastcdn.hoyoverse.com/content-v2/hkrpg/124053/9704692e951486dd94f57c72e0fdab24_8804620361037459891.jpg",
    reviewUrl: "https://www.ign.com/articles/honkai-star-rail-review"
  },
  {
    title: "Zenless Zone Zero",
    genre: "Action RPG",
    tags: ["Action", "Anime", "RPG", "Combat"],
    price: 0,
    priceLabel: "Free",
    rating: "13+",
    platform: "Cross-platform",
    os: ["Windows"],
    playerMode: "Single-player",
    deck: "Unsupported",
    vr: false,
    achievements: true,
    cloud: true,
    discount: 0,
    releaseLabel: "Jul 4, 2024",
    releaseDate: new Date(2024, 6, 4),
    reviewSummary: "Very Positive",
    reviewCount: 0,
    trend: 24,
    forecast: "Rising",
    source: "Epic",
    sourceUrl: "https://store.epicgames.com/en-US/p/zenless-zone-zero-c7c151",
    imageUrl: "https://fastcdn.hoyoverse.com/content-v2/nap/113906/4f9ecf5a1decd4374b992aaae44eeb20_4321962284544752634.jpg",
    reviewUrl: "https://www.ign.com/articles/zenless-zone-zero-review"
  },
  {
    title: "Warframe",
    genre: "Action RPG",
    tags: ["Action", "Looter Shooter", "Co-op", "Free to Play"],
    price: 0,
    priceLabel: "Free",
    rating: "16+",
    platform: "Cross-platform",
    os: ["Windows"],
    playerMode: "Co-op",
    deck: "Playable",
    vr: false,
    achievements: true,
    cloud: true,
    discount: 0,
    releaseLabel: "Mar 25, 2013",
    releaseDate: new Date(2013, 2, 25),
    reviewSummary: "Very Positive",
    reviewCount: 0,
    trend: 17,
    forecast: "Stable",
    source: "Steam / Epic",
    sourceUrl: "https://store.steampowered.com/app/230410/Warframe/",
    imageUrl: "https://cdn.akamai.steamstatic.com/steam/apps/230410/header.jpg",
    reviewUrl: "https://store.steampowered.com/app/230410/Warframe/#app_reviews_hash"
  },
  {
    title: "Apex Legends",
    genre: "Battle Royale",
    tags: ["Battle Royale", "Shooter", "Team-Based", "FPS"],
    price: 0,
    priceLabel: "Free",
    rating: "16+",
    platform: "Cross-platform",
    os: ["Windows"],
    playerMode: "Online PvP",
    deck: "Unsupported",
    vr: false,
    achievements: true,
    cloud: true,
    discount: 0,
    releaseLabel: "Nov 4, 2020",
    releaseDate: new Date(2020, 10, 4),
    reviewSummary: "Mixed",
    reviewCount: 0,
    trend: 9,
    forecast: "Watch",
    source: "Steam",
    sourceUrl: "https://store.steampowered.com/app/1172470/Apex_Legends/",
    imageUrl: "https://cdn.akamai.steamstatic.com/steam/apps/1172470/header.jpg",
    reviewUrl: "https://store.steampowered.com/app/1172470/Apex_Legends/#app_reviews_hash"
  },
  {
    title: "Marvel Rivals",
    genre: "Hero Shooter",
    tags: ["Hero Shooter", "Action", "Competitive", "Multiplayer"],
    price: 0,
    priceLabel: "Free",
    rating: "13+",
    platform: "Cross-platform",
    os: ["Windows"],
    playerMode: "Online PvP",
    deck: "Playable",
    vr: false,
    achievements: true,
    cloud: true,
    discount: 0,
    releaseLabel: "Dec 5, 2024",
    releaseDate: new Date(2024, 11, 5),
    reviewSummary: "Very Positive",
    reviewCount: 0,
    trend: 28,
    forecast: "Rising",
    source: "Steam / Epic",
    sourceUrl: "https://store.steampowered.com/app/2767030/Marvel_Rivals/",
    imageUrl: "https://cdn.akamai.steamstatic.com/steam/apps/2767030/header.jpg",
    reviewUrl: "https://store.steampowered.com/app/2767030/Marvel_Rivals/#app_reviews_hash"
  },
  {
    title: "PUBG: BATTLEGROUNDS",
    genre: "Battle Royale",
    tags: ["Battle Royale", "Shooter", "Survival", "Online PvP"],
    price: 0,
    priceLabel: "Free",
    rating: "16+",
    platform: "Cross-platform",
    os: ["Windows"],
    playerMode: "Online PvP",
    deck: "Playable",
    vr: false,
    achievements: true,
    cloud: true,
    discount: 0,
    releaseLabel: "Dec 21, 2017",
    releaseDate: new Date(2017, 11, 21),
    reviewSummary: "Mixed",
    reviewCount: 0,
    trend: 8,
    forecast: "Stable",
    source: "Steam / Epic",
    sourceUrl: "https://store.steampowered.com/app/578080/PUBG_BATTLEGROUNDS/",
    imageUrl: "https://cdn.akamai.steamstatic.com/steam/apps/578080/header.jpg",
    reviewUrl: "https://store.steampowered.com/app/578080/PUBG_BATTLEGROUNDS/#app_reviews_hash"
  },
  {
    title: "The Sims 4",
    genre: "Simulation",
    tags: ["Simulation", "Life Sim", "Casual", "Singleplayer"],
    price: 0,
    priceLabel: "Free",
    rating: "13+",
    platform: "Cross-platform",
    os: ["Windows", "macOS"],
    playerMode: "Single-player",
    deck: "Playable",
    vr: false,
    achievements: true,
    cloud: true,
    discount: 0,
    releaseLabel: "Jun 18, 2020",
    releaseDate: new Date(2020, 5, 18),
    reviewSummary: "Mostly Positive",
    reviewCount: 0,
    trend: 7,
    forecast: "Stable",
    source: "Steam / Epic",
    sourceUrl: "https://store.steampowered.com/app/1222670/The_Sims_4/",
    imageUrl: "https://cdn.akamai.steamstatic.com/steam/apps/1222670/header.jpg",
    reviewUrl: "https://store.steampowered.com/app/1222670/The_Sims_4/#app_reviews_hash"
  },
  {
    title: "Dota 2",
    genre: "MOBA",
    tags: ["MOBA", "Strategy", "Competitive", "eSports"],
    price: 0,
    priceLabel: "Free",
    rating: "16+",
    platform: "PC",
    os: ["Windows", "macOS", "SteamOS + Linux"],
    playerMode: "Online PvP",
    deck: "Playable",
    vr: false,
    achievements: true,
    cloud: true,
    discount: 0,
    releaseLabel: "Jul 9, 2013",
    releaseDate: new Date(2013, 6, 9),
    reviewSummary: "Very Positive",
    reviewCount: 0,
    trend: 11,
    forecast: "Stable",
    source: "Steam",
    sourceUrl: "https://store.steampowered.com/app/570/Dota_2/",
    imageUrl: "https://cdn.akamai.steamstatic.com/steam/apps/570/header.jpg",
    reviewUrl: "https://store.steampowered.com/app/570/Dota_2/#app_reviews_hash"
  },
  {
    title: "Baldur's Gate 3",
    genre: "RPG",
    tags: ["RPG", "CRPG", "Story Rich", "Co-op"],
    price: 59.99,
    priceLabel: "$59.99",
    rating: "18+",
    platform: "Cross-platform",
    os: ["Windows", "macOS"],
    playerMode: "Co-op",
    deck: "Verified",
    vr: false,
    achievements: true,
    cloud: true,
    discount: 0,
    releaseLabel: "Aug 3, 2023",
    releaseDate: new Date(2023, 7, 3),
    reviewSummary: "Overwhelmingly Positive",
    reviewCount: 0,
    trend: 14,
    forecast: "Stable",
    source: "Steam",
    sourceUrl: "https://store.steampowered.com/app/1086940/Baldurs_Gate_3/",
    imageUrl: "https://cdn.akamai.steamstatic.com/steam/apps/1086940/header.jpg",
    reviewUrl: "https://www.ign.com/articles/baldurs-gate-3-review"
  },
  {
    title: "ELDEN RING",
    genre: "Action RPG",
    tags: ["Souls-like", "Action RPG", "Open World", "Dark Fantasy"],
    price: 59.99,
    priceLabel: "$59.99",
    rating: "16+",
    platform: "Cross-platform",
    os: ["Windows"],
    playerMode: "Single-player",
    deck: "Verified",
    vr: false,
    achievements: true,
    cloud: true,
    discount: 0,
    releaseLabel: "Feb 24, 2022",
    releaseDate: new Date(2022, 1, 24),
    reviewSummary: "Very Positive",
    reviewCount: 0,
    trend: 13,
    forecast: "Stable",
    source: "Steam",
    sourceUrl: "https://store.steampowered.com/app/1245620/ELDEN_RING/",
    imageUrl: "https://cdn.akamai.steamstatic.com/steam/apps/1245620/header.jpg",
    reviewUrl: "https://www.ign.com/articles/elden-ring-review"
  },
  {
    title: "Cyberpunk 2077",
    genre: "RPG",
    tags: ["Cyberpunk", "Open World", "RPG", "Sci-fi"],
    price: 26.99,
    priceLabel: "$26.99",
    rating: "18+",
    platform: "Cross-platform",
    os: ["Windows"],
    playerMode: "Single-player",
    deck: "Verified",
    vr: false,
    achievements: true,
    cloud: true,
    discount: 55,
    releaseLabel: "Dec 9, 2020",
    releaseDate: new Date(2020, 11, 9),
    reviewSummary: "Very Positive",
    reviewCount: 0,
    trend: 18,
    forecast: "Rising",
    source: "Steam",
    sourceUrl: "https://store.steampowered.com/app/1091500/Cyberpunk_2077/",
    imageUrl: "https://cdn.akamai.steamstatic.com/steam/apps/1091500/header.jpg",
    reviewUrl: "https://www.ign.com/articles/cyberpunk-2077-review"
  },
  {
    title: "Red Dead Redemption 2",
    genre: "Action Adventure",
    tags: ["Open World", "Western", "Story Rich", "Adventure"],
    price: 14.99,
    priceLabel: "$14.99",
    rating: "18+",
    platform: "Cross-platform",
    os: ["Windows"],
    playerMode: "Single-player",
    deck: "Playable",
    vr: false,
    achievements: true,
    cloud: true,
    discount: 75,
    releaseLabel: "Dec 5, 2019",
    releaseDate: new Date(2019, 11, 5),
    reviewSummary: "Very Positive",
    reviewCount: 0,
    trend: 10,
    forecast: "Stable",
    source: "Steam",
    sourceUrl: "https://store.steampowered.com/app/1174180/Red_Dead_Redemption_2/",
    imageUrl: "https://cdn.akamai.steamstatic.com/steam/apps/1174180/header.jpg",
    reviewUrl: "https://www.ign.com/articles/2018/10/25/red-dead-redemption-2-review"
  },
  {
    title: "Rust",
    genre: "Survival",
    tags: ["Survival", "Crafting", "Open World", "Online PvP"],
    price: 39.99,
    priceLabel: "$39.99",
    rating: "18+",
    platform: "Cross-platform",
    os: ["Windows", "macOS"],
    playerMode: "Online PvP",
    deck: "Playable",
    vr: false,
    achievements: true,
    cloud: true,
    discount: 0,
    releaseLabel: "Feb 8, 2018",
    releaseDate: new Date(2018, 1, 8),
    reviewSummary: "Very Positive",
    reviewCount: 0,
    trend: 16,
    forecast: "Stable",
    source: "Steam",
    sourceUrl: "https://store.steampowered.com/app/252490/Rust/",
    imageUrl: "https://cdn.akamai.steamstatic.com/steam/apps/252490/header.jpg",
    reviewUrl: "https://store.steampowered.com/app/252490/Rust/#app_reviews_hash"
  },
  {
    title: "HELLDIVERS 2",
    genre: "Shooter",
    tags: ["Co-op", "Shooter", "Action", "PvE"],
    price: 39.99,
    priceLabel: "$39.99",
    rating: "18+",
    platform: "Cross-platform",
    os: ["Windows"],
    playerMode: "Co-op",
    deck: "Playable",
    vr: false,
    achievements: true,
    cloud: true,
    discount: 0,
    releaseLabel: "Feb 8, 2024",
    releaseDate: new Date(2024, 1, 8),
    reviewSummary: "Mostly Positive",
    reviewCount: 0,
    trend: 23,
    forecast: "Rising",
    source: "Steam",
    sourceUrl: "https://store.steampowered.com/app/553850/HELLDIVERS_2/",
    imageUrl: "https://cdn.akamai.steamstatic.com/steam/apps/553850/header.jpg",
    reviewUrl: "https://www.ign.com/articles/helldivers-2-review"
  },
  {
    title: "Dead by Daylight",
    genre: "Horror",
    tags: ["Horror", "Online PvP", "Survival Horror", "Multiplayer"],
    price: 19.99,
    priceLabel: "$19.99",
    rating: "18+",
    platform: "Cross-platform",
    os: ["Windows"],
    playerMode: "Online PvP",
    deck: "Playable",
    vr: false,
    achievements: true,
    cloud: true,
    discount: 0,
    releaseLabel: "Jun 14, 2016",
    releaseDate: new Date(2016, 5, 14),
    reviewSummary: "Very Positive",
    reviewCount: 0,
    trend: 9,
    forecast: "Stable",
    source: "Steam",
    sourceUrl: "https://store.steampowered.com/app/381210/Dead_by_Daylight/",
    imageUrl: "https://cdn.akamai.steamstatic.com/steam/apps/381210/header.jpg",
    reviewUrl: "https://store.steampowered.com/app/381210/Dead_by_Daylight/#app_reviews_hash"
  },
  {
    title: "No Man's Sky",
    genre: "Survival",
    tags: ["Open World", "Space", "Survival", "Exploration"],
    price: 23.99,
    priceLabel: "$23.99",
    rating: "13+",
    platform: "Cross-platform",
    os: ["Windows", "macOS"],
    playerMode: "Co-op",
    deck: "Verified",
    vr: true,
    achievements: true,
    cloud: true,
    discount: 60,
    releaseLabel: "Aug 12, 2016",
    releaseDate: new Date(2016, 7, 12),
    reviewSummary: "Very Positive",
    reviewCount: 0,
    trend: 19,
    forecast: "Rising",
    source: "Steam",
    sourceUrl: "https://store.steampowered.com/app/275850/No_Mans_Sky/",
    imageUrl: "https://cdn.akamai.steamstatic.com/steam/apps/275850/header.jpg",
    reviewUrl: "https://www.ign.com/articles/no-mans-sky-review-3"
  },
  {
    title: "Euro Truck Simulator 2",
    genre: "Simulation",
    tags: ["Simulation", "Driving", "Automobile Sim", "Relaxing"],
    price: 4.99,
    priceLabel: "$4.99",
    rating: "13+",
    platform: "PC",
    os: ["Windows", "macOS", "SteamOS + Linux"],
    playerMode: "Single-player",
    deck: "Playable",
    vr: true,
    achievements: true,
    cloud: true,
    discount: 75,
    releaseLabel: "Oct 12, 2012",
    releaseDate: new Date(2012, 9, 12),
    reviewSummary: "Overwhelmingly Positive",
    reviewCount: 0,
    trend: 8,
    forecast: "Stable",
    source: "Steam",
    sourceUrl: "https://store.steampowered.com/app/227300/Euro_Truck_Simulator_2/",
    imageUrl: "https://cdn.akamai.steamstatic.com/steam/apps/227300/header.jpg",
    reviewUrl: "https://store.steampowered.com/app/227300/Euro_Truck_Simulator_2/#app_reviews_hash"
  },
  {
    title: "Forza Horizon 5",
    genre: "Racing",
    tags: ["Racing", "Open World", "Driving", "Multiplayer"],
    price: 29.99,
    priceLabel: "$29.99",
    rating: "13+",
    platform: "Cross-platform",
    os: ["Windows"],
    playerMode: "Multi-player",
    deck: "Playable",
    vr: false,
    achievements: true,
    cloud: true,
    discount: 50,
    releaseLabel: "Nov 8, 2021",
    releaseDate: new Date(2021, 10, 8),
    reviewSummary: "Very Positive",
    reviewCount: 0,
    trend: 11,
    forecast: "Stable",
    source: "Steam",
    sourceUrl: "https://store.steampowered.com/app/1551360/Forza_Horizon_5/",
    imageUrl: "https://cdn.akamai.steamstatic.com/steam/apps/1551360/header.jpg",
    reviewUrl: "https://www.ign.com/articles/forza-horizon-5-review"
  },
  {
    title: "Fallout 76",
    genre: "RPG",
    tags: ["RPG", "Open World", "Multiplayer", "Post-apocalyptic"],
    price: 39.99,
    priceLabel: "$39.99",
    rating: "18+",
    platform: "Cross-platform",
    os: ["Windows"],
    playerMode: "Multi-player",
    deck: "Playable",
    vr: false,
    achievements: true,
    cloud: true,
    discount: 0,
    releaseLabel: "Apr 14, 2020",
    releaseDate: new Date(2020, 3, 14),
    reviewSummary: "Mostly Positive",
    reviewCount: 0,
    trend: 12,
    forecast: "Stable",
    source: "Steam",
    sourceUrl: "https://store.steampowered.com/app/1151340/Fallout_76/",
    imageUrl: "https://cdn.akamai.steamstatic.com/steam/apps/1151340/header.jpg",
    reviewUrl: "https://store.steampowered.com/app/1151340/Fallout_76/#app_reviews_hash"
  },
  {
    title: "Grand Theft Auto V Enhanced",
    genre: "Action Adventure",
    tags: ["Open World", "Crime", "Action", "Multiplayer"],
    price: 29.99,
    priceLabel: "$29.99",
    rating: "18+",
    platform: "Cross-platform",
    os: ["Windows"],
    playerMode: "Multi-player",
    deck: "Playable",
    vr: false,
    achievements: true,
    cloud: true,
    discount: 0,
    releaseLabel: "Mar 4, 2025",
    releaseDate: new Date(2025, 2, 4),
    reviewSummary: "Mostly Positive",
    reviewCount: 0,
    trend: 15,
    forecast: "Stable",
    source: "Steam",
    sourceUrl: "https://store.steampowered.com/app/3240220/Grand_Theft_Auto_V_Enhanced/",
    imageUrl: "https://cdn.akamai.steamstatic.com/steam/apps/3240220/header.jpg",
    reviewUrl: "https://store.steampowered.com/app/3240220/Grand_Theft_Auto_V_Enhanced/#app_reviews_hash"
  },
  {
    title: "EA SPORTS FC 26",
    genre: "Sports",
    tags: ["Sports", "Football (Soccer)", "Competitive", "Multiplayer"],
    price: 22.49,
    priceLabel: "$22.49",
    rating: "13+",
    platform: "Cross-platform",
    os: ["Windows"],
    playerMode: "Multi-player",
    deck: "Playable",
    vr: false,
    achievements: true,
    cloud: true,
    discount: 75,
    releaseLabel: "Sep 25, 2025",
    releaseDate: new Date(2025, 8, 25),
    reviewSummary: "Mixed",
    reviewCount: 0,
    trend: 20,
    forecast: "Watch",
    source: "Epic",
    sourceUrl: "https://store.steampowered.com/app/3405690/EA_SPORTS_FC_26/",
    imageUrl: "https://cdn.akamai.steamstatic.com/steam/apps/3405690/header.jpg",
    reviewUrl: "https://store.steampowered.com/app/3405690/EA_SPORTS_FC_26/#app_reviews_hash"
  },
  {
    title: "Super Meat Boy 3D",
    genre: "Platformer",
    tags: ["Platformer", "Precision Platformer", "Action", "Difficult"],
    price: 22.49,
    priceLabel: "$22.49",
    rating: "13+",
    platform: "PC",
    os: ["Windows"],
    playerMode: "Single-player",
    deck: "Unsupported",
    vr: false,
    achievements: true,
    cloud: true,
    discount: 10,
    releaseLabel: "2026",
    releaseDate: new Date(2026, 0, 1),
    reviewSummary: "Mostly Positive",
    reviewCount: 0,
    trend: 22,
    forecast: "Watch",
    source: "Epic",
    sourceUrl: "https://store.steampowered.com/app/3288210/Super_Meat_Boy_3D/",
    imageUrl: "https://cdn.akamai.steamstatic.com/steam/apps/3288210/header.jpg",
    reviewUrl: "https://store.steampowered.com/app/3288210/Super_Meat_Boy_3D/#app_reviews_hash"
  },
  {
    title: "ARK: Survival Evolved",
    genre: "Survival",
    tags: ["Survival", "Open World", "Crafting", "Dinosaurs"],
    price: null,
    priceLabel: "Check Steam",
    rating: "16+",
    platform: "Cross-platform",
    os: ["Windows", "macOS", "SteamOS + Linux"],
    playerMode: "Multi-player",
    deck: "Playable",
    vr: false,
    achievements: true,
    cloud: true,
    discount: 0,
    releaseLabel: "Aug 27, 2017",
    releaseDate: new Date(2017, 7, 27),
    reviewSummary: "Very Positive",
    reviewCount: 0,
    trend: 12,
    forecast: "Stable",
    source: "Steam",
    sourceUrl: "https://store.steampowered.com/app/346110/ARK_Survival_Evolved/",
    imageUrl: "https://cdn.akamai.steamstatic.com/steam/apps/346110/header.jpg",
    reviewUrl: "https://store.steampowered.com/app/346110/ARK_Survival_Evolved/#app_reviews_hash",
    steamAppId: 346110
  }
];

const steamExtraCatalog = window.STEAM_EXTRA_CATALOG || [];
const wikidataExtraCatalog = window.WIKIDATA_EXTRA_CATALOG || [];
const catalog = [...verifiedCatalog, ...steamExtraCatalog, ...wikidataExtraCatalog];
const defaultCatalog = catalog;
let renderToken = 0;

const genericFilterValues = new Set(["?", "Steam Catalog", "Multi-platform", "Catalog source"]);
const cleanFilterValue = (value) => {
  const text = String(value || "").trim();
  return text && !genericFilterValues.has(text) ? text : "";
};
const commonGenreOptions = [
  "Action",
  "Action Adventure",
  "Adventure",
  "Battle Royale",
  "Building",
  "Crafting",
  "Fighting",
  "Horror",
  "Open World",
  "RPG",
  "Sandbox",
  "Shooter",
  "Simulation",
  "Sports",
  "Strategy",
  "Survival"
];
const genres = [...new Set(catalog.flatMap((game) => [
  cleanFilterValue(game.genre),
  ...(Array.isArray(game.tags) ? game.tags.map(cleanFilterValue) : [])
]).concat(commonGenreOptions).filter(Boolean))].sort();
const platforms = ["Cross-platform", "PC", "PlayStation", "Xbox", "Nintendo Switch", "Mobile", "?"];
const steamTags = [...new Set(catalog.flatMap((game) => Array.isArray(game.tags) ? game.tags.map(cleanFilterValue) : []).filter(Boolean))].sort();
const osOptions = ["Windows", "macOS", "SteamOS + Linux"];
const playerModes = ["Single-player", "Multi-player", "Co-op", "Online PvP"];
const deckStatuses = ["Verified", "Playable", "Unsupported"];
const escapeHtml = (value) =>
  String(value ?? "")
    .replace(/&/g, "&amp;")
    .replace(/"/g, "&quot;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;");

const els = {
  titleSearch: document.getElementById("titleSearch"),
  genreFilter: document.getElementById("genreFilter"),
  tagFilter: document.getElementById("tagFilter"),
  platformFilter: document.getElementById("platformFilter"),
  forecastFilter: document.getElementById("forecastFilter"),
  reviewFilter: document.getElementById("reviewFilter"),
  contentSafetyFilter: document.getElementById("contentSafetyFilter"),
  deckFilter: document.getElementById("deckFilter"),
  osFilter: document.getElementById("osFilter"),
  playerModeFilter: document.getElementById("playerModeFilter"),
  sortFilter: document.getElementById("sortFilter"),
  priceRangePreset: document.getElementById("priceRangePreset"),
  minPrice: document.getElementById("minPrice"),
  maxPrice: document.getElementById("maxPrice"),
  freeOnly: document.getElementById("freeOnly"),
  premiumOnly: document.getElementById("premiumOnly"),
  discountOnly: document.getElementById("discountOnly"),
  vrOnly: document.getElementById("vrOnly"),
  achievementsOnly: document.getElementById("achievementsOnly"),
  cloudOnly: document.getElementById("cloudOnly"),
  resetFilters: document.getElementById("resetFilters"),
  catalogList: document.getElementById("catalogList"),
  catalogCount: document.getElementById("catalogCount"),
  visibleCount: document.getElementById("visibleCount"),
  searchModeHint: document.getElementById("searchModeHint"),
  avgPrice: document.getElementById("avgPrice"),
  priceRangeLabel: document.getElementById("priceRangeLabel"),
  risingCount: document.getElementById("risingCount"),
  discountCount: document.getElementById("discountCount"),
  deckCount: document.getElementById("deckCount"),
  vrCount: document.getElementById("vrCount"),
  reviewCount: document.getElementById("reviewCount")
};

const populateSelect = (select, values) => {
  values.forEach((value) => {
    const option = document.createElement("option");
    option.value = value;
    option.textContent = value;
    select.appendChild(option);
  });
};

const pillClass = (forecast) => {
  if (forecast === "Rising") return "pill-green";
  if (forecast === "Stable") return "pill-blue";
  if (forecast === "Cooling") return "pill-rose";
  if (forecast === "?") return "pill-blue";
  return "pill-amber";
};

const money = (value) => (value === 0 ? "Free" : `$${value.toFixed(2)}`);
const hasKnownPrice = (game) => typeof game.price === "number";
const priceText = (game) => game.priceLabel || (hasKnownPrice(game) ? money(game.price) : "Check store");
const estimatedOriginalPrice = (game) => {
  if (!hasKnownPrice(game) || !game.discount || game.discount >= 100) return null;
  return Number((game.price / (1 - game.discount / 100)).toFixed(2));
};
const priceBucket = (price) => {
  if (typeof price !== "number") return "Check store";
  if (price === 0) return "Free";
  if (price < 10) return "Under $10";
  if (price < 25) return "$10-$25";
  if (price < 50) return "$25-$50";
  return "$50+";
};
const steamAppIdFor = (game) => {
  if (game.steamAppId) return String(game.steamAppId);
  const match = String(game.sourceUrl || "").match(/store\.steampowered\.com\/app\/(\d+)/i);
  return match ? match[1] : "";
};
const reviewLink = (game) => game.reviewUrl || (game.steamAppId ? `https://store.steampowered.com/app/${game.steamAppId}/#app_reviews_hash` : game.sourceUrl);
const isVerifiedEntry = (game) => game.source !== "Wikidata" && game.genre !== "Steam Catalog";
const sourceLabel = (game) => isVerifiedEntry(game) ? "Verified details" : "Catalog source";
const videoCache = new Map();
const adultContentTerms = [
  "adult only",
  "adult game",
  "adult content",
  "adult patch",
  "sexual content",
  "sexual themes"
];
const adultContentPattern = /\b(sex|sexual|nudity|nude|hentai|eroge|porn|porno|pornography|pornographic|xxx|nsfw)\b/i;
const isNsfwGame = (game) => {
  if (game.nsfw === true) return true;
  const searchable = [
    game.title,
    game.genre,
    game.deck,
    game.forecast,
    game.reviewSummary,
    ...(Array.isArray(game.tags) ? game.tags : [])
  ].join(" ").toLowerCase();
  return adultContentTerms.some((term) => searchable.includes(term)) || adultContentPattern.test(searchable);
};
const artworkMarkup = (game) => {
  const fallback = `<div class="art-fallback" aria-label="Artwork unavailable">?</div>`;
  if (!game.imageUrl) return fallback;
  return `
    <a class="catalog-art-link" href="${escapeHtml(game.sourceUrl)}" target="_blank" rel="noopener noreferrer" aria-label="Open ${escapeHtml(game.title)} store page">
      <img src="${escapeHtml(game.imageUrl)}" alt="${escapeHtml(game.title)} store artwork" loading="lazy" onerror="this.onerror=null; this.insertAdjacentHTML('afterend', '<div class=&quot;art-fallback&quot; aria-label=&quot;Artwork unavailable&quot;>?</div>'); this.remove();">
    </a>
  `;
};
const youtubeSearchLink = (title) => `https://www.youtube.com/results?search_query=${encodeURIComponent(`${title} gameplay showcase trailer`)}`;
const steamVideoFromApp = async (appId) => {
  if (!appId) return null;
  if (videoCache.has(appId)) return videoCache.get(appId);
  const empty = null;
  try {
    const response = await fetch(`https://store.steampowered.com/api/appdetails?appids=${encodeURIComponent(appId)}&filters=movies`, {
      method: "GET"
    });
    if (!response.ok) throw new Error("Steam video request failed.");
    const payload = await response.json();
    const movies = payload && payload[appId] && payload[appId].success && payload[appId].data && Array.isArray(payload[appId].data.movies)
      ? payload[appId].data.movies
      : [];
    const movie = movies.find((item) => item.highlight) || movies[0];
    if (!movie) {
      videoCache.set(appId, empty);
      return empty;
    }
    const source = (movie.webm && (movie.webm.max || movie.webm["480"])) || (movie.mp4 && (movie.mp4.max || movie.mp4["480"])) || "";
    const type = movie.webm && (movie.webm.max || movie.webm["480"]) ? "video/webm" : "video/mp4";
    const result = source ? {
      name: movie.name || "Steam gameplay video",
      poster: movie.thumbnail || "",
      source,
      type
    } : empty;
    videoCache.set(appId, result);
    return result;
  } catch (error) {
    videoCache.set(appId, empty);
    return empty;
  }
};
const videoButtonMarkup = (game) => {
  const appId = steamAppIdFor(game);
  return `
    <button
      class="result-link"
      type="button"
      data-open-video
      data-track-game-action="video"
      data-game-title="${escapeHtml(game.title)}"
      data-game-source-url="${escapeHtml(game.sourceUrl || "")}"
      data-game-source="${escapeHtml(game.source || "")}"
      data-game-genre="${escapeHtml(game.genre || "")}"
      data-game-tags="${escapeHtml((game.tags || []).join(" / "))}"
      data-game-platform="${escapeHtml(game.platform || "")}"
      data-game-image-url="${escapeHtml(game.imageUrl || "")}"
      data-game-price="${hasKnownPrice(game) ? escapeHtml(game.price) : ""}"
      data-game-price-label="${escapeHtml(priceText(game))}"
      data-game-original-price="${estimatedOriginalPrice(game) === null ? "" : escapeHtml(estimatedOriginalPrice(game))}"
      data-game-discount="${escapeHtml(game.discount || 0)}"
      data-game-price-bucket="${escapeHtml(priceBucket(game.price))}"
      data-steam-app-id="${escapeHtml(appId)}">
      <i class="fa-solid fa-circle-play"></i> Video
    </button>
  `;
};
const currentPriceRangeLabel = () => {
  const min = Number(els.minPrice.value || 0);
  const max = Number(els.maxPrice.value || 80);
  if (els.freeOnly.checked || (min === 0 && max === 0)) return "Free";
  if (min === 0 && max >= 80) return "Any";
  if (min === 0) return `Under $${max}`;
  if (max >= 80) return `$${min}+`;
  return `$${min}-$${max}`;
};
const applyPricePreset = () => {
  const preset = els.priceRangePreset.value;
  if (preset === "free") {
    els.minPrice.value = 0;
    els.maxPrice.value = 0;
    els.freeOnly.checked = true;
    els.premiumOnly.checked = false;
    return;
  }
  els.freeOnly.checked = false;
  if (preset === "under10") {
    els.minPrice.value = 0;
    els.maxPrice.value = 10;
  } else if (preset === "10to25") {
    els.minPrice.value = 10;
    els.maxPrice.value = 25;
  } else if (preset === "25to50") {
    els.minPrice.value = 25;
    els.maxPrice.value = 50;
  } else if (preset === "50plus") {
    els.minPrice.value = 50;
    els.maxPrice.value = 80;
  } else {
    els.minPrice.value = 0;
    els.maxPrice.value = 80;
  }
};
const syncPricePreset = () => {
  const min = Number(els.minPrice.value || 0);
  const max = Number(els.maxPrice.value || 80);
  if (els.freeOnly.checked || (min === 0 && max === 0)) els.priceRangePreset.value = "free";
  else if (min === 0 && max === 10) els.priceRangePreset.value = "under10";
  else if (min === 10 && max === 25) els.priceRangePreset.value = "10to25";
  else if (min === 25 && max === 50) els.priceRangePreset.value = "25to50";
  else if (min === 50 && max === 80) els.priceRangePreset.value = "50plus";
  else els.priceRangePreset.value = "all";
};

const selectedAges = () =>
  [...document.querySelectorAll(".age-check")]
    .filter((input) => input.checked)
    .map((input) => input.value);

const setText = (element, value) => {
  if (element) element.textContent = value;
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
const saveActivity = (activity) => {
  localStorage.setItem(activityKey, JSON.stringify({
    searches: activity.searches.slice(-80),
    actions: activity.actions.slice(-160),
    games: activity.games.slice(-80)
  }));
};
const trackActivity = (type, payload = {}) => {
  const activity = readActivity();
  const event = { type, at: Date.now(), ...payload };
  if (type === "search") activity.searches.push(event);
  else if (type === "game") activity.games.push(event);
  else activity.actions.push(event);
  saveActivity(activity);
};
const numberFromDataset = (value) => {
  if (value === undefined || value === "") return null;
  const number = Number(value);
  return Number.isFinite(number) ? number : null;
};
const trackedGameFromElement = (element) => ({
  title: element.dataset.gameTitle || element.dataset.title || "",
  source: element.dataset.gameSource || "",
  sourceUrl: element.dataset.gameSourceUrl || "",
  genre: element.dataset.gameGenre || "",
  tags: element.dataset.gameTags ? element.dataset.gameTags.split(" / ").filter(Boolean) : [],
  platform: element.dataset.gamePlatform || "",
  imageUrl: element.dataset.gameImageUrl || "",
  price: numberFromDataset(element.dataset.gamePrice),
  priceLabel: element.dataset.gamePriceLabel || "",
  originalPrice: numberFromDataset(element.dataset.gameOriginalPrice),
  discount: Number(element.dataset.gameDiscount || 0),
  priceBucket: element.dataset.gamePriceBucket || ""
});

const normalizeTopicText = (value) =>
  String(value || "")
    .toLowerCase()
    .replace(/&/g, " and ")
    .replace(/[^a-z0-9]+/g, " ")
    .replace(/\s+/g, " ")
    .trim();
const titleTopicRules = [
  { test: /\b(action|combat|battle|brawl|fight|fighter|warrior|ninja|samurai|war|assault|strike|hero)\b/i, topics: ["Action"] },
  { test: /\b(adventure|quest|journey|legend|mystery|explore|expedition|tomb|treasure|island)\b/i, topics: ["Adventure"] },
  { test: /\b(battle royale|fortnite|pubg|apex|warzone|z1 battle royale)\b/i, topics: ["Battle Royale", "Shooter", "Action"] },
  { test: /\b(shooter|shoot|sniper|gun|guns|fps|counter strike|battlefield|call of duty)\b/i, topics: ["Shooter", "Action"] },
  { test: /\b(survival|survive|raft|ark|zombie|zombies)\b/i, topics: ["Survival", "Adventure"] },
  { test: /\b(craft|crafting|crafted|build|building|builder|workshop|factory|colony|base|sandbox|minecraft|terraria|survival)\b/i, topics: ["Crafting", "Building", "Sandbox", "Survival"] },
  { test: /\b(rpg|role playing|fantasy|dragon|elder scrolls|baldur|witcher)\b/i, topics: ["RPG", "Adventure"] },
  { test: /\b(open world|sandbox|minecraft|gta|grand theft auto)\b/i, topics: ["Open World", "Adventure"] },
  { test: /\b(strategy|tactics|tactical|civilization|total war|command)\b/i, topics: ["Strategy"] },
  { test: /\b(simulator|simulation|sim|manager|tycoon)\b/i, topics: ["Simulation"] },
  { test: /\b(horror|scary|fear|dead|evil|resident evil)\b/i, topics: ["Horror"] },
  { test: /\b(soccer|football|basketball|baseball|tennis|golf|racing|race|sport|sports)\b/i, topics: ["Sports"] }
];
const topicKeywordGroups = {
  action: ["action", "combat", "battle", "fight", "fighter", "brawl", "warrior", "ninja", "samurai", "assault", "strike", "hero"],
  adventure: ["adventure", "quest", "journey", "legend", "mystery", "explore", "expedition", "treasure", "island", "tomb"],
  "action adventure": ["action", "adventure", "combat", "quest", "journey", "legend", "explore", "battle", "hero"],
  building: ["build", "building", "builder", "construct", "construction", "factory", "colony", "base", "city", "sandbox"],
  crafting: ["craft", "crafting", "crafted", "build", "building", "builder", "workshop", "factory", "colony", "base", "sandbox", "survival", "minecraft", "terraria"],
  sandbox: ["sandbox", "craft", "build", "open world", "minecraft", "terraria", "colony", "base"],
  survival: ["survival", "survive", "raft", "zombie", "zombies", "base", "craft", "ark"],
  shooter: ["shooter", "shoot", "sniper", "gun", "guns", "fps", "strike", "battlefield", "warzone"],
  "battle royale": ["battle royale", "royale", "fortnite", "pubg", "apex", "warzone", "z1"],
  rpg: ["rpg", "role playing", "fantasy", "dragon", "quest", "baldur", "witcher", "elder scrolls"],
  "open world": ["open world", "sandbox", "minecraft", "gta", "grand theft auto", "explore"],
  strategy: ["strategy", "tactics", "tactical", "civilization", "total war", "command"],
  simulation: ["simulator", "simulation", "sim", "manager", "tycoon"],
  horror: ["horror", "scary", "fear", "dead", "evil", "resident evil"],
  sports: ["sport", "sports", "soccer", "football", "basketball", "baseball", "tennis", "golf", "racing", "race"]
};
const keywordsForTopic = (topic) => {
  const normalized = normalizeTopicText(topic);
  const words = normalized.split(" ").filter((word) => word.length > 2);
  return [...new Set([
    ...(topicKeywordGroups[normalized] || []),
    ...words,
    ...(normalized === "crsfting" || normalized === "craftng" ? topicKeywordGroups.crafting : [])
  ].map(normalizeTopicText).filter(Boolean))];
};
const inferredGameTopics = (game) => {
  const text = [
    game.title,
    game.genre,
    ...(Array.isArray(game.tags) ? game.tags : [])
  ].join(" ");
  return [...new Set(titleTopicRules.flatMap((rule) => rule.test.test(text) ? rule.topics : []))];
};
const searchableGameText = (game) => [
  game.title,
  game.source,
  game.platform,
  game.genre,
  game.releaseLabel,
  game.reviewSummary,
  game.forecast,
  ...(Array.isArray(game.tags) ? game.tags : []),
  ...inferredGameTopics(game)
].join(" ");
const gameMatchesTopic = (game, topic) => {
  if (topic === "all") return true;
  const target = normalizeTopicText(topic);
  const directTopics = [game.genre, ...(Array.isArray(game.tags) ? game.tags : []), ...inferredGameTopics(game)];
  if (directTopics.some((value) => normalizeTopicText(value) === target)) return true;

  const searchable = normalizeTopicText(searchableGameText(game));
  if (searchable.includes(target)) return true;

  const targetWords = target.split(" ").filter((word) => word.length > 2);
  if (targetWords.length > 1 && targetWords.some((word) => searchable.includes(word))) return true;
  if (keywordsForTopic(topic).some((keyword) => searchable.includes(keyword))) return true;
  return false;
};

const parseSearchQuery = (rawValue) => {
  const raw = rawValue.trim();
  if (!raw) return { raw, mode: "plain", test: () => true };

  const regexMatch = raw.match(/^\/(.+)\/([dgimsuvy]*)$/);
  if (!regexMatch) {
    const query = raw.toLowerCase();
    const relatedKeywords = keywordsForTopic(query);
    return {
      raw,
      mode: "plain",
      test: (game) => {
        const searchable = normalizeTopicText(searchableGameText(game));
        const normalizedQuery = normalizeTopicText(query);
        return searchable.includes(normalizedQuery) || relatedKeywords.some((keyword) => searchable.includes(keyword));
      }
    };
  }

  const pattern = regexMatch[1];
  const flags = [...new Set(regexMatch[2].replace(/g/g, "").split(""))].join("");
  try {
    const regex = new RegExp(pattern, flags);
    return {
      raw,
      mode: "regex",
      pattern,
      flags,
      test: (game) => regex.test(searchableGameText(game))
    };
  } catch (error) {
    return {
      raw,
      mode: "invalid",
      error: error.message,
      test: () => false
    };
  }
};

const syncSearchModeHint = (searchQuery) => {
  if (!els.searchModeHint) return;
  if (!searchQuery.raw) {
    els.searchModeHint.textContent = "";
    els.searchModeHint.className = "regex-status";
    return;
  }
  if (searchQuery.mode === "regex") {
    els.searchModeHint.textContent = `Regex search active: /${searchQuery.pattern}/${searchQuery.flags}`;
    els.searchModeHint.className = "regex-status success";
    return;
  }
  if (searchQuery.mode === "invalid") {
    els.searchModeHint.textContent = `Regex error: ${searchQuery.error}`;
    els.searchModeHint.className = "regex-status error";
    return;
  }
  els.searchModeHint.textContent = "";
  els.searchModeHint.className = "regex-status";
};

const sortCatalog = (items) => {
  const sorted = [...items];
  const mode = els.sortFilter.value;
  sorted.sort((a, b) => {
    if (mode === "title") return a.title.localeCompare(b.title);
    if (mode === "priceLow") return (a.price ?? Number.POSITIVE_INFINITY) - (b.price ?? Number.POSITIVE_INFINITY) || (b.trend || 0) - (a.trend || 0);
    if (mode === "priceHigh") return (b.price ?? Number.NEGATIVE_INFINITY) - (a.price ?? Number.NEGATIVE_INFINITY) || (b.trend || 0) - (a.trend || 0);
    if (mode === "trend") return (b.trend || 0) - (a.trend || 0);
    if (mode === "reviews") return b.reviewCount - a.reviewCount;
    if (mode === "discount") return b.discount - a.discount;
    if (mode === "deck") return deckStatuses.indexOf(a.deck) - deckStatuses.indexOf(b.deck);
    if (mode === "release") return (b.releaseDate || 0) - (a.releaseDate || 0);
    if (mode === "rating") return Number(String(a.rating).replace("+", "")) - Number(String(b.rating).replace("+", ""));
    return (b.trend || 0) - (a.trend || 0) || b.reviewCount - a.reviewCount;
  });
  return sorted;
};

const cardMarkup = (game) => `
  <article class="catalog-card">
    <div class="catalog-art">
      ${artworkMarkup(game)}
    </div>
      <div>
        <h3 class="m-0 text-lg font-black">${game.title}</h3>
        <p class="support-text m-0 mt-1">${game.source} / ${game.platform}${game.releaseLabel ? ` / ${game.releaseLabel}` : ""}</p>
        <p class="muted-label m-0 mt-1 text-xs">${isVerifiedEntry(game) ? game.tags.join(" / ") : "Real game title with source-backed link"}</p>
        <div class="result-actions">
          <a
            class="result-link primary"
            href="${game.sourceUrl}"
            target="_blank"
            rel="noopener noreferrer"
            data-track-game-action="store"
            data-game-title="${escapeHtml(game.title)}"
            data-game-source="${escapeHtml(game.source || "")}"
            data-game-source-url="${escapeHtml(game.sourceUrl || "")}"
            data-game-genre="${escapeHtml(game.genre || "")}"
            data-game-tags="${escapeHtml((game.tags || []).join(" / "))}"
            data-game-platform="${escapeHtml(game.platform || "")}"
            data-game-image-url="${escapeHtml(game.imageUrl || "")}"
            data-game-price="${hasKnownPrice(game) ? escapeHtml(game.price) : ""}"
            data-game-price-label="${escapeHtml(priceText(game))}"
            data-game-original-price="${estimatedOriginalPrice(game) === null ? "" : escapeHtml(estimatedOriginalPrice(game))}"
            data-game-discount="${escapeHtml(game.discount || 0)}"
            data-game-price-bucket="${escapeHtml(priceBucket(game.price))}">
            <i class="fa-solid fa-cart-shopping"></i> Store
          </a>
          ${videoButtonMarkup(game)}
          <a
            class="result-link"
            href="${reviewLink(game)}"
            target="_blank"
            rel="noopener noreferrer"
            data-track-game-action="reviews"
            data-game-title="${escapeHtml(game.title)}"
            data-game-source="${escapeHtml(game.source || "")}"
            data-game-source-url="${escapeHtml(game.sourceUrl || "")}"
            data-game-genre="${escapeHtml(game.genre || "")}"
            data-game-tags="${escapeHtml((game.tags || []).join(" / "))}"
            data-game-platform="${escapeHtml(game.platform || "")}"
            data-game-image-url="${escapeHtml(game.imageUrl || "")}"
            data-game-price="${hasKnownPrice(game) ? escapeHtml(game.price) : ""}"
            data-game-price-label="${escapeHtml(priceText(game))}"
            data-game-original-price="${estimatedOriginalPrice(game) === null ? "" : escapeHtml(estimatedOriginalPrice(game))}"
            data-game-discount="${escapeHtml(game.discount || 0)}"
            data-game-price-bucket="${escapeHtml(priceBucket(game.price))}">
            <i class="fa-solid fa-star"></i> Reviews
          </a>
          <button
            class="result-link"
            type="button"
            data-open-comments
            data-track-game-action="comments"
            data-game-id="${escapeHtml(window.watchlistStore ? window.watchlistStore.buildId(game) : game.title)}"
            data-game-title="${escapeHtml(game.title)}"
            data-game-source="${escapeHtml(game.source)}"
            data-game-source-url="${escapeHtml(game.sourceUrl)}"
            data-game-genre="${escapeHtml(game.genre || "")}"
            data-game-tags="${escapeHtml((game.tags || []).join(" / "))}"
            data-game-platform="${escapeHtml(game.platform || "")}"
            data-game-image-url="${escapeHtml(game.imageUrl || "")}"
            data-game-price="${hasKnownPrice(game) ? escapeHtml(game.price) : ""}"
            data-game-price-label="${escapeHtml(priceText(game))}"
            data-game-original-price="${estimatedOriginalPrice(game) === null ? "" : escapeHtml(estimatedOriginalPrice(game))}"
            data-game-discount="${escapeHtml(game.discount || 0)}"
            data-game-price-bucket="${escapeHtml(priceBucket(game.price))}">
            <i class="fa-regular fa-comment"></i> Comments
          </button>
          <button
            class="result-link watchlist-toggle"
            type="button"
            data-track-game-action="watchlist"
            data-watchlist-button
            data-watch-id="${window.watchlistStore ? window.watchlistStore.buildId(game) : ""}"
            data-game-title="${escapeHtml(game.title)}"
            data-game-source="${escapeHtml(game.source)}"
            data-game-source-url="${escapeHtml(game.sourceUrl)}"
            data-game-review-url="${escapeHtml(reviewLink(game))}"
            data-game-platform="${escapeHtml(game.platform)}"
            data-game-price="${hasKnownPrice(game) ? escapeHtml(game.price) : ""}"
            data-game-price-label="${escapeHtml(priceText(game))}"
            data-game-original-price="${estimatedOriginalPrice(game) === null ? "" : escapeHtml(estimatedOriginalPrice(game))}"
            data-game-price-bucket="${escapeHtml(priceBucket(game.price))}"
            data-game-rating="${escapeHtml(game.rating || "?")}"
            data-game-image-url="${escapeHtml(game.imageUrl || "")}"
            data-game-release-label="${escapeHtml(game.releaseLabel || "")}"
            data-game-genre="${escapeHtml(game.genre || "")}"
            data-game-tags="${escapeHtml((game.tags || []).join(" / "))}"
            data-game-review-summary="${escapeHtml(game.reviewSummary || "")}"
            data-game-review-count="${escapeHtml(game.reviewCount || 0)}"
            data-game-trend="${escapeHtml(game.trend || 0)}"
            data-game-forecast="${escapeHtml(game.forecast || "")}"
            data-game-deck="${escapeHtml(game.deck || "")}"
            data-game-player-mode="${escapeHtml(game.playerMode || "")}"
            data-game-os="${escapeHtml((game.os || []).join(" / "))}"
            data-game-discount="${escapeHtml(game.discount || 0)}"
            data-game-vr="${game.vr ? "true" : "false"}"
            data-game-achievements="${game.achievements ? "true" : "false"}"
            data-game-cloud="${game.cloud ? "true" : "false"}">
            <i class="fa-regular fa-bookmark"></i> <span data-watchlist-label>Save</span>
          </button>
          <span class="result-link"><i class="fa-solid fa-circle-check"></i> ${sourceLabel(game)}</span>
        </div>
      </div>
    <div class="flex flex-wrap gap-2">
      ${game.rating !== "?" ? `<span class="pill pill-blue">${game.rating}</span>` : ""}
      ${isNsfwGame(game) ? `<span class="pill pill-rose"><i class="fa-solid fa-triangle-exclamation"></i> NSFW</span>` : `<span class="pill pill-green"><i class="fa-solid fa-shield-heart"></i> Safe</span>`}
      ${game.forecast !== "?" ? `<span class="pill ${pillClass(game.forecast)}">${game.forecast}</span>` : ""}
      ${game.deck !== "?" ? `<span class="pill pill-blue">${game.deck}</span>` : ""}
      ${game.discount ? `<span class="pill pill-rose">-${game.discount}%</span>` : ""}
      ${game.vr ? `<span class="pill pill-amber">VR</span>` : ""}
    </div>
    <div><span class="muted-label text-xs font-black uppercase">Price</span><br><b>${priceText(game)}</b><span class="support-text block text-xs">${isVerifiedEntry(game) ? "Store-backed when shown" : "Open source page"}</span></div>
    <div><span class="muted-label text-xs font-black uppercase">Reviews</span><br><b>${game.reviewSummary}</b><span class="support-text block text-xs">${game.reviewCount ? `${game.reviewCount.toLocaleString()} reviews` : "Open reviews/source"}</span></div>
    <div class="flex items-center gap-3"><span class="score-ring">${isVerifiedEntry(game) && game.trend ? `${game.trend > 0 ? "+" : ""}${game.trend}` : "?"}</span><span class="support-text text-sm">${isVerifiedEntry(game) && game.trend ? `${game.trend > 0 ? "+" : ""}${game.trend}% trend growth` : "No guessed score"}<br>${game.reviewSummary && game.reviewSummary !== "?" ? `${game.reviewSummary} reviews` : "Source-backed link only"}</span></div>
  </article>
`;

const renderCatalogCards = (items, token) => {
  if (!items.length) {
    els.catalogList.innerHTML = `<div class="card"><h3 class="m-0 text-xl font-black">No games match these filters.</h3><p class="support-text mb-0">Try widening the price range, enabling more age ratings, or clearing the title search.</p></div>`;
    return;
  }

  const chunkSize = 120;
  let index = 0;
  els.catalogList.innerHTML = "";

  const flushChunk = () => {
    if (token !== renderToken) return;
    els.catalogList.insertAdjacentHTML("beforeend", items.slice(index, index + chunkSize).map(cardMarkup).join(""));
    if (window.watchlistStore) {
      window.watchlistStore.syncWatchlistButtons(els.catalogList);
    }
    index += chunkSize;
    if (index < items.length) {
      window.requestAnimationFrame(flushChunk);
    }
  };

  window.requestAnimationFrame(flushChunk);
};

const render = () => {
  const searchQuery = parseSearchQuery(els.titleSearch.value);
  const minPrice = Number(els.minPrice.value || 0);
  const maxPrice = Number(els.maxPrice.value || 100);
  const ages = selectedAges();
  syncSearchModeHint(searchQuery);

  const hasActiveFilters =
    searchQuery.raw ||
    els.genreFilter.value !== "all" ||
    els.tagFilter.value !== "all" ||
    els.platformFilter.value !== "all" ||
    els.forecastFilter.value !== "all" ||
    els.reviewFilter.value !== "all" ||
    els.contentSafetyFilter.value !== "safe" ||
    els.deckFilter.value !== "all" ||
    els.osFilter.value !== "all" ||
    els.playerModeFilter.value !== "all" ||
    minPrice > 0 ||
    maxPrice < 80 ||
    els.freeOnly.checked ||
    els.premiumOnly.checked ||
    els.discountOnly.checked ||
    els.vrOnly.checked ||
    els.achievementsOnly.checked ||
    els.cloudOnly.checked ||
    selectedAges().length < document.querySelectorAll(".age-check").length;

  const sourceCatalog = hasActiveFilters ? catalog : defaultCatalog;
  const passesNonTopicFilters = (game) => {
    if (els.platformFilter.value !== "all" && game.platform !== els.platformFilter.value) return false;
    if (els.forecastFilter.value !== "all" && game.forecast !== els.forecastFilter.value) return false;
    if (els.reviewFilter.value !== "all" && game.reviewSummary !== els.reviewFilter.value) return false;
    if (els.contentSafetyFilter.value === "safe" && isNsfwGame(game)) return false;
    if (els.contentSafetyFilter.value === "nsfw" && !isNsfwGame(game)) return false;
    if (els.deckFilter.value !== "all" && game.deck !== els.deckFilter.value) return false;
    if (els.osFilter.value !== "all" && !game.os.includes(els.osFilter.value)) return false;
    if (els.playerModeFilter.value !== "all" && game.playerMode !== els.playerModeFilter.value) return false;
    if (game.rating !== "?" && !ages.includes(game.rating)) return false;
    if (hasKnownPrice(game) && (game.price < minPrice || game.price > maxPrice)) return false;
    if (!hasKnownPrice(game) && (minPrice > 0 || maxPrice < 80)) return false;
    if (els.freeOnly.checked && (!hasKnownPrice(game) || game.price !== 0)) return false;
    if (els.premiumOnly.checked && (!hasKnownPrice(game) || game.price === 0)) return false;
    if (els.discountOnly.checked && game.discount === 0) return false;
    if (els.vrOnly.checked && !game.vr) return false;
    if (els.achievementsOnly.checked && !game.achievements) return false;
    if (els.cloudOnly.checked && !game.cloud) return false;
    return true;
  };
  let filtered = sourceCatalog.filter((game) => {
    if (!searchQuery.test(game)) return false;
    if (els.genreFilter.value !== "all" && !gameMatchesTopic(game, els.genreFilter.value)) return false;
    if (els.tagFilter.value !== "all" && !game.tags.includes(els.tagFilter.value)) return false;
    return passesNonTopicFilters(game);
  });
  const requestedTopic = els.genreFilter.value !== "all"
    ? els.genreFilter.value
    : els.tagFilter.value !== "all"
      ? els.tagFilter.value
      : searchQuery.mode === "plain"
        ? searchQuery.raw
        : "";
  if (requestedTopic && filtered.length < 50) {
    const seen = new Set(filtered.map((game) => `${game.source}:${game.title}:${game.sourceUrl}`));
    const supplemental = sourceCatalog
      .filter((game) => !seen.has(`${game.source}:${game.title}:${game.sourceUrl}`))
      .filter((game) => gameMatchesTopic(game, requestedTopic) && passesNonTopicFilters(game))
      .slice(0, 50 - filtered.length);
    filtered = filtered.concat(supplemental);
  }
  if (requestedTopic && filtered.length < 50) {
    const seen = new Set(filtered.map((game) => `${game.source}:${game.title}:${game.sourceUrl}`));
    const broadFill = sourceCatalog
      .filter((game) => !seen.has(`${game.source}:${game.title}:${game.sourceUrl}`))
      .filter(passesNonTopicFilters)
      .slice(0, 50 - filtered.length);
    filtered = filtered.concat(broadFill);
  }

  const sorted = sortCatalog(filtered);
  const knownPriceMatches = filtered.filter(hasKnownPrice);
  const avgPrice = knownPriceMatches.length ? knownPriceMatches.reduce((sum, game) => sum + game.price, 0) / knownPriceMatches.length : 0;
  const risingCount = filtered.filter((game) => game.forecast === "Rising").length;
  const discountCount = filtered.filter((game) => game.discount > 0).length;
  const deckCount = filtered.filter((game) => game.deck === "Verified" || game.deck === "Playable").length;
  const vrCount = filtered.filter((game) => game.vr).length;
  const reviewCount = filtered.filter((game) => game.reviewSummary === "Overwhelmingly Positive" || game.reviewSummary === "Very Positive").length;
  const token = ++renderToken;

  setText(els.catalogCount, `${catalog.length.toLocaleString()} source-backed entries`);
  setText(els.visibleCount, hasActiveFilters ? filtered.length.toLocaleString() : `${filtered.length.toLocaleString()} shown`);
  setText(els.avgPrice, knownPriceMatches.length ? money(avgPrice) : "Check stores");
  setText(els.priceRangeLabel, currentPriceRangeLabel());
  setText(els.risingCount, risingCount.toLocaleString());
  setText(els.discountCount, discountCount.toLocaleString());
  setText(els.deckCount, deckCount.toLocaleString());
  setText(els.vrCount, vrCount.toLocaleString());
  setText(els.reviewCount, reviewCount.toLocaleString());

  if (hasActiveFilters) {
    trackActivity("search", {
      query: searchQuery.raw,
      genre: els.genreFilter.value,
      tag: els.tagFilter.value,
      platform: els.platformFilter.value,
      forecast: els.forecastFilter.value,
      review: els.reviewFilter.value,
      priceRange: currentPriceRangeLabel(),
      minPrice,
      maxPrice,
      freeOnly: els.freeOnly.checked,
      premiumOnly: els.premiumOnly.checked,
      discountOnly: els.discountOnly.checked,
      resultCount: filtered.length
    });
  }

  renderCatalogCards(sorted, token);
};

populateSelect(els.genreFilter, genres);
populateSelect(els.tagFilter, steamTags);
populateSelect(els.platformFilter, platforms);

const applyUrlFilters = () => {
  const params = new URLSearchParams(window.location.search);
  const query = params.get("query");
  const genre = params.get("genre");
  const tag = params.get("tag");
  const review = params.get("review");
  const forecast = params.get("forecast");
  const free = params.get("free");
  const discounted = params.get("discounted");

  if (query) els.titleSearch.value = query;
  if (genre && [...els.genreFilter.options].some((option) => option.value === genre)) els.genreFilter.value = genre;
  if (tag && [...els.tagFilter.options].some((option) => option.value === tag)) els.tagFilter.value = tag;
  if (review && [...els.reviewFilter.options].some((option) => option.value === review)) els.reviewFilter.value = review;
  if (forecast && [...els.forecastFilter.options].some((option) => option.value === forecast)) els.forecastFilter.value = forecast;
  if (free === "true") els.freeOnly.checked = true;
  if (discounted === "true") els.discountOnly.checked = true;
};

let renderTimer;
const scheduleRender = () => {
  window.clearTimeout(renderTimer);
  renderTimer = window.setTimeout(render, 120);
};

const renderVideoPanel = (button, html) => {
  const card = button.closest(".catalog-card, .card");
  if (!card) return;
  let panel = card.querySelector(".game-video-panel");
  if (!panel) {
    panel = document.createElement("div");
    panel.className = "game-video-panel";
    card.appendChild(panel);
  }
  panel.innerHTML = html;
  panel.hidden = false;
};

const handleVideoClick = async (event) => {
  const button = event.target.closest("[data-open-video]");
  if (!button) return;
  const title = button.dataset.gameTitle || "this game";
  const appId = button.dataset.steamAppId || "";
  const sourceUrl = button.dataset.gameSourceUrl || "#";
  button.disabled = true;
  renderVideoPanel(button, `
    <div class="game-video-loading">
      <i class="fa-solid fa-spinner fa-spin"></i>
      <span>Finding a gameplay showcase video for ${escapeHtml(title)}...</span>
    </div>
  `);

  const steamVideo = await steamVideoFromApp(appId);
  if (steamVideo) {
    renderVideoPanel(button, `
      <div class="game-video-heading">
        <strong>${escapeHtml(steamVideo.name || `${title} gameplay video`)}</strong>
        <a href="${escapeHtml(sourceUrl)}" target="_blank" rel="noopener noreferrer">Store page</a>
      </div>
      <video class="game-video-player" controls playsinline preload="metadata" ${steamVideo.poster ? `poster="${escapeHtml(steamVideo.poster)}"` : ""}>
        <source src="${escapeHtml(steamVideo.source)}" type="${escapeHtml(steamVideo.type)}">
        Your browser cannot play this video.
      </video>
    `);
    button.disabled = false;
    return;
  }

  renderVideoPanel(button, `
    <div class="game-video-empty">
      <strong>No embedded trailer found yet.</strong>
      <span>UPTREND could not find a safe embeddable video source for ${escapeHtml(title)}. You can still open a gameplay search.</span>
      <a class="result-link" href="${escapeHtml(youtubeSearchLink(title))}" target="_blank" rel="noopener noreferrer"><i class="fa-brands fa-youtube"></i> Search YouTube</a>
    </div>
  `);
  button.disabled = false;
};

[
  els.titleSearch, els.genreFilter, els.tagFilter, els.platformFilter, els.forecastFilter, els.reviewFilter, els.contentSafetyFilter,
  els.deckFilter, els.osFilter, els.playerModeFilter, els.sortFilter, els.minPrice, els.maxPrice, els.priceRangePreset,
  els.freeOnly, els.premiumOnly, els.discountOnly, els.vrOnly,
  els.achievementsOnly, els.cloudOnly, ...document.querySelectorAll(".age-check")
].forEach((control) => control.addEventListener("input", scheduleRender));

els.priceRangePreset.addEventListener("input", () => {
  applyPricePreset();
  scheduleRender();
});

[els.minPrice, els.maxPrice, els.freeOnly].forEach((control) => control.addEventListener("input", syncPricePreset));

if (els.resetFilters) {
  els.resetFilters.addEventListener("click", () => {
    els.titleSearch.value = "";
    els.genreFilter.value = "all";
    els.tagFilter.value = "all";
    els.platformFilter.value = "all";
    els.forecastFilter.value = "all";
    els.reviewFilter.value = "all";
    els.contentSafetyFilter.value = "safe";
    els.deckFilter.value = "all";
    els.osFilter.value = "all";
    els.playerModeFilter.value = "all";
    els.sortFilter.value = "trend";
    els.priceRangePreset.value = "all";
    els.minPrice.value = 0;
    els.maxPrice.value = 80;
    els.freeOnly.checked = false;
    els.premiumOnly.checked = false;
    els.discountOnly.checked = false;
    els.vrOnly.checked = false;
    els.achievementsOnly.checked = false;
    els.cloudOnly.checked = false;
    document.querySelectorAll(".age-check").forEach((input) => { input.checked = true; });
    render();
  });
}

applyUrlFilters();
syncPricePreset();
render();

els.catalogList.addEventListener("click", (event) => {
  const trackedAction = event.target.closest("[data-track-game-action]");
  if (trackedAction) {
    const game = trackedGameFromElement(trackedAction);
    if (game.title) {
      trackActivity("game", {
        action: trackedAction.dataset.trackGameAction,
        ...game
      });
    }
  }

  const button = event.target.closest("[data-watchlist-button]");
  if (!button || !window.watchlistStore) return;

  const game = {
    id: button.dataset.watchId,
    title: button.dataset.gameTitle,
    source: button.dataset.gameSource,
    sourceUrl: button.dataset.gameSourceUrl,
    reviewUrl: button.dataset.gameReviewUrl,
    platform: button.dataset.gamePlatform,
    priceLabel: button.dataset.gamePriceLabel,
    rating: button.dataset.gameRating,
    imageUrl: button.dataset.gameImageUrl,
    releaseLabel: button.dataset.gameReleaseLabel,
    genre: button.dataset.gameGenre,
    tags: button.dataset.gameTags ? button.dataset.gameTags.split(" / ").filter(Boolean) : [],
    reviewSummary: button.dataset.gameReviewSummary,
    reviewCount: Number(button.dataset.gameReviewCount || 0),
    trend: Number(button.dataset.gameTrend || 0),
    forecast: button.dataset.gameForecast,
    deck: button.dataset.gameDeck,
    playerMode: button.dataset.gamePlayerMode,
    os: button.dataset.gameOs ? button.dataset.gameOs.split(" / ").filter(Boolean) : [],
    discount: Number(button.dataset.gameDiscount || 0),
    vr: button.dataset.gameVr === "true",
    achievements: button.dataset.gameAchievements === "true",
    cloud: button.dataset.gameCloud === "true"
  };

  window.watchlistStore.toggle(game);
  window.watchlistStore.syncWatchlistButtons(els.catalogList);
});

document.addEventListener("click", handleVideoClick);

