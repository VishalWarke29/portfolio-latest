import type { Scene } from "./kit";
import type { Slug } from "@/data/projects";
import * as w from "./work";
import * as l from "./lab";
/** One animation for each project. A project without one does not build: TypeScript checks this list. */
export const scenes: Record<Slug, Scene> = {
  "tuuin-ai": w.tuuin, "legal-audio-citation-engine": w.citation, "llm-inference-optimization": w.inference, "hybrid-plant-recommender": w.plants, clausecheck: w.clausecheck, llmgate: w.llmgate,
  "highway-planner": l.highway, flowgate: l.flowgate, eventflow: l.eventflow, insightiq: l.insightiq, "ride-pricing": l.ride, "credit-risk": l.credit, gamepulse: l.gamepulse, "product-analytics": l.product, "vision-transformer": l.vit, ticketgym: l.ticketgym, simtriage: l.simtriage, farmtrace: l.farmtrace,
};
