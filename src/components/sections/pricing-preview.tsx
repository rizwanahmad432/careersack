import Link from "next/link"
import { Check } from "lucide-react"

import { Button } from "@/components/ui/button"
import { AnimatedSection } from "@/components/animated-section"

const plans = [
  {
    name: "Hobby",
    price: "Free",
    description: "Everything you need to get started.",
    features: [
      "1 Dynamic Portfolio",
      "5 Job Applications Tracked",
      "Basic Resume Templates",
      "Community Support"
    ],
    button: "Get Started",
    href: "/signup",
    popular: false,
  },
  {
    name: "Pro",
    price: "$12",
    period: "/month",
    description: "Advanced tools for serious job seekers.",
    features: [
      "Unlimited Portfolios",
      "Unlimited Application Tracking",
      "Premium ATS-Friendly Templates",
      "AI Resume Analysis",
      "Custom Domain Support",
      "Priority Support"
    ],
    button: "Start Free Trial",
    href: "/signup?plan=pro",
    popular: true,
  }
]

export function PricingPreview() {
  return (
    <section id="pricing" className="py-20 md:py-32">
      <div className="container px-4 md:px-6 mx-auto">
        <AnimatedSection className="text-center max-w-3xl mx-auto mb-16 md:mb-24">
          <h2 className="text-3xl md:text-5xl font-bold tracking-tight mb-4">
            Simple, transparent pricing
          </h2>
          <p className="text-xl text-muted-foreground">
            No hidden fees. No surprise charges. Upgrade only when you need more power.
          </p>
        </AnimatedSection>

        <div className="grid md:grid-cols-2 gap-8 max-w-5xl mx-auto">
          {plans.map((plan, index) => (
            <AnimatedSection
              key={plan.name}
              delay={0.1 * index}
              direction="up"
              className={`relative flex flex-col p-8 rounded-3xl border bg-card shadow-sm ${
                plan.popular ? "border-primary shadow-xl scale-100 md:scale-105 z-10" : "scale-100"
              }`}
            >
              {plan.popular && (
                <div className="absolute top-0 right-1/2 translate-x-1/2 -translate-y-1/2 px-3 py-1 bg-primary text-primary-foreground text-xs font-semibold uppercase tracking-widest rounded-full">
                  Most Popular
                </div>
              )}
              
              <div className="mb-8">
                <h3 className="text-2xl font-bold mb-2">{plan.name}</h3>
                <p className="text-muted-foreground">{plan.description}</p>
              </div>
              
              <div className="mb-8 flex items-baseline text-5xl font-extrabold">
                {plan.price}
                {plan.period && (
                  <span className="text-xl font-medium text-muted-foreground ml-1">
                    {plan.period}
                  </span>
                )}
              </div>
              
              <ul className="space-y-4 mb-8 flex-1">
                {plan.features.map((feature) => (
                  <li key={feature} className="flex items-center">
                    <Check className="h-5 w-5 text-primary mr-3 flex-shrink-0" />
                    <span className="text-muted-foreground">{feature}</span>
                  </li>
                ))}
              </ul>
              
              <Link href={plan.href} className="w-full">
                <Button 
                  size="lg" 
                  className="w-full rounded-full" 
                  variant={plan.popular ? "default" : "outline"}
                >
                  {plan.button}
                </Button>
              </Link>
            </AnimatedSection>
          ))}
        </div>
      </div>
    </section>
  )
}
