"use client";

import { motion, useScroll, useTransform } from "motion/react";
import { cn } from "@/lib/utils";

type BrandMarkProps = {
  className?: string;
  rotateOnScroll?: boolean;
};

export function BrandMark({
  className,
  rotateOnScroll = false,
}: BrandMarkProps) {
  const { scrollY } = useScroll();
  const rotate = useTransform(scrollY, (value) => value * 0.12);

  return (
    <span
      aria-hidden="true"
      className={cn(
        "relative flex h-11 w-11 items-center justify-center overflow-hidden rounded-full border border-ink/10 bg-[linear-gradient(180deg,rgba(255,255,255,0.82),rgba(233,224,208,0.72))] shadow-[inset_0_1px_0_rgba(255,255,255,0.7),0_10px_20px_rgba(24,21,18,0.06)]",
        className,
      )}
    >
      <motion.span
        className="absolute inset-0"
        style={rotateOnScroll ? { rotate } : undefined}
      >
        <span className="absolute inset-[7px] rounded-full border border-ink/8" />
        <span className="absolute left-1/2 top-1/2 h-px w-5 -translate-x-1/2 -translate-y-1/2 -rotate-[28deg] bg-ink/24" />
        <span className="absolute left-1/2 top-1/2 h-px w-4 -translate-x-1/2 -translate-y-1/2 rotate-[38deg] bg-ink/18" />
        <span className="absolute left-[10px] top-[13px] h-1.5 w-1.5 rounded-full bg-teal" />
        <span className="absolute right-[11px] top-[12px] h-1.5 w-1.5 rounded-full bg-accent" />
        <span className="absolute bottom-[10px] left-1/2 h-1.5 w-1.5 -translate-x-1/2 rounded-full bg-gold" />
        <span className="absolute left-1/2 top-1/2 h-5 w-5 -translate-x-1/2 -translate-y-1/2 rounded-full border border-ink/6 bg-white/18 blur-[1px]" />
      </motion.span>
    </span>
  );
}
