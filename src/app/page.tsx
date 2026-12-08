import Header from "@/components/Header";
import ScrollFX from "@/components/ScrollFX";
import Ticker from "@/components/Ticker";
import Hero from "@/components/Hero";
import Problem from "@/components/Problem";
import Philosophy from "@/components/Philosophy";
import Engineering from "@/components/Engineering";
import Services from "@/components/Services";
import Work from "@/components/Work";
import Fit from "@/components/Fit";
import Process from "@/components/Process";
import Why from "@/components/Why";
import Faq from "@/components/Faq";
import { FAQ } from "@/content/faq";
import Contact from "@/components/Contact";
import Footer from "@/components/Footer";
import BackToTop from "@/components/BackToTop";

export default function Home() {
  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify({
            "@context": "https://schema.org",
            "@type": "FAQPage",
            mainEntity: FAQ.map(([q, a]) => ({ "@type": "Question", name: q, acceptedAnswer: { "@type": "Answer", text: a } })),
          }),
        }}
      />
      <ScrollFX />
      <Header />
      <main id="main">
        <Hero />
        <Ticker />
        <Problem />
        <Philosophy />
        <Engineering />
        <Services />
        <Work />
        <Fit />
        <Process />
        <Why />
        <Faq />
        <Contact />
      </main>
      <Footer />
      <BackToTop />
    </>
  );
}