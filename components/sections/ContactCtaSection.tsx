import { FadeIn } from "@/components/motion/FadeIn";
import { LinkButton } from "@/components/ui/LinkButton";
import { siteConfig } from "@/data/site";

export function ContactCtaSection() {
  return (
    <section className="section-shell py-20">
      <FadeIn className="relative overflow-hidden rounded-[2.4rem] border border-white/10 bg-ink p-8 text-white shadow-[0_36px_120px_rgba(12,10,8,0.24)] md:p-10 lg:p-12">
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_top_left,rgba(196,88,45,0.25),transparent_32%),radial-gradient(circle_at_bottom_right,rgba(18,95,92,0.22),transparent_36%)]" />
        <div className="relative grid gap-10 lg:grid-cols-[1.1fr_0.9fr] lg:items-end">
          <div>
            <span className="eyebrow border-white/10 bg-white/5 text-white/70">
              Contact
            </span>
            <h2 className="mt-6 max-w-2xl text-balance text-4xl leading-[0.94] tracking-editorial text-white md:text-6xl">
              Open to ML systems, backend engineering, and applied AI collaborations.
            </h2>
            <p className="mt-5 max-w-xl text-base leading-7 text-white/72 md:text-lg">
              This section is for project inquiries, engineering roles, research
              collaborations, and conversations around production-ready machine
              learning systems.
            </p>
          </div>

          <div className="flex flex-wrap gap-3 lg:justify-end">
            <LinkButton href={siteConfig.ctaLinks.secondary.href} variant="light">
              Start a Project
            </LinkButton>
            <LinkButton
              href={siteConfig.ctaLinks.resume.href}
              variant="secondary"
              newTab
            >
              {siteConfig.ctaLinks.resume.label}
            </LinkButton>
          </div>
        </div>
      </FadeIn>
    </section>
  );
}
