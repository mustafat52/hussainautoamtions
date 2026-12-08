import Section from "./Section";
import Reveal from "./Reveal";
import EngineeringStack from "./EngineeringStack";
import MobileMore from "./MobileMore";

const TOOLS = ["Connecting existing applications", "Triggering predefined workflows", "Moving information between platforms", "Automating repetitive tasks", "Quickly implementing standard processes"];

const CLAUSES = [
  ["System architecture", "Designing how the entire system should function, how its modules interact and how it should evolve."],
  ["Database design", "Creating appropriate data structures, relationships, validation and data integrity rules."],
  ["Business logic", "Implementing unique business rules, exceptions, calculations, permissions and workflows."],
  ["Security & access control", "Designing authentication, authorisation, data protection and appropriate access restrictions."],
  ["Scalability & performance", "Building systems that can accommodate growing data, users and operational complexity."],
  ["Testing & reliability", "Validating functionality, handling failures, preventing inconsistent data and ensuring predictable behaviour."],
  ["Long-term maintainability", "Designing software that can be understood, updated, extended and supported as business requirements change."],
];

export default function Engineering() {
  return (
    <Section
      id="engineering"
      tone="navy"
      label="The engineering difference"
      title={<>Tools can generate workflows. <em>Engineering builds systems.</em></>}
      intro="Modern platforms and AI tools have made it easier than ever to create applications and automate repetitive tasks. But building a reliable business system involves much more than assembling components."
    >
      <div className="mt-12 grid gap-10 sm:mt-16 sm:gap-12 lg:grid-cols-[minmax(0,3fr)_minmax(0,8fr)] lg:gap-16">
        <Reveal anim="left">
          <p className="mono-label">Tool-based automation &amp; prebuilt solutions</p>
          <MobileMore label="Where tools work well" hideLabel="Hide" className="mt-4 md:mt-0">
            <p className="mt-5 text-[15px] leading-relaxed text-muted">Useful for:</p>
            <ul className="mt-3 divide-y divide-line border-y border-line">
              {TOOLS.map((t) => (
                <li key={t} className="fx-up py-3 text-[15px] text-ink/90" style={{ "--d": `${200 + TOOLS.indexOf(t) * 90}ms` } as React.CSSProperties}>
                  {t}
                </li>
              ))}
            </ul>
            <p className="mt-6 text-[15px] leading-relaxed text-muted">
              They’re often excellent when the requirement fits the available tools, and the right choice for many problems.
            </p>
          </MobileMore>
        </Reveal>

        <Reveal delay={90}>
          <p className="mono-label !text-sun">Software engineering &amp; custom systems</p>
          <p className="mt-5 text-[15px] leading-relaxed text-muted">Actual engineering involves seven layers:</p>
          <div className="mt-4"><EngineeringStack layers={CLAUSES as [string, string][]} /></div>
        </Reveal>
      </div>

      <Reveal anim="wipe" className="mt-14 max-w-3xl sm:mt-20">
        <p className="font-display text-3xl font-semibold leading-[1.1] tracking-tight sm:text-4xl">
          AI can assist development. <span className="mark">It doesn’t replace engineering responsibility.</span>
        </p>
        <p className="lead mt-6">
          We use modern technologies, including AI-assisted development and automation platforms, wherever they make
          sense. But technology is only the means. Understanding, architecting and delivering the right solution is the
          actual work.
        </p>
      </Reveal>
    </Section>
  );
}