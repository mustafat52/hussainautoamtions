"use client";

import { useEffect, useState } from "react";

/** Appears after the first screens; the ring fills with page progress (--p set by ScrollFX). */
export default function BackToTop() {
  const [show, setShow] = useState(false);
  useEffect(() => {
    const on = () => setShow(window.scrollY > 900);
    on();
    window.addEventListener("scroll", on, { passive: true });
    return () => window.removeEventListener("scroll", on);
  }, []);
  return (
    <a
      href="#top"
      aria-label="Back to top"
      tabIndex={show ? 0 : -1}
      className={`fixed bottom-[max(1.25rem,env(safe-area-inset-bottom))] right-[max(1.25rem,env(safe-area-inset-right))] z-40 grid h-12 w-12 place-items-center rounded-full bg-navy-deep text-white shadow-lg transition-[opacity,transform] duration-500 ease-[cubic-bezier(0.22,1,0.36,1)] hover:bg-accent ${show ? "translate-y-0 opacity-100" : "pointer-events-none translate-y-6 opacity-0"}`}
    >
      <svg viewBox="0 0 48 48" className="absolute inset-0 -rotate-90" aria-hidden="true">
        <circle cx="24" cy="24" r="22" fill="none" stroke="rgb(255 255 255 / 0.2)" strokeWidth="2" />
        <circle cx="24" cy="24" r="22" fill="none" stroke="#e0503a" strokeWidth="2" pathLength={100} strokeDasharray="100" style={{ strokeDashoffset: "calc(100 - var(--p, 0) * 100)" }} />
      </svg>
      <span aria-hidden="true" className="bttop-arrow text-lg leading-none">↑</span>
    </a>
  );
}