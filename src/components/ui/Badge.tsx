import * as React from "react";
import { clsx, type ClassValue } from "clsx";
import { twMerge } from "tailwind-merge";

function cn(...inputs: ClassValue[]) {
  return twMerge(clsx(inputs));
}

export interface BadgeProps extends React.HTMLAttributes<HTMLDivElement> {
  variant?: "default" | "secondary" | "outline" | "accent";
}

function Badge({ className, variant = "default", ...props }: BadgeProps) {
  const variants = {
    default: "border-transparent bg-primary/10 text-primary hover:bg-primary/20",
    secondary: "border-transparent bg-muted/10 text-muted hover:bg-muted/20",
    outline: "text-muted border border-border hover:border-primary/40",
    accent: "border-transparent bg-primary text-primary-foreground font-bold shadow-[0_0_10px_rgba(59,130,246,0.4)]",
  };

  return (
    <div
      className={cn(
        "inline-flex items-center rounded-full border px-2.5 py-0.5 text-xs font-medium transition-colors focus:outline-none focus:ring-2 focus:ring-accent",
        variants[variant],
        className
      )}
      {...props}
    />
  );
}

export { Badge };
