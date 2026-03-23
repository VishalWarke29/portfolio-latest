"use client";

import Link from "next/link";
import { motion, useReducedMotion } from "motion/react";
import { useState } from "react";
import { siteConfig } from "@/data/site";
import { BrandMark } from "@/components/ui/BrandMark";
import { withBasePath } from "@/lib/utils";

export function PageEntryIntro() {
  const shouldReduceMotion = useReducedMotion();

  return (
    <section
      aria-label="Intro animation"
      className="relative min-h-screen overflow-hidden bg-[linear-gradient(180deg,rgba(246,238,224,0.97),rgba(246,238,224,0.94))]"
    >
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_top_left,rgba(196,88,45,0.16),transparent_28%),radial-gradient(circle_at_72%_22%,rgba(18,95,92,0.14),transparent_24%),radial-gradient(circle_at_bottom_right,rgba(184,148,76,0.12),transparent_26%)]" />

      <div className="section-shell relative flex min-h-screen items-center justify-center py-8">
        <motion.div
          initial={{ opacity: 0, y: shouldReduceMotion ? 0 : 26, scale: shouldReduceMotion ? 1 : 0.98 }}
          animate={{ opacity: 1, y: 0, scale: 1 }}
          transition={{
            duration: shouldReduceMotion ? 0.2 : 0.8,
            ease: [0.22, 1, 0.36, 1],
          }}
          className="relative w-full max-w-[1320px] overflow-hidden rounded-[2.6rem] border border-ink/10 bg-white/45 shadow-[0_28px_100px_rgba(24,21,18,0.12)]"
        >
          <div className="absolute inset-0 bg-[linear-gradient(180deg,rgba(255,255,255,0.42),rgba(255,255,255,0.16))]" />
          <div className="relative grid min-h-[88vh] gap-8 p-6 md:p-8 lg:grid-cols-[0.88fr_1.12fr] lg:items-center lg:p-10">
            <div className="flex flex-col justify-center">
              <h1 className="max-w-[10ch] text-balance font-display text-[clamp(3.4rem,8vw,7.8rem)] leading-[0.86] tracking-editorial text-ink">
                Building ML systems that ship.
              </h1>
              <p className="mt-5 max-w-xl text-base leading-7 text-ink/68 md:text-lg">
                I am Vishal Warke, an ML engineer focused on GenAI, retrieval,
                speech, recommendation, and backend services, with an emphasis on
                latency, reliability, and real product impact.
              </p>

              <div className="mt-8 flex flex-wrap items-center gap-4 text-[0.72rem] uppercase tracking-[0.22em] text-ink/52">
                <span>{siteConfig.name}</span>
                <span className="h-1 w-1 rounded-full bg-ink/25" />
                <span>ML, backend, systems</span>
              </div>

              <Link
                href="/portfolio"
                className="mt-8 inline-flex w-fit items-center rounded-full border border-ink/12 bg-ink px-5 py-3 text-[0.72rem] uppercase tracking-[0.2em] text-canvas transition duration-300 hover:bg-ink/90"
              >
                Enter now
              </Link>
            </div>

            <div className="relative overflow-hidden rounded-[2.2rem] border border-white/45 bg-[linear-gradient(180deg,rgba(255,255,255,0.42),rgba(255,255,255,0.12))]">
              <div className="absolute inset-0 bg-[radial-gradient(circle_at_top_left,rgba(196,88,45,0.16),transparent_24%),radial-gradient(circle_at_bottom_right,rgba(18,95,92,0.16),transparent_24%),linear-gradient(180deg,rgba(255,255,255,0.22),rgba(255,255,255,0.02))]" />
              <ProfileIntroPanel compact={Boolean(shouldReduceMotion)} />
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}

function ProfileIntroPanel({ compact = false }: { compact?: boolean }) {
  const [imageError, setImageError] = useState(false);
  const hasImage = !imageError;

  return (
    <div
      aria-hidden="true"
      className={`relative overflow-hidden ${compact ? "h-[320px]" : "h-[540px]"}`}
    >
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_top_left,rgba(255,255,255,0.72),transparent_42%),radial-gradient(circle_at_bottom_right,rgba(196,88,45,0.16),transparent_28%),linear-gradient(180deg,rgba(255,255,255,0.18),rgba(255,255,255,0.04))]" />

      {hasImage ? (
        <>
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img
            src={withBasePath(siteConfig.profileImage)}
            alt={siteConfig.name}
            className="absolute inset-0 h-full w-full object-cover object-center"
            onError={() => setImageError(true)}
          />
          <div className="absolute inset-0 bg-[linear-gradient(180deg,rgba(255,255,255,0.04),rgba(24,21,18,0.12)_100%)]" />
          <div className="absolute bottom-6 left-6 right-6 flex items-center justify-center rounded-[1.4rem] border border-white/20 bg-[rgba(246,238,224,0.74)] px-4 py-5 text-center shadow-[0_18px_50px_rgba(24,21,18,0.14)] backdrop-blur">
            <p className="text-lg text-ink md:text-xl">Vishal Warke ,USC</p>
          </div>
        </>
      ) : (
        <div className="flex h-full items-center justify-center p-6">
          <div className="w-full max-w-[28rem] rounded-[2rem] border border-ink/10 bg-white/68 p-6 text-center shadow-[0_18px_60px_rgba(24,21,18,0.08)]">
            <BrandMark className="mx-auto h-28 w-28" />
            <p className="mt-5 text-2xl text-ink">Add your profile photo</p>
            <p className="mt-3 text-sm leading-6 text-ink/62">
              Save your image at
              <br />
              <code className="font-medium text-ink/78">
                public/images/profile/profile.jpeg
              </code>
            </p>
          </div>
        </div>
      )}
    </div>
  );
}
