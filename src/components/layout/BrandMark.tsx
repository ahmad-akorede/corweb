import Link from "next/link";
import { cn } from "@/lib/cn";

interface BrandMarkProps {
  className?: string;
  compact?: boolean;
  tone?: "default" | "inverse";
}

export function BrandMark({
  className,
  compact = false,
  tone = "default",
}: BrandMarkProps) {
  const inverse = tone === "inverse";

  return (
    <Link
      href="/"
      className={cn(
        "group inline-flex items-center gap-3 focus-visible:outline-none",
        className,
      )}
      aria-label="Cordova Business Solution Limited home"
    >
      <span
        aria-hidden="true"
        className={cn(
          "flex h-9 w-9 items-center justify-center rounded-md text-sm font-semibold text-white transition-colors",
          inverse
            ? "bg-accent group-hover:bg-accent-hover"
            : "bg-primary group-hover:bg-primary-hover",
        )}
      >
        C
      </span>
      <span className="flex flex-col leading-tight">
        <span
          className={cn(
            "font-heading text-base font-semibold tracking-tight",
            inverse ? "text-white" : "text-navy",
          )}
        >
          Cordova
        </span>
        {!compact ? (
          <span
            className={cn(
              "text-[11px] tracking-[0.04em] uppercase",
              inverse ? "text-white/60" : "text-muted",
            )}
          >
            Business Solution
          </span>
        ) : null}
      </span>
    </Link>
  );
}
