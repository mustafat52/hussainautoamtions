"use client";

import { useEffect, useRef, useState } from "react";

/**
 * The seven engineering layers as a stack that builds from the foundation up.
 * Click, hover or use ↑/↓ to read a layer; it also steps through them by itself while visible.
 */
export default function EngineeringStack({ layers }: { layers: [string, string][] }) {
  const n = layers.length;
  const [active, setActive] = useState(0);
  const [paused, setPaused] = useState(false);
  const [visible, setVisible] = useState(false);
  const [reduced, setReduced] = useState(true);
  const ref = useRef<HTMLDivElement>(null);

  useEffect(() => {
    setReduced(window.matchMedia("(prefers-reduced-motion: reduce)").matches);
    const el = ref.current;
    if (!el || typeof IntersectionObserver === "undefined") return;
    const io = new IntersectionObserver(([e]) => setVisible(e.isIntersecting), { threshold: 0.35 });
    io.observe(el);
    return () => io.disconnect();
  }, []);

  const auto = visible && !paused && !reduced;
  useEffect(() => {
    if (!auto) return;
    const t = setTimeout(() => setActive((a) => (a + 1) % n), 4200);
    return () => clearTimeout(t);
  }, [auto, active, n]);

  const onKey = (e: React.KeyboardEvent) => {
    if (e.key === "ArrowUp") { e.preventDefault(); setActive((a) => Math.min(n - 1, a + 1)); }
    if (e.key === "ArrowDown") { e.preventDefault(); setActive((a) => Math.max(0, a - 1)); }
  };

  // Foundation (§1) sits at the bottom, so render top-down in reverse order.
  const order = layers.map((_, i) => i).reverse();

  return (
    <div
      ref={ref}
      className="grid gap-8 md:grid-cols-[minmax(0,1fr)_minmax(0,1fr)] md:gap-10"
      onMouseEnter={() => setPaused(true)}
      onMouseLeave={() => setPaused(false)}
      onFocus={() => setPaused(true)}
      onBlur={() => setPaused(false)}
    >
      <div role="tablist" aria-orientation="vertical" aria-label="Engineering layers" onKeyDown={onKey} className="relative flex flex-col gap-1.5">
        {order.map((i, row) => {
          const on = active === i;
          const built = i <= active; // layers at or below the active one read as "built"
          return (
            <button
              key={layers[i][0]}
              role="tab"
              aria-selected={on}
              tabIndex={on ? 0 : -1}
              onClick={() => setActive(i)}
              onMouseEnter={() => setActive(i)}
              className="stack-layer relative flex items-center justify-between gap-3 overflow-hidden border px-4 py-3.5 text-left"
              data-on={on}
              data-built={built}
              style={{ "--d": `${(n - 1 - row) * 110 + 150}ms`, marginLeft: `${(n - 1 - i) * 0}px` } as React.CSSProperties}
            >
              <span className="stack-fill absolute inset-y-0 left-0 w-full origin-left bg-sun" aria-hidden="true" />
              <span className="relative font-display text-[15px] font-semibold tracking-tight">{layers[i][0]}</span>
              <span className="relative font-mono text-[11px]">§{i + 1}</span>
            </button>
          );
        })}
        <p className="mt-2 font-mono text-[10px] uppercase tracking-[0.14em] text-muted/70">Built from the foundation up ↑</p>
      </div>

      <div className="relative order-first min-h-[220px] border border-line bg-navy-deep p-6 md:order-none md:p-8">
        <span key={`bar-${active}`} className={`absolute inset-x-0 top-0 h-[2px] origin-left bg-sun ${auto ? "cf-bar-4" : ""}`} aria-hidden="true" />
        <div className="grid">
          {layers.map(([t, d], i) => (
            <div
              key={t}
              role="tabpanel"
              aria-hidden={active !== i}
              className={`col-start-1 row-start-1 transition-[opacity,transform] duration-500 ease-[cubic-bezier(0.22,1,0.36,1)] ${active === i ? "translate-y-0 opacity-100" : "pointer-events-none translate-y-3 opacity-0"}`}
            >
              <p className="font-display text-6xl font-semibold leading-none tracking-tight text-sun/90">§{i + 1}</p>
              <h3 className="mt-5 font-display text-2xl font-semibold tracking-tight sm:text-3xl">{t}</h3>
              <p className="mt-3 max-w-md text-[15px] leading-relaxed text-muted">{d}</p>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}