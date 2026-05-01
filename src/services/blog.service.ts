import fs from "fs";
import path from "path";
import matter from "gray-matter";

const BLOG_PATH = path.join(process.cwd(), "src/content/blog");

export interface PostMetadata {
  title: string;
  date: string;
  excerpt: string;
  coverImage: string;
  category: string;
  author: string;
  slug: string;
  readingTime: string;
}

export interface Post {
  metadata: PostMetadata;
  content: string;
}

export class BlogService {
  static async getAllPosts(): Promise<PostMetadata[]> {
    if (!fs.existsSync(BLOG_PATH)) {
      return [];
    }

    const files = fs.readdirSync(BLOG_PATH);
    
    const posts = files
      .filter((file) => file.endsWith(".mdx"))
      .map((file) => {
        const filePath = path.join(BLOG_PATH, file);
        const fileContent = fs.readFileSync(filePath, "utf-8");
        const { data } = matter(fileContent);
        const slug = file.replace(".mdx", "");
        
        // Simple reading time calculation
        const wordsPerMinute = 200;
        const noOfWords = fileContent.split(/\s/g).length;
        const minutes = Math.ceil(noOfWords / wordsPerMinute);
        const readingTime = `${minutes} min read`;

        return {
          ...data,
          slug,
          readingTime,
        } as PostMetadata;
      })
      .sort((a, b) => new Date(b.date).getTime() - new Date(a.date).getTime());

    return posts;
  }

  static async getPostBySlug(slug: string): Promise<Post | null> {
    try {
      const decodedSlug = decodeURIComponent(slug);
      const filePath = path.join(BLOG_PATH, `${decodedSlug}.mdx`);
      
      if (!fs.existsSync(filePath)) {
        console.warn(`Blog post not found: ${filePath}`);
        return null;
      }

      const fileContent = fs.readFileSync(filePath, "utf-8");
      const { data, content } = matter(fileContent);

      const wordsPerMinute = 200;
      const noOfWords = content.split(/\s/g).length;
      const minutes = Math.ceil(noOfWords / wordsPerMinute);
      const readingTime = `${minutes} min read`;

      return {
        metadata: {
          ...data,
          slug: decodedSlug,
          readingTime,
        } as PostMetadata,
        content,
      };
    } catch (e) {
      console.error(`Error in getPostBySlug for slug "${slug}":`, e);
      return null;
    }
  }

  static async getCategories(): Promise<string[]> {
    const posts = await this.getAllPosts();
    const categories = Array.from(new Set(posts.map((post) => post.category)));
    return categories;
  }
}
