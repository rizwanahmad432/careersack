import { AnimatedSection } from "@/components/animated-section"

export function SocialProof() {
  return (
    <section className="py-12 md:py-16 border-y bg-muted/30">
      <div className="container px-4 md:px-6 mx-auto">
        <AnimatedSection direction="none" once className="text-center">
          <p className="text-sm font-medium text-muted-foreground mb-8 tracking-widest uppercase">
            Trusted by forward-thinking professionals at
          </p>
          <div className="flex flex-wrap justify-center gap-8 md:gap-16 opacity-70 grayscale hover:grayscale-0 transition-all duration-500">
            {["Acme Corp", "Globex", "Soylent", "Initech", "Umbrella", "Stark Ind."].map((company) => (
              <div key={company} className="flex items-center justify-center">
                <span className="text-xl md:text-2xl font-bold font-mono tracking-tighter text-foreground/80">{company}</span>
              </div>
            ))}
          </div>
        </AnimatedSection>
      </div>
    </section>
  )
}
