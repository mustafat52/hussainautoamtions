import type { CSSProperties } from "react";

/** One small animated line drawing per project, so each case study has its own identity. Illustrative, not screenshots. */
const d = (ms: number) => ({ "--d": `${ms}ms`, transformBox: "fill-box", transformOrigin: "center" }) as CSSProperties;
const line = { fill: "none", stroke: "currentColor", strokeWidth: 1.4, strokeLinecap: "round", strokeLinejoin: "round" } as const;

function Inventory() {
  const shelves = [40, 80, 112];
  const boxes: [number, number, number, number][] = [
    [24, 18, 26, 22], [56, 24, 20, 16], [82, 14, 30, 26], [120, 22, 22, 18], [148, 16, 28, 24],
    [24, 60, 22, 20], [52, 54, 30, 26], [90, 64, 20, 16], [118, 58, 26, 22], [152, 62, 24, 18],
    [24, 94, 20, 18], [50, 98, 18, 14], [76, 92, 28, 20], [112, 96, 22, 16],
  ];
  return (
    <g>
      {shelves.map((y, i) => (
        <path key={y} {...line} className="fx-draw" pathLength={1} d={`M14 ${y} H186`} style={d(i * 160)} />
      ))}
      {boxes.map(([x, y, w, h], i) => (
        <rect key={i} {...line} x={x} y={y} width={w} height={h} rx="1.5" className="fx-pop" style={d(300 + i * 70)} />
      ))}
      <rect x="146" y="92" width="24" height="20" rx="1.5" className="fx-pop fill-sun/20 stroke-sun" strokeWidth="1.6" style={d(1400)} />
      <circle cx="170" cy="92" r="4" className="blink fill-sun" />
      <line x1="14" y1="6" x2="14" y2="114" className="ca-scan stroke-sun" strokeWidth="1.4" />
    </g>
  );
}

const QR = ["1110011", "1010110", "1110101", "0001010", "1101111", "0110001", "1011010"];
function Qr() {
  const s = 12, ox = 58, oy = 14;
  return (
    <g>
      {QR.flatMap((row, r) =>
        [...row].map((c, k) =>
          c === "1" ? <rect key={`${r}${k}`} x={ox + k * s} y={oy + r * s} width={s - 2} height={s - 2} className={`fx-pop ${(r < 3 && k < 3) || (r < 3 && k > 3) ? "fill-ink" : "fill-ink/80"}`} style={d(200 + (r * 7 + k) * 45)} /> : null,
        ),
      )}
      <path {...line} className="fx-draw" pathLength={1} d="M46 8 h-8 v8 M154 8 h8 v8 M46 106 h-8 v-8 M154 106 h8 v-8" style={d(0)} />
      <line x1="40" y1="14" x2="160" y2="14" className="ca-scanv stroke-sun" strokeWidth="1.8" />
    </g>
  );
}

function Plan() {
  return (
    <g>
      <path {...line} className="fx-draw" pathLength={1} d="M20 16 H180 V104 H20 Z" style={d(0)} strokeWidth="2" />
      <path {...line} className="fx-draw" pathLength={1} d="M84 16 V58 M20 58 H84 M84 76 H180 M130 76 V104" style={d(500)} />
      <path {...line} className="fx-draw" pathLength={1} d="M84 58 A16 16 0 0 1 100 74" style={d(900)} strokeDasharray="0" />
      <path {...line} className="fx-draw" pathLength={1} d="M20 112 H180 M20 108 v8 M180 108 v8" style={d(1100)} />
      {[[52, 38], [132, 44], [156, 90]].map(([x, y], i) => (
        <g key={i} className="fx-pop" style={d(1300 + i * 200)}>
          <circle cx={x} cy={y} r="9" className="ping fill-sun/40" style={{ transformBox: "fill-box", transformOrigin: "center" }} />
          <circle cx={x} cy={y} r="4.5" className="fill-sun" />
        </g>
      ))}
    </g>
  );
}

function Chat() {
  return (
    <g>
      <path {...line} className="fx-draw" pathLength={1} d="M24 18 h78 a6 6 0 0 1 6 6 v22 a6 6 0 0 1 -6 6 h-52 l-14 12 v-12 h-12 a6 6 0 0 1 -6 -6 v-22 a6 6 0 0 1 6 -6 z" style={d(0)} />
      <path {...line} className="fx-draw" pathLength={1} d="M34 30 h50 M34 40 h32" style={d(500)} />
      <path className="fx-draw stroke-sun" pathLength={1} fill="none" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" d="M176 62 h-78 a6 6 0 0 0 -6 6 v22 a6 6 0 0 0 6 6 h52 l14 12 v-12 h12 a6 6 0 0 0 6 -6 v-22 a6 6 0 0 0 -6 -6 z" style={d(900)} />
      <path className="fx-draw stroke-sun" pathLength={1} fill="none" strokeWidth="1.6" strokeLinecap="round" d="M106 74 h50 M106 84 h32" style={d(1400)} />
      {[0, 1, 2].map((i) => (
        <circle key={i} cx={30 + i * 9} cy="70" r="2.2" className="ca-dot fill-ink/60" style={{ animationDelay: `${i * 180}ms` }} />
      ))}
    </g>
  );
}

function College() {
  return (
    <g>
      <path {...line} className="fx-draw" pathLength={1} d="M26 42 L90 14 L154 42 Z" style={d(0)} />
      <path {...line} className="fx-draw" pathLength={1} d="M30 46 H150 M28 100 H152 M24 108 H156" style={d(300)} />
      {[42, 68, 94, 120].map((x, i) => (
        <rect key={x} {...line} x={x} y="50" width="10" height="46" className="fx-pop" style={d(500 + i * 130)} />
      ))}
      <g className="fx-pop" style={d(1300)}>
        <circle cx="160" cy="88" r="20" className="fill-bg stroke-sun" strokeWidth="2" />
        <text x="160" y="95" textAnchor="middle" className="fill-sun font-display" fontSize="20" fontWeight="600">₹</text>
      </g>
      <path className="fx-draw stroke-ink" pathLength={1} fill="none" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round" d="M172 70 l5 5 l9 -11" style={d(1700)} />
    </g>
  );
}

function Renewals() {
  return (
    <g>
      <path {...line} className="fx-draw" pathLength={1} d="M24 12 H88 V108 H24 Z" style={d(0)} strokeWidth="1.8" />
      <path {...line} className="fx-draw" pathLength={1} d="M34 28 H78 M34 42 H70 M34 56 H78 M34 70 H60" style={d(400)} />
      <path className="fx-draw stroke-sun" pathLength={1} fill="none" strokeWidth="2" strokeLinecap="round" d="M34 90 H66" style={d(900)} />
      <g className="ca-spin" style={{ transformOrigin: "142px 50px" }}>
        <path {...line} d="M114 50 A28 28 0 0 1 163 33" strokeWidth="2" />
        <path {...line} d="M170 50 A28 28 0 0 1 121 67" strokeWidth="2" />
        <path {...line} d="M157 26 L164 33 L155 38 M127 74 L120 67 L129 62" strokeWidth="2" />
      </g>
      <circle cx="142" cy="50" r="6" className="fx-pop fill-sun" style={d(1200)} />
      <circle cx="142" cy="50" r="6" className="ping fill-sun/40" style={{ transformBox: "fill-box", transformOrigin: "center" }} />
      {[0, 1, 2].map((i) => (
        <rect key={i} x={106 + i * 22} y="96" width="18" height="8" rx="2" className={`fx-pop ${i === 2 ? "fill-sun" : "fill-ink/70"}`} style={d(1500 + i * 120)} />
      ))}
    </g>
  );
}

const ART: Record<string, () => React.ReactElement> = { inventory: Inventory, qr: Qr, plan: Plan, chat: Chat, college: College, renewals: Renewals };

export default function CaseArt({ kind, label }: { kind: string; label: string }) {
  const Art = ART[kind];
  if (!Art) return null;
  return (
    <figure className="mt-6 max-w-[220px] border border-line-strong bg-surface p-2.5 text-ink">
      <svg viewBox="0 0 200 120" className="block h-auto w-full overflow-hidden" role="img" aria-label={label}>
        <Art />
      </svg>
    </figure>
  );
}