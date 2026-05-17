import { Briefcase, FileText, LineChart, Shield, Sparkles, Target } from "lucide-react"
import { AnimatedSection } from "@/components/animated-section"

const features = [
  {
    icon: <Briefcase className="h-6 w-6" />,
    title: "Portfolio Builder",
    description: "Create stunning, dynamic portfolios that showcase your work beautifully on any device."
  },
  {
    icon: <Target className="h-6 w-6" />,
    title: "Application Tracker",
    description: "Manage your entire job search pipeline from initial application to final offer."
  },
  {
    icon: <FileText className="h-6 w-6" />,
    title: "Resume Generator",
    description: "Generate role-specific resumes tailored to beat ATS systems with one click."
  },
  {
    icon: <LineChart className="h-6 w-6" />,
    title: "Career Analytics",
    description: "Get insights into your application success rates and profile views."
  },
  {
    icon: <Shield className="h-6 w-6" />,
    title: "Privacy First",
    description: "Your data is yours. Control exactly what recruiters and employers can see."
  },
  {
    icon: <Sparkles className="h-6 w-6" />,
    title: "AI-Powered Insights",
    description: "Receive personalized feedback on your portfolio and resume to improve your chances."
  }
]

export function FeaturesGrid() {
  return (
    <section id="features" className="py-20 md:py-32">
      <div className="container px-4 md:px-6 mx-auto">
        <AnimatedSection className="text-center max-w-3xl mx-auto mb-16 md:mb-24">
          <h2 className="text-3xl md:text-5xl font-bold tracking-tight mb-4">
            Everything you need to accelerate your career
          </h2>
          <p className="text-xl text-muted-foreground">
            A comprehensive suite of tools designed to help you stand out and land your dream role.
          </p>
        </AnimatedSection>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
          {features.map((feature, index) => (
            <AnimatedSection
              key={feature.title}
              delay={0.1 * index}
              direction="up"
              className="group relative p-8 rounded-2xl border bg-card hover:shadow-lg transition-all duration-300"
            >
              <div className="absolute inset-0 bg-gradient-to-br from-primary/5 to-transparent rounded-2xl opacity-0 group-hover:opacity-100 transition-opacity" />
              <div className="relative z-10">
                <div className="w-12 h-12 rounded-lg bg-primary/10 flex items-center justify-center text-primary mb-6 group-hover:scale-110 transition-transform">
                  {feature.icon}
                </div>
                <h3 className="text-xl font-semibold mb-3">{feature.title}</h3>
                <p className="text-muted-foreground leading-relaxed">
                  {feature.description}
                </p>
              </div>
            </AnimatedSection>
          ))}
        </div>
      </div>
    </section>
  )
}
