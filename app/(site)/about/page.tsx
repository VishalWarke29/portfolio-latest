import { FadeIn } from "@/components/motion/FadeIn";
import { MediaFrame } from "@/components/ui/MediaFrame";
import { PageIntro } from "@/components/ui/PageIntro";
import { aboutContent } from "@/data/about";
import { siteConfig } from "@/data/site";

const shellCardClassName =
  "rounded-[1.8rem] border border-ink/10 bg-white/55 p-6 shadow-float md:p-7";

const shellCardTightClassName =
  "rounded-[1.8rem] border border-ink/10 bg-white/55 p-6 shadow-float";

const canvasCardClassName =
  "rounded-[1.8rem] border border-ink/10 bg-canvas/75 p-6 shadow-float md:p-7";

const sectionEyebrowClassName =
  "text-[0.68rem] uppercase tracking-[0.22em] text-ink/48";

const tagClassName =
  "rounded-full border border-ink/10 px-3 py-2 text-sm text-ink/66";

function TimelineCard({
  period,
  title,
  subtitle,
  summary,
  delay,
  className,
}: {
  period: string;
  title: string;
  subtitle: string;
  summary: string;
  delay: number;
  className: string;
}) {
  return (
    <FadeIn delay={delay} className={className}>
      <p className={sectionEyebrowClassName}>{period}</p>
      <h2 className="mt-4 text-2xl leading-tight text-ink">{title}</h2>
      <p className="mt-2 text-sm uppercase tracking-[0.18em] text-ink/54">
        {subtitle}
      </p>
      <p className="mt-4 text-base leading-7 text-ink/68">{summary}</p>
    </FadeIn>
  );
}

function TagPanel({
  title,
  items,
  itemTone,
}: {
  title: string;
  items: string[];
  itemTone: "white" | "canvas";
}) {
  const itemClassName =
    itemTone === "canvas"
      ? `${tagClassName} bg-canvas/80`
      : `${tagClassName} bg-white/55`;

  return (
    <FadeIn className={shellCardTightClassName}>
      <p className={sectionEyebrowClassName}>{title}</p>
      <div className="mt-5 flex flex-wrap gap-2">
        {items.map((item) => (
          <span key={item} className={itemClassName}>
            {item}
          </span>
        ))}
      </div>
    </FadeIn>
  );
}

export default function AboutPage() {
  return (
    <>
      <PageIntro
        eyebrow="About"
        title="ML engineer and data scientist focused on production systems, retrieval, and backend infrastructure."
        description="My background spans GenAI, recommendation systems, computer vision, experimentation, and data engineering, with an emphasis on turning research ideas into reliable services."
      />

      <section className="section-shell py-12">
        <div className="grid gap-10 lg:grid-cols-[0.92fr_1.08fr] lg:items-start">
          <FadeIn>
            <MediaFrame
              assetPath={siteConfig.profileImage}
              tone="ink"
              aspect="portrait"
              className="min-h-[460px]"
            />
          </FadeIn>

          <div className="grid gap-6">
            {aboutContent.bio.map((paragraph, index) => (
              <FadeIn
                key={`bio-${index}`}
                delay={index * 0.06}
                className={shellCardClassName}
              >
                <p className="text-lg leading-8 text-ink/70">{paragraph}</p>
              </FadeIn>
            ))}

            <FadeIn className={shellCardClassName}>
              <p className={sectionEyebrowClassName}>Current focus</p>
              <div className="mt-4 flex flex-wrap gap-2">
                {siteConfig.capabilities.map((item) => (
                  <span
                    key={item}
                    className="rounded-full border border-ink/10 bg-canvas/80 px-3 py-1.5 text-xs uppercase tracking-[0.18em] text-ink/62"
                  >
                    {item}
                  </span>
                ))}
              </div>
            </FadeIn>
          </div>
        </div>
      </section>

      <section className="section-shell py-12">
        <div className="grid gap-6 lg:grid-cols-3">
          {aboutContent.experience.map((item, index) => (
            <TimelineCard
              key={`${item.period}-${item.role}`}
              period={item.period}
              title={item.role}
              subtitle={item.company}
              summary={item.summary}
              delay={index * 0.06}
              className={shellCardTightClassName}
            />
          ))}
        </div>
      </section>

      <section className="section-shell py-12">
        <div className="mb-8 max-w-3xl">
          <p className={sectionEyebrowClassName}>Education</p>
          <h2 className="mt-4 text-4xl leading-tight tracking-[-0.05em] text-ink md:text-5xl">
            Academic background and focused technical study.
          </h2>
        </div>

        <div className="grid gap-6 lg:grid-cols-2">
          {aboutContent.education.map((item, index) => (
            <TimelineCard
              key={`${item.period}-${item.degree}`}
              period={item.period}
              title={item.degree}
              subtitle={item.institution}
              summary={item.summary}
              delay={index * 0.06}
              className={canvasCardClassName}
            />
          ))}
        </div>
      </section>

      <section className="section-shell pb-20 pt-12">
        <div className="grid gap-6 lg:grid-cols-2">
          <TagPanel title="Skills" items={aboutContent.skills} itemTone="white" />
          <TagPanel title="Tools" items={aboutContent.tools} itemTone="canvas" />
        </div>
      </section>
    </>
  );
}
