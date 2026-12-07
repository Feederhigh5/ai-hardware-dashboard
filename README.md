# KI-Hosting · Hardware-Dashboard 2026

Interactive dark-mode dashboard for evaluating AI hardware against modern large language models. Visualizes VRAM requirements, inference throughput, and Total Cost of Ownership for a catalogue of hardware systems and open-weight AI models, kept in [`input/hardware.js`](input/hardware.js) and [`input/models.js`](input/models.js).

<a href="https://run-ai.schindel.dev">
  <img src="preview.png" alt="Dashboard preview" width="600">
</a>

## What it does

Four live sliders (electricity price, hours/day, load factor, TCO horizon) control every computed value in real time across five sections:

| Section | Description |
|---------|-------------|
| **01 · Kompatibilitäts-Matrix** | Hardware × model grid — each cell shows token generation rate and 32k prefill time, color-coded Ideal / Brauchbar / Zu langsam / OOM. Click any cell for a 3-column bottleneck detail panel. |
| **02 · Design-Space** | Log-log SVG scatter of VRAM vs. memory bandwidth. Hardware zone rectangles show the achievable solution space; model bubbles are sized by compute need. |
| **03 · TCO Analysis** | Stacked bar chart (CAPEX + electricity over the chosen horizon) with residual-value markers and a sortable ranking table. |
| **04 · Hardware-Profile** | One spec card per selected system, with a model-coverage strip (one pip per selected model). |
| **05 · Methodik** | Formula reference for VRAM, prefill compute, throughput, electricity cost, and net TCO. |

## Catalogue

Hardware and models are listed in [`input/hardware.js`](input/hardware.js)
and [`input/models.js`](input/models.js); the page shows what is currently
there, so this README does not repeat the list. Each entry carries its
sources, the date it was last checked and caveats in `notes`.

The dashboard ships with a **Model Catalogue** panel: search across the
catalogue, multi-select which models drive the matrix/scatter/cards on
the fly, and import additional models live from the OpenRouter
`/api/v1/models` endpoint. Selection persists across reloads via
`localStorage`.

## Adding or fact-checking entries

Hardware specs live in [`input/hardware.js`](input/hardware.js); model
specs in [`input/models.js`](input/models.js). Each entry has three review
fields:

- `sources`: array of URLs/citations backing the numbers
- `verified`: ISO date (`"2026-05-10"`) when last cross-checked, else `null`
- `notes`: free-text caveats (e.g. unit conversions)

To add a new entry, append an object with the same keys as existing
ones and reload the page — no build step.

### Selection across visits

The catalogue panels remember which models and systems are selected
(`localStorage` keys `aiHwDash.selectedModelIds.v1` and
`aiHwDash.selectedHwIds.v1`). Alongside, the page stores which catalogue IDs
the browser has already seen (`aiHwDash.knownModelIds.v1`,
`aiHwDash.knownHardwareIds.v1`). On the next load:

- entries added to the catalogue since the last visit are selected
  automatically;
- entries the visitor deselected stay deselected;
- IDs no longer in the catalogue drop out of the stored selection
  (the visitor's own imported models are kept).

Models with a `supersededBy` field (the id of their successor) stay in the
catalogue, marked „ersetzt durch …“, but are not part of the default
selection: a first visit and the „Alle“ button leave them out, and they are
never selected automatically. Returning visitors keep them if they had them
selected; tick them to compare old against new.

Browsers that stored a selection before the known-ID keys existed are
treated as having seen the catalogue of commit `8810bd9`
(`LEGACY_KNOWN_*_IDS` in `index.html`); everything added after it counts
as new for them.

### Importing from OpenRouter

The "+ OpenRouter" button in the Modell-Katalog panel fetches the live
list of models from `https://openrouter.ai/api/v1/models`. OpenRouter
exposes `id`, `name`, `context_length`, and a description, but **not**
parameter counts, VRAM, compute or bandwidth requirements — so imported
entries land with empty math fields and an inline editor where you can
fill in `total` / `active` (in billions). Once filled, the matrix
populates using the formulas in the Methodology section below.

The fetch needs a same-origin or CORS-allowed context: import works
when serving via Docker or `python3 -m http.server`, but is blocked by
the browser when opening `index.html` over `file://`.

## Tech stack

- **React 18.3.1** + **Babel 7.29.0** via CDN (integrity-hashed) — no build step
- Single self-contained `index.html` — all JS inlined, works as `file://` or served over HTTP
- IBM Plex Sans + IBM Plex Mono (Google Fonts)

## Run with Docker

```bash
docker build -t ki-dashboard .
docker run -p 8080:80 ki-dashboard
# Open http://localhost:8080
```

## Run locally (no install)

```bash
python3 -m http.server 8080
# Open http://localhost:8080
```

Or just open `index.html` directly in a browser — all resources are either inlined or loaded from CDN.

## Methodology

| Metric | Formula |
|--------|---------|
| VRAM | `Total Params × 0.5 GB (Q4) × 1.2` (headroom for KV cache, TurboQuant) |
| Prefill (32k tokens) | `2 × Total Params × 32 000 / target_seconds` |
| Throughput | `Active Params × 0.5 B (Q4) × target_TPS` |
| Monthly electricity | `P_KI × h/day × 30 / 1000 × €/kWh` |
| Net TCO | `CAPEX + Electricity − Residual value` |

VRAM exception: some models keep weights outside the `total` parameter
count in memory, such as n-gram embedding tables or a multi-token-prediction
(MTP) head (e.g. Qwen 4 35B, Qwen 3.8 Flash Next). For those, and generally
where the real GGUF file size is known, `vram` is the GGUF file size at the
listed quantization × 1.2. Each such entry states the plain formula value in
its `notes`. Compute and bandwidth needs always follow the formulas, using
`total` and `active`.

Status thresholds: **Ideal** ≥ 30 t/s + prefill ≤ 10 s · **Brauchbar** ≥ 15 t/s · **Zu langsam** < 15 t/s · **OOM** insufficient VRAM.

---

*Sources: AMD, Apple, NVIDIA, Skywork, TechPowerUp · Q4 2026*
