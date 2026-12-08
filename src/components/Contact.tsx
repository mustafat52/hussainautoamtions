import EnquiryForm from "./EnquiryForm";
import Reveal from "./Reveal";
import { SITE, whatsappUrl } from "@/lib/site";

export default function Contact() {
  return (
    <section id="contact" className="on-navy bg-navy-deep">
      <div className="container-x grid grid-cols-1 gap-14 py-16 sm:py-32 lg:grid-cols-[minmax(0,5fr)_minmax(0,6fr)] lg:gap-20">
        <Reveal>
          <p className="mono-label flex items-center gap-2.5">
            <span className="label-dot h-2 w-2 bg-sun" aria-hidden="true" />
            Start a conversation
          </p>
          <h2 className="h2 mt-6 [text-wrap:balance]">Have an idea for how your business should work?</h2>
          <p className="lead mt-6">
            Tell us about your operations, your challenges or even an idea you’ve been thinking about. We’ll help you
            explore how a custom system could bring it to life.
          </p>
          <div className="mt-9 flex flex-col gap-3 sm:flex-row">
            <a href="#enquiry-form" className="btn-primary">
              Let’s Discuss Your Project <span aria-hidden="true" className="arrow">→</span>
            </a>
            <a href="#work" className="btn-secondary">
              Explore Our Work
            </a>
          </div>
          <dl className="mt-12 divide-y divide-line border-y border-line text-[15px]">
            <div className="flex flex-col gap-1 py-4 sm:flex-row sm:gap-6">
              <dt className="mono-label w-24 shrink-0 pt-0.5">Email</dt>
              <dd className="min-w-0 break-words"><a className="inline-block py-1 hover:text-sun" href={`mailto:${SITE.email}`}>{SITE.email}</a></dd>
            </div>
            <div className="flex flex-col gap-1 py-4 sm:flex-row sm:gap-6">
              <dt className="mono-label w-24 shrink-0 pt-0.5">WhatsApp</dt>
              <dd className="min-w-0 break-words">
                <a className="inline-block py-1 hover:text-sun" href={whatsappUrl("Hi, I’d like to discuss a project.")} target="_blank" rel="noopener noreferrer">
                  +{SITE.whatsappNumber.replace(/^(\d{2})(\d{5})(\d{5})$/, "$1 $2 $3")}
                </a>
              </dd>
            </div>
          </dl>
        </Reveal>

        <Reveal anim="left" delay={100}>
          <div id="enquiry-form" className="scroll-mt-24 border border-line-strong p-5 sm:p-9">
            <EnquiryForm />
          </div>
        </Reveal>
      </div>
    </section>
  );
}