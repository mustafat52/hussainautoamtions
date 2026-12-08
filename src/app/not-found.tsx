import Image from "next/image";

export default function NotFound() {
  return (
    <main className="grid min-h-screen place-items-center px-6">
      <div className="max-w-md">
        <Image src="/assets/logo.png" alt="Hussaini Automations" width={56} height={60} className="h-14 w-auto" />
        <p className="mono-label mt-10 flex items-center gap-2.5">
          <span className="h-2 w-2 bg-sun" aria-hidden="true" />
          Error 404
        </p>
        <h1 className="mt-4 font-display text-4xl font-semibold leading-[1.05] tracking-tight [text-wrap:balance] sm:text-5xl">This page isn’t part of the system.</h1>
        <p className="lead mt-5">The link may be old, or the page may have moved. The home page has everything.</p>
        <a href="/" className="btn-primary mt-8">
          Back to home <span aria-hidden="true" className="arrow">→</span>
        </a>
      </div>
    </main>
  );
}
