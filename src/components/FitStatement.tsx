"use client";

import { useEffect, useRef, useState } from "react";

const d = (ms: number) => ({ "--d": `${ms}ms` }) as React.CSSProperties;

// Eight points each so the rigid slot can morph into the shape that wraps the business.
const RECT = "M130 70 L180 70 L230 70 L230 110 L230 150 L180 150 L130 150 L130 110 Z";
const FIT = "M142 45 L208 32 L265 78 L278 132 L236 188 L170 174 L118 186 L98 112 Z";
const BIZ = "150,60 205,48 250,85 262,130 225,172 170,160 128,170 112,112";

/**
 * Main philosophy tagline as a story: the business is forced into a rigid software slot (doesn't fit),
 * then the slot reshapes itself around the business. Plays once when seen; can be replayed.
 */
export default function FitStatement() {
  const ref = useRef<HTMLDivElement>(null);
  const svg = useRef<SVGSVGElement>(null);
  const [run, setRun] = useState(false);
  const [round, setRound] = useState(0);
  const [reduced, setReduced] = useState(false);

  useEffect(() => {
    setReduced(window.matchMedia("(prefers-reduced-motion: reduce)").matches);
    const el = ref.current;
    if (!el || typeof IntersectionObserver === "undefined") return setRun(true);
    const io = new IntersectionObserver(([e]) => e.isIntersecting && (setRun(true), io.disconnect()), { threshold: 0.45 });
    io.observe(el);
    return () => io.disconnect();
  }, []);

  useEffect(() => {
    if (!run || reduced) return;
    const t = setTimeout(() => {
      svg.current?.querySelectorAll<SVGAnimateElement>("animate.morph").forEach((a) => a.beginElement());
    }, 2500);
    return () => clearTimeout(t);
  }, [run, round, reduced]);

  return (
    <div ref={ref} className={`mt-12 ${run ? "run" : ""}`}>
      <div key={round} className="grid items-center gap-10 lg:grid-cols-[minmax(0,1.2fr)_minmax(0,0.8fr)] lg:gap-6" aria-hidden="true">
        <div>
          <p className="fx-up" style={d(100)}>
            <span className="tg-dim block font-display text-2xl font-medium leading-snug tracking-tight sm:text-4xl" style={d(2300)}>
              We don’t make your business{" "}
              <span className="relative inline-block">
                fit the software.
                <span className="fx-grow-x absolute left-0 top-[56%] h-[3px] w-full bg-sun" style={d(1900)} />
              </span>
            </span>
          </p>
          <p className="mt-6 font-display text-4xl font-semibold leading-[1.05] tracking-[-0.03em] sm:text-5xl xl:text-6xl">
            <span className="fx-up block" style={d(2600)}>We make the software</span>
            <em className="fx-up mark mt-1 inline-block" style={{ ...d(3000), fontFamily: "var(--font-serif)", fontStyle: "italic", fontWeight: 400, color: "var(--color-sun)" }}>fit your business.</em>
          </p>
          <button type="button" onClick={() => setRound((r) => r + 1)} className="mono-label fx-up mt-8 transition-colors hover:text-ink" style={d(4200)}>
            ↻ Replay
          </button>
        </div>

        <figure className="mx-auto w-full max-w-[380px]">
          <svg ref={svg} viewBox="70 0 240 220" className="w-full overflow-visible">
            <text x="180" y="14" textAnchor="middle" className="fill-muted font-mono" fontSize="9" letterSpacing="2">SOFTWARE</text>
            <path className="fs-slot" d={reduced ? FIT : RECT} fill="none" strokeWidth="2" strokeLinejoin="round">
              <animate className="morph" attributeName="d" dur="1.3s" begin="indefinite" fill="freeze" calcMode="spline" keyTimes="0;1" keySplines="0.22 1 0.36 1" values={`${RECT};${FIT}`} />
            </path>
            <polygon className="fs-biz fill-sun/15 stroke-sun" points={BIZ} strokeWidth="2" strokeLinejoin="round" />
            <text x="180" y="116" textAnchor="middle" className="fs-label fill-ink font-mono" fontSize="9" letterSpacing="1.5">YOUR BUSINESS</text>
            {[[236, 92], [230, 164], [118, 100]].map(([x, y], i) => (
              <g key={i} className="fs-x" stroke="var(--rust)" strokeWidth="2.2" strokeLinecap="round">
                <path d={`M${x - 5} ${y - 5} L${x + 5} ${y + 5} M${x + 5} ${y - 5} L${x - 5} ${y + 5}`} />
              </g>
            ))}
            <path className="fx-draw" pathLength={1} d="M164 136 l11 11 l24 -26" fill="none" stroke="var(--color-ink)" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round" style={d(3900)} />
          </svg>
        </figure>
      </div>
    </div>
  );
}