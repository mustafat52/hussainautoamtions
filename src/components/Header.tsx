"use client";

import Image from "next/image";
import { useEffect, useState } from "react";

const LINKS = [
  { href: "#philosophy", label: "Approach" },
  { href: "#engineering", label: "Engineering" },
  { href: "#services", label: "Services" },
  { href: "#work", label: "Work" },
  { href: "#process", label: "Process" },
];

export default function Header() {
  const [open, setOpen] = useState(false);
  const [active, setActive] = useState("");

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && setOpen(false);
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, []);

  useEffect(() => {
    document.body.style.overflow = open ? "hidden" : "";
    return () => {
      document.body.style.overflow = "";
    };
  }, [open]);

  useEffect(() => {
    const ids = LINKS.map((l) => l.href.slice(1));
    const els = ids.map((id) => document.getElementById(id)).filter(Boolean) as HTMLElement[];
    if (typeof IntersectionObserver === "undefined") return;
    const io = new IntersectionObserver(
      (entries) => entries.forEach((e) => e.isIntersecting && setActive(e.target.id)),
      { rootMargin: "-45% 0px -50% 0px" },
    );
    els.forEach((el) => io.observe(el));
    return () => io.disconnect();
  }, []);

  return (
    <header className="fixed inset-x-0 top-0 z-50 border-b border-line">
      <div aria-hidden="true" className="absolute inset-0 -z-10 bg-bg/90 backdrop-blur-md" />
      <div className="container-x flex h-16 items-center justify-between">
        <a href="#top" className="flex items-center gap-3" aria-label="Hussaini Automations — home">
          <Image src="/assets/logo.png" alt="" width={34} height={37} priority className="h-9 w-auto" />
          <span className="font-display text-[17px] font-semibold tracking-tight">Hussaini Automations</span>
        </a>

        <nav aria-label="Primary" className="hidden items-center gap-9 md:flex">
          {LINKS.map((l) => (
            <a key={l.href} href={l.href} className={`group relative py-1 text-[13px] transition-colors hover:text-ink ${active === l.href.slice(1) ? "text-ink" : "text-muted"}`}>
              {l.label}
              <span aria-hidden="true" className={`absolute inset-x-0 -bottom-0.5 h-[2px] origin-left bg-sun transition-transform duration-300 ease-out ${active === l.href.slice(1) ? "scale-x-100" : "scale-x-0 group-hover:scale-x-100"}`} />
            </a>
          ))}
        </nav>

        <div className="flex items-center gap-3">
          <a href="#contact" className="btn-primary hidden !h-10 !px-5 sm:inline-flex">
            Discuss Your Project
          </a>
          <button
            type="button"
            className="relative grid h-10 w-10 place-items-center border border-line-strong transition-colors hover:border-ink md:hidden"
            aria-expanded={open}
            aria-controls="mobile-nav"
            aria-label={open ? "Close menu" : "Open menu"}
            onClick={() => setOpen((v) => !v)}
          >
            <span aria-hidden="true" className={`absolute h-0.5 w-5 bg-current transition-transform duration-500 ease-[cubic-bezier(0.22,1,0.36,1)] ${open ? "rotate-45" : "-translate-y-[4px]"}`} />
            <span aria-hidden="true" className={`absolute h-0.5 w-5 bg-current transition-transform duration-500 ease-[cubic-bezier(0.22,1,0.36,1)] ${open ? "-rotate-45" : "translate-y-[4px]"}`} />
          </button>
        </div>
      </div>

      {open && (
        <nav id="mobile-nav" aria-label="Mobile" className="fixed inset-x-0 bottom-0 top-16 z-40 overflow-y-auto border-t border-line bg-bg/95 backdrop-blur-xl md:hidden">
          <div className="container-x flex min-h-full flex-col py-6">
            {LINKS.map((l, i) => (
              <a key={l.href} href={l.href} onClick={() => setOpen(false)} className="menu-in border-b border-line py-5 font-display text-3xl font-semibold tracking-tight" style={{ animationDelay: `${Math.min(i * 60, 400)}ms` }}>
                {l.label}
              </a>
            ))}
            <a href="#contact" onClick={() => setOpen(false)} className="btn-primary menu-in mt-8" style={{ animationDelay: "360ms" }}>
              Discuss Your Project <span aria-hidden="true" className="arrow">→</span>
            </a>
          </div>
        </nav>
      )}
    </header>
  );
}
