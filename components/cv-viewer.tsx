import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Separator } from "@/components/ui/separator"
import { MapPin, Mail, Phone, Globe, Calendar, Award, GraduationCap, Briefcase } from "lucide-react"

const cvData = {
  personalInfo: {
    name: "Habiba Sheraz",
    title: "Security Analyst & Web Developer",
    email: "habiba.sheraz@email.com",
    phone: "+1 (555) 123-4567",
    location: "New York, NY",
    website: "https://habiba-sheraz.com",
  },
  summary:
    "Experienced Security Analyst and Web Developer with 5+ years of expertise in cybersecurity, threat analysis, and full-stack development. Proven track record of implementing robust security solutions and building scalable web applications. Passionate about bridging the gap between security and development teams to create secure, user-friendly digital experiences.",
  experience: [
    {
      title: "Senior Security Analyst",
      company: "CyberSecure Solutions",
      location: "New York, NY",
      period: "2022 - Present",
      responsibilities: [
        "Lead security assessments and vulnerability management for enterprise clients",
        "Develop and implement incident response procedures and security automation tools",
        "Conduct penetration testing and security audits for web applications and infrastructure",
        "Collaborate with development teams to integrate security best practices into SDLC",
      ],
    },
    {
      title: "Full Stack Developer",
      company: "TechInnovate Inc.",
      location: "New York, NY",
      period: "2020 - 2022",
      responsibilities: [
        "Built and maintained secure web applications using React, Node.js, and PostgreSQL",
        "Implemented authentication systems and security controls for customer-facing applications",
        "Optimized application performance and implemented CI/CD pipelines",
        "Mentored junior developers on secure coding practices and web security fundamentals",
      ],
    },
    {
      title: "Junior Security Analyst",
      company: "SecureNet Technologies",
      location: "Boston, MA",
      period: "2019 - 2020",
      responsibilities: [
        "Monitored security events and investigated potential security incidents",
        "Assisted in vulnerability assessments and security compliance audits",
        "Developed security documentation and standard operating procedures",
        "Supported implementation of security awareness training programs",
      ],
    },
  ],
  education: [
    {
      degree: "Master of Science in Cybersecurity",
      institution: "New York University",
      location: "New York, NY",
      period: "2017 - 2019",
      details: "Specialized in Network Security and Digital Forensics",
    },
    {
      degree: "Bachelor of Science in Computer Science",
      institution: "Boston University",
      location: "Boston, MA",
      period: "2013 - 2017",
      details: "Concentration in Software Engineering and Information Systems",
    },
  ],
  certifications: [
    { name: "Certified Information Systems Security Professional (CISSP)", year: "2023" },
    { name: "Certified Ethical Hacker (CEH)", year: "2022" },
    { name: "AWS Certified Security - Specialty", year: "2022" },
    { name: "CompTIA Security+", year: "2020" },
  ],
  skills: {
    security: [
      "Vulnerability Assessment",
      "Penetration Testing",
      "Incident Response",
      "SIEM/SOAR",
      "Threat Intelligence",
      "Risk Assessment",
      "Compliance (SOC 2, ISO 27001)",
      "Security Automation",
    ],
    development: [
      "JavaScript/TypeScript",
      "React/Next.js",
      "Node.js",
      "Python",
      "PostgreSQL/MongoDB",
      "Docker/Kubernetes",
      "AWS/Azure",
      "CI/CD Pipelines",
    ],
  },
}

export function CVViewer() {
  return (
    <div className="space-y-8">
      {/* Personal Information */}
      <Card>
        <CardHeader>
          <CardTitle className="text-2xl">{cvData.personalInfo.name}</CardTitle>
          <CardDescription className="text-lg">{cvData.personalInfo.title}</CardDescription>
        </CardHeader>
        <CardContent>
          <div className="grid md:grid-cols-2 gap-4">
            <div className="flex items-center">
              <Mail className="mr-2 h-4 w-4 text-muted-foreground" />
              <span>{cvData.personalInfo.email}</span>
            </div>
            <div className="flex items-center">
              <Phone className="mr-2 h-4 w-4 text-muted-foreground" />
              <span>{cvData.personalInfo.phone}</span>
            </div>
            <div className="flex items-center">
              <MapPin className="mr-2 h-4 w-4 text-muted-foreground" />
              <span>{cvData.personalInfo.location}</span>
            </div>
            <div className="flex items-center">
              <Globe className="mr-2 h-4 w-4 text-muted-foreground" />
              <span>{cvData.personalInfo.website}</span>
            </div>
          </div>
        </CardContent>
      </Card>

      {/* Professional Summary */}
      <Card>
        <CardHeader>
          <CardTitle className="flex items-center">
            <Briefcase className="mr-2 h-5 w-5" />
            Professional Summary
          </CardTitle>
        </CardHeader>
        <CardContent>
          <p className="text-muted-foreground leading-relaxed">{cvData.summary}</p>
        </CardContent>
      </Card>

      {/* Experience */}
      <Card>
        <CardHeader>
          <CardTitle className="flex items-center">
            <Briefcase className="mr-2 h-5 w-5" />
            Professional Experience
          </CardTitle>
        </CardHeader>
        <CardContent className="space-y-6">
          {cvData.experience.map((job, index) => (
            <div key={index}>
              <div className="flex flex-col md:flex-row md:items-center md:justify-between mb-2">
                <div>
                  <h3 className="font-semibold text-lg">{job.title}</h3>
                  <p className="text-primary font-medium">{job.company}</p>
                  <p className="text-sm text-muted-foreground">{job.location}</p>
                </div>
                <div className="flex items-center text-sm text-muted-foreground mt-1 md:mt-0">
                  <Calendar className="mr-1 h-4 w-4" />
                  {job.period}
                </div>
              </div>
              <ul className="list-disc list-inside space-y-1 text-muted-foreground">
                {job.responsibilities.map((responsibility, idx) => (
                  <li key={idx}>{responsibility}</li>
                ))}
              </ul>
              {index < cvData.experience.length - 1 && <Separator className="mt-6" />}
            </div>
          ))}
        </CardContent>
      </Card>

      {/* Education */}
      <Card>
        <CardHeader>
          <CardTitle className="flex items-center">
            <GraduationCap className="mr-2 h-5 w-5" />
            Education
          </CardTitle>
        </CardHeader>
        <CardContent className="space-y-4">
          {cvData.education.map((edu, index) => (
            <div key={index}>
              <div className="flex flex-col md:flex-row md:items-center md:justify-between">
                <div>
                  <h3 className="font-semibold">{edu.degree}</h3>
                  <p className="text-primary">{edu.institution}</p>
                  <p className="text-sm text-muted-foreground">{edu.location}</p>
                  <p className="text-sm text-muted-foreground italic">{edu.details}</p>
                </div>
                <div className="flex items-center text-sm text-muted-foreground mt-1 md:mt-0">
                  <Calendar className="mr-1 h-4 w-4" />
                  {edu.period}
                </div>
              </div>
              {index < cvData.education.length - 1 && <Separator className="mt-4" />}
            </div>
          ))}
        </CardContent>
      </Card>

      {/* Certifications */}
      <Card>
        <CardHeader>
          <CardTitle className="flex items-center">
            <Award className="mr-2 h-5 w-5" />
            Certifications
          </CardTitle>
        </CardHeader>
        <CardContent>
          <div className="grid md:grid-cols-2 gap-4">
            {cvData.certifications.map((cert, index) => (
              <div key={index} className="flex items-center justify-between p-3 border rounded-lg">
                <span className="font-medium">{cert.name}</span>
                <Badge variant="secondary">{cert.year}</Badge>
              </div>
            ))}
          </div>
        </CardContent>
      </Card>

      {/* Skills */}
      <Card>
        <CardHeader>
          <CardTitle>Technical Skills</CardTitle>
        </CardHeader>
        <CardContent className="space-y-6">
          <div>
            <h3 className="font-semibold mb-3 text-primary">Security & Risk Management</h3>
            <div className="flex flex-wrap gap-2">
              {cvData.skills.security.map((skill) => (
                <Badge key={skill} variant="outline">
                  {skill}
                </Badge>
              ))}
            </div>
          </div>
          <div>
            <h3 className="font-semibold mb-3 text-accent">Software Development</h3>
            <div className="flex flex-wrap gap-2">
              {cvData.skills.development.map((skill) => (
                <Badge key={skill} variant="outline">
                  {skill}
                </Badge>
              ))}
            </div>
          </div>
        </CardContent>
      </Card>
    </div>
  )
}
