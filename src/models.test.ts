import { describe, expect, it } from "vitest";

import { BLOCKRUN_MODELS, MODEL_ALIASES, resolveModelAlias } from "./models.js";
import { DEFAULT_ROUTING_CONFIG } from "./router/config.js";
import { TOP_MODELS } from "./top-models.js";

describe("resolveModelAlias", () => {
  it("maps Claude aliases to current flagship versions", () => {
    // Sonnet → 4.6, Opus → 4.7 (new flagship), Haiku → 4.5
    expect(resolveModelAlias("claude")).toBe("anthropic/claude-sonnet-4.6");
    expect(resolveModelAlias("br-sonnet")).toBe("anthropic/claude-sonnet-4.6");
    expect(resolveModelAlias("sonnet")).toBe("anthropic/claude-sonnet-4.6");
    expect(resolveModelAlias("opus")).toBe("anthropic/claude-opus-4.8");
    expect(resolveModelAlias("haiku")).toBe("anthropic/claude-haiku-4.5");
  });

  it("maps gpt5 shorthand to the newest GPT-5 flagship", () => {
    expect(resolveModelAlias("gpt5")).toBe("openai/gpt-5.5");
  });

  it("resolves aliases even when sent with blockrun/ prefix", () => {
    expect(resolveModelAlias("blockrun/claude")).toBe("anthropic/claude-sonnet-4.6");
    expect(resolveModelAlias("blockrun/sonnet-4.6")).toBe("anthropic/claude-sonnet-4.6");
    expect(resolveModelAlias("blockrun/opus")).toBe("anthropic/claude-opus-4.8");
  });

  it("keeps explicit version pins routable, promotes generic opus-4 to flagship 4.8", () => {
    expect(resolveModelAlias("anthropic/claude-sonnet-4")).toBe("anthropic/claude-sonnet-4.6");
    expect(resolveModelAlias("anthropic/claude-opus-4")).toBe("anthropic/claude-opus-4.8");
    // 4.5 is a distinct model in blockrun (200K context, smaller than 4.6/4.7's 1M);
    // the explicit pin must be preserved end-to-end, not silently upgraded.
    expect(resolveModelAlias("anthropic/claude-opus-4.5")).toBe("anthropic/claude-opus-4.5");
    expect(resolveModelAlias("anthropic/claude-opus-4-5")).toBe("anthropic/claude-opus-4.5");
    expect(resolveModelAlias("anthropic/claude-opus-4-6")).toBe("anthropic/claude-opus-4.6");
  });

  it("strips openai/ prefix from virtual routing profiles (issue #78)", () => {
    // OpenClaw sends virtual profiles as "openai/eco", "openai/auto", etc.
    expect(resolveModelAlias("openai/eco")).toBe("eco");
    expect(resolveModelAlias("openai/free")).toBe("free/nemotron-3.5-lightning"); // "free" is now an alias, not a virtual profile
    expect(resolveModelAlias("openai/auto")).toBe("auto");
    expect(resolveModelAlias("openai/premium")).toBe("premium");
  });

  it("strips openai/ prefix from aliases", () => {
    expect(resolveModelAlias("openai/claude")).toBe("anthropic/claude-sonnet-4.6");
    expect(resolveModelAlias("openai/sonnet")).toBe("anthropic/claude-sonnet-4.6");
  });

  it("redirects delisted grok-code-fast-1 IDs to deepseek", () => {
    expect(resolveModelAlias("xai/grok-code-fast-1")).toBe("deepseek/deepseek-chat");
    expect(resolveModelAlias("blockrun/xai/grok-code-fast-1")).toBe("deepseek/deepseek-chat");
    expect(resolveModelAlias("grok-code-fast-1")).toBe("deepseek/deepseek-chat");
  });
});

describe("2026-10-20 live catalog sync", () => {
  // Rates, context and max output from blockrun.ai/api/v1/models on 2026-10-20.
  const added: Array<[string, number, number, number, number]> = [
    ["openai/gpt-6.1-sol", 2, 10, 1_050_000, 128_000],
    // 2026-12-08: back at OpenAI's $5/$30 list rate (was $4/$20; blockrun #1265, CAT-059).
    ["openai/gpt-5.6-sol-pro", 5, 30, 1_050_000, 128_000],
    ["openai/gpt-5.6-terra-pro", 2, 12, 1_050_000, 128_000],
    ["openai/gpt-5.6-luna-pro", 0.2, 1.2, 1_050_000, 128_000],
    ["openai/chat-latest", 5, 30, 128_000, 128_000],
    ["anthropic/claude-sonnet-4.5", 3, 15, 200_000, 64_000],
    ["google/gemini-3.8-flash", 0.75, 3.75, 1_048_576, 65_536],
    ["qwen/qwen3.8-max", 2, 6, 1_000_000, 131_072],
    ["qwen/qwen3.7-plus", 0.32, 1.28, 1_000_000, 131_072],
    ["qwen/qwen3.7-flash", 0.03, 0.13, 1_000_000, 65_536],
    ["tencent/hy4-preview", 0.834, 2.501, 1_048_576, 64_000],
    ["mistral/mistral-large-4", 0.68, 2.09, 524_288, 262_144],
    ["poolside/laguna-s-2.1", 0.09, 0.18, 1_048_576, 131_072],
    ["free/muse-glimmer-30b", 0, 0, 131_072, 16_384],
  ];

  it.each(added)("carries %s at gateway pricing", (id, input, output, ctx, maxOut) => {
    const m = BLOCKRUN_MODELS.find((x) => x.id === id);
    expect(m).toMatchObject({
      inputPrice: input,
      outputPrice: output,
      contextWindow: ctx,
      maxOutput: maxOut,
    });
    expect(m?.deprecated).toBeUndefined();
    expect(resolveModelAlias(id)).toBe(id);
    expect(TOP_MODELS).toContain(id);
  });

  it("corrects context and max output to the gateway's", () => {
    const pick = (id: string) => BLOCKRUN_MODELS.find((m) => m.id === id);
    expect(pick("anthropic/claude-sonnet-4.6")).toMatchObject({
      contextWindow: 1_000_000,
      maxOutput: 128_000,
    });
    expect(pick("openai/gpt-5.4")).toMatchObject({ contextWindow: 1_050_000 });
    expect(pick("anthropic/claude-haiku-4.5")).toMatchObject({ maxOutput: 64_000 });
    expect(pick("deepseek/deepseek-chat")).toMatchObject({
      contextWindow: 1_048_576,
      maxOutput: 65_536,
    });
  });

  it("marks the ids the gateway retired with its own redirect target", () => {
    const retired: Record<string, string> = {
      "openai/gpt-5.3": "openai/gpt-5.2",
      "xai/grok-3": "xai/grok-4-1-fast-non-reasoning",
      "xai/grok-3-mini": "xai/grok-4-1-fast-non-reasoning",
      "xai/grok-4-fast-reasoning": "xai/grok-4-1-fast-reasoning",
      "xai/grok-4-fast-non-reasoning": "xai/grok-4-1-fast-non-reasoning",
      "xai/grok-2-vision": "xai/grok-4.3",
      "tencent/hy3": "qwen/qwen3.7-flash",
    };
    for (const [id, fallbackModel] of Object.entries(retired)) {
      expect(
        BLOCKRUN_MODELS.find((m) => m.id === id),
        id,
      ).toMatchObject({ deprecated: true, fallbackModel });
    }
    expect(resolveModelAlias("grok-fast")).toBe("xai/grok-4-1-fast-reasoning");
  });

  it("lands no generic free shorthand on a retired free model", () => {
    const dead = new Set([
      "free/gpt-oss-120b",
      "free/deepseek-v4-flash",
      "free/qwen3-coder-480b",
      "free/glm-4.7",
      "free/llama-4-maverick",
    ]);
    // Only pins that NAME the dead model may still point at it — the gateway
    // redirects those. Everything else must land on a live model.
    const namingPins = new Set([
      "gpt-120b",
      "nvidia/gpt-oss-120b",
      "nvidia/qwen3-coder-480b",
      "qwen/qwen3-coder-480b-a35b-instruct",
      "nvidia/glm-4.7",
      "nvidia/llama-4-maverick",
      "maverick",
    ]);
    const generic = Object.entries(MODEL_ALIASES).filter(
      ([alias, target]) => dead.has(target) && !namingPins.has(alias),
    );
    expect(generic).toEqual([]);
    expect(resolveModelAlias("free")).toBe("free/nemotron-3.5-lightning");
    expect(resolveModelAlias("nemotron")).toBe("free/nemotron-3.5-lightning");
    expect(resolveModelAlias("llama-free")).toBe("free/llama-3.2-11b-vision");
  });

  it("points no image alias at a delisted or uncatalogued model", () => {
    expect(resolveModelAlias("dalle")).toBe("openai/gpt-image-2");
    expect(resolveModelAlias("flux")).toBe("flux");
    expect(Object.values(MODEL_ALIASES)).not.toContain("openai/dall-e-3");
    expect(Object.values(MODEL_ALIASES)).not.toContain("black-forest/flux-1.1-pro");
  });

  it("points gpt-image at gpt-image-2 and has no alias for retired gpt-image-1", () => {
    // gpt-image-1 was retired by its provider on 2026-10-23 and the gateways
    // refuse it with model_retired. An alias would swap in another model under
    // the old name, so the id passes through as typed.
    expect(resolveModelAlias("gpt-image")).toBe("openai/gpt-image-2");
    expect(resolveModelAlias("gpt-image-1")).toBe("gpt-image-1");
    expect(Object.values(MODEL_ALIASES)).not.toContain("openai/gpt-image-1");
  });
});

describe("DeepSeek V4.1 Flash (2026-10-20)", () => {
  it("carries the paid id at the gateway's rate and pins it explicitly", () => {
    // 2026-12-07: promotional $0.093/$0.186 (was $0.14/$0.28; blockrun #1260, CAT-116).
    expect(BLOCKRUN_MODELS.find((m) => m.id === "deepseek/deepseek-v4.1-flash")).toMatchObject({
      inputPrice: 0.093,
      outputPrice: 0.186,
      contextWindow: 1_048_576,
      maxOutput: 65_536,
    });
    expect(TOP_MODELS).toContain("deepseek/deepseek-v4.1-flash");
    expect(resolveModelAlias("deepseek-v4.1-flash")).toBe("deepseek/deepseek-v4.1-flash");
    expect(resolveModelAlias("deepseek")).toBe("deepseek/deepseek-chat");
  });

  it("never moves a free-tier deepseek name onto the paid model", () => {
    // The gateway 400s nvidia/deepseek-v4-flash since 2026-10-20.
    for (const alias of ["deepseek-v4-flash", "v4-flash", "nvidia/deepseek-v4-flash"]) {
      expect(resolveModelAlias(alias), alias).toBe("free/nemotron-3.5-lightning");
    }
    expect(Object.values(MODEL_ALIASES)).not.toContain("free/deepseek-v4-flash");
  });
});

describe("GPT-6.3 Astra (2026-12-11)", () => {
  const ID = "openai/gpt-6.3-astra";

  it("carries the gateway's rate, window and capabilities", () => {
    // blockrun.ai and sol.blockrun.ai /api/v1/models on 2026-12-11.
    const m = BLOCKRUN_MODELS.find((x) => x.id === ID);
    expect(m).toMatchObject({
      name: "GPT-6.3 Astra",
      version: "6.3",
      inputPrice: 8,
      outputPrice: 40,
      contextWindow: 1_050_000,
      maxOutput: 128_000,
      reasoning: true,
      vision: true,
      agentic: true,
      toolCalling: true,
    });
    expect(m?.deprecated).toBeUndefined();
    expect(m?.fallbackModel).toBeUndefined();
    expect(BLOCKRUN_MODELS.filter((x) => x.id === ID)).toHaveLength(1);
  });

  it("is pinnable and on the picker", () => {
    expect(resolveModelAlias(ID)).toBe(ID);
    expect(resolveModelAlias(`blockrun/${ID}`)).toBe(ID);
    expect(TOP_MODELS).toContain(ID);
  });

  it("takes the newest-OpenAI-flagship rung ahead of gpt-5.5 in every COMPLEX chain", () => {
    for (const set of ["tiers", "premiumTiers", "agenticTiers"] as const) {
      const complex = DEFAULT_ROUTING_CONFIG[set]?.COMPLEX;
      expect(complex, set).toBeDefined();
      const chain = [complex!.primary, ...complex!.fallback];
      const at = chain.indexOf(ID);
      expect(at, `${set}.COMPLEX: ${chain.join(", ")}`).toBeGreaterThan(-1);
      expect(chain[at + 1], `${set}.COMPLEX`).toBe("openai/gpt-5.5");
    }
    // Eco stays cheap: the $8/$40 flagship never enters it.
    for (const config of Object.values(DEFAULT_ROUTING_CONFIG.ecoTiers ?? {})) {
      expect([config.primary, ...config.fallback]).not.toContain(ID);
    }
  });
});

describe("Haiku 5.5 and Kimi K3.1 Pro take their predecessors' routing slots (2026-12-12)", () => {
  const HAIKU = "anthropic/claude-haiku-5.5";
  const KIMI = "moonshot/kimi-k3.1-pro";
  const OLD_HAIKU = "anthropic/claude-haiku-4.5";
  const OLD_KIMI = "moonshot/kimi-k3";
  const SETS = ["tiers", "ecoTiers", "premiumTiers", "agenticTiers"] as const;

  function chain(set: (typeof SETS)[number], tier: "SIMPLE" | "MEDIUM" | "COMPLEX" | "REASONING") {
    const config = DEFAULT_ROUTING_CONFIG[set]?.[tier];
    expect(config, `${set}.${tier}`).toBeDefined();
    return [config!.primary, ...config!.fallback];
  }

  it("carries both successors at the gateways' rate, window and capabilities", () => {
    // blockrun.ai and sol.blockrun.ai /api/v1/models on 2026-12-12.
    expect(BLOCKRUN_MODELS.find((m) => m.id === HAIKU)).toMatchObject({
      name: "Claude Haiku 5.5",
      inputPrice: 0.1,
      outputPrice: 0.5,
      contextWindow: 1_000_000,
      maxOutput: 128_000,
      reasoning: true,
      vision: true,
      toolCalling: true,
    });
    expect(BLOCKRUN_MODELS.find((m) => m.id === KIMI)).toMatchObject({
      name: "Kimi K3.1 Pro",
      inputPrice: 2,
      outputPrice: 10,
      contextWindow: 1_048_576,
      maxOutput: 65_536,
      reasoning: true,
      vision: true,
      toolCalling: true,
    });
    for (const id of [HAIKU, KIMI]) {
      const m = BLOCKRUN_MODELS.find((x) => x.id === id);
      expect(m?.deprecated, id).toBeUndefined();
      expect(
        BLOCKRUN_MODELS.filter((x) => x.id === id),
        id,
      ).toHaveLength(1);
      expect(TOP_MODELS, id).toContain(id);
    }
  });

  it("no routing chain names Haiku 4.5 or Kimi K3", () => {
    for (const set of SETS) {
      for (const tier of ["SIMPLE", "MEDIUM", "COMPLEX", "REASONING"] as const) {
        const models = chain(set, tier);
        expect(models, `${set}.${tier}`).not.toContain(OLD_HAIKU);
        expect(models, `${set}.${tier}`).not.toContain(OLD_KIMI);
      }
    }
  });

  it("puts the successors in the slots the predecessors held", () => {
    expect(DEFAULT_ROUTING_CONFIG.tiers.MEDIUM.primary).toBe(KIMI);
    expect(DEFAULT_ROUTING_CONFIG.premiumTiers?.SIMPLE.primary).toBe(KIMI);
    expect(DEFAULT_ROUTING_CONFIG.agenticTiers?.MEDIUM.primary).toBe(KIMI);
    expect(chain("tiers", "SIMPLE")).toContain(KIMI);
    expect(chain("premiumTiers", "MEDIUM")).toContain(KIMI);
    expect(chain("premiumTiers", "COMPLEX")).toContain(KIMI);
    expect(chain("agenticTiers", "SIMPLE")).toContain(KIMI);
    expect(chain("agenticTiers", "COMPLEX")).toContain(KIMI);

    expect(chain("premiumTiers", "SIMPLE")).toContain(HAIKU);
    expect(chain("agenticTiers", "SIMPLE")).toContain(HAIKU);
    expect(chain("agenticTiers", "MEDIUM")).toContain(HAIKU);
  });

  it("keeps eco free of both successors (eco was never on Haiku or Kimi)", () => {
    for (const tier of ["SIMPLE", "MEDIUM", "COMPLEX", "REASONING"] as const) {
      expect(chain("ecoTiers", tier)).not.toContain(HAIKU);
      expect(chain("ecoTiers", tier)).not.toContain(KIMI);
    }
  });

  it("keeps the predecessors defined and pinnable by id", () => {
    for (const id of [OLD_HAIKU, OLD_KIMI]) {
      const m = BLOCKRUN_MODELS.find((x) => x.id === id);
      expect(m, id).toBeDefined();
      expect(m?.deprecated, id).toBeUndefined();
      expect(resolveModelAlias(id), id).toBe(id);
      expect(resolveModelAlias(`blockrun/${id}`), id).toBe(id);
    }
    expect(resolveModelAlias("kimi-k3")).toBe(OLD_KIMI);
    expect(resolveModelAlias("anthropic/claude-haiku-4-5")).toBe(OLD_HAIKU);
  });

  it("points the bare Kimi shorthands at the current flagship", () => {
    for (const alias of ["kimi", "moonshot", "kimi-k2", "kimi-k3.1", "kimi-k3.1-pro"]) {
      expect(resolveModelAlias(alias), alias).toBe(KIMI);
    }
    expect(resolveModelAlias("anthropic/claude-haiku-5-5")).toBe(HAIKU);
  });
});

describe("2026-12-12 gateway repricing", () => {
  // blockrun.ai and sol.blockrun.ai /api/v1/models on 2026-12-12.
  it("prices every DeepSeek V4.1 Flash id at the promotional $0.093/$0.186", () => {
    // 2026-12-07, blockrun #1260 (CAT-116): was $0.14/$0.28.
    for (const id of [
      "deepseek/deepseek-chat",
      "deepseek/deepseek-reasoner",
      "deepseek/deepseek-v4.1-flash",
    ]) {
      expect(
        BLOCKRUN_MODELS.find((m) => m.id === id),
        id,
      ).toMatchObject({
        inputPrice: 0.093,
        outputPrice: 0.186,
      });
    }
  });

  it("prices GPT-5.6 Sol and Sol Pro at OpenAI's $5/$30 list rate", () => {
    // 2026-12-08, blockrun #1265 (CAT-059): was $4/$20.
    for (const id of ["openai/gpt-5.6-sol", "openai/gpt-5.6-sol-pro"]) {
      expect(
        BLOCKRUN_MODELS.find((m) => m.id === id),
        id,
      ).toMatchObject({
        inputPrice: 5,
        outputPrice: 30,
      });
    }
  });
});
