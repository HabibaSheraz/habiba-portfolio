import { Navigation } from "@/components/navigation"
import { HeroSection } from "@/components/hero-section"
import { LatestPosts } from "@/components/latest-posts"
import { QuickLinks } from "@/components/quick-links"
import { Footer } from "@/components/footer"

export default function HomePage() {
  return (
    <div className="min-h-screen bg-background">
      <Navigation />
      <main>
        <HeroSection />
        <QuickLinks />
        <LatestPosts />
      </main>
      <Footer />
    </div>
  )
}
