import Link from "next/link"
import { ArrowRight, Sparkles } from "lucide-react"

import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import { AnimatedSection } from "@/components/animated-section"

export function Hero() {
  return (
    <section className="relative overflow-hidden pt-24 md:pt-32 pb-16 md:pb-24">
      {/* Background gradients */}
      <div className="absolute inset-0 -z-10 bg-[radial-gradient(ellipse_at_top,_var(--tw-gradient-stops))] from-primary/10 via-background to-background" />
      <div className="absolute top-0 right-0 -z-10 translate-x-1/3 -translate-y-1/4 rounded-full bg-primary/10 blur-[120px] w-[600px] h-[600px]" />
      
      <div className="container px-4 md:px-6 mx-auto text-center">
        <AnimatedSection direction="up" delay={0.1} className="max-w-3xl mx-auto space-y-8">
          <Badge variant="outline" className="px-4 py-1.5 rounded-full border-primary/20 bg-primary/5 text-primary mb-4">
            <Sparkles className="h-3.5 w-3.5 mr-2" />
            <span>The New Standard for Career Management</span>
          </Badge>
          
          <h1 className="text-4xl md:text-6xl lg:text-7xl font-bold tracking-tight text-balance">
            Your Entire Career,{" "}
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-primary to-primary/60">
              One Unified Stack.
            </span>
          </h1>
          
          <p className="text-xl text-muted-foreground max-w-2xl mx-auto text-balance">
            Build dynamic portfolios, track job applications, and land your next role faster with the ultimate toolchain for ambitious professionals.
          </p>
          
          <div className="flex flex-col sm:flex-row items-center justify-center gap-4 pt-4">
            <Link href="/signup">
              <Button size="lg" className="w-full sm:w-auto rounded-full px-8">
                Start Building Free
                <ArrowRight className="ml-2 h-4 w-4" />
              </Button>
            </Link>
            <Link href="#features">
              <Button size="lg" variant="outline" className="w-full sm:w-auto rounded-full px-8">
                See How It Works
              </Button>
            </Link>
          </div>
        </AnimatedSection>

        {/* Hero Image Mockup */}
        <AnimatedSection direction="up" delay={0.3} className="mt-16 md:mt-24 mx-auto max-w-5xl relative">
          <div className="rounded-xl border bg-background/50 backdrop-blur-sm shadow-2xl p-2 md:p-4 relative z-10 overflow-hidden">
            <div className="absolute top-0 left-0 right-0 h-1/2 bg-gradient-to-b from-primary/5 to-transparent pointer-events-none" />
            <div className="aspect-[16/9] rounded-lg border bg-muted/30 overflow-hidden relative flex items-center justify-center group hover:border-primary/50 transition-colors duration-500">
              <div className="w-full h-full bg-gradient-to-br from-background to-muted flex items-center justify-center">
                <div className="text-center space-y-4 group-hover:scale-110 transition-transform duration-500">
                  <div className="w-16 h-16 rounded-2xl bg-primary/10 flex items-center justify-center mx-auto shadow-inner">
                    <Sparkles className="h-8 w-8 text-primary" />
                  </div>
                  <p className="font-medium text-muted-foreground">Interactive Dashboard Demo</p>
                </div>
              </div>
            </div>
          </div>
        </AnimatedSection>
      </div>
    </section>
  )
}
