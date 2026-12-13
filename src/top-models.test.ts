import { describe, expect, it } from "vitest";

import { BLOCKRUN_MODELS } from "./models.js";
import { DEFAULT_ROUTING_CONFIG } from "./router/config.js";
import topModelsJson from "./top-models.json";
import { TOP_MODELS } from "./top-models.js";

/**
 * Free ids that must never return to the picker or the auto-pick cascade.
 *
 * Every one of these was still being advertised on 2026-08-31, months after it
 * died, because nothing checked. They do not fail loudly: blockrun hides a
 * retired free id and server-redirects the call, so the user gets an answer
 * from a different model and `/exclude` on the id they can see does nothing.
 *
 * Append on every retirement. The entries may stay in BLOCKRUN_MODELS so an
 * explicit pin keeps resolving — this guard is about user-facing surfaces.
 */
const RETIRED_FREE_IDS = [
  "free/gpt-oss-120b", // dead upstream 2026-08-16; withheld over NVIDIA prompt-retention terms
  "free/gpt-oss-20b", // same
  "free/deepseek-v4-flash", // 410 Gone at NVIDIA 2026-08-12 (blockrun #367)
  "free/qwen3-coder-480b", // NVIDIA EOL 2026-06-14
  "free/glm-4.7", // NIM hung, server-redirected to qwen3-coder
  "free/llama-4-maverick", // dropped from the live catalog 2026-07-17
  "free/mistral-large-3-675b", // 410 Gone in blockrun's 2026-07-28 re-probe
  "free/seed-oss-36b", // NVIDIA sweep 2026-08-30
  "free/mistral-nemotron", // NVIDIA sweep 2026-08-30 (hung, not 410)
  "free/step-3.7-flash", // NVIDIA sweep 2026-08-30
  "free/nemotron-nano-9b-v2", // NVIDIA sweep 2026-08-30
  "free/nemotron-nano-12b-v2-vl", // NVIDIA sweep 2026-08-30
  "free/nemotron-3-nano-30b", // delisted 2026-09-08 — NVIDIA per-account 404
] as const;

/**
 * Paid ids retired from the live catalog. Same rule as the free ones: they may
 * stay defined in BLOCKRUN_MODELS so explicit pins resolve, but they must not
 * be advertised. All seven were still in the picker on 2026-08-31, and five of
 * them were also still wired into router/config.ts — two as tier primaries.
 */
const RETIRED_PAID_IDS = [
  "openai/gpt-5.3",
  "openai/gpt-5-nano",
  "moonshot/kimi-k2.6",
  "moonshot/kimi-k2.5",
  "xai/grok-3",
  "xai/grok-4-0709",
  "xai/grok-4-1-fast-reasoning",
  "tencent/hy3", // retired (hidden) on blockrun
  "xai/grok-3-mini", // redirected to grok-4-1-fast (2026-10-20 sync)
  "xai/grok-4-fast-reasoning",
  "xai/grok-4-fast-non-reasoning",
  "xai/grok-2-vision", // retired upstream, redirected to grok-4.3
] as const;

/**
 * The live free tier as of 2026-10-20 (/v1/models), in auto-pick order.
 * muse-glimmer-30b is picker-only (last): it is not an auto-pick rung, because
 * a small max_tokens comes back with empty content.
 */
const LIVE_FREE_IDS = [
  "free/nemotron-3.5-lightning",
  "free/laguna-xs-2.1",
  "free/north-mini-code",
  "free/nemotron-3-nano-omni-30b-a3b-reasoning",
  "free/nemotron-3-ultra-550b",
  "free/llama-3.2-11b-vision",
  "free/muse-glimmer-30b",
] as const;

describe("TOP_MODELS", () => {
  it("loads the shared curated allowlist from top-models.json", () => {
    expect(TOP_MODELS).toEqual(topModelsJson);
    expect(new Set(TOP_MODELS).size).toBe(TOP_MODELS.length);
    expect(TOP_MODELS).toContain("openai/gpt-5.5");
    expect(TOP_MODELS).toContain("xai/grok-4.5");
    expect(TOP_MODELS).toContain("deepseek/deepseek-reasoner");
  });

  it("advertises no retired model", () => {
    const resurrected = [...RETIRED_FREE_IDS, ...RETIRED_PAID_IDS].filter((id) =>
      TOP_MODELS.includes(id),
    );
    expect(resurrected).toEqual([]);
  });

  it("names the current flagships, so a frozen catalog is visible", () => {
    for (const id of [
      "anthropic/claude-opus-5",
      "anthropic/claude-opus-5.5",
      "anthropic/claude-fable-5.1",
      "anthropic/claude-sonnet-5.5",
      "openai/gpt-5.6-terra",
      "openai/gpt-6.3-astra",
      "openai/gpt-6-astra",
      "openai/gpt-6-sol",
      "openai/gpt-6-luna",
      "openai/gpt-5.1",
      "xai/grok-4.5",
      "xai/grok-4.6",
      "xai/grok-4.7",
      "moonshot/kimi-k3.1-pro",
      "anthropic/claude-haiku-5.5",
      "zai/glm-5.3",
    ]) {
      expect(TOP_MODELS).toContain(id);
    }
  });

  it("advertises the live free tier, contiguously at the end and in cascade order", () => {
    const freeTail = TOP_MODELS.filter((id) => id.startsWith("free/"));
    expect(freeTail).toEqual([...LIVE_FREE_IDS]);
    expect(TOP_MODELS.slice(-freeTail.length)).toEqual(freeTail);
  });

  it("routes no tier to a free model outside the live free tier", () => {
    // The picker and the router tiers are separate lists. nemotron-3-nano-30b
    // left the picker's source of truth on 2026-09-08 but stayed as
    // ecoTiers.SIMPLE.fallback[0] for three weeks, because nothing compared them.
    const cfg = DEFAULT_ROUTING_CONFIG as unknown as Record<string, unknown>;
    const freeRungs: string[] = [];
    for (const [key, tiers] of Object.entries(cfg)) {
      if (!/tiers$/i.test(key) || !tiers || typeof tiers !== "object") continue;
      for (const tier of Object.values(tiers as Record<string, unknown>)) {
        const { primary, fallback } = tier as { primary?: string; fallback?: string[] };
        for (const id of [primary, ...(fallback ?? [])]) {
          if (id?.startsWith("free/")) freeRungs.push(id);
        }
      }
    }
    // Guard against a vacuous pass if the config shape changes.
    expect(freeRungs.length).toBeGreaterThan(0);
    const live = new Set<string>(LIVE_FREE_IDS);
    expect(freeRungs.filter((id) => !live.has(id))).toEqual([]);
  });

  it("defines every advertised model, so no picker entry is a phantom id", () => {
    const defined = new Set(BLOCKRUN_MODELS.map((m) => m.id));
    const phantom = TOP_MODELS.filter((id) => !defined.has(id));
    expect(phantom).toEqual([]);
  });
});
