"use client";

import { useEffect, useRef, type ElementType, type ReactNode } from "react";

/** Adds ".in" once when scrolled into view. CSS decides what that means (see data-anim). */
export default function Reveal({
  children,
  as: Tag = "div",
  delay = 0,
  anim = "up",
  className = "",
}: {
  children: ReactNode;
  as?: ElementType;
  delay?: number;
  anim?: "up" | "left" | "scale" | "wipe";
  className?: string;
}) {
  const ref = useRef<HTMLElement>(null);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    if (typeof IntersectionObserver === "undefined") {
      el.classList.add("in");
      return;
    }
    const io = new IntersectionObserver(
      (entries) => {
        entries.forEach((e) => {
          if (e.isIntersecting || e.boundingClientRect.top < 0) {
            e.target.classList.add("in");
            io.unobserve(e.target);
          }
        });
      },
      { threshold: 0.12, rootMargin: "0px 0px -40px 0px" },
    );
    io.observe(el);
    return () => io.disconnect();
  }, []);

  return (
    <Tag ref={ref} data-anim={anim} className={`reveal ${className}`} style={{ "--d": `${delay}ms` } as React.CSSProperties}>
      {children}
    </Tag>
  );
}
