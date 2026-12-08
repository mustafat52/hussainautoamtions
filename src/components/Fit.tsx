"use client";

import { useState } from "react";
import Section from "./Section";
import Reveal from "./Reveal";
import MobileMore from "./MobileMore";

const TYPES: [string, string][] = [
  ["Retail & wholesale", "Stock, billing, customers, staff access"],
  ["Hardware, materials & showrooms", "Large catalogues, product identification, inventory"],
  ["Manufacturing & distribution", "Orders, stock movement, production and dispatch"],
  ["Service & recurring-revenue businesses", "Contracts, renewals, payments, follow-ups"],
  ["Architecture, construction & project firms", "Sites, finances, vendors, client documents"],
  ["Colleges & institutions", "Fees, online payments, records, documents"],
  ["NGOs & non-profits", "Helplines, volunteers, cases, reporting"],
  ["Clinics & practices", "Appointments, records, billing, follow-ups"],
];

const SIGNS = [
  "Your team runs on spreadsheets, WhatsApp chats and paperwork",
  "The same information gets typed in more than one place",
  "Off-the-shelf software makes you change how you work",
  "You can’t see stock, money or progress at a glance",
  "You use several tools that don’t talk to each other",
  "Different people should see and do different things",
  "Important documents are hard to find when you need them",
  "The business is growing and the current way is starting to break",
];

export default function Fit() {
  const [on, setOn] = useState<Set<number>>(new Set());
  const toggle = (i: number) =>
    setOn((s) => {
      const n = new Set(s);
      if (n.has(i)) n.delete(i);
      else n.add(i);
      return n;
    });
  const count = on.size;

  return (
    <Section
      id="fit"
      label="Who it’s for"
      className="border-t border-line"
      title={<>Is a <em>custom system</em> right for your business?</>}
      intro="Usually it’s owners, directors and operations heads who are tired of working around their software and want it to work around them."
    >
      <div className="mt-10 grid gap-12 sm:mt-14 sm:gap-14 lg:grid-cols-[minmax(0,5fr)_minmax(0,6fr)] lg:gap-16">
        <div>
          <p className="mono-label">Tick what sounds familiar</p>
          <ul className="mt-4 border-t-2 border-ink">
            {SIGNS.map((t, i) => {
              const checked = on.has(i);
              return (
                <Reveal as="li" key={t} delay={i * 60} anim="left" className="border-b border-line">
                  <button
                    type="button"
                    role="checkbox"
                    aria-checked={checked}
                    onClick={() => toggle(i)}
                    className={`group flex w-full items-start gap-4 py-4 text-left transition-colors duration-300 hover:bg-sun/[0.06] ${checked ? "bg-sun/[0.08]" : ""}`}
                  >
                    <span className={`mt-0.5 grid h-5 w-5 shrink-0 place-items-center border transition-all duration-300 ${checked ? "border-sun bg-sun" : "border-line-strong group-hover:border-ink"}`} aria-hidden="true">
                      <svg viewBox="0 0 16 16" className="h-3.5 w-3.5 text-ink">
                        <path d="M3 8.5l3.2 3L13 4.5" fill="none" stroke="currentColor" strokeWidth="2" pathLength={1} strokeDasharray="1" style={{ strokeDashoffset: checked ? 0 : 1, transition: "stroke-dashoffset 0.35s cubic-bezier(0.22,1,0.36,1)" }} />
                      </svg>
                    </span>
                    <span className={`text-[15px] leading-snug transition-colors duration-300 ${checked ? "text-ink" : "text-ink/80"}`}>{t}</span>
                  </button>
                </Reveal>
              );
            })}
          </ul>

          <div className="mt-6 min-h-[88px]" aria-live="polite">
            <div className="h-1 w-full overflow-hidden bg-line">
              <div className="h-full origin-left bg-sun transition-transform duration-500 ease-[cubic-bezier(0.22,1,0.36,1)]" style={{ transform: `scaleX(${count / SIGNS.length})` }} />
            </div>
            {count >= 2 ? (
              <div className="menu-in mt-4 flex flex-wrap items-center gap-x-6 gap-y-3">
                <p className="font-display text-lg font-semibold tracking-tight">
                  {count} of {SIGNS.length} sound familiar. That’s worth a conversation.
                </p>
                <a href="#contact" className="btn-primary">
                  Discuss Your Project <span aria-hidden="true" className="arrow">→</span>
                </a>
              </div>
            ) : (
              <p className="mt-4 text-sm text-muted">Two or more usually means a custom system will pay off.</p>
            )}
          </div>
        </div>

        <div>
          <p className="mono-label">Businesses we build for</p>
          <MobileMore label={`See all ${TYPES.length} business types`} hideLabel="Hide business types" className="mt-4">
            <ul className="grid gap-px border border-line bg-line sm:grid-cols-2">
              {TYPES.map(([t, d], i) => (
                <Reveal as="li" key={t} anim="scale" delay={i * 70} className="group bg-bg p-5 transition-colors duration-300 hover:bg-surface">
                  <p className="font-mono text-[11px] text-sun">{String(i + 1).padStart(2, "0")}</p>
                  <h3 className="mt-2 font-display text-lg font-semibold leading-snug tracking-tight transition-transform duration-300 group-hover:translate-x-1">{t}</h3>
                  <p className="mt-1.5 text-[13px] leading-snug text-muted">{d}</p>
                </Reveal>
              ))}
            </ul>
            <p className="mt-5 text-sm leading-relaxed text-muted">
              Don’t see your type? If your work runs on processes, records and people, it probably fits.
            </p>
          </MobileMore>
          <div className="mt-8 border-l-2 border-ink pl-5">
            <p className="font-display text-lg font-semibold tracking-tight">Not the right time?</p>
            <p className="mt-1.5 text-sm leading-relaxed text-muted">
              If a ready-made tool already fits how you work, you may not need us yet. We’ll tell you honestly.
            </p>
          </div>
        </div>
      </div>
    </Section>
  );
}