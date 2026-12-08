import Section from "./Section";
import Reveal from "./Reveal";
import CaseFlow from "./CaseFlow";
import CaseArt from "./CaseArt";
import MobileMore from "./MobileMore";
import { CASE_STUDIES, type CaseStudy } from "@/content/case-studies";
import { loadManagedProjects, type ManagedProject } from "@/lib/projects";

function Cover({ image, alt }: { image?: string; alt: string }) {
  if (!image) return null;
  return (
    <div className="group/img mt-6 max-w-[200px] overflow-hidden border border-line-strong bg-[#e9e6dd] p-1.5">
      {/* eslint-disable-next-line @next/next/no-img-element */}
      <img src={image} alt={alt} loading="lazy" decoding="async" className="h-auto w-full transition-transform duration-700 ease-out group-hover/img:scale-[1.06]" />
    </div>
  );
}

function Row({ index, client, subtitle, image, children, note, sector, art }: { index: string; client: string; subtitle?: string; image?: string; children: React.ReactNode; note?: string; sector?: string; art?: string }) {
  return (
    <Reveal as="article" className="draw-rule group grid gap-6 py-8 sm:gap-8 sm:py-10 lg:grid-cols-[230px_minmax(0,1fr)] lg:gap-14">
      <header>
        <p className="mono-label flex items-center gap-2">
          <span className="text-sun">{index}</span>
          {sector && <span className="normal-case tracking-normal text-muted">{sector}</span>}
          {note && <span className="border border-line-strong px-1.5 py-0.5 text-[10px] normal-case tracking-normal">{note}</span>}
        </p>
        <h3 className="mt-3 font-display text-3xl font-semibold leading-tight tracking-tight transition-transform duration-300 group-hover:translate-x-1.5">{client}</h3>
        {subtitle && <p className="mt-1.5 text-sm text-muted">{subtitle}</p>}
        {art ? <CaseArt kind={art} label={`${client}: illustration`} /> : <Cover image={image} alt={`${client} project cover`} />}
      </header>
      <div className="min-w-0">{children}</div>
    </Reveal>
  );
}

function CaseRow({ cs, image }: { cs: CaseStudy; image?: string }) {
  return (
    <Row index={cs.index} client={cs.client} subtitle={cs.title} image={image} sector={cs.sector} art={cs.art}>
        <div className="grid gap-8">
          <CaseFlow problem={cs.problem} solution={cs.solution} outcome={cs.outcome} />
          {cs.capabilities.length > 0 && (
            <MobileMore label={`See what we built (${cs.capabilities.length})`} hideLabel="Hide details">
              <p className="mono-label mt-5 md:mt-0">What we built</p>
              <ul className="mt-3 flex flex-wrap gap-2">
                {cs.capabilities.map((c, i) => (
                  <li key={c} className="fx-pop border border-line-strong px-3 py-1.5 text-[13px] text-ink/90 transition-colors duration-300 hover:border-sun hover:bg-sun/10" style={{ "--d": `${300 + i * 70}ms` } as React.CSSProperties}>
                    {c}
                  </li>
                ))}
              </ul>
            </MobileMore>
          )}
        </div>
    </Row>
  );
}

function ManagedRow({ p, n }: { p: ManagedProject; n: number }) {
  return (
    <Row index={String(n).padStart(2, "0")} client={p.name} subtitle={[p.client, p.subtitle].filter(Boolean).join(" · ")} image={p.image || undefined}>
      {p.description && <p className="max-w-2xl text-[15px] leading-relaxed text-ink/90">{p.description}</p>}
      {p.tags && p.tags.length > 0 && (
        <p className="mono-label mt-6 !normal-case !tracking-wide">{p.tags.join("  /  ")}</p>
      )}
      {p.caseLink && (
        <a href={p.caseLink} className="mt-6 inline-flex text-sm font-medium underline decoration-sun decoration-2 underline-offset-4" target="_blank" rel="noopener noreferrer">
          View case study →
        </a>
      )}
    </Row>
  );
}

export default function Work() {
  const managed = loadManagedProjects();
  const matched = new Set(CASE_STUDIES.map((c) => c.match).filter(Boolean));
  const extra = managed.filter((p) => !matched.has(p.name));

  const SHOWN = 2;
  const more = CASE_STUDIES.length - SHOWN + extra.length;

  return (
    <Section
      id="work"
      label="Proof of work"
      tone="white"
      title={<>Real businesses. Real problems. <em>Purpose-built systems.</em></>}
      intro="Systems we’ve designed and built for businesses that needed software shaped around how they operate."
    >
      <div className="mt-10 sm:mt-14">
        {CASE_STUDIES.slice(0, SHOWN).map((cs) => (
          <CaseRow key={cs.id} cs={cs} image={cs.noCover ? undefined : managed.find((p) => p.name === cs.match)?.image || undefined} />
        ))}
        <MobileMore label={`View ${more} more projects`} hideLabel="Hide projects" className="mt-2 md:mt-0">
          {CASE_STUDIES.slice(SHOWN).map((cs) => (
            <CaseRow key={cs.id} cs={cs} image={cs.noCover ? undefined : managed.find((p) => p.name === cs.match)?.image || undefined} />
          ))}
          {extra.map((p, i) => (
            <ManagedRow key={p.name} p={p} n={CASE_STUDIES.length + i + 1} />
          ))}
        </MobileMore>
        <div className="mt-6 h-[2px] bg-ink md:mt-0" />
      </div>
    </Section>
  );
}