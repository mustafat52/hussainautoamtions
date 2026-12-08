"use client";

import { useEffect, useRef, useState } from "react";

const d = (ms: number) => ({ "--d": `${ms}ms` }) as React.CSSProperties;

const CHIPS: { t: string; c: [number, number, number] }[] = [
  { t: "operations", c: [-70, -46, -8] },
  { t: "information", c: [10, 58, 6] },
  { t: "workflows", c: [80, -34, -5] },
];

/**
 * The statement as a short story: the "tools" idea is struck out, the engineering idea is built in its place,
 * and the three things it unifies (operations, information, workflows) fly together. Plays once when seen; can be replayed.
 * The full sentence stays in the DOM as real text.
 */
export default function Tagline() {
  const ref = useRef<HTMLElement>(null);
  const [run, setRun] = useState(false);
  const [round, setRound] = useState(0);

  useEffect(() => {
    const el = ref.current;
    if (!el || typeof IntersectionObserver === "undefined") {
      setRun(true);
      return;
    }
    const io = new IntersectionObserver(
      ([e]) => {
        if (e.isIntersecting) {
          setRun(true);
          io.disconnect();
        }
      },
      { threshold: 0.45 },
    );
    io.observe(el);
    return () => io.disconnect();
  }, []);

  return (
    <section ref={ref} aria-label="Our approach in one sentence" className={`border-y border-line bg-surface ${run ? "run" : ""}`}>
      <div key={round} className="container-x py-24 sm:py-32">
        <div className="fx-up" style={d(100)}>
          <p className="tg-dim font-display text-2xl font-medium leading-snug tracking-tight sm:text-4xl" style={d(1700)}>
            We don’t just{" "}
            <span className="relative inline-block">
              connect applications
              <span aria-hidden="true" className="fx-grow-x absolute left-0 top-[56%] h-[3px] w-full bg-sun" style={d(800)} />
            </span>{" "}
            or{" "}
            <span className="relative inline-block">
              automate individual tasks
              <span aria-hidden="true" className="fx-grow-x absolute left-0 top-[56%] h-[3px] w-full bg-sun" style={d(1250)} />
            </span>
            .
          </p>
        </div>

        <p className="mt-8 max-w-4xl font-display text-4xl font-semibold leading-[1.05] tracking-[-0.03em] [text-wrap:balance] sm:text-6xl lg:text-7xl">
          <span className="fx-up inline-block" style={d(1900)}>We engineer</span>{" "}
          <em className="fx-up mark inline-block" style={{ ...d(2200), fontFamily: "var(--font-serif)", fontStyle: "italic", fontWeight: 400 }}>custom business systems</em>
        </p>

        <div className="mt-10 flex flex-wrap items-center gap-x-3 gap-y-4">
          <span className="fx-up font-display text-xl text-muted sm:text-2xl" style={d(2500)}>that bring your</span>
          {CHIPS.map((c, i) => (
            <span key={c.t} className="inline-flex items-center gap-3">
              <span
                className="tg-chip border border-line-strong bg-bg px-4 py-2 font-display text-xl font-semibold tracking-tight sm:text-2xl"
                style={{ ...d(2800 + i * 120), "--cx": `${c.c[0]}px`, "--cy": `${c.c[1]}px`, "--cr": `${c.c[2]}deg` } as React.CSSProperties}
              >
                {c.t}
              </span>
              {i < CHIPS.length - 1 && <span aria-hidden="true" className="fx-grow-x hidden h-0.5 w-8 bg-sun sm:block lg:w-12" style={d(3900 + i * 300)} />}
            </span>
          ))}
          <span className="fx-grow-x hidden h-0.5 w-10 bg-sun sm:block" aria-hidden="true" style={d(4500)} />
          <span className="fx-pop font-display text-4xl font-semibold text-sun sm:text-5xl" style={{ ...d(4800), fontFamily: "var(--font-serif)", fontStyle: "italic", fontWeight: 400 }}>together.</span>
        </div>

        <div className="mt-12 flex flex-wrap items-center justify-between gap-4">
          <p className="mono-label flex items-center gap-2.5 !text-sun">
            <span className="h-2 w-2 bg-sun" aria-hidden="true" />
            {["automate.", "simplify.", "grow."].map((w, i) => (
              <span key={w} className="fx-up" style={d(5400 + i * 300)}>{w}</span>
            ))}
          </p>
          <button type="button" onClick={() => setRound((r) => r + 1)} className="mono-label fx-up transition-colors hover:text-ink" style={d(6600)}>
            ↻ Replay
          </button>
        </div>
      </div>
    </section>
  );
}