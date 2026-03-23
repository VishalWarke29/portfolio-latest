"use client";

import type { CSSProperties } from "react";
import { useState } from "react";
import {
  motion,
  useReducedMotion,
  useSpring,
  useTransform,
  type MotionValue,
} from "motion/react";
import { FadeIn } from "@/components/motion/FadeIn";
import { MediaFrame } from "@/components/ui/MediaFrame";
import { SectionHeading } from "@/components/ui/SectionHeading";
import type { Project } from "@/types/content";

type PinnedSceneRevealProps = {
  projects: Project[];
};

const desktopTones = ["accent", "teal", "gold"] as const;

export function PinnedSceneReveal({ projects }: PinnedSceneRevealProps) {
  const shouldReduceMotion = useReducedMotion();
  const showcaseProjects = projects;
  const [activeIndex, setActiveIndex] = useState(0);
  const smoothProgress = useSpring(getScenePeak(0, showcaseProjects.length), {
    stiffness: 140,
    damping: 28,
    mass: 0.18,
  });

  const stageBackground = useTransform(
    smoothProgress,
    [0, 0.5, 1],
    [
      "radial-gradient(circle at top left, rgba(196,88,45,0.18), rgba(246,238,224,0) 45%), radial-gradient(circle at bottom right, rgba(18,95,92,0.14), rgba(246,238,224,0) 50%)",
      "radial-gradient(circle at top center, rgba(18,95,92,0.18), rgba(246,238,224,0) 42%), radial-gradient(circle at bottom left, rgba(184,148,76,0.16), rgba(246,238,224,0) 52%)",
      "radial-gradient(circle at top right, rgba(184,148,76,0.2), rgba(246,238,224,0) 42%), radial-gradient(circle at bottom left, rgba(196,88,45,0.12), rgba(246,238,224,0) 55%)",
    ],
  );

  if (shouldReduceMotion) {
    return <StaticReveal projects={showcaseProjects} />;
  }

  function handleSceneSelect(index: number) {
    setActiveIndex(index);
    smoothProgress.set(getScenePeak(index, showcaseProjects.length));
  }

  return (
    <section
      aria-labelledby="pinned-reveal-heading"
      className="relative py-20 lg:min-h-[calc(100vh-7.5rem)] lg:py-4"
    >
      <div className="section-shell lg:hidden">
        <StaticReveal projects={showcaseProjects} compact />
      </div>

      <div className="hidden lg:block">
        <div className="section-shell relative grid gap-8 lg:min-h-[calc(100vh-9rem)] lg:grid-cols-[minmax(0,0.9fr)_minmax(0,1.1fr)] lg:items-start xl:gap-12">
          <motion.div
            className="absolute inset-0"
            style={{ backgroundImage: stageBackground }}
          />

          <div className="relative flex min-h-0 flex-col justify-start space-y-6 pt-4 xl:space-y-8">
            <div>
              <h2
                id="pinned-reveal-heading"
                className="max-w-[12ch] text-balance text-[clamp(3.5rem,5vw,5.2rem)] leading-[0.92] tracking-editorial text-ink"
              >
                Project highlights across ML systems and backend engineering.
              </h2>
              <p className="mt-5 max-w-[36rem] text-lg leading-8 text-ink/68">
                A closer look at work spanning retrieval, speech, recommendation,
                multimodal modeling, and production-facing infrastructure.
              </p>
            </div>

            <div className="rounded-[2rem] border border-ink/8 bg-white/36 p-3 shadow-[inset_0_1px_0_rgba(255,255,255,0.38)]">
              <div className="scrollbar-hidden max-h-[min(34vh,380px)] space-y-3 overflow-y-auto overflow-x-hidden pr-1">
                {showcaseProjects.map((project, index) => (
                  <SceneNote
                    key={project.slug}
                    project={project}
                    index={index}
                    active={activeIndex === index}
                    onSelect={() => handleSceneSelect(index)}
                  />
                ))}
              </div>
            </div>

          </div>

          <div className="relative h-[min(64vh,640px)] min-h-[540px] pt-8">
            {showcaseProjects.map((project, index) => (
              <SceneCard
                key={project.slug}
                project={project}
                progress={smoothProgress}
                index={index}
                totalScenes={showcaseProjects.length}
              />
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}

type SceneCardProps = {
  project: Project;
  progress: MotionValue<number>;
  index: number;
  totalScenes: number;
};

function SceneCard({ project, progress, index, totalScenes }: SceneCardProps) {
  const [enter, peak, exit] = getSceneRange(index, totalScenes);
  const [rotateIn, rotateAt, rotateOut] = getSceneRotations(index);
  const rangeStart = Math.max(0, enter - 0.06);
  const rangeEnd = Math.min(1, exit + 0.06);
  const direction = index % 2 === 0 ? -1 : 1;

  const opacity = useTransform(
    progress,
    [rangeStart, peak, rangeEnd],
    [0, 1, 0],
  );
  const y = useTransform(progress, [enter, peak, exit], [114, 24, -56]);
  const x = useTransform(
    progress,
    [enter, peak, exit],
    [direction * 72, 0, direction * -54],
  );
  const scale = useTransform(progress, [enter, peak, exit], [0.70, 0.82, 0.72]);
  const rotate = useTransform(
    progress,
    [enter, peak, exit],
    [rotateIn, rotateAt, rotateOut],
  );
  const zIndex = useTransform(progress, [rangeStart, peak, rangeEnd], [1, 30, 1]);

  return (
    <motion.article
      className="absolute inset-0 flex items-center justify-center pt-8"
      style={{ opacity, x, y, scale, rotate, zIndex }}
    >
      <div className="relative w-full max-w-[600px]">
        <div className="absolute inset-0 rounded-[2.4rem] bg-[rgb(248,244,238)] shadow-[0_35px_140px_rgba(24,21,18,0.16)]" />
        <div
          className="relative overflow-hidden rounded-[2.4rem] border border-ink/10 bg-white/70 p-4 backdrop-blur"
          style={
            {
              backgroundImage: `linear-gradient(140deg, ${project.accentColor}20 0%, rgba(255,255,255,0.94) 45%, rgba(255,255,255,0.86) 100%)`,
            } as CSSProperties
          }
        >
          <div className="relative rounded-[2rem] border border-white/50 bg-white/45 p-6 lg:p-8">
            <div className="grid gap-4 lg:grid-cols-[0.92fr_1.08fr] lg:items-start">
              <div className="space-y-4">
                <div>
                  <h3 className="text-4xl leading-[0.95] tracking-[-0.05em] text-ink">
                    {project.title}
                  </h3>
                  <p className="mt-3 text-base leading-7 text-ink/68">
                    {project.description}
                  </p>
                </div>

                <div className="flex flex-wrap gap-2">
                  {project.stack.slice(0, 3).map((item) => (
                    <span
                      key={item}
                      className="rounded-full border border-ink/10 bg-white/55 px-3 py-1.5 text-xs uppercase tracking-[0.18em] text-ink/64"
                    >
                      {item}
                    </span>
                  ))}
                </div>
              </div>

              <MediaFrame
                label={`${project.title} preview`}
                assetPath={project.coverImage}
                caption={project.tagline}
                tone={desktopTones[index % desktopTones.length]}
                aspect="portrait"
                className="min-h-[380px]"
                note="Replace this with a high-impact hero visual when you add final assets."
              />
            </div>

            <div className="mt-4 grid grid-cols-3 gap-3">
              {project.metrics.map((metric) => (
                <div
                  key={metric.label}
                  className="rounded-[1.1rem] border border-ink/10 bg-white/52 p-3"
                >
                  <p className="text-xl tracking-[-0.04em] text-ink">
                    {metric.value}
                  </p>
                  <p className="mt-1 text-[0.58rem] uppercase leading-[1.35] tracking-[0.14em] text-ink/52">
                    {metric.label}
                  </p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </motion.article>
  );
}

type SceneNoteProps = {
  project: Project;
  index: number;
  active: boolean;
  onSelect: () => void;
};

function SceneNote({ project, index, active, onSelect }: SceneNoteProps) {
  return (
    <button
      type="button"
      onClick={onSelect}
      className={`relative w-full overflow-hidden rounded-[1.7rem] border p-5 text-left focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-ink/25 ${
        active ? "text-ink" : "text-ink/72"
      }`}
      style={
        active
          ? {
              borderColor: "rgba(24,21,18,0.08)",
              background: "rgba(255,255,255,0.74)",
              boxShadow: `0 0 0 1px rgba(255,255,255,0.42), 0 18px 36px rgba(24,21,18,0.08), 0 0 28px ${project.accentColor}20`,
            }
          : {
              borderColor: "rgba(24,21,18,0.08)",
              background: "rgba(255,255,255,0.5)",
              boxShadow: "0 12px 28px rgba(24,21,18,0.06)",
            }
      }
    >
      <div
        className="absolute inset-x-0 top-0 h-px"
        style={{
          background: active
            ? `linear-gradient(90deg, transparent, ${project.accentColor}cc, transparent)`
            : "linear-gradient(90deg, transparent, rgba(24,21,18,0.08), transparent)",
        }}
      />
      <div
        className="absolute inset-0"
        style={{
          background: active
            ? `radial-gradient(circle_at_86%_22%, ${project.accentColor}16, transparent 18%), radial-gradient(circle_at_top_left, rgba(255,255,255,0.82), transparent 42%)`
            : "radial-gradient(circle_at_top_left,rgba(255,255,255,0.78),transparent 42%)",
        }}
      />

      <div className="relative flex items-center justify-between text-[0.68rem] uppercase tracking-[0.22em]">
        <span className={active ? "text-ink/62" : "text-ink/42"}>Project 0{index + 1}</span>
        {active ? (
          <span
            className="h-2.5 w-2.5 rounded-full"
            style={{
              backgroundColor: project.accentColor,
              boxShadow: `0 0 18px ${project.accentColor}`,
            }}
          />
        ) : null}
      </div>
      <h3 className={`relative mt-4 text-2xl leading-tight ${active ? "text-ink" : "text-ink/78"}`}>
        {project.title}
      </h3>
      <p className={`relative mt-3 text-sm leading-6 ${active ? "text-ink/68" : "text-ink/50"}`}>
        {project.tagline}
      </p>
    </button>
  );
}

type StaticRevealProps = {
  projects: Project[];
  compact?: boolean;
};

function StaticReveal({ projects, compact = false }: StaticRevealProps) {
  return (
    <div className={compact ? "" : "section-shell"}>
      <SectionHeading
        eyebrow="Signature Scroll Scene"
        title="A high-impact reveal for when you want scrolling to feel like a directed sequence."
        description="On mobile and reduced-motion environments, the pinned stage collapses into clean stacked cards so the story stays intact without the heavy choreography."
      />

      <div className="mt-10 grid gap-6">
        {projects.map((project, index) => (
          <FadeIn
            key={project.slug}
            delay={Math.min(index * 0.08, 0.2)}
            className="rounded-[2rem] border border-ink/10 bg-white/60 p-5 shadow-editorial"
          >
            <div
              className="rounded-[1.8rem] border border-white/40 p-5 md:p-6"
              style={
                {
                  backgroundImage: `linear-gradient(135deg, ${project.accentColor}15 0%, rgba(255,255,255,0.7) 55%)`,
                } as CSSProperties
              }
            >
              <div className="grid gap-5 lg:grid-cols-[1fr_0.95fr] lg:items-center">
                <div>
                  <p className="text-[0.68rem] uppercase tracking-[0.22em] text-ink/48">
                    Project 0{index + 1}
                  </p>
                  <h3 className="mt-4 text-3xl leading-tight tracking-[-0.04em] text-ink">
                    {project.title}
                  </h3>
                  <p className="mt-3 text-base leading-7 text-ink/66">
                    {project.description}
                  </p>
                </div>

                <MediaFrame
                  label={`${project.title} preview`}
                  assetPath={project.coverImage}
                  caption={project.tagline}
                  tone={desktopTones[index % desktopTones.length]}
                  aspect="wide"
                />
              </div>
            </div>
          </FadeIn>
        ))}
      </div>
    </div>
  );
}

function getScenePeak(index: number, totalScenes: number) {
  if (totalScenes <= 1) {
    return 0.5;
  }

  return 0.18 + (0.64 * index) / (totalScenes - 1);
}

function getSceneRange(index: number, totalScenes: number) {
  const peak = getScenePeak(index, totalScenes);
  const step = totalScenes <= 1 ? 0.22 : 0.64 / (totalScenes - 1);
  const halfWindow = Math.min(0.22, step);

  return [
    Math.max(0, peak - halfWindow),
    peak,
    Math.min(1, peak + halfWindow),
  ] as const;
}

function getSceneRotations(index: number) {
  if (index % 2 === 0) {
    return [-7, -1, 6] as const;
  }

  return [8, 0, -8] as const;
}
