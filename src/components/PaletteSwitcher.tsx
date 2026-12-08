"use client";

import { useEffect, useState } from "react";

const PALETTES = [
  { id: "cream", name: "Cream · Navy · Orange", sw: ["#f3eee3", "#0e1433", "#ec6a1e"] },
  { id: "copper", name: "Navy · Silver blue · Copper", sw: ["#0a0f1e", "#8fa6d4", "#e87430"] },
  { id: "celadon", name: "Indigo · Celadon · Gold", sw: ["#0b1325", "#a8cdbe", "#f2b93a"] },
  { id: "teal", name: "Cream · Deep teal · Coral", sw: ["#f1eee8", "#0e4f4a", "#f25a42"] },
  { id: "electric", name: "Charcoal · Sand · Electric blue", sw: ["#1e1e1c", "#d8cbb3", "#2f6bff"] },
];

/** Preview-only helper. Shows only when the URL has ?palette (e.g. yoursite.com/?palette). */
export default function PaletteSwitcher() {
  const [on, setOn] = useState(false);
  const [open, setOpen] = useState(true);
  const [cur, setCur] = useState("cream");

  useEffect(() => {
    const q = new URLSearchParams(window.location.search);
    if (!q.has("palette")) return;
    setOn(true);
    setCur(document.documentElement.dataset.palette || "cream");
  }, []);

  if (!on) return null;

  const pick = (id: string) => {
    setCur(id);
    const root = document.documentElement;
    if (id === "cream") delete root.dataset.palette;
    else root.dataset.palette = id;
    try { localStorage.setItem("ha-palette", id); } catch {}
    window.history.replaceState(null, "", `?palette=${id}${window.location.hash}`);
  };

  return (
    <div className="fixed bottom-4 left-4 z-[90] w-[min(300px,calc(100vw-2rem))] border border-[#888] bg-[#111] text-white shadow-2xl" style={{ fontFamily: "ui-sans-serif, system-ui, sans-serif" }}>
      <button type="button" onClick={() => setOpen(!open)} className="flex w-full items-center justify-between px-4 py-3 text-left text-[13px] font-semibold" aria-expanded={open}>
        Palette preview <span aria-hidden="true">{open ? "−" : "+"}</span>
      </button>
      {open && (
        <ul className="border-t border-white/15">
          {PALETTES.map((p) => (
            <li key={p.id}>
              <button type="button" onClick={() => pick(p.id)} className={`flex w-full items-center gap-3 px-4 py-2.5 text-left text-[12px] hover:bg-white/10 ${cur === p.id ? "bg-white/15" : ""}`}>
                <span className="flex">{p.sw.map((c) => <span key={c} className="h-5 w-5 border border-white/30" style={{ background: c }} />)}</span>
                <span className="flex-1">{p.name}</span>
                {cur === p.id && <span aria-hidden="true">✓</span>}
              </button>
            </li>
          ))}
        </ul>
      )}
    </div>
  );
}