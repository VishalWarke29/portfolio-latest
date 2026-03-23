import type { AboutContent } from "@/types/content";

export const aboutContent: AboutContent = {
  bio: [
    "I work at the intersection of machine learning, backend engineering, and production infrastructure. The work is only finished when training, retrieval, evaluation, serving, and deployment all hold up under real constraints.",
    "Recently I have built speech-to-citation systems, high-concurrency RAG services, recommender pipelines, and scalable FastAPI backends with an emphasis on latency, cost, uptime, and measurable user impact.",
    "My background spans GenAI, NLP, computer vision, experimentation, and data engineering. I like taking systems from ambiguous prototype stages to something observable, benchmarked, and ready to ship.",
  ],
  experience: [
    {
      period: "2025 — Now",
      role: "Data Scientist",
      company: "EmpiriLaw",
      summary:
        "Own the full AI stack behind a legal-tech platform, including speech-to-citation pipelines, high-concurrency RAG retrieval, inference benchmarking on A100s, and Kubernetes-based production rollouts with 99.9% uptime.",
    },
    {
      period: "2024 — 2025",
      role: "Data Science Intern / Software Development Intern",
      company: "Plant Culture Systems",
      summary:
        "Built recommendation systems, FastAPI backend services, Redis-backed state sync, and Airflow-driven ML workflows that improved Top-3 hit rate, activation, retention, and service reliability.",
    },
    {
      period: "2024 — 2025",
      role: "Research Assistant",
      company: "USC Viterbi School of Engineering",
      summary:
        "Built computer vision systems for assistive technology using Mask R-CNN, data augmentation, and transfer learning, with a focus on constrained deployment environments and practical model performance.",
    },
    {
      period: "2022 — 2023",
      role: "Data Analyst",
      company: "Wipro Technologies Ltd. (HDFC Bank)",
      summary:
        "Migrated Excel-based reporting to PySpark ETL, added Kafka monitoring and automated validation, and improved reporting latency, batch runtime, and reconciliation accuracy across core banking datasets.",
    },
  ],
  education: [
    {
      period: "2023 — 2025",
      degree: "Master of Science in Electrical and Computer Engineering",
      institution: "University of Southern California",
      summary:
        "Focused on Machine Learning and Data Science, with coursework spanning machine learning, deep learning, information retrieval, data mining, and database systems.",
    },
    {
      period: "2018 — 2022",
      degree: "Bachelor of Engineering in Electrical, Electronics and Communications Engineering",
      institution: "Savitribai Phule Pune University",
      summary:
        "Built the engineering foundation behind later work in machine learning systems, backend services, and large-scale data workflows.",
    },
  ],
  skills: [
    "Machine learning systems",
    "RAG and retrieval",
    "Speech and NLP pipelines",
    "Recommendation systems",
    "Computer vision",
    "Backend API design",
    "Experimentation and A/B testing",
    "Data engineering",
  ],
  tools: [
    "Python",
    "PyTorch",
    "FastAPI",
    "FAISS",
    "WhisperX",
    "PyAnnote",
    "Docker",
    "Kubernetes",
    "Airflow",
    "Spark",
    "Kafka",
    "PostgreSQL",
    "Redis",
    "AWS",
    "CUDA",
    "TypeScript",
    "GitHub",
  ],
};
