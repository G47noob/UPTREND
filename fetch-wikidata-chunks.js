const fs = require("fs");

const startOffset = Number(process.argv[2] || 0);
const chunks = [
  ...Array.from({ length: 12 }, (_, index) => ({ offset: index * 5000, limit: 5000 })),
  ...Array.from({ length: 4 }, (_, index) => ({ offset: 60000 + index * 2500, limit: 2500 }))
].filter((chunk) => chunk.offset >= startOffset);
const sleep = (ms) => new Promise((resolve) => setTimeout(resolve, ms));

const queryForOffset = (offset, limit) => `
SELECT DISTINCT ?game ?gameLabel ?platformLabel ?official ?pubDate WHERE {
  ?game wdt:P31/wdt:P279* wd:Q7889.
  OPTIONAL { ?game wdt:P400 ?platform. }
  OPTIONAL { ?game wdt:P856 ?official. }
  OPTIONAL { ?game wdt:P577 ?pubDate. }
  SERVICE wikibase:label { bd:serviceParam wikibase:language "en". }
}
LIMIT ${limit}
OFFSET ${offset}
`;

const downloadChunk = async ({ offset, limit }) => {
  const body = new URLSearchParams({
    query: queryForOffset(offset, limit),
    format: "json"
  });

  const response = await fetch("https://query.wikidata.org/sparql", {
    method: "POST",
    headers: {
      "Accept": "application/sparql-results+json",
      "Content-Type": "application/x-www-form-urlencoded;charset=UTF-8",
      "User-Agent": "GameTrendIntelPrototype/1.0 (educational prototype)"
    },
    body
  });

  if (!response.ok) {
    throw new Error(`Wikidata returned ${response.status} ${response.statusText}`);
  }

  const text = await response.text();
  JSON.parse(text);
  fs.writeFileSync(`wikidata-games-${offset}.json`, text, "utf8");
  console.log(`Downloaded wikidata-games-${offset}.json`);
};

(async () => {
  for (const chunk of chunks) {
    let done = false;
    for (let attempt = 1; attempt <= 3 && !done; attempt += 1) {
      try {
        await downloadChunk(chunk);
        done = true;
      } catch (error) {
        console.warn(`Attempt ${attempt} failed for offset ${chunk.offset}: ${error.message}`);
        if (attempt === 3) throw error;
        await sleep(attempt * 4000);
      }
    }
    await sleep(2000);
  }
})();
