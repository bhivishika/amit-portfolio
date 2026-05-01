"use client";

import { FadeIn, Glow } from "@/components/ui/Motion";
import { Badge } from "@/components/ui/Badge";
import { 
  Code2, 
  Cpu, 
  Database, 
  Globe, 
  Layers, 
  Server, 
  Smartphone,
  Zap
} from "lucide-react";

const techStack = [
  {
    category: "Frontend",
    icon: Globe,
    items: ["React", "Next.js", "Tailwind CSS", "TypeScript", "Framer Motion"],
  },
  {
    category: "Backend",
    icon: Server,
    items: ["Node.js", "Python", "PostgreSQL", "MongoDB", "Strapi"],
  },
  {
    category: "Infrastructure",
    icon: Cpu,
    items: ["Docker", "AWS", "Google Cloud", "Vercel", "CI/CD"],
  },
  {
    category: "Tools",
    icon: Zap,
    items: ["Git", "Figma", "n8n", "WordPress", "Drupal"],
  },
];

export function TechStack() {
  return (
    <section className="py-24 relative overflow-hidden">
      {/* Section Color Block */}
      <div className="absolute top-1/2 left-0 -z-10 h-full w-full bg-emerald-600/5 blur-[120px] -translate-y-1/2" />
      <div className="absolute top-0 right-0 -z-10 h-64 w-64 bg-accent/10 blur-[80px]" />
      
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="text-center space-y-4 mb-16">
          <FadeIn>
            <h2 className="text-sm font-bold uppercase tracking-widest text-primary">Capabilities</h2>
            <h3 className="text-4xl font-bold text-foreground sm:text-5xl">My <span className="text-gradient">Tech Stack</span></h3>
            <p className="mx-auto max-w-2xl text-muted">
              I leverage a diverse set of modern tools and technologies to build 
              scalable, efficient, and user-centric applications.
            </p>
          </FadeIn>
        </div>

        <div className="grid grid-cols-1 gap-8 md:grid-cols-2 lg:grid-cols-4">
          {techStack.map((stack, index) => (
            <FadeIn key={index} delay={0.1 * index}>
              <Glow>
                <div className="h-full rounded-2xl border border-black/5 dark:border-white/10 bg-surface dark:bg-black/40 p-8 backdrop-blur-xl transition-all hover:border-primary/30">
                  <div className="mb-6 flex h-12 w-12 items-center justify-center rounded-xl bg-primary/10 border border-primary/20">
                    <stack.icon className="h-6 w-6 text-primary" />
                  </div>
                  <h4 className="text-xl font-bold text-foreground mb-4">{stack.category}</h4>
                  <div className="flex flex-wrap gap-2">
                    {stack.items.map((item) => (
                      <Badge key={item} variant="outline" className="bg-block border-primary/10 text-primary">
                        {item}
                      </Badge>
                    ))}
                  </div>
                </div>
              </Glow>
            </FadeIn>
          ))}
        </div>

        {/* Marquee/Logo Section placeholder if needed */}
        <FadeIn delay={0.5} className="mt-20 flex flex-wrap justify-center gap-12 opacity-30 grayscale filter transition-all hover:grayscale-0 hover:opacity-100">
           <div className="h-8 w-8 bg-white/5 rounded-full" />
           <div className="h-8 w-8 bg-white/5 rounded-full" />
           <div className="h-8 w-8 bg-white/5 rounded-full" />
        </FadeIn>
      </div>
    </section>
  );
}
