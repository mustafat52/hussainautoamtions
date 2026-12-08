import type { Metadata } from "next";
import Image from "next/image";
import { SITE } from "@/lib/site";

export const metadata: Metadata = {
  title: "Privacy",
  description: "How Hussaini Automations handles the details you send through the enquiry form.",
  alternates: { canonical: "/privacy" },
};

const SECTIONS: [string, string[]][] = [
  ["What we collect", ["When you send an enquiry we receive the details you type into the form: your name, business name, email address or phone number, a description of your business, the problem you want to solve, and any additional details you choose to add.", "If you message us on WhatsApp or email instead, we receive what you send us."]],
  ["How we use it", ["We use these details only to respond to your enquiry and to discuss your project. We do not sell them.", "The form opens WhatsApp with your details filled in. They are sent to us only when you press send there."]],
  ["Cookies and tracking", ["This website does not use advertising or tracking cookies."]],
  ["Your choices", [`To ask what we hold about you, or to have it deleted, email ${SITE.email}.`]],
];

export default function Privacy() {
  return (
    <>
      <header className="border-b border-line">
        <div className="container-x flex h-16 items-center justify-between">
          <a href="/" className="flex items-center gap-3" aria-label="Hussaini Automations — home">
            <Image src="/assets/logo.png" alt="" width={34} height={37} className="h-9 w-auto" />
            <span className="font-display text-[17px] font-semibold tracking-tight">{SITE.name}</span>
          </a>
          <a href="/" className="text-[13px] text-muted hover:text-ink">← Back to home</a>
        </div>
      </header>
      <main id="main" className="container-x py-20 sm:py-28">
        <div className="max-w-2xl">
          <p className="mono-label flex items-center gap-2.5">
            <span className="h-2 w-2 bg-sun" aria-hidden="true" />
            Privacy
          </p>
          <h1 className="mt-5 font-display text-4xl font-semibold leading-[1.05] tracking-tight sm:text-5xl">How we handle your details.</h1>
          <p className="lead mt-6">This page explains what happens to the information you send us through this website.</p>
          <div className="mt-12 border-t-2 border-ink">
            {SECTIONS.map(([h, ps]) => (
              <section key={h} className="border-b border-line py-8">
                <h2 className="font-display text-2xl font-semibold tracking-tight">{h}</h2>
                <div className="mt-3 space-y-3 text-[15px] leading-relaxed text-muted">
                  {ps.map((p) => (
                    <p key={p}>{p}</p>
                  ))}
                </div>
              </section>
            ))}
          </div>
        </div>
      </main>
    </>
  );
}