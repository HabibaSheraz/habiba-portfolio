export interface Project {
  id: string
  title: string
  description: string
  longDescription: string
  techStack: string[]
  category: "Security" | "Web Development"
  image: string
  githubUrl: string | null
  liveUrl: string | null
  featured: boolean
  status: "Completed" | "In Progress"
  year: string
}

export const projects: Project[] = [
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
]

export function getProjectsByCategory(category: string): Project[] {
  if (category === "All") {
    return projects
  }
  return projects.filter((project) => project.category === category)
}

export function getFeaturedProjects(): Project[] {
  return projects.filter((project) => project.featured)
}

export function getProjectById(id: string): Project | null {
  return projects.find((project) => project.id === id) || null
}
