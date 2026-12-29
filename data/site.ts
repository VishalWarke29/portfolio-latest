import type { Slug } from "./projects";
export const site = {
  name: "Vishal Warke",
  url: "https://vishalwarke29.github.io/portfolio-latest",
  email: "warkevishal29@gmail.com",
  github: "https://github.com/VishalWarke29",
  /** The general resume on Drive, open to anyone with the link. Change it here only; /resume forwards to it too. */
  resume: "https://drive.google.com/file/d/1dc8uMxmjAqdDJPaacGdOEhBMycQ6Ws8j/view",
  linkedin: "https://linkedin.com/in/vishalwarke",
  line: "AI/ML and full-stack engineer. I build search, speech and agent systems, and the software around them.",
};
export const base = process.env.NEXT_PUBLIC_BASE_PATH ?? "";

export type Job = { company: string; title: string; place: string; dates: string; what: string; points: string[]; built?: Slug[] };
export const jobs: Job[] = [
  { company: "Tuuin AI", title: "Founding Engineer", place: "San Jose, CA", dates: "Jan 2026 to Dec 2026", what: "Virtual try-on: see yourself in clothes before you buy them.",
    points: ["Built one Python backend, 538 routes, behind an iPhone app, a web app, an admin portal and a Chrome extension.", "Moved it to AWS with 13 CI workflows, about 16,400 server tests and automatic rollback."], built: ["tuuin-ai"] },
  { company: "StyleMatch", title: "Founding Engineer", place: "Los Angeles, CA", dates: "Aug 2025 to Feb 2026", what: "An online catalog of traditional Indian dresses from small vendors in India.",
    points: ["Built multi-tenant apps in Next.js, React, TypeScript and Tailwind CSS.", "Dashboards for stock, orders and accounts, and product import from spreadsheets."] },
  { company: "EmpiriLaw", title: "Machine Learning Researcher", place: "Sunnyvale, CA", dates: "Jul 2025 to Dec 2025", what: "Legal research from recorded depositions.",
    points: ["Built retrieval that cites its source. Attorneys' manual research time fell 40%.", "Tested 400+ ways to serve the models on A100s and cut projected cost 49% at twice the throughput."], built: ["legal-audio-citation-engine", "llm-inference-optimization"] },
  { company: "Plant Culture Systems", title: "Software Development Intern", place: "Los Angeles, CA", dates: "Sep 2024 to Dec 2025", what: "Plant recommendations by climate, soil and budget.",
    points: ["Built the recommender: the right plant in the top 3 fifteen points more often.", "Proved it with a 3-week A/B test: activation up 8.6%, retention up 4.7%."], built: ["hybrid-plant-recommender"] },
  { company: "Wipro, for HDFC Bank", title: "Data Engineer", place: "Mumbai, India", dates: "Apr 2022 to Jul 2023", what: "Loan and compliance data for a large bank.",
    points: ["Replaced manual reports with PySpark pipelines. Reports arrive 40% sooner.", "Wrote the checks that held 99.5% accuracy on reconciliation data."] },
  { company: "Wipro", title: "Software Development Intern", place: "Pune, India", dates: "Mar 2022 to May 2022", what: "An ordering system in Java and React.",
    points: ["Built the Spring Boot backend and React front end. 95% of requests within 180 ms."] },
];
export const skills = ["RAG and retrieval", "LLM agents", "Evaluation", "Speech and NLP", "Recommendation", "FastAPI", "Next.js", "AWS", "Kubernetes", "Inference", "Data engineering"];
export const stats: [string, string][] = [["40%", "less research time for attorneys"], ["420 ms", "search over 14M+ tokens, p95"], ["49%", "lower projected cost to serve a model"]];
