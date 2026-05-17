import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@/components/ui/accordion"
import { AnimatedSection } from "@/components/animated-section"

const faqs = [
  {
    question: "Is CareerStack really free?",
    answer: "Yes! Our Hobby plan is completely free and includes everything you need to build a single dynamic portfolio and track up to 5 job applications. You only need to upgrade if you want unlimited tracking, advanced AI features, or custom domains.",
  },
  {
    question: "How does the AI resume generator work?",
    answer: "Our AI analyzes the job description you're applying for and cross-references it with your master experience list. It then suggests which bullet points to include, rephrases them to match the job's keywords, and formats a resume optimized for Applicant Tracking Systems (ATS).",
  },
  {
    question: "Can I use my own custom domain?",
    answer: "Yes! Pro users can connect their own custom domains (e.g., yourname.com) to their CareerStack portfolios for a truly professional brand.",
  },
  {
    question: "Is my data private and secure?",
    answer: "Absolutely. Your data is encrypted and you have full control over what is publicly visible. Portfolios can be set to public, password-protected, or link-only sharing.",
  },
  {
    question: "Can I export my data?",
    answer: "Yes, you can export your entire career history, resumes, and application tracking data at any time in standard formats like JSON and CSV.",
  }
]

export function Faq() {
  return (
    <section id="faq" className="py-20 md:py-32 bg-muted/30">
      <div className="container px-4 md:px-6 mx-auto">
        <AnimatedSection className="text-center max-w-3xl mx-auto mb-16">
          <h2 className="text-3xl md:text-5xl font-bold tracking-tight mb-4">
            Frequently Asked Questions
          </h2>
          <p className="text-xl text-muted-foreground">
            Everything you need to know about CareerStack.
          </p>
        </AnimatedSection>

        <AnimatedSection delay={0.2} className="max-w-3xl mx-auto">
          <Accordion className="w-full space-y-4">
            {faqs.map((faq, index) => (
              <AccordionItem key={index} value={`item-${index}`} className="border bg-card rounded-lg px-6 data-[state=open]:shadow-md transition-all">
                <AccordionTrigger className="text-left font-semibold hover:no-underline py-4">
                  {faq.question}
                </AccordionTrigger>
                <AccordionContent className="text-muted-foreground leading-relaxed pb-4">
                  {faq.answer}
                </AccordionContent>
              </AccordionItem>
            ))}
          </Accordion>
        </AnimatedSection>
      </div>
    </section>
  )
}
