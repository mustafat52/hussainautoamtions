"use client";

import { useId, useRef, useState } from "react";
import { LIMITS, validateEnquiry, type EnquiryErrors, type EnquiryInput } from "@/lib/enquiry";
import { whatsappUrl } from "@/lib/site";

const inputCls =
  "field w-full rounded-none border-0 border-b border-line-strong bg-transparent px-0 py-3 text-base text-ink placeholder:text-subtle transition-colors focus:border-sun focus:outline-none focus-visible:outline-none aria-[invalid=true]:border-[#ff9b9b]";

export default function EnquiryForm() {
  const uid = useId();
  const formRef = useRef<HTMLFormElement>(null);
  const [sentUrl, setSentUrl] = useState("");
  const [errors, setErrors] = useState<EnquiryErrors>({});

  function onSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const payload = Object.fromEntries(new FormData(e.currentTarget).entries());
    // Honeypot: real visitors never fill this.
    if (payload.website) return;
    const { values, errors: found } = validateEnquiry(payload);
    setErrors(found);
    const firstBad = Object.keys(found)[0];
    if (firstBad) {
      formRef.current?.querySelector<HTMLElement>(`[name="${firstBad}"]`)?.focus();
      return;
    }

    const message = [
      "*New project enquiry*",
      `*Name:* ${values.name}`,
      `*Business:* ${values.business}`,
      `*Contact:* ${values.contact}`,
      `*What the business does:*\n${values.about}`,
      `*Problem to solve:*\n${values.problem}`,
      values.details && `*Additional details:*\n${values.details}`,
    ]
      .filter(Boolean)
      .join("\n\n");

    const url = whatsappUrl(message);
    setSentUrl(url);
    // Must run directly inside the submit event, or mobile browsers block it.
    window.open(url, "_blank", "noopener,noreferrer");
  }

  const field = (name: keyof EnquiryInput, label: string, opts: { required?: boolean; hint?: string } = {}) => {
    const id = `${uid}-${name}`;
    const err = errors[name];
    return { id, err, label, name, ...opts };
  };

  const Label = ({ id, label, required }: { id: string; label: string; required?: boolean }) => (
    <label htmlFor={id} className="mono-label mb-1 block">
      {label} {required ? <span className="text-sun" aria-hidden="true">*</span> : <span className="text-subtle">optional</span>}
    </label>
  );
  const Err = ({ id, msg }: { id: string; msg?: string }) =>
    msg ? (
      <p id={`${id}-err`} className="mt-1.5 text-[13px] text-[#ff9b9b]">
        {msg}
      </p>
    ) : null;

  const n = field("name", "Name", { required: true });
  const b = field("business", "Business name", { required: true });
  const c = field("contact", "Email or phone", { required: true });
  const a = field("about", "What does your business do?", { required: true });
  const p = field("problem", "What problem are you trying to solve?", { required: true });
  const d = field("details", "Anything else we should know?");

  const aria = (f: { id: string; err?: string }) => ({
    id: f.id,
    "aria-invalid": f.err ? (true as const) : undefined,
    "aria-describedby": f.err ? `${f.id}-err` : undefined,
  });

  return (
    <>
    {sentUrl && (
      <div role="status" className="flex flex-col items-start">
        <h3 className="font-display text-3xl font-semibold tracking-tight">One last step: press send.</h3>
        <p className="mt-3 max-w-md text-[15px] leading-relaxed text-muted">
          Your enquiry is filled in on WhatsApp. It reaches us only after you press send there.
        </p>
        <a href={sentUrl} target="_blank" rel="noopener noreferrer" className="btn-primary mt-8 w-full sm:w-auto">
          Open WhatsApp
        </a>
        <button type="button" onClick={() => setSentUrl("")} className="btn-secondary mt-3 w-full sm:w-auto">
          Edit enquiry
        </button>
      </div>
    )}
    <form ref={formRef} onSubmit={onSubmit} noValidate className={sentUrl ? "hidden" : "relative space-y-7"}>
      <div className="grid gap-5 sm:grid-cols-2">
        <div>
          <Label {...n} />
          <input {...aria(n)} name="name" type="text" autoComplete="name" maxLength={LIMITS.name} className={inputCls} />
          <Err id={n.id} msg={n.err} />
        </div>
        <div>
          <Label {...b} />
          <input {...aria(b)} name="business" type="text" autoComplete="organization" maxLength={LIMITS.business} className={inputCls} />
          <Err id={b.id} msg={b.err} />
        </div>
      </div>
      <div>
        <Label {...c} />
        <input {...aria(c)} name="contact" type="text" inputMode="email" autoComplete="email" maxLength={LIMITS.contact} placeholder="you@company.com or +91 …" className={inputCls} />
        <Err id={c.id} msg={c.err} />
      </div>
      <div>
        <Label {...a} />
        <textarea {...aria(a)} name="about" rows={3} maxLength={LIMITS.about} className={`${inputCls} resize-y`} />
        <Err id={a.id} msg={a.err} />
      </div>
      <div>
        <Label {...p} />
        <textarea {...aria(p)} name="problem" rows={4} maxLength={LIMITS.problem} className={`${inputCls} resize-y`} />
        <Err id={p.id} msg={p.err} />
      </div>
      <div>
        <Label {...d} />
        <textarea {...aria(d)} name="details" rows={3} maxLength={LIMITS.details} className={`${inputCls} resize-y`} />
        <Err id={d.id} msg={d.err} />
      </div>

      {/* Honeypot — hidden from people and assistive tech */}
      <div aria-hidden="true" className="absolute -left-[9999px] h-0 w-0 overflow-hidden">
        <label>
          Website
          <input type="text" name="website" tabIndex={-1} autoComplete="off" />
        </label>
      </div>

      <button type="submit" className="btn-primary w-full sm:w-auto">
        Send on WhatsApp <span aria-hidden="true" className="arrow">→</span>
      </button>
      <p className="text-xs text-subtle">This opens WhatsApp with your details filled in. Press send there to reach us.</p>
    </form>
    </>
  );
}