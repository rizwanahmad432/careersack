import { AnimatedSection } from "@/components/animated-section"
import { Counter } from "@/components/counter"

const stats = [
  { label: "Active Users", value: 50000, suffix: "+" },
  { label: "Resumes Generated", value: 125000, suffix: "+" },
  { label: "Interviews Landed", value: 35000, suffix: "+" },
  { label: "Success Rate", value: 94, suffix: "%" },
]

export function Stats() {
  return (
    <section className="py-20 bg-primary text-primary-foreground">
      <div className="container px-4 md:px-6 mx-auto">
        <div className="grid grid-cols-2 md:grid-cols-4 gap-8 md:gap-12 text-center">
          {stats.map((stat, index) => (
            <AnimatedSection
              key={stat.label}
              delay={0.1 * index}
              direction="up"
              className="space-y-2"
            >
              <div className="text-4xl md:text-5xl lg:text-6xl font-bold tracking-tighter">
                <Counter to={stat.value} />
                <span>{stat.suffix}</span>
              </div>
              <div className="text-sm md:text-base font-medium opacity-80 uppercase tracking-widest">
                {stat.label}
              </div>
            </AnimatedSection>
          ))}
        </div>
      </div>
    </section>
  )
}
