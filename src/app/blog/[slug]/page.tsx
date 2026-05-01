import { BlogService } from "@/services/blog.service";
import { Navbar } from "@/components/layout/Navbar";
import { Footer } from "@/components/layout/Footer";
import { FadeIn } from "@/components/ui/Motion";
import { Badge } from "@/components/ui/Badge";
import { Button } from "@/components/ui/Button";
import { MDXRemote } from "next-mdx-remote/rsc";
import { notFound } from "next/navigation";
import { Calendar, Clock, ArrowLeft, Send, Users, Link2 } from "lucide-react";
import Link from "next/link";
import { rehypePrettyCode } from "rehype-pretty-code";
import remarkGfm from "remark-gfm";

export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }) {
  try {
    const { slug } = await params;
    const post = await BlogService.getPostBySlug(slug);
    if (!post) return {};

    return {
      title: `${post.metadata.title} | Tech Blog`,
      description: post.metadata.excerpt,
      openGraph: {
        title: post.metadata.title,
        description: post.metadata.excerpt,
        images: [post.metadata.coverImage],
      },
    };
  } catch (error) {
    return { title: "Blog Post" };
  }
}

const mdxComponents = {
  h1: (props: any) => <h1 className="text-3xl font-bold mt-8 mb-4 text-foreground" {...props} />,
  h2: (props: any) => <h2 className="text-2xl font-bold mt-8 mb-4 text-foreground" {...props} />,
  h3: (props: any) => <h3 className="text-xl font-bold mt-6 mb-3 text-foreground" {...props} />,
  p: (props: any) => <p className="text-muted leading-relaxed mb-4" {...props} />,
  ul: (props: any) => <ul className="list-disc list-inside mb-4 text-muted" {...props} />,
  ol: (props: any) => <ol className="list-decimal list-inside mb-4 text-muted" {...props} />,
  li: (props: any) => <li className="mb-2" {...props} />,
  blockquote: (props: any) => <blockquote className="border-l-4 border-primary bg-block p-4 my-6 italic text-muted" {...props} />,
  code: (props: any) => <code className="bg-block text-primary px-1.5 py-0.5 rounded text-sm" {...props} />,
  pre: (props: any) => <pre className="bg-black/5 dark:bg-white/5 border border-black/10 dark:border-white/10 rounded-xl p-4 my-6 overflow-x-auto" {...props} />,
};

export default async function BlogPostPage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  let post;
  
  try {
    post = await BlogService.getPostBySlug(slug);
  } catch (error) {
    console.error("Error fetching blog post:", error);
    notFound();
  }

  if (!post) {
    notFound();
  }

  return (
    <div className="flex flex-col min-h-screen">
      <Navbar />
      <main className="flex-grow pt-32 pb-24">
        <div className="mx-auto max-w-4xl px-4 sm:px-6 lg:px-8">
          <FadeIn>
            <Link href="/blog" className="inline-flex items-center gap-2 text-sm text-muted hover:text-primary transition-colors mb-8 group">
              <ArrowLeft className="h-4 w-4 transition-transform group-hover:-translate-x-1" /> Back to Blog
            </Link>
            
            <div className="space-y-6 mb-12">
              <Badge variant="accent">{post.metadata.category}</Badge>
              <h1 className="text-4xl font-bold text-foreground sm:text-6xl tracking-tight leading-tight">
                {post.metadata.title}
              </h1>
              
              <div className="flex flex-wrap items-center justify-between gap-6 border-y border-black/5 dark:border-white/5 py-6">
                <div className="flex items-center gap-4">
                  <div className="h-12 w-12 rounded-full bg-primary/20 border border-primary/40 flex items-center justify-center text-lg font-bold text-primary">
                    {post.metadata.author.split(' ').map(n => n[0]).join('')}
                  </div>
                  <div>
                    <div className="text-foreground font-bold">{post.metadata.author}</div>
                    <div className="flex items-center gap-3 text-sm text-muted">
                      <span className="flex items-center gap-1.5"><Calendar className="h-3.5 w-3.5" /> {new Date(post.metadata.date).toLocaleDateString(undefined, { dateStyle: 'long' })}</span>
                      <span className="flex items-center gap-1.5"><Clock className="h-3.5 w-3.5" /> {post.metadata.readingTime}</span>
                    </div>
                  </div>
                </div>
                
                <div className="flex items-center gap-3">
                  <Button variant="outline" size="icon" className="rounded-full h-10 w-10 border-primary/20 text-primary"><Send className="h-4 w-4" /></Button>
                  <Button variant="outline" size="icon" className="rounded-full h-10 w-10 border-primary/20 text-primary"><Users className="h-4 w-4" /></Button>
                  <Button variant="outline" size="icon" className="rounded-full h-10 w-10 border-primary/20 text-primary"><Link2 className="h-4 w-4" /></Button>
                </div>
              </div>
            </div>

            <div className="relative aspect-video w-full overflow-hidden rounded-3xl border border-black/5 dark:border-white/10 mb-12 shadow-2xl">
               <img 
                 src={post.metadata.coverImage} 
                 alt={post.metadata.title}
                 className="object-cover w-full h-full"
               />
               <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent pointer-events-none opacity-40" />
            </div>

            <article className="prose prose-zinc dark:prose-invert max-w-none prose-headings:text-foreground prose-a:text-primary prose-strong:text-foreground prose-code:text-primary">
              <MDXRemote 
                source={post.content} 
                components={mdxComponents}
                options={{
                  mdxOptions: {
                    remarkPlugins: [remarkGfm],
                    rehypePlugins: [
                      [rehypePrettyCode as any, { 
                        theme: "one-dark-pro",
                        keepBackground: true,
                      }]
                    ]
                  }
                }}
              />
            </article>

            <div className="mt-16 pt-8 border-t border-black/5 dark:border-white/10 text-center">
               <h3 className="text-xl font-bold text-foreground mb-6">Enjoyed this post?</h3>
               <p className="text-muted mb-8">Follow me on social media for more tech insights.</p>
               <div className="flex justify-center gap-4">
                  <Button variant="outline" className="border-primary/20 text-primary">Share Post</Button>
                  <Button variant="default">Subscribe to Newsletter</Button>
               </div>
            </div>
          </FadeIn>
        </div>
      </main>
      <Footer />
    </div>
  );
}
