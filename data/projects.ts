import type { Project } from "@/types/content";

export const projects: Project[] = [
  {
    slug: "legal-audio-citation-engine",
    title: "Legal Audio Citation Engine",
    tagline: "A production speech-to-citation pipeline for long-form legal audio.",
    description:
      "An end-to-end ML and backend system that turns deposition audio into searchable, citation-linked context using transcription, diarization, retrieval, and LLM-driven entity extraction.",
    year: "2025",
    roles: ["ML Engineering", "RAG Systems", "Backend APIs"],
    stack: ["Python", "WhisperX", "PyAnnote", "FAISS", "FastAPI", "Kubernetes"],
    metrics: [
      { value: "2,000+", label: "hours of audio processed" },
      { value: "420ms", label: "p95 retrieval latency" },
      { value: "-49%", label: "projected cloud cost" },
    ],
    coverImage: "/images/projects/legal-audio-citation-engine-cover.svg",
    accentColor: "#c4582d",
    featured: true,
    challenge:
      "Legal audio is long, messy, and difficult to search in real time. The system needed to connect speech, speakers, citations, and retrieval without collapsing under production latency constraints.",
    approach:
      "I combined WhisperX transcription, PyAnnote diarization, LLM-based NER, and FAISS-backed retrieval behind FastAPI services, then benchmarked and deployed the stack with Kubernetes rollout controls and evaluation tracking.",
    outcome:
      "The pipeline reduced manual legal research time by 40%, served 14M+ tokens at 420ms p95, and established a production deployment flow with rollback safeguards and 99.9% uptime.",
  },
  {
    slug: "hybrid-plant-recommender",
    title: "Hybrid Plant Recommender",
    tagline: "A retrieval-plus-ranking system tuned through experimentation, not guesswork.",
    description:
      "A recommendation stack that paired candidate retrieval with XGBoost re-ranking, feature engineering, and A/B experimentation to improve onboarding and retention for a consumer product.",
    year: "2025",
    roles: ["Recommendation Systems", "Experimentation", "MLOps"],
    stack: ["Python", "XGBoost", "FastAPI", "Airflow", "PostgreSQL", "AWS"],
    metrics: [
      { value: "+15 pp", label: "top-3 hit rate" },
      { value: "+8.6%", label: "activation lift" },
      { value: "+4.7%", label: "retention lift" },
    ],
    coverImage: "/images/projects/hybrid-plant-recommender-cover.svg",
    accentColor: "#0f6b69",
    featured: true,
    challenge:
      "The product needed more relevant recommendations and a reliable way to validate ranking changes against real user behavior instead of intuition.",
    approach:
      "I combined implicit matrix factorization, XGBoost re-ranking, feature engineering over climate and soil signals, and a formal A/B testing framework backed by Airflow and FastAPI services.",
    outcome:
      "The final system improved Top-3 hit rate by 15 percentage points and produced measurable gains in both activation and retention while reducing manual analysis overhead by 50%.",
  },
  {
    slug: "llm-inference-optimization",
    title: "LLM Inference Optimization",
    tagline: "Benchmarking real serving trade-offs instead of tuning by instinct.",
    description:
      "A structured benchmarking project for production LLM serving on NVIDIA A100s, focused on throughput, memory pressure, quantization, and cost efficiency.",
    year: "2025",
    roles: ["Inference Engineering", "Benchmarking", "Systems Evaluation"],
    stack: ["PyTorch", "CUDA", "Hugging Face", "NVIDIA A100", "Profiling"],
    metrics: [
      { value: "400+", label: "configs tested" },
      { value: "2x", label: "throughput gain" },
      { value: "-49%", label: "cloud cost" },
    ],
    coverImage: "/images/projects/llm-inference-optimization-cover.svg",
    accentColor: "#b8954c",
    featured: true,
    challenge:
      "Production LLM serving decisions are full of trade-offs between latency, throughput, cost, and memory footprint, and those choices are easy to guess wrong without disciplined measurement.",
    approach:
      "I profiled 400+ inference configurations across quantization levels, batch sizes, and memory limits, then documented the trade-offs in a reproducible benchmarking workflow.",
    outcome:
      "The results delivered a 2x throughput gain at materially lower projected cost and created a clearer decision framework for production serving choices.",
  },
  {
    slug: "medical-multimodal-captioning",
    title: "Medical Multimodal Captioning",
    tagline: "Fine-tuning vision-language models for domain-specific caption generation under tight hardware limits.",
    description:
      "A multimodal ML project focused on generating clinically relevant captions from medical imagery using BLIP-2, LoRA, and memory-efficient training strategies.",
    year: "2025",
    roles: ["Multimodal ML", "Fine-tuning", "Evaluation"],
    stack: ["PyTorch", "BLIP-2", "LoRA", "Hugging Face", "CUDA"],
    metrics: [
      { value: "217k", label: "training images" },
      { value: "+18%", label: "CIDEr improvement" },
      { value: "16GB", label: "single-GPU training" },
    ],
    coverImage: "/images/projects/medical-multimodal-captioning-cover.svg",
    accentColor: "#8b5a3c",
    featured: true,
    challenge:
      "Medical captioning demands domain-sensitive outputs, but training large multimodal models is expensive and often blocked by limited hardware and memory budgets.",
    approach:
      "I fine-tuned BLIP-2 with LoRA, mixed precision, and gradient checkpointing, then tracked caption quality with reproducible evaluation metrics across model variants.",
    outcome:
      "The training setup improved caption quality while fitting on consumer-grade hardware, making the workflow more reproducible and accessible for further domain-specific experimentation.",
  },
  {
    slug: "decoder-only-transformer-from-scratch",
    title: "Decoder-Only Transformer from Scratch",
    tagline: "A GPT-style language model built without hiding behind high-level abstractions.",
    description:
      "A from-scratch transformer implementation covering tokenization, positional encoding, masked self-attention, training loops, and text generation behavior in PyTorch.",
    year: "2024",
    roles: ["Deep Learning", "Architecture Implementation", "Training"],
    stack: ["PyTorch", "PyTorch Lightning", "Attention", "Tokenization"],
    metrics: [
      { value: "0", label: "high-level model APIs used" },
      { value: "GPT-style", label: "decoder architecture" },
      { value: "Stable", label: "loss convergence" },
    ],
    coverImage: "/images/projects/decoder-only-transformer-from-scratch-cover.svg",
    accentColor: "#7d5b41",
    featured: false,
    challenge:
      "It is easy to use transformer libraries without developing real intuition for sequence modeling internals, masking behavior, and training stability.",
    approach:
      "I implemented the full decoder-only stack manually, including tokenizer flow, masked attention, positional encoding, and generation loops, then validated training behavior across sequence lengths.",
    outcome:
      "The project created a deeper, implementation-level understanding of language modeling mechanics and produced a reusable reference for future experimentation.",
  },
  {
    slug: "real-time-cv-interaction-dashboard",
    title: "Real-Time CV Interaction Dashboard",
    tagline: "A browser-based vision system with live overlays and low-latency streaming.",
    description:
      "A real-time computer vision dashboard that streams webcam frames over WebSockets and renders live hand-tracking overlays with browser-side interaction feedback.",
    year: "2025",
    roles: ["Computer Vision", "Real-Time Systems", "Frontend + Backend"],
    stack: ["React", "TypeScript", "WebSockets", "MediaPipe", "Python"],
    metrics: [
      { value: "10-15", label: "fps with overlays" },
      { value: "Live", label: "webcam stream pipeline" },
      { value: "JPEG", label: "compressed transport" },
    ],
    coverImage: "/images/projects/real-time-cv-interaction-dashboard-cover.svg",
    accentColor: "#125f5c",
    featured: false,
    challenge:
      "Real-time vision in the browser requires tight coordination between transport, inference, rendering, and overlay alignment, especially when latency compounds across the stack.",
    approach:
      "I streamed frames over WebSockets, applied MediaPipe-based tracking, and tuned the transport layer with JPEG compression to maintain usable frame rates and stable overlay positioning.",
    outcome:
      "The dashboard sustained interactive frame rates while keeping the vision feedback legible enough for real-time experimentation and interface iteration.",
  },
  {
    slug: "idm-vton-v2",
    title: "IDM-VTON V2",
    tagline: "An AI virtual try-on pipeline for Indian traditional clothing.",
    description:
      "A garment-to-person image generation pipeline combining diffusion-based virtual try-on, warping, masking, and batch GPU inference for realistic apparel rendering.",
    year: "2025",
    roles: ["Computer Vision", "Diffusion Models", "Inference Pipelines"],
    stack: ["PyTorch", "Diffusers", "SDXL", "OpenCV", "ONNX Runtime"],
    metrics: [
      { value: "Batch", label: "gpu inference flow" },
      { value: "Masked", label: "garment compositing" },
      { value: "Automated", label: "output generation" },
    ],
    coverImage: "/images/projects/idm-vton-v2-cover.svg",
    accentColor: "#c4582d",
    featured: false,
    challenge:
      "Virtual try-on quality depends on difficult image alignment problems, especially when garment shape, pose, and cultural clothing styles make naive compositing fail visually.",
    approach:
      "I integrated IDM-VTON and SDXL components with OpenCV-based masking and warping, then built a batch inference workflow to improve throughput and output consistency.",
    outcome:
      "The system improved fit quality and made try-on generation more automatable, giving the pipeline a clearer path toward production-style usage.",
  },
  {
    slug: "dendritic-neural-networks",
    title: "Dendritic Neural Networks",
    tagline: "Efficient image classification with dynamic capacity growth.",
    description:
      "An image classification project that integrated dendritic optimization into ShuffleNetV2 to explore accuracy gains with minimal parameter growth.",
    year: "2025",
    roles: ["Deep Learning Research", "Experiment Tracking", "Model Evaluation"],
    stack: ["PyTorch", "Weights & Biases", "CIFAR-10", "Perforated AI"],
    metrics: [
      { value: "<2%", label: "extra parameters added" },
      { value: "CIFAR-10", label: "evaluation benchmark" },
      { value: "Post-plateau", label: "accuracy gains tracked" },
    ],
    coverImage: "/images/projects/dendritic-neural-networks-cover.svg",
    accentColor: "#b8954c",
    featured: false,
    challenge:
      "Improving model accuracy without materially increasing parameter count is a practical constraint in many deployment settings, especially for efficient architectures.",
    approach:
      "I integrated dendritic optimization into ShuffleNetV2, then built a reproducible experiment pipeline with ablations and W&B tracking to evaluate gains across training stages.",
    outcome:
      "The project demonstrated measurable post-plateau accuracy improvements while keeping parameter growth tightly controlled, making the method easier to compare against standard baselines.",
  },
  {
    slug: "vision-transformer-and-vlms",
    title: "Vision Transformer and Vision-Language Models",
    tagline: "Implementing modern image and image-text architectures from the inside out.",
    description:
      "A set of model-building experiments covering a custom Vision Transformer, CLIP and SigLIP style alignment, and reproducible configuration-driven image-text evaluation.",
    year: "2025",
    roles: ["Model Architecture", "Vision-Language Learning", "Evaluation"],
    stack: ["PyTorch", "CLIP", "SigLIP", "Hugging Face", "ImageNet", "Flickr30k"],
    metrics: [
      { value: "91.2%", label: "cifar-10 top-1" },
      { value: "+3.8%", label: "siglip alignment gain" },
      { value: "ViT", label: "from-scratch implementation" },
    ],
    coverImage: "/images/projects/vision-transformer-and-vlms-cover.svg",
    accentColor: "#0f6b69",
    featured: false,
    challenge:
      "Vision-language models are easy to consume as APIs, but much harder to reason about when you need to understand patching, attention flow, and contrastive alignment behavior at the implementation level.",
    approach:
      "I implemented a custom ViT pipeline and built modular CLIP and SigLIP experimentation flows with tested data loaders and config-driven sweeps to compare alignment quality.",
    outcome:
      "The work produced reproducible experiments across image-only and image-text tasks while deepening architectural understanding for future multimodal projects.",
  },
  {
    slug: "predictive-credit-risk-engine",
    title: "Predictive Credit Risk Engine",
    tagline: "A classification system for loan default prediction with interpretability built in.",
    description:
      "A credit-risk modeling project over large loan datasets using XGBoost, SHAP, and SQL-backed feature pipelines to predict default risk and surface decision drivers.",
    year: "2024",
    roles: ["Applied ML", "Risk Modeling", "Model Interpretability"],
    stack: ["Python", "XGBoost", "SHAP", "scikit-learn", "SQL"],
    metrics: [
      { value: "0.92", label: "auc" },
      { value: "0.84", label: "f1 score" },
      { value: "-12%", label: "parity gap reduction" },
    ],
    coverImage: "/images/projects/predictive-credit-risk-engine-cover.svg",
    accentColor: "#8b5a3c",
    featured: false,
    challenge:
      "Credit risk models need strong predictive performance, but they also need interpretability and fairness analysis to be useful in real financial decision-making contexts.",
    approach:
      "I trained an XGBoost classifier over 500k+ loan records, engineered evaluation around AUC and F1, and added SHAP-based interpretability to expose key risk drivers and parity gaps.",
    outcome:
      "The engine reached strong predictive performance while giving a clearer view into feature influence and fairness trade-offs across protected groups.",
  },
];

export const featuredProjects = projects.filter((project) => project.featured);
