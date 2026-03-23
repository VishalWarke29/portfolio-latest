import type { SiteConfig } from "@/types/content";

export const siteConfig: SiteConfig = {
  name: "Vishal Warke",
  role: "ML Engineer / Data Scientist / Software Engineer",
  title: "Production ML systems, RAG pipelines, and backend services that actually ship.",
  subtitle:
    "Portfolio of Vishal Warke, focused on GenAI, retrieval systems, backend APIs, MLOps, and applied machine learning.",
  location: "Sunnyvale, California, United States",
  intro:
    "I build production ML systems and backend services across speech, retrieval, recommendation, multimodal modeling, and data engineering. The focus is on real deployment quality: latency, reliability, cost control, and measurable product impact.",
  email: "warkevishal29@gmail.com",
  profileImage: "/images/profile/profile.jpeg",
  navItems: [
    { label: "Home", href: "/portfolio" },
    { label: "Projects", href: "/projects" },
    { label: "About", href: "/about" },
    { label: "Contact", href: "/contact" },
  ],
  socialLinks: [
    { label: "GitHub", href: "https://github.com/VishalWarke29" },
    { label: "LinkedIn", href: "https://linkedin.com/in/vishalwarke" },
  ],
  ctaLinks: {
    primary: { label: "View Projects", href: "/projects" },
    secondary: { label: "Get in Touch", href: "/contact" },
    resume: {
      label: "View Resume",
      href: "/Vishal_Warke_resume.pdf",
    },
  },
  capabilities: [
    "GenAI Systems",
    "RAG and Retrieval",
    "Speech and NLP Pipelines",
    "Backend API Engineering",
    "Recommendation Systems",
    "MLOps and Kubernetes",
    "Inference Optimization",
    "Data Engineering",
  ],
  stats: [
    { value: "49%", label: "lower inference cost on A100s" },
    { value: "420ms", label: "p95 retrieval latency over 14M tokens" },
    { value: "99.9%", label: "uptime on production ML services" },
  ],
};
