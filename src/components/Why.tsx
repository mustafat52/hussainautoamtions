import Section from "./Section";
import Reveal from "./Reveal";
import MobileMore from "./MobileMore";

const POINTS = [
  "Solutions designed around individual businesses",
  "Unified operational environments",
  "Custom functionality without unnecessary template restrictions",
  "Direct understanding of business requirements",
  "Modern software engineering practices",
  "Systems designed for long-term use",
  "Ongoing support and improvement",
];

const FIRST = 4;

function Point({ p, i }: { p: string; i: number }) {
  return (
    <Reveal as="li" anim="left" delay={(i % FIRST) * 70} className="draw-rule thin group flex items-baseline gap-5 py-5 transition-[padding,background-color] duration-300 hover:bg-sun/[0.07] hover:px-3">
      <span className="h-2 w-2 shrink-0 translate-y-[-2px] bg-sun transition-transform duration-500 ease-out group-hover:rotate-45 group-hover:scale-150" aria-hidden="true" />
      <span className="font-display text-xl font-medium leading-snug tracking-tight transition-transform duration-300 group-hover:translate-x-2 sm:text-2xl">{p}</span>
      <span aria-hidden="true" className="ml-auto hidden font-mono text-xs text-muted/60 transition-all duration-300 group-hover:-translate-x-1 group-hover:text-sun sm:block">{String(i + 1).padStart(2, "0")}</span>
    </Reveal>
  );
}

export default function Why() {
  return (
    <Section id="why" label="Why Hussaini Automations" tone="white" title={<>Not another <em>generic</em> software solution.</>}>
      <ul className="mt-10 border-t-2 border-ink sm:mt-12">
        {POINTS.slice(0, FIRST).map((p, i) => (
          <Point key={p} p={p} i={i} />
        ))}
      </ul>
      <MobileMore label={`${POINTS.length - FIRST} more reasons`} hideLabel="Hide reasons" className="mt-2 md:mt-0">
        <ul className="border-b border-b-line">
          {POINTS.slice(FIRST).map((p, i) => (
            <Point key={p} p={p} i={i + FIRST} />
          ))}
        </ul>
      </MobileMore>
    </Section>
  );
}