import { Navigation } from "@/components/navigation"
import { Footer } from "@/components/footer"
import { CVViewer } from "@/components/cv-viewer"
import { CVActions } from "@/components/cv-actions"
import type { Metadata } from "next"

export const metadata: Metadata = {
  title: "CV - Habiba Sheraz",
  description: "Professional CV and resume of Habiba Sheraz - Security Analyst & Web Developer",
  openGraph: {
    title: "CV - Habiba Sheraz",
    description: "Professional CV and resume - Security Analyst & Web Developer",
    type: "website",
  },
}

export default function CVPage() {
  return (
    <div className="min-h-screen bg-background">
      <Navigation />
      <main className="py-16">
        <div className="container max-w-screen-xl">
          {/* Header */}
          <div className="text-center mb-12">
            <h1 className="text-4xl font-bold mb-4">Curriculum Vitae</h1>
            <p className="text-xl text-muted-foreground max-w-2xl mx-auto">
              Professional background and experience in cybersecurity and web development
            </p>
          </div>

          {/* CV Actions */}
          <CVActions />

          {/* CV Content */}
          <CVViewer />
        </div>
      </main>
      <Footer />
    </div>
  )
}
