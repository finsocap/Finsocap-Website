// Aggregate authorized, already anonymised exports locally. Never read raw form submissions.
import { readFile, writeFile, mkdir } from "node:fs/promises";
import assert from "node:assert/strict";
const [input, output = "build/organic"] = process.argv.slice(2);
if (!input) throw Error("Pass a path to an aggregated JSON export");
const data = JSON.parse(await readFile(input));
const verified = JSON.parse(await readFile("build/validation.json"));
const allowed = new Set([
  ...verified.reports.map((p) => "https://www.finsocap.com" + p.path),
  ...verified.partner.map((p) => "https://partners.finsocap.com" + p.path),
]);
const items = new Map(),
  queries = [];
const number = (v) => {
  assert(Number.isFinite(v) && v >= 0);
  return v;
};
const rate = (a, b) => (b ? +((a / b) * 100).toFixed(2) : null);
for (const row of data.pages) {
  if (!allowed.has(row.url)) continue;
  assert(!items.has(row.url));
  const {
    clicks,
    impressions,
    position,
    organicSessions,
    organicLeadSessions,
    enquiries,
    registrations,
    indexed,
  } = row;
  for (const v of [
    clicks,
    impressions,
    position,
    organicSessions,
    organicLeadSessions,
    enquiries,
    registrations,
  ])
    if (v != null) number(v);
  assert(indexed == null || typeof indexed === "boolean");
  assert(!(organicLeadSessions > organicSessions));
  items.set(row.url, {
    url: row.url,
    indexed,
    clicks,
    impressions,
    position,
    ctr: clicks == null ? null : rate(clicks, impressions),
    organicSessions,
    organicLeadSessions,
    enquiries,
    registrations,
    conversion: organicLeadSessions == null ? null : rate(organicLeadSessions, organicSessions),
  });
}
for (const row of data.queries || []) {
  if (!allowed.has(row.url) || typeof row.query !== "string" || /@|\d{7}|https?:\/\//i.test(row.query))
    continue;
  const clicks = number(row.clicks),
    impressions = number(row.impressions),
    position = number(row.position);
  queries.push({
    url: row.url,
    query: row.query,
    brand: /fin\s*so\s*cap/i.test(row.query),
    clicks,
    impressions,
    position,
    ctr: rate(clicks, impressions),
  });
}
const byLead = [...items.values()]
  .filter((p) => p.enquiries != null)
  .sort((a, b) => b.enquiries - a.enquiries);
const min = data.minImpressions ?? 100,
  ctr = data.lowCtrPercent ?? 2;
const result = {
  period: data.period,
  source: data.source,
  pages: [...items.values()],
  queries,
  byLead,
  unindexed: [...items.values()].filter((p) => p.indexed === false).map((p) => p.url),
  missing: [...allowed].filter((url) => !items.has(url)),
  lowConversion: [...items.values()].filter(
    (p) => p.organicSessions >= (data.minSessions ?? 30) && p.organicLeadSessions === 0,
  ),
  lowCtr: queries.filter((q) => q.impressions >= min && q.ctr < ctr),
  nearFirstPage: queries.filter((q) => q.position >= 8 && q.position <= 15),
};
await mkdir(output, { recursive: true });
await writeFile(output + "/organic.json", JSON.stringify(result, null, 2));
console.log(items.size, "page rows,", queries.length, "query rows");
