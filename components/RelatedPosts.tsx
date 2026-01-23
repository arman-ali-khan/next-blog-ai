
import Link from "next/link";

interface RelatedPost {
    id: number;
    title: string;
    category: string;
    image: string;
}

const RELATED_POSTS: RelatedPost[] = [
    {
        id: 2,
        title: "Understanding Server Components",
        category: "Next.js",
        image: "https://images.unsplash.com/photo-1561070791-2526d30994b5?auto=format&fit=crop&q=80&w=2000",
    },
    {
        id: 3,
        title: "Designing for Dark Mode",
        category: "Design",
        image: "https://images.unsplash.com/photo-1555099962-4199c345e5dd?auto=format&fit=crop&q=80&w=2070",
    },
    {
        id: 4,
        title: "Mastering TypeScript Generics",
        category: "TypeScript",
        image: "https://images.unsplash.com/photo-1516116216624-53e697fedbea?auto=format&fit=crop&q=80&w=2128",
    }
];

export default function RelatedPosts() {
    return (
        <div className="rounded-2xl border border-zinc-200 bg-white p-4 dark:border-zinc-800 dark:bg-zinc-900/50">
            <h3 className="mb-4 text-lg font-bold text-zinc-900 dark:text-zinc-100">
                More from Next.js Paper
            </h3>
            <div className="space-y-4">
                {RELATED_POSTS.map((post) => (
                    <Link key={post.id} href={`/blog/${post.id}`} className="group block">
                        <div className="flex gap-4 items-start">
                            {/* Small Thumbnail */}
                            <div className="relative h-16 w-16 flex-shrink-0 overflow-hidden rounded-lg bg-zinc-100">
                                <img src={post.image} alt={post.title} className="h-full w-full object-cover group-hover:scale-110 transition-transform" />
                            </div>
                            <div>
                                <h4 className="text-sm font-medium leading-snug text-zinc-900 group-hover:text-amber-600 dark:text-zinc-100 dark:group-hover:text-amber-500 transition-colors">
                                    {post.title}
                                </h4>
                                <div className="mt-1 flex flex-wrap gap-2">
                                    <span className="text-xs text-zinc-500">#{post.category.toLowerCase()}</span>
                                </div>
                            </div>
                        </div>
                    </Link>
                ))}
            </div>
        </div>
    );
}
