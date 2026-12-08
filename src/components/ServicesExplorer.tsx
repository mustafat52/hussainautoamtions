"use client";

import { useEffect, useRef, useState, type ReactNode } from "react";
import UiFrame, { Pill } from "./visuals/UiFrame";
import MobileMore from "./MobileMore";

const Bar = ({ w, o = 1 }: { w: string; o?: number }) => (
  <span className="block h-1.5 rounded-[1px] bg-ink/[0.12]" style={{ width: w, opacity: o }} />
);

const visuals: Record<string, ReactNode> = {
  bms: (
    <div className="grid grid-cols-[84px_minmax(0,1fr)] text-[10px]">
      <div className="space-y-1 border-r border-line bg-surface/60 p-2.5 text-muted">
        {["Inventory", "Sales", "Purchases", "Employees", "Customers", "Billing"].map((m, i) => (
          <p key={m} className={`rounded px-1.5 py-1 ${i === 1 ? "bg-ink/[0.07] text-ink" : ""}`}>{m}</p>
        ))}
      </div>
      <div className="p-3">
        <div className="mb-2.5 flex items-center justify-between">
          <p className="font-medium text-ink/90">Sales orders</p>
          <Pill tone="accent">+ New</Pill>
        </div>
        {[["SO-2041", "Paid", "ok"], ["SO-2040", "Pending", "warn"], ["SO-2039", "Paid", "ok"]].map(([id, s, t], i) => (
          <div key={id} className="fx-left flex items-center justify-between border-t border-line py-1.5" style={{ "--d": `${150 + i * 140}ms` } as React.CSSProperties}>
            <span className="whitespace-nowrap font-mono text-subtle">{id}</span>
            <Bar w="46px" />
            <Pill tone={t as "ok" | "warn"}>{s}</Pill>
          </div>
        ))}
      </div>
    </div>
  ),
  inventory: (
    <div className="p-3 text-[10px]">
      <div className="mb-2.5 flex items-center gap-2">
        <span className="flex-1 rounded-[3px] border border-line bg-surface px-2 py-1 text-subtle">Search 1,000s of products…</span>
        <Pill tone="accent">Bulk add</Pill>
      </div>
      {[["Plywood 18mm", "42", "ok", "In stock"], ["Edge band 2mm", "9", "warn", "Low"], ["Hinge 35mm", "210", "ok", "In stock"], ["Laminate sheet", "4", "warn", "Low"]].map(([n, q, t, s], i) => (
        <div key={n} className="fx-up grid grid-cols-[1fr_36px_64px] items-center gap-2 border-t border-line py-1.5" style={{ "--d": `${150 + i * 120}ms` } as React.CSSProperties}>
          <span className="text-ink/85">{n}</span>
          <span className="text-muted">{q}</span>
          <span className="justify-self-end"><Pill tone={t as "ok" | "warn"} pulse={t === "warn"}>{s}</Pill></span>
        </div>
      ))}
    </div>
  ),
  mis: (
    <div className="p-3 text-[10px]">
      <div className="grid grid-cols-3 gap-2">
        {[["Revenue", "▲ 12%"], ["Orders", "▲ 6%"], ["Avg. bill", "▼ 2%"]].map(([k, v]) => (
          <div key={k} className="rounded-[3px] border border-line bg-surface p-2">
            <p className="text-subtle">{k}</p>
            <p className="mt-0.5 font-semibold text-ink/90">{v}</p>
          </div>
        ))}
      </div>
      <div className="mt-2.5 flex h-16 items-end gap-1.5 rounded-[3px] border border-line bg-surface p-2">
        {[30, 44, 38, 56, 50, 68, 60, 78].map((h, i) => (
          <span key={i} className="fx-grow-y flex-1 rounded-[1px] bg-accent" style={{ height: `${h}%`, opacity: 0.3 + i * 0.09, "--d": `${i * 80}ms` } as React.CSSProperties} />
        ))}
      </div>
    </div>
  ),
  workflow: (
    <div className="flex items-center justify-between gap-2 p-5 text-[10px]">
      {["Order received", "Stock checked", "Invoice sent"].map((s, i) => (
        <div key={s} className="fx-pop flex flex-1 items-center gap-2" style={{ "--d": `${i * 250}ms` } as React.CSSProperties}>
          <div className={`flex-1 rounded-[3px] border px-2 py-2 text-center ${i === 1 ? "pulse-box border-accent/50 bg-accent-soft text-ink" : "border-line bg-surface text-muted"}`}>{s}</div>
          {i < 2 && <span className="nudge text-sun">→</span>}
        </div>
      ))}
    </div>
  ),
  internal: (
    <div className="p-3 text-[10px]">
      <p className="mb-2 font-medium text-ink/90">Request approval</p>
      <div className="space-y-2">
        {["Department", "Request details", "Approver"].map((f, i) => (
          <div key={f} className="fx-up" style={{ "--d": `${i * 130}ms` } as React.CSSProperties}>
            <p className="mb-1 text-subtle">{f}</p>
            <div className="h-6 rounded-[3px] border border-line bg-surface" />
          </div>
        ))}
      </div>
      <div className="mt-3 flex gap-2">
        <Pill tone="accent">Submit</Pill>
        <Pill>Role: Manager</Pill>
      </div>
    </div>
  ),
  custom: (
    <div className="grid grid-cols-3 gap-2 p-3">
      {[0, 1, 2, 3, 4, 5].map((i) => (
        <div key={i} style={{ "--d": `${i * 110}ms` } as React.CSSProperties} className={`fx-pop rounded-[3px] border p-2 ${i === 0 ? "col-span-2 border-accent/40 bg-accent-soft" : "border-line bg-surface"}`}>
          <Bar w="60%" />
          <div className="mt-2"><Bar w="85%" o={0.6} /></div>
          <div className="mt-1.5"><Bar w="40%" o={0.4} /></div>
        </div>
      ))}
    </div>
  ),
};


const SERVICES = [
  { key: "bms", title: "Custom business management systems", body: "Centralised systems designed around individual business requirements.", points: ["Inventory management", "Sales and purchase management", "Employee and customer management", "Billing and operational workflows", "Business dashboards"], frame: "Business Management" },
  { key: "inventory", title: "Inventory & resource management", body: "Solutions for businesses managing large product catalogues, stock movements, multiple employees and complex inventory requirements.", points: [], frame: "Inventory" },
  { key: "mis", title: "MIS & business intelligence", body: "Turn operational data into meaningful information.", points: ["Custom dashboards", "Sales reports", "Performance analytics", "Business summaries", "Management reporting"], frame: "Reports" },
  { key: "workflow", title: "Custom workflow automation", body: "Automate repetitive processes, integrate existing software and eliminate unnecessary manual work.", points: [], frame: "Workflows" },
  { key: "internal", title: "Internal tools & management software", body: "Systems built around specific departmental, organisational and operational requirements.", points: [], frame: "Internal Tool" },
  { key: "custom", title: "Custom software development", body: "If a business has a unique idea or requirement, we design and develop a purpose-built solution.", points: [], frame: "Custom Build" },
];

export default function ServicesExplorer() {
  const [i, setI] = useState(0);
  const [auto, setAuto] = useState(true);
  const [hold, setHold] = useState(false);
  const [seen, setSeen] = useState(false);
  const root = useRef<HTMLDivElement>(null);
  const cur = SERVICES[i];
  const TICK = 6500;

  useEffect(() => {
    const el = root.current;
    if (!el || typeof IntersectionObserver === "undefined") return;
    const io = new IntersectionObserver(([e]) => setSeen(e.isIntersecting), { threshold: 0.35 });
    io.observe(el);
    return () => io.disconnect();
  }, []);

  const running = auto && !hold && seen;
  useEffect(() => {
    if (!running || window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const t = window.setTimeout(() => setI((v) => (v + 1) % SERVICES.length), TICK);
    return () => clearTimeout(t);
  }, [i, running]);

  const pick = (n: number) => {
    setAuto(false);
    setI(n);
  };

  return (
    <div ref={root} onMouseEnter={() => setHold(true)} onMouseLeave={() => setHold(false)} onFocus={() => setHold(true)} onBlur={() => setHold(false)} className="mt-10 grid grid-cols-1 gap-10 sm:mt-14 lg:grid-cols-[minmax(0,5fr)_minmax(0,6fr)] lg:gap-14">
      <div role="tablist" aria-label="Services" aria-orientation="vertical" className="border-t-2 border-ink">
        {SERVICES.map((s, n) => {
          const on = n === i;
          return (
            <div key={s.key} className="border-b border-line">
              <button
                type="button"
                role="tab"
                id={`svc-tab-${s.key}`}
                aria-selected={on}
                aria-controls="svc-panel"
                tabIndex={on ? 0 : -1}
                onClick={() => pick(n)}
                onKeyDown={(e) => {
                  if (e.key === "ArrowDown") pick((n + 1) % SERVICES.length);
                  if (e.key === "ArrowUp") pick((n + SERVICES.length - 1) % SERVICES.length);
                }}
                className="group relative flex w-full items-baseline gap-4 py-5 pl-4 pr-2 text-left"
              >
                <span className={`absolute inset-y-0 left-0 w-[3px] origin-top transition-colors ${on ? "bg-sun" : "bg-transparent group-hover:bg-ink/20"}`} style={on ? { animation: "growY 0.5s var(--ease-out-expo) both" } : undefined} aria-hidden="true" />
                {on && running && <span key={`t${i}`} className="absolute bottom-0 left-0 h-px w-full origin-left bg-sun" style={{ animation: `tabtick ${TICK}ms linear both` }} aria-hidden="true" />}
                <span className={`font-mono text-xs ${on ? "text-sun" : "text-subtle"}`}>{String.fromCharCode(65 + n)}</span>
                <span className={`font-display text-xl font-semibold leading-snug tracking-tight transition-colors sm:text-2xl ${on ? "text-ink" : "text-ink/55 group-hover:text-ink"}`}>{s.title}</span>
              </button>
              {on && (
                <div className="pb-6 pl-4 pr-0 sm:pl-[3.25rem] sm:pr-2" role="tabpanel" id="svc-panel" aria-labelledby={`svc-tab-${s.key}`}>
                  <p className="text-[15px] leading-relaxed text-muted">{s.body}</p>
                  {s.points.length > 0 && (
                    <ul className="mt-4 space-y-1.5 text-sm text-ink/85">
                      {s.points.map((p) => (
                        <li key={p} className="flex gap-2.5"><span className="mt-[9px] h-px w-3 shrink-0 bg-ink" />{p}</li>
                      ))}
                    </ul>
                  )}
                  <div className="mt-6 lg:hidden"><MobileMore label="Show interface preview" hideLabel="Hide preview"><Preview s={cur} /></MobileMore></div>
                </div>
              )}
            </div>
          );
        })}
      </div>

      <div className="hidden lg:block">
        <div className="sticky top-28">
          <Preview s={cur} />
        </div>
      </div>
    </div>
  );
}

function Preview({ s }: { s: (typeof SERVICES)[number] }) {
  return (
    <figure>
      <div className="hatch border border-line p-3 sm:p-8">
        <div key={s.key} className="run animate-[fadeUp_0.5s_var(--ease-out-expo)_both]">
          <UiFrame title={s.frame}>
            <div className="min-h-[190px] sm:[zoom:1.3]">{visuals[s.key]}</div>
          </UiFrame>
        </div>
      </div>
      <figcaption className="mono-label mt-3 !text-[10px] !normal-case !tracking-wide text-subtle">Illustrative interface with sample data.</figcaption>
    </figure>
  );
}