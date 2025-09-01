import { Card, CardContent } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { ArrowLeft, ArrowRight } from "lucide-react"
import Link from "next/link"
import type { BlogPost } from "@/lib/blog"

interface BlogPostNavigationProps {
  previousPost: BlogPost | null
  nextPost: BlogPost | null
}

export function BlogPostNavigation({ previousPost, nextPost }: BlogPostNavigationProps) {
  if (!previousPost && !nextPost) {
    return null
  }

  return (
    <section className="py-12 border-t border-border">
      <div className="container max-w-4xl">
        <div className="grid md:grid-cols-2 gap-6">
          {previousPost && (
            <Card className="group hover:shadow-lg transition-all duration-300">
              <CardContent className="p-6">
                <div className="flex items-center text-sm text-muted-foreground mb-2">
                  <ArrowLeft className="mr-2 h-4 w-4" />
                  Previous Post
                </div>
                <h3 className="font-semibold mb-2 group-hover:text-primary transition-colors line-clamp-2">
                  {previousPost.title}
                </h3>
                <Button asChild variant="ghost" size="sm" className="p-0 h-auto">
                  <Link href={`/blog/${previousPost.slug}`}>Read previous post</Link>
                </Button>
              </CardContent>
            </Card>
          )}

          {nextPost && (
            <Card className="group hover:shadow-lg transition-all duration-300">
              <CardContent className="p-6 text-right">
                <div className="flex items-center justify-end text-sm text-muted-foreground mb-2">
                  Next Post
                  <ArrowRight className="ml-2 h-4 w-4" />
                </div>
                <h3 className="font-semibold mb-2 group-hover:text-primary transition-colors line-clamp-2">
                  {nextPost.title}
                </h3>
                <Button asChild variant="ghost" size="sm" className="p-0 h-auto">
                  <Link href={`/blog/${nextPost.slug}`}>Read next post</Link>
                </Button>
              </CardContent>
            </Card>
          )}
        </div>
      </div>
    </section>
  )
}
