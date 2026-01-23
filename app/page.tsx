
import HeroCarousel from "@/components/HeroCarousel";
import BlogCard from "@/components/BlogCard";
import CategorySidebar from "@/components/CategorySidebar";

const BLOG_POSTS = [
  {
    id: 1,
    title: "The Future of Web Development",
    excerpt: "Exploring the latest trends in React, Next.js, and the modern web stack. How these tools are shaping the next decade of the web.",
    date: "Jan 24, 2026",
    readTime: "5 min read",
    category: "Development",
    image: "https://images.unsplash.com/photo-1498050108023-c5249f4df085?auto=format&fit=crop&q=80&w=2072",
    author: {
      name: "Sarah Chen",
      avatar: "https://images.unsplash.com/photo-1438761681033-6461ffad8d80?auto=format&fit=crop&q=80&w=200",
    },
    views: 1250,
    comments: 24,
  },
  {
    id: 2,
    title: "Understanding Server Components",
    excerpt: "A deep dive into how React Server Components change the way we build apps. Moving logic to the server for better performance.",
    date: "Jan 22, 2026",
    readTime: "7 min read",
    category: "Next.js",
    image: "https://images.unsplash.com/photo-1561070791-2526d30994b5?auto=format&fit=crop&q=80&w=2000",
    author: {
      name: "Mike Ross",
      avatar: "https://images.unsplash.com/photo-1500648767791-00dcc994a43e?auto=format&fit=crop&q=80&w=200",
    },
    views: 980,
    comments: 18,
  },
  {
    id: 3,
    title: "Designing for Dark Mode",
    excerpt: "Best practices for creating accessible and beautiful dark mode interfaces. Color theory and contrast ratios explained.",
    date: "Jan 20, 2026",
    readTime: "4 min read",
    category: "Design",
    image: "https://images.unsplash.com/photo-1555099962-4199c345e5dd?auto=format&fit=crop&q=80&w=2070",
    author: {
      name: "Jessica Wu",
      avatar: "https://images.unsplash.com/photo-1544005313-94ddf0286df2?auto=format&fit=crop&q=80&w=200",
    },
    views: 2100,
    comments: 45,
  },
  {
    id: 4,
    title: "Mastering TypeScript Generics",
    excerpt: "Unlock the power of reusable code with advanced TypeScript patterns. Learn how to write type-safe and flexible functions.",
    date: "Jan 18, 2026",
    readTime: "6 min read",
    category: "TypeScript",
    image: "https://images.unsplash.com/photo-1516116216624-53e697fedbea?auto=format&fit=crop&q=80&w=2128",
    author: {
      name: "David Kim",
      avatar: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?auto=format&fit=crop&q=80&w=200",
    },
    views: 850,
    comments: 12,
  },
  {
    id: 5,
    title: "The Art of Clean Code",
    excerpt: "Writing code that is easy to read, maintain, and extend. Principles from the classics applied to modern JavaScript.",
    date: "Jan 15, 2026",
    readTime: "6 min read",
    category: "Engineering",
    image: "https://images.unsplash.com/photo-1587620962725-abab7fe55159?auto=format&fit=crop&q=80&w=2031",
    author: {
      name: "Robert Martin",
      avatar: "https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?auto=format&fit=crop&q=80&w=200",
    },
    views: 3400,
    comments: 67,
  },
  {
    id: 6,
    title: "Productivity Hacks for Devs",
    excerpt: "Tools and techniques to stay focused and get more done in less time. From terminal aliases to mental models.",
    date: "Jan 12, 2026",
    readTime: "4 min read",
    category: "Productivity",
    image: "https://images.unsplash.com/photo-1488190211105-8b0e65b80b4e?auto=format&fit=crop&q=80&w=2070",
    author: {
      name: "Emily Davis",
      avatar: "https://images.unsplash.com/photo-1494790108377-be9c29b29330?auto=format&fit=crop&q=80&w=200",
    },
    views: 1800,
    comments: 32,
  },
];

export default function Home() {
  return (
    <main className="max-w-7xl mx-auto px-6 py-8 md:py-12">
      <HeroCarousel />

      <div className="grid grid-cols-1 lg:grid-cols-4 gap-8 lg:gap-12">
        {/* Main Feed - 3 cols wide on large screens */}
        <div className="lg:col-span-3">
          <div className="flex items-center justify-between mb-8">
            <h2 className="text-3xl font-bold tracking-tight text-black dark:text-white">Latest Articles</h2>
            <div className="flex gap-2">
              <button className="px-4 py-2 text-sm font-medium rounded-full bg-black text-white dark:bg-white dark:text-black">All</button>
              <button className="px-4 py-2 text-sm font-medium rounded-full text-zinc-600 hover:bg-zinc-100 dark:text-zinc-400 dark:hover:bg-zinc-800">Popular</button>
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-2 xl:grid-cols-3 gap-6">
            {BLOG_POSTS.map((post) => (
              <BlogCard key={post.id} post={post} />
            ))}
          </div>

          <div className="mt-12 flex justify-center">
            <button className="px-8 py-3 rounded-full border border-zinc-200 text-sm font-medium hover:bg-zinc-50 dark:border-zinc-800 dark:hover:bg-zinc-900 transition-colors">
              Load More Articles
            </button>
          </div>
        </div>

        {/* Sidebar - 1 col wide on large screens */}
        <div className="lg:col-span-1 space-y-8">
          <CategorySidebar />

          {/* Additional Sidebar Widget: Trending */}
          <div className="rounded-2xl border border-zinc-200 bg-white p-6 dark:border-zinc-800 dark:bg-zinc-900/50">
            <h3 className="mb-4 text-lg font-bold">Trending Now</h3>
            <div className="space-y-4">
              {[1, 2, 3].map((i) => (
                <div key={i} className="flex gap-3 group cursor-pointer">
                  <div className="text-2xl font-bold text-zinc-200 dark:text-zinc-800 group-hover:text-amber-500 transition-colors">0{i}</div>
                  <div>
                    <h4 className="font-medium leading-snug group-hover:underline decoration-zinc-400 underline-offset-4">Top trend article title placeholder goes here</h4>
                    <p className="text-xs text-zinc-500 mt-1">2 hours ago</p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </main>
  );
}
