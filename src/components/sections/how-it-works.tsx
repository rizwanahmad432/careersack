"use client"

import * as React from "react"
import { AnimatedSection } from "@/components/animated-section"
import { cn } from "@/lib/utils"

const steps = [
  {
    id: "step-1",
    title: "Connect & Import",
    description: "Import your experience from LinkedIn or start fresh with our guided builder.",
    image: "Step 1 Interface"
  },
  {
    id: "step-2",
    title: "Customize & Polish",
    description: "Choose from beautiful templates and let our AI help you highlight your best achievements.",
    image: "Step 2 Interface"
  },
  {
    id: "step-3",
    title: "Publish & Apply",
    description: "Share your custom link with recruiters and track your applications in one dashboard.",
    image: "Step 3 Interface"
  }
]

export function HowItWorks() {
  const [activeStep, setActiveStep] = React.useState(0)

  return (
    <section id="how-it-works" className="py-20 md:py-32 bg-muted/30">
      <div className="container px-4 md:px-6 mx-auto">
        <AnimatedSection className="text-center max-w-3xl mx-auto mb-16 md:mb-24">
          <h2 className="text-3xl md:text-5xl font-bold tracking-tight mb-4">
            How CareerStack Works
          </h2>
          <p className="text-xl text-muted-foreground">
            Three simple steps to supercharge your career trajectory.
          </p>
        </AnimatedSection>

        <div className="grid lg:grid-cols-2 gap-12 lg:gap-24 items-center">
          <div className="space-y-6">
            {steps.map((step, index) => (
              <AnimatedSection
                key={step.id}
                delay={0.1 * index}
                direction="left"
              >
                <button
                  onClick={() => setActiveStep(index)}
                  className={cn(
                    "w-full text-left p-6 rounded-2xl transition-all duration-300 border-2",
                    activeStep === index
                      ? "border-primary bg-card shadow-md"
                      : "border-transparent hover:bg-muted/50"
                  )}
                >
                  <h3 className="text-xl md:text-2xl font-semibold mb-2 flex items-center">
                    <span className={cn(
                      "flex items-center justify-center w-8 h-8 rounded-full text-sm mr-4 transition-colors",
                      activeStep === index ? "bg-primary text-primary-foreground" : "bg-muted text-muted-foreground"
                    )}>
                      {index + 1}
                    </span>
                    {step.title}
                  </h3>
                  <p className={cn(
                    "pl-12 text-lg transition-colors",
                    activeStep === index ? "text-muted-foreground" : "text-muted-foreground/60"
                  )}>
                    {step.description}
                  </p>
                </button>
              </AnimatedSection>
            ))}
          </div>

          <AnimatedSection direction="right" className="relative h-[400px] md:h-[500px] lg:h-[600px] rounded-2xl border bg-card shadow-xl overflow-hidden flex items-center justify-center">
            {/* The image/preview area for the active step */}
            <div className="absolute inset-0 bg-gradient-to-br from-primary/5 to-transparent pointer-events-none" />
            
            {steps.map((step, index) => (
              <div
                key={step.id}
                className={cn(
                  "absolute inset-0 flex items-center justify-center p-8 transition-all duration-500 ease-in-out",
                  activeStep === index ? "opacity-100 scale-100" : "opacity-0 scale-95 pointer-events-none"
                )}
              >
                <div className="w-full h-full border rounded-xl bg-muted/30 flex items-center justify-center shadow-sm">
                  <div className="text-2xl font-medium text-muted-foreground/50">
                    {step.image} Mockup
                  </div>
                </div>
              </div>
            ))}
          </AnimatedSection>
        </div>
      </div>
    </section>
  )
}
