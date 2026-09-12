const fs = require("fs");

const source = JSON.parse(fs.readFileSync("steam-games-appid.json", "utf8").replace(/^\uFEFF/, ""));
const existingIds = new Set([
  730, 252950, 230410, 1172470, 2767030, 578080, 1222670, 570, 1086940, 1245620,
  1091500, 1174180, 252490, 553850, 381210, 275850, 227300, 1551360, 1151340,
  3240220, 3405690, 3288210
]);

const blockedPatterns = [
  /\b(soundtrack|ost|artbook|demo|playtest|server|dedicated server|sdk|tool|editor|wallpaper)\b/i,
  /\b(dlc|add-on|skin pack|season pass|expansion pass|upgrade pack)\b/i,
  /\btrailer\b/i
];

const picked = [];
for (const app of source) {
  if (!app || !app.appid || !app.name) continue;
  if (existingIds.has(app.appid)) continue;
  if (blockedPatterns.some((pattern) => pattern.test(app.name))) continue;
  if (app.name.length < 2 || app.name.length > 76) continue;

  picked.push({
    title: app.name,
    genre: "Steam Catalog",
    tags: ["Steam Catalog"],
    price: null,
    priceLabel: "Check Steam",
    rating: "?",
    platform: "PC",
    os: ["?"],
    playerMode: "?",
    deck: "?",
    vr: false,
    achievements: false,
    cloud: false,
    discount: 0,
    releaseLabel: "Steam catalog",
    releaseDate: null,
    reviewSummary: "Check Steam",
    reviewCount: 0,
    trend: 0,
    forecast: "?",
    source: "Steam",
    sourceUrl: `https://store.steampowered.com/app/${app.appid}/`,
    imageUrl: `https://cdn.akamai.steamstatic.com/steam/apps/${app.appid}/header.jpg`,
    reviewUrl: `https://store.steampowered.com/app/${app.appid}/#app_reviews_hash`,
    steamAppId: app.appid
  });

  if (picked.length === 15000) break;
}

const output = `window.STEAM_EXTRA_CATALOG = ${JSON.stringify(picked, null, 2)};\n`;
fs.writeFileSync("steam-extra-catalog.js", output, "utf8");
console.log(`Generated ${picked.length} Steam catalog entries.`);
