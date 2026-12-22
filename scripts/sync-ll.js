// scripts/sync-ll.js (zero dependencies — requires Node 18+)
const fs = require("fs");
const path = require("path");
const vm = require("vm");

const DATA_PATH = path.join(__dirname, "..", "data", "living-legend-data.js");
const SOURCE_URL = "https://fabtcg.com/living-legend/";

function decodeHtml(str) {
  return str
    .replace(/&nbsp;/gi, " ")
    .replace(/&lt;/gi, "<")
    .replace(/&gt;/gi, ">")
    .replace(/&quot;/gi, '"')
    .replace(/&#(?:39|x27);|&apos;/gi, "'")
    .replace(/&#(\d+);/g, (_, dec) => String.fromCodePoint(Number(dec)))
    .replace(/&#x([0-9a-f]+);/gi, (_, hex) => String.fromCodePoint(parseInt(hex, 16)))
    .replace(/&amp;/gi, "&");
}

function stripTags(html) {
  return decodeHtml(
    html
      .replace(/<script\b[^>]*>[\s\S]*?<\/script>/gi, "")
      .replace(/<style\b[^>]*>[\s\S]*?<\/style>/gi, "")
      .replace(/<!--[\s\S]*?-->/g, "")
      .replace(/<[^>]*>/g, " ")
  )
    .replace(/\s+/g, " ")
    .trim();
}

function getCells(rowHtml, tag) {
  const re = new RegExp(`<${tag}\\b[^>]*>([\\s\\S]*?)<\\/${tag}>`, "gi");
  const cells = [];
  let match;
  while ((match = re.exec(rowHtml)) !== null) {
    cells.push(stripTags(match[1]));
  }
  return cells;
}

function loadExisting() {
  const code = fs.readFileSync(DATA_PATH, "utf8");
  const sandbox = { window: {} };
  vm.runInNewContext(code, sandbox);
  if (!sandbox.window.LL_DATA) throw new Error("Existing LL_DATA missing.");
  return sandbox.window.LL_DATA;
}

async function run() {
  const res = await fetch(SOURCE_URL, { headers: { "User-Agent": "FaB-Tracker-Sync/1.0" } });
  if (!res.ok) throw new Error(`HTTP ${res.status} fetching ${SOURCE_URL}`);
  const html = await res.text();

  const today = new Date().toISOString().slice(0, 10);
  const existing = loadExisting();
  const byName = new Map(existing.activeHeroes.map((h) => [h.name, h]));
  const parsed = [];

  const tableRe = /<table\b[^>]*>([\s\S]*?)<\/table>/gi;
  let tableMatch;
  while ((tableMatch = tableRe.exec(html)) !== null) {
    const rowRe = /<tr\b[^>]*>([\s\S]*?)<\/tr>/gi;
    let rowMatch;
    let heroIdx = -1;
    let multIdx = -1;
    let ptsIdx = -1;

    while ((rowMatch = rowRe.exec(tableMatch[1])) !== null) {
      const rowHtml = rowMatch[1];

      if (ptsIdx === -1) {
        const headers = getCells(rowHtml, "th").map((h) => h.toLowerCase());
        if (headers.some((h) => h.includes("hero")) && headers.some((h) => h.includes("point"))) {
          heroIdx = headers.findIndex((h) => h.includes("hero"));
          multIdx = headers.findIndex((h) => h.includes("multiplier"));
          ptsIdx = headers.findIndex((h) => h.includes("living legend points"));
        }
        continue;
      }

      const cols = getCells(rowHtml, "td");
      if (cols.length <= Math.max(heroIdx, ptsIdx)) continue;

      const name = cols[heroIdx];
      const mult = multIdx >= 0 ? parseFloat(cols[multIdx]) : 1.0;
      const points = parseFloat(String(cols[ptsIdx]).replace(/,/g, ""));
      if (!name || Number.isNaN(points)) continue;

      parsed.push({ name, multiplier: Number.isNaN(mult) ? 1.0 : mult, points });
    }
  }

  if (parsed.length < 5) {
    throw new Error(`Parsed only ${parsed.length} heroes. Page markup may have changed; aborting to keep existing data.`);
  }

  const nextActive = [];
  for (const row of parsed) {
    if (row.points >= existing.threshold) {
      if (!existing.ascendedHeroes.some((h) => h.name === row.name)) {
        const prev = byName.get(row.name);
        existing.ascendedHeroes.unshift({
          name: row.name,
          weapon: prev?.weapon || "",
          points: row.points,
          effectiveDate: today
        });
      }
      continue;
    }

    const prev = byName.get(row.name) || { name: row.name, weapon: "", history: [] };
    const hist = [...(prev.history || [])];
    const last = hist[hist.length - 1];
    if (last && last.date === today) last.points = row.points;
    else hist.push({ date: today, points: row.points });

    nextActive.push({
      name: row.name,
      weapon: prev.weapon,
      multiplier: row.multiplier,
      points: row.points,
      history: hist
    });
  }

  existing.lastUpdated = today;
  existing.activeHeroes = nextActive;
  fs.writeFileSync(DATA_PATH, `window.LL_DATA = ${JSON.stringify(existing, null, 2)};\n`, "utf8");
  console.log(`Updated ${nextActive.length} active heroes (${today}).`);
}

run().catch((err) => {
  console.error(err);
  process.exit(1);
});