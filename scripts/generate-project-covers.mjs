import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const WIDTH = 1600;
const HEIGHT = 1200;
const OUTPUT_DIR = join(process.cwd(), "public", "images", "projects");

mkdirSync(OUTPUT_DIR, { recursive: true });

const covers = [
  {
    slug: "legal-audio-citation-engine",
    accent: "#c4582d",
    secondary: "#0f6b69",
    titleLines: ["Legal Audio", "Citation Engine"],
    subtitle: "Speech, speakers, retrieval, and citation anchors in one production pipeline.",
    chips: ["WhisperX", "PyAnnote", "FAISS"],
    leftLabel: "Pipeline",
    leftItems: ["deposition audio", "speaker diarization", "entity linking"],
    rightLabel: "Outputs",
    rightItems: ["searchable transcript", "citation anchors", "retrieval context"],
    stats: [
      ["2,000+", "hours processed"],
      ["420ms", "p95 retrieval"],
      ["99.9%", "uptime"],
    ],
    motif: "legalAudio",
  },
  {
    slug: "hybrid-plant-recommender",
    accent: "#0f6b69",
    secondary: "#b8954c",
    titleLines: ["Hybrid Plant", "Recommender"],
    subtitle: "Candidate retrieval and re-ranking tuned through features, experiments, and retention signals.",
    chips: ["XGBoost", "FastAPI", "Airflow"],
    leftLabel: "Signals",
    leftItems: ["climate", "soil profile", "user behavior"],
    rightLabel: "Decisions",
    rightItems: ["top-k ranking", "onboarding fit", "retention lift"],
    stats: [
      ["+15 pp", "top-3 hit rate"],
      ["+8.6%", "activation lift"],
      ["+4.7%", "retention lift"],
    ],
    motif: "plant",
  },
  {
    slug: "llm-inference-optimization",
    accent: "#b8954c",
    secondary: "#c4582d",
    titleLines: ["LLM Inference", "Optimization"],
    subtitle: "Quantization, batching, memory, and throughput measured on real serving hardware.",
    chips: ["PyTorch", "CUDA", "A100"],
    leftLabel: "Benchmarks",
    leftItems: ["quantization", "batch sweeps", "memory pressure"],
    rightLabel: "Serving",
    rightItems: ["throughput gain", "lower cloud cost", "latency envelopes"],
    stats: [
      ["400+", "configs tested"],
      ["2x", "throughput gain"],
      ["-49%", "projected cost"],
    ],
    motif: "inference",
  },
  {
    slug: "medical-multimodal-captioning",
    accent: "#8b5a3c",
    secondary: "#0f6b69",
    titleLines: ["Medical Multimodal", "Captioning"],
    subtitle: "Domain-specific image captioning with BLIP-2, LoRA, and memory-efficient tuning.",
    chips: ["BLIP-2", "LoRA", "CUDA"],
    leftLabel: "Inputs",
    leftItems: ["medical imagery", "paired reports", "single-gpu training"],
    rightLabel: "Outputs",
    rightItems: ["clinical captions", "higher CIDEr", "reproducible eval"],
    stats: [
      ["217k", "training images"],
      ["+18%", "CIDEr gain"],
      ["16GB", "single GPU"],
    ],
    motif: "medical",
  },
  {
    slug: "decoder-only-transformer-from-scratch",
    accent: "#7d5b41",
    secondary: "#b8954c",
    titleLines: ["Decoder-Only", "Transformer"],
    subtitle: "Masked attention, token flow, and generation logic built from the lowest useful level.",
    chips: ["PyTorch", "Attention", "Tokenization"],
    leftLabel: "Core blocks",
    leftItems: ["token embedding", "masked attention", "position encoding"],
    rightLabel: "Model flow",
    rightItems: ["next-token logits", "loss convergence", "text generation"],
    stats: [
      ["0", "high-level APIs"],
      ["GPT", "decoder style"],
      ["Stable", "training curve"],
    ],
    motif: "transformer",
  },
  {
    slug: "real-time-cv-interaction-dashboard",
    accent: "#125f5c",
    secondary: "#c4582d",
    titleLines: ["Real-Time CV", "Interaction Dashboard"],
    subtitle: "Webcam streaming, live overlays, and browser feedback in one low-latency loop.",
    chips: ["React", "WebSockets", "MediaPipe"],
    leftLabel: "Live stream",
    leftItems: ["browser capture", "jpeg transport", "socket pipeline"],
    rightLabel: "Interface",
    rightItems: ["hand landmarks", "overlay alignment", "interaction feedback"],
    stats: [
      ["10-15", "fps with overlays"],
      ["Live", "webcam pipeline"],
      ["JPEG", "compressed transport"],
    ],
    motif: "computerVision",
  },
  {
    slug: "idm-vton-v2",
    accent: "#c4582d",
    secondary: "#8b5a3c",
    titleLines: ["IDM-VTON", "V2"],
    subtitle: "Virtual try-on for Indian fashion using masking, warping, and diffusion-based rendering.",
    chips: ["Diffusers", "SDXL", "OpenCV"],
    leftLabel: "Inputs",
    leftItems: ["garment image", "person pose", "body parsing"],
    rightLabel: "Outputs",
    rightItems: ["realistic drape", "masked compositing", "batch inference"],
    stats: [
      ["Batch", "gpu inference"],
      ["Masked", "compositing flow"],
      ["SDXL", "diffusion core"],
    ],
    motif: "vton",
  },
  {
    slug: "dendritic-neural-networks",
    accent: "#b8954c",
    secondary: "#0f6b69",
    titleLines: ["Dendritic Neural", "Networks"],
    subtitle: "Branch-based capacity growth for stronger classification without heavy parameter expansion.",
    chips: ["PyTorch", "W&B", "CIFAR-10"],
    leftLabel: "Research loop",
    leftItems: ["baseline models", "branch insertion", "ablation tracking"],
    rightLabel: "Results",
    rightItems: ["post-plateau gains", "minimal params", "repeatable runs"],
    stats: [
      ["<2%", "extra parameters"],
      ["CIFAR-10", "benchmark"],
      ["Tracked", "ablations"],
    ],
    motif: "dendritic",
  },
  {
    slug: "vision-transformer-and-vlms",
    accent: "#0f6b69",
    secondary: "#b8954c",
    titleLines: ["Vision Transformer", "and VLMs"],
    subtitle: "Patch embeddings, contrastive alignment, and image-text modeling built from the inside out.",
    chips: ["ViT", "CLIP", "SigLIP"],
    leftLabel: "Image path",
    leftItems: ["patch extraction", "embedding blocks", "vision encoder"],
    rightLabel: "Text path",
    rightItems: ["token alignment", "contrastive loss", "retrieval quality"],
    stats: [
      ["91.2%", "cifar-10 top-1"],
      ["+3.8%", "alignment gain"],
      ["ViT", "from scratch"],
    ],
    motif: "vlm",
  },
  {
    slug: "predictive-credit-risk-engine",
    accent: "#8b5a3c",
    secondary: "#125f5c",
    titleLines: ["Predictive Credit", "Risk Engine"],
    subtitle: "Default prediction with interpretable signals, fairness checks, and decision-focused outputs.",
    chips: ["XGBoost", "SHAP", "SQL"],
    leftLabel: "Features",
    leftItems: ["loan history", "credit behavior", "engineered ratios"],
    rightLabel: "Decision layer",
    rightItems: ["risk score", "feature influence", "parity analysis"],
    stats: [
      ["0.92", "auc"],
      ["0.84", "f1 score"],
      ["-12%", "parity gap"],
    ],
    motif: "creditRisk",
  },
];

function escapeXml(value) {
  return value
    .replaceAll("&", "&amp;")
    .replaceAll("<", "&lt;")
    .replaceAll(">", "&gt;")
    .replaceAll('"', "&quot;")
    .replaceAll("'", "&apos;");
}

function alpha(hex, opacity) {
  const normalized = hex.replace("#", "");
  const value =
    normalized.length === 3
      ? normalized
          .split("")
          .map((char) => char + char)
          .join("")
      : normalized;

  const alphaHex = Math.round(Math.max(0, Math.min(1, opacity)) * 255)
    .toString(16)
    .padStart(2, "0");

  return `#${value}${alphaHex}`;
}

function titleBlock(spec) {
  return `
    <text x="126" y="142" fill="#18151280" font-family="Inter, Arial, sans-serif" font-size="22" letter-spacing="7">PROJECT VISUAL</text>
    ${spec.titleLines
      .map(
        (line, index) => `
          <text x="126" y="${230 + index * 86}" fill="#181512" font-family="Georgia, 'Times New Roman', serif" font-size="74">${escapeXml(line)}</text>
        `,
      )
      .join("")}
    <text x="126" y="426" fill="#181512a8" font-family="Inter, Arial, sans-serif" font-size="28">${escapeXml(
      spec.subtitle,
    )}</text>
  `;
}

function chipRow(spec) {
  return spec.chips
    .map((chip, index) => {
      const width = 132 + chip.length * 6;
      const x = 516 + index * 172;
      return `
        <g>
          <rect x="${x}" y="294" width="${width}" height="48" rx="24" fill="#ffffffb8" stroke="#18151214" />
          <text x="${x + 24}" y="324" fill="#181512b4" font-family="Inter, Arial, sans-serif" font-size="20" letter-spacing="3">${escapeXml(
            chip.toUpperCase(),
          )}</text>
        </g>
      `;
    })
    .join("");
}

function infoPanel(x, y, label, items, tint) {
  return `
    <g>
      <rect x="${x}" y="${y}" width="304" height="282" rx="34" fill="#ffffff90" stroke="${alpha(
        tint,
        0.18,
      )}" />
      <rect x="${x + 18}" y="${y + 18}" width="268" height="246" rx="26" fill="${alpha(
        tint,
        0.08,
      )}" stroke="#ffffff70" />
      <text x="${x + 30}" y="${y + 56}" fill="#1815128c" font-family="Inter, Arial, sans-serif" font-size="18" letter-spacing="5">${escapeXml(
        label.toUpperCase(),
      )}</text>
      ${items
        .map(
          (item, index) => `
            <g>
              <circle cx="${x + 42}" cy="${y + 104 + index * 56}" r="5" fill="${tint}" />
              <text x="${x + 62}" y="${y + 112 + index * 56}" fill="#181512d0" font-family="Inter, Arial, sans-serif" font-size="24">${escapeXml(
                item,
              )}</text>
            </g>
          `,
        )
        .join("")}
    </g>
  `;
}

function metricStrip(spec) {
  return spec.stats
    .map((stat, index) => {
      const x = 504 + index * 214;
      return `
        <g>
          <rect x="${x}" y="772" width="186" height="124" rx="28" fill="#ffffffcc" stroke="#18151212" />
          <text x="${x + 26}" y="828" fill="#181512" font-family="Inter, Arial, sans-serif" font-size="42">${escapeXml(
            stat[0],
          )}</text>
          <text x="${x + 26}" y="866" fill="#1815128a" font-family="Inter, Arial, sans-serif" font-size="18" letter-spacing="3">${escapeXml(
            stat[1].toUpperCase(),
          )}</text>
        </g>
      `;
    })
    .join("");
}

function sharedStage(spec) {
  return `
    <rect x="430" y="250" width="740" height="690" rx="48" fill="#ffffffe6" stroke="#18151212" />
    <rect x="460" y="280" width="680" height="430" rx="34" fill="${alpha(
      spec.accent,
      0.07,
    )}" stroke="#ffffff90" />
    <rect x="460" y="728" width="680" height="188" rx="34" fill="#ffffffa8" stroke="#18151210" />
    ${chipRow(spec)}
    ${metricStrip(spec)}
  `;
}

function legalAudio(spec) {
  return `
    <circle cx="800" cy="500" r="142" fill="${alpha(spec.accent, 0.12)}" />
    <circle cx="800" cy="500" r="210" fill="none" stroke="${alpha(spec.secondary, 0.14)}" stroke-width="2" />
    <path d="M560 520 C610 470 650 570 700 520 S790 470 840 520 S930 570 980 520 S1070 470 1120 520" fill="none" stroke="${spec.accent}" stroke-width="10" stroke-linecap="round" />
    <g fill="${spec.secondary}">
      <circle cx="640" cy="520" r="12" />
      <circle cx="810" cy="520" r="12" />
      <circle cx="980" cy="520" r="12" />
    </g>
    <rect x="880" y="368" width="180" height="220" rx="24" fill="#ffffffd6" stroke="${alpha(
      spec.secondary,
      0.18,
    )}" />
    <text x="916" y="430" fill="#181512b0" font-family="Inter, Arial, sans-serif" font-size="20" letter-spacing="4">CITATION</text>
    <path d="M916 468 H1022" stroke="${spec.accent}" stroke-width="8" stroke-linecap="round" />
    <path d="M916 502 H1038" stroke="#18151240" stroke-width="6" stroke-linecap="round" />
    <path d="M916 536 H1000" stroke="${spec.secondary}" stroke-width="6" stroke-linecap="round" />
    <text x="916" y="580" fill="#1815127a" font-family="Inter, Arial, sans-serif" font-size="22">Section 301.14</text>
    <path d="M740 520 L880 478" stroke="#18151230" stroke-width="3" stroke-dasharray="8 10" />
  `;
}

function plant(spec) {
  return `
    <circle cx="800" cy="504" r="160" fill="${alpha(spec.secondary, 0.14)}" />
    <path d="M804 366 C922 382 980 470 956 562 C932 646 842 700 756 678 C648 650 620 536 666 450 C706 376 764 350 804 366 Z" fill="${alpha(
      spec.accent,
      0.28,
    )}" stroke="${spec.accent}" stroke-width="5" />
    <path d="M800 400 C786 492 776 562 760 646" stroke="#ffffff" stroke-width="6" stroke-linecap="round" />
    <path d="M800 478 C844 452 890 430 928 406" stroke="#ffffff" stroke-width="4" stroke-linecap="round" />
    <path d="M784 542 C732 534 684 528 648 514" stroke="#ffffff" stroke-width="4" stroke-linecap="round" />
    <path d="M572 630 C652 560 730 548 802 560 C874 572 956 548 1040 468" fill="none" stroke="${spec.secondary}" stroke-width="6" stroke-dasharray="12 16" stroke-linecap="round" />
    <g>
      <rect x="570" y="392" width="118" height="74" rx="18" fill="#ffffffd8" stroke="${alpha(
        spec.secondary,
        0.18,
      )}" />
      <text x="602" y="436" fill="#181512a8" font-family="Inter, Arial, sans-serif" font-size="22">SOIL</text>
      <rect x="934" y="612" width="140" height="74" rx="18" fill="#ffffffd8" stroke="${alpha(
        spec.accent,
        0.18,
      )}" />
      <text x="964" y="656" fill="#181512a8" font-family="Inter, Arial, sans-serif" font-size="22">RANK +</text>
    </g>
  `;
}

function inference(spec) {
  return `
    <circle cx="800" cy="500" r="170" fill="${alpha(spec.accent, 0.16)}" />
    <g>
      <rect x="680" y="392" width="240" height="184" rx="28" fill="#112226" stroke="${alpha(
        spec.secondary,
        0.34,
      )}" />
      <rect x="710" y="426" width="180" height="24" rx="12" fill="${spec.accent}" />
      <rect x="710" y="468" width="148" height="20" rx="10" fill="${spec.secondary}" />
      <rect x="710" y="504" width="190" height="20" rx="10" fill="${alpha(spec.accent, 0.76)}" />
      <rect x="710" y="540" width="116" height="20" rx="10" fill="${alpha(spec.secondary, 0.72)}" />
    </g>
    <g>
      ${[0, 1, 2, 3, 4, 5]
        .map(
          (index) => `
            <circle cx="${592 + index * 36}" cy="${474 + (index % 2) * 38}" r="12" fill="${index % 2 === 0 ? spec.secondary : spec.accent}" />
          `,
        )
        .join("")}
      <path d="M620 492 H680" stroke="#18151238" stroke-width="4" stroke-dasharray="8 10" />
      <path d="M920 484 H1016" stroke="#18151238" stroke-width="4" stroke-dasharray="8 10" />
      ${[0, 1, 2, 3]
        .map(
          (index) => `
            <rect x="${1030 + index * 28}" y="${560 - index * 38}" width="18" height="${82 + index * 32}" rx="9" fill="${
              index % 2 === 0 ? spec.accent : spec.secondary
            }" />
          `,
        )
        .join("")}
    </g>
  `;
}

function medical(spec) {
  return `
    <circle cx="800" cy="500" r="168" fill="${alpha(spec.secondary, 0.12)}" />
    <rect x="578" y="382" width="220" height="248" rx="30" fill="#ffffffd8" stroke="${alpha(
      spec.secondary,
      0.18,
    )}" />
    <rect x="816" y="410" width="222" height="74" rx="20" fill="#ffffffd8" stroke="${alpha(
      spec.accent,
      0.18,
    )}" />
    <rect x="816" y="504" width="196" height="60" rx="18" fill="#ffffffcf" stroke="#18151212" />
    <rect x="816" y="580" width="168" height="54" rx="18" fill="#ffffffc4" stroke="#18151212" />
    <circle cx="688" cy="506" r="62" fill="${alpha(spec.accent, 0.18)}" />
    <path d="M688 464 V548 M646 506 H730" stroke="${spec.accent}" stroke-width="12" stroke-linecap="round" />
    <path d="M798 506 H816" stroke="#18151234" stroke-width="4" stroke-dasharray="8 10" />
    <text x="850" y="452" fill="#181512aa" font-family="Inter, Arial, sans-serif" font-size="24">CLINICAL CAPTION</text>
    <text x="852" y="544" fill="#18151286" font-family="Inter, Arial, sans-serif" font-size="22">finding alignment</text>
    <text x="852" y="614" fill="#18151272" font-family="Inter, Arial, sans-serif" font-size="20">LoRA + memory fit</text>
  `;
}

function transformer(spec) {
  return `
    <circle cx="800" cy="500" r="150" fill="${alpha(spec.accent, 0.12)}" />
    ${[0, 1, 2, 3]
      .map(
        (index) => `
          <rect x="${646 + index * 40}" y="${414 - index * 16}" width="268" height="72" rx="22" fill="${index % 2 === 0 ? alpha(
            spec.accent,
            0.18,
          ) : alpha(spec.secondary, 0.16)}" stroke="#ffffff88" />
        `,
      )
      .join("")}
    ${[0, 1, 2, 3, 4, 5]
      .map(
        (index) => `
          <circle cx="${596 + index * 74}" cy="626" r="24" fill="${index === 5 ? spec.accent : "#ffffffd8"}" stroke="#18151218" />
          <text x="${588 + index * 74}" y="634" fill="${index === 5 ? "#ffffff" : "#18151290"}" font-family="Inter, Arial, sans-serif" font-size="16">${
            index === 5 ? "t+1" : `t${index + 1}`
          }</text>
        `,
      )
      .join("")}
    <path d="M596 586 C640 534 672 510 724 486" stroke="#18151236" stroke-width="4" stroke-dasharray="8 10" />
    <path d="M670 586 C716 532 754 504 804 480" stroke="#18151236" stroke-width="4" stroke-dasharray="8 10" />
    <path d="M744 586 C792 532 836 504 886 480" stroke="#18151236" stroke-width="4" stroke-dasharray="8 10" />
    ${[0, 1, 2, 3]
      .map(
        (index) => `
          <rect x="${956 + index * 28}" y="${610 - index * 36}" width="16" height="${60 + index * 28}" rx="8" fill="${
            index % 2 === 0 ? spec.secondary : spec.accent
          }" />
        `,
      )
      .join("")}
  `;
}

function computerVision(spec) {
  return `
    <circle cx="800" cy="500" r="164" fill="${alpha(spec.secondary, 0.12)}" />
    <rect x="618" y="378" width="364" height="236" rx="28" fill="#112226" stroke="${alpha(
      spec.secondary,
      0.34,
    )}" />
    <rect x="654" y="412" width="292" height="168" rx="20" fill="${alpha(spec.secondary, 0.26)}" />
    ${[
      [722, 462],
      [756, 424],
      [790, 398],
      [832, 402],
      [862, 434],
      [874, 480],
      [856, 528],
      [814, 550],
      [764, 542],
      [730, 508],
    ]
      .map(
        ([x, y]) => `
          <circle cx="${x}" cy="${y}" r="8" fill="${spec.accent}" />
        `,
      )
      .join("")}
    <path d="M722 462 L756 424 L790 398 L832 402 L862 434 L874 480 L856 528 L814 550 L764 542 L730 508 Z" fill="none" stroke="#ffffffaa" stroke-width="4" />
    <rect x="1024" y="418" width="92" height="60" rx="18" fill="#ffffffd4" stroke="${alpha(
      spec.accent,
      0.18,
    )}" />
    <rect x="1024" y="498" width="116" height="72" rx="22" fill="#ffffffd4" stroke="${alpha(
      spec.secondary,
      0.18,
    )}" />
    <rect x="516" y="446" width="74" height="148" rx="22" fill="#ffffffd4" stroke="${alpha(
      spec.secondary,
      0.18,
    )}" />
    <path d="M590 520 H618" stroke="#18151236" stroke-width="4" stroke-dasharray="8 10" />
  `;
}

function vton(spec) {
  return `
    <circle cx="800" cy="500" r="164" fill="${alpha(spec.accent, 0.14)}" />
    <path d="M802 390 C858 390 900 426 902 480 C904 540 876 586 868 650 H736 C726 584 698 538 700 480 C702 426 746 390 802 390 Z" fill="#ffffffd8" stroke="${alpha(
      spec.secondary,
      0.2,
    )}" stroke-width="4" />
    <path d="M744 502 C784 482 824 470 860 478 C878 482 892 488 900 496" fill="none" stroke="${spec.accent}" stroke-width="8" stroke-linecap="round" />
    <path d="M722 566 C764 534 826 522 888 532" fill="none" stroke="${spec.secondary}" stroke-width="6" stroke-linecap="round" stroke-dasharray="10 12" />
    <rect x="560" y="410" width="114" height="208" rx="28" fill="#ffffffd6" stroke="${alpha(
      spec.accent,
      0.2,
    )}" />
    <path d="M596 448 C636 428 656 458 652 490 C648 524 620 560 592 584 C580 548 570 514 572 490 C574 468 582 454 596 448 Z" fill="${alpha(
      spec.accent,
      0.28,
    )}" stroke="${spec.accent}" stroke-width="4" />
    <path d="M930 454 C980 472 1032 520 1060 572" fill="none" stroke="${spec.secondary}" stroke-width="6" stroke-linecap="round" />
    <path d="M918 426 C978 440 1042 474 1096 528" fill="none" stroke="${alpha(
      spec.accent,
      0.8,
    )}" stroke-width="4" stroke-linecap="round" stroke-dasharray="8 10" />
  `;
}

function dendritic(spec) {
  return `
    <circle cx="800" cy="502" r="170" fill="${alpha(spec.secondary, 0.14)}" />
    ${[0, 1, 2, 3]
      .map(
        (row) => `
          ${[0, 1, 2, 3]
            .map(
              (col) => `
                <rect x="${600 + col * 70}" y="${394 + row * 70}" width="54" height="54" rx="14" fill="${
                  (row + col) % 2 === 0 ? alpha(spec.accent, 0.12) : alpha(spec.secondary, 0.12)
                }" />
              `,
            )
            .join("")}
        `,
      )
      .join("")}
    <path d="M800 650 C802 606 784 576 756 548 C726 518 706 490 706 452" stroke="${spec.accent}" stroke-width="6" stroke-linecap="round" />
    <path d="M800 650 C820 604 842 572 876 544 C910 516 930 484 934 438" stroke="${spec.secondary}" stroke-width="6" stroke-linecap="round" />
    <path d="M800 650 C792 598 798 554 824 518 C850 482 874 458 900 434" stroke="#18151242" stroke-width="5" stroke-linecap="round" />
    ${[
      [706, 452],
      [756, 548],
      [934, 438],
      [876, 544],
      [900, 434],
      [824, 518],
      [800, 650],
    ]
      .map(
        ([x, y], index) => `
          <circle cx="${x}" cy="${y}" r="${index === 6 ? 14 : 10}" fill="${
            index % 2 === 0 ? spec.accent : spec.secondary
          }" />
        `,
      )
      .join("")}
  `;
}

function vlm(spec) {
  return `
    <circle cx="800" cy="500" r="168" fill="${alpha(spec.secondary, 0.12)}" />
    ${[0, 1, 2, 3]
      .map(
        (row) => `
          ${[0, 1, 2, 3]
            .map(
              (col) => `
                <rect x="${574 + col * 52}" y="${404 + row * 52}" width="40" height="40" rx="10" fill="${
                  (row + col) % 2 === 0 ? alpha(spec.accent, 0.26) : alpha(spec.secondary, 0.22)
                }" />
              `,
            )
            .join("")}
        `,
      )
      .join("")}
    ${["IMAGE", "PATCH", "EMBED", "ALIGN"]
      .map(
        (token, index) => `
          <rect x="904" y="${410 + index * 62}" width="158" height="42" rx="21" fill="#ffffffd8" stroke="${alpha(
            spec.secondary,
            0.18,
          )}" />
          <text x="932" y="${438 + index * 62}" fill="#1815129c" font-family="Inter, Arial, sans-serif" font-size="18" letter-spacing="3">${token}</text>
        `,
      )
      .join("")}
    ${[0, 1, 2, 3]
      .map(
        (index) => `
          <path d="M782 ${424 + index * 52} C838 ${424 + index * 52}, 854 ${424 + index * 52}, 904 ${
            431 + index * 62
          }" fill="none" stroke="${index % 2 === 0 ? spec.accent : spec.secondary}" stroke-width="4" stroke-dasharray="8 10" />
        `,
      )
      .join("")}
  `;
}

function creditRisk(spec) {
  return `
    <circle cx="800" cy="500" r="168" fill="${alpha(spec.accent, 0.14)}" />
    <path d="M700 564 A118 118 0 0 1 900 564" fill="none" stroke="#18151218" stroke-width="20" stroke-linecap="round" />
    <path d="M700 564 A118 118 0 0 1 852 434" fill="none" stroke="${spec.secondary}" stroke-width="20" stroke-linecap="round" />
    <path d="M800 564 L868 466" stroke="${spec.accent}" stroke-width="8" stroke-linecap="round" />
    <circle cx="800" cy="564" r="18" fill="#ffffff" stroke="${alpha(spec.accent, 0.32)}" stroke-width="6" />
    <rect x="560" y="408" width="118" height="190" rx="24" fill="#ffffffd8" stroke="${alpha(
      spec.secondary,
      0.18,
    )}" />
    ${[0, 1, 2, 3]
      .map(
        (index) => `
          <rect x="590" y="${444 + index * 34}" width="${34 + index * 18}" height="14" rx="7" fill="${
            index % 2 === 0 ? spec.secondary : spec.accent
          }" />
          <rect x="590" y="${464 + index * 34}" width="58" height="6" rx="3" fill="#18151220" />
        `,
      )
      .join("")}
    ${[0, 1, 2, 3]
      .map(
        (index) => `
          <rect x="${944 + index * 32}" y="${588 - index * 42}" width="18" height="${62 + index * 34}" rx="9" fill="${
            index % 2 === 0 ? spec.accent : spec.secondary
          }" />
        `,
      )
      .join("")}
    <text x="744" y="530" fill="#181512a4" font-family="Inter, Arial, sans-serif" font-size="32">risk</text>
  `;
}

const motifMap = {
  legalAudio,
  plant,
  inference,
  medical,
  transformer,
  computerVision,
  vton,
  dendritic,
  vlm,
  creditRisk,
};

function buildSvg(spec) {
  const motif = motifMap[spec.motif](spec);

  return `<?xml version="1.0" encoding="UTF-8"?>
<svg width="${WIDTH}" height="${HEIGHT}" viewBox="0 0 ${WIDTH} ${HEIGHT}" fill="none" xmlns="http://www.w3.org/2000/svg">
  <defs>
    <linearGradient id="bg-${spec.slug}" x1="140" y1="100" x2="1460" y2="1080" gradientUnits="userSpaceOnUse">
      <stop stop-color="#F8F1E5" />
      <stop offset="0.56" stop-color="#FFF9F2" />
      <stop offset="1" stop-color="#F3EBDF" />
    </linearGradient>
    <radialGradient id="halo-a-${spec.slug}" cx="0" cy="0" r="1" gradientUnits="userSpaceOnUse" gradientTransform="translate(520 216) rotate(43) scale(748 650)">
      <stop stop-color="${alpha(spec.accent, 0.22)}" />
      <stop offset="1" stop-color="${alpha(spec.accent, 0)}" />
    </radialGradient>
    <radialGradient id="halo-b-${spec.slug}" cx="0" cy="0" r="1" gradientUnits="userSpaceOnUse" gradientTransform="translate(1184 920) rotate(141) scale(650 580)">
      <stop stop-color="${alpha(spec.secondary, 0.18)}" />
      <stop offset="1" stop-color="${alpha(spec.secondary, 0)}" />
    </radialGradient>
  </defs>
  <rect width="${WIDTH}" height="${HEIGHT}" fill="url(#bg-${spec.slug})" />
  <rect width="${WIDTH}" height="${HEIGHT}" fill="url(#halo-a-${spec.slug})" />
  <rect width="${WIDTH}" height="${HEIGHT}" fill="url(#halo-b-${spec.slug})" />
  <rect x="58" y="58" width="1484" height="1084" rx="58" fill="#FFFFFF84" stroke="#18151212" />
  <rect x="86" y="86" width="1428" height="1028" rx="42" fill="#FFFFFF60" stroke="#FFFFFFA0" />
  <path d="M120 182 H1480" stroke="#FFFFFF80" />
  <path d="M120 1016 H1480" stroke="#FFFFFF70" />
  ${titleBlock(spec)}
  ${infoPanel(118, 520, spec.leftLabel, spec.leftItems, spec.accent)}
  ${infoPanel(1178, 520, spec.rightLabel, spec.rightItems, spec.secondary)}
  ${sharedStage(spec)}
  ${motif}
</svg>
`;
}

for (const cover of covers) {
  const svg = buildSvg(cover);
  const filePath = join(OUTPUT_DIR, `${cover.slug}-cover.svg`);
  writeFileSync(filePath, svg);
}

console.log(`Generated ${covers.length} project covers in ${OUTPUT_DIR}`);
