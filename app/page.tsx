import { Header } from "@/components/header"
import { HeroSection } from "@/components/hero-section"
import { LogoCloud } from "@/components/logo-cloud"
import { BentoGrid } from "@/components/bento-grid"
import { HowItWorks } from "@/components/how-it-works"
import { TerminalDemo } from "@/components/terminal-demo"
import { Pricing } from "@/components/pricing"
import { Testimonials } from "@/components/testimonials"
import { Comparison } from "@/components/comparison"
import { FAQ } from "@/components/faq"
import { FinalCTA } from "@/components/final-cta"
import { Footer } from "@/components/footer"

export default function Home() {
  return (
    <div className="min-h-screen bg-background">
      <Header />
      <main>
        <HeroSection />
        {/* Supademo full-width inline embed - placed immediately after hero */}
        <div className="w-full mt-12">
          <div
            style={{
              position: "relative",
              boxSizing: "content-box",
              maxHeight: "80vh",
              width: "100%",
              aspectRatio: "2.16",
              padding: "40px 0",
            }}
          >
            <iframe
              src="https://app.supademo.com/embed/cmly49lef0mwr1435k4ugy2yc?embed_v=2&utm_source=embed"
              loading="lazy"
              title="DataTawk"
              allow="clipboard-write"
              frameBorder={0}
              allowFullScreen
              style={{ position: "absolute", top: 0, left: 0, width: "100%", height: "100%" }}
            />
          </div>
        </div>
        <LogoCloud />
        <BentoGrid />
        <HowItWorks />
        <TerminalDemo />
        <Testimonials />
        <Comparison />
        <Pricing />
        <FAQ />
        <FinalCTA />
      </main>
      <Footer />
    </div>
  )
}
