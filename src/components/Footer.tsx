import Image from "next/image";
import { SITE, instagramUrl } from "@/lib/site";

const LINKS = [
  { href: "#services", label: "Services" },
  { href: "#work", label: "Proof of Work" },
  { href: "#why", label: "About" },
  { href: "#contact", label: "Contact" },
];

export default function Footer() {
  const { founder } = SITE;
  return (
    <footer className="on-navy border-t border-line bg-navy-deep py-14">
      <div className="container-x">
        <div className="flex flex-col gap-10 md:flex-row md:justify-between">
          <div className="max-w-sm">
            <a href="#top" className="inline-flex items-center gap-3" aria-label="Hussaini Automations — back to top">
              <Image src="/assets/logo.png" alt="" width={34} height={37} className="h-10 w-auto" />
              <span className="font-display text-lg font-semibold tracking-tight">{SITE.name}</span>
            </a>
            <p className="mt-4 font-mono text-sm text-sun">{SITE.tagline}</p>
            <p className="mt-3 text-sm leading-relaxed text-muted">
              A software engineering agency building custom business systems that unify operations, centralise data and
              turn it into insight.
            </p>
          </div>
          <nav aria-label="Footer" className="flex flex-col items-start gap-1 text-sm">
            {LINKS.map((l) => (
              <a key={l.href} href={l.href} className="ulink py-2 text-muted transition-colors hover:text-ink">
                {l.label}
              </a>
            ))}
            <a href={instagramUrl} target="_blank" rel="noopener noreferrer" className="ulink py-2 text-muted transition-colors hover:text-ink">
              Instagram · @{SITE.instagramHandle}
            </a>
          </nav>
        </div>
        <div className="mt-12 flex flex-col gap-2 border-t border-line pt-6 text-xs text-subtle sm:flex-row sm:justify-between">
          <p>
            © {new Date().getFullYear()} {SITE.name}. All rights reserved.{" "}
            <a href="/privacy" className="ml-2 underline underline-offset-2 hover:text-ink">Privacy</a>
          </p>
          <p>
            Founded by{" "}
            {founder.url ? (
              <a href={founder.url} target="_blank" rel="noopener noreferrer" className="text-muted underline-offset-2 hover:text-ink hover:underline">
                {founder.name}
              </a>
            ) : (
              <span className="text-muted">{founder.name}</span>
            )}
          </p>
        </div>
      </div>
    </footer>
  );
}