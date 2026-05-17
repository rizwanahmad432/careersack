import Link from "next/link"
import { ArrowRight } from "lucide-react"

import { Button } from "@/components/ui/button"
import { AnimatedSection } from "@/components/animated-section"

export function FinalCta() {
  return (
    <section className="py-24 relative overflow-hidden">
      <div className="absolute inset-0 bg-primary/5 -z-10" />
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 rounded-full bg-primary/20 blur-[120px] w-[600px] h-[600px] -z-10" />
      
      <div className="container px-4 md:px-6 mx-auto">
        <AnimatedSection direction="up" className="max-w-4xl mx-auto text-center p-8 md:p-16 rounded-3xl border bg-card/50 backdrop-blur-sm shadow-2xl">
          <h2 className="text-4xl md:text-5xl font-bold tracking-tight mb-6 text-balance">
            Ready to take control of your career trajectory?
          </h2>
          <p className="text-xl text-muted-foreground mb-8 max-w-2xl mx-auto text-balance">
            Join thousands of ambitious professionals who are landing better roles faster with CareerStack.
          </p>
          <Link href="/signup">
            <Button size="lg" className="rounded-full px-12 text-lg h-14">
              Get Started for Free
              <ArrowRight className="ml-2 h-5 w-5" />
            </Button>
          </Link>
          <p className="mt-6 text-sm text-muted-foreground">
            No credit card required. Setup takes less than 2 minutes.
          </p>
        </AnimatedSection>
      </div>
    </section>
  )
}
