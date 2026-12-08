import Section from "./Section";
import Reveal from "./Reveal";
import { FAQ } from "@/content/faq";

export default function Faq() {
  return (
    <Section id="faq" label="Questions" title={<>Questions we hear <em>before a project starts.</em></>}>
      <div className="mt-12 border-t-2 border-ink border-b border-b-line">
        {FAQ.map(([q, a], i) => (
          <Reveal key={q} anim="left" delay={i * 50} className="draw-rule thin">
            <details className="group">
              <summary className="flex cursor-pointer list-none items-center justify-between gap-6 py-5 [&::-webkit-details-marker]:hidden">
                <span className="font-display text-xl font-medium leading-snug tracking-tight transition-transform duration-300 group-hover:translate-x-1 sm:text-2xl">{q}</span>
                <span className="relative h-4 w-4 shrink-0" aria-hidden="true">
                  <span className="absolute inset-x-0 top-1/2 h-0.5 -translate-y-1/2 bg-ink" />
                  <span className="absolute inset-y-0 left-1/2 w-0.5 -translate-x-1/2 bg-ink transition-transform duration-500 ease-[cubic-bezier(0.22,1,0.36,1)] group-open:rotate-90" />
                </span>
              </summary>
              <p className="faq-a max-w-2xl pb-6 pr-10 text-[15px] leading-relaxed text-muted [text-wrap:pretty]">{a}</p>
            </details>
          </Reveal>
        ))}
      </div>
    </Section>
  );
}