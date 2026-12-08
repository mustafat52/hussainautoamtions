"use client";

import { useEffect, useRef } from "react";

/** Draws scroll progress and pauses animations in sections that are off screen. */
export default function ScrollFX() {
  const bar = useRef<HTMLDivElement>(null);

  useEffect(() => {
    let raf = 0;
    const update = () => {
      raf = 0;
      const max = document.documentElement.scrollHeight - window.innerHeight;
      const p = max > 0 ? Math.min(1, window.scrollY / max) : 0;
      // Style only the two elements that need it. A variable on :root restyles the whole page.
      if (bar.current) bar.current.style.transform = `scaleX(${p})`;
      const ring = document.querySelector<SVGCircleElement>(".bttop-ring");
      if (ring) ring.style.strokeDashoffset = String(100 - p * 100);
    };
    const onScroll = () => {
      if (!raf) raf = requestAnimationFrame(update);
    };
    update();
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", onScroll);

    const phone = window.matchMedia("(max-width: 767px)").matches;
    const io = new IntersectionObserver(
      (entries) =>
        entries.forEach((e) => {
          const off = !e.isIntersecting;
          e.target.toggleAttribute("data-off", off);
          e.target.querySelectorAll("svg").forEach((s) => (off || phone ? s.pauseAnimations() : s.unpauseAnimations()));
        }),
      { rootMargin: "100px 0px" },
    );
    document.querySelectorAll("main > *").forEach((el) => io.observe(el));

    return () => {
      io.disconnect();
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", onScroll);
      if (raf) cancelAnimationFrame(raf);
    };
  }, []);

  return <div ref={bar} className="progress" aria-hidden="true" />;
}