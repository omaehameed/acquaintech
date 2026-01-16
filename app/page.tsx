import { Header } from "@/components/header"
import { HeroSection } from "@/components/hero-section"
import { AboutSection } from "@/components/about-section"
import { VisionMissionSection } from "@/components/vision-mission-section"
import { CoreValuesSection } from "@/components/core-values-section"
import { ChallengesSection } from "@/components/challenges-section"
import { ServicesSection } from "@/components/services-section"
import { MethodologySection } from "@/components/methodology-section"
import { WhyAcquaintechSection } from "@/components/why-acquaintech-section"
import { ContactSection } from "@/components/contact-section"
import { Footer } from "@/components/footer"
import { OrganizationalStructureSection } from "@/components/organizational-structure-section"

export default function Home() {
  return (
    <main className="min-h-screen">
      <Header />
      <HeroSection />
      <AboutSection />
      <VisionMissionSection />
      <CoreValuesSection />
      <ChallengesSection />
      <OrganizationalStructureSection />
      <ServicesSection />
      <MethodologySection />
      <WhyAcquaintechSection />
      <ContactSection />
      <Footer />
    </main>
  )
}
