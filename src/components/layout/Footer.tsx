import Link from "next/link";
import { Globe, Users, Send, Mail, Code2 } from "lucide-react";

const socialLinks = [
  { name: "GitHub", href: "https://github.com", icon: Globe },
  { name: "LinkedIn", href: "https://linkedin.com", icon: Users },
  { name: "Twitter", href: "https://twitter.com", icon: Send },
  { name: "Email", href: "mailto:hello@example.com", icon: Mail },
];

export function Footer() {
  return (
    <footer className="relative border-t border-black/5 dark:border-white/10 dark:bg-[#02040a] py-16 backdrop-blur-md overflow-hidden">
      {/* Footer Theme Glow */}
      <div className="absolute top-0 left-1/4 -z-10 h-64 w-64 bg-block blur-[100px]" />
      <div className="absolute bottom-0 right-1/4 -z-10 h-64 w-64 bg-block blur-[100px]" />
      
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 gap-12 md:grid-cols-4">
          <div className="col-span-2 space-y-6">
            <Link href="/" className="flex items-center gap-2">
              <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-primary/10 border border-primary/20">
                <Code2 className="h-6 w-6 text-primary" />
              </div>
              <span className="text-xl font-bold tracking-tighter text-foreground">
                DEV<span className="text-primary">PORTFOLIO</span>
              </span>
            </Link>
            <p className="max-w-xs text-sm leading-6 text-muted">
              Building premium digital experiences with modern technologies. 
              Focused on performance, aesthetics, and user experience.
            </p>
            <div className="flex gap-4">
              {socialLinks.map((social) => (
                <a
                  key={social.name}
                  href={social.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="group flex h-10 w-10 items-center justify-center rounded-full border border-black/5 dark:border-white/10 bg-surface dark:bg-white/5 transition-all hover:border-primary/50 hover:bg-primary/10 shadow-sm"
                >
                  <social.icon className="h-5 w-5 text-muted group-hover:text-primary transition-colors" />
                </a>
              ))}
            </div>
          </div>
          
          <div className="space-y-6">
            <h3 className="text-sm font-bold uppercase tracking-widest text-foreground">Quick Links</h3>
            <ul className="space-y-3">
              <li><Link href="/#about" className="text-sm text-muted hover:text-primary transition-colors">About Me</Link></li>
              <li><Link href="/#projects" className="text-sm text-muted hover:text-primary transition-colors">Featured Projects</Link></li>
              <li><Link href="/blog" className="text-sm text-muted hover:text-primary transition-colors">Tech Blog</Link></li>
              <li><Link href="/#contact" className="text-sm text-muted hover:text-primary transition-colors">Contact</Link></li>
            </ul>
          </div>

          <div className="space-y-6">
            <h3 className="text-sm font-bold uppercase tracking-widest text-foreground">Newsletter</h3>
            <p className="text-sm text-muted">Subscribe to get the latest tech insights.</p>
            <form className="flex gap-2">
              <input 
                type="email" 
                placeholder="Email address" 
                className="w-full rounded-lg border border-black/5 dark:border-white/10 bg-black/5 dark:bg-white/5 px-4 py-2 text-sm text-foreground focus:border-primary outline-none"
              />
              <button className="rounded-lg bg-primary px-4 py-2 text-sm font-bold text-primary-foreground hover:opacity-90 transition-opacity shadow-lg shadow-primary/20">
                Join
              </button>
            </form>
          </div>
        </div>
        
        <div className="mt-16 border-t border-black/5 dark:border-white/5 pt-8 text-center">
          <p className="text-xs text-muted">
            &copy; {new Date().getFullYear()} DevPortfolio. Built with Next.js, TypeScript and Tailwind CSS.
          </p>
        </div>
      </div>
    </footer>
  );
}
