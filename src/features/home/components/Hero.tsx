"use client";

import { motion } from "framer-motion";
import { ArrowRight, Globe, Users, Send } from "lucide-react";
import { Button } from "@/components/ui/Button";
import { FadeIn, SlideIn } from "@/components/ui/Motion";
import Image from "next/image";

export function Hero() {
  return (
    <section className="relative flex min-h-screen items-center justify-center overflow-hidden pt-20">
      {/* Background Decorative Elements */}
      <div className="absolute top-0 left-0 -z-10 h-full w-full overflow-hidden">
        <div className="absolute top-[-10%] left-[-10%] h-[50%] w-[50%] rounded-full bg-accent/20 blur-[120px] animate-pulse" />
        <div className="absolute bottom-[-10%] right-[-10%] h-[50%] w-[50%] rounded-full bg-blue-600/20 blur-[120px] animate-pulse" style={{ animationDelay: '1s' }} />
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 h-[60%] w-[60%] rounded-full bg-purple-600/10 blur-[150px]" />
        <div className="absolute inset-0 bg-[linear-gradient(to_right,#80808012_1px,transparent_1px),linear-gradient(to_bottom,#80808012_1px,transparent_1px)] bg-[size:40px_40px] [mask-image:radial-gradient(ellipse_60%_50%_at_50%_0%,#000_70%,transparent_100%)]" />
      </div>

      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 items-center gap-12 lg:grid-cols-2">
          <div className="space-y-8">
            <SlideIn direction="left" delay={0.2}>
              <div className="inline-flex items-center rounded-full border border-accent/30 bg-accent/10 px-3 py-1 text-sm font-medium text-accent">
                <span className="relative flex h-2 w-2 mr-2">
                  <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-accent opacity-75"></span>
                  <span className="relative inline-flex rounded-full h-2 w-2 bg-accent"></span>
                </span>
                Available for New Projects
              </div>
            </SlideIn>

            <div className="space-y-4">
              <FadeIn delay={0.4}>
                <h1 className="text-5xl font-bold tracking-tighter text-foreground sm:text-7xl">
                  Hi, I'm <span className="text-gradient">Amit Mondal</span>
                </h1>
              </FadeIn>
              
              <FadeIn delay={0.6}>
                <div className="flex items-center gap-2 text-2xl font-semibold text-muted sm:text-3xl">
                  <span>I build</span>
                  <span className="inline-block overflow-hidden border-r-2 border-primary pr-1 animate-typing whitespace-nowrap text-foreground">
                    Modern Web Applications
                  </span>
                </div>
              </FadeIn>

              <FadeIn delay={0.8}>
                <p className="max-w-lg text-lg text-muted leading-relaxed">
                  Full-stack developer specializing in building premium, 
                  high-performance digital experiences with Next.js, 
                  TypeScript, and the latest web technologies.
                </p>
              </FadeIn>
            </div>

            <FadeIn delay={1.0} className="flex flex-wrap gap-4">
              <Button size="lg" className="group gap-2">
                View My Work
                <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" />
              </Button>
              <Button variant="outline" size="lg" className="border-primary/20 hover:bg-primary/10 text-primary">
                Download Resume
              </Button>
            </FadeIn>

            <FadeIn delay={1.2} className="flex items-center gap-6">
              <a href="#" className="text-muted hover:text-primary transition-colors"><Globe className="h-6 w-6" /></a>
              <a href="#" className="text-muted hover:text-primary transition-colors"><Users className="h-6 w-6" /></a>
              <a href="#" className="text-muted hover:text-primary transition-colors"><Send className="h-6 w-6" /></a>
            </FadeIn>
          </div>

          <SlideIn direction="right" delay={0.5} className="relative hidden lg:block">
            <div className="relative mx-auto aspect-square w-full max-w-md rounded-3xl border border-black/5 dark:border-white/10 bg-surface dark:bg-black/20 p-8 backdrop-blur-3xl shadow-2xl">
              <div className="absolute inset-0 bg-gradient-to-tr from-primary/20 to-transparent rounded-3xl pointer-events-none" />
              <div className="relative flex h-full items-center justify-center">
                 {/* Professional Profile Image */}
                 <div className="relative h-72 w-72 overflow-hidden rounded-full border-4 border-primary/20 shadow-[0_0_50px_rgba(0,229,255,0.2)]">
                    <img 
                      src="/Gemini_Generated_Image_34atxo34atxo34at.png" 
                      alt="Amit Mondal"
                      className="h-full w-full object-cover transition-transform duration-700 hover:scale-110"
                    />
                 </div>
              </div>
              
              {/* Floating Tech Badges */}
              <motion.div 
                animate={{ y: [0, -10, 0] }}
                transition={{ duration: 3, repeat: Infinity, ease: "easeInOut" }}
                className="absolute -top-4 -right-4 rounded-xl glass p-3"
              >
                <div className="text-xs font-bold text-foreground">React / Next.js</div>
              </motion.div>
              <motion.div 
                animate={{ y: [0, 10, 0] }}
                transition={{ duration: 4, repeat: Infinity, ease: "easeInOut", delay: 1 }}
                className="absolute -bottom-6 left-4 rounded-xl glass p-3"
              >
                <div className="text-xs font-bold text-foreground">TypeScript</div>
              </motion.div>
            </div>
          </SlideIn>
        </div>
      </div>
    </section>
  );
}
