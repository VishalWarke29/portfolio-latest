"use client";

import { useState } from "react";
import { cn, withBasePath } from "@/lib/utils";

type MediaFrameProps = {
  label?: string;
  assetPath: string;
  caption?: string;
  note?: string;
  className?: string;
  tone?: "accent" | "teal" | "gold" | "ink";
  aspect?: "landscape" | "wide" | "portrait" | "square";
};

const toneClasses = {
  accent: "from-accent/25 via-accent/10 to-transparent",
  teal: "from-teal/25 via-teal/10 to-transparent",
  gold: "from-gold/25 via-gold/10 to-transparent",
  ink: "from-ink/15 via-ink/10 to-transparent",
};

const aspectClasses = {
  landscape: "aspect-[4/3]",
  wide: "aspect-[16/10]",
  portrait: "aspect-[4/5]",
  square: "aspect-square",
};

export function MediaFrame({
  label = "",
  assetPath,
  caption = "",
  note = "Drop your final image into this path later.",
  className,
  tone = "accent",
  aspect = "landscape",
}: MediaFrameProps) {
  const [loadedAsset, setLoadedAsset] = useState<string | null>(null);
  const [erroredAsset, setErroredAsset] = useState<string | null>(null);

  const normalizedAssetPath = assetPath.trim();
  const hasSource = normalizedAssetPath.length > 0;
  const hasAsset =
    hasSource &&
    loadedAsset === normalizedAssetPath &&
    erroredAsset !== normalizedAssetPath;
  const placeholderTitle = caption || label || "Image coming soon";
  const placeholderNote =
    caption || label
      ? note
      : "Add your final image to the asset path below to replace this placeholder.";
  const imageAlt = caption || label || "media preview";

  return (
    <div
      className={cn(
        "group relative overflow-hidden rounded-[2rem] border border-ink/10 bg-white/55 p-1 shadow-float",
        aspectClasses[aspect],
        className,
      )}
    >
      <div
        className={cn(
          "relative flex h-full flex-col justify-between overflow-hidden rounded-[1.8rem] bg-gradient-to-br",
          toneClasses[tone],
        )}
      >
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_top_left,rgba(255,255,255,0.85),rgba(255,255,255,0.18)_48%,transparent_70%)]" />

        {hasSource ? (
          // eslint-disable-next-line @next/next/no-img-element
          <img
            key={normalizedAssetPath}
            src={withBasePath(normalizedAssetPath)}
            alt={imageAlt}
            className={cn(
              "absolute inset-0 h-full w-full object-cover object-center transition duration-700",
              hasAsset ? "scale-100 opacity-100" : "scale-[1.04] opacity-0",
            )}
            onLoad={() => {
              setLoadedAsset(normalizedAssetPath);
              setErroredAsset((current) =>
                current === normalizedAssetPath ? null : current,
              );
            }}
            onError={() => {
              setErroredAsset(normalizedAssetPath);
              setLoadedAsset((current) =>
                current === normalizedAssetPath ? null : current,
              );
            }}
          />
        ) : null}

        <div
          className={cn(
            "absolute inset-0",
            hasAsset
              ? "bg-[linear-gradient(180deg,rgba(255,255,255,0.24),rgba(255,255,255,0.02)_30%,rgba(24,21,18,0.14)_100%)]"
              : "bg-[linear-gradient(115deg,transparent_0%,rgba(255,255,255,0.7)_48%,transparent_100%)] opacity-50",
          )}
        />
        <div className="absolute inset-4 rounded-[1.5rem] border border-white/40" />

        {hasAsset ? (
          <>
            <div className="absolute inset-0 bg-[radial-gradient(circle_at_top_left,rgba(255,255,255,0.24),transparent_42%),radial-gradient(circle_at_bottom_right,rgba(24,21,18,0.18),transparent_55%)]" />
            <div className="relative flex h-full flex-col justify-between p-5 md:p-6">
              {label ? (
                <div className="flex items-center gap-3 text-[0.68rem] uppercase tracking-[0.28em] text-white/78">
                  <span className="rounded-full border border-white/20 bg-black/12 px-3 py-1 backdrop-blur">
                    {label}
                  </span>
                </div>
              ) : (
                <div />
              )}

              {caption ? (
                <div className="max-w-sm rounded-[1.35rem] border border-white/18 bg-[rgba(246,238,224,0.74)] p-4 text-sm text-ink/78 shadow-[0_18px_60px_rgba(24,21,18,0.16)] backdrop-blur md:p-5">
                  <p className="text-base leading-6 text-ink md:text-lg">{caption}</p>
                </div>
              ) : (
                <div />
              )}
            </div>
          </>
        ) : (
          <>
            <div className="absolute inset-x-10 top-1/2 h-px bg-white/45" />
            <div className="absolute inset-y-10 left-1/2 w-px bg-white/45" />

            <div className="relative flex h-full flex-col justify-between p-6 md:p-8">
              {label ? (
                <div className="flex items-center justify-between gap-3 text-[0.68rem] uppercase tracking-[0.28em] text-ink/58">
                  <span>{label}</span>
                  <span>Image placeholder</span>
                </div>
              ) : (
                <div />
              )}

              <div
                className={cn(
                  "max-w-sm",
                  !caption &&
                    "rounded-[1.35rem] border border-ink/10 bg-white/58 p-4 shadow-[0_18px_60px_rgba(24,21,18,0.08)] md:p-5",
                  !label && !caption && "mx-auto text-center",
                )}
              >
                <p className="text-2xl leading-tight text-ink md:text-3xl">
                  {placeholderTitle}
                </p>
                <p className="mt-4 text-sm leading-6 text-ink/60">{placeholderNote}</p>
              </div>

              <div className="flex flex-col gap-2 rounded-[1.25rem] border border-ink/10 bg-white/60 p-4 text-xs text-ink/62">
                <span className="text-[0.65rem] uppercase tracking-[0.28em] text-ink/45">
                  Asset path
                </span>
                <code className="overflow-hidden text-ellipsis whitespace-nowrap font-medium text-ink/75">
                  {normalizedAssetPath || "No asset path configured"}
                </code>
              </div>
            </div>
          </>
        )}
      </div>
    </div>
  );
}
