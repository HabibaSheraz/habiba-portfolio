"use client"

import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import { useState } from "react"

interface ProjectFilterProps {
  categories: string[]
  onFilterChange: (category: string) => void
}

export function ProjectFilter({ categories, onFilterChange }: ProjectFilterProps) {
  const [activeCategory, setActiveCategory] = useState("All")

  const handleCategoryChange = (category: string) => {
    setActiveCategory(category)
    onFilterChange(category)
  }

  return (
    <div className="flex flex-wrap gap-2 justify-center mb-8">
      {categories.map((category) => (
        <Button
          key={category}
          variant={activeCategory === category ? "default" : "outline"}
          size="sm"
          onClick={() => handleCategoryChange(category)}
          className="transition-all duration-200"
        >
          {category}
          {activeCategory === category && (
            <Badge variant="secondary" className="ml-2 px-1 py-0 text-xs">
              Active
            </Badge>
          )}
        </Button>
      ))}
    </div>
  )
}
