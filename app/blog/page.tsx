import { Navigation } from "@/components/navigation"
import { Footer } from "@/components/footer"
import { BlogPostCard } from "@/components/blog-post-card"
import { getAllPosts } from "@/lib/blog"
import type { Metadata } from "next"

export const metadata: Metadata = {
  title: "Blog - Habiba Sheraz",
  description: "Insights on cybersecurity, web development, and technology trends by Habiba Sheraz",
  openGraph: {
    title: "Blog - Habiba Sheraz",
    description: "Insights on cybersecurity, web development, and technology trends",
    type: "website",
  },
}

export default function BlogPage() {
  const posts = getAllPosts()

  return (
    <div className="min-h-screen bg-background">
      <Navigation />
      <main className="py-16">
        <div className="container max-w-screen-xl">
          <div className="text-center mb-12">
            <h1 className="text-4xl font-bold mb-4">Blog</h1>
            <p className="text-xl text-muted-foreground max-w-2xl mx-auto">
              Insights on cybersecurity, web development, and the intersection of security and modern technology
            </p>
          </div>

          {posts.length === 0 ? (
            <div className="text-center py-12">
              <p className="text-muted-foreground text-lg mb-4">No blog posts yet.</p>
              <p className="text-muted-foreground">
                Check back soon for insights on cybersecurity and web development!
              </p>
            </div>
          ) : (
            <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
              {posts.map((post) => (
                <BlogPostCard key={post.slug} post={post} />
              ))}
            </div>
          )}
        </div>
      </main>
      <Footer />
    </div>
  )
}
