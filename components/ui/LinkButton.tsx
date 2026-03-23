import type { ReactNode } from "react";
import Link from "next/link";
import { cn, isStaticAssetPath, withBasePath } from "@/lib/utils";

type LinkButtonProps = {
  href: string;
  children: ReactNode;
  variant?: "primary" | "secondary" | "ghost" | "light";
  className?: string;
  newTab?: boolean;
};

const variantClasses = {
  primary:
    "bg-ink text-canvas hover:bg-ink/90 focus-visible:outline-ink/40",
  secondary:
    "border border-ink/10 bg-white/55 text-ink hover:border-ink/20 hover:bg-white/80 focus-visible:outline-ink/25",
  ghost:
    "border border-transparent bg-transparent text-ink hover:border-ink/10 hover:bg-white/45 focus-visible:outline-ink/20",
  light:
    "border border-white/15 bg-white/10 text-white hover:border-white/25 hover:bg-white/15 focus-visible:outline-white/25",
};

export function LinkButton({
  href,
  children,
  variant = "primary",
  className,
  newTab = false,
}: LinkButtonProps) {
  const isExternal =
    href.startsWith("http://") ||
    href.startsWith("https://") ||
    href.startsWith("mailto:");
  const isStaticAsset = isStaticAssetPath(href);
  const shouldOpenInNewTab = newTab || isExternal;
  const classNames = cn(
    "inline-flex items-center justify-center gap-2 rounded-full px-5 py-3 text-sm font-medium tracking-[0.02em] transition duration-300 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2",
    variantClasses[variant],
    className,
  );

  if (isExternal || isStaticAsset) {
    return (
      <a
        href={isStaticAsset ? withBasePath(href) : href}
        className={classNames}
        target={shouldOpenInNewTab ? "_blank" : undefined}
        rel={shouldOpenInNewTab ? "noreferrer" : undefined}
      >
        {children}
      </a>
    );
  }

  return (
    <Link
      href={href}
      className={classNames}
      target={shouldOpenInNewTab ? "_blank" : undefined}
      rel={shouldOpenInNewTab ? "noreferrer" : undefined}
    >
      {children}
    </Link>
  );
}
