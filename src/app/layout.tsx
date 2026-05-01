import type { Metadata } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import "./globals.css";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: "Premium Portfolio | Professional Software Developer",
  description: "A premium, futuristic personal portfolio and tech blog showcasing software engineering expertise, projects, and insights.",
  keywords: ["Software Developer", "Portfolio", "Next.js", "TypeScript", "React", "Tech Blog"],
  authors: [{ name: "Developer Name" }],
  openGraph: {
    title: "Premium Developer Portfolio",
    description: "Futuristic & Modern Developer Portfolio + Blog",
    type: "website",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en"
      className={`${geistSans.variable} ${geistMono.variable} h-full antialiased dark`}
      style={{ colorScheme: 'dark' }}
    >
      <body className="min-h-full flex flex-col bg-background text-foreground selection:bg-accent selection:text-primary">
        {children}
      </body>
    </html>
  );
}
