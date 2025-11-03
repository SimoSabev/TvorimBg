import { Header } from "@/components/header"
import { Hero } from "@/components/hero"
import { FeaturedArtists } from "@/components/featured-artists"
import { CategoryShowcase } from "@/components/category-showcase"
import { HowItWorks } from "@/components/how-it-works"
import { WorkshopsSection } from "@/components/workshops-section"
import { TestimonialsSection } from "@/components/testimonials-section"
import { CTASection } from "@/components/cta-section"
import { Footer } from "@/components/footer"

export default function Home() {
  return (
    <main className="min-h-screen">
      <Header />
      <Hero />
      <FeaturedArtists />
      <CategoryShowcase />
      <HowItWorks />
      <WorkshopsSection />
      <TestimonialsSection />
      <CTASection />
      <Footer />
    </main>
  )
}
