import { LinkButton } from "@/components/ui/LinkButton";

export default function NotFound() {
  return (
    <div className="section-shell flex min-h-[70vh] flex-col items-start justify-center py-20">
      <span className="eyebrow">404</span>
      <h1 className="mt-6 text-5xl leading-[0.9] tracking-editorial text-ink md:text-7xl">
        This page drifted out of the layout.
      </h1>
      <p className="mt-5 max-w-xl text-lg leading-8 text-ink/68">
        Head back to the homepage or the projects index and keep exploring from
        there.
      </p>
      <div className="mt-8 flex gap-3">
        <LinkButton href="/portfolio">Back Home</LinkButton>
        <LinkButton href="/projects" variant="secondary">
          View Projects
        </LinkButton>
      </div>
    </div>
  );
}
