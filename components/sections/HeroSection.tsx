import { HeroOrbPanel } from "@/components/three/HeroOrbPanel";
import { FadeIn } from "@/components/motion/FadeIn";
import { LinkButton } from "@/components/ui/LinkButton";
import { siteConfig } from "@/data/site";

export function HeroSection() {
  return (
    <section className="section-shell pb-16 pt-12 md:pb-20 md:pt-16 lg:pb-24">
      <div className="relative overflow-hidden rounded-[2.5rem] bg-[radial-gradient(circle_at_top_left,rgba(196,88,45,0.18),transparent_45%),radial-gradient(circle_at_bottom_right,rgba(18,95,92,0.16),transparent_42%),linear-gradient(180deg,rgba(255,255,255,0.45),rgba(255,255,255,0))] px-6 py-6 md:px-8 md:py-8 lg:px-10 lg:py-10">
        <div className="grid gap-8 lg:grid-cols-[minmax(0,1.18fr)_minmax(0,0.82fr)] lg:items-start xl:gap-12">
          <div>
            <FadeIn>
              <span className="eyebrow">ML Engineer • Data Scientist • Backend Systems</span>
            </FadeIn>
            <FadeIn delay={0.05}>
              <p className="mt-6 max-w-[13ch] text-balance font-display text-[clamp(2.5rem,5.8vw,5.8rem)] leading-[0.9] tracking-editorial text-ink">
                {siteConfig.title}
              </p>
            </FadeIn>
            <FadeIn delay={0.1}>
              <p className="mt-5 max-w-2xl text-base leading-7 text-ink/72 md:text-lg">
                {siteConfig.intro}
              </p>
            </FadeIn>

            <FadeIn
              delay={0.15}
              className="mt-8 flex flex-wrap items-center gap-3"
            >
              <LinkButton href={siteConfig.ctaLinks.primary.href}>
                {siteConfig.ctaLinks.primary.label}
              </LinkButton>
              <LinkButton href={siteConfig.ctaLinks.secondary.href} variant="secondary">
                {siteConfig.ctaLinks.secondary.label}
              </LinkButton>
            </FadeIn>
          </div>

          <FadeIn delay={0.2}>
            <HeroOrbPanel />
          </FadeIn>
        </div>
      </div>
    </section>
  );
}
