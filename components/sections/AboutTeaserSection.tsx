import { FadeIn } from "@/components/motion/FadeIn";
import { LinkButton } from "@/components/ui/LinkButton";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { aboutContent } from "@/data/about";

export function AboutTeaserSection() {
  return (
    <section className="section-shell py-20">
      <div className="grid gap-10 lg:grid-cols-[0.9fr_1.1fr] lg:items-start">
        <div>
          <SectionHeading
            eyebrow="Background"
            title="Production ML, backend, and data experience shaped by real systems work."
            description="This section previews both work history and education so visitors can see the background behind the projects, not just the outputs."
          />

          <FadeIn className="mt-8">
            <div className="flex flex-wrap gap-2">
              {aboutContent.tools.slice(0, 5).map((tool) => (
                <span
                  key={tool}
                  className="rounded-full border border-ink/10 bg-canvas/80 px-3 py-1.5 text-xs uppercase tracking-[0.18em] text-ink/64"
                >
                  {tool}
                </span>
              ))}
            </div>

            <div className="mt-8">
              <LinkButton href="/about" variant="secondary">
                View Full Background
              </LinkButton>
            </div>
          </FadeIn>
        </div>

        <div className="grid gap-5">
          {aboutContent.experience.map((item, index) => (
            <FadeIn
              key={`${item.period}-${item.role}`}
              delay={Math.min(index * 0.06, 0.18)}
              className="rounded-[2rem] border border-ink/10 bg-white/55 p-6 shadow-float md:p-7"
            >
              <div className="grid gap-5 md:grid-cols-[0.32fr_0.68fr] md:items-start">
                <div>
                  <p className="text-[0.68rem] uppercase tracking-[0.22em] text-ink/46">
                    {item.period}
                  </p>
                  <p className="mt-3 text-sm uppercase tracking-[0.16em] text-ink/52">
                    {item.company}
                  </p>
                </div>

                <div>
                  <h3 className="text-3xl leading-tight tracking-[-0.04em] text-ink">
                    {item.role}
                  </h3>
                  <p className="mt-4 max-w-2xl text-base leading-7 text-ink/66">
                    {item.summary}
                  </p>
                </div>
              </div>
            </FadeIn>
          ))}

          {aboutContent.education.map((item, index) => (
            <FadeIn
              key={`${item.period}-${item.degree}`}
              delay={Math.min(0.18 + index * 0.06, 0.3)}
              className="rounded-[2rem] border border-ink/10 bg-canvas/70 p-6 shadow-float md:p-7"
            >
              <div className="grid gap-5 md:grid-cols-[0.32fr_0.68fr] md:items-start">
                <div>
                  <p className="text-[0.68rem] uppercase tracking-[0.22em] text-ink/46">
                    {item.period}
                  </p>
                  <p className="mt-3 text-sm uppercase tracking-[0.16em] text-ink/52">
                    {item.institution}
                  </p>
                </div>

                <div>
                  <p className="text-[0.68rem] uppercase tracking-[0.22em] text-ink/42">
                    Education
                  </p>
                  <h3 className="mt-3 text-3xl leading-tight tracking-[-0.04em] text-ink">
                    {item.degree}
                  </h3>
                  <p className="mt-4 max-w-2xl text-base leading-7 text-ink/66">
                    {item.summary}
                  </p>
                </div>
              </div>
            </FadeIn>
          ))}
        </div>
      </div>
    </section>
  );
}
