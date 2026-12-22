// scripts/sync-br.js (zero dependencies — requires Node 18+)
const url = process.argv[2];
if (!url) {
  console.error("Usage: node scripts/sync-br.js <fabtcg-announcement-url>");
  process.exit(1);
}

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

async function run() {
  const res = await fetch(url);
  if (!res.ok) throw new Error(`HTTP ${res.status} fetching ${url}`);
  const html = await res.text();

  const headingRe = /<h([23])\b[^>]*>([\s\S]*?)<\/h\1>/gi;
  const headings = [];
  let hMatch;
  while ((hMatch = headingRe.exec(html)) !== null) {
    headings.push({
      title: stripTags(hMatch[2]),
      tagStart: hMatch.index,
      contentStart: hMatch.index + hMatch[0].length
    });
  }

  const results = [];
  for (let i = 0; i < headings.length; i++) {
    const { title, contentStart } = headings[i];
    const format = /^classic constructed$/i.test(title)
      ? "Classic Constructed"
      : /^silver age$/i.test(title)
      ? "Silver Age"
      : null;
    if (!format) continue;

    const contentEnd = i + 1 < headings.length ? headings[i + 1].tagStart : html.length;
    const sectionHtml = html.slice(contentStart, contentEnd);

    const liRe = /<li\b[^>]*>([\s\S]*?)<\/li>/gi;
    let liMatch;
    while ((liMatch = liRe.exec(sectionHtml)) !== null) {
      const text = stripTags(liMatch[1]);
      const match = text.match(/^(.+?)\s+(?:is|are)\s+(banned|unbanned|restricted|unrestricted)\b/i);
      if (match) {
        results.push({ format, card: match[1].trim(), status: match[2].toLowerCase(), raw: text });
      }
    }
  }

  if (!results.length) {
    throw new Error("No CC/Silver Age bullet entries matched. Inspect the announcement HTML manually.");
  }
  console.log(JSON.stringify(results, null, 2));
}

run().catch((err) => {
  console.error(err);
  process.exit(1);
});