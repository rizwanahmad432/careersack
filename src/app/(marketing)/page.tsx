import { Hero } from "@/components/sections/hero"
import { SocialProof } from "@/components/sections/social-proof"
import { FeaturesGrid } from "@/components/sections/features-grid"
import { HowItWorks } from "@/components/sections/how-it-works"
import { Stats } from "@/components/sections/stats"
import { PricingPreview } from "@/components/sections/pricing-preview"
import { Faq } from "@/components/sections/faq"
import { FinalCta } from "@/components/sections/final-cta"

export default function MarketingPage() {
  return (
    <>
      <Hero />
      <SocialProof />
      <FeaturesGrid />
      <HowItWorks />
      <Stats />
      <PricingPreview />
      <Faq />
      <FinalCta />
    </>
  )
}
