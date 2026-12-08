import type { ReactNode } from "react";
import Reveal from "./Reveal";

/**
 * Editorial layout: a narrow margin column carries the section label, the wide column carries the content.
 * `tone="navy"` switches the section to the deep-navy ground (tokens re-map via .on-navy).
 */
export default function Section({
  id,
  label,
  title,
  intro,
  children,
  tone = "paper",
  className = "",
}: {
  id?: string;
  label: string;
  title: ReactNode;
  intro?: ReactNode;
  children?: ReactNode;
  tone?: "paper" | "white" | "navy";
  className?: string;
}) {
  const ground = tone === "navy" ? "on-navy bg-navy" : tone === "white" ? "bg-surface" : "";
  return (
    <section id={id} className={`relative ${ground} ${className}`}>
      <div className="container-x py-24 sm:py-32">
        <div className="grid gap-8 lg:grid-cols-[168px_minmax(0,1fr)] lg:gap-12">
          <Reveal>
            <p className="mono-label flex items-center gap-2.5 lg:pt-4">
              <span className="label-dot h-2 w-2 bg-sun" aria-hidden="true" />
              {label}
            </p>
          </Reveal>
          <div className="min-w-0">
            <Reveal anim="wipe" className="max-w-3xl">
              <h2 className="h2">{title}</h2>
              {intro && <p className="lead mt-6 max-w-2xl">{intro}</p>}
            </Reveal>
            {children}
          </div>
        </div>
      </div>
    </section>
  );
}
