const fs = require("fs");

const MAX_OFFSET = 67500;
const offsetForFile = (name) => Number(name.match(/\d+/)?.[0] || 0);

const files = fs.readdirSync(".").filter((name) => {
  return /^wikidata-games-\d+\.json$/.test(name) && offsetForFile(name) <= MAX_OFFSET;
}).sort((a, b) => {
  const left = offsetForFile(a);
  const right = offsetForFile(b);
  return left - right;
});
const bindings = files.flatMap((file) => {
  const source = JSON.parse(fs.readFileSync(file, "utf8").replace(/^\uFEFF/, ""));
  return source.results?.bindings || [];
});
const seen = new Set();
const picked = [];

for (const row of bindings) {
  const title = row.gameLabel?.value?.trim();
  const qidUrl = row.game?.value;
  if (!title || !qidUrl) continue;
  if (seen.has(qidUrl)) continue;
  seen.add(qidUrl);

  const platform = row.platformLabel?.value || "?";
  const official = row.official?.value || qidUrl;

  picked.push({
    title,
    genre: "?",
    tags: ["Multi-platform"],
    price: null,
    priceLabel: "Check source",
    rating: "?",
    platform,
    os: ["?"],
    playerMode: "?",
    deck: "?",
    vr: false,
    achievements: false,
    cloud: false,
    discount: 0,
    releaseLabel: row.pubDate?.value ? row.pubDate.value.slice(0, 10) : "Check source",
    releaseDate: null,
    reviewSummary: "Check source",
    reviewCount: 0,
    trend: 0,
    forecast: "?",
    source: "Wikidata",
    sourceUrl: official,
    imageUrl: "",
    reviewUrl: qidUrl,
    wikidataId: qidUrl.split("/").pop()
  });

  if (picked.length === 15000) break;
}

const output = `window.WIKIDATA_EXTRA_CATALOG = ${JSON.stringify(picked, null, 2)};\n`;
fs.writeFileSync("wikidata-extra-catalog.js", output, "utf8");
console.log(`Generated ${picked.length} Wikidata catalog entries.`);
