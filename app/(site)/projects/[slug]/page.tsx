import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { FadeIn } from "@/components/motion/FadeIn";
import { LinkButton } from "@/components/ui/LinkButton";
import { MediaFrame } from "@/components/ui/MediaFrame";
import { projects } from "@/data/projects";

type ProjectPageProps = {
  params: Promise<{ slug: string }>;
};

export async function generateStaticParams() {
  return projects.map((project) => ({ slug: project.slug }));
}

export async function generateMetadata({
  params,
}: ProjectPageProps): Promise<Metadata> {
  const { slug } = await params;
  const project = projects.find((entry) => entry.slug === slug);

  if (!project) {
    return {
      title: "Project Not Found",
    };
  }

  return {
    title: project.title,
    description: project.description,
  };
}

export default async function ProjectDetailPage({
  params,
}: ProjectPageProps) {
  const { slug } = await params;
  const project = projects.find((entry) => entry.slug === slug);

  if (!project) {
    notFound();
  }

  return (
    <>
      <section className="section-shell pt-14 md:pt-20 lg:pt-24">
        <div className="grid gap-10 lg:grid-cols-[1.15fr_0.85fr] lg:items-start">
          <FadeIn>
            <span className="eyebrow">Case Study</span>
            <h1 className="mt-6 text-balance text-5xl leading-[0.9] tracking-editorial text-ink md:text-7xl">
              {project.title}
            </h1>
            <p className="mt-5 max-w-2xl text-xl leading-8 text-ink/72">
              {project.tagline}
            </p>
            <p className="mt-6 max-w-2xl text-base leading-7 text-ink/68">
              {project.description}
            </p>

            <div className="mt-8 flex flex-wrap gap-3">
              <LinkButton href="/projects" variant="secondary">
                Back to Projects
              </LinkButton>
              <LinkButton href="/contact">Discuss Similar Work</LinkButton>
            </div>
          </FadeIn>

          <FadeIn
            delay={0.08}
            className="rounded-[2rem] border border-ink/10 bg-white/55 p-6 shadow-float"
          >
            <div className="grid gap-6">
              <div>
                <p className="text-[0.68rem] uppercase tracking-[0.22em] text-ink/48">
                  Year
                </p>
                <p className="mt-2 text-2xl text-ink">{project.year}</p>
              </div>

              <div>
                <p className="text-[0.68rem] uppercase tracking-[0.22em] text-ink/48">
                  Roles
                </p>
                <div className="mt-3 flex flex-wrap gap-2">
                  {project.roles.map((role) => (
                    <span
                      key={role}
                      className="rounded-full border border-ink/10 bg-white/55 px-3 py-1.5 text-xs uppercase tracking-[0.18em] text-ink/62"
                    >
                      {role}
                    </span>
                  ))}
                </div>
              </div>

              <div>
                <p className="text-[0.68rem] uppercase tracking-[0.22em] text-ink/48">
                  Stack
                </p>
                <div className="mt-3 flex flex-wrap gap-2">
                  {project.stack.map((item) => (
                    <span
                      key={item}
                      className="rounded-full border border-ink/10 bg-canvas/80 px-3 py-1.5 text-xs uppercase tracking-[0.18em] text-ink/62"
                    >
                      {item}
                    </span>
                  ))}
                </div>
              </div>
            </div>
          </FadeIn>
        </div>
      </section>

      <section className="section-shell pt-12">
        <FadeIn>
          <MediaFrame
            label={`${project.title} hero`}
            assetPath={project.coverImage}
            caption="Primary project visual, architecture view, or result snapshot."
            tone="accent"
            aspect="wide"
            className="min-h-[420px]"
            note="One strong image per project is enough for this layout."
          />
        </FadeIn>
      </section>

      <section className="section-shell py-16">
        <div className="grid gap-6 lg:grid-cols-3">
          {[
            { label: "Challenge", text: project.challenge },
            { label: "Approach", text: project.approach },
            { label: "Outcome", text: project.outcome },
          ].map((item, index) => (
            <FadeIn
              key={item.label}
              delay={index * 0.06}
              className="rounded-[1.8rem] border border-ink/10 bg-white/55 p-6 shadow-float"
            >
              <p className="text-[0.68rem] uppercase tracking-[0.22em] text-ink/48">
                {item.label}
              </p>
              <p className="mt-4 text-base leading-7 text-ink/68">{item.text}</p>
            </FadeIn>
          ))}
        </div>
      </section>

      <section className="section-shell pb-20">
        <FadeIn className="rounded-[2rem] border border-ink/10 bg-white/55 p-6 shadow-float md:p-8">
          <p className="text-[0.68rem] uppercase tracking-[0.22em] text-ink/48">
            Outcome Signals
          </p>
          <div className="mt-6 grid gap-4 md:grid-cols-3">
            {project.metrics.map((metric) => (
              <div
                key={metric.label}
                className="rounded-[1.35rem] border border-ink/10 bg-white/45 p-4"
              >
                <p className="text-3xl tracking-[-0.05em] text-ink">
                  {metric.value}
                </p>
                <p className="mt-2 text-xs uppercase tracking-[0.18em] text-ink/52">
                  {metric.label}
                </p>
              </div>
            ))}
          </div>
        </FadeIn>
      </section>

      <section className="section-shell pb-20">
        <div className="rounded-[2rem] border border-ink/10 bg-white/55 p-6 shadow-float md:p-8">
          <div className="flex flex-col gap-6 md:flex-row md:items-center md:justify-between">
            <div>
              <p className="text-[0.68rem] uppercase tracking-[0.22em] text-ink/48">
                Next Step
              </p>
              <h2 className="mt-3 text-3xl leading-tight text-ink">
                Want to discuss ML systems, backend services, or applied AI work like this?
              </h2>
            </div>
            <Link
              href="/contact"
              className="inline-flex items-center gap-2 text-sm font-medium text-ink/72 transition hover:text-ink"
            >
              Contact page
              <span aria-hidden="true">→</span>
            </Link>
          </div>
        </div>
      </section>
    </>
  );
}
