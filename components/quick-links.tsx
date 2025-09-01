import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Shield, Code, User, ArrowRight, Lock, Globe, FileCode } from "lucide-react"
import Link from "next/link"

const links = [
  {
    title: "Security Blog",
    description: "Insights on cybersecurity trends, threat analysis, and best practices for modern digital security",
    icon: Shield,
    href: "/blog",
    gradient: "from-primary/20 to-primary/5",
    iconBg: "bg-primary/10",
    iconColor: "text-primary",
    accent: Lock,
  },
  {
    title: "Web Projects",
    description: "Full-stack applications, security tools, and innovative development showcases",
    icon: Code,
    href: "/projects",
    gradient: "from-accent/20 to-accent/5",
    iconBg: "bg-accent/10",
    iconColor: "text-accent",
    accent: Globe,
  },
  {
    title: "Professional CV",
    description: "Download my resume, certifications, and comprehensive professional background",
    icon: User,
    href: "/cv",
    gradient: "from-secondary/20 to-secondary/5",
    iconBg: "bg-secondary/10",
    iconColor: "text-secondary",
    accent: FileCode,
  },
]

export function QuickLinks() {
  return (
    <section className="py-24 relative overflow-hidden">
      <div className="container max-w-screen-xl">
        <div className="text-center mb-16 animate-fade-in-up">
          <h2 className="text-4xl lg:text-5xl font-bold mb-6 bg-gradient-to-r from-foreground to-muted-foreground bg-clip-text text-transparent">
            Explore My Expertise
          </h2>
          <p className="text-muted-foreground text-xl max-w-3xl mx-auto leading-relaxed">
            Discover my comprehensive approach to cybersecurity analysis and modern web development
          </p>
        </div>

        <div className="grid md:grid-cols-3 gap-8 lg:gap-10">
          {links.map((link, index) => {
            const Icon = link.icon
            const AccentIcon = link.accent
            return (
              <Card
                key={link.href}
                className={`group card-hover border-2 border-border/50 hover:border-primary/30 bg-gradient-to-br ${link.gradient} backdrop-blur-sm animate-fade-in-up`}
                style={{ animationDelay: `${index * 200}ms` }}
              >
                <CardHeader className="pb-4">
                  <div className="relative mb-6">
                    <div className={`inline-flex p-4 rounded-2xl ${link.iconBg} border border-border/20 shadow-lg`}>
                      <Icon className={`h-8 w-8 ${link.iconColor}`} />
                    </div>
                    <div className="absolute -top-2 -right-2 opacity-60 group-hover:opacity-100 transition-opacity">
                      <div className={`p-2 rounded-lg ${link.iconBg} border border-border/20`}>
                        <AccentIcon className={`h-4 w-4 ${link.iconColor}`} />
                      </div>
                    </div>
                  </div>

                  <CardTitle className="text-2xl font-bold mb-3 group-hover:text-primary transition-colors">
                    {link.title}
                  </CardTitle>
                  <CardDescription className="text-base leading-relaxed text-muted-foreground">
                    {link.description}
                  </CardDescription>
                </CardHeader>

                <CardContent className="pt-2">
                  <Button
                    asChild
                    variant="ghost"
                    className="group/btn p-0 h-auto font-semibold text-lg hover:bg-transparent"
                  >
                    <Link
                      href={link.href}
                      className={`flex items-center ${link.iconColor} hover:opacity-80 transition-all`}
                    >
                      Explore Now
                      <ArrowRight className="ml-2 h-5 w-5 transition-transform group-hover/btn:translate-x-2" />
                    </Link>
                  </Button>
                </CardContent>

                <div className="absolute inset-0 rounded-xl bg-gradient-to-r from-primary/5 to-accent/5 opacity-0 group-hover:opacity-100 transition-opacity duration-500 -z-10"></div>
              </Card>
            )
          })}
        </div>

        <div className="mt-20 grid grid-cols-2 md:grid-cols-4 gap-8 animate-fade-in-up [animation-delay:800ms]">
          <div className="text-center">
            <div className="text-3xl font-bold text-primary mb-2">5+</div>
            <div className="text-sm text-muted-foreground font-medium">Years Experience</div>
          </div>
          <div className="text-center">
            <div className="text-3xl font-bold text-accent mb-2">50+</div>
            <div className="text-sm text-muted-foreground font-medium">Security Audits</div>
          </div>
          <div className="text-center">
            <div className="text-3xl font-bold text-secondary mb-2">25+</div>
            <div className="text-sm text-muted-foreground font-medium">Web Projects</div>
          </div>
          <div className="text-center">
            <div className="text-3xl font-bold text-primary mb-2">10+</div>
            <div className="text-sm text-muted-foreground font-medium">Certifications</div>
          </div>
        </div>
      </div>

      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 -z-10">
        <div className="h-[600px] w-[600px] rounded-full bg-gradient-to-r from-primary/5 to-accent/5 blur-3xl"></div>
      </div>
    </section>
  )
}
