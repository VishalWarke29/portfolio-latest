import { own, projects, type Project, type Slug } from "./projects";
import { jobs } from "./site";

/** How each job and project is drawn: its shape (lib/ink/shapes.js) and its pair of inks (lib/ink/engine.js). */
type Look = { shape: string; hue: number };
const plain = (s: string) => s.replace(/\u2060/g, "");

export type Detail = { title: string; how: string[]; measured: [string, string][]; limits: string };
const detail = (p: Project): Detail => ({ title: plain(p.name), how: p.how.map(plain), measured: p.measured, limits: plain(p.limits) });
const bySlug = (s: Slug) => detail(projects.find((p) => p.slug === s)!);

const jobLooks: (Look & { id: string; lead: string })[] = [
  { id: "tuuin", shape: "tee", hue: 1, lead: "See yourself in clothes before you buy them." },
  { id: "stylematch", shape: "bag", hue: 2, lead: "An online catalog of traditional Indian dresses from small vendors in India." },
  { id: "empirilaw", shape: "wave", hue: 3, lead: "It listens to a deposition and finds the law behind what was said." },
  { id: "plant-culture", shape: "leaf", hue: 4, lead: "The right plant for your climate, soil and budget." },
  { id: "hdfc", shape: "bank", hue: 5, lead: "Loan and compliance data for a large bank." },
  { id: "wipro", shape: "bolt", hue: 6, lead: "An ordering system in Java and React." },
];
export const work = jobs.map((j, i) => ({ ...j, ...jobLooks[i], details: (j.built ?? []).map(bySlug) }));

/** The number on every project is its own measured result. */
const projectLooks: Partial<Record<Slug, Look & { number: string; result?: string }>> = {
  clausecheck: { shape: "doc", hue: 7, number: "102" },
  simtriage: { shape: "chip", hue: 8, number: "149" },
  ticketgym: { shape: "ticket", hue: 1, number: "90%" },
  farmtrace: { shape: "hour", hue: 6, number: "80/80" },
  "highway-planner": { shape: "car", hue: 0, number: "999" },
  llmgate: { shape: "fork", hue: 5, number: "100%" },
  "vision-transformer": { shape: "eye", hue: 2, number: "97.2%", result: "97.2% right on small digit images" },
  flowgate: { shape: "shield", hue: 9, number: "1.3M" },
  "ride-pricing": { shape: "pin", hue: 4, number: "+3.7%" },
  insightiq: { shape: "ask", hue: 3, number: "2/60" },
  eventflow: { shape: "loop", hue: 7, number: "388K" },
  "credit-risk": { shape: "card", hue: 5, number: "0.76" },
  gamepulse: { shape: "pad", hue: 2, number: "2.02" },
  "product-analytics": { shape: "lens", hue: 0, number: "17,897" },
  handstream: { shape: "hand", hue: 3, number: "22/26" },
  dendrites: { shape: "branch", hue: 9, number: "79.5%" },
};
export const built = own.map((p) => {
  const look = projectLooks[p.slug];
  if (!look) throw new Error(`Give ${p.slug} a drawing in data/ink.ts`);
  return { id: p.slug, name: plain(p.name), lead: plain(p.line), repo: p.repo, detail: detail(p), ...look, result: look.result ?? plain(p.result) };
});

export const schools = [
  { id: "usc", shape: "cap", hue: 9, name: "University of Southern California", degree: "M.S. in Electrical and Computer Engineering", focus: "Machine Learning and Data Science", dates: "Aug 2023 to Aug 2025", courses: ["Machine Learning", "Deep Learning", "Information Retrieval", "Data Mining", "Database Systems"] },
  { id: "pune", shape: "tower", hue: 0, name: "Pune University", degree: "B.E. in Electronics and Telecommunications", dates: "Aug 2018 to Jul 2022", courses: ["Data Structures and Algorithms", "Object-Oriented Programming in Java and C++", "IoT (Machine Learning)"] },
];

/** Where an old /experience/<slug> address leads now. */
export const jobOf = (slug: string) => work.find((j) => j.built?.includes(slug as Slug))?.id ?? "work";
