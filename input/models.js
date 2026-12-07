/* Model catalogue — edit this file to add or fact-check entries.
 *
 * Field reference:
 *   id            : kebab-case identifier (matrix column key)
 *   name          : display name shown in headers and tooltips
 *   total         : total parameter count, in billions
 *   active        : active params per token (= total for dense models), in billions
 *   dense         : true for dense, false for MoE
 *   quantization  : weight quantization label, e.g. Q4_K_M, Q8_0, F16
 *   weightBytes   : bytes per weight after quantization (Q4 ≈ 0.5, Q8 ≈ 1)
 *   vram          : required VRAM in GB at listed quantization + TurboQuant KV cache
 *   computeNeed   : TFLOPS to prefill 32k tokens within 10 s
 *   bandwidthNeed : memory bandwidth GB/s for 30 t/s generation
 *   context       : maximum context length in tokens
 *   useCase       : short positioning string
 *   supersededBy  : optional id of the entry that replaces this one. Such entries
 *                   stay in the catalogue but are left out of the default
 *                   selection (first visit and the "Alle" button)
 *
 * Per-entry review fields:
 *   sources  : array of URLs/citations backing the numbers ([] until filled in)
 *   verified : ISO date "YYYY-MM-DD" when last cross-checked, else null
 *   notes    : array of free-text caveats
 *
 * Derivation hints (see README "Methodology"):
 *   vram          ≈ total * weightBytes * 1.20 (KV/cache headroom)
 *                   Exception: if the model keeps weights outside `total` in memory
 *                   (n-gram embeddings, MTP head) or the real GGUF size is known,
 *                   use GGUF file size * 1.20 and put the formula value in notes.
 *   computeNeed   = 2 * total * 32_000 / 10  (TFLOPS for 32k prefill in 10 s)
 *   bandwidthNeed = active * weightBytes * 30 (GB/s for 30 t/s)
 */

window.MODELS_CATALOGUE = [
  {
    id: 'ds-v4-pro',
    name: 'DeepSeek V4 Pro',
    total: 1600, active: 49, dense: false,
    quantization: 'Q4', weightBytes: 0.5,
    vram: 850, computeNeed: 10240, bandwidthNeed: 735,
    context: 1000000, useCase: 'High-End Reasoning',
    sources: [],
    verified: null,
    notes: []
  },
  {
    id: 'kimi-k26',
    name: 'Kimi K2.6',
    total: 1100, active: 32, dense: false,
    quantization: 'Q4', weightBytes: 0.5,
    vram: 640, computeNeed: 7040, bandwidthNeed: 480,
    context: 262144, useCase: 'SOTA Agentic Coding',
    sources: [],
    verified: null,
    notes: []
  },
  {
    id: 'glm-51-r',
    name: 'GLM 5.1 Reasoning',
    total: 754, active: 40, dense: false,
    quantization: 'Q4', weightBytes: 0.5,
    vram: 430, computeNeed: 4825, bandwidthNeed: 600,
    context: 200000, useCase: 'Long-Horizon Agent',
    sources: [],
    verified: null,
    notes: []
  },
  {
    id: 'glm-53-flash',
    name: 'GLM 5.3 Flash',
    total: 320, active: 18, dense: false,
    quantization: 'Q4', weightBytes: 0.5,
    vram: 217, computeNeed: 2048, bandwidthNeed: 270,
    context: 1048576, useCase: 'Agentic Coding (Large)',
    sources: ['https://huggingface.co/zai-org/GLM-5.3-Flash', 'https://lmstudio.ai/models'],
    verified: '2026-12-07',
    notes: [
      'Release 2026-08-25 · Lizenz MIT',
      'Terminal-Bench 2.1: 84,3 (Herstellerangabe)',
      'vram = Q4-GGUF-Größe (181–200 GB je nach Quant) × 1,2, unteres Ende angesetzt; Formel total × 0,5 × 1,2 ergäbe 192 GB',
      'Auf 192-GB-Geräten nur ≤ Q3 lauffähig',
      'Im LM-Studio-Katalog nur als „Cloud“ gelistet',
      'Kontext 1.048.576 laut max_position_embeddings in config.json'
    ]
  },
  {
    id: 'ds-v4-flash',
    name: 'DeepSeek V4 Flash',
    total: 284, active: 13, dense: false,
    quantization: 'Q4', weightBytes: 0.5,
    vram: 186, computeNeed: 1817, bandwidthNeed: 195,
    context: 1000000, useCase: 'Fast Agentic Reasoning',
    sources: ['https://huggingface.co/deepseek-ai/DeepSeek-V4-Flash-0731', 'https://lmstudio.ai/models'],
    verified: '2026-12-07',
    notes: [
      'Aktueller Checkpoint DeepSeek-V4-Flash-0731 (2026-07-31) · Lizenz MIT',
      'Terminal-Bench 2.1: 82,7 (Herstellerangabe)',
      'vram von 175 auf 186 GB angehoben: UD-Q4_K_XL-GGUF 155 GB × 1,2',
      'total/active (284B / 13B) und Kontext 1M unverändert bestätigt'
    ]
  },
  {
    id: 'qwen-36-235',
    name: 'Qwen 3.6 (235B)',
    total: 235, active: 22, dense: false,
    quantization: 'Q4', weightBytes: 0.5,
    vram: 150, computeNeed: 1504, bandwidthNeed: 330,
    context: 1000000, useCase: 'Heavy Coding',
    sources: [],
    verified: null,
    notes: []
  },
  {
    id: 'qwen-38-flash-next',
    name: 'Qwen 3.8 Flash Next (125B)',
    total: 125, active: 6, dense: false,
    quantization: 'Q4', weightBytes: 0.5,
    vram: 144, computeNeed: 800, bandwidthNeed: 90,
    context: 262144, useCase: 'Agentic Coding / Tool-Use',
    sources: ['https://huggingface.co/Qwen/Qwen3.8-Flash-Next', 'https://lmstudio.ai/models'],
    verified: '2026-12-07',
    notes: [
      'Release 2026-08-24 · Qwen Community License 1.0 (nicht Apache-2.0)',
      'SWE-bench Pro 62,5 · Toolathlon 73,5 (Herstellerangaben)',
      'total ohne 51B n-gram-Embedding und 4B MTP-Kopf; beide liegen aber im Speicher',
      'vram = Q4_K_M-GGUF 119,6 GB × 1,2; Formel total × 0,5 × 1,2 ergäbe nur 75 GB',
      'Kontext 262K nativ, bis 1M per YaRN',
      'Nicht im LM-Studio-Katalog, GGUF auf Hugging Face vorhanden'
    ]
  },
  {
    id: 'nemotron-35-super',
    name: 'Nemotron 3.5 Super VL (120B)',
    total: 120, active: 12, dense: false,
    quantization: 'Q4', weightBytes: 0.5,
    vram: 104, computeNeed: 768, bandwidthNeed: 180,
    context: 1000000, useCase: 'Multimodaler Agent (Hybrid Mamba)',
    sources: ['https://huggingface.co/nvidia/NVIDIA-Nemotron-3.5-Super-VL-120B-A12B-BF16', 'https://lmstudio.ai/models'],
    verified: '2026-12-07',
    notes: [
      'Release 2026-10-15 · Lizenz OpenMDW-1.1',
      'Hybrid Mamba-2 + MoE, Vision-Language',
      'SWE-bench Verified 71,1 · Terminal-Bench 2.1 60,7 (Herstellerangaben)',
      'vram = UD-Q4_K_XL-GGUF 86,9 GB × 1,2; die Mamba-Schichten brauchen keinen KV-Cache, der Zuschlag ist daher eher großzügig'
    ]
  },
  {
    id: 'laguna-s-21',
    name: 'Laguna S 2.1 (118B)',
    total: 118, active: 8, dense: false,
    quantization: 'Q4', weightBytes: 0.5,
    vram: 86, computeNeed: 755, bandwidthNeed: 120,
    context: 1000000, useCase: 'Agentic Coding (Mid-Size)',
    sources: ['https://huggingface.co/poolside/Laguna-S-2.1', 'https://lmstudio.ai/models'],
    verified: '2026-12-07',
    notes: [
      'Release 2026-07-13 · Lizenz OpenMDW-1.1',
      'Terminal-Bench 2.1 70,2 · SWE-bench Pro 59,4 (Herstellerangaben)',
      'vram = Q4_K_M-GGUF 71,8 GB × 1,2; Q8_0 = 125 GB'
    ]
  },
  {
    id: 'qwen-4-35',
    name: 'Qwen 4 (35B)',
    total: 35, active: 3, dense: false,
    quantization: 'Q4', weightBytes: 0.5,
    vram: 45, computeNeed: 224, bandwidthNeed: 45,
    context: 1048576, useCase: 'Effizienter Desktop-Agent',
    sources: ['https://huggingface.co/Qwen/Qwen4-35B-A3B', 'https://lmstudio.ai/models'],
    verified: '2026-12-07',
    notes: [
      'Release 2026-12-03 · Lizenz Apache-2.0 · löst Qwen 3.6 (35B) ab',
      'total ohne 20B n-gram-Embedding und 2B MTP-Kopf; beide liegen aber im Speicher',
      'vram = Q4_K_M-GGUF 37,3 GB × 1,2; Formel total × 0,5 × 1,2 ergäbe nur 21 GB. Q6_K = 53,3 GB',
      'Kontext 1.048.576 laut max_position_embeddings in config.json',
      'MTP (Multi-Token-Prediction) kann die reale Generierungsrate über den Bandbreiten-Schätzwert heben'
    ]
  },
  {
    id: 'qwen-36-35',
    name: 'Qwen 3.6 (35B)',
    total: 35, active: 3.6, dense: false,
    quantization: 'Q4', weightBytes: 0.5,
    vram: 26, computeNeed: 224, bandwidthNeed: 54,
    context: 262144, useCase: 'Effizienter Desktop-Agent',
    supersededBy: 'qwen-4-35',
    sources: [],
    verified: null,
    notes: ['Überholt durch Qwen 4 (35B) (Qwen4-35B-A3B, 2026-12-03)']
  },
  {
    id: 'glm-47-flash',
    name: 'GLM 4.7 Flash',
    total: 30, active: 3, dense: false,
    quantization: 'Q4', weightBytes: 0.5,
    vram: 22, computeNeed: 192, bandwidthNeed: 45,
    context: 200000, useCase: 'Local Coding Assistant',
    supersededBy: 'qwen-4-35',
    sources: [],
    verified: null,
    notes: ['In der ~30B-Klasse überholt durch Qwen 4 (35B) und Inkling 2 Mini; der GLM-Flash-Nachfolger GLM 5.3 Flash (320B / 18B) spielt in einer anderen Größenklasse']
  },
  {
    id: 'gemma-4',
    name: 'Gemma 4 (31B)',
    total: 31, active: 31, dense: true,
    quantization: 'Q4', weightBytes: 0.5,
    vram: 24, computeNeed: 198, bandwidthNeed: 465,
    context: 256000, useCase: 'Qualität / Research',
    sources: [],
    verified: null,
    notes: []
  },
  {
    id: 'qwen-38-27',
    name: 'Qwen 3.8 (27B)',
    total: 27, active: 27, dense: true,
    quantization: 'Q4', weightBytes: 0.5,
    vram: 21, computeNeed: 173, bandwidthNeed: 405,
    context: 262144, useCase: 'SOTA Coding (Dense)',
    sources: ['https://huggingface.co/Qwen/Qwen3.8-27B', 'https://lmstudio.ai/models'],
    verified: '2026-12-07',
    notes: [
      'Release 2026-08-05 · Lizenz Apache-2.0 · löst Qwen 3.6 (27B) ab',
      'Meistgeladenes Modell auf Hugging Face (4,3 Mio. Downloads/Monat)',
      'Terminal-Bench 2.1 73,0 · SWE-bench Pro 61,7 (Herstellerangaben)',
      'vram geschätzt: Q4_K_M-Größe aus Q6_K (23,9 GB) × 4,85/6,56 ≈ 17,7 GB, × 1,2 ≈ 21 GB',
      'Kontext 262K nativ, bis 1M per YaRN'
    ]
  },
  {
    id: 'qwen-36-27',
    name: 'Qwen 3.6 (27B)',
    total: 27, active: 27, dense: true,
    quantization: 'Q4', weightBytes: 0.5,
    vram: 20, computeNeed: 172, bandwidthNeed: 405,
    context: 262144, useCase: 'SOTA Coding (Dense)',
    supersededBy: 'qwen-38-27',
    sources: [],
    verified: null,
    notes: ['Überholt durch Qwen 3.8 (27B) (2026-08-05)']
  },
  {
    id: 'inkling-2-mini',
    name: 'Inkling 2 Mini',
    total: 26.4, active: 3.4, dense: false,
    quantization: 'Q4', weightBytes: 0.5,
    vram: 22, computeNeed: 169, bandwidthNeed: 51,
    context: 1000000, useCase: 'Agentic Coding (Kompakt)',
    sources: ['https://huggingface.co/thinkingmachines/Inkling-2-Mini', 'https://lmstudio.ai/models'],
    verified: '2026-12-07',
    notes: [
      'Release 2026-11-20 · Lizenz Apache-2.0',
      'SWE-bench Verified 79,2 · Terminal-Bench 2.1 71,6 (Herstellerangaben)',
      'Looped MoE: Schichten laufen mehrfach. Ob die 3,4B aktiv die Schleifen einrechnen, ist unklar; Bandbreiten- und Compute-Bedarf können daher unterschätzt sein',
      'Model-Card warnt vor Reasoning-Loops und destruktiven Dateiaktionen; nur in Sandbox einsetzen',
      'vram geschätzt: Q4_K_M-Größe aus Q6_K (24,7 GB) × 4,85/6,56 ≈ 18,3 GB, × 1,2 ≈ 22 GB'
    ]
  }
];
