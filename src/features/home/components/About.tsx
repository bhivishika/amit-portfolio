"use client";

import { FadeIn, SlideIn } from "@/components/ui/Motion";
import { Card, CardContent } from "@/components/ui/Card";
import { Badge } from "@/components/ui/Badge";
import { Calendar, Briefcase, GraduationCap, Award } from "lucide-react";

const experience = [
  {
    title: "Senior Full-Stack Developer",
    company: "Tech Solutions Inc.",
    period: "2022 - Present",
    description: "Leading the development of scalable web applications using Next.js and Node.js.",
    icon: Briefcase,
  },
  {
    title: "Web Developer",
    company: "Digital Agency",
    period: "2020 - 2022",
    description: "Built premium websites and interactive user interfaces for international clients.",
    icon: Briefcase,
  },
  {
    title: "Software Engineering Intern",
    company: "Startup Hub",
    period: "2019 - 2020",
    description: "Assisted in front-end development and automated testing processes.",
    icon: GraduationCap,
  },
];

export function About() {
  return (
    <section id="about" className="py-24 relative overflow-hidden">
      {/* Section Color Block */}
      <div className="absolute top-0 right-0 -z-10 h-full w-1/3 bg-indigo-600/5 blur-[100px]" />
      <div className="absolute bottom-0 left-0 -z-10 h-full w-1/4 bg-blue-600/5 blur-[100px]" />
      
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col gap-16 lg:flex-row">
          <div className="lg:w-1/2 space-y-8">
            <FadeIn>
              <h2 className="text-sm font-bold uppercase tracking-widest text-primary">About Me</h2>
              <h3 className="mt-2 text-4xl font-bold text-foreground sm:text-5xl">
                I help brands grow with <span className="text-gradient">high-end</span> digital solutions.
              </h3>
            </FadeIn>
            
            <FadeIn delay={0.2}>
              <p className="text-lg text-muted leading-relaxed">
                With over 5 years of experience in the software industry, 
                I specialize in crafting digital experiences that are not only 
                visually stunning but also highly functional and performant.
              </p>
              <p className="mt-4 text-lg text-muted leading-relaxed">
                I'm passionate about clean code, scalable architecture, and 
                staying at the forefront of the ever-evolving tech landscape. 
                My goal is to bridge the gap between complex backend logic 
                and intuitive frontend design.
              </p>
            </FadeIn>

            <div className="grid grid-cols-2 gap-6 pt-4">
              <FadeIn delay={0.4} className="space-y-2">
                <div className="text-3xl font-bold text-foreground">50+</div>
                <div className="text-sm text-muted uppercase tracking-wide">Projects Completed</div>
              </FadeIn>
              <FadeIn delay={0.5} className="space-y-2">
                <div className="text-3xl font-bold text-foreground">100%</div>
                <div className="text-sm text-muted uppercase tracking-wide">Client Satisfaction</div>
              </FadeIn>
            </div>
          </div>

          <div className="lg:w-1/2">
            <FadeIn delay={0.3}>
              <div className="space-y-8">
                <h4 className="text-xl font-bold text-foreground flex items-center gap-2">
                   <Calendar className="h-5 w-5 text-primary" />
                   Professional Timeline
                </h4>
                
                <div className="relative space-y-8 before:absolute before:inset-0 before:ml-5 before:-translate-x-px before:h-full before:w-0.5 before:bg-gradient-to-b before:from-primary before:via-primary/30 before:to-transparent lg:before:ml-[22px]">
                  {experience.map((item, index) => (
                    <SlideIn key={index} direction="up" delay={0.2 * index} className="relative pl-12 lg:pl-16">
                      <div className="absolute left-0 flex h-10 w-10 items-center justify-center rounded-full bg-background border border-primary/50 shadow-[0_0_10px_rgba(59,130,246,0.3)] lg:h-12 lg:w-12">
                        <item.icon className="h-5 w-5 text-primary" />
                      </div>
                      <Card className="hover:scale-[1.01] transition-transform border-black/5 dark:border-white/10 bg-surface dark:bg-card">
                        <CardContent className="p-6">
                          <span className="text-xs font-bold text-primary uppercase tracking-widest">{item.period}</span>
                          <h5 className="text-lg font-bold text-foreground mt-1">{item.title}</h5>
                          <p className="text-sm text-muted font-medium">{item.company}</p>
                          <p className="mt-2 text-sm text-muted">{item.description}</p>
                        </CardContent>
                      </Card>
                    </SlideIn>
                  ))}
                </div>
              </div>
            </FadeIn>
          </div>
        </div>
      </div>
    </section>
  );
}
