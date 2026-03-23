import { ProjectCard } from "@/components/ui/ProjectCard";
import { SectionHeading } from "@/components/ui/SectionHeading";
import type { Project } from "@/types/content";

type SelectedWorkSectionProps = {
  projects: Project[];
};

export function SelectedWorkSection({ projects }: SelectedWorkSectionProps) {
  return (
    <section className="section-shell py-20">
      <SectionHeading
        eyebrow="Selected Work"
        title="Systems work across retrieval, speech, recommendation, and applied AI."
        description="The focus here is on real engineering constraints: serving, evaluation, latency, deployment, and product-facing ML systems."
      />

      <div className="mt-12 grid gap-6 lg:grid-cols-2">
        {projects.map((project, index) => (
          <ProjectCard
            key={project.slug}
            project={project}
            index={index}
            className={index === 0 ? "lg:col-span-2" : ""}
          />
        ))}
      </div>
    </section>
  );
}
