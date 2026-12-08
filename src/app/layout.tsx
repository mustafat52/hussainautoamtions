import type { Metadata, Viewport } from "next";
import "@fontsource-variable/inter";
import "@fontsource-variable/bricolage-grotesque";
import "@fontsource/instrument-serif/400-italic.css";
import "@fontsource/ibm-plex-mono/400.css";
import "@fontsource/ibm-plex-mono/500.css";
import "./globals.css";
import { SITE, instagramUrl } from "@/lib/site";

export const metadata: Metadata = {
  metadataBase: new URL(SITE.url),
  title: {
    default: "Hussaini Automations — Custom Business Systems & Software Engineering",
    template: "%s | Hussaini Automations",
  },
  description: SITE.description,
  applicationName: SITE.name,
  keywords: ["custom business software", "inventory management system", "MIS dashboards", "business management software", "software engineering agency", "workflow automation"],
  alternates: { canonical: "/" },
  openGraph: {
    type: "website",
    siteName: SITE.name,
    title: "Your business. Your imagination. One unified system.",
    description: SITE.description,
    url: "/",
  },
  twitter: { card: "summary_large_image", title: "Hussaini Automations", description: SITE.description },
  robots: { index: true, follow: true },
};

export const viewport: Viewport = { themeColor: "#F1EEE8", colorScheme: "light" };

const jsonLd = {
  "@context": "https://schema.org",
  "@type": "ProfessionalService",
  name: SITE.name,
  url: SITE.url,
  logo: `${SITE.url}/assets/logo.png`,
  description: SITE.description,
  email: SITE.email,
  sameAs: [instagramUrl],
  founder: { "@type": "Person", name: SITE.founder.name },
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" suppressHydrationWarning>
      <head>
        <script dangerouslySetInnerHTML={{ __html: "document.documentElement.classList.add('js')" }} />
        <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }} />
      </head>
      <body>
        <a href="#main" className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-[100] focus:rounded-md focus:bg-sun focus:px-4 focus:py-2 focus:text-sm focus:text-ink">
          Skip to content
        </a>
        {children}
      </body>
    </html>
  );
}