
import Link from 'next/link';
import Comments from '@/components/Comments';
import Reactions from '@/components/Reactions';
import AuthorCard from '@/components/AuthorCard';
import RelatedPosts from '@/components/RelatedPosts';

export default async function BlogPost({ params }: { params: Promise<{ id: string }> }) {
    const { id } = await params;

    // Mock data fetching based on ID
    const post = {
        id,
        title: "The Future of Web Development",
        date: "Jan 24, 2026",
        readTime: "5 min read",
        category: "Development",
        tags: ["javascript", "react", "webdev", "nextjs"],
        image: "https://images.unsplash.com/photo-1498050108023-c5249f4df085?auto=format&fit=crop&q=80&w=2072",
        author: {
            name: "Sarah Chen",
            avatar: "https://images.unsplash.com/photo-1438761681033-6461ffad8d80?auto=format&fit=crop&q=80&w=200",
            bio: "Senior Frontend Engineer enthusiastic about React, Next.js, and everything web. Building the future one component at a time.",
            role: "Senior Engineer @ Vercel",
            location: "San Francisco, CA"
        },
        content: `
      <p class="mb-6 font-serif text-lg leading-relaxed text-zinc-700 dark:text-zinc-300">The web development landscape is constantly evolving. From the early days of static HTML sites to the complex, data-driven applications we build today, the way we create for the web has changed dramatically.</p>
      
      <h2 class="text-3xl font-bold mt-12 mb-6">The Rise of Server Components</h2>
      <p class="mb-6 leading-relaxed text-zinc-700 dark:text-zinc-300">One of the most exciting shifts in recent years is the move towards Server Components. This paradigm allows us to render components on the server, reducing the amount of JavaScript sent to the client and improving performance.</p>
      
      <h2 class="text-3xl font-bold mt-12 mb-6">Why DX Matters</h2>
      <p class="mb-6 leading-relaxed text-zinc-700 dark:text-zinc-300">Developer Experience (DX) has become a first-class citizen in tool selection. Frameworks like Next.js and libraries like Tailwind CSS prioritize ease of use and speed, allowing developers to focus on building features rather than wrestling with configuration.</p>
      
      <div class="my-10 p-8 bg-zinc-50 dark:bg-zinc-800/50 rounded-2xl border-l-4 border-amber-500">
        <p class="italic text-xl font-serif text-zinc-800 dark:text-zinc-200">"The best way to predict the future is to invent it."</p>
      </div>
      
      <h2 class="text-3xl font-bold mt-12 mb-6">Looking Ahead</h2>
      <p class="mb-8 leading-relaxed text-zinc-700 dark:text-zinc-300">As we look to the future, we can expect to see even more integration between our tools. The boundaries between server and client will continue to blur, and the focus will remain on delivering the best possible user experience.</p>
    `
    };

    return (
        <div className="max-w-7xl mx-auto px-4 py-8">
            <div className="grid grid-cols-1 lg:grid-cols-[64px_1fr_300px] gap-8">

                {/* Left Sidebar: Reactions */}
                <aside className="hidden lg:block">
                    <Reactions />
                </aside>

                {/* Center: Main Content */}
                <main className="min-w-0">
                    <div className="rounded-2xl border border-zinc-200 bg-white overflow-hidden dark:border-zinc-800 dark:bg-zinc-900/50 mb-8">
                        {/* Cover Image */}
                        <div className="w-full aspect-[21/9] bg-zinc-100 dark:bg-zinc-800">
                            <img src={post.image} alt={post.title} className="w-full h-full object-cover" />
                        </div>

                        <div className="p-8 md:p-12">
                            {/* Meta */}
                            <div className="flex items-center gap-2 mb-6 text-sm text-zinc-500">
                                <time className="font-medium text-zinc-800 dark:text-zinc-200">{post.date}</time>
                                <span>•</span>
                                <span>{post.readTime}</span>
                            </div>

                            <h1 className="text-3xl md:text-5xl font-extrabold tracking-tight text-black dark:text-white mb-6 leading-tight">
                                {post.title}
                            </h1>

                            <div className="flex flex-wrap gap-2 mb-8">
                                {post.tags.map(tag => (
                                    <span key={tag} className="text-zinc-500 hover:text-black hover:bg-zinc-100 dark:hover:text-white dark:hover:bg-zinc-800 px-2 py-1 rounded transition-colors cursor-pointer text-sm">
                                        #{tag}
                                    </span>
                                ))}
                            </div>

                            {/* Author Line Mobile/Tablet Only */}
                            <div className="lg:hidden flex items-center gap-4 mb-8 p-4 bg-zinc-50 dark:bg-zinc-800/50 rounded-xl">
                                <img src={post.author.avatar} alt={post.author.name} className="w-10 h-10 rounded-full" />
                                <div>
                                    <div className="font-bold">{post.author.name}</div>
                                    <div className="text-xs text-zinc-500">{post.author.role}</div>
                                </div>
                            </div>

                            <div
                                className="prose prose-lg prose-zinc dark:prose-invert max-w-none"
                                dangerouslySetInnerHTML={{ __html: post.content }}
                            />
                        </div>

                        {/* Comments Section */}
                        <div className="px-8 md:px-12 pb-12">
                            <Comments />
                        </div>
                    </div>
                </main>

                {/* Right Sidebar: Author & Related */}
                <aside className="space-y-6">
                    <AuthorCard author={post.author} />
                    <RelatedPosts />
                </aside>

                {/* Mobile Sticky Reactions */}
                <div className="lg:hidden fixed bottom-0 left-0 right-0 bg-white dark:bg-zinc-900 border-t border-zinc-200 dark:border-zinc-800 p-4 z-50 flex justify-around">
                    <Reactions />
                </div>

            </div>
        </div>
    );
}
