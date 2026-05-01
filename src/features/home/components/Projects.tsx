"use client";

import { FadeIn, SlideIn } from "@/components/ui/Motion";
import { Card, CardContent, CardFooter } from "@/components/ui/Card";
import { Button } from "@/components/ui/Button";
import { Badge } from "@/components/ui/Badge";
import { ExternalLink, Code, Eye } from "lucide-react";
import { motion } from "framer-motion";

const projects = [
  {
    title: "AI SaaS Platform",
    description: "A premium AI-powered SaaS platform with high-performance dashboards and futuristic UI components.",
    image: "https://images.unsplash.com/photo-1677442136019-21780ecad995?q=80&w=800&auto=format&fit=crop",
    tags: ["Next.js", "OpenAI", "Tailwind", "PostgreSQL"],
    liveUrl: "#",
    githubUrl: "#",
  },
  {
    title: "Modern E-Commerce",
    description: "Full-stack e-commerce solution with real-time inventory, premium product pages, and Stripe integration.",
    image: "https://images.unsplash.com/photo-1557821552-17105176677c?q=80&w=800&auto=format&fit=crop",
    tags: ["React", "Node.js", "Stripe", "MongoDB"],
    liveUrl: "#",
    githubUrl: "#",
  },
  {
    title: "Portfolio Engine",
    description: "A customizable portfolio engine for developers to showcase their work with high-end animations.",
    image: "https://images.unsplash.com/photo-1460925895917-afdab827c52f?q=80&w=800&auto=format&fit=crop",
    tags: ["TypeScript", "Framer Motion", "Next.js"],
    liveUrl: "#",
    githubUrl: "#",
  },
];

export function Projects() {
  return (
    <section id="projects" className="py-24 relative overflow-hidden">
      {/* Section Color Block */}
      <div className="absolute top-0 left-0 -z-10 h-full w-full bg-blue-900/10 blur-[150px]" />
      <div className="absolute -bottom-24 -right-24 -z-10 h-96 w-96 rounded-full bg-violet-600/10 blur-[100px]" />
      
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col md:flex-row justify-between items-end gap-6 mb-16">
          <FadeIn className="max-w-2xl space-y-4">
            <h2 className="text-sm font-bold uppercase tracking-widest text-primary">Portfolio</h2>
            <h3 className="text-4xl font-bold text-foreground sm:text-5xl">Featured <span className="text-gradient">Projects</span></h3>
            <p className="text-muted">
              A selection of my recent works where I combine aesthetic design 
              with powerful engineering.
            </p>
          </FadeIn>
          <FadeIn delay={0.2}>
            <Button variant="outline" className="gap-2 border-primary/20 text-primary hover:bg-block">
              View All Projects
              <ExternalLink className="h-4 w-4" />
            </Button>
          </FadeIn>
        </div>

        <div className="grid grid-cols-1 gap-8 md:grid-cols-2 lg:grid-cols-3">
          {projects.map((project, index) => (
            <FadeIn key={index} delay={0.1 * index}>
              <motion.div
                whileHover={{ y: -10 }}
                transition={{ duration: 0.3 }}
              >
                <Card className="overflow-hidden group border-black/5 dark:border-white/10 h-full flex flex-col bg-surface dark:bg-card">
                  <div className="relative aspect-video overflow-hidden">
                    <img 
                      src={project.image} 
                      alt={project.title}
                      className="object-cover w-full h-full transition-transform duration-500 group-hover:scale-110"
                    />
                    <div className="absolute inset-0 bg-black/60 opacity-0 group-hover:opacity-100 transition-opacity flex items-center justify-center gap-4">
                       <Button size="icon" variant="glass" className="rounded-full"><Eye className="h-5 w-5" /></Button>
                       <Button size="icon" variant="glass" className="rounded-full"><Code className="h-5 w-5" /></Button>
                    </div>
                  </div>
                  <CardContent className="p-6 flex-grow space-y-4">
                    <div className="flex flex-wrap gap-2">
                      {project.tags.map(tag => (
                        <Badge key={tag} variant="secondary" className="text-[10px] uppercase font-bold bg-primary/10 text-primary border-none">{tag}</Badge>
                      ))}
                    </div>
                    <h4 className="text-xl font-bold text-foreground">{project.title}</h4>
                    <p className="text-sm text-muted leading-relaxed">{project.description}</p>
                  </CardContent>
                  <CardFooter className="p-6 pt-0 flex justify-between">
                     <Button variant="ghost" size="sm" className="gap-2 p-0 h-auto hover:bg-transparent hover:text-primary text-primary/80">
                        Live Preview <ExternalLink className="h-3 w-3" />
                     </Button>
                     <Button variant="ghost" size="sm" className="gap-2 p-0 h-auto hover:bg-transparent hover:text-foreground text-muted">
                        Source Code <Code className="h-3 w-3" />
                     </Button>
                  </CardFooter>
                </Card>
              </motion.div>
            </FadeIn>
          ))}
        </div>
      </div>
    </section>
  );
}
