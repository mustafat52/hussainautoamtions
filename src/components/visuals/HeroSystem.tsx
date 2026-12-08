import type { CSSProperties } from "react";

/**
 * Hero animation: scattered tools fly in, snap around one hub, data starts to flow — then it breaks
 * apart and reassembles. Pure CSS/SVG (no JS). The base styles are the "assembled" state, so with
 * reduced motion visitors see the finished system, static.
 * Illustrative only: no client data or numbers.
 */
const MODULES: { t: string; d: string; c: [number, number, number] }[] = [
  { t: "Stock", d: "live levels", c: [-16, 14, -9] },
  { t: "Billing", d: "invoices", c: [14, 18, 7] },
  { t: "Staff", d: "roles & access", c: [20, -6, -6] },
  { t: "Documents", d: "stored by client", c: [12, -18, 8] },
  { t: "Payments", d: "UPI & records", c: [-6, -20, -10] },
  { t: "Reports", d: "daily figures", c: [-12, -8, 6] },
  { t: "Customers", d: "history", c: [-12, 6, -7] },
];

const N = MODULES.length;
const POS = MODULES.map((_, k) => {
  const a = -Math.PI / 2 + (k * 2 * Math.PI) / N;
  return { x: 50 + 33 * Math.cos(a), y: 50 + 36 * Math.sin(a) };
});

export default function HeroSystem() {
  return (
    <figure className="relative mx-auto w-full max-w-[460px] lg:max-w-none" aria-label="Illustration: separate tools coming together as one unified system">
      <div className="relative aspect-square w-full [container-type:inline-size]">
        {/* orbit rings + drafting marks */}
        <svg viewBox="0 0 100 100" className="absolute inset-0 h-full w-full" aria-hidden="true">
          <g className="hs-orbit" style={{ transformOrigin: "50px 50px" }}>
            <circle cx="50" cy="50" r="30" fill="none" stroke="currentColor" strokeOpacity="0.22" strokeWidth="0.25" strokeDasharray="0.8 1.6" />
            <circle cx="50" cy="50" r="44" fill="none" stroke="currentColor" strokeOpacity="0.16" strokeWidth="0.25" strokeDasharray="0.8 2.2" />
            <circle cx="50" cy="6" r="1.1" className="fill-sun" />
          </g>
          <path d="M3 3h6M3 3v6M97 3h-6M97 3v6M3 97h6M3 97v-6M97 97h-6M97 97v-6" stroke="currentColor" strokeOpacity="0.35" strokeWidth="0.3" fill="none" />
          {POS.map((p, i) => (
            <line key={i} x1="50" y1="50" x2={p.x} y2={p.y} className="hs-line text-sun" pathLength={1} stroke="currentColor" strokeWidth="0.45" vectorEffect="non-scaling-stroke" style={{ "--i": i } as CSSProperties} />
          ))}
          <g className="hs-pk">
            {POS.map((p, i) => (
              <circle key={i} r="1.15" className="fill-sun">
                <animateMotion dur={`${1.8 + (i % 3) * 0.4}s`} begin={`${i * 0.35}s`} repeatCount="indefinite" path={`M50 50 L${p.x.toFixed(2)} ${p.y.toFixed(2)}`} />
              </circle>
            ))}
            {POS.map((p, i) => (
              <circle key={`b${i}`} r="0.8" className="fill-ink">
                <animateMotion dur={`${2.2 + (i % 3) * 0.3}s`} begin={`${i * 0.5 + 0.9}s`} repeatCount="indefinite" path={`M${p.x.toFixed(2)} ${p.y.toFixed(2)} L50 50`} />
              </circle>
            ))}
          </g>
        </svg>

        {/* hub */}
        <div className="hs-hub absolute left-1/2 top-1/2 z-10 grid h-[24cqw] w-[24cqw] -translate-x-1/2 -translate-y-1/2 place-items-center bg-navy-deep text-white shadow-[0_18px_50px_-18px_rgba(14,20,51,0.7)]">
          <span className="hs-pk pointer-events-none absolute inset-0"><span className="hs-ring absolute inset-0 border border-sun" /><span className="hs-ring absolute inset-0 border border-sun [animation-delay:1.2s]" /></span>
          <div className="text-center">
            <p className="font-mono text-[max(8px,1.9cqw)] uppercase tracking-[0.16em] text-sun">Your</p>
            <p className="font-display text-[max(13px,4.2cqw)] font-semibold leading-none tracking-tight">System</p>
            <div className="mx-auto mt-[1.6cqw] flex h-[3cqw] items-end justify-center gap-[0.8cqw]">
              {[0.5, 0.9, 0.65, 1].map((h, i) => (
                <span key={i} className="hs-bar w-[1.2cqw] bg-sun" style={{ height: `${h * 100}%`, "--i": i } as CSSProperties} />
              ))}
            </div>
          </div>
        </div>

        {/* module tiles */}
        {MODULES.map((m, i) => (
          <div
            key={m.t}
            className="absolute z-20 -translate-x-1/2 -translate-y-1/2"
            style={{ left: `${POS[i].x}%`, top: `${POS[i].y}%` }}
          >
            <div
              className="hs-tile w-[27cqw] border border-line-strong bg-surface px-[2.2cqw] py-[1.6cqw] shadow-[0_8px_24px_-14px_rgba(14,20,51,0.5)]"
              style={{ "--cx": `${m.c[0]}cqw`, "--cy": `${m.c[1]}cqw`, "--cr": `${m.c[2]}deg`, "--i": i } as CSSProperties}
            >
              <p className="flex items-center justify-between font-display text-[max(11px,3cqw)] font-semibold leading-none tracking-tight">
                {m.t}
                <span className="hs-dot h-[1.4cqw] w-[1.4cqw] rounded-full bg-sun" />
              </p>
              <p className="mt-[1cqw] truncate font-mono text-[max(8px,2cqw)] leading-none text-muted">{m.d}</p>
            </div>
          </div>
        ))}
      </div>

      <figcaption className="relative mt-4 h-5 font-mono text-[11px] uppercase tracking-[0.14em] text-muted" aria-hidden="true">
        <span className="hs-a absolute inset-x-0 text-center"><span className="mr-2 inline-block h-1.5 w-1.5 bg-[var(--rust)]" />Scattered tools</span>
        <span className="hs-b absolute inset-x-0 text-center text-ink"><span className="mr-2 inline-block h-1.5 w-1.5 bg-sun" />One unified system</span>
      </figcaption>
    </figure>
  );
}