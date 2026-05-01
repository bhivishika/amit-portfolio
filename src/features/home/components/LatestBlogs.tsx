"use client";

import { FadeIn } from "@/components/ui/Motion";
import { Card, CardContent, CardFooter } from "@/components/ui/Card";
import { Badge } from "@/components/ui/Badge";
import { Button } from "@/components/ui/Button";
import Link from "next/link";
import { Calendar, Clock, ArrowRight } from "lucide-react";

interface LatestBlogsProps {
  posts: any[];
}

export function LatestBlogs({ posts }: LatestBlogsProps) {
  return (
    <section className="py-24 relative overflow-hidden">
      {/* Section Color Block */}
      <div className="absolute top-0 right-0 -z-10 h-full w-full bg-cyan-900/5 blur-[120px]" />
      <div className="absolute bottom-0 left-0 -z-10 h-64 w-64 bg-accent/5 blur-[100px]" />

      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col md:flex-row justify-between items-end gap-6 mb-16">
          <FadeIn className="max-w-2xl space-y-4">
            <h2 className="text-sm font-bold uppercase tracking-widest text-primary">Insights</h2>
            <h3 className="text-4xl font-bold text-foreground sm:text-5xl">Latest <span className="text-gradient">Articles</span></h3>
            <p className="text-muted">
              Sharing my thoughts on technology, development, and the future of the web.
            </p>
          </FadeIn>
          <FadeIn delay={0.2}>
            <Link href="/blog">
              <Button variant="outline" className="gap-2 border-primary/20 text-primary hover:bg-block">
                View All Posts
                <ArrowRight className="h-4 w-4" />
              </Button>
            </Link>
          </FadeIn>
        </div>

        <div className="grid grid-cols-1 gap-8 md:grid-cols-2 lg:grid-cols-3">
          {posts.slice(0, 3).map((post, index) => (
            <FadeIn key={post.slug} delay={0.1 * index}>
              <Link href={`/blog/${post.slug}`}>
                <Card className="overflow-hidden group h-full flex flex-col hover:border-primary/30 transition-all border-black/5 dark:border-white/10 bg-surface dark:bg-card backdrop-blur-sm">
                  <div className="relative aspect-video overflow-hidden">
                    <img 
                      src={post.coverImage} 
                      alt={post.title}
                      className="object-cover w-full h-full transition-transform duration-500 group-hover:scale-105"
                    />
                    <div className="absolute top-4 left-4">
                      <Badge variant="accent" className="bg-primary text-primary-foreground">{post.category}</Badge>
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
    </section>
  );
}
