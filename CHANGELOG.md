# Changelog

All notable changes to XClawRouter.

---

## v0.12.197 — December 13, 2026

Claude Haiku 5.5 and Kimi K3.1 Pro take over their predecessors' routing slots.
Both are live on Base and Solana with tool calling and vision, so each moves in
place into every slot the older model held. This release also syncs the DeepSeek
V4.1 Flash and GPT-5.6 Sol prices with the gateways and fixes the routing and
alias docs.

- **Kimi K3.1 Pro** (`moonshot/kimi-k3.1-pro`), Moonshot's new flagship, replaces `moonshot/kimi-k3` everywhere it was routed: it is now the primary for AUTO MEDIUM, PREMIUM SIMPLE and AGENTIC MEDIUM, and the Kimi fallback in AUTO SIMPLE, PREMIUM MEDIUM, PREMIUM COMPLEX, AGENTIC SIMPLE and AGENTIC COMPLEX. It costs $2/$10 per 1M (K3 was $3/$15), with 1M context, 64K output, vision, reasoning and tool calling. K3 has left the gateways' model listing.
- **Claude Haiku 5.5** (`anthropic/claude-haiku-5.5`) replaces `anthropic/claude-haiku-4.5` in the PREMIUM SIMPLE, AGENTIC SIMPLE and AGENTIC MEDIUM fallback chains. It costs $0.10/$0.50 per 1M (the whole request is $0.50/$2.50 above 100K input; Haiku 4.5 is $1/$5), with 1M context, 128K output, vision, adaptive thinking and tool calling.
- Both are in the model registry and on the `/model` picker. Eco never used either model and is unchanged.
- **`kimi`, `moonshot` and `kimi-k2` now mean `moonshot/kimi-k3.1-pro`**, as the bare Kimi shorthands follow the current flagship. New pins: `kimi-k3.1-pro`, `kimi-k3.1`, `kimi-k3` (the previous flagship) and `anthropic/claude-haiku-5-5`.
- **Haiku 4.5 and Kimi K3 still work when pinned.** Both stay in the registry and on the picker, and both gateways still serve them. The `haiku` shorthand still means Haiku 4.5, like `sonnet` and `opus`, which stay on the 4.x models.
- Kimi K3.1 Pro Fast (`moonshot/kimi-k3.1-pro-fast`) is left out because the gateway does not advertise tool calling for it.
- **DeepSeek V4.1 Flash prices follow the gateway's promotional $0.093/$0.186 per 1M** (since 2026-12-07; it was $0.14/$0.28). This covers `deepseek/deepseek-chat`, `deepseek/deepseek-reasoner` and `deepseek/deepseek-v4.1-flash`, so cost estimates for these models, including the eco and auto REASONING primary (`deepseek-reasoner`), are no longer about 50% too high.
- **GPT-5.6 Sol and Sol Pro are priced at $5/$30 again** (OpenAI's list rate, back on the gateways since 2026-12-08; it was $4/$20).
- **`docs/routing-profiles.md` lists the primaries the router actually uses, at live prices.** Before this, it still named `free/gpt-oss-120b` (eco SIMPLE), `google/gemini-2.5-flash` (auto SIMPLE) and `xai/grok-4-1-fast-reasoning` (eco and auto REASONING). A new test, `routing-profiles-doc.test.ts`, fails when the doc and `src/router/config.ts` disagree.
- **The alias list in `docs/features.md` matches the code.** It had advertised `br-opus` and `br-haiku`, which do not exist (use `opus` and `haiku`), and old targets for `free`, `gpt5`, `gemini`, `flash`, `grok` and `grok-fast`.
- The README tier and model tables, the skill, `docs/features.md` and `docs/routing-profiles.md` now name the new models.

---

## v0.12.196 — December 12, 2026

GPT Image 1 is retired. Its provider shut it down on 2026-10-23, and the
BlockRun gateways refuse it with 400 `model_retired` before payment.

- **Image edits default to `openai/gpt-image-2`.** `/v1/images/image2image`, the `image_edit` tool and `/img2img` sent `openai/gpt-image-1` whenever the caller named no model, so every unpinned edit failed with `model_retired`, in v0.12.195 too. gpt-image-2 is the cheapest edit model that also takes a `mask`, so inpainting keeps working.
- **`gpt-image` means `openai/gpt-image-2`** in `/imagegen`, `/img2img` and model-alias resolution.
- **GPT Image 1 removed** from the OpenClaw image picker, the image price table, the tool descriptions and the docs. The `gpt-image-1` shorthand is removed rather than redirected: swapping in another model under the old name would bill for a model the caller did not ask for. A request that still names it goes to the gateway as typed and gets `model_retired` back, with nothing charged.

---

## v0.12.195 — December 12, 2026

v0.12.194 was written up in the CHANGELOG but never tagged or published to
npm, so its security fix ships here for the first time: anyone on npm is
coming from v0.12.193 and gets both releases. Read the v0.12.194 entry below too.

- **img2img URL downloads check what a host resolves to** — the v0.12.194 fix, first on npm in this release. See below.
- **GPT-6.3 Astra** (`openai/gpt-6.3-astra`), OpenAI's newest flagship, live on Base, Solana, Arc and api.blockrun.ai: $8/$40 per 1M (cached input $0.40, cache write $10, the whole request $16/$60 above 272K input), 1.05M context, 128K output, with vision, reasoning and tool calling. It is on the `/model` picker at the head of the GPT-6 group, and takes the newest-OpenAI-flagship rung in the COMPLEX chains (auto, premium and agentic), ahead of GPT-5.5. No primary changes, and eco is untouched.
- **Retired routing rungs retargeted to the models the gateways serve.** Five ids in the routing chains were retired upstream, and the gateways redirect them before pricing, so XClawRouter reported and estimated one model while another answered. Each moves in place to the gateway's redirect target, and a later duplicate in the same chain is dropped: `google/gemini-2.5-flash` → `google/gemini-3.5-flash-lite` (this was the auto SIMPLE primary and the classifier model), `google/gemini-2.5-pro` → `google/gemini-3.8-flash`, `openai/o4-mini` and `openai/o3` → `openai/gpt-5.4-mini`, `xiaomi/mimo-v2.5` → `deepseek/deepseek-v4.1-flash`.
- **Eleven retired models marked deprecated, with the gateway's redirect target as `fallbackModel`** — `openai/gpt-5-mini`, `openai/o1`, `openai/o1-mini`, `openai/o3`, `openai/o3-mini`, `openai/o4-mini`, `google/gemini-3.5-flash`, `google/gemini-2.5-pro`, `google/gemini-2.5-flash`, `xiaomi/mimo-v2.5`, `xiaomi/mimo-v2.5-pro`. The eight of them still in the picker are dropped from it. A pinned retired id still works: the gateway redirects it.
- **Shorthands follow the redirect** — `o1`, `o1-mini`, `o3` → `openai/gpt-5.4-mini`; `gemini` → `google/gemini-3.8-flash`; `flash` → `google/gemini-3.5-flash-lite`; `gemini-3.5-flash` → `google/gemini-3.6-flash`. Haiku 4.5 and Kimi K3 are untouched: both are still served at their own price.
- **New guard** — `retired-models.test.ts` covers the routing chains, duplicates, the classifier, the registry, the shorthands and the picker.
- **Releases publish from CI** — `.github/workflows/publish.yml` publishes to npm with provenance when `package.json` on `main` carries a version npm does not have yet.
- Model and catalog counts in the README, docs and skill synced from blockrun.ai/brand/numbers.json.
- The README tier and model tables, the "best value" line and the skill's SIMPLE example no longer name the retired `google/gemini-2.5-flash` or MiMo V2.5; AUTO SIMPLE is `google/gemini-3.5-flash-lite`.

---

## v0.12.194 — October 22, 2026

_Never published to npm. Everything below ships in v0.12.195._

Security release. Also ships the catalog changes merged since v0.12.193
(the 2026-10-20 sync with the live gateway, DeepSeek V4.1 Flash, retired free
v4-flash pins).

- **img2img URL downloads check what a host resolves to.** The guard checked the hostname as written, so a public name pointing at a private address passed it: `localtest.me` and `127.0.0.1.nip.io` resolve to loopback, `169.254.169.254.nip.io` to the cloud metadata service. And because the download resolved the name a second time to connect, a TTL-0 record could answer the check with a public address and the connection with a private one (DNS rebinding). Every hop, redirects included, now resolves the host, refuses if any address is loopback, private, link-local, CGNAT or metadata, and connects only to the addresses that passed. With an upstream proxy configured the download still goes through it, and the resolve-time check is the guard. `CLAWROUTER_ALLOW_PRIVATE_FETCH=1` still opts in to a local image server. Exposure was limited — the proxy only answers local clients — but a local agent steered by untrusted content could pass such a URL. Thanks to Hunteranair for the report.

---

## v0.12.193 — October 5, 2026

Security release. Also ships the model catalog updates merged since v0.12.192
(GPT-6, GPT-5.1, Claude 5.5 / Fable 5.1, Grok 4.6 / 4.7, synced prices).

- **Web pages can no longer spend from your wallet.** The proxy listens on 127.0.0.1, but a page open in your browser could still send it requests. It now refuses any request from another site, and any request whose `Host` is not a local name, which also blocks DNS-rebinding pages. OpenClaw, the CLI, SDKs and `curl` send no `Origin` and work as before.
- **img2img reads only images.** A local path in an img2img request, or after `/img2img --image`, is read only if the file really is a PNG, JPEG or WebP. Source image URLs must be public, and every redirect is re-checked. To use a local image server, set `CLAWROUTER_ALLOW_PRIVATE_FETCH=1`.
- **Paid channel commands need an authorized sender.** `/imagegen` and `/videogen` spend from the wallet and now follow OpenClaw's default of only accepting authorized senders.

---

## v0.12.192 — August 31, 2026

Synced the paid catalog with the live gateway. v0.12.191 fixed the free tier; this is the other half — the catalog had been frozen since 2026-06-08, and the damage reached the router itself.

- **Seven dead models removed from the picker** — `openai/gpt-5.3`, `openai/gpt-5-nano`, `moonshot/kimi-k2.6`, `moonshot/kimi-k2.5`, `xai/grok-3`, `xai/grok-4-0709`, `xai/grok-4-1-fast-reasoning`. All seven were gone from `/api/v1/models`.
- **Nine dead models were wired into `router/config.ts`, five of them as tier primaries** — so whole tiers were routing to models that no longer exist. Beyond the seven above: `anthropic/claude-opus-4.6`, `xai/grok-3-mini`, `xai/grok-4-fast-reasoning`, `xai/grok-4-fast-non-reasoning`, `xai/grok-4-1-fast-non-reasoning`. Each retargeted to its nearest live equivalent on published price and capability: kimi-k2.5/k2.6 → kimi-k3, grok-4-0709 → grok-4.3, opus-4.6 → opus-4.8, the cheap grok-fast rungs → `deepseek-reasoner` / `xiaomi/mimo-v2.5` / `zai/glm-5.3-flash` / `qwen/qwen3.8-flash`. Latency and IQ annotations measured on the retired models were removed rather than inherited; the new rungs carry price only.
- **Twenty live models added** — claude-fable-5, claude-opus-5, claude-sonnet-5, gpt-5.6-terra/sol/luna, gpt-5.5-pro, gemini-3.6-flash, gemini-3.5-flash-lite, grok-4.5, glm-5.3, glm-5.3-flash, glm-5.2, mimo-v2.5, mimo-v2.5-pro, kimi-k3, qwen3.7-max, qwen3.8-flash, tencent/hy3, deepseek-v4-flash-vision-exp. Picker 51 → 64 entries.
- **`kimi` / `moonshot` / `kimi-k2` aliases** now resolve to K3; `kimi-k2.6` and `kimi-k2.5` pins still resolve to those exact ids. Aliases whose targets are still live (`claude`, `grok`, `glm`) were deliberately left alone — moving a live default is a product decision, not a catalog fix.
- **Guard extended** — `top-models.test.ts` now also rejects retired _paid_ ids and asserts the current flagships are present, so a frozen catalog fails a test instead of going unnoticed for three months.
- README pricing tables rebuilt against the live catalog (20 dead rows dropped, 21 rows added, `~$/request` computed on the table's own 1000-in/400-out basis), routing table regenerated from what `config.ts` actually does, and `skills/xclawrouter/SKILL.md` tier picks corrected.

---

## v0.12.191 — August 31, 2026

Rebuilt the free tier. It had been dead since June — five of the six advertised free models were retired upstream in the eleven weeks after v0.12.190, and nothing here noticed.

- **Five dead free models removed from the picker and the auto-pick cascade** — `free/gpt-oss-120b` and `free/gpt-oss-20b` (dead upstream 2026-08-16; the gateway 400s the `free/` id), `free/deepseek-v4-flash` (410 Gone at NVIDIA 2026-08-12), `free/qwen3-coder-480b` (NVIDIA EOL 2026-06-14), `free/llama-4-maverick` (dropped from the live catalog 2026-07-17). Only `nemotron-3-nano-omni` had survived. None failed loudly: blockrun hides a retired free id and server-redirects the call, so callers kept getting answers from a different model and `/exclude` on the visible id did nothing. Entries stay in the catalog so explicit pins still resolve — they are off the picker and cascade only.
- **The current seven free models ship**, in blockrun's own auto-pick order: `nemotron-3.5-lightning` (new default), `nemotron-3-nano-30b`, `laguna-xs-2.1`, `north-mini-code`, `nemotron-3-nano-omni-30b-a3b-reasoning` (vision), `nemotron-3-ultra-550b`, `llama-3.2-11b-vision` (vision). `/model free`, the `nvidia` alias, the eco SIMPLE primary and two agentic backstops all repointed at `nemotron-3.5-lightning`.
- **`FREE_UPSTREAM_OVERRIDES` added** — the free tier is no longer NVIDIA-only, so the blanket `free/` → `nvidia/` rewrite in `toUpstreamModelId` would have put ids the gateway does not serve on the wire. `nvidia/north-mini-code` and `nvidia/laguna-xs-2.1` are both absent from `/api/v1/models`; they map to `cohere/` and `poolside/`.
- **Guard added** so this cannot recur silently — `top-models.test.ts` now rejects any retired free id in the picker, requires the free tail to match the live tier in cascade order, and requires every advertised id to be defined in `BLOCKRUN_MODELS` so a picker entry can never be a phantom.
- README and `skills/xclawrouter/SKILL.md` swept of the dead model names; SKILL.md also claimed "11 free NVIDIA models", which was never right.

---

## v0.12.190 — June 8, 2026

Finished de-listing `nvidia/mistral-small-4-119b` after the gateway hid + redirected it (2026-06-08; mirrors ClawRouter v0.12.205).

- **`nvidia/mistral-small-4-119b` fully de-listed** — the gateway now marks it `hidden` and server-redirects it to `nvidia/llama-4-maverick` (NVIDIA upstream timing out, 3/3 probes >60s). All five alias targets that still resolved to `free/mistral-small-4-119b` (`nvidia/mistral-small-4-119b`, `nvidia/mistral-large-3-675b`, `free/mistral-large-3-675b`, `mistral-free`, `mistral-small`) now resolve to `free/llama-4-maverick`, matching the gateway. Removed from the model catalog and the `/model` picker (`top-models.json`); README budget row dropped. (Test pricing fixture kept as a generic $0 entry.)

## v0.12.189 — June 8, 2026

Free-tier routing realigned to the backend's 2026-06-07 model sweep (mirrors ClawRouter v0.12.204).

- **`nvidia/qwen3-next-80b-a3b-thinking` removed** — NVIDIA end-of-life 2026-05-21 (HTTP 410; gateway redirects to `nvidia/llama-4-maverick`). Dropped from auto-pick, the `/model` picker, the eco-tier fallback chain, and the catalog. Its 15 alias/redirect targets (nemotron family, `qwen-thinking`, `qwen3-next`, the `nvidia/qwen3-next…` identity) now resolve to `free/llama-4-maverick`.
- **`nvidia/glm-4.7` de-listed from auto-pick + picker** — NIM deployment hung; gateway redirects it to `nvidia/qwen3-coder-480b`. Aliases (`nvidia/glm-4.7`, `glm-free`) now resolve to `free/qwen3-coder-480b`. Catalog entry kept for direct $0 calls.
- **`nvidia/mistral-small-4-119b` dropped from auto-pick + eco fallback** — upstream timing out (3/3 probes >60s). Still directly callable; just not a smart-routing target. README annotated.

## v0.12.188 — June 6, 2026

- **GLM flat pricing fully retired (backend d840de7).** Z.AI's remaining flat $0.001/call promos ended 2026-06-06: `zai/glm-5` now bills per-token at $0.60/$1.92 and `zai/glm-5-turbo` at $1.20/$4.00 (glm-5.1 stays $1.40/$4.40). Permanent `flatPrice` fields removed; glm-5 base price corrected to match the gateway. README pricing rows updated.

---

## v0.12.187 — June 6, 2026

- **Upstream delistings mirrored (gateway health probe 2026-06-06).** `openai/o1-mini` 404s at OpenAI and `google/gemini-3-pro-preview` 404s at Google; the gateway hid both and redirects them (`o1-mini` → `o4-mini`, `gemini-3-pro-preview` → `gemini-3.1-pro`). Redirects mirrored in `MODEL_ALIASES`, gemini-3-pro-preview dropped from the picker and the AUTO COMPLEX fallback chain.

---

## v0.12.186 — June 5, 2026

- **Catalog sync with BlockRun backend (flagship catch-up + 2026-06-04/05 model drops).**
  - **Claude Opus 4.8 is now the Anthropic flagship** (`src/models.ts`, `src/router/config.ts`, `src/doctor.ts`, `src/top-models.json`): catalog entry added (same $5/$25 as 4.7 — 1M ctx, 128K out, adaptive thinking); bare `opus` / `opus-4` / `anthropic/opus` / `anthropic/claude-opus-4` aliases promoted to 4.8 (explicit 4.7/4.6/4.5 pins stay routable); `premiumTiers.COMPLEX` primary promoted 4.7 → 4.8 with 4.7 as first in-family fallback, and 4.8 inserted ahead of 4.7 in the premium REASONING + agentic COMPLEX/REASONING chains; `doctor` deep-analysis model bumped. Picker adds 4.8 and drops 4.6 (hidden on BlockRun).
  - **Gemini 3.5 Flash added** ($0.50/$3.00, 1M ctx, built-in thinking; backend 2026-05-19) with `gemini-3.5-flash` alias and picker row.
  - **New xAI models:** `xai/grok-4.3` ($1.50/$4.00, 1M ctx, reasoning + vision + agentic) and `xai/grok-build-0.1` ($1.50/$3.00, 256K, agentic coding) — OpenRouter credit-pool resale, picker-visible. Bare `grok` promoted `xai/grok-3` → `xai/grok-4.3` (grok-3 and the 4-fast/4-1-fast families are now hidden on BlockRun); `grok-code` repointed to `xai/grok-build-0.1`; new pins `grok-4.3`, `grok-build`.
  - **`deepseek/deepseek-v4-pro` added to the catalog** ($0.435/$0.87 — the 75% launch promo became DeepSeek's permanent list price after 2026-05-31; 1M ctx). `deepseek-chat`/`deepseek-reasoner` refreshed from stale V3.2 ($0.28/$0.42, 128K) to V4 Flash ($0.20/$0.40, 1M). Picker swaps the hung `free/deepseek-v4-pro` row (redirect-only since v0.12.184) for the paid `deepseek/deepseek-v4-pro`.
  - **GLM flat pricing modeled correctly:** new permanent `flatPrice` field (backend `billingMode: "flat"`); `zai/glm-5` and `zai/glm-5-turbo` move off an expired promo back to flat $0.001/request; `zai/glm-5.1`'s promo end corrected to 2026-06-05 (per-token $1.40/$4.40 now).
  - **Docs:** README pricing tables and `skills/xclawrouter/SKILL.md` refreshed (the SKILL list still named the retired nemotron-ultra/v3.2/mistral-large free fleet).

---

## v0.12.184 — May 14, 2026

- **Remove `free/deepseek-v4-pro` (NVIDIA upstream down).** NVIDIA no longer serves `deepseek-v4-pro` via NIM. The model has been removed from `BLOCKRUN_MODELS` and the `FREE_MODELS` rotation. All aliases that previously resolved to it (`nvidia/deepseek-v4-pro`, `nvidia/deepseek-v3.2`, `free/deepseek-v3.2`, `deepseek-free`, `deepseek-v4-pro`, `v4-pro`, `free/deepseek-v4-pro`) now redirect to `free/deepseek-v4-flash`, which NVIDIA still serves. No user-visible breakage — requests continue to route to the best available free DeepSeek model.

---

## v0.12.183 — May 13, 2026

- **`src/router/config.ts`: add `deepseek/deepseek-v4-pro` to the reasoning route's fallback chain.** The reasoning tier already lists `deepseek/deepseek-reasoner` (V4 Flash thinking, $0.20/$0.40, 1M ctx) as a cheap fallback; V4 Pro is the flagship sibling at $0.50/$1.00 during the promo window through 2026-05-31 (list pricing $2/$4 post-promo). Adding it alongside Flash gives the router a higher-capability option before falling out of the DeepSeek family entirely. Updated both the candidates list and the explicit `fallback: [...]` array. No scoring/ranking changes — pure registry addition.

---

## v0.12.182 — May 12, 2026

- **Restore the `clawrouter` CLI bin name as a deprecation alias.** v0.12.180 renamed the bin from `clawrouter` to `xclawrouter` (matching the new package name) but didn't keep a transitional alias, so anyone running `pm2 start clawrouter`, shell aliases, or following older onboarding docs broke on upgrade. `package.json` now ships both `xclawrouter` and `clawrouter` bin entries pointing at the same `./dist/cli.js`; invocations under the old name print `clawrouter is deprecated — use xclawrouter (alias removed in v0.13)` to stderr and then continue normally. Suppress the notice with `XCLAW_SUPPRESS_RENAME_NOTICE=1`. The alias will be removed in v0.13 — one release of deprecation runway, called out in the warning text.
- **`xclawrouter setup`: don't show users the internal enum on failure.** After `wallet verify` we re-detect; if the re-detection still isn't `kind: "ok"`, the failure message used to print the literal discriminant (e.g. `Login completed but status check failed: no-evm-address`). Added a `humanizeDetectionKind()` mapping so users see "no EVM address found — is this a Solana-only OKX account?" instead. Only used in the cmdSetup recovery path — `formatAgenticWalletStatus` already humanizes its lines.
- **Guard the post-setup wallet re-resolve.** `src/cli.ts:main()` auto-launches `cmdSetup` on a fresh interactive install, then re-calls `resolveOrGenerateWalletKey()`. If a transient TEE issue or stale onchainos session leaves the wallet still undetected after setup claims success, the re-resolve was throwing `OnchainOsRequiredError` straight through to `main().catch` where it surfaced as a generic `[XClawRouter] Fatal error: …` log. Now we catch the second throw specifically and print a targeted "Setup completed but the wallet still isn't detected — diagnose with `onchainos wallet status`" hint before exiting non-zero.
- **`ONCHAINOS_INSTALLER_URL` constant in `src/auth.ts`** — the curl-able OKX installer URL was duplicated between `src/cli.ts` (cmdSetup auto-install) and `scripts/reinstall.sh` (curl-one-liner path). Promoted to a shared export so the TS side has one source of truth; `reinstall.sh` keeps its bash variable (POSIX shell can't import TS), with a comment noting the two must stay in sync.
- **`logOnchainOsRequiredError(logger, err)` helper in `src/index.ts`** — the line-by-line `for (const line of err.message.split("\n")) api.logger.warn(line)` loop was duplicated at the two wallet-resolution sites (gateway-mode `startProxyInBackground` and the non-gateway-mode `register()` callback). One helper, same behaviour.

---

## v0.12.179 — May 12, 2026

- **The real reason v0.12.175-178 never reached users: install scripts pulled the wrong npm package.** This XClawRouter repo bundles `scripts/reinstall.sh`, `scripts/update.sh`, `scripts/update.ps1`, and `scripts/uninstall.sh` for OpenClaw plugin installation — and all four still pointed at `@blockrun/clawrouter` (a separate, unrelated project also published on npm) instead of `@blockrun/xclawrouter` (this project). Net effect: anyone running `bash reinstall.sh` got OpenClaw to fetch a totally different codebase from npm, so none of the previous releases' silent-fallback fixes actually shipped to users on the OpenClaw path. The user-visible symptom was the original bug — silent fallback to a local key with no Agentic Wallet messaging — even though `cli.ts` / `index.ts` had been fixed two days earlier.
- **`PLUGIN_DIR` migration**: scripts now install into `~/.openclaw/extensions/xclawrouter/` (matching `openclaw.plugin.json`'s `id: "xclawrouter"`). A new `LEGACY_PLUGIN_DIR = ~/.openclaw/extensions/clawrouter` constant is recognized so existing installs at the old path get moved aside (renamed to `clawrouter.legacy-<timestamp>`) before the new install lands — prevents OpenClaw from auto-loading both copies and emitting duplicate-plugin warnings.
- **Install / fetch / version-check operations** all switched to `@blockrun/xclawrouter`:
  - `openclaw plugins install @blockrun/clawrouter` → `@blockrun/xclawrouter` (reinstall.sh × 2, update.sh × 2)
  - `npm pack @blockrun/clawrouter@<v>` → `@blockrun/xclawrouter@<v>` (reinstall.sh, update.sh, update.ps1)
  - `npm view @blockrun/clawrouter@latest version` → `@blockrun/xclawrouter@latest` (reinstall.sh × 2, update.sh × 2, update.ps1)
  - Tarball glob `blockrun-clawrouter-*.tgz` → `blockrun-xclawrouter-*.tgz`
  - Post-install `npx @blockrun/clawrouter <cmd>` help text → `@blockrun/xclawrouter` (reinstall.sh × 4, update.sh × 4, update.ps1 × 1)
  - Hardcoded path `~/.openclaw/extensions/clawrouter/node_modules/viem/...` in update.sh's wallet-derivation step → updated to the new dir.
- **OpenClaw config-key migration**: `plugins.entries`, `plugins.installs`, and `plugins.allow` cleanup loops in all four scripts now recognize both new names (`xclawrouter`, `XClawRouter`, `@blockrun/xclawrouter`) and legacy names (`clawrouter`, `ClawRouter`, `@blockrun/clawrouter`). New entries push `xclawrouter`; old ones are removed during cleanup. Users migrating from a `@blockrun/clawrouter` install get cleaned up without manual intervention.
- **Stale-backup glob extended** across both old (`clawrouter.backup.*`, `clawrouter.legacy-*`) and new (`xclawrouter.backup.*`, `xclawrouter.legacy-*`) prefixes in both `extensions/` and `blockrun/` locations, so reinstalls clean up clutter from either generation.
- **`uninstall.sh` removes both install directories** (`~/.openclaw/extensions/xclawrouter` and the legacy `~/.openclaw/extensions/clawrouter`) so the uninstall is complete regardless of which name the user originally installed under.
- **Header banners and verb-tense logs updated** (`ClawRouter Update` → `XClawRouter Update`, etc.). Internal log filenames in `$TEMP` switched from `clawrouter-*.log` to `xclawrouter-*.log` so a partially-completed install on a freshly-migrated system doesn't leave files with the wrong name in the user's temp dir.
- **All four scripts pass `bash -n` syntax check.** No residual `openclaw plugins install @blockrun/clawrouter` / `npm view @blockrun/clawrouter@*` / `npm pack @blockrun/clawrouter@*` lines remain (grep'd to zero).

---

## v0.12.178 — May 12, 2026

- **Fix: the Agentic Wallet status block we added in v0.12.177 only fired on the standalone CLI path (`src/cli.ts`).** Users running XClawRouter as an OpenClaw plugin — which is the install path the documentation recommends — went straight through `src/index.ts`, whose two wallet-logging sites (gateway-mode `startProxyInBackground` and the non-gateway-mode `register` callback) destructured `{ address, source, email }` from the resolution and never read `onchainosDetection`. Net effect: every silent-fallback path you listed last week (onchainos installed but not logged in, binary missing, `wallet status` crashed, no EVM address available) was still silent on the OpenClaw path, just hidden one entry point further from view than the standalone CLI. Plugin users saw `Using saved wallet: 0x…` and nothing else, exactly the original bug.
- **`formatAgenticWalletStatus(detection): AgenticWalletStatusLine[]`** — refactored from `string[]` to `{ level: "info" | "warn"; text }[]` so callers using a structured logger (OpenClaw's `api.logger.info` / `.warn`) can route failure markers (⚠ not installed, ✗ not logged in) and neutral confirmations (✓ installed, → Run …) to the right severity, while stdout callers (the standalone CLI) just print every line. The lines themselves no longer carry the `[XClawRouter]` prefix — `src/cli.ts` prepends it when emitting through `console.log`, and `src/index.ts` lets OpenClaw's logger add its own plugin-name prefix. This means the block looks identical to users on both paths (same `✓`/`⚠`/`✗`/`→` markers, same copy, same severity routing) without one site or the other carrying double prefixes.
- **`emitAgenticWalletStatusViaLogger(logger, wallet)`** — small helper added to `src/index.ts` that calls `formatAgenticWalletStatus` and routes each line by `level` through `api.logger.info` / `.warn`. Honors `XCLAW_QUIET=1`. Invoked at both `index.ts` wallet-log sites (the gateway-mode path and the non-gateway-mode register block) immediately before the existing `Using ... wallet:` log, so the user reads "OKX Agentic Wallet not installed / not logged in / status check failed" _before_ learning which local fallback we picked.
- **Cleanup in the `generated` warning box.** The "Or install OKX onchainos to use your OKX wallet: <url>" lines inside the new-wallet-generated banner (in both `index.ts` sites) were redundant with the now-always-emitted status block above the banner, so they're removed. The banner's primary job — telling the user to back up their private key for the wallet that was just created — stays intact and unchanged.
- **Tests (`src/auth.okx.test.ts`)**. The 7 status-block tests updated to assert on the new `{ level, text }` shape: confirms install markers go to `info`, failure markers (⚠/✗) go to `warn`, advisory next-steps (→) go to `info`, embedded newlines are still forbidden, and the `[XClawRouter]` prefix is _no longer_ baked into the formatter's output (callers prefix). Full suite: 494 passing, 3 pre-existing skips.

---

## v0.12.177 — May 12, 2026

- **Replace the one-line Warn/Tip pair with a structured "Agentic Wallet status" block.** v0.12.175/.176 made the silent fallback non-silent — the CLI now told you when OKX detection failed and nudged you toward `onchainos login` — but two short, separated lines were still easy to miss in a noisy startup, and they never explicitly told the user "Agentic Wallet IS installed; you just need to log in." Replace both formatters with a single multi-line block emitted _before_ the `Using ... wallet:` line, so the install state and login state are unambiguous and act-on-able from a single glance.
- **`formatAgenticWalletStatus(detection): string[]`** — new exported pure helper in `src/auth.ts`, replaces `formatOnchainosWarning` and `formatOnchainosTip` (both deleted). Returns the literal lines to print for each detection kind:
  - `no-binary` →
    `[XClawRouter] ⚠ OKX Agentic Wallet not installed`
    `[XClawRouter]   → Download: https://web3.okx.com/onchainos`
    `[XClawRouter]   → After install, run: onchainos login`
  - `not-logged-in` →
    `[XClawRouter] ✓ OKX Agentic Wallet installed`
    `[XClawRouter] ✗ Login status: not logged in`
    `[XClawRouter]   → Run: onchainos login`
  - `status-error` →
    `[XClawRouter] ✓ OKX Agentic Wallet installed`
    `[XClawRouter] ✗ Login status: unknown — status check failed: <reason>`
  - `no-evm-address` →
    `[XClawRouter] ✓ OKX Agentic Wallet installed (logged in)`
    `[XClawRouter] ✗ No EVM address found (Solana-only account?)`
  - `addresses-error` →
    `[XClawRouter] ✓ OKX Agentic Wallet installed (logged in)`
    `[XClawRouter] ✗ Could not read wallet addresses: <reason>`
  - `ok` → empty array (the existing `Using OKX onchainos wallet:` log conveys ready-state; a status banner above it would be noise).
- **`ONCHAINOS_DOWNLOAD_URL` exported as a single constant** (`https://web3.okx.com/onchainos`) so the download link lives in one place and tests can pin to it rather than asserting a literal URL string.
- **CLI integration (`src/cli.ts`).** After `resolveOrGenerateWalletKey()`, emit each status line via `console.log` before the `Using ... wallet:` log. The block leads — so the user reads "Agentic Wallet not installed / not logged in" _first_, then sees which local fallback we landed on. `XCLAW_QUIET=1` suppresses the whole block. A trailing `[XClawRouter]   (set XCLAW_QUIET=1 to suppress this block)` line prints only when the block was actually emitted, so OKX users (where the block is empty) don't end up with a dangling suppression hint.
- **Removed**: `formatOnchainosWarning`, `formatOnchainosTip` from `src/auth.ts` and their callers in `src/cli.ts`. The two-formatter design was a stepping stone that got superseded after one release — kept the symbols cleanly out of the public surface rather than leaving them as deprecated shims.
- **Tests (`src/auth.okx.test.ts`).** The old 14 formatter tests are replaced by 7 status-block tests covering each detection kind: presence of `✓`/`⚠`/`✗` markers, the literal download URL in the no-binary block, the literal `onchainos login` command where applicable, the underlying error `reason` carried through into the `status-error` / `addresses-error` blocks, the Solana-only hint for `no-evm-address`, the `[XClawRouter]` prefix on every line, and the single-line-per-entry invariant. 502 tests passing (was 502; net zero — old formatter tests pruned, new status tests added).

---

## v0.12.176 — May 12, 2026

- **Fix: Agentic Wallet adoption hint only fired once, on the launch that generated a brand-new local key.** The `[XClawRouter] Tip: install OKX onchainos…` line was hard-coded inside the `else if (wallet.source === "generated")` branch in `src/cli.ts`, so users who skipped the first-launch prompt (i.e. virtually all of them) silently loaded their saved local key on every subsequent run with no Agentic Wallet guidance. That made the new-wallet code path the only re-touch point for adoption — once a user had a `wallet.key` on disk, XClawRouter never mentioned Agentic Wallet again. The dominant funnel leak for OKX onchainos in this CLI.
- **Lift the Tip into a general post-resolution emission.** Now fires on every launch where `wallet.source !== "okx"`, gated by `XCLAW_QUIET=1`. The copy branches on `wallet.onchainosDetection.kind` so the suggestion is right-fit for the user's actual state:
  - `no-binary` → `Tip: install OKX onchainos for Agentic Wallet — https://web3.okx.com/onchainos`
  - any other non-`ok` kind (binary is present but detection failed somewhere) → `Tip: run \`onchainos login\` to enable OKX Agentic Wallet`
  - `kind: "ok"` (already on OKX) → no Tip.
- **Suppression hint is discoverable inline.** Whenever the Tip emits, a second line — `[XClawRouter]      (set XCLAW_QUIET=1 to suppress)` — prints alongside so users who want to opt out can find the env var without searching docs.
- **`formatOnchainosTip(detection)` exported from `src/auth.ts`** as a pure helper paralleling `formatOnchainosWarning` from v0.12.175. Returns `undefined` for `ok` and for missing detection (e.g. the plugin-config wallet path that bypasses onchainos entirely — there's no inferred user intent to nudge there).
- **Tests.** 8 new cases in `src/auth.okx.test.ts` covering all 6 detection kinds, `undefined` detection input, and the single-line/greppable invariant. Full vitest suite: 502 passing, 3 pre-existing skips.

---

## v0.12.175 — May 12, 2026

- **Fix: `detectOnchainosWallet` collapsed every non-success outcome into `undefined`.** Five distinct failure modes — binary missing, not logged in, `wallet status` crashed, no EVM address available, `wallet addresses` crashed — were all indistinguishable to the caller, so the CLI silently fell back to a local key with only `Using saved wallet: 0x…` printed. Users who half-installed onchainos, forgot to log in, or hit a transient CLI error had no way to recover except by accident. v0.12.174 fixed one specific subcase (status omits `evmAddress` but `wallet addresses` has it); this release generalizes the same observability principle to the other four paths.
- **`detectOnchainosWallet` now returns a discriminated union** `OnchainOsDetectionResult` covering all five outcomes plus `ok`. `status-error` and `addresses-error` carry the underlying CLI error message as a `reason` field so the warning can name what actually went wrong instead of saying "something failed". The `try/catch` is split — status errors and addresses errors no longer get conflated.
- **`WalletResolution` gains an `onchainosDetection` field** so the CLI can render the warning regardless of which wallet source ultimately won. Plumbed through every non-`okx` branch in `resolveOrGenerateWalletKey`.
- **`formatOnchainosWarning(detection)` exported helper** — pure, single-line `[XClawRouter] Warn: …` per mode (returns `undefined` for `ok` and for `no-binary`, which v0.12.176's Tip flow owns to avoid double-messaging). Each warning is a single greppable line with the `[XClawRouter] Warn:` prefix so users can filter / log-search.
  - `not-logged-in` → `OKX onchainos detected but not logged in — run \`onchainos login\` to enable Agentic Wallet`
  - `status-error` → `OKX onchainos status check failed: <reason>. Using local wallet.`
  - `no-evm-address` → `OKX onchainos detected but no EVM address found (Solana-only account?). Using local wallet.`
  - `addresses-error` → `OKX onchainos addresses check failed: <reason>. Using local wallet.`
- **`XCLAW_QUIET=1` suppresses** both the warning and the install/login Tip from v0.12.176.
- **Wallet resolution flow is unchanged.** No warning is fatal — every path still falls back to the next wallet source. The only thing that changed is observability.
- **Tests.** Existing 7 detection cases in `src/auth.okx.test.ts` tightened to assert on `kind` (not just `undefined`). 7 new cases cover `formatOnchainosWarning` per variant, including the single-line/greppable invariant. Typecheck + lint clean; full vitest suite green.

---

## v0.12.174 — May 8, 2026

- **Fix: agentic wallet falsely fell back to a local key when `onchainos wallet status` omitted `evmAddress`.** Some onchainos builds return `{ data: { loggedIn: true, email: ... } }` from `wallet status` without an `evmAddress` field — the user is logged in, the wallet exists, the EVM address is just not surfaced through this command. `auth.ts::detectOnchainosWallet()` was treating "no evmAddress in status" as "no onchainos wallet" and silently generating / loading `~/.openclaw/blockrun/wallet.key` instead, sending x402 payments from a different address than the user's OKX agentic wallet. Now: when status reports `loggedIn=true` but no address, the adapter falls back to `onchainos wallet addresses` and pulls the Base/EVM address from there before deciding to use the agentic wallet path. Only if the addresses subcommand also has no EVM address (or the call fails) does the legacy local-key flow kick in.
- **`OnchainOsAdapter` gains an `addresses()` method** wrapping `onchainos wallet addresses` with tolerant parsing — accepts the chain entries as a bare string, an array of strings, or an array of objects with `address`/`evmAddress`/`publicAddress`/`value`/`addr` fields, and also accepts `base` as an alias for `evm` since older onchainos builds used the chain-name key. Returns `{ evm?, xlayer?, solana? }`. EVM/xlayer values must look like `0x` + 42 chars; otherwise dropped (matches the lenient `0x` check in `status()`).
- Tests cover the four shape variants (`string[]`, `object[]`, bare string, `base`-key alias), the malformed-address rejection, and the empty-data case. Auth tests cover the new fallback chain end-to-end: status-without-evmAddress → addresses → success; status-without-evmAddress → addresses-with-no-evm → undefined; status-without-evmAddress → addresses-CLI-crashes → undefined.

---

## v0.12.173 — May 3, 2026

- **DeepSeek V4 Pro added to REASONING fallbacks (auto + eco).** Backend shipped `deepseek/deepseek-v4-pro` (1.6T MoE / 49B active, 1M context — strongest open-weight reasoner; MMLU-Pro 87.5, GPQA 90.1, SWE-bench 80.6, LiveCodeBench 93.5) at **$0.50 in / $1.00 out per 1M under the 75% promo through 2026-05-31** (list $2.00/$4.00 after). Wired into `auto.tiers.REASONING.fallback` and `eco.REASONING.fallback`, after `deepseek-reasoner`. V4 Flash thinking (`deepseek-reasoner`, $0.20/$0.40) stays the cheaper primary; V4 Pro is the harder-task escape hatch.
- **DeepSeek chat/reasoner now V4 Flash semantics.** `deepseek/deepseek-chat` and `deepseek/deepseek-reasoner` (already in tier configs) had their upstream rerouted to V4 Flash non-thinking / thinking modes — repriced from $0.28/$0.42 to $0.20/$0.40 with 1M context (was 128K). No source change needed — pricing is fetched from `/v1/models` at runtime; tier-config comments updated to note the V4 Flash repricing.
- **`deepseek/deepseek-v4-pro` added to `top-models.json`** so the OnchainOS `/model` picker surfaces the new flagship.

---

## v0.12.172 — Apr 30, 2026

- **Fix `ConfigMutationConflictError` during `openclaw plugins install`.** OpenClaw's plugin manager hashes `~/.openclaw/openclaw.json` at the start of `plugins install` and asserts the file is byte-identical when it commits the install record. The plugin's `register()` hook was eagerly writing to that file (provider config, model allowlist, web-search provider, default routing) — the writes invalidated openclaw's hash baseline and the install commit blew up with `config changed since last load`, killing the whole install on machines where the blockrun provider didn't already exist. Plugin now defers its on-disk config persist when `argv` contains `plugins`; in-memory `api.config` is still populated so routing works for the running process, and the install script's existing post-install steps (allowlist population, baseUrl re-verification) plus the next gateway start finish writing the file. The same guard now wraps `deactivate()`'s config cleanup so `openclaw plugins uninstall` won't trip the same race.

---

## v0.12.171 — Apr 29, 2026

- **Three new free NVIDIA-hosted models added.** BlockRun refreshed the free catalog on 2026-04-29 with three additions, all wired into ClawRouter as `free/`-prefixed entries:
  - `free/deepseek-v4-pro` — 1.6T MoE / 49B active, 1M context, MMLU-Pro 87.5, GPQA 90.1, SWE-bench 80.6, LiveCodeBench 93.5. NIM ~150 tok/s on Blackwell. Strongest free reasoning model.
  - `free/deepseek-v4-flash` — 284B / 13B active MoE, 1M context, ~5x faster than v4-pro. Strong on chat/summarization (MMLU-Pro 86.2). Weaker factual recall (SimpleQA 34% vs Pro's 58%) — pick v4-pro for fact-heavy agentic loops.
  - `free/nemotron-3-nano-omni-30b-a3b-reasoning` — 31B / 3.2B active MoE, 256K context. First vision-capable free model in the catalog. Accepts text, images, video (up to 2min), audio (up to 1hr). ChartQA 90.3, DocVQA 95.6, MMMU 70.8.
- **`free/deepseek-v3.2` phased out** in favor of `free/deepseek-v4-pro` (strict-superset replacement: same family, larger context, higher benchmarks). Removed from `BLOCKRUN_MODELS`, `FREE_MODELS` set, `top-models.json` picker, README pricing table, and SKILL.md model list. Aliases kept and redirected: `nvidia/deepseek-v3.2`, `free/deepseek-v3.2`, and `deepseek-free` now all resolve to `free/deepseek-v4-pro` so existing pins continue to work and silently get the upgrade.
- **`gpt-oss-120b` / `gpt-oss-20b` deliberately kept as defaults** despite BlockRun's 2026-04-28 retirement (`available:false` server-side). Heavy user demand outweighs the source-of-truth alignment for these specific IDs — `free` / `nvidia` / `gpt-120b` / `gpt-20b` aliases all still resolve to `free/gpt-oss-120b` (or 20b), `FREE_MODEL` constant still points at `free/gpt-oss-120b`, and `ecoTiers.SIMPLE` primary stays unchanged. ClawRouter's existing fallback-chain logic handles any 400 ("Model not available") from BlockRun by trying the next chain entry, so failures degrade gracefully rather than break user workflows.
- **New shorthand aliases for the additions:** `deepseek-v4-pro`, `deepseek-v4-flash`, `v4-pro`, `v4-flash`, `nemotron-omni`, `nano-omni`, `vision-free` — chosen to mirror BlockRun's bare-name aliases at `route.ts:639-640` plus a `vision-free` discovery shortcut for the new vision-capable model.
- **`ecoTiers.SIMPLE` fallback chain extended** with the three new free models (mistral-small, deepseek-v4-flash, qwen3-next) inserted before the paid Gemini fallbacks, so eco-profile users get more all-free chain depth before paid models kick in. Primary is unchanged (`free/gpt-oss-120b`).
- **Provider routing safety note.** BlockRun's `NVIDIA_MODEL_MAP` in `src/lib/ai-providers.ts:2094-2111` does NOT have explicit entries for the 3 new models, but `callOpenAICompatible` falls through to the bare model name (`modelMap[k] || k`), so ClawRouter sending `nvidia/deepseek-v4-pro` reaches NVIDIA NIM as bare `deepseek-v4-pro` — which is what NIM expects. Documented in the BLOCKRUN_MODELS comment block in `src/models.ts`. If BlockRun later adds explicit map entries with different upstream names, this side needs no change.
- **Net free-model count: 8 → 10** (8 originals + 3 added - 1 phased out). README badge, tagline, "Quick Start" sections, and SKILL.md description all updated to reflect "10 free NVIDIA models". Pricing table in README adds three new rows in benchmark order.
- **Test fixtures.** `src/router/strategy.test.ts` `MODEL_PRICING` map gains entries for the 3 new free models. No assertion changes anywhere else — gpt-oss-120b stays the asserted default in `src/exclude-models.test.ts`, `src/models.test.ts`, `test/fallback.ts`, and `test/integration/exclude-models.test.ts`.

---

## v0.12.170 — Apr 29, 2026

- **Bare `kimi` / `moonshot` aliases now resolve to Kimi K2.6.** BlockRun hid Kimi K2.5 from its public model UI on 2026-04-28 (commit `bfbdedf`) and now features K2.6 as the Moonshot flagship. ClawRouter's local alias map followed the old direction and still pointed `kimi` and `moonshot` at K2.5, which created a quiet drift from the source-of-truth registry: agents asking for "kimi" got the previous-gen model while BlockRun's homepage advertised K2.6. The aliases now resolve to `moonshot/kimi-k2.6` and a new bare `kimi-k2` alias is added for the same target. Users who explicitly pinned `kimi-k2.5` continue to get K2.5 — the explicit pin is preserved as a cost-stability opt-in ($0.60/$3.00 vs K2.6's $0.95/$4.00). NVIDIA-hosted K2.5 (retired 2026-04-21) still redirects to `moonshot/kimi-k2.5`.
- **Routing tier primaries deliberately unchanged.** `autoTiers.MEDIUM` and `agenticTiers.MEDIUM` continue to anchor on `moonshot/kimi-k2.5`. Promoting them to K2.6 would silently raise per-call cost +58% on input / +33% on output for every default user — that's a separate decision tracked outside this release, ideally with measured retention/IQ data on K2.6 vs K2.5. `premiumTiers.SIMPLE` was already `moonshot/kimi-k2.6` and is unchanged. Net effect: behavior shift is opt-in via the `kimi` alias / `kimi-k2` shorthand, not forced through default routing.
- **Doc and test fixture refresh.** README's profile-overview table now shows `kimi-k2.6` in the PREMIUM column (matching `docs/routing-profiles.md` and `src/router/config.ts:1134`). `src/router/strategy.test.ts` gains a K2.6 pricing fixture so cost-calc tests stay honest if K2.6 ever appears in test scenarios. `src/proxy.models-endpoint.test.ts` now asserts both `kimi-k2.6` and `moonshot/kimi-k2.6` are discoverable through the `/models` endpoint. `test/fallback.ts`'s "Unknown model" example list leads with `moonshot/kimi-k2.6`.

---

## v0.12.169 — Apr 28, 2026

- **Synthesize structured `tool_calls` from XML/text formats some models emit in `content`.** Earlier tool-call hardening (v0.12.165, v0.12.166) handled the case where upstream returned a structured `tool_calls` array (or signaled `finish_reason: "tool_calls"`) and the model also leaked planning prose into `content`. This release closes a third gap where upstream returns _no_ structured tool calls at all and the model's actual tool invocations live as XML/text inside `content` — typical when a downstream client (OpenClaw is the visible offender) prompt-engineers tool instructions instead of sending a structured `tools[]` schema, so the model dutifully honors the prompt format and emits the call as text. Two formats observed in the wild are now recognized and converted to OpenAI-shaped `tool_calls`:
  - **OpenClaw-style** — `<tool_call>NAME<arg_key>K1</arg_key><arg_value>V1</arg_value>...<arg_key>Kn</arg_key><arg_value>Vn</arg_value></tool_call>`. Requires at least one `arg_key`/`arg_value` pair so prose like `<tool_call>name</tool_call>` in documentation does not mis-fire. Surfaced via a real ClawRouter→OpenClaw session where the agent emitted six identical `<tool_call>web_search<arg_key>...</arg_key>...` blocks in 60 seconds, none executed, then hallucinated "I need a Brave API key" as the failure explanation.
  - **Anthropic-style** — `<function_calls><invoke name="NAME"><parameter name="K">V</parameter>...</invoke></function_calls>`. Reproduction confirmed Moonshot Kimi K2.6 emits this format when given prompt-engineered tool instructions without a structured `tools[]` schema.
  - Values are best-effort coerced via `JSON.parse` so `<arg_value>5</arg_value>` becomes `5` (number) and `<arg_value>true</arg_value>` becomes `true` (boolean); strings that don't parse stay as strings. Synthesized IDs are OpenAI-shaped (`call_<base64url>`).
  - Wired into both response paths: the SSE conversion path (`src/proxy.ts:5081+`) and the non-streaming JSON path (`src/proxy.ts:5325+`). When extraction succeeds, `content` is blanked, `message.tool_calls` is populated, and `finish_reason` flips to `"tool_calls"` — matching exactly the shape downstream tool executors already handle from the v0.12.165/166 paths.
  - New module `src/textual-tool-calls.ts` plus `src/textual-tool-calls.test.ts` (13 unit tests) and four new integration tests in `src/proxy.tool-forwarding.test.ts` covering OpenClaw format / non-streaming, OpenClaw format / SSE, Anthropic format / non-streaming, and a negative test (plain prose passes through unchanged with `finish_reason: "stop"`).
- **`/model` picker allowlist now lives in `src/top-models.json`** (single source of truth, loaded by `src/top-models.ts`). Previously `injectModelsConfig()` in `src/index.ts` carried a literal array that drifted from the install scripts' `TOP_MODELS` (which carry their own copies in `scripts/reinstall.sh` + `scripts/update.sh`). The JSON file is the version anyone actually edits going forward; both runtime (`src/index.ts`) and the test suite (`src/top-models.test.ts`) read from it. The install scripts still carry their own embedded copies because they run before npm dependencies are resolved — but now there's one canonical list to copy from when adding a new model.
- **Alias adds.** `br-sonnet` → `anthropic/claude-sonnet-4.6` (matching the existing `br-` partner shorthand pattern), and `gpt5` now resolves to `openai/gpt-5.5` instead of `openai/gpt-5.4` (following v0.12.167's GPT-5.5 promotion as BlockRun's newest visible flagship).

---

## v0.12.168 — Apr 25, 2026

- **Propagate `openai/gpt-5.5` everywhere it should appear.** v0.12.167 added the model to `BLOCKRUN_MODELS`, the `gpt-5.5` alias, and the install-script `TOP_MODELS` allowlist — but every other place ClawRouter advertises a flagship still pointed at `gpt-5.4`. This release closes the gap so 5.5 is a first-class citizen across routing, the picker, marketing, and the OpenClaw skill page.
  - **`src/router/config.ts` — three fallback-chain insertions, no primary changes.** `openai/gpt-5.5` slots in immediately before `openai/gpt-5.4` in `auto.COMPLEX.fallback`, `premiumTiers.COMPLEX.fallback`, and `agenticTiers.COMPLEX.fallback`. Both stay reachable; 5.5 gets preference when the chain reaches OpenAI. Comments updated so 5.5 is "newest flagship — 1M+ ctx, native agent + computer use" and 5.4 is "previous flagship — benchmarked at 6,213ms, IQ 57". Tier primaries are unchanged: promoting 5.5 to a primary slot needs measured latency/IQ data, which we don't have yet — that's a separate decision tracked outside this release.
  - **`src/index.ts` — `/model` picker allowlist updated.** `src/index.ts` carries its own copy of `TOP_MODELS` (separate from the install scripts' identical-but-distinct list — both populate the OpenClaw allowlist depending on install path). Added `openai/gpt-5.5` and `anthropic/claude-opus-4.5` (also missed in v0.12.167's `BLOCKRUN_MODELS` add for opus-4.5), and replaced the now-deprecated `minimax/minimax-m2.5` with `minimax/minimax-m2.7` so the picker matches the deprecation we landed yesterday.
  - **`README.md` — Premium Models pricing table.** Added the `openai/gpt-5.5` row at $5.00/$30.00 per 1M tokens (~$0.0175 per 0.5K-in-0.5K-out request), 1M context, full feature set. Placed between `claude-opus-4.6` ($0.0150) and `o1` ($0.0375) so the table stays sorted by approximate $/request.
  - **`skills/clawrouter/SKILL.md` — model list line.** The "55+ models including..." line now leads `gpt-5.5, gpt-5.4, ...` and includes `claude-opus-4.5` alongside 4.7/4.6.
- **Files deliberately not touched:** `docs/smart-llm-router-14-dimension-classifier.md` and `docs/llm-router-benchmark-46-models-sub-1ms-routing.md` are frozen benchmark archives — adding 5.5 to a benchmark table without measured numbers would falsify the document. The `posts/*.md` marketing content is similarly point-in-time. Those will be refreshed if/when 5.5 gets benchmarked.

---

## v0.12.167 — Apr 24, 2026

- **Realign the model registry to BlockRun source-of-truth.** Audit found three drifts where ClawRouter's `BLOCKRUN_MODELS` table didn't match what `blockrun/src/lib/models.ts` actually exposes. The server is the source of truth for which models exist and what they cost; the proxy's local view should mirror that 1:1 so cost estimation, the `/model` picker, and routing tier selection all see the same world the server does.
  - **Add `openai/gpt-5.5`.** BlockRun's newest visible OpenAI flagship — first fully retrained base since GPT-4.5, 1M+ context, 128K output, native agent + computer use. Pricing $5/$30 per 1M tokens. Added to `BLOCKRUN_MODELS`, the `gpt-5.5` alias, and the `TOP_MODELS` allowlist in both install scripts. Routing tiers in `src/router/config.ts` continue to anchor on `gpt-5.4` because that's what's benchmarked; users can pin `5.5` explicitly. Routing change is a separate decision.
  - **Add `anthropic/claude-opus-4.5` as a distinct model.** Previously ClawRouter's `MODEL_ALIASES` silently rewrote `anthropic/claude-opus-4.5` to `4.7`, making 4.5 unreachable through ClawRouter even though BlockRun lists it as a separate visible model with its own pricing and 200K context (vs 4.6/4.7's 1M). Removed the alias, added 4.5 to `BLOCKRUN_MODELS` with its real 200K/32K shape, and added an `anthropic/claude-opus-4-5` (dashed) alias for the slug variant. Test in `src/models.test.ts` was codifying the old upgrade-to-4.7 behavior — flipped to assert the pin is preserved end-to-end.
  - **Mark `minimax/minimax-m2.5` deprecated → fallback `minimax/minimax-m2.7`.** BlockRun retired m2.5 entirely (only m2.7 is in their `MODELS` table). ClawRouter still listed both; m2.5 now flips to `deprecated: true` with the m2.7 fallback so existing pins keep working.
  - **`scripts/reinstall.sh` + `scripts/update.sh`:** drop `minimax/minimax-m2.5` from the `TOP_MODELS` picker allowlist (still reachable, just hidden from the picker) and add `openai/gpt-5.5` + `anthropic/claude-opus-4.5`.

---

## v0.12.166 — Apr 24, 2026

- **Tool-call planning prose suppressed even when `finish_reason` is the only signal (thanks @0xCheetah1, #162).** Follow-up to v0.12.165's #161 fix. Live Telegram/OpenClaw testing caught one more shape the planning-prose leak could wriggle through: some upstreams (Moonshot Kimi K2.6 again) mark a turn with `finish_reason: "tool_calls"` without exposing `message.tool_calls` / `delta.tool_calls` at the same inspection point. The #161 gate (`toolCalls.length > 0`) saw no array and let the prose through. The gate is now `endsWithToolCalls || toolCalls.length > 0` — applied consistently across the non-streaming JSON path and the SSE emission path, plus the finish-reason override in the SSE terminal chunk. Two new regression tests in `src/proxy.tool-forwarding.test.ts` — one per response shape — lock the behavior in: a response with `finish_reason: "tool_calls"` and no tool_calls array has its `content` blanked and the `tool_calls` finish_reason preserved. User-visible impact: fewer "I should look up X before replying" preambles sneaking into agent chat surfaces for turns that are supposed to be pure tool invocations.

---

## v0.12.165 — Apr 24, 2026

- **Tool-call planning prose no longer leaks to chat surfaces (thanks @0xCheetah1, #161).** Some OpenAI-compatible providers — Moonshot's Kimi K2.6 was the visible offender through OpenClaw Telegram — return `{ content: "The user wants the current time. I should call get_current_time with Chicago.", tool_calls: [...] }`. Tool execution only needs `tool_calls`; the `content` field is internal planning that the upstream should have hidden behind a `<think>` tag but didn't. ClawRouter now suppresses `content` whenever `tool_calls.length > 0`, in both the non-streaming JSON response path and the SSE-conversion path that clients like OpenClaw hit with `stream: true`. Tool execution is unaffected; only the user-visible planning prose goes away. Covered by two regression tests in `src/proxy.tool-forwarding.test.ts` (one per response shape).
- **Plugin restart loop killed.** `injectModelsConfig()` in `src/index.ts` writes ClawRouter-owned keys into `~/.openclaw/openclaw.json` on every plugin load. OpenClaw's config watcher has a catch-all rule — any change with no matching plugin-declared prefix triggers a full gateway restart — so `mcp.servers.blockrun` writes kept ping-ponging the gateway. The plugin definition now exposes `reload: { noopPrefixes: ["mcp.servers.blockrun"] }` (new optional field on `OpenClawPluginDefinition`) to tell OpenClaw's loader that ClawRouter self-manages that prefix. Silently ignored on OpenClaw runtimes that predate the `reload` field.
- **Dedup + response cache now isolate streaming and non-streaming callers.** Discovered while adding the SSE regression test for the tool-call fix: a `stream: true` request that followed an identical-body `stream: false` request was getting `content-type: application/json` instead of `text/event-stream`. Two compounding bugs. ClawRouter rewrites `parsed.stream = false` before the upstream call (BlockRun API doesn't support streaming), and both `RequestDeduplicator.hash(body)` and `ResponseCache.generateKey(body)` ran AFTER that rewrite — so a `stream:true` and `stream:false` request hashed identically. Worse, `response-cache.ts`'s `normalizeForCache` explicitly stripped `stream` from the key with the comment "we handle streaming separately" (it never did). Fix: (1) prefix both `dedupKey` and `cacheKey` in `src/proxy.ts` with the original `isStreaming` intent (`"sse:"` vs `"json:"`), so the two shapes never share a cache slot; (2) stop stripping `stream` in `normalizeForCache`. Latent bug — real-world impact was small because the exact scenario (identical body, different stream flag, within 30s/10min TTL) is rare in practice — but a correctness bug nonetheless. Regression test added (`isolates dedup cache between streaming and non-streaming requests with identical bodies`); the existing `response-cache.test.ts` expectation was inverted (it was codifying the broken behavior).

---

## v0.12.164 — Apr 23, 2026

- **Video generation switched to async submit + poll (tracks BlockRun server commit 654cd35).** The server-side `/v1/videos/generations` endpoint no longer blocks for the full 60–180s upstream generation — POST now returns `202 { id, poll_url }` in ~3–20s, and a separate GET on the `poll_url` (same x-payment header) returns `202` while the job is queued/in_progress and `200` with the final video on completion. Server settles only on the first completed poll, so upstream failure or caller disconnect = zero USDC charged. ClawRouter's proxy handler in `src/proxy.ts` now collapses this back into a single blocking POST for the client: submit upstream, poll the `poll_url` every 5s (initial 3s grace) up to a 5-min deadline, then backup + serve locally as before. Legacy sync-shaped server responses still work — the handler checks for `poll_url` before switching to the poll loop. Client-side timeouts bumped: `buildVideoGenerationProvider.timeoutMs` 200s → 330s; `/videogen` slash 200s → 330s; both sit above the 5-min internal poll deadline so the last `data[0].url` finishes streaming back. User-facing impact: same blocking POST as before, but Cloudflare's 100s edge timeout no longer kills long-running Seedance 2.0 jobs.

- **Image/video plumbing parity — four exposure surfaces now match the backend.** The BlockRun server has supported 8 image models (DALL-E 3, GPT Image 1, Nano Banana / Pro, Flux 1.1 Pro, Grok Imagine / Pro, CogView-4) and 4 video models (Grok Imagine, Seedance 1.5 Pro / 2.0 Fast / 2.0) since v0.12.162, but the ClawRouter client exposed them inconsistently:
  - **`buildImageGenerationProvider` in `src/index.ts` only advertised 4 image models.** OpenClaw's native image picker couldn't see Flux, Grok Imagine (×2), or CogView-4 — the only way to hit them was raw curl with an explicit `model` field. The `models` array now lists all 8; defaultModel switched from `openai/gpt-image-1` to `google/nano-banana` (cheapest general-purpose default); `capabilities.geometry.sizes` adds CogView-4's 512x512, 768x768, 768x1344, 1344x768, 1440x1440 sizes; `capabilities.edit.enabled` flipped to `true` so OpenClaw's edit UI surfaces gpt-image-1's `/v1/images/image2image` path.
  - **`MODEL_ALIASES` in `src/models.ts` had zero image/video shortcuts.** All 140+ aliases were LLM chat models. Added 17 new aliases so `resolveModelAlias("dalle")` → `openai/dall-e-3`, `"flux"` → `black-forest/flux-1.1-pro`, `"seedance"` → `bytedance/seedance-1.5-pro`, plus `banana`, `banana-pro`, `nano-banana-pro`, `gpt-image`, `flux-pro`, `grok-imagine` / `-pro`, `grok-video`, `cogview`, `seedance-1.5`, `seedance-2`, `seedance-2-fast`.
  - **`/imagegen` and `/videogen` slash commands now actually exist.** README documented `/imagegen a dog dancing on the beach` as if it worked, but no such command was ever registered — it was silent drift from the aspirational README. Both commands now register via `api.registerCommand`, accept `--model=<alias>`, `--size=WxH`, `--n=<int>`, `--duration=<5|8|10>` flags (parsed by a shared `parseGenArgs` helper), resolve aliases through `resolveModelAlias`, POST to the proxy's `/v1/images/generations` and `/v1/videos/generations` endpoints, and return inline markdown (`![image](http://localhost:8402/images/...)`) or video URLs. 402 responses surface as "top up with `/wallet`" hints; video timeout is 200s to cover upstream polling. `/img2img` remains README-only for now — will land in a follow-up.
  - **Partner framework now includes image/video as LLM-callable tools.** Added three new `PartnerServiceDefinition` entries in `src/partners/registry.ts` — `image_generation`, `image_edit`, `video_generation` — so the existing `buildPartnerTools` → `api.registerTool` pipeline surfaces them as `blockrun_image_generation`, `blockrun_image_edit`, `blockrun_video_generation` tools. Agents can now tool-call image/video from chat without the skill layer guessing at raw HTTP shapes.
- **Dropped the Twitter/X user-lookup partner.** We no longer run X data as a product surface. Removed `x_users_lookup` from `PARTNER_SERVICES`, deleted the `skills/x-api/` skill directory, and stripped `x|` from the `/v1/(?:x|partner|pm|...)/` paid-route regex in `src/proxy.ts` (so `/v1/x/*` no longer short-circuits to the partner proxy — it now falls through to the usual chat-completion path or 404s cleanly). Server-side `/v1/x/*` endpoints are still live at `blockrun.ai/api` for any existing integrations; only the client wiring is retired.
- **`/partners` + `clawrouter partners` CLI output compressed ~4×.** Previously 6 lines per service (name, full agent-facing description, tool name, method, pricing block, blank) × 17 services ≈ 100 lines of wall-of-text, which is what @vicky was calling out as "读不了" (unreadable). `PartnerServiceDefinition` gained two fields — `category` ("Prediction markets" / "Market data" / "Image & Video") and `shortDescription` (≤ 40 chars) — driving a new grouped, column-aligned one-liner per tool. The long `description` field stays intact for the LLM-facing JSON Schema (agents still see "Call this ONLY when..." guidance). Output is now ~25 lines, one screen.

---

## v0.12.163 — Apr 23, 2026

- **README leads with the free tier.** Post-v0.12.160 the product story changed — 8 NVIDIA models free forever, no wallet required to start — but the README still opened "fund your wallet" as step 2 of Quick Start and buried the free tier in a single line at the bottom. Rewrites so the free tier is the hook, not a footnote: hero tagline adds "8 models free, no crypto required. No signup. No API key. No credit card." plus a 🆓 shields.io badge; the "Why ClawRouter exists" list opens with "Starts at $0"; the comparison-vs-others table adds a "Free tier" row showing ClawRouter's "8 models, no signup" against OpenRouter's rate limits and LiteLLM/Martian/Portkey's "no"; Quick Start gets a "No wallet? 8 models work free out of the box" callout and reframes step 2 as optional; routing-profiles table adds `/model free` at 100% savings; the Costs section lists the current 8 free model IDs by name (was a stale 11-model list referencing the retired Nemotron Ultra / Mistral Large / Devstral). This release is README-only — code is identical to v0.12.162 — version bump exists so the updated marketing reaches the npmjs.com package page and the clawhub marketplace listing.

---

## v0.12.162 — Apr 23, 2026

- **ByteDance Seedance video models wired into the client.** BlockRun server has exposed three Seedance models since late April — `bytedance/seedance-1.5-pro` ($0.03/sec), `bytedance/seedance-2.0-fast` ($0.15/sec, ~60–80s gen time), and `bytedance/seedance-2.0` Pro ($0.30/sec) — all 720p, text-to-video + image-to-video, 5s default and up to 10s. The `/v1/videos/generations` proxy passthrough in `src/proxy.ts` already forwarded any `model` value untouched, so **actual USDC charges were always correct** (server dictates the amount in its 402 response and `payment-preauth.ts` caches the server-sent `PaymentRequired`, not a local estimate — charges never depended on ClawRouter's local pricing table). Three client-side gaps were fixed anyway:
  - **Usage telemetry was wrong for Seedance.** `estimateVideoCost` in `src/proxy.ts` only knew `xai/grok-imagine-video`, so every Seedance request logged `$0.42/clip` to `logUsage` regardless of what the user was actually billed — skewing `/usage` output, savings %, and journal cost fields. `VIDEO_PRICING` now carries all four models at real server rates.
  - **OpenClaw's native video UI only saw one model.** `buildVideoGenerationProvider` in `src/index.ts` advertised `models: ["xai/grok-imagine-video"]`, so users of the UI picker couldn't pick Seedance at all; the only path was raw curl with an explicit `model` field. The `models` array now lists all four, and provider capabilities widen to `maxDurationSeconds: 10` / `supportedDurationSeconds: [5, 8, 10]` to cover both vendors' ranges (server still validates per-model `maxDurationSeconds`, so invalid combos return a clean 400).
  - **README docs only mentioned Grok.** Video-generation section now lists all four models in the table, swaps the curl example to `bytedance/seedance-2.0-fast` (sweet-spot price/quality), and makes the upstream-polling note vendor-neutral instead of xAI-specific.
- **Docs: fixed proxy port in free-models guide.** Thanks to @Bortlesboat (#160) for catching `4402` → `8402` typos in `docs/11-free-ai-models-zero-cost-blockrun.md`. The rest of the repo, `src/config.ts` (`DEFAULT_PORT = 8402`), and all other docs have always said 8402; that one guide was sending new users at the wrong local port.

---

## v0.12.161 — Apr 22, 2026

- **De-Gemini the Anthropic-primary fallback chains.** When Anthropic hiccups (503s, capacity), Gemini's own "high demand" 503s correlate with the same events — agents fall back from Claude to Gemini together, both overloaded. Reordered `src/router/config.ts` fallback arrays in the two places Anthropic sits primary: `premiumTiers.COMPLEX` (claude-opus-4.7 primary) and `agenticTiers.COMPLEX` (claude-sonnet-4.6 primary). New order: in-family Anthropic hot swap (opus-4.6 / sonnet-4.6) → xAI Grok (independent infra, strong on complex + tool use) → Moonshot Kimi K2.6 / K2.5 (separate Moonshot infra) → OpenAI flagship (slow but reliable) → DeepSeek (cheap reliable) → `free/qwen3-coder-480b` (NVIDIA free ultimate backstop). Gemini removed entirely from both chains. Other Anthropic-primary tiers (`premiumTiers.REASONING`, `agenticTiers.REASONING`) already had no Gemini and were not touched.

---

## v0.12.160 — Apr 21, 2026

- **Free-tier catalog realigned with BlockRun server (13 → 8 NVIDIA free models).** BlockRun retired five NVIDIA free models on 2026-04-21 (`nemotron-ultra-253b`, `nemotron-3-super-120b`, `nemotron-super-49b`, `mistral-large-3-675b`, `devstral-2-123b`) and introduced two new ones benchmark-validated at 114–116 tok/s (`qwen3-next-80b-a3b-thinking` — fastest free reasoning; `mistral-small-4-119b` — fastest free chat). ClawRouter now exposes the same 8 visible free models: `gpt-oss-120b`, `gpt-oss-20b`, `deepseek-v3.2`, `qwen3-coder-480b`, `glm-4.7`, `llama-4-maverick`, `qwen3-next-80b-a3b-thinking`, `mistral-small-4-119b`. Retired IDs still resolve locally via `MODEL_ALIASES` redirects to successors (`free/nemotron-*` → `free/qwen3-next-80b-a3b-thinking`, `free/mistral-large-3-675b` → `free/mistral-small-4-119b`, `free/devstral-2-123b` → `free/qwen3-coder-480b`), matching server-side behavior so stale user configs keep working. Touched: `BLOCKRUN_MODELS` + `MODEL_ALIASES` in `src/models.ts`, `FREE_MODELS` set in `src/proxy.ts`, free-model list in `src/index.ts` picker, `MODEL_PRICING` fixture in `src/router/strategy.test.ts`, `scripts/update.sh` + `scripts/reinstall.sh` `TOP_MODELS` + slash-command help, README Budget Models pricing table + Free tier note, skills/clawrouter/SKILL.md description + Available Models section.
- **Kimi K2.5 routing inverted: Moonshot direct is now primary.** NVIDIA-hosted `nvidia/kimi-k2.5` was retired 2026-04-21 (slow throughput) and redirects server-side to `moonshot/kimi-k2.5`. ClawRouter mirrors this: `moonshot/kimi-k2.5` is the primary entry (no deprecation flag, full 16K output), `nvidia/kimi-k2.5` retained but marked `deprecated: true` with `fallbackModel: "moonshot/kimi-k2.5"`. Aliases `kimi` / `moonshot` / `kimi-k2.5` / `nvidia/kimi-k2.5` all resolve to `moonshot/kimi-k2.5`. Router tier configs in `src/router/config.ts` (auto + premium + agentic profiles, 7 occurrences) updated to point at the Moonshot variant.

---

## v0.12.159 — Apr 21, 2026

- **Market data tools** — BlockRun gateway now exposes realtime and historical market data; ClawRouter wires them into OpenClaw as 6 first-class agent tools so the model stops scraping finance sites. Paid ($0.001 via x402, same wallet as LLM calls): `blockrun_stock_price` and `blockrun_stock_history` across **12 global equity markets** (US, HK, JP, KR, UK, DE, FR, NL, IE, LU, CN, CA). Free (no x402 charge): `blockrun_stock_list` (ticker lookup / company-name search), `blockrun_crypto_price` (BTC-USD, ETH-USD, SOL-USD, …), `blockrun_fx_price` (EUR-USD, GBP-USD, JPY-USD, …), `blockrun_commodity_price` (XAU-USD gold, XAG-USD silver, XPT-USD platinum). Tool schemas advertise market codes, session hints (pre/post/on), and bar resolutions (1/5/15/60/240/D/W/M). Path routing extended: the partner-proxy whitelist in `src/proxy.ts` now matches `/v1/(?:x|partner|pm|exa|modal|stocks|usstock|crypto|fx|commodity)/`, routing all new paths through `proxyPaidApiRequest` (payFetch handles 402 when present, passes through 200 for free categories). Tool definitions added in `src/partners/registry.ts`; `skills/clawrouter/SKILL.md` gains a "Built-in Agent Tools" section listing market data + X intelligence + Polymarket alongside the LLM router.

---

## v0.12.158 — Apr 20, 2026

- **SKILL.md data-flow + key-storage transparency** — second-pass fix for the OpenClaw scanner on clawhub.ai. After v0.12.157 cleared the original scanner concerns (opaque credentials, implied multi-provider keys, no install artifact), a deeper rescan surfaced three new, more nuanced flags: (1) prompts go to blockrun.ai as a data-privacy risk not obvious from a "local router" framing, (2) wallet private-key storage location/encryption undocumented, (3) users may expect strictly-local routing. All three addressed: (a) description frontmatter and body lead reframed as "Hosted-gateway LLM router" + "This is not a local-inference tool" with explicit Ollama pointer for users who need local-only, (b) new **Data Flow** section with ASCII diagram + enumerated sent/not-sent lists + link to https://blockrun.ai/privacy, (c) new **Credentials & Local Key Storage** section documenting config file locations per OS (`~/.config/openclaw`, `~/Library/Application Support/openclaw`, `%APPDATA%\openclaw`), `0600` POSIX permissions, plaintext storage parity with other OpenClaw provider keys, encryption guidance (FileVault/LUKS/BitLocker or burner wallet), and a `src/wallet.ts` source pointer for key-derivation auditing, (d) new **Supply-Chain Integrity** section with `npm pack` verification instructions and tagged-release invariant from the release checklist.

---

## v0.12.157 — Apr 20, 2026

- **SKILL.md credential transparency** — rewrote `skills/clawrouter/SKILL.md` to clear the OpenClaw scanner's medium-confidence suspicious verdict on clawhub.ai. Frontmatter now declares `repository: https://github.com/BlockRunAI/ClawRouter`, `license: MIT`, and a structured `metadata.openclaw.install` array (`kind: node`, `package: @blockrun/clawrouter`, `bins: [clawrouter]`) so the registry entry has an auditable install artifact instead of a bare bash block. Body adds a **Credentials & Data Handling** section fully enumerating what `models.providers.blockrun` stores (`walletKey` / `solanaKey` — auto-generated locally, never transmitted; `gateway` / `routing` — non-sensitive), and explicitly states the plugin does not collect or forward third-party provider API keys (OpenAI/Anthropic/Google/DeepSeek/xAI/NVIDIA) — the blockrun.ai gateway owns those relationships and routes on the server side. Addresses the three scanner flags (opaque credential declaration, implied multi-provider credential collection, no install artifact for review) raised against v0.12.156 on https://clawhub.ai/1bcmax/clawrouter.

---

## v0.12.156 — Apr 20, 2026

- **Kimi K2.6 added** — Moonshot's new flagship (`moonshot/kimi-k2.6`, 256K context, vision + reasoning, $0.95 in / $4.00 out per 1M) registered in `BLOCKRUN_MODELS` with `kimi-k2.6` alias. Added to the curated `/model` picker list (`src/index.ts`, `scripts/update.sh`, `scripts/reinstall.sh`), the README pricing table, `docs/routing-profiles.md`, and the AI-agent-facing model catalog in `skills/clawrouter/SKILL.md`. Premium routing tier (`blockrun/premium`) now uses K2.6 as the SIMPLE primary and as a fallback in MEDIUM/COMPLEX, with `nvidia/kimi-k2.5` retained as the first fallback for reliability. The generic `kimi`/`moonshot` aliases still resolve to `nvidia/kimi-k2.5` (matches BlockRun server's `blockrun/kimi` stance); users opt in to K2.6 explicitly via `kimi-k2.6` or `blockrun/premium`.
- **GitHub restored as canonical source** — BlockRunAI GitHub org is back. `package.json` `repository.url`, README badges, CONTRIBUTING clone URL, `openclaw.security.json`, all docs (`anthropic-*`, `clawrouter-cuts-*`, `clawrouter-vs-openrouter`, `11-free-ai-models`, `llm-router-benchmark-*`, `smart-llm-router-14-dimension-classifier`, `subscription-failover`, `troubleshooting`), `skills/release/SKILL.md`, and the `sse-error-format` regression-test comment now point at `github.com/BlockRunAI/ClawRouter`. GitLab mirror (`gitlab.com/blockrunai/ClawRouter`) is kept as a secondary remote for redundancy but is no longer advertised. Metadata + docs only; no runtime/code changes.

---

## v0.12.155 — Apr 18, 2026

- **Docs: video generation endpoint** — README now documents `POST /v1/videos/generations` with `xai/grok-imagine-video` ($0.05/sec, 8s default). The proxy handler, cost estimator (`estimateVideoCost`), and local-file download path were already in place in `proxy.ts`; only the README was missing.
- **Docs: Grok Imagine image models** — README image table now includes `xai/grok-imagine-image` ($0.02) and `xai/grok-imagine-image-pro` ($0.07), already wired into the image pricing map.

---

## v0.12.153 — Apr 16, 2026

- **Claude Opus 4.7 flagship** — BlockRun API has promoted `anthropic/claude-opus-4.7` to flagship (1M context, 128K output, adaptive thinking; $5/$25 per 1M tokens). Added to `BLOCKRUN_MODELS`, now the primary for the `COMPLEX` routing tier across default/premium profiles and the new cost-savings `BASELINE_MODEL_ID`. Aliases: `opus`, `opus-4`, `anthropic/opus`, `anthropic/claude-opus-4`, and `anthropic/claude-opus-4.5` now resolve to 4.7. Explicit 4.6 pins (`opus-4.6`, `anthropic/claude-opus-4-6`) still route to 4.6, which the server keeps available. Opus 4.7 is also added to the curated `TOP_MODELS` picker list and `doctor` command. Opus 4.6 ClawRouter metadata updated to match server specs (1M/128K, was stale at 200K/32K).

---

## v0.12.152 — Apr 16, 2026

- **Repository URL fixed** — `package.json` `repository.url` now points at `gitlab.com/blockrunai/ClawRouter`. The previous value (`github.com/BlockRunAI/ClawRouter`) has been dead since the GitHub org was banned 2026-04-15. Metadata-only bump; no code changes.

---

## v0.12.151 — Apr 16, 2026

- **Stop bundling blockrun-mcp** — ClawRouter no longer auto-injects `mcp.servers.blockrun` into `~/.openclaw/openclaw.json`. The `npx -y @blockrun/mcp@latest` spawns were leaking shell-wrapper + node grandchildren processes on the host (see reports of 70+ orphaned processes accumulating). Removal of the injection call is matched by a one-shot migration that strips any previously managed `mcp.servers.blockrun` entry the next time the gateway starts. User-defined `blockrun` MCP entries are preserved. **Restart your gateway after upgrading** to free any already-leaked processes. Users who still want the MCP bridge can opt in manually: `openclaw mcp add blockrun npx -y @blockrun/mcp@latest`.

---

## v0.12.89 — Mar 30, 2026

- **Predexon tools registered** — 8 Predexon endpoints now registered as real OpenClaw tools (`blockrun_predexon_events`, `blockrun_predexon_leaderboard`, `blockrun_predexon_markets`, `blockrun_predexon_smart_money`, `blockrun_predexon_smart_activity`, `blockrun_predexon_wallet`, `blockrun_predexon_wallet_pnl`, `blockrun_predexon_matching_markets`). Agent will now call these directly instead of falling back to browser scraping.
- **Partner tools GET support** — `tools.ts` execute function now handles GET endpoints with query params and path param substitution (`:wallet`, `:condition_id`, etc.).

---

## v0.12.88 — Mar 30, 2026

- **Skill priority fix** — `predexon` and `x-api` skills now explicitly instruct the agent not to use browser/web_fetch for these data sources, ensuring the structured API is always used over scraping.

---

## v0.12.87 — Mar 30, 2026

- **Predexon skill** — New vendor skill ships with ClawRouter: 39 prediction market endpoints (Polymarket, Kalshi, dFlow, Binance, cross-market matching, wallet analytics, smart money). OpenClaw agents now auto-invoke this skill when users ask about prediction markets, market odds, or smart money positioning.
- **Partner proxy extended** — `/v1/pm/*` paths now route through ClawRouter's partner proxy (same as `/v1/x/*`), enabling automatic x402 payment for all Predexon endpoints via `localhost:8402`.

---

## v0.12.86 — Mar 29, 2026

### Fixed

- **Free model cost logging** — Usage stats incorrectly showed non-zero cost for free models (e.g. `free/gpt-oss-120b` showed $0.001 per request due to the `MIN_PAYMENT_USD` floor in `calculateModelCost`). Free models now log `cost: $0.00`and`savings: 100%`, accurately reflecting that no payment is made.

---

## v0.12.84 — Mar 26, 2026

### Fixed

- **`/doctor` checks correct chain balance** — Previously always checked Base (EVM), showing $0.00 for Solana-funded wallets. Now calls `resolvePaymentChain()` and uses `SolanaBalanceMonitor` when on Solana. Shows active chain label and hints to run `/wallet solana` if balance is empty on Base.
- **Strip thinking tokens from non-streaming responses** — Free models leaked `<think>...</think>` blocks in non-streaming responses. `stripThinkingTokens()` was only applied in the streaming path — now also runs on non-streaming JSON responses.
- **Preserve OpenClaw channels on install/update** — `reinstall.sh` and `update.sh` now backup `~/.openclaw/credentials/` before `openclaw plugins install` and always restore after, preventing WhatsApp/Telegram channel disappearance.

### Added

- **Blog section in README** — 6 blog posts linked from the repo, including "11 Free AI Models, Zero Cost".
- **BRCC ecosystem block** — Replaced SocialClaw with BRCC (BlockRun for Claude Code) in the README ecosystem section.
- **`blockrun.ai/brcc-install` short link** — Redirect for BRCC install script.

---

## v0.12.81 — Mar 25, 2026

### Added

- **11 free models** — GPT-OSS 20B/120B, Nemotron Ultra 253B, Nemotron Super 49B/120B, DeepSeek V3.2, Mistral Large 3, Qwen3 Coder 480B, Devstral 2 123B, GLM 4.7, Llama 4 Maverick. All free, no wallet balance needed.
- **`/model free` alias** — Points to nemotron-ultra-253b (strongest free model). All 11 free models individually selectable via `/model` picker.
- **New model aliases** — `nemotron`, `devstral`, `qwen-coder`, `maverick`, `deepseek-free`, `mistral-free`, `glm-free`, `llama-free`, and more (16 total).

### Fixed

- **Skills not found by OpenClaw agents** — Auto-copies bundled skills (imagegen, x-api, clawrouter) to `~/.openclaw/workspace/skills/` on plugin registration. Fixes `ENOENT` errors when agents invoke `/imagegen`.
- **Internal `release` skill excluded** — No longer installed to user workspaces.
- **Sync package-lock.json**

---

## v0.12.73 — Mar 24, 2026

### Fixed

- **Skills not found by OpenClaw agents** — Agents tried to read skill files (imagegen, x-api, etc.) from `~/.openclaw/workspace/skills/` but ClawRouter only bundled them inside the npm package. Now auto-copies all user-facing bundled skills into the workspace directory on plugin registration. Supports `OPENCLAW_PROFILE` for multi-profile setups. Only updates when content changes. Fixes `ENOENT: no such file or directory` errors when agents invoke `/imagegen`.
- **Internal `release` skill excluded** — The release checklist skill is for ClawRouter maintainers only and is no longer installed to user workspaces.
- **Sync package-lock.json** — Lock file was stuck at v0.12.69, now matches package.json.

---

## v0.12.70 — Mar 24, 2026

### Fixed

- **Plugin crash on string model config** — ClawRouter crashed during OpenClaw plugin registration with `TypeError: Cannot create property 'primary' on string 'blockrun/auto'`. This happened when `agents.defaults.model` in the OpenClaw config was a plain string (e.g. `"blockrun/auto"`) instead of the expected object `{ primary: "blockrun/auto" }`. Now auto-converts string/array/non-object model values to the correct object form.

---

## v0.12.67 — Mar 22, 2026

### Fixed

- **Config duplication on update** — `update.sh` and `reinstall.sh` accumulated stale `blockrun/*` model entries in `openclaw.json` on every update because only 2 hardcoded deprecated models were removed. Now performs a full reconciliation: removes any `blockrun/*` entries not in the current `TOP_MODELS` list before adding new ones. Non-blockrun entries are untouched.

---

## v0.12.30 — Mar 9, 2026

- **OpenClaw skills registration** — added `"skills": ["./skills"]` to `openclaw.plugin.json` so OpenClaw actually loads bundled skills (was missing, skills were never active)
- **imagegen skill** — new `skills/imagegen/SKILL.md`: teaches Claude to generate images via `POST /v1/images/generations`, model selection table (nano-banana, banana-pro, dall-e-3, flux), size options, example interactions
- **x-api skill** — new `skills/x-api/SKILL.md`: teaches Claude to look up X/Twitter user profiles via `POST /v1/x/users/lookup`, with pricing table, response schema, and example interactions

---

## v0.12.25 — Mar 8, 2026

- **Image generation docs** — new `docs/image-generation.md` with API reference, curl/TypeScript/Python/OpenAI SDK examples, model pricing table, and `/imagegen` command reference
- **Comprehensive docs refresh** — architecture updated for dual-chain (Base + Solana), configuration updated with all env vars (`CLAWROUTER_SOLANA_RPC_URL`, `CLAWROUTER_WORKER`), troubleshooting updated for USDC-on-Solana funding, CHANGELOG backfilled for v0.11.14–v0.12.24

---

## v0.12.24 — Mar 8, 2026

- **Preserve user-defined blockrun/\* allowlist entries** — `injectModelsConfig()` no longer removes user-added `blockrun/*` allowlist entries on gateway restarts

---

## v0.12.14 — Mar 6, 2026

- **`/chain` command** — persist payment chain selection (Base or Solana) across restarts via `/chain solana` or `/chain base`
- **Update nudge improved** — now shows `npx @blockrun/clawrouter@latest` instead of `curl | bash`
- **Zero balance cache fix** — funded wallets are detected immediately (zero balance never cached)
- **`wallet recover` command** — restore `wallet.key` from BIP-39 mnemonic on a new machine
- **Solana balance retry** — retries once on empty to handle flaky public RPC endpoints
- **Balance cache invalidated at startup** — prevents false free-model fallback after fresh install

---

## v0.12.13 — Mar 5, 2026

- **openai/ prefix routing fix** — virtual profiles (`blockrun/auto`, etc.) now handle `openai/` prefix injected by some clients
- **Body-read timeout increased** — 5-minute timeout for slow reasoning models prevents proxy hangs

---

## v0.12.11 — Mar 5, 2026

- **Server-side update nudge** — 429 responses from BlockRun now surface update hints when running an outdated ClawRouter version
- **Body-read timeout** — prevents proxy from hanging on stalled upstream streams
- **@solana/kit version fix** — pinned to `^5.0.0` to resolve cross-version signing bug causing `transaction_simulation_failed` (#74)
- **`/stats clear` command** — reset usage statistics
- **Gemini 3 models excluded from tool-heavy routing** (#73)
- **GPT-5.4 and GPT-5.4 Pro** — added to model catalog

---

## v0.12.5 — Mar 4, 2026

- **Force agentic tiers on tool presence** — requests with `tools` array always route to agentic-capable models

---

## v0.12.4 — Mar 4, 2026

- **Solana sweep fix** — correctly attaches signers to sweep transaction message (#70)

---

## v0.12.3 — Mar 4, 2026

- **Multi-account sweep** — correctly handles partial reads and JSONL resilience in sweep migration
- **SPL Token Program ID fix** — corrected in Solana sweep transaction

---

## v0.12.0 — Mar 3, 2026

### Solana USDC Payments

Full Solana chain support. Pay with **USDC on Solana** (not SOL) alongside Base (EVM).

- **SLIP-10 Ed25519 derivation** — Solana wallet uses BIP-44 path `m/44'/501'/0'/0'`, compatible with Phantom and other wallets (#69)
- **`SolanaBalanceMonitor`** — reads SPL Token USDC balance; `proxy.ts` selects EVM or Solana monitor based on active chain
- **Solana address shown in `/wallet`** — displays both EVM (`0x...`) and Solana (base58) addresses
- **Health endpoint** — returns Solana address alongside EVM address
- **Pre-auth cache skipped for Solana** — prevents double payment on Solana chain
- **Startup balance uses chain-aware monitor** — fixes EVM-only startup log when Solana is active
- **Chain-aware proxy reuse** — validates payment chain matches on EADDRINUSE path
- **`ethers` peer dep** — added for `@x402/evm` via SIWE compatibility

---

## v0.11.14 — Mar 2, 2026

- **Free model fallback notification** — notifies user when routing to `gpt-oss-120b` due to insufficient USDC balance

---

## v0.11.11 — Mar 2, 2026

- **Input token logging** — usage logs now include `inputTokens` from provider responses

## v0.11.10 — Mar 2, 2026

- **Gemini 3.x in allowlist** — replaced Gemini 2.5 with Gemini 3.1 Pro and Gemini 3 Flash Preview

## v0.11.9 — Mar 2, 2026

- **Top 16 model allowlist** — trimmed from 88 to 16 curated models in `/model` picker (4 routing profiles + 12 popular models)

## v0.11.8 — Mar 2, 2026

- **Populate model allowlist** — populate `agents.defaults.models` with BlockRun models so they appear in `/model` picker

## v0.11.7 — Mar 1, 2026

- **Auto-fix broken allowlist** — `injectModelsConfig()` detects and removes blockrun-only allowlist on every gateway start

## v0.11.6 — Mar 1, 2026

- **Allowlist cleanup in reinstall.sh** — detect and remove blockrun-only allowlist that hid all other models

## v0.11.5 — Mar 1, 2026

- **`clawrouter report` command** — daily/weekly/monthly usage reports via `npx @blockrun/clawrouter report`
- **`clawrouter doctor` command** — AI diagnostics for troubleshooting

## v0.11.4 — Mar 1, 2026

- **catbox.moe image hosting** — `/imagegen` uploads base64 data URIs to catbox.moe (replaces broken telegra.ph)

## v0.11.3 — Mar 1, 2026

- **Image upload for Telegram** — base64 data URIs from Google image models converted to hosted URLs

## v0.11.2 — Feb 28, 2026

- **Output raw image URL** — `/imagegen` returns plain URL instead of markdown syntax for Telegram compatibility

---

## v0.11.0 / v0.11.1 — Feb 28, 2026

### Three-Strike Escalation

Session-level repetition detection: 3 consecutive identical request hashes auto-escalate to the next tier (SIMPLE → MEDIUM → COMPLEX → REASONING). Fixes Kimi K2.5 agentic loop problem without manual model switching.

### `/imagegen` command

Generate images from chat. Calls BlockRun's image generation API with x402 micropayments.

```
/imagegen a cat wearing sunglasses
/imagegen --model dall-e-3 a futuristic city
/imagegen --model banana-pro --size 2048x2048 landscape
```

| Model                        | Shorthand     | Price                  |
| ---------------------------- | ------------- | ---------------------- |
| Google Nano Banana (default) | `nano-banana` | $0.05/image            |
| Google Nano Banana Pro       | `banana-pro`  | $0.10/image (up to 4K) |
| OpenAI DALL-E 3              | `dall-e-3`    | $0.04/image            |
| OpenAI GPT Image 1           | `gpt-image`   | $0.02/image            |
| Black Forest Flux 1.1 Pro    | `flux`        | $0.04/image            |

---

## v0.10.20 / v0.10.21 — Feb 27, 2026

- **Stop hijacking model picker** — removed allowlist injection that hid non-BlockRun models from `/model` picker
- **Silent fallback to free model** — insufficient funds now skips remaining paid models and jumps to the free tier instead of showing payment errors

---

## v0.10.19 — Feb 27, 2026

- **Anthropic array content extraction** — routing now handles `[{type:"text", text:"..."}]` content format (was extracting empty string)
- **Session startup bias fix** — never-downgrade logic: sessions can upgrade tiers but won't lock to the low-complexity startup message tier

---

## v0.10.18 — Feb 26, 2026

- **Session re-pins to fallback** — after provider failure, session updates to the actual model that responded instead of retrying the failing primary every turn

---

## v0.10.16 / v0.10.17 — Feb 26, 2026

- **`/debug` command** — type `/debug <prompt>` to see routing diagnostics (tier, model, scores, session state) with zero API cost
- **Tool-calling model filter** — requests with tool schemas skip incompatible models automatically
- **Session persistence enabled by default** — `deriveSessionId()` hashes first user message; model stays pinned 30 min without client headers
- **baselineCost fix** — hardcoded Opus 4.6 fallback pricing so savings metric always calculates correctly

---

## v0.10.12 – v0.10.15 — Feb 26, 2026

- **Tool call leaking fix** — removed `grok-code-fast-1` from all routing paths (was outputting tool invocations as plain text)
- **Systematic tool-calling guard** — `toolCalling` flag on models; incompatible models filtered from fallback chains
- **Async plugin fix** — `register()` made synchronous; OpenClaw was silently skipping initialization

---

## v0.10.9 — Feb 24, 2026

- **Agentic mode false trigger** — `agenticScore` now scores user prompt only, not system prompt. Coding assistant system prompts no longer force all requests to Sonnet.

---

## v0.10.8 — Feb 24, 2026

- **OpenClaw tool API contract** — fixed `inputSchema` → `parameters`, `execute(args)` → `execute(toolCallId, params)`, and return format

---

## v0.10.7 — Feb 24, 2026

- **Partner tool trigger reliability** — directive tool description so AI calls the tool instead of answering from memory
- **Baseline cost fix** — `BASELINE_MODEL_ID` corrected from `claude-opus-4-5` to `claude-opus-4.6`
- **Wallet corruption safety** — corrupted wallet files throw with recovery instructions instead of silently generating new wallet

---

## v0.10.5 — Feb 22, 2026

- **9-language router** — added ES, PT, KO, AR keywords across all 12 scoring dimensions (was 5 languages)

---

## v0.10.0 — Feb 21, 2026

- **Claude 4.6** — all Claude models updated to newest Sonnet 4.6 / Opus 4.6
- **7 new models** — total 41 (Gemini 3.1 Pro Preview, Gemini 2.5 Flash Lite, o1, o1-mini, gpt-4.1-nano, grok-2-vision)
- **5 pricing fixes** — 15-30% better routing from corrected model costs
- **67% cheaper ECO tier** — Flash Lite for MEDIUM/COMPLEX
