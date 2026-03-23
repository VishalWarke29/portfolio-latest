import { siteConfig } from "@/data/site";

const marqueeItems = [...siteConfig.capabilities, ...siteConfig.capabilities];

export function CapabilityMarquee() {
  return (
    <section className="section-shell pb-8">
      <div className="mask-fade overflow-hidden rounded-full border border-ink/10 bg-white/55 py-4 shadow-float">
        <div className="marquee-track flex w-max items-center gap-3 pl-4">
          {marqueeItems.map((item, index) => (
            <div
              key={`${item}-${index}`}
              className="flex items-center gap-3 rounded-full border border-ink/10 bg-canvas/70 px-4 py-2 text-xs uppercase tracking-[0.24em] text-ink/58"
            >
              <span>{item}</span>
              <span className="h-1 w-1 rounded-full bg-accent/60" />
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

