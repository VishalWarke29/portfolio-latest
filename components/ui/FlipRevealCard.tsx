"use client";

import { useState } from "react";
import { cn } from "@/lib/utils";

type FlipRevealCardProps = {
  label: string;
  value: string;
  className?: string;
};

export function FlipRevealCard({
  label,
  value,
  className,
}: FlipRevealCardProps) {
  const [flipped, setFlipped] = useState(false);

  return (
    <button
      type="button"
      onClick={() => setFlipped((current) => !current)}
      aria-pressed={flipped}
      className={cn(
        "group relative h-[4.5rem] w-full text-left [perspective:1600px]",
        className,
      )}
    >
      <div
        className={cn(
          "relative h-full w-full transition duration-500 [transform-style:preserve-3d]",
          flipped ? "[transform:rotateY(180deg)]" : "",
        )}
      >
        <div
          className="absolute inset-0 flex h-full items-center justify-start rounded-[1.4rem] border border-ink/10 bg-white/60 px-5 py-4 [backface-visibility:hidden]"
          style={{
            boxShadow: flipped
              ? "0 18px 44px rgba(24,21,18,0.12)"
              : "0 12px 30px rgba(24,21,18,0.06)",
          }}
        >
          <p className="text-lg text-ink">{label}</p>
        </div>

        <div
          className="absolute inset-0 flex h-full items-center justify-start rounded-[1.4rem] border border-ink/10 bg-white/70 px-5 py-4 [backface-visibility:hidden] [transform:rotateY(180deg)]"
          style={{
            boxShadow: "0 20px 50px rgba(24,21,18,0.12)",
          }}
        >
          <p className="truncate text-lg text-ink">{value}</p>
        </div>
      </div>
    </button>
  );
}
