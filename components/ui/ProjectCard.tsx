import type { CSSProperties } from "react";
import Link from "next/link";
import { FadeIn } from "@/components/motion/FadeIn";
import { MediaFrame } from "@/components/ui/MediaFrame";
import { cn } from "@/lib/utils";
import type { Project } from "@/types/content";

type ProjectCardProps = {
  project: Project;
  index: number;
  className?: string;
};

const tones = ["accent", "teal", "gold"] as const;

export function ProjectCard({ project, index, className }: ProjectCardProps) {
  return (
    <FadeIn className={className} delay={Math.min(index * 0.08, 0.24)}>
      <Link href={`/projects/${project.slug}`} className="group block h-full">
        <article
          className="relative flex h-full flex-col gap-6 overflow-hidden rounded-[2rem] border border-ink/10 bg-white/60 p-5 shadow-editorial transition duration-500 hover:-translate-y-2 hover:border-ink/20 hover:shadow-[0_28px_100px_rgba(24,21,18,0.16)]"
          style={
            {
              backgroundImage: `linear-gradient(135deg, ${project.accentColor}18 0%, rgba(255,255,255,0) 55%)`,
            } as CSSProperties
          }
        >
          <MediaFrame
            label={project.title}
            assetPath={project.coverImage}
            caption={project.tagline}
            tone={tones[index % tones.length]}
            aspect="wide"
          />

          <div className="relative flex flex-1 flex-col gap-5">
            <div className="flex flex-wrap items-center gap-3 text-[0.72rem] uppercase tracking-[0.22em] text-ink/55">
              <span>{project.year}</span>
              {project.featured ? (
                <span className="rounded-full border border-ink/10 bg-white/60 px-3 py-1 text-[0.68rem] text-ink/70">
                  Featured
                </span>
              ) : null}
            </div>

            <div>
              <h3 className="text-3xl leading-tight tracking-[-0.04em] text-ink md:text-[2.25rem]">
                {project.title}
              </h3>
              <p className="mt-3 text-base leading-7 text-ink/66">
                {project.description}
              </p>
            </div>

            <div className="flex flex-wrap gap-2">
              {project.stack.slice(0, 4).map((item) => (
                <span
                  key={item}
                  className="rounded-full border border-ink/10 bg-white/55 px-3 py-1.5 text-xs uppercase tracking-[0.18em] text-ink/62"
                >
                  {item}
                </span>
              ))}
            </div>

            <div className="grid gap-3 border-t border-ink/10 pt-5 sm:grid-cols-3">
              {project.metrics.map((metric) => (
                <div
                  key={metric.label}
                  className="rounded-[1.25rem] border border-ink/8 bg-white/40 p-3"
                >
                  <p className="text-2xl tracking-[-0.04em] text-ink">
                    {metric.value}
                  </p>
                  <p className="mt-1 text-xs uppercase tracking-[0.18em] text-ink/48">
                    {metric.label}
                  </p>
                </div>
              ))}
            </div>

            <p
              className={cn(
                "inline-flex items-center gap-2 text-sm font-medium text-ink/72 transition duration-300 group-hover:translate-x-1 group-hover:text-ink",
              )}
            >
              Open case study
              <span aria-hidden="true">→</span>
            </p>
          </div>
        </article>
      </Link>
    </FadeIn>
  );
}

