const fs = require("fs");

const htmlPath = "home.html";
const feed = JSON.parse(fs.readFileSync("top-games-feed.json", "utf8"));
const games = feed.games.slice(0, 10);

const pillClass = (pill) => {
  if (pill === "green") return "pill-green";
  if (pill === "rose") return "pill-rose";
  if (pill === "amber") return "pill-amber";
  return "pill-blue";
};

const escapeHtml = (value) =>
  String(value ?? "")
    .replace(/&/g, "&amp;")
    .replace(/"/g, "&quot;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;");

const renderSlide = (game, duplicate = false) => `            <a class="top-game-slide" href="${escapeHtml(game.href)}" target="_blank" rel="noreferrer"${duplicate ? ' aria-hidden="true"' : ""}>
              <img src="${escapeHtml(game.image)}" alt="${duplicate ? "" : escapeHtml(game.alt || `${game.title} artwork`)}">
              <div class="top-game-overlay"><div class="top-game-meta"><span class="pill ${pillClass(game.pill)}">#${game.rank}</span></div><h3>${escapeHtml(game.title)}</h3></div>
            </a>`;

const slides = [
  ...games.map((game) => renderSlide(game, false)),
  ...games.map((game) => renderSlide(game, true))
].join("\n");

const html = fs.readFileSync(htmlPath, "utf8");
const updated = html
  .replace(
    /(<div id="topGamesTrack" class="top-games-track">\r?\n)[\s\S]*?(\r?\n\s*<\/div>\r?\n\s*<\/div>\r?\n\s*<div class="mb-5">)/,
    `$1${slides}$2`
  )
  .replace("home-top-games.js?v=3", "home-top-games.js?v=4");

if (updated === html) {
  throw new Error("Could not update top games section in home.html");
}

fs.writeFileSync(htmlPath, updated, "utf8");
console.log(`Updated home.html fallback rolling cover with ${games.length} games.`);
