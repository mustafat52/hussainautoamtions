"use client";

import { useId, useRef, useState, type ReactNode } from "react";

/**
 * Phones only (< 768px): the content is folded away behind a toggle and can be opened and closed again.
 * Tablet and desktop: the toggle is hidden and the content is always shown, exactly as before.
 *
 * The toggle stays put above the content, so opening/closing never makes the page jump.
 * Content stays in the DOM (SEO / find-in-page friendly); while folded it is hidden from tab order and screen readers.
 */
export default function MobileMore({
  label,
  hideLabel = "Show less",
  children,
  className = "",
}: {
  label: string;
  hideLabel?: string;
  children: ReactNode;
  className?: string;
}) {
  const [open, setOpen] = useState(false);
  const id = useId();
  const root = useRef<HTMLDivElement>(null);
  const btn = useRef<HTMLButtonElement>(null);

  const toggle = () => {
    if (!open) {
      // Anything inside that was waiting to scroll into view should be visible the moment it's opened.
      root.current?.querySelectorAll(".reveal:not(.in)").forEach((el) => el.classList.add("in"));
    }
    setOpen(!open);
  };

  // Closing from the bottom link: bring the toggle back into view if it has scrolled off the top.
  const collapse = () => {
    setOpen(false);
    const b = btn.current;
    if (b && b.getBoundingClientRect().top < 0) {
      const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
      b.scrollIntoView({ block: "center", behavior: reduced ? "auto" : "smooth" });
    }
  };

  return (
    <div ref={root} data-open={open} className={`mm group/mm ${className}`}>
      <button
        ref={btn}
        type="button"
        aria-expanded={open}
        aria-controls={id}
        onClick={toggle}
        className="flex min-h-12 w-full items-center justify-between gap-4 border border-line-strong px-4 py-3 text-left transition-colors duration-300 hover:border-ink md:hidden"
      >
        <span className="mono-label !text-ink">{open ? hideLabel : label}</span>
        <span className="relative h-3.5 w-3.5 shrink-0" aria-hidden="true">
          <span className="absolute inset-x-0 top-1/2 h-0.5 -translate-y-1/2 bg-ink" />
          <span className="absolute inset-y-0 left-1/2 w-0.5 -translate-x-1/2 bg-ink transition-transform duration-500 ease-[cubic-bezier(0.22,1,0.36,1)] group-data-[open=true]/mm:rotate-90" />
        </span>
      </button>
      <div id={id} className="mm-body">
        <div className="mm-inner">
          {children}
          <button type="button" onClick={collapse} className="mono-label mt-8 inline-flex min-h-11 items-center gap-2 transition-colors hover:text-ink md:hidden">
            <span aria-hidden="true">↑</span> {hideLabel}
          </button>
        </div>
      </div>
    </div>
  );
}
