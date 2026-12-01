import { BenefitsSection } from '@/components/benefits'
import { Carousel } from '@/components/carousel'
import { ContactForm } from '@/components/contact_form'
import { FaqSection } from '@/components/faq'
import { FeaturesSection } from '@/components/features'
import { Footer } from '@/components/footer'
import { Hero } from '@/components/hero'
import { HowItWorks } from '@/components/how_it_works'
import { ImpactSection } from '@/components/impact_section'
import { Navbar } from '@/components/navbar'
import { PlansSection } from '@/components/plans'
import { ProblemSection } from '@/components/problem_section'
import { SecuritySection } from '@/components/security_section'
import { SolutionSection } from '@/components/solution_section'
import { ToquiSection } from '@/components/toqui_section'
import { ValuesSection } from '@/components/value_section'

export default function Page() {
  return (
    <>
      <Navbar />
      <main>
        <Hero />
        <ProblemSection />
        <SolutionSection />
        <HowItWorks />
        <Carousel />
        <BenefitsSection />
        <FeaturesSection />
        <ToquiSection />
        <SecuritySection />
        <ValuesSection />
        <ImpactSection />
        <PlansSection />
        <FaqSection />
        <ContactForm />
      </main>
      <Footer />
    </>
  )
}
