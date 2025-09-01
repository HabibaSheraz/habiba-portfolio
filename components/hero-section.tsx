import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import { ArrowRight, Shield, Code, FileText, Mail } from "lucide-react"
import Link from "next/link"

export function HeroSection() {
  return (
    <section className="relative py-24 lg:py-32">
      <div className="container max-w-screen-lg">
        <div className="mx-auto max-w-4xl">
          <div className="mb-12 flex justify-center animate-fade-in-up">
            <Badge
              variant="secondary"
              className="px-4 py-2 text-sm font-medium rounded-full bg-muted/50 text-foreground border-0"
            >
              <Shield className="mr-2 h-4 w-4" />
              Security Analyst & Web Developer
            </Badge>
          </div>

          <div className="text-center mb-8 animate-fade-in-up [animation-delay:200ms]">
            <h1 className="text-4xl sm:text-6xl lg:text-7xl font-light tracking-tight text-balance mb-4">
              <span className="block text-muted-foreground text-2xl sm:text-3xl lg:text-4xl font-normal mb-2">
                Hi, I'm
              </span>
              <span className="block font-bold text-foreground">Habiba Sheraz</span>
            </h1>
          </div>

          <p className="text-center mb-12 text-lg sm:text-xl text-muted-foreground text-pretty max-w-2xl mx-auto leading-relaxed animate-fade-in-up [animation-delay:400ms]">
            I specialize in cybersecurity analysis and modern web development, creating secure, scalable digital
            solutions that protect and perform.
          </p>

          <div className="flex flex-col sm:flex-row gap-4 justify-center items-center mb-16 animate-fade-in-up [animation-delay:600ms]">
            <Button asChild size="lg" className="rounded-full px-8">
              <Link href="/projects">
                <Code className="mr-2 h-4 w-4" />
                View Projects
                <ArrowRight className="ml-2 h-4 w-4" />
              </Link>
            </Button>

            <Button asChild variant="outline" size="lg" className="rounded-full px-8 bg-transparent">
              <Link href="/blog">
                <FileText className="mr-2 h-4 w-4" />
                Read Blog
              </Link>
            </Button>

            <Button asChild variant="ghost" size="lg" className="rounded-full px-8">
              <Link href="mailto:habiba.sheraz@example.com">
                <Mail className="mr-2 h-4 w-4" />
                Contact
              </Link>
            </Button>
          </div>

          <div className="grid grid-cols-2 sm:grid-cols-4 gap-8 max-w-2xl mx-auto animate-fade-in-up [animation-delay:800ms]">
            <div className="text-center">
              <div className="w-12 h-12 mx-auto mb-3 rounded-full bg-primary/10 flex items-center justify-center">
                <Shield className="h-6 w-6 text-primary" />
              </div>
              <p className="text-sm font-medium text-muted-foreground">Security</p>
            </div>
            <div className="text-center">
              <div className="w-12 h-12 mx-auto mb-3 rounded-full bg-primary/10 flex items-center justify-center">
                <Code className="h-6 w-6 text-primary" />
              </div>
              <p className="text-sm font-medium text-muted-foreground">Development</p>
            </div>
            <div className="text-center">
              <div className="w-12 h-12 mx-auto mb-3 rounded-full bg-primary/10 flex items-center justify-center">
                <FileText className="h-6 w-6 text-primary" />
              </div>
              <p className="text-sm font-medium text-muted-foreground">Analysis</p>
            </div>
            <div className="text-center">
              <div className="w-12 h-12 mx-auto mb-3 rounded-full bg-primary/10 flex items-center justify-center">
                <Mail className="h-6 w-6 text-primary" />
              </div>
              <p className="text-sm font-medium text-muted-foreground">Consulting</p>
            </div>
          </div>
        </div>
      </div>

      <div className="absolute inset-0 -z-10">
        <div className="absolute inset-0 bg-gradient-to-b from-background via-background to-muted/20"></div>
        <div className="absolute top-0 left-1/2 -translate-x-1/2 w-full max-w-4xl h-px bg-gradient-to-r from-transparent via-border to-transparent"></div>
      </div>
    </section>
  )
}
