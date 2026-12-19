import { SiteShell } from "@/components/site-shell"
import { HeroSection } from "@/components/hero-section"
import { ClientsSection } from "@/components/clients-section"
import { CompaniesSection } from "@/components/companies-section"
import { AboutSection } from "@/components/about-section"
import { ContactSection } from "@/components/contact-section"
import { Footer } from "@/components/footer"

export default function HomePage() {
  return (
    <SiteShell>
      <HeroSection />
      <ClientsSection />
      <CompaniesSection />
      <AboutSection />
      <ContactSection />
      <Footer />
    </SiteShell>
  )
}
