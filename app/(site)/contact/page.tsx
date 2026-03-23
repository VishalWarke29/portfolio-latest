import { LinkButton } from "@/components/ui/LinkButton";
import { FlipRevealCard } from "@/components/ui/FlipRevealCard";
import { PageIntro } from "@/components/ui/PageIntro";
import { siteConfig } from "@/data/site";

const engagementNotes = [
  "Production ML systems covering training, evaluation, serving, and deployment.",
  "RAG, speech, and LLM applications with latency, cost, and quality targets.",
  "Backend APIs, experimentation, and data pipelines that connect models to product outcomes.",
];

export default function ContactPage() {
  return (
    <>
      <PageIntro
        eyebrow="Contact"
        title="Contact for ML systems, backend engineering, and applied AI work."
        description="Reach out for collaborations, projects, research work, and engineering opportunities."
      >
        <div className="flex flex-wrap gap-3">
          <LinkButton href={`mailto:${siteConfig.email}`}>
            Email Me
          </LinkButton>
          <LinkButton
            href={siteConfig.ctaLinks.resume.href}
            variant="secondary"
            newTab
          >
            {siteConfig.ctaLinks.resume.label}
          </LinkButton>
        </div>
      </PageIntro>

      <section className="section-shell pb-20 pt-12">
        <div className="grid gap-6 lg:grid-cols-[1.05fr_0.95fr]">
          <div className="rounded-[2rem] border border-ink/10 bg-white/55 p-6 shadow-editorial md:p-8">
            <p className="text-[0.68rem] uppercase tracking-[0.22em] text-ink/48">
              Reach out
            </p>
            <div className="mt-6 grid gap-4">
              <FlipRevealCard label="Email" value={siteConfig.email} />

              {siteConfig.socialLinks.map((item) => (
                <a
                  key={item.href}
                  href={item.href}
                  target="_blank"
                  rel="noreferrer"
                  className="rounded-[1.4rem] border border-ink/10 bg-white/60 px-5 py-4 text-lg text-ink transition hover:border-ink/20"
                >
                  {item.label}
                </a>
              ))}
            </div>
          </div>

          <div className="grid gap-6">
            {engagementNotes.map((note) => (
              <div
                key={note}
                className="rounded-[1.8rem] border border-ink/10 bg-white/55 p-6 shadow-float"
              >
                <p className="text-base leading-7 text-ink/68">{note}</p>
              </div>
            ))}
          </div>
        </div>
      </section>
    </>
  );
}
