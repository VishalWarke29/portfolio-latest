import Link from "next/link";
import { LinkButton } from "@/components/ui/LinkButton";
import { BrandMark } from "@/components/ui/BrandMark";
import { siteConfig } from "@/data/site";

export function SiteHeader() {
  const headerNavItems = siteConfig.navItems.filter(
    (item) => item.href !== siteConfig.ctaLinks.secondary.href,
  );

  return (
    <header className="sticky top-0 z-50 px-4 pt-4 md:px-6">
      <div className="mx-auto flex max-w-[1440px] flex-wrap items-center justify-between gap-4 rounded-[1.75rem] border border-ink/10 bg-canvas/80 px-5 py-4 backdrop-blur-xl md:px-6">
        <Link href="/portfolio" className="flex items-center gap-3">
          <BrandMark rotateOnScroll />
          <div>
            <p className="text-sm font-medium uppercase tracking-[0.22em] text-ink/68">
              {siteConfig.name}
            </p>
            <p className="text-xs text-ink/46">{siteConfig.role}</p>
          </div>
        </Link>

        <nav
          aria-label="Primary"
          className="flex flex-wrap items-center justify-center gap-2"
        >
          {headerNavItems.map((item) => (
            <Link
              key={item.href}
              href={item.href}
              className="rounded-full px-4 py-2 text-sm text-ink/66 transition duration-300 hover:bg-white/60 hover:text-ink"
            >
              {item.label}
            </Link>
          ))}
        </nav>

        <div className="flex flex-wrap items-center gap-2">
          <LinkButton
            href={siteConfig.ctaLinks.resume.href}
            variant="ghost"
            newTab
          >
            {siteConfig.ctaLinks.resume.label}
          </LinkButton>
          <LinkButton href={siteConfig.ctaLinks.secondary.href}>
            {siteConfig.ctaLinks.secondary.label}
          </LinkButton>
        </div>
      </div>
    </header>
  );
}
