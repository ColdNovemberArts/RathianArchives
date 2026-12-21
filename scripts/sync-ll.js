// scripts/sync-ll.js
// Usage (works from ANY terminal folder):
//   node "C:\Users\James\OneDrive\Documents\FaB-Ban-Tracker\scripts\sync-ll.js" --dry-run
//   node "C:\Users\James\OneDrive\Documents\FaB-Ban-Tracker\scripts\sync-ll.js"

const fs = require("fs");
const path = require("path");

const SITE_ROOT = "C:\\Users\\James\\OneDrive\\Documents\\FaB-Ban-Tracker";

const args = process.argv.slice(2);
const dryRun = args.includes("--dry-run");
const inputArg = args.find((a) => !a.startsWith("--"));

// Default to leaderboard.txt inside your FaB-Ban-Tracker root folder
const inputFile = inputArg
    ? path.resolve(inputArg)
    : path.join(SITE_ROOT, "leaderboard.txt");

const jsonPath = path.join(SITE_ROOT, "data", "living-legend-heroes.json");

if (!fs.existsSync(inputFile)) {
    console.error(`Input file not found: ${inputFile}`);
    process.exit(1);
}

if (!fs.existsSync(jsonPath)) {
    console.error(`JSON file not found: ${jsonPath}`);
    process.exit(1);
}

const rawText = fs.readFileSync(inputFile, "utf8");
const data = JSON.parse(fs.readFileSync(jsonPath, "utf8"));

if (!Array.isArray(data.activeClassicConstructed)) {
    console.error("Invalid JSON: missing activeClassicConstructed array.");
    process.exit(1);
}

const normalize = (name) =>
    name
        .toLowerCase()
        .replace(/[\u2018\u2019]/g, "'")
        .replace(/\s+/g, " ")
        .trim();

const heroMap = new Map(
    data.activeClassicConstructed.map((h) => [normalize(h.hero), h])
);

const lines = rawText
    .split(/\r?\n/)
    .map((l) => l.trim())
    .filter(Boolean);

let updated = 0;
let unchanged = 0;
const unmatched = [];

for (const line of lines) {
    const parts = line.includes("\t")
        ? line.split("\t").map((p) => p.trim())
        : line.split(",").map((p) => p.trim());

    const multIdx = parts.findIndex((p) => /^\d+(\.\d+)?x$/i.test(p));
    const multiplier = multIdx !== -1 ? parts[multIdx].toLowerCase() : null;

    const pointCandidates = parts
        .map((p, idx) => ({ val: p.replace(/,/g, ""), idx }))
        .filter(({ val, idx }) => /^\d+$/.test(val) && idx !== 0);

    if (pointCandidates.length === 0) continue;
    const points = Number(pointCandidates[pointCandidates.length - 1].val);

    const namePart = parts
        .filter(
            (p, idx) =>
                idx !== multIdx &&
                !/^\d+([.,]\d+)?$/.test(p.replace(/,/g, "")) &&
                !/^#?\d+$/.test(p) &&
                p.length > 2
        )
        .sort((a, b) => b.length - a.length)[0];

    if (!namePart) continue;

    const key = normalize(namePart);
    const existing = heroMap.get(key);

    if (!existing) {
        unmatched.push({ name: namePart, points, multiplier });
        continue;
    }

    const changedFields = [];
    if (existing.points !== points) {
        changedFields.push(`points: ${existing.points} -> ${points}`);
        existing.points = points;
    }
    if (multiplier && existing.multiplier !== multiplier) {
        changedFields.push(`multiplier: ${existing.multiplier} -> ${multiplier}`);
        existing.multiplier = multiplier;
    }

    if (changedFields.length > 0) {
        updated++;
        console.log(`UPDATE  ${existing.hero}: ${changedFields.join(", ")}`);
    } else {
        unchanged++;
    }
}

data.activeClassicConstructed.sort((a, b) => b.points - a.points);
data.lastUpdated = new Date().toISOString().slice(0, 10);

console.log(
    `\nSummary: ${updated} updated, ${unchanged} unchanged, ${unmatched.length} unmatched.`
);
if (unmatched.length > 0) {
    console.log("Unmatched rows (add manually or check spelling):");
    for (const row of unmatched) {
        console.log(
            `  - ${row.name} (${row.points} pts${row.multiplier ? `, ${row.multiplier}` : ""})`
        );
    }
}

if (dryRun) {
    console.log("\nDry run complete — no changes written.");
} else {
    fs.writeFileSync(jsonPath, JSON.stringify(data, null, 2) + "\n", "utf8");
    console.log(`\nWrote updated standings to ${jsonPath}`);
}