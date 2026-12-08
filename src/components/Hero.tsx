import Dashboard from "./visuals/Dashboard";
import Reveal from "./Reveal";
import Tilt from "./Tilt";
import HeroSystem from "./visuals/HeroSystem";

const MARKERS = [
  { k: "A", x: "13.5%", y: "23.5%", t: "Inventory", d: "Every product and stock movement, live" },
  { k: "B", x: "30.5%", y: "21%", t: "Sales & numbers", d: "Billing and daily figures in one view" },
  { k: "C", x: "50%", y: "51%", t: "Business analytics", d: "Trends that managers can read at a glance" },
  { k: "D", x: "71.5%", y: "76.3%", t: "Alerts", d: "Low stock flagged before it becomes a problem" },
  { k: "E", x: "94.5%", y: "48.8%", t: "Access control", d: "Each person sees what their role needs" },
];

const BLOCK = [
  ["For", "Retail, wholesale, manufacturing, services, clinics"],
  ["Modules", "Inventory · Sales · People · Customers · Reports · Analytics"],
  ["Basis", "Made to measure. No templates."],
];

export default function Hero() {
  return (
    <section id="top" className="relative overflow-hidden pt-24 sm:pt-[88px]">
      <div className="drafting pointer-events-none absolute inset-0 will-change-transform" style={{ transform: "translateY(calc(var(--sy, 0) * 0.18px))" }} aria-hidden="true" />
      <div className="container-x relative">
        <div className="grid items-center gap-14 lg:grid-cols-12 lg:gap-8">
          <div className="lg:col-span-7">
            <p className="mono-label flex animate-[fadeUp_0.7s_var(--ease-out-expo)_both] items-center gap-2.5">
              <span className="h-2 w-2 animate-[pop_0.6s_0.1s_both] bg-sun" aria-hidden="true" />
              Custom business systems &amp; software engineering
            </p>
            <h1 className="mt-8 font-display text-[2.15rem] font-semibold leading-[0.98] tracking-[-0.04em] sm:text-6xl lg:text-[4.2rem] xl:text-[4.6rem]">
              <span className="mask"><span style={{ "--d": "80ms" } as React.CSSProperties}>Your business.</span></span>
              <span className="mask"><span style={{ "--d": "200ms" } as React.CSSProperties}>Your imagination.</span></span>
              <span className="mask !overflow-visible">
                <span style={{ "--d": "320ms" } as React.CSSProperties}>
                <span className="relative inline-block">
                  One unified <em>system.</em>
                  <svg className="absolute -bottom-2 left-0 h-3 w-full text-sun sm:-bottom-3 sm:h-4" viewBox="0 0 400 14" preserveAspectRatio="none" aria-hidden="true">
                    <path className="draw" pathLength="1" d="M2 9 C 70 2, 130 12, 205 5 S 340 9, 398 3" fill="none" stroke="currentColor" strokeWidth="3.5" strokeLinecap="round" />
                  </svg>
                </span>
                </span>
              </span>
            </h1>
            <p className="lead mt-10 max-w-xl animate-[fadeUp_0.8s_var(--ease-out-expo)_0.16s_both]">
              We design and engineer custom business systems that bring your operations, data and workflows together in one
              unified environment. Built around how your business actually works.
            </p>
            <div className="mt-9 flex animate-[fadeUp_0.8s_var(--ease-out-expo)_0.24s_both] flex-col gap-3 sm:flex-row">
              <a href="#contact" className="btn-primary shine-auto">
                Discuss Your Project <span aria-hidden="true" className="arrow">→</span>
              </a>
              <a href="#work" className="inline-flex h-12 items-center gap-2 px-2 text-sm font-medium underline decoration-line-strong decoration-1 underline-offset-8 transition-colors hover:decoration-sun">
                Explore Our Work <span aria-hidden="true" className="arrow">→</span>
              </a>
            </div>
            <p className="mt-8 flex max-w-md animate-[fadeUp_0.8s_var(--ease-out-expo)_0.4s_both] items-start gap-3 text-sm leading-relaxed text-muted">
              <span className="mt-[7px] h-2 w-2 shrink-0 bg-sun" aria-hidden="true" />
              12+ systems working across India, across industries, unifying business operations.
            </p>
          </div>

          <div className="relative lg:col-span-5">
            <div className="animate-[fadeUp_1s_var(--ease-out-expo)_0.35s_both]">
              <Tilt>
                <HeroSystem />
              </Tilt>
            </div>
          </div>
        </div>

        {/* Drawing title block */}
        <dl className="mt-14 grid animate-[fadeUp_0.9s_var(--ease-out-expo)_0.6s_both] border border-line-strong bg-surface/80 sm:grid-cols-2 lg:grid-cols-[0.8fr_1.4fr_1.6fr_1.2fr]">
          <div className="border-b border-line px-5 py-4 sm:border-r lg:border-b-0">
            <dt className="mono-label">Project</dt>
            <dd className="mt-1.5 font-display text-base font-semibold">Your business</dd>
          </div>
          {BLOCK.map(([k, v]) => (
            <div key={k} className="border-b border-line px-5 py-4 last:border-b-0 sm:nth-[2n+1]:border-r lg:border-b-0 lg:border-r lg:last:border-r-0">
              <dt className="mono-label">{k}</dt>
              <dd className="mt-1.5 text-[13px] leading-snug text-ink/85">{v}</dd>
            </div>
          ))}
        </dl>

        <Reveal className="relative mt-16 sm:mt-20" delay={100}>
          <Tilt>
          <div className="relative">
            <Dashboard />
            {MARKERS.map((m) => (
              <span
                key={m.k}
                aria-hidden="true"
                className="fx-pop absolute z-10 hidden h-6 w-6 -translate-x-1/2 -translate-y-1/2 place-items-center rounded-full bg-sun font-mono text-[11px] font-medium text-ink ring-4 ring-bg lg:grid"
                style={{ left: m.x, top: m.y, "--d": `${1400 + MARKERS.indexOf(m) * 220}ms` } as React.CSSProperties}
              >
                <span className="ping absolute inset-0 -z-10 rounded-full bg-sun" />
                {m.k}
              </span>
            ))}
          </div>
          </Tilt>
          <ul className="grid gap-x-8 gap-y-5 border-b border-line py-8 sm:grid-cols-2 lg:grid-cols-5">
            {MARKERS.map((m) => (
              <li key={m.k} className="fx-up flex gap-3" style={{ "--d": `${1500 + MARKERS.indexOf(m) * 120}ms` } as React.CSSProperties}>
                <span aria-hidden="true" className="mt-0.5 hidden h-5 w-5 shrink-0 place-items-center rounded-full bg-sun font-mono text-[10px] font-medium text-ink lg:grid">
                  {m.k}
                </span>
                <div>
                  <p className="font-display text-[15px] font-semibold">{m.t}</p>
                  <p className="mt-1 text-[13px] leading-snug text-muted">{m.d}</p>
                </div>
              </li>
            ))}
          </ul>
          <p className="mono-label py-4 !text-[10px] !normal-case !tracking-wide text-subtle">
            Illustrative interface with sample data.
          </p>
        </Reveal>
      </div>
    </section>
  );
}