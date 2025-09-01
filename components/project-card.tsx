import React from "react"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Button } from "@/components/ui/button"
import { ExternalLink, Github, Shield, Code, Calendar, CheckCircle, Clock } from "lucide-react"
import Link from "next/link"

interface Project {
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

interface ProjectCardProps {
  project: Project
  featured?: boolean
}

export function ProjectCard({ project, featured = false }: ProjectCardProps) {
  const categoryIcon = project.category === "Security" ? Shield : Code
  const CategoryIcon = categoryIcon
  const statusIcon = project.status === "Completed" ? CheckCircle : Clock

  return (
    <Card
      className={`group hover:shadow-lg transition-all duration-300 h-full flex flex-col ${featured ? "border-primary/20" : ""}`}
    >
      {/* Project Image */}
      <div className="aspect-video overflow-hidden rounded-t-lg">
        <img
          src={project.image || "/placeholder.svg"}
          alt={project.title}
          className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
        />
      </div>

      <CardHeader className="flex-1">
        {/* Category and Status */}
        <div className="flex items-center justify-between mb-3">
          <Badge variant="secondary" className="flex items-center gap-1">
            <CategoryIcon className="h-3 w-3" />
            {project.category}
          </Badge>
          <div className="flex items-center gap-2 text-sm text-muted-foreground">
            {React.createElement(statusIcon, { className: "h-4 w-4" })}
            <span>{project.status}</span>
          </div>
        </div>

        <CardTitle className="group-hover:text-primary transition-colors line-clamp-2">{project.title}</CardTitle>

        <CardDescription className={`${featured ? "line-clamp-4" : "line-clamp-3"} leading-relaxed`}>
          {featured ? project.longDescription : project.description}
        </CardDescription>

        {/* Year */}
        <div className="flex items-center text-sm text-muted-foreground mt-2">
          <Calendar className="mr-1 h-4 w-4" />
          {project.year}
        </div>
      </CardHeader>

      <CardContent className="pt-0">
        {/* Tech Stack */}
        <div className="mb-4">
          <div className="flex flex-wrap gap-1">
            {project.techStack.slice(0, featured ? 8 : 5).map((tech) => (
              <Badge key={tech} variant="outline" className="text-xs">
                {tech}
              </Badge>
            ))}
            {project.techStack.length > (featured ? 8 : 5) && (
              <Badge variant="outline" className="text-xs">
                +{project.techStack.length - (featured ? 8 : 5)} more
              </Badge>
            )}
          </div>
        </div>

        {/* Action Buttons */}
        <div className="flex gap-2">
          {project.githubUrl && (
            <Button asChild variant="outline" size="sm" className="flex-1 bg-transparent">
              <Link href={project.githubUrl} target="_blank" rel="noopener noreferrer">
                <Github className="mr-2 h-4 w-4" />
                Code
              </Link>
            </Button>
          )}
          {project.liveUrl && (
            <Button asChild size="sm" className="flex-1">
              <Link href={project.liveUrl} target="_blank" rel="noopener noreferrer">
                <ExternalLink className="mr-2 h-4 w-4" />
                Live Demo
              </Link>
            </Button>
          )}
          {!project.githubUrl && !project.liveUrl && (
            <Button variant="outline" size="sm" disabled className="flex-1 bg-transparent">
              Private Project
            </Button>
          )}
        </div>
      </CardContent>
    </Card>
  )
}
