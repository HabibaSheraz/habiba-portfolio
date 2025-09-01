import { Shield, Github, Linkedin, Mail } from "lucide-react"
import Link from "next/link"

export function Footer() {
  return (
    <footer className="border-t border-border bg-background">
      <div className="container max-w-screen-xl py-8">
        <div className="flex flex-col md:flex-row items-center justify-between gap-4">
          <div className="flex items-center space-x-2">
            <Shield className="h-5 w-5 text-primary" />
            <span className="font-semibold">Habiba Sheraz</span>
            <span className="text-muted-foreground text-sm">Security Analyst & Web Developer</span>
          </div>

          <div className="flex items-center space-x-4">
            <Link
              href="https://github.com"
              className="text-muted-foreground hover:text-foreground transition-colors"
              aria-label="GitHub"
            >
              <Github className="h-4 w-4" />
            </Link>
            <Link
              href="https://linkedin.com"
              className="text-muted-foreground hover:text-foreground transition-colors"
              aria-label="LinkedIn"
            >
              <Linkedin className="h-4 w-4" />
            </Link>
            <Link
              href="mailto:contact@habiba-sheraz.com"
              className="text-muted-foreground hover:text-foreground transition-colors"
              aria-label="Email"
            >
              <Mail className="h-4 w-4" />
            </Link>
          </div>
        </div>

        <div className="border-t border-border mt-6 pt-6 text-center text-xs text-muted-foreground">
          <p>&copy; {new Date().getFullYear()} Habiba Sheraz. All rights reserved.</p>
        </div>
      </div>
    </footer>
  )
}
