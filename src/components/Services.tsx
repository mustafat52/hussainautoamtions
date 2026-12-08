import Section from "./Section";
import ServicesExplorer from "./ServicesExplorer";
import Reveal from "./Reveal";

export default function Services() {
  return (
    <Section id="services" label="What we build" title={<>Software built around the way <em>your business works.</em></>}>
      <Reveal anim="up" className="run-host"><ServicesExplorer /></Reveal>
    </Section>
  );
}