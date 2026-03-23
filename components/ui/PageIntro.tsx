import type { ReactNode } from "react";
import { FadeIn } from "@/components/motion/FadeIn";
import { cn } from "@/lib/utils";

type PageIntroProps = {
  eyebrow: string;
  title: string;
  description: string;
  children?: ReactNode;
  align?: "left" | "center";
};

export function PageIntro({
  eyebrow,
  title,
  description,
  children,
  align = "left",
}: PageIntroProps) {
  return (
    <section className="section-shell pt-14 md:pt-20 lg:pt-24">
      <FadeIn
        className={cn(
          "max-w-4xl",
          align === "center" ? "mx-auto text-center" : "",
        )}
      >
        <span className="eyebrow">{eyebrow}</span>
        <h1 className="mt-6 text-balance text-5xl leading-[0.9] tracking-editorial text-ink md:text-7xl">
          {title}
        </h1>
        <p className="mt-6 max-w-3xl text-lg leading-8 text-ink/72">
          {description}
        </p>
        {children ? <div className="mt-10">{children}</div> : null}
      </FadeIn>
    </section>
  );
}

