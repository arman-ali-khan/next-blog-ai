
import Link from "next/link";

interface AuthorCardProps {
    author: {
        name: string;
        avatar: string;
        bio: string;
        role: string;
        location: string;
    };
}

export default function AuthorCard({ author }: AuthorCardProps) {
    return (
        <div className="rounded-2xl border border-zinc-200 bg-white p-4 dark:border-zinc-800 dark:bg-zinc-900/50">
            <div className="h-2 bg-gradient-to-r from-indigo-500 to-purple-500 rounded-t-lg -mx-4 -mt-4 mb-4" />

            <div className="flex items-end gap-3 mb-4 -mt-8 px-2">
                <div className="relative h-12 w-12 rounded-full ring-2 ring-white dark:ring-zinc-900 overflow-hidden bg-zinc-200">
                    <img src={author.avatar} alt={author.name} className="h-full w-full object-cover" />
                </div>
                <div className="mb-1">
                    <h3 className="font-bold text-lg leading-none text-zinc-900 dark:text-zinc-100">{author.name}</h3>
                </div>
            </div>

            <button className="w-full mb-4 px-4 py-2 bg-blue-600 text-white rounded-lg font-medium hover:bg-blue-700 transition-colors">
                Follow
            </button>

            <p className="text-zinc-600 dark:text-zinc-400 text-sm mb-4">
                {author.bio}
            </p>

            <div className="space-y-2">
                <div className="flex items-center gap-2 text-xs font-medium text-zinc-500 uppercase tracking-widest">
                    Work
                </div>
                <div className="text-sm text-zinc-800 dark:text-zinc-200">
                    {author.role}
                </div>

                <div className="flex items-center gap-2 text-xs font-medium text-zinc-500 uppercase tracking-widest mt-4">
                    Location
                </div>
                <div className="text-sm text-zinc-800 dark:text-zinc-200">
                    {author.location}
                </div>
            </div>
        </div>
    );
}
