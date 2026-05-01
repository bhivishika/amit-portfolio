import { BlogService } from "@/services/blog.service";
import { Navbar } from "@/components/layout/Navbar";
import { Footer } from "@/components/layout/Footer";
import { FadeIn } from "@/components/ui/Motion";
import { Card, CardContent, CardFooter } from "@/components/ui/Card";
import { Badge } from "@/components/ui/Badge";
import { Button } from "@/components/ui/Button";
import Link from "next/link";
import { Calendar, Clock, User, ArrowRight } from "lucide-react";

export const metadata = {
  title: "Tech Blog | Premium Developer Portfolio",
  description: "Insights, tutorials, and thoughts on web development, AI, and modern software engineering.",
};

export default async function BlogPage() {
  const posts = await BlogService.getAllPosts();
  const categories = await BlogService.getCategories();

  return (
    <div className="flex flex-col min-h-screen">
      <Navbar />
      <main className="flex-grow pt-32 pb-24">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="text-center space-y-4 mb-16">
            <FadeIn>
              <h1 className="text-4xl font-bold text-foreground sm:text-6xl tracking-tight">
                Tech <span className="text-gradient">Blog</span>
              </h1>
              <p className="mx-auto max-w-2xl text-lg text-muted mt-4">
                Deep dives into software engineering, architecture, 
                and the latest technologies.
              </p>
            </FadeIn>
          </div>

          <FadeIn delay={0.2} className="flex flex-wrap justify-center gap-3 mb-12">
             <Badge variant="accent" className="cursor-pointer px-4 py-1.5 text-sm">All Posts</Badge>
             {categories.map(category => (
               <Badge key={category} variant="outline" className="cursor-pointer hover:border-primary/40 px-4 py-1.5 text-sm transition-colors">
                 {category}
               </Badge>
             ))}
          </FadeIn>

          <div className="grid grid-cols-1 gap-8 md:grid-cols-2 lg:grid-cols-3">
            {posts.map((post, index) => (
              <FadeIn key={post.slug} delay={0.1 * index}>
                <Link href={`/blog/${post.slug}`}>
                  <Card className="overflow-hidden group h-full flex flex-col hover:border-primary/30 transition-all">
                    <div className="relative aspect-video overflow-hidden">
                      <img 
                        src={post.coverImage} 
                        alt={post.title}
                        className="object-cover w-full h-full transition-transform duration-500 group-hover:scale-105"
                      />
                      <div className="absolute top-4 left-4">
                        <Badge variant="accent">{post.category}</Badge>
                      </div>
                    </div>
                    <CardContent className="p-6 flex-grow space-y-3">
                      <div className="flex items-center gap-4 text-xs text-muted font-medium">
                        <span className="flex items-center gap-1.5"><Calendar className="h-3.5 w-3.5" /> {new Date(post.date).toLocaleDateString()}</span>
                        <span className="flex items-center gap-1.5"><Clock className="h-3.5 w-3.5" /> {post.readingTime}</span>
                      </div>
                      <h2 className="text-xl font-bold text-foreground group-hover:text-primary transition-colors line-clamp-2">
                        {post.title}
                      </h2>
                      <p className="text-sm text-muted leading-relaxed line-clamp-3">
                        {post.excerpt}
                      </p>
                    </CardContent>
                    <CardFooter className="p-6 pt-0 border-t border-black/5 dark:border-white/5 mt-auto">
                       <div className="flex items-center justify-between w-full pt-4">
                          <div className="flex items-center gap-2">
                             <div className="h-6 w-6 rounded-full bg-primary/20 border border-primary/40 flex items-center justify-center text-[10px] font-bold text-primary">AM</div>
                             <span className="text-xs font-medium text-muted">{post.author}</span>
                          </div>
                          <span className="text-primary text-xs font-bold flex items-center gap-1">
                             Read More <ArrowRight className="h-3 w-3" />
                          </span>
                       </div>
                    </CardFooter>
                  </Card>
                </Link>
              </FadeIn>
            ))}
          </div>
        </div>
      </main>
      <Footer />
    </div>
  );
}
