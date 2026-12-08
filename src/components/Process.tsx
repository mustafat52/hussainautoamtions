import Section from "./Section";
import Reveal from "./Reveal";

const STEPS = [
  ["Understand", "We understand the business, its operations, current challenges and requirements."],
  ["Design", "We plan the architecture, workflows, modules and user experience."],
  ["Engineer", "We develop the custom software, business logic, database and required integrations."],
  ["Test & deploy", "We validate the system, resolve issues and deploy it for actual business use."],
  ["Support & evolve", "We provide ongoing support and improve the system as business requirements evolve."],
];

export default function Process() {
  return (
    <Section id="process" label="How we work" title={<>From business problem to <em>working system.</em></>}>
      <ol className="relative mt-16 grid gap-10 md:grid-cols-5 md:gap-0">
        <div aria-hidden="true" className="pointer-events-none absolute inset-x-0 -top-[3px] hidden h-[9px] [container-type:inline-size] md:block">
          <span className="runner block h-[9px] w-[9px] rounded-full bg-sun" />
        </div>
        {STEPS.map(([t, d], i) => (
          <Reveal as="li" key={t} delay={i * 260} className="draw-rule group relative pt-7 md:pr-8">
            <span aria-hidden="true" className="fx-pop proc-node absolute -top-[7px] left-0 h-3 w-3 rounded-full border-2 border-ink bg-bg" style={{ "--d": `${i * 260 + 150}ms`, "--d2": `${i * 260 + 600}ms` } as React.CSSProperties} />
            <p className="font-mono text-xs text-sun">{String(i + 1).padStart(2, "0")}</p>
            <h3 className="mt-3 font-display text-xl font-semibold tracking-tight transition-transform duration-300 group-hover:translate-x-1">{t}</h3>
            <p className="mt-2.5 text-sm leading-relaxed text-muted">{d}</p>
          </Reveal>
        ))}
      </ol>
    </Section>
  );
}