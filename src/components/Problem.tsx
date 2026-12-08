import Section from "./Section";
import Reveal from "./Reveal";
import MobileMore from "./MobileMore";

const BEFORE = ["Multiple disconnected applications", "Scattered spreadsheets", "Repetitive data entry", "Disconnected reporting", "Limited operational visibility"];
const AFTER = ["One unified business environment", "Centralised information", "Connected modules", "Streamlined workflows", "Better management visibility"];

function Tile({ x, y, w = 92, label, tone = "base", i = 0 }: { x: number; y: number; w?: number; label: string; tone?: "base" | "accent" | "dashed"; i?: number }) {
  return (
    <g className={tone === "base" ? "bob" : undefined} style={{ animationDelay: `${i * -0.9}s` }}>
      <rect x={x} y={y} width={w} height="26" rx="2" fill="#ffffff" stroke={tone === "accent" ? "#0e3b38" : "rgba(14,59,56,0.35)"} strokeWidth={tone === "accent" ? 1.4 : 1} strokeDasharray={tone === "dashed" ? "3 3" : undefined} />
      <text x={x + w / 2} y={y + 17} textAnchor="middle" fontSize="10" fill="#0e3b38">
        {label}
      </text>
    </g>
  );
}

function BeforeVisual() {
  return (
    <svg viewBox="0 0 400 230" className="h-auto w-full" role="img" aria-label="Disconnected tools linked by tangled, partial connections">
      <g stroke="rgba(14,59,56,0.4)" fill="none" className="flow">
        <path d="M70 50 C 150 20, 200 90, 262 52" />
        <path d="M70 50 C 90 120, 40 150, 62 188" />
        <path d="M262 52 C 330 70, 320 120, 296 160" />
        <path d="M120 112 C 160 150, 230 100, 258 150" />
        <path d="M62 188 C 140 230, 220 190, 296 170" />
        <path d="M120 112 C 170 60, 120 40, 150 30" />
      </g>
      <Tile x={22} y={36} label="Spreadsheet A" i={0} />
      <Tile x={220} y={30} label="Accounting" i={1} />
      <Tile x={95} y={98} label="Inventory app" i={2} />
      <Tile x={14} y={172} label="Spreadsheet B" i={3} />
      <Tile x={248} y={140} w={104} label="CRM / contacts" i={4} />
      <Tile x={292} y={186} w={88} label="Chat & notes" i={5} />
      <Tile x={140} y={176} w={92} label="Reports (manual)" i={6} />
      {[[210, 84], [56, 130], [330, 104]].map(([x, y]) => (
        <g key={x} stroke="#e0503a" strokeWidth="2" strokeLinecap="round" className="blink">
          <path d={`M${x - 4} ${y - 4}l8 8M${x + 4} ${y - 4}l-8 8`} />
        </g>
      ))}
    </svg>
  );
}

function AfterVisual() {
  const mods = [["Inventory", 28, 22], ["Sales", 148, 8], ["Accounts", 268, 22], ["People", 28, 170], ["Customers", 148, 184], ["Reports", 268, 170]] as const;
  return (
    <svg viewBox="0 0 400 230" className="h-auto w-full" role="img" aria-label="One unified system with connected modules and an integrated specialised tool">
      <g stroke="#0e3b38" strokeWidth="1.2" fill="none">
        {mods.map(([l, x, y], i) => (
          <path key={l} d={`M200 115 L${x + 52} ${y + 13}`} pathLength="1" className="fx-draw" style={{ "--d": `${200 + i * 120}ms` } as React.CSSProperties} />
        ))}
      </g>
      <rect x="148" y="92" width="104" height="46" rx="2" fill="none" stroke="#e0503a" className="ping" style={{ transformOrigin: "200px 115px", transformBox: "view-box" }} />
      <rect x="148" y="92" width="104" height="46" rx="2" fill="#0e3b38" />
      <text x="200" y="113" textAnchor="middle" fontSize="11" fontWeight="600" fill="#fff">Unified system</text>
      <text x="200" y="127" textAnchor="middle" fontSize="9" fill="#ff9d57">one source of truth</text>
      {mods.map(([l, x, y], i) => (
        <g key={l} className="fx-pop" style={{ "--d": `${i * 120}ms`, transformOrigin: `${x + 52}px ${y + 13}px` } as React.CSSProperties}>
          <Tile x={x} y={y} w={104} label={l} tone="accent" />
        </g>
      ))}
      <path d="M252 115 L 322 115" stroke="rgba(14,59,56,0.45)" className="flow" fill="none" />
      <Tile x={318} y={102} w={74} label="Specialised" tone="dashed" />
      <text x="355" y="144" textAnchor="middle" fontSize="8.5" fill="#525d7d">integrated where it fits</text>
      <g className="packets" fill="#e0503a">
        {mods.map(([l, x, y], i) => (
          <circle key={l} r="3">
            <animateMotion dur="2.8s" begin={`${1.2 + i * 0.45}s`} repeatCount="indefinite" path={`M${x + 52} ${y + 13} L200 115`} />
          </circle>
        ))}
        <circle r="3">
          <animateMotion dur="2.2s" begin="2s" repeatCount="indefinite" path="M252 115 L322 115" />
        </circle>
      </g>
    </svg>
  );
}

function Panel({ kind }: { kind: "before" | "after" }) {
  const before = kind === "before";
  return (
    <div className={before ? "hatch bg-bg" : "bg-surface"}>
      <p className="mono-label flex items-center gap-2.5 border-b border-line px-5 py-3 sm:px-7">
        <span className={`h-2 w-2 ${before ? "bg-subtle" : "bg-sun blink"}`} aria-hidden="true" />
        {before ? "Before — fragmented" : "After — unified"}
      </p>
      <div className="px-4 pt-4 sm:px-7">{before ? <BeforeVisual /> : <AfterVisual />}</div>
      <ul className="space-y-2.5 px-5 pb-7 pt-3 sm:px-7">
        {(before ? BEFORE : AFTER).map((t) => (
          <li key={t} className="fx-up flex items-start gap-3 text-[15px] text-ink/90" style={{ "--d": `${300 + BEFORE.indexOf(t) * 80 + AFTER.indexOf(t) * 80 + 1}ms` } as React.CSSProperties}>
            <span className="mt-[9px] h-px w-3 shrink-0 bg-ink" />
            {t}
          </li>
        ))}
      </ul>
    </div>
  );
}

export default function Problem() {
  return (
    <Section id="problem" label="The problem" title={<>Your business shouldn’t have to operate across <em>a dozen disconnected systems.</em></>}>
      <Reveal className="mt-12 grid gap-8 text-[15px] leading-relaxed text-muted sm:text-base md:grid-cols-2 md:gap-14">
        <div className="space-y-5">
          <p>
            Businesses often use separate applications for inventory, accounting, customer management, employee records,
            reporting and communication.
          </p>
          <p>
            The aim isn’t to eliminate every external application. It’s to centralise what makes sense and integrate
            specialised tools where they’re the right answer.
          </p>
        </div>
        <ul className="space-y-3 border-l-2 border-sun pl-5 text-ink/90">
          <li>Information gets scattered.</li>
          <li>Employees repeatedly enter the same data.</li>
          <li>Management struggles to get a complete picture of operations.</li>
          <li>Different tools create different sources of truth.</li>
        </ul>
      </Reveal>

      <MobileMore label="See before & after" hideLabel="Hide before & after" className="mt-8 md:mt-0">
        <Reveal anim="scale" className="mt-6 grid border border-line-strong md:mt-14 md:grid-cols-2 md:divide-x md:divide-line-strong" delay={80}>
          <Panel kind="before" />
          <Panel kind="after" />
        </Reveal>
      </MobileMore>

      <Reveal className="mt-10 sm:mt-14">
        <p className="font-display text-3xl font-semibold tracking-tight sm:text-4xl">
          Less fragmentation. <span className="underline decoration-sun decoration-[3px] underline-offset-[6px]">More control.</span>
        </p>
      </Reveal>
    </Section>
  );
}