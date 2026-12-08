import UiFrame, { Pill } from "./UiFrame";
import CountUp from "../CountUp";

const MODULES = [
  { label: "Overview", active: true, d: "M3 10.5 12 3l9 7.5V21H3z" },
  { label: "Inventory", d: "M3 7l9-4 9 4v10l-9 4-9-4zM3 7l9 4 9-4M12 11v10" },
  { label: "Sales", d: "M3 17l6-6 4 4 8-9M15 6h6v6" },
  { label: "Employees", d: "M16 20v-2a4 4 0 0 0-4-4H8a4 4 0 0 0-4 4v2M10 10a3.5 3.5 0 1 0 0-7 3.5 3.5 0 0 0 0 7z" },
  { label: "Customers", d: "M4 5h16v14H4zM4 9h16M8 14h4" },
  { label: "Reports", d: "M6 3h9l4 4v14H6zM14 3v5h5M9 13h6M9 17h6" },
  { label: "Analytics", d: "M4 20V10M10 20V4M16 20v-7M22 20H2" },
];

const SALES = [42, 55, 48, 63, 58, 72, 66, 81, 74, 88, 79, 96];
const CATS = [
  ["Plywood & boards", 38],
  ["Fittings", 27],
  ["Tools", 21],
  ["Other", 14],
] as const;
const STOCK = [
  ["PLY-0412", "Marine plywood 18mm", "12", "Low", "warn"],
  ["FIT-1180", "Soft-close hinge, 35mm", "148", "In stock", "ok"],
  ["TLS-0931", "Cordless drill set", "6", "Low", "warn"],
  ["ADH-0207", "Wood adhesive, 5L", "64", "In stock", "ok"],
] as const;
const ACTIVITY = [
  ["Invoice #1042 created", "Accounts · 2m"],
  ["Stock adjusted · PLY-0412", "Store · 14m"],
  ["New customer added", "Sales · 31m"],
  ["Monthly report generated", "System · 1h"],
];

function Icon({ d }: { d: string }) {
  return (
    <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round">
      <path d={d} />
    </svg>
  );
}

function Spark() {
  const w = 300,
    h = 90,
    max = 100;
  const pts = SALES.map((v, i) => [(i / (SALES.length - 1)) * w, h - (v / max) * (h - 8) - 4]);
  const line = pts.map((p, i) => `${i ? "L" : "M"}${p[0].toFixed(1)},${p[1].toFixed(1)}`).join(" ");
  return (
    <svg viewBox={`0 0 ${w} ${h}`} className="h-full w-full" preserveAspectRatio="none">
      <defs>
        <linearGradient id="dash-fill" x1="0" x2="0" y1="0" y2="1">
          <stop offset="0" stopColor="#2F6FEB" stopOpacity="0.28" />
          <stop offset="1" stopColor="#2F6FEB" stopOpacity="0" />
        </linearGradient>
      </defs>
      {[0.25, 0.5, 0.75].map((g) => (
        <line key={g} x1="0" x2={w} y1={h * g} y2={h * g} stroke="rgba(14,26,58,0.08)" />
      ))}
      <path d={`${line} L${w},${h} L0,${h} Z`} fill="url(#dash-fill)" className="fx-up" style={{ "--d": "1500ms" } as React.CSSProperties} />
      <path d={line} pathLength="1" fill="none" stroke="#2F6FEB" strokeWidth="1.8" vectorEffect="non-scaling-stroke" className="fx-draw" style={{ "--d": "500ms" } as React.CSSProperties} />
    </svg>
  );
}

export default function Dashboard() {
  return (
    <UiFrame title="Operations · Overview">
      <div className="grid min-h-[320px] grid-cols-1 md:grid-cols-[168px_1fr] lg:grid-cols-[168px_1fr_220px]">
        {/* Sidebar */}
        <aside className="hidden border-r border-line bg-surface/60 p-3 md:block">
          <div className="mb-4 flex items-center gap-2 px-2 pt-1 text-[11px] font-semibold text-ink/90">
            <span className="grid h-5 w-5 place-items-center rounded bg-accent text-[10px]">B</span>
            Your Business
          </div>
          <ul className="space-y-0.5">
            {MODULES.map((m, i) => (
              <li
                key={m.label}
                style={{ "--d": `${150 + i * 60}ms` } as React.CSSProperties}
                className={`fx-left flex items-center gap-2.5 rounded-[3px] px-2 py-1.5 text-[11px] ${
                  m.active ? "bg-ink/[0.07] text-ink" : "text-muted"
                }`}
              >
                <Icon d={m.d} />
                {m.label}
              </li>
            ))}
          </ul>
        </aside>

        {/* Main */}
        <div className="min-w-0 p-4 sm:p-5">
          <div className="mb-4 flex items-center justify-between">
            <div>
              <p className="text-[13px] font-semibold text-ink">Business overview</p>
              <p className="text-[10px] text-subtle">All modules · this month</p>
            </div>
            <Pill tone="accent"><span className="relative mr-1.5 inline-block h-1.5 w-1.5"><span className="ping absolute inset-0 rounded-full bg-accent" /><span className="absolute inset-0 rounded-full bg-accent" />
              </span>Live</Pill>
          </div>

          <div className="grid grid-cols-2 gap-2.5 sm:grid-cols-4">
            {[
              ["Sales", { prefix: "₹ ", to: 8.4, decimals: 1, suffix: "L" }, "+12%"],
              ["Stock value", { prefix: "₹ ", to: 31.2, decimals: 1, suffix: "L" }, "Synced"],
              ["Low stock", { to: 14, suffix: " items" }, "Review"],
              ["Active staff", { to: 9 }, "On shift"],
            ].map(([k, v, st], i) => (
              <div key={k as string} className="fx-up rounded-[3px] border border-line bg-surface p-3" style={{ "--d": `${250 + i * 90}ms` } as React.CSSProperties}>
                <p className="text-[10px] text-subtle">{k as string}</p>
                <p className="mt-1 text-[15px] font-semibold tracking-tight text-ink">
                  <CountUp {...(v as { to: number })} delay={350 + i * 90} />
                </p>
                <p className="mt-0.5 text-[10px] text-accent">{st as string}</p>
              </div>
            ))}
          </div>

          <div className="mt-2.5 grid gap-2.5 sm:grid-cols-5">
            <div className="rounded-[3px] border border-line bg-surface p-3 sm:col-span-3">
              <div className="mb-2 flex items-center justify-between">
                <p className="text-[11px] font-medium text-ink/90">Sales trend</p>
                <p className="text-[10px] text-subtle">12 months</p>
              </div>
              <div className="relative h-24">
                <Spark />
                <span aria-hidden="true" className="fx-pop absolute right-0 top-[7px] h-2 w-2 -translate-y-1/2 translate-x-1/2" style={{ "--d": "1900ms" } as React.CSSProperties}>
                  <span className="ping absolute inset-0 rounded-full bg-accent" />
                  <span className="absolute inset-0 rounded-full bg-accent" />
                </span>
              </div>
            </div>
            <div className="rounded-[3px] border border-line bg-surface p-3 sm:col-span-2">
              <p className="mb-2.5 text-[11px] font-medium text-ink/90">Sales by category</p>
              <div className="space-y-2">
                {CATS.map(([k, v], i) => (
                  <div key={k}>
                    <div className="mb-1 flex justify-between text-[10px] text-muted">
                      <span>{k}</span>
                      <span>{v}%</span>
                    </div>
                    <div className="h-1 rounded-full bg-ink/[0.07]">
                      <div className="fx-grow-x h-1 rounded-full bg-accent" style={{ width: `${v * 2}%`, opacity: 0.35 + v / 70, "--d": `${700 + i * 120}ms` } as React.CSSProperties} />
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>

          <div className="mt-2.5 overflow-hidden rounded-[3px] border border-line bg-surface">
            <div className="flex items-center justify-between border-b border-line px-3 py-2">
              <p className="text-[11px] font-medium text-ink/90">Inventory · attention needed</p>
              <p className="text-[10px] text-subtle">Alerts on</p>
            </div>
            <table className="w-full text-left text-[10px]">
              <tbody>
                {STOCK.map(([sku, name, qty, status, tone], i) => (
                  <tr key={sku} className="fx-up border-b border-line last:border-0" style={{ "--d": `${1100 + i * 110}ms` } as React.CSSProperties}>
                    <td className="px-3 py-1.5 font-mono text-subtle">{sku}</td>
                    <td className="px-2 py-1.5 text-ink/85">{name}</td>
                    <td className="hidden px-2 py-1.5 text-muted sm:table-cell">{qty}</td>
                    <td className="px-3 py-1.5 text-right">
                      <Pill tone={tone} pulse={tone === "warn"}>{status}</Pill>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>

        {/* Activity */}
        <aside className="hidden border-l border-line p-4 lg:block">
          <p className="mb-3 text-[11px] font-medium text-ink/90">Recent activity</p>
          <ul className="space-y-3.5">
            {ACTIVITY.map(([a, b], i) => (
              <li key={a} className="fx-left flex gap-2.5" style={{ "--d": `${600 + i * 140}ms` } as React.CSSProperties}>
                <span className="mt-1 h-1.5 w-1.5 shrink-0 rounded-full bg-accent" />
                <div>
                  <p className="text-[11px] leading-snug text-ink/85">{a}</p>
                  <p className="text-[10px] text-subtle">{b}</p>
                </div>
              </li>
            ))}
          </ul>
          <p className="mb-2 mt-6 text-[11px] font-medium text-ink/90">Access</p>
          <div className="flex flex-wrap gap-1.5">
            <Pill>Owner</Pill>
            <Pill>Accounts</Pill>
            <Pill>Store</Pill>
          </div>
        </aside>
      </div>
    </UiFrame>
  );
}
