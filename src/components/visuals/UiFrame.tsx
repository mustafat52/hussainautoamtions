import type { ReactNode } from "react";

/** Neutral application window used to present interface visuals. Decorative. */
export default function UiFrame({
  title = "Business System",
  children,
  className = "",
}: {
  title?: string;
  children: ReactNode;
  className?: string;
}) {
  return (
    <div
      aria-hidden="true"
      className={`overflow-hidden rounded-[4px] border border-line-strong bg-surface shadow-[0_30px_70px_-34px_rgba(14,20,51,0.45)] ${className}`}
    >
      <div className="flex h-9 items-center gap-2 border-b border-line bg-surface px-3.5">
        <span className="h-2.5 w-2.5 rounded-full bg-ink/15" />
        <span className="h-2.5 w-2.5 rounded-full bg-ink/15" />
        <span className="h-2.5 w-2.5 rounded-full bg-ink/15" />
        <span className="mx-auto rounded-[3px] bg-ink/[0.05] px-3 py-0.5 text-[10px] text-subtle">{title}</span>
        <span className="w-9" />
      </div>
      {children}
    </div>
  );
}

export function Pill({ children, tone = "neutral", pulse = false }: { children: ReactNode; tone?: "neutral" | "accent" | "warn" | "ok"; pulse?: boolean }) {
  const tones = {
    neutral: "bg-ink/[0.06] text-muted",
    accent: "bg-accent-soft text-accent",
    warn: "bg-amber-400/20 text-amber-700",
    ok: "bg-emerald-400/15 text-emerald-700",
  } as const;
  return <span className={`inline-flex items-center rounded-[3px] px-1.5 py-0.5 text-[10px] font-medium ${tones[tone]} ${pulse ? "pulse-box" : ""}`}>{children}</span>;
}
