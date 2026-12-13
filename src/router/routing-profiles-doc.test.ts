/**
 * docs/routing-profiles.md lists each profile's tier primaries. It went stale
 * for months (gpt-oss-120b, gemini-2.5-flash and grok-4-1-fast were still
 * listed on 2026-12-12, long after config.ts had moved on), because nothing
 * compared the two. This keeps the doc's primary column equal to config.ts.
 */

import { readFileSync } from "node:fs";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";
import { describe, expect, it } from "vitest";

import { DEFAULT_ROUTING_CONFIG } from "./config.js";

const DOC = join(dirname(fileURLToPath(import.meta.url)), "../../docs/routing-profiles.md");

const SECTIONS = [
  ["## ECO", "ecoTiers"],
  ["## AUTO", "tiers"],
  ["## PREMIUM", "premiumTiers"],
  ["## AGENTIC", "agenticTiers"],
] as const;

/** Tier -> primary model, read from the first table under `heading`. */
function docPrimaries(doc: string, heading: string): Record<string, string> {
  const start = doc.indexOf(heading);
  expect(start, heading).toBeGreaterThan(-1);
  const next = doc.indexOf("\n## ", start + heading.length);
  const section = doc.slice(start, next === -1 ? undefined : next);
  const rows: Record<string, string> = {};
  for (const line of section.split("\n")) {
    const cells = line.split("|").map((c) => c.trim());
    const [, tier, model] = cells;
    if (tier && model && /^(SIMPLE|MEDIUM|COMPLEX|REASONING)$/.test(tier)) rows[tier] = model;
  }
  return rows;
}

describe("docs/routing-profiles.md", () => {
  const doc = readFileSync(DOC, "utf8");

  it.each(SECTIONS)("%s names the primaries config.ts routes to", (heading, set) => {
    const tiers = DEFAULT_ROUTING_CONFIG[set];
    expect(tiers, set).toBeTruthy();
    const expected = Object.fromEntries(
      Object.entries(tiers!).map(([tier, config]) => [tier, config.primary]),
    );
    expect(docPrimaries(doc, heading)).toEqual(expected);
  });
});
