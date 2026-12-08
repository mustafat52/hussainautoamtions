"use client";

import { useId, useRef, useState } from "react";
import { LIMITS, validateEnquiry, type EnquiryErrors, type EnquiryInput } from "@/lib/enquiry";
import { SITE, whatsappUrl } from "@/lib/site";

type Status = "idle" | "submitting" | "success" | "error";

const inputCls =
  "field w-full rounded-none border-0 border-b border-line-strong bg-transparent px-0 py-3 text-base text-ink placeholder:text-subtle transition-colors focus:border-sun focus:outline-none focus-visible:outline-none aria-[invalid=true]:border-[#ff9b9b]";

export default function EnquiryForm() {
  const uid = useId();
  const formRef = useRef<HTMLFormElement>(null);
  const [status, setStatus] = useState<Status>("idle");
  const [errors, setErrors] = useState<EnquiryErrors>({});
  const [serverError, setServerError] = useState("");

  async function onSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    if (status === "submitting") return;
    const fd = new FormData(e.currentTarget);
    const payload = Object.fromEntries(fd.entries());
    const { errors: clientErrors } = validateEnquiry(payload);
    setErrors(clientErrors);
    setServerError("");
    const firstBad = Object.keys(clientErrors)[0];
    if (firstBad) {
      formRef.current?.querySelector<HTMLElement>(`[name="${firstBad}"]`)?.focus();
      return;
    }

    setStatus("submitting");
    try {
      const res = await fetch("/api/enquiry", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(payload),
      });
      const data = await res.json().catch(() => ({}));
      if (res.ok && data.ok) {
        setStatus("success");
        formRef.current?.reset();
        return;
      }
      if (data.errors) setErrors(data.errors);
      setServerError(data.error ?? (data.errors ? "Please check the highlighted fields." : "Something went wrong. Please try again."));
      setStatus("error");
    } catch {
      setServerError("We couldn’t reach the server. Check your connection and try again, or message us directly.");
      setStatus("error");
    }
  }

  if (status === "success") {
    return (
      <div role="status" className="flex flex-col items-start border border-line-strong p-8 sm:p-10">
        <span className="grid h-11 w-11 place-items-center bg-sun text-navy-deep">
          <svg width="20" height="20" viewBox="0 0 20 20" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
            <path d="M4 10.5l4 4 8-9" />
          </svg>
        </span>
        <h3 className="mt-6 font-display text-3xl font-semibold tracking-tight">Thank you — we’ve got it.</h3>
        <p className="mt-3 max-w-md text-[15px] leading-relaxed text-muted">
          We’ll read through your details and get back to you to explore how a custom system could work for your business.
        </p>
        <button type="button" onClick={() => setStatus("idle")} className="btn-secondary mt-8">
          Send another enquiry
        </button>
      </div>
    );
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
    <form ref={formRef} onSubmit={onSubmit} noValidate className="relative space-y-7" aria-busy={status === "submitting"}>
      {status === "submitting" && <span aria-hidden="true" className="absolute -top-6 inset-x-0 h-0.5 overflow-hidden sm:-top-9"><span className="loadbar block h-full w-full bg-sun" /></span>}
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

      {status === "error" && serverError && (
        <div role="alert" className="border border-[#ff9b9b]/50 px-4 py-3 text-sm text-[#ffd0d0]">
          {serverError}{" "}
          <a className="underline underline-offset-2" href={whatsappUrl("Hi, I’d like to discuss a project.")} target="_blank" rel="noopener noreferrer">
            WhatsApp us
          </a>{" "}
          or{" "}
          <a className="underline underline-offset-2" href={`mailto:${SITE.email}`}>
            email us
          </a>
          .
        </div>
      )}

      <button type="submit" disabled={status === "submitting"} className="btn-primary w-full disabled:cursor-not-allowed disabled:opacity-60 sm:w-auto">
        {status === "submitting" ? "Sending…" : <>Send enquiry <span aria-hidden="true" className="arrow">→</span></>}
      </button>
      <p className="text-xs text-subtle">Your details are used only to respond to this enquiry.</p>
    </form>
  );
}