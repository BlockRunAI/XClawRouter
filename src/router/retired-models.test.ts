/**
 * Retired models the gateways answer with a REDIRECT.
 *
 * A redirect is silent: the gateway rewrites the model id before it prices or
 * routes, so a retired id left in a chain never errors. The router reports one
 * model while another answers, and the cost estimate uses a rate the gateway
 * no longer charges. These tests keep every retired id out of the chains, the
 * classifier, the bare shorthands and the picker, and keep each registry entry
 * pointing at the model the gateway actually serves.
 */

import { describe, expect, it } from "vitest";
import { DEFAULT_ROUTING_CONFIG } from "./config.js";
import { BLOCKRUN_MODELS, MODEL_ALIASES } from "../models.js";
import { TOP_MODELS } from "../top-models.js";
import type { Tier, TierConfig } from "./types.js";

/** Retired id -> the model the gateways serve for it (blockrun DEAD_PAID_REDIRECTS). */
const REDIRECTED: Readonly<Record<string, string>> = {
  "openai/o1": "openai/gpt-5.4-mini",
  "openai/o1-mini": "openai/gpt-5.4-mini",
  "openai/o3-mini": "openai/gpt-5.4-mini",
  "openai/o4-mini": "openai/gpt-5.4-mini",
  "google/gemini-3.5-flash": "google/gemini-3.6-flash",
  // 2026-12-01: Google retires Gemini 2.5.
  "google/gemini-2.5-flash": "google/gemini-3.5-flash-lite",
  "google/gemini-2.5-pro": "google/gemini-3.8-flash",
  // 2026-12-11: OpenAI shuts down o3 and gpt-5-mini; no provider serves MiMo.
  "openai/o3": "openai/gpt-5.4-mini",
  "openai/gpt-5-mini": "openai/gpt-5.6-luna",
  "xiaomi/mimo-v2.5": "deepseek/deepseek-v4.1-flash",
  "xiaomi/mimo-v2.5-pro": "deepseek/deepseek-v4.1-flash",
};

const TIER_SETS = ["tiers", "ecoTiers", "premiumTiers", "agenticTiers"] as const;

function chains(): Array<[string, string[]]> {
  const out: Array<[string, string[]]> = [];
  for (const set of TIER_SETS) {
    const tiers = DEFAULT_ROUTING_CONFIG[set] as Record<Tier, TierConfig> | null | undefined;
    if (!tiers) continue;
    for (const [tier, config] of Object.entries(tiers)) {
      out.push([`${set}.${tier}`, [config.primary, ...config.fallback]]);
    }
  }
  return out;
}

describe("retired models", () => {
  it("no configured chain names a retired id", () => {
    for (const [name, models] of chains()) {
      for (const model of models) {
        expect(REDIRECTED[model], `${name} names ${model}`).toBeUndefined();
      }
    }
  });

  it("no chain lists a model twice (a successor written in place must not duplicate a rung)", () => {
    for (const [name, models] of chains()) {
      expect(new Set(models).size, `${name}: ${models.join(", ")}`).toBe(models.length);
    }
  });

  it("the classifier does not run on a retired id", () => {
    expect(REDIRECTED[DEFAULT_ROUTING_CONFIG.classifier.llmModel]).toBeUndefined();
  });

  it("marks each retired registry entry with the gateway's redirect target, a live model", () => {
    for (const [id, target] of Object.entries(REDIRECTED)) {
      const entry = BLOCKRUN_MODELS.find((m) => m.id === id);
      if (!entry) continue; // never listed here
      expect(entry, id).toMatchObject({ deprecated: true, fallbackModel: target });
      const successor = BLOCKRUN_MODELS.find((m) => m.id === target);
      expect(successor, target).toBeDefined();
      expect(successor?.deprecated, target).toBeFalsy();
    }
  });

  it("leaves no bare shorthand resolving to a retired id", () => {
    const stale = Object.entries(MODEL_ALIASES).filter(([, target]) => target in REDIRECTED);
    expect(stale).toEqual([]);
  });

  it("keeps retired ids off the picker", () => {
    for (const id of Object.keys(REDIRECTED)) {
      expect(TOP_MODELS, id).not.toContain(id);
    }
  });
});
