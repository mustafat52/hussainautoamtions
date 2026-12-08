"use client";

import { useEffect, useRef, useState } from "react";

type Stage = { key: string; label: string; text: string };

/**
 * Problem → Solution → Result, one short panel at a time.
 * Auto-advances while visible (unless hovered/focused or reduced motion); tabs stay clickable.
 * All panels remain in the DOM and share one grid cell so the height never jumps.
 */
export default function CaseFlow({ problem, solution, outcome }: { problem?: string; solution?: string; outcome?: string }) {
  const stages: Stage[] = [
    problem && { key: "p", label: "Problem", text: problem },
    solution && { key: "s", label: "Solution", text: solution },
    outcome && { key: "r", label: "Result", text: outcome },
  ].filter(Boolean) as Stage[];

  const [i, setI] = useState(0);
  const [paused, setPaused] = useState(false);
  const [visible, setVisible] = useState(false);
  const [reduced, setReduced] = useState(true);
  const ref = useRef<HTMLDivElement>(null);

  useEffect(() => {
    setReduced(window.matchMedia("(prefers-reduced-motion: reduce)").matches);
    const el = ref.current;
    if (!el || typeof IntersectionObserver === "undefined") return;
    const io = new IntersectionObserver(([e]) => setVisible(e.isIntersecting), { threshold: 0.4 });
    io.observe(el);
    return () => io.disconnect();
  }, []);

  const auto = visible && !paused && !reduced && stages.length > 1;
  useEffect(() => {
    if (!auto) return;
    const t = setTimeout(() => setI((n) => (n + 1) % stages.length), 5200);
    return () => clearTimeout(t);
  }, [auto, i, stages.length]);

  if (stages.length === 0) return null;

  return (
    <div
      ref={ref}
      onMouseEnter={() => setPaused(true)}
      onMouseLeave={() => setPaused(false)}
      onFocus={() => setPaused(true)}
      onBlur={() => setPaused(false)}
    >
      <div role="tablist" aria-label="Case study story" className="grid gap-2" style={{ gridTemplateColumns: `repeat(${stages.length}, minmax(0, 1fr))` }}>
        {stages.map((s, n) => (
          <button
            key={s.key}
            role="tab"
            id={`cf-${s.key}-${n}`}
            aria-selected={i === n}
            onClick={() => setI(n)}
            className={`relative overflow-hidden border-t-2 pt-3 text-left transition-colors duration-300 ${i === n ? "border-ink" : "border-line-strong hover:border-ink/60"}`}
          >
            <span className={`font-mono text-[11px] uppercase tracking-[0.14em] ${i === n ? "text-sun" : "text-muted"}`}>0{n + 1}</span>
            <span className={`block font-display text-lg font-semibold tracking-tight transition-opacity duration-300 ${i === n ? "opacity-100" : "opacity-50"}`}>{s.label}</span>
            {i === n && auto && <span key={`${i}-bar`} className="cf-bar absolute inset-x-0 top-[-2px] h-[2px] bg-sun" />}
          </button>
        ))}
      </div>
      <div className="mt-5 grid">
        {stages.map((s, n) => (
          <p
            key={s.key}
            role="tabpanel"
            aria-labelledby={`cf-${s.key}-${n}`}
            aria-hidden={i !== n}
            className={`col-start-1 row-start-1 max-w-xl font-display text-xl leading-snug tracking-tight transition-[opacity,transform] duration-500 ease-[cubic-bezier(0.22,1,0.36,1)] sm:text-2xl ${i === n ? "translate-y-0 opacity-100" : "pointer-events-none translate-y-3 opacity-0"} ${s.key === "r" ? "text-ink" : "text-ink/85"}`}
          >
            {s.text}
          </p>
        ))}
      </div>
    </div>
  );
}