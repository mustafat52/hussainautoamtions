import Section from "./Section";
import Reveal from "./Reveal";
import FitStatement from "./FitStatement";
import MobileMore from "./MobileMore";
import type { ReactNode } from "react";

const S = "#e0503a";
const L = "rgba(14,20,51,0.55)";

const art: Record<string, ReactNode> = {
  unify: (
    <g fill="none" strokeWidth="1.3">
      {[[20, 18], [20, 92], [70, 10], [70, 100], [180, 18], [180, 92]].map(([x, y]) => (
        <g key={`${x}${y}`}>
          <circle cx={x} cy={y} r="5" stroke={L} />
          <path className="flow" d={`M${x + (x < 100 ? 6 : -6)} ${y + (y < 55 ? 3 : -3)} L ${x < 100 ? 90 : 110} 52`} stroke={L} />
        </g>
      ))}
      <rect x="88" y="36" width="24" height="32" rx="2" stroke={S} strokeWidth="1.8" fill="rgba(255,122,31,0.14)" className="pulse-box" />
      <path d="M94 46h12M94 52h12M94 58h7" stroke={S} strokeLinecap="round" />
    </g>
  ),
  build: (
    <g fill="none" strokeWidth="1.3">
      <g className="fx-up" style={{ "--d": "500ms" } as React.CSSProperties}><rect x="45" y="14" width="110" height="24" rx="2" stroke={S} strokeWidth="1.8" fill="rgba(255,122,31,0.14)" /></g>
      <g className="fx-up" style={{ "--d": "300ms" } as React.CSSProperties}><rect x="45" y="44" width="110" height="24" rx="2" stroke={L} /></g>
      <g className="fx-up" style={{ "--d": "100ms" } as React.CSSProperties}><rect x="45" y="74" width="110" height="24" rx="2" stroke={L} /></g>
      <text x="100" y="30" textAnchor="middle" fontSize="9" fill="#b34a00" stroke="none">Interface</text>
      <text x="100" y="60" textAnchor="middle" fontSize="9" fill="#525d7d" stroke="none">Business logic</text>
      <text x="100" y="90" textAnchor="middle" fontSize="9" fill="#525d7d" stroke="none">Database</text>
    </g>
  ),
  imagine: (
    <g fill="none" strokeWidth="1.3">
      <rect x="10" y="26" width="64" height="58" rx="2" stroke={L} className="flow" />
      <path d="M20 40c8-6 14 6 22 0s12 4 20-2M20 58h40M20 70h28" stroke={L} strokeLinecap="round" />
      <path className="nudge" d="M84 55h28m-7-6 7 6-7 6" stroke={S} strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.8" />
      <rect x="124" y="26" width="66" height="58" rx="2" stroke={S} strokeWidth="1.8" fill="rgba(255,122,31,0.1)" />
      <path d="M124 40h66" stroke={S} />
      <rect x="132" y="48" width="20" height="14" rx="1" stroke={S} />
      <path d="M158 51h24M158 58h16M132 72h50" stroke={S} strokeLinecap="round" />
    </g>
  ),
  data: (
    <g fill="none" strokeWidth="1.3">
      {[22, 38, 54, 70, 86].map((y) => (
        <path key={y} className="flow" d={`M12 ${y}h60`} stroke={L} strokeLinecap="round" />
      ))}
      <path className="nudge" d="M82 55h20m-6-6 6 6-6 6" stroke={S} strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.8" />
      {[[120, 34], [142, 52], [164, 72]].map(([x, h], i) => (
        <rect key={x} className="fx-grow-y" style={{ "--d": `${300 + i * 160}ms` } as React.CSSProperties} x={x} y={100 - h} width="16" height={h} stroke={S} strokeWidth="1.8" fill="rgba(255,122,31,0.18)" />
      ))}
      <path d="M112 106h72" stroke={L} />
    </g>
  ),
};

const PRINCIPLES = [
  { key: "unify", title: "Unify, don’t fragment.", body: "Bring as many business operations as practical under one centralised system instead of unnecessarily adding more disconnected applications." },
  { key: "build", title: "Build, don’t just connect.", body: "Develop the actual software that businesses operate on, rather than focusing exclusively on transferring information between existing applications." },
  { key: "imagine", title: "Imagine, then engineer.", body: "Clients shouldn’t have to limit their ideas to predefined templates or available automation components. We understand the vision and engineer a feasible solution around it." },
  { key: "data", title: "Data into intelligence.", body: "Business data should become useful. We transform operational information into dashboards, reports, analytics and management visibility." },
];

function Principle({ p, i }: { p: (typeof PRINCIPLES)[number]; i: number }) {
  return (
    <Reveal as="li" anim="left" delay={(i % 2) * 60} className="draw-rule thin group grid items-center gap-6 py-9 md:grid-cols-[minmax(0,5fr)_minmax(0,6fr)_150px] md:gap-10">
      <div className="flex items-baseline gap-4">
        <span className="font-mono text-xs text-sun">{String(i + 1).padStart(2, "0")}</span>
        <h3 className="font-display text-2xl font-semibold leading-tight tracking-tight transition-transform duration-300 group-hover:translate-x-1.5 sm:text-[1.7rem]">{p.title}</h3>
      </div>
      <p className="text-[15px] leading-relaxed text-muted">{p.body}</p>
      <svg viewBox="0 0 200 110" className="hidden h-24 w-full md:block" role="img" aria-label={p.title}>
        {art[p.key]}
      </svg>
    </Reveal>
  );
}

export default function Philosophy() {
  return (
    <Section
      id="philosophy"
      label="Our philosophy"
      tone="white"
      title={<span className="sr-only">We don’t make your business fit the software. We make the software fit your business.</span>}
    >
      <FitStatement />
      <ol className="mt-10 border-t-2 border-ink sm:mt-14">
        {PRINCIPLES.slice(0, 2).map((p, i) => (
          <Principle key={p.key} p={p} i={i} />
        ))}
      </ol>
      <MobileMore label="2 more principles" hideLabel="Hide principles" className="mt-2 md:mt-0">
        <ol start={3} className="border-b border-b-line">
          {PRINCIPLES.slice(2).map((p, i) => (
            <Principle key={p.key} p={p} i={i + 2} />
          ))}
        </ol>
      </MobileMore>
    </Section>
  );
}