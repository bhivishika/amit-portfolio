"use client";

import { FadeIn } from "@/components/ui/Motion";
import { Button } from "@/components/ui/Button";
import { Mail, MessageSquare, Send, CheckCircle2, Loader2 } from "lucide-react";
import * as React from "react";

export function Contact() {
  const [isSubmitting, setIsSubmitting] = React.useState(false);
  const [isSuccess, setIsSuccess] = React.useState(false);

  const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    setIsSubmitting(true);
    
    const formData = new FormData(e.currentTarget);
    // Personal Access Key for amitmondal87@hotmail.com
    formData.append("access_key", "399eada7-d6c8-4828-92b7-655a83a38484"); 

    try {
      const response = await fetch("https://api.web3forms.com/submit", {
        method: "POST",
        body: formData
      });

      const data = await response.json();

      if (data.success) {
        setIsSuccess(true);
        (e.target as HTMLFormElement).reset();
      } else {
        alert("Something went wrong. Please try again.");
      }
    } catch (error) {
      alert("Error sending message. Please check your connection.");
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <section id="contact" className="py-24 relative overflow-hidden">
      {/* Section Color Block - Updated to Blue/Cyan Theme */}
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 -z-10 h-full w-full bg-block blur-[150px]" />
      <div className="absolute top-0 left-0 -z-10 h-64 w-64 bg-blue-600/10 dark:bg-primary/10 blur-[100px]" />
      <div className="absolute bottom-0 right-0 -z-10 h-64 w-64 bg-cyan-600/10 dark:bg-primary/10 blur-[100px]" />
      
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 items-center gap-16 lg:grid-cols-2">
          <div className="space-y-8">
            <FadeIn>
              <h2 className="text-sm font-bold uppercase tracking-widest text-primary">Contact</h2>
              <h3 className="text-4xl font-bold text-foreground sm:text-5xl">Let's build <span className="text-gradient">something great</span> together.</h3>
              <p className="max-w-md text-lg text-muted leading-relaxed">
                Whether you have a question, a project idea, or just want to say hi, 
                my inbox is always open.
              </p>
            </FadeIn>

            <div className="space-y-6">
              <FadeIn delay={0.2} className="flex items-center gap-4">
                <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-primary/10 border border-primary/20">
                  <Mail className="h-6 w-6 text-primary" />
                </div>
                <div>
                  <div className="text-sm font-bold text-muted uppercase tracking-wide">Email Me</div>
                  <div className="text-lg font-medium text-foreground">amitmondal87@hotmail.com</div>
                </div>
              </FadeIn>
              
              <FadeIn delay={0.3} className="flex items-center gap-4">
                <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-primary/10 border border-primary/20">
                  <MessageSquare className="h-6 w-6 text-primary" />
                </div>
                <div>
                  <div className="text-sm font-bold text-muted uppercase tracking-wide">Live Chat</div>
                  <div className="text-lg font-medium text-foreground">Available on LinkedIn</div>
                </div>
              </FadeIn>
            </div>
          </div>

          <FadeIn delay={0.4}>
            <div className="rounded-3xl border border-black/5 dark:border-primary/20 bg-white dark:bg-card p-8 backdrop-blur-2xl shadow-2xl relative group">
              {/* Inner Glow for Dark Mode */}
              <div className="absolute inset-0 -z-10 bg-block opacity-0 group-hover:opacity-100 transition-opacity blur-2xl rounded-3xl" />
              
              {isSuccess ? (
                <div className="py-12 text-center space-y-4">
                  <div className="flex justify-center">
                    <div className="h-20 w-20 rounded-full bg-emerald-500/10 border border-emerald-500/20 flex items-center justify-center">
                      <CheckCircle2 className="h-10 w-10 text-emerald-500" />
                    </div>
                  </div>
                  <h4 className="text-2xl font-bold text-foreground">Message Sent!</h4>
                  <p className="text-muted">Thank you for reaching out. I'll get back to you as soon as possible.</p>
                  <Button variant="outline" onClick={() => setIsSuccess(false)} className="mt-6 border-primary/20 text-primary">Send Another Message</Button>
                </div>
              ) : (
                <form onSubmit={handleSubmit} className="space-y-6">
                  <input type="hidden" name="subject" value="New Portfolio Inquiry" />
                  <input type="hidden" name="from_name" value="Amit Portfolio" />
                  
                  <div className="grid grid-cols-1 gap-6 sm:grid-cols-2">
                    <div className="space-y-2">
                      <label className="text-xs font-bold uppercase tracking-widest text-muted">Name</label>
                      <input 
                        required
                        name="name"
                        type="text" 
                        placeholder="John Doe"
                        className="w-full rounded-xl border border-black/5 dark:border-white/10 bg-black/5 dark:bg-white/5 px-4 py-3 text-foreground outline-none focus:border-primary transition-all"
                      />
                    </div>
                    <div className="space-y-2">
                      <label className="text-xs font-bold uppercase tracking-widest text-muted">Email</label>
                      <input 
                        required
                        name="email"
                        type="email" 
                        placeholder="john@example.com"
                        className="w-full rounded-xl border border-black/5 dark:border-white/10 bg-black/5 dark:bg-white/5 px-4 py-3 text-foreground outline-none focus:border-primary transition-all"
                      />
                    </div>
                  </div>
                  <div className="space-y-2">
                    <label className="text-xs font-bold uppercase tracking-widest text-muted">Subject</label>
                    <input 
                      required
                      name="msg_subject"
                      type="text" 
                      placeholder="Project Inquiry"
                      className="w-full rounded-xl border border-black/5 dark:border-white/10 bg-black/5 dark:bg-white/5 px-4 py-3 text-foreground outline-none focus:border-primary transition-all"
                    />
                  </div>
                  <div className="space-y-2">
                    <label className="text-xs font-bold uppercase tracking-widest text-muted">Message</label>
                    <textarea 
                      required
                      name="message"
                      rows={4}
                      placeholder="Tell me about your project..."
                      className="w-full rounded-xl border border-black/5 dark:border-white/10 bg-black/5 dark:bg-white/5 px-4 py-3 text-foreground outline-none focus:border-primary transition-all resize-none"
                    />
                  </div>
                  <Button 
                    type="submit"
                    disabled={isSubmitting}
                    className="w-full h-12 gap-2 text-primary-foreground font-bold shadow-lg shadow-primary/20 hover:shadow-primary/40 transition-all"
                  >
                    {isSubmitting ? (
                      <>
                        <Loader2 className="h-4 w-4 animate-spin" />
                        Sending...
                      </>
                    ) : (
                      <>
                        Send Message
                        <Send className="h-4 w-4" />
                      </>
                    )}
                  </Button>
                </form>
              )}
            </div>
          </FadeIn>
        </div>
      </div>
    </section>
  );
}
