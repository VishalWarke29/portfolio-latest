import Link from "next/link";
import { siteConfig } from "@/data/site";

export function SiteFooter() {
  return (
    <footer className="section-shell pb-10 pt-20">
      <div className="rounded-[2rem] border border-ink/10 bg-white/55 p-8 shadow-float md:p-10">
        <div className="grid gap-10 lg:grid-cols-[1.15fr_0.85fr]">
          <div>
            <h2 className="max-w-2xl text-4xl leading-[0.95] tracking-editorial text-ink md:text-5xl">
              Applied ML, backend systems, and production-focused engineering.
            </h2>
            <p className="mt-5 max-w-xl text-base leading-7 text-ink/66">
              I am Vishal Warke, an ML engineer focused on GenAI, retrieval,
              speech, recommendation, and backend services, with an emphasis on
              latency, reliability, and real product impact.
            </p>
          </div>

          <div className="grid gap-8 md:grid-cols-2">
            <div>
              <p className="text-xs uppercase tracking-[0.22em] text-ink/48">
                Navigate
              </p>
              <div className="mt-4 flex flex-col gap-3 text-sm text-ink/66">
                {siteConfig.navItems.map((item) => (
                  <Link
                    key={item.href}
                    href={item.href}
                    className="transition hover:text-ink"
                  >
                    {item.label}
                  </Link>
                ))}
              </div>
            </div>

            <div>
              <p className="text-xs uppercase tracking-[0.22em] text-ink/48">
                Connect
              </p>
              <div className="mt-4 flex flex-col gap-3 text-sm text-ink/66">
                <a
                  href={`mailto:${siteConfig.email}`}
                  className="transition hover:text-ink"
                >
                  Email
                </a>
                {siteConfig.socialLinks.map((item) => (
                  <a
                    key={item.href}
                    href={item.href}
                    className="transition hover:text-ink"
                    target="_blank"
                    rel="noreferrer"
                  >
                    {item.label}
                  </a>
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>
    </footer>
  );
}
