import { Navbar } from "@/components/layout/Navbar";
import { Footer } from "@/components/layout/Footer";
import { Hero } from "@/features/home/components/Hero";
import { About } from "@/features/home/components/About";
import { TechStack } from "@/features/home/components/TechStack";
import { Projects } from "@/features/home/components/Projects";
import { Contact } from "@/features/home/components/Contact";
import { LatestBlogs } from "@/features/home/components/LatestBlogs";
import { BlogService } from "@/services/blog.service";

export default async function Home() {
  const latestPosts = await BlogService.getAllPosts();

  return (
    <div className="flex flex-col min-h-screen">
      <Navbar />
      <main className="flex-grow">
        <Hero />
        <About />
        <TechStack />
        <Projects />
        <LatestBlogs posts={latestPosts} />
        <Contact />
      </main>
      <Footer />
    </div>
  );
}
