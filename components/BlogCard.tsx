
import Link from 'next/link';
import Image from 'next/image';

interface BlogCardProps {
    post: {
        id: number;
        title: string;
        excerpt: string;
        date: string;
        readTime: string;
        category: string;
        image: string;
        author: {
            name: string;
            avatar: string;
        };
        views: number;
        comments: number;
    };
}

export default function BlogCard({ post }: BlogCardProps) {
    return (
        <Link href={`/blog/${post.id}`} className="group block h-full">
            <article className="flex flex-col h-full overflow-hidden rounded-2xl border border-zinc-200 bg-white shadow-sm transition-all duration-300 hover:shadow-lg hover:-translate-y-1 dark:border-zinc-800 dark:bg-zinc-900/50">
                {/* Image Container */}
                <div className="relative aspect-[16/9] w-full overflow-hidden bg-zinc-100 dark:bg-zinc-800">
                    <img
                        src={post.image}
                        alt={post.title}
                        className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-105"
                    />
                    <div className="absolute top-4 left-4">
                        <span className="inline-flex items-center rounded-full bg-white/90 px-3 py-1 text-xs font-medium text-black backdrop-blur-sm dark:bg-black/80 dark:text-white">
                            {post.category}
                        </span>
                    </div>
                </div>

                {/* Content */}
                <div className="flex flex-1 flex-col p-6">
                    <div className="mb-4 flex items-center gap-3">
                        <div className="relative h-8 w-8 overflow-hidden rounded-full bg-zinc-200">
                            <img src={post.author.avatar} alt={post.author.name} className="h-full w-full object-cover" />
                        </div>
                        <div className="text-sm">
                            <p className="font-medium text-zinc-900 dark:text-zinc-100">{post.author.name}</p>
                            <div className="flex items-center text-xs text-zinc-500">
                                <time>{post.date}</time>
                                <span className="mx-1">·</span>
                                <span>{post.readTime}</span>
                            </div>
                        </div>
                    </div>

                    <h3 className="mb-2 text-xl font-bold leading-tight text-zinc-900 transition-colors group-hover:text-amber-600 dark:text-zinc-100 dark:group-hover:text-amber-500">
                        {post.title}
                    </h3>

                    <p className="mb-6 flex-1 text-sm leading-relaxed text-zinc-600 line-clamp-3 dark:text-zinc-400">
                        {post.excerpt}
                    </p>

                    <div className="flex items-center justify-between border-t border-zinc-100 pt-4 text-xs font-medium text-zinc-500 dark:border-zinc-800">
                        <div className="flex items-center gap-4">
                            <span className="flex items-center gap-1.5">
                                <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 20 20" fill="currentColor" className="w-4 h-4">
                                    <path d="M10 12.5a2.5 2.5 0 100-5 2.5 2.5 0 000 5z" />
                                    <path fillRule="evenodd" d="M.664 10.59a1.651 1.651 0 010-1.186A10.004 10.004 0 0110 3c4.257 0 7.893 2.66 9.336 6.41.147.381.146.804 0 1.186A10.004 10.004 0 0110 17c-4.257 0-7.893-2.66-9.336-6.41zM14 10a4 4 0 11-8 0 4 4 0 018 0z" clipRule="evenodd" />
                                </svg>
                                {post.views.toLocaleString()}
                            </span>
                            <span className="flex items-center gap-1.5">
                                <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 20 20" fill="currentColor" className="w-4 h-4">
                                    <path fillRule="evenodd" d="M10 2c-2.236 0-4.43.18-6.57.524C1.993 2.755 1 4.014 1 5.426v5.148c0 1.413.993 2.67 2.43 2.902.848.137 1.705.248 2.57.331v3.443a.75.75 0 001.28.53l3.58-3.579a.78.78 0 01.527-.224 41.202 41.202 0 003.444-.15c1.436-.231 2.429-1.49 2.429-2.902V5.426c0-1.413-.993-2.67-2.43-2.902A41.289 41.289 0 0110 2zm0 7a1 1 0 100 2 1 1 0 000-2zM8 8a1 1 0 11-2 0 1 1 0 012 0zm5 1a1 1 0 100-2 1 1 0 000 2z" clipRule="evenodd" />
                                </svg>
                                {post.comments}
                            </span>
                        </div>
                        <span className="flex items-center text-amber-600 dark:text-amber-500 group-hover:underline">
                            Read article →
                        </span>
                    </div>
                </div>
            </article>
        </Link>
    );
}
