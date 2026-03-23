import { PageIntro } from "@/components/ui/PageIntro";
import { ProjectCard } from "@/components/ui/ProjectCard";
import { projects } from "@/data/projects";

export default function ProjectsPage() {
  return (
    <>
      <PageIntro
        eyebrow="Projects"
        title="Projects across ML systems, backend APIs, retrieval, and applied experimentation."
        description="These case studies combine shipped work and technical builds across GenAI, recommendation systems, multimodal ML, and infrastructure-focused engineering."
      />

      <section className="section-shell pb-20 pt-12">
        <div className="grid gap-6 lg:grid-cols-2">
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
    </>
  );
}
