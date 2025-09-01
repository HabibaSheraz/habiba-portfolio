import { Navigation } from "@/components/navigation"
import { Footer } from "@/components/footer"
import { ProjectCard } from "@/components/project-card"
import { Badge } from "@/components/ui/badge"
import type { Metadata } from "next"

export const metadata: Metadata = {
  title: "Projects - Habiba Sheraz",
  description: "Portfolio of cybersecurity and web development projects by Habiba Sheraz",
  openGraph: {
    title: "Projects - Habiba Sheraz",
    description: "Portfolio of cybersecurity and web development projects",
    type: "website",
  },
}

const projects = [
  {
    id: "security-dashboard",
    title: "Enterprise Security Dashboard",
    description:
      "A comprehensive security operations center (SOC) dashboard built with React and Node.js. Features real-time threat monitoring, incident management, and automated alert systems with integration to multiple security tools.",
    longDescription:
      "This enterprise-grade security dashboard provides security analysts with a unified view of their organization's security posture. Built with modern web technologies, it aggregates data from multiple security tools including SIEM systems, vulnerability scanners, and threat intelligence feeds. The dashboard features real-time monitoring, customizable widgets, automated incident response workflows, and comprehensive reporting capabilities.",
    techStack: ["React", "Node.js", "TypeScript", "PostgreSQL", "Redis", "Docker", "Elasticsearch"],
    category: "Security",
    image: "/security-dashboard-dark-theme-charts.png",
    githubUrl: "https://github.com/habiba-sheraz/security-dashboard",
    liveUrl: "https://security-dashboard-demo.vercel.app",
    featured: true,
    status: "Completed",
    year: "2024",
  },
  {
    id: "vulnerability-scanner",
    title: "Automated Vulnerability Scanner",
    description:
      "Python-based vulnerability assessment tool that automates security testing for web applications. Includes OWASP Top 10 detection, custom rule engine, and detailed reporting with remediation suggestions.",
    longDescription:
      "A comprehensive vulnerability scanning solution designed for security professionals and developers. The tool performs automated security assessments of web applications, identifying common vulnerabilities such as SQL injection, XSS, CSRF, and more. Features include a custom rule engine for organization-specific checks, integration with CI/CD pipelines, and detailed reports with prioritized remediation guidance.",
    techStack: ["Python", "Flask", "SQLAlchemy", "Celery", "Redis", "Docker", "Selenium"],
    category: "Security",
    image: "/vulnerability-scanner-terminal-security-tool.png",
    githubUrl: "https://github.com/habiba-sheraz/vuln-scanner",
    liveUrl: null,
    featured: true,
    status: "Completed",
    year: "2023",
  },
  {
    id: "ecommerce-platform",
    title: "Secure E-commerce Platform",
    description:
      "Full-stack e-commerce solution with advanced security features including PCI DSS compliance, fraud detection, and secure payment processing. Built with Next.js and integrated with Stripe.",
    longDescription:
      "A modern e-commerce platform that prioritizes security without compromising user experience. The platform implements multiple layers of security including encrypted data storage, secure payment processing, fraud detection algorithms, and comprehensive audit logging. Features include user authentication, product management, order processing, inventory tracking, and admin dashboard with analytics.",
    techStack: ["Next.js", "TypeScript", "Prisma", "PostgreSQL", "Stripe", "NextAuth.js", "Tailwind CSS"],
    category: "Web Development",
    image: "/ecommerce-website-modern-clean-shopping.png",
    githubUrl: "https://github.com/habiba-sheraz/secure-ecommerce",
    liveUrl: "https://secure-shop-demo.vercel.app",
    featured: true,
    status: "Completed",
    year: "2024",
  },
  {
    id: "incident-response-tool",
    title: "Incident Response Automation",
    description:
      "Automated incident response platform that streamlines security incident handling. Features playbook automation, evidence collection, and integration with popular security tools and communication platforms.",
    longDescription:
      "This incident response platform automates many of the manual tasks involved in security incident handling. It provides predefined playbooks for common incident types, automated evidence collection from various sources, stakeholder notification systems, and detailed incident tracking and reporting. The platform integrates with popular security tools, SIEM systems, and communication platforms like Slack and Microsoft Teams.",
    techStack: ["Python", "Django", "Celery", "PostgreSQL", "Redis", "Docker", "REST APIs"],
    category: "Security",
    image: "/incident-response-automation-security-workflow.png",
    githubUrl: "https://github.com/habiba-sheraz/incident-response",
    liveUrl: null,
    featured: false,
    status: "In Progress",
    year: "2024",
  },
  {
    id: "portfolio-website",
    title: "Personal Portfolio & Blog",
    description:
      "Modern, responsive portfolio website with integrated blog system. Features dark/light mode, MDX support for blog posts, and optimized performance with Next.js 14 and server components.",
    longDescription:
      "A professional portfolio website showcasing both technical skills and writing capabilities. The site features a modern design with dark/light mode support, an integrated blog system powered by MDX, project showcase, and CV management. Built with performance in mind using Next.js 14 server components and optimized for SEO and accessibility.",
    techStack: ["Next.js", "TypeScript", "Tailwind CSS", "MDX", "Vercel", "shadcn/ui"],
    category: "Web Development",
    image: "/portfolio-website-modern-professional-blog.png",
    githubUrl: "https://github.com/habiba-sheraz/portfolio",
    liveUrl: "https://habiba-sheraz.vercel.app",
    featured: false,
    status: "Completed",
    year: "2024",
  },
  {
    id: "threat-intelligence-api",
    title: "Threat Intelligence API",
    description:
      "RESTful API service that aggregates threat intelligence from multiple sources. Provides real-time threat data, IOC enrichment, and risk scoring for security teams and applications.",
    longDescription:
      "A comprehensive threat intelligence API that aggregates data from multiple commercial and open-source threat feeds. The service provides real-time threat data, indicator of compromise (IOC) enrichment, risk scoring, and threat attribution. Features include rate limiting, authentication, caching for performance, and detailed API documentation. Designed to integrate seamlessly with existing security tools and workflows.",
    techStack: ["Node.js", "Express", "MongoDB", "Redis", "Docker", "Swagger", "JWT"],
    category: "Security",
    image: "/threat-intelligence-api-data-security.png",
    githubUrl: "https://github.com/habiba-sheraz/threat-intel-api",
    liveUrl: "https://threat-intel-api.herokuapp.com/docs",
    featured: false,
    status: "Completed",
    year: "2023",
  },
]

const categories = ["All", "Security", "Web Development"]

export default function ProjectsPage() {
  const featuredProjects = projects.filter((project) => project.featured)
  const otherProjects = projects.filter((project) => !project.featured)

  return (
    <div className="min-h-screen bg-background">
      <Navigation />
      <main className="py-16">
        <div className="container max-w-screen-xl">
          {/* Header */}
          <div className="text-center mb-16">
            <h1 className="text-4xl font-bold mb-4">Projects</h1>
            <p className="text-xl text-muted-foreground max-w-3xl mx-auto">
              A showcase of my work in cybersecurity and web development, demonstrating expertise in building secure,
              scalable solutions and security tools.
            </p>
          </div>

          {/* Featured Projects */}
          <section className="mb-16">
            <h2 className="text-2xl font-semibold mb-8 flex items-center">
              <span className="mr-3">Featured Projects</span>
              <Badge variant="secondary">Highlighted Work</Badge>
            </h2>
            <div className="grid lg:grid-cols-2 gap-8">
              {featuredProjects.map((project) => (
                <ProjectCard key={project.id} project={project} featured />
              ))}
            </div>
          </section>

          {/* Other Projects */}
          <section>
            <h2 className="text-2xl font-semibold mb-8">Other Projects</h2>
            <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
              {otherProjects.map((project) => (
                <ProjectCard key={project.id} project={project} />
              ))}
            </div>
          </section>

          {/* Skills Summary */}
          <section className="mt-16 p-8 bg-muted/30 rounded-lg">
            <h2 className="text-2xl font-semibold mb-6 text-center">Technical Expertise</h2>
            <div className="grid md:grid-cols-2 gap-8">
              <div>
                <h3 className="text-lg font-medium mb-4 text-primary">Security Technologies</h3>
                <div className="flex flex-wrap gap-2">
                  {[
                    "Python",
                    "SIEM",
                    "Vulnerability Assessment",
                    "Incident Response",
                    "Threat Intelligence",
                    "OWASP",
                    "Penetration Testing",
                    "Security Automation",
                  ].map((skill) => (
                    <Badge key={skill} variant="outline">
                      {skill}
                    </Badge>
                  ))}
                </div>
              </div>
              <div>
                <h3 className="text-lg font-medium mb-4 text-accent">Web Development</h3>
                <div className="flex flex-wrap gap-2">
                  {["React", "Next.js", "TypeScript", "Node.js", "PostgreSQL", "Docker", "AWS", "Vercel"].map(
                    (skill) => (
                      <Badge key={skill} variant="outline">
                        {skill}
                      </Badge>
                    ),
                  )}
                </div>
              </div>
            </div>
          </section>
        </div>
      </main>
      <Footer />
    </div>
  )
}
