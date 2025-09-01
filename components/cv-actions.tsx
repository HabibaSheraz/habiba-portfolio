"use client"

import { Button } from "@/components/ui/button"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Download, Upload, FileText, Calendar } from "lucide-react"
import { useState } from "react"

export function CVActions() {
  const [lastUpdated] = useState("January 2024")

  const handleDownload = () => {
    // In a real application, this would download the actual CV file
    const link = document.createElement("a")
    link.href = "/habiba-sheraz-cv.pdf"
    link.download = "Habiba_Sheraz_CV.pdf"
    document.body.appendChild(link)
    link.click()
    document.body.removeChild(link)
  }

  const handleUpload = () => {
    // In a real application, this would open a file upload dialog
    const input = document.createElement("input")
    input.type = "file"
    input.accept = ".pdf"
    input.onchange = (e) => {
      const file = (e.target as HTMLInputElement).files?.[0]
      if (file) {
        console.log("CV file selected:", file.name)
        // Handle file upload logic here
        alert("CV upload functionality would be implemented here")
      }
    }
    input.click()
  }

  return (
    <div className="grid md:grid-cols-2 gap-6 mb-12">
      <Card>
        <CardHeader>
          <CardTitle className="flex items-center">
            <Download className="mr-2 h-5 w-5 text-primary" />
            Download CV
          </CardTitle>
          <CardDescription>Get the latest version of my professional CV in PDF format</CardDescription>
        </CardHeader>
        <CardContent>
          <div className="flex items-center justify-between">
            <div className="flex items-center text-sm text-muted-foreground">
              <Calendar className="mr-1 h-4 w-4" />
              Last updated: {lastUpdated}
            </div>
            <Button onClick={handleDownload} className="flex items-center">
              <FileText className="mr-2 h-4 w-4" />
              Download PDF
            </Button>
          </div>
        </CardContent>
      </Card>

      <Card>
        <CardHeader>
          <CardTitle className="flex items-center">
            <Upload className="mr-2 h-5 w-5 text-accent" />
            Update CV
          </CardTitle>
          <CardDescription>Upload a new version of your CV (PDF format only)</CardDescription>
        </CardHeader>
        <CardContent>
          <div className="flex items-center justify-between">
            <div className="text-sm text-muted-foreground">Maximum file size: 5MB</div>
            <Button onClick={handleUpload} variant="outline" className="flex items-center bg-transparent">
              <Upload className="mr-2 h-4 w-4" />
              Upload New CV
            </Button>
          </div>
        </CardContent>
      </Card>
    </div>
  )
}
